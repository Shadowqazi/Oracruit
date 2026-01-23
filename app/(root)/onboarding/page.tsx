import React from "react";
import { redirect } from "next/navigation";
import { syncUser } from "@/lib/actions/auth.action";
import OnboardingForm from "@/components/OnboardingForm";

const OnboardingPage = async () => {
  const user = await syncUser();

  if (!user) {
    redirect("/sign-in");
  }

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
      <OnboardingForm
        user={{
          firstName: user.firstName || "",
          lastName: user.lastName || "",
        }}
      />
    </div>
  );
};

export default OnboardingPage;
