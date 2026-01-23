"use client";
import { FormType } from "@/types";
import { SignIn, SignUp } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import Image from "next/image";

const AuthForm = ({ type }: { type: FormType }) => {
  const isSignIn = type === "sign-in";

  const appearance = {
    baseTheme: dark,
    elements: {
      rootBox: "w-full flex justify-center",
      card: "bg-dark-200/50 backdrop-blur-xl border border-light-600/10 shadow-2xl rounded-3xl overflow-hidden w-full max-w-md p-2",
      headerTitle: "text-white text-2xl font-bold tracking-tight",
      headerSubtitle: "text-light-400 text-sm",
      formButtonPrimary:
        "bg-primary-200 text-dark-100 hover:bg-primary-200/90 transition-all duration-300 rounded-full font-bold py-3 shadow-[0_0_20px_rgba(202,197,254,0.3)]",
      socialButtonsBlockButton:
        "bg-dark-300/50 border border-light-600/10 text-white hover:bg-dark-300 transition-all duration-200 rounded-full py-2.5",
      socialButtonsBlockButtonText: "font-medium",
      dividerLine: "bg-light-600/10",
      dividerText: "text-light-500 text-xs uppercase tracking-widest",
      formFieldLabel: "text-light-200 text-sm font-medium mb-1.5",
      formFieldInput:
        "bg-dark-300/50 border border-light-600/10 text-white rounded-full focus:border-primary-200/50 focus:ring-1 focus:ring-primary-200/50 transition-all duration-200 py-2.5 px-5",
      footerActionText: "text-light-500",
      footerActionLink:
        "text-primary-200 hover:text-primary-200/80 font-bold transition-colors duration-200",
      identityPreviewText: "text-white",
      identityPreviewEditButtonIcon: "hidden",
      identityPreviewEditButton: "hidden", // Restrict email editing during verification
      formResendCodeLink: "text-primary-200",
      otpCodeFieldInput:
        "bg-dark-300/50 border border-light-600/10 text-white rounded-full focus:border-primary-200/50",
      footer: "bg-transparent",
      main: "bg-transparent",
      form: "bg-transparent",
    },
    layout: {
      socialButtonsPlacement: "bottom",
      showOptionalFields: false,
    },
  };

  return (
    <div className="flex flex-col items-center justify-center gap-10 w-full animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col gap-3 justify-center items-center">
        <div className="relative">
          <div className="absolute -inset-4 bg-primary-200/20 blur-2xl rounded-full" />
          <Image
            src="/logo.svg"
            alt="logo"
            height={48}
            width={56}
            className="relative z-10"
          />
        </div>
        <h2 className="text-white text-4xl font-black tracking-tighter mt-2">
          Ora<span className="text-primary-200">Cruit</span>
        </h2>
        <p className="text-light-400 text-center max-w-[280px] text-sm font-medium leading-relaxed">
          Master your next interview with the power of AI.
        </p>
      </div>

      <div className="w-full max-w-md">
        {isSignIn ? (
          <SignIn
            appearance={appearance as any}
            routing="path"
            path="/sign-in"
            signUpUrl="/sign-up"
            forceRedirectUrl="/dashboard"
          />
        ) : (
          <SignUp
            appearance={appearance as any}
            routing="path"
            path="/sign-up"
            signInUrl="/sign-in"
            forceRedirectUrl="/onboarding"
          />
        )}
      </div>
    </div>
  );
};

export default AuthForm;
