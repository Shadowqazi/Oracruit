"use client";
import vapi from "@/lib/vapi.sdk";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import { interviewer } from "@/constants";
import { createFeedback } from "@/lib/actions/general.action";
import { toast } from "sonner";

enum CallStatus {
  INACTIVE = "INACTIVE",
  CONNECTING = "CONNECTING",
  ACTIVE = "ACTIVE",
  FINISHED = "FINISHED",
}

interface SavedMessage {
  role: "user" | "system" | "assistant";
  content: string;
}

interface AgentProps {
  userName: string;
  userId: string;
  type: string;
  questions: string[]; // Added questions property
  interviewId: string;
}

const Agent = ({
  userName,
  userId,
  type,
  questions,
  interviewId,
}: AgentProps) => {
  const router = useRouter();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [callStatus, setCallStatus] = useState<CallStatus>(CallStatus.INACTIVE);
  const [messages, setMessages] = useState<SavedMessage[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onCallStart = () => {
      console.log("[VAPI Debug] Event: call-start");
      setCallStatus(CallStatus.ACTIVE);
    };
    const onCallEnd = () => {
      console.log("[VAPI Debug] Event: call-end");
      setCallStatus(CallStatus.FINISHED);
    };
    const onMessage = (message: Message) => {
      console.log("[VAPI Debug] Event: message", message.type);
      // VAPI transcript type can be "final"/"partial"
      if (message.type === "transcript" && message.transcriptType === "final") {
        const newMessage = { role: message.role, content: message.transcript };
        setMessages((prev) => [...prev, newMessage]);
      }
    };
    const onSpeechStart = () => {
      console.log("[VAPI Debug] Event: speech-start");
      setIsSpeaking(true);
    };
    const onSpeechEnd = () => {
      console.log("[VAPI Debug] Event: speech-end");
      setIsSpeaking(false);
    };
    const onError = (error: any) => {
      console.error("[VAPI Debug] Event: error", error);
      setError(error?.message ?? "Unknown VAPI Error");
      toast.error(error?.message ?? "Unknown VAPI Error");
    };

    vapi.on("call-start", onCallStart);
    vapi.on("call-end", onCallEnd);
    vapi.on("message", onMessage);
    vapi.on("speech-start", onSpeechStart);
    vapi.on("speech-end", onSpeechEnd);
    vapi.on("error", onError);

    return () => {
      vapi.off("call-start", onCallStart);
      vapi.off("call-end", onCallEnd);
      vapi.off("message", onMessage);
      vapi.off("speech-start", onSpeechStart);
      vapi.off("speech-end", onSpeechEnd);
      vapi.off("error", onError);
    };
  }, []);

  const handleGenerateFeedback = async (messages: SavedMessage[]) => {
    console.log("Generate Feedback here.");
    // server action for generateing feednack
    const { success, feedbackId: id } = await createFeedback({
      interviewId: interviewId,
      userId: userId,
      transcript: messages,
    });
    if (success && id) {
      router.push(`/interview/${interviewId}/feedback`);
    } else {
      console.log("Error saving FeedBack");
      router.push("/dashboard");
    }
  };

  useEffect(() => {
    if (callStatus === CallStatus.FINISHED) {
      console.log("[VAPI Debug] Call finished, type:", type);
      if (type === "generate") {
        if (!error) {
          toast.success("Interview generated! Redirecting to dashboard...");
          setTimeout(() => router.push("/dashboard"), 1500);
        }
      } else {
        handleGenerateFeedback(messages);
      }
    }
  }, [messages, callStatus, type, userId, error]);

  const handleCall = async () => {
    setCallStatus(CallStatus.CONNECTING);
    setError(null);

    try {
      console.log("[VAPI Debug] Starting call with type:", type);
      console.log("[VAPI Debug] User info:", { userName, userId });
      console.log(
        "[VAPI Debug] Workflow ID:",
        process.env.NEXT_PUBLIC_VAPI_WORKFLOW_ID
      );

      if (type === "generate") {
        console.log(
          "[VAPI Debug] Starting VAPI workflow for interview generation..."
        );
        const result = await vapi.start(
          undefined, // assistantId (leave undefined if using workflow)
          undefined, // squadId (if you don't use squads)
          undefined, // provider (leave undefined)
          process.env.NEXT_PUBLIC_VAPI_WORKFLOW_ID,
          {
            variableValues: {
              username: userName,
              userid: userId,
            },
          }
        );
        console.log("[VAPI Debug] Workflow started successfully:", result);
      } else {
        let formattedQuestions = "";
        if (questions) {
          formattedQuestions = questions
            .map((question: string) => `-${question}`)
            .join("\n");
        }
        console.log(
          "[VAPI Debug] Starting interview with questions:",
          formattedQuestions
        );
        await vapi.start(interviewer, {
          variableValues: {
            questions: formattedQuestions,
          },
        });
      }
    } catch (err: any) {
      console.error("[VAPI Debug] Error starting call:", err);
      const errorMessage = err?.message ?? "Could not start VAPI interview.";
      setError(errorMessage);
      toast.error(errorMessage);
      setCallStatus(CallStatus.INACTIVE);
    }
  };

  const handleDisconnect = async () => {
    setCallStatus(CallStatus.FINISHED);
    vapi.stop();
  };

  const lastestMessage = messages[messages.length - 1]?.content;
  const isCallInactiveOrFinished =
    callStatus === CallStatus.INACTIVE || callStatus === CallStatus.FINISHED;

  return (
    <>
      <div className="call-view">
        {/* AI Card */}
        <div className="card-interviewer">
          <div className="avatar">
            <Image
              src="/ai-avatar.png"
              alt="vapi"
              width={65}
              height={54}
              className="object-cover"
            />
            {isSpeaking && <span className="animate-speak" />}
          </div>
          <h3>AI Interviewer</h3>
        </div>
        {/* User Card */}
        <div className="card-border">
          <div className="card-content">
            <Image
              src="/user-avatar.png"
              alt="user avatar"
              className="rounded-full object-cover size-[120px]"
              width={540}
              height={540}
            />
            <h3>{userName}</h3>
          </div>
        </div>
      </div>
      {/* Transcript display */}
      {messages.length > 0 && (
        <div className="transcript-border">
          <div className="transcript">
            <p
              className={cn(
                "transition-opacity duration-500 animate-fadeIn opacity-100"
              )}
            >
              <strong>
                {messages[messages.length - 1].role === "assistant"
                  ? "AI:"
                  : "You:"}
              </strong>
              &nbsp;{messages[messages.length - 1].content}
            </p>
          </div>
        </div>
      )}
      {/* Error display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700 my-2">
          {error}
        </div>
      )}
      {/* Call Buttons */}
      <div className="w-full flex justify-center">
        {callStatus !== CallStatus.ACTIVE ? (
          <button
            className="relative btn-call"
            onClick={handleCall}
            disabled={callStatus === CallStatus.CONNECTING}
          >
            <span
              className={cn(
                "absolute animate-ping rounded-full opacity-75",
                callStatus !== CallStatus.CONNECTING && "hidden"
              )}
            />
            <span>{isCallInactiveOrFinished ? "Call" : ". . ."}</span>
          </button>
        ) : (
          <button
            className="btn-disconnect cursor-pointer"
            onClick={handleDisconnect}
          >
            End
          </button>
        )}
      </div>
    </>
  );
};

export default Agent;
