import { timingSafeEqual } from "crypto";
import { generateText } from "ai";
import { google } from "@ai-sdk/google";
import { db } from "@/firebase/admin";
import { getRandomInterviewCover } from "@/lib/utils";
import { auth } from "@clerk/nextjs/server";

/**
 * This endpoint has two legitimate callers:
 *
 *   1. A signed-in browser session (Clerk cookie present).
 *   2. Vapi's servers, which invoke it as a workflow tool. That call is
 *      server-to-server and carries no Clerk cookie, so identity arrives as
 *      `userid` in the body (set from `variableValues` in components/Agent.tsx).
 *
 * Case 2 is why the route is public in middleware.ts. The body value is only
 * trusted when the caller proves it is Vapi by presenting the shared secret --
 * otherwise anyone could POST an arbitrary `userid` and write interviews into
 * another user's records.
 */
function isTrustedVapiCaller(request: Request): boolean {
  const expected = process.env.VAPI_SERVER_SECRET;
  if (!expected) return false;

  const provided =
    request.headers.get("x-vapi-secret") ??
    request.headers.get("x-vapi-signature");
  if (!provided) return false;

  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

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
  try {
    const body = await request.json();
    const { type, role, level, techstack, amount, userid } = body;

    // A Clerk session always wins; the body is never consulted for a signed-in
    // caller. Only a secret-bearing Vapi request may name its own user.
    const { userId: sessionUserId } = await auth();

    let ownerId: string | null = sessionUserId;

    if (!ownerId && isTrustedVapiCaller(request)) {
      ownerId = typeof userid === "string" && userid ? userid : null;
    }

    if (!ownerId) {
      return Response.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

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

    const { text: questions } = await generateText({
      // model: google("gemini-3-flash-preview"),
      model: google("gemini-flash-lite-latest"),
      prompt: prompt,
    });

    let parsedQuestions;
    try {
      parsedQuestions = JSON.parse(questions);
    } catch {
      // Retry after stripping markdown code fences the model sometimes adds.
      const cleanQuestions = questions
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();
      try {
        parsedQuestions = JSON.parse(cleanQuestions);
      } catch {
        throw new Error("Failed to parse generated questions");
      }
    }

    const interview = {
      role: role,
      type: type,
      level: level,
      techstack: techstack.split(","),
      questions: parsedQuestions,
      userId: ownerId,
      finalized: true,
      coverImage: getRandomInterviewCover(),
      createdAt: new Date().toISOString(),
    };

    const docRef = await db.collection("interviews").add(interview);

    return Response.json({ success: true, id: docRef.id }, { status: 200 });
  } catch (error) {
    console.error("POST /api/vapi/generate failed:", error);
    return Response.json(
      { success: false, error: "Failed to generate interview" },
      { status: 500 }
    );
  }
}
