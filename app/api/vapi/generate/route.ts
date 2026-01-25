import { generateText } from "ai";
import { google } from "@ai-sdk/google";
import { db } from "@/firebase/admin";
import { getRandomInterviewCover } from "@/lib/utils";
import { auth } from "@clerk/nextjs/server";

export async function GET() {
  return Response.json(
    {
      success: true,
      data: "Welcome from Route.js file in /generate.",
    },
    {
      status: 200,
    }
  );
}

export async function POST(request: Request) {
  console.log("[API Debug] POST /api/vapi/generate called");

  try {
    const body = await request.json();
    const { type, role, level, techstack, amount, userid } = body;

    console.log("[API Debug] Request body:", JSON.stringify(body, null, 2));

    // Authentication Check
    const { userId: authUserId } = await auth();
    let finalUserId = authUserId;

    if (!finalUserId) {
      console.warn(
        "[API Debug] No auth session found. Checking for userid in body..."
      );
      if (userid) {
        console.log(`[API Debug] Using userid from body: ${userid}`);
        finalUserId = userid;
      } else {
        console.error(
          "[API Debug] Unauthorized: No auth session and no userid in body"
        );
        return Response.json(
          { success: false, error: "Unauthorized" },
          { status: 401 }
        );
      }
    } else {
      console.log(`[API Debug] Authenticated via Clerk: ${finalUserId}`);
      // Optional: Verify body userid matches auth userid if both exist
      if (userid && userid !== finalUserId) {
        console.warn(
          `[API Security] User ID mismatch: request=${userid}, auth=${finalUserId}`
        );
      }
    }

    console.log(
      "[API Debug] Proceeding with generation for user:",
      finalUserId
    );

    const prompt = `Prepare questions for a job interview.
        The job role is ${role}.
        The job experience level is ${level}.
        The tech stack used in the job is: ${techstack}.
        The focus between behavioural and technical questions should lean towards: ${type}.
        The amount of questions required is: ${amount}.
        Please return only the questions, without any additional text.
        The questions are going to be read by a voice assistant so do not use "/" or "*" or any other special characters which might break the voice assistant.
        Return the questions formatted like this:
        ["Question 1", "Question 2", "Question 3"]

        Thank you! <3
    `;

    console.log("[API Debug] Sending prompt to Gemini...");

    const { text: questions } = await generateText({
      // model: google("gemini-3-flash-preview"),
      model: google("gemini-flash-lite-latest"),
      prompt: prompt,
    });

    console.log(
      "[API Debug] Gemini response received. Length:",
      questions.length
    );
    console.log("[API Debug] Raw questions:", questions);

    let parsedQuestions;
    try {
      parsedQuestions = JSON.parse(questions);
    } catch (parseError) {
      console.error("[API Debug] Error parsing questions JSON:", parseError);
      // Attempt to clean the response if it contains markdown code blocks
      const cleanQuestions = questions
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();
      try {
        parsedQuestions = JSON.parse(cleanQuestions);
      } catch (retryError) {
        console.error("[API Debug] Retry parsing failed:", retryError);
        throw new Error("Failed to parse generated questions");
      }
    }

    const interview = {
      role: role,
      type: type,
      level: level,
      techstack: techstack.split(","),
      questions: parsedQuestions,
      userId: finalUserId,
      finalized: true,
      coverImage: getRandomInterviewCover(),
      createdAt: new Date().toISOString(),
    };

    console.log("[API Debug] Saving interview to Firebase...");
    const docRef = await db.collection("interviews").add(interview);
    console.log("[API Debug] Interview saved with ID:", docRef.id);

    return Response.json({ success: true, id: docRef.id }, { status: 200 });
  } catch (error: any) {
    console.error("[API Debug] Error in POST REQUEST:", error);
    return Response.json(
      { success: false, error: error.message || error },
      { status: 500 }
    );
  }
}
