import { syncUser } from "@/lib/actions/auth.action";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import React, { ReactNode } from "react";
import logo from "@/public/logo.svg";
import UserNav from "@/components/UserNav";
import { headers } from "next/headers";

const RootLayout = async ({ children }: { children: ReactNode }) => {
  // Proactively sync user data with Firestore
  const user = await syncUser();

  if (!user) {
    redirect("/sign-in");
  }

  const headerList = await headers();
  const pathname = headerList.get("x-pathname") || "";

  console.log(
    `[RootLayout] Path: ${pathname}, Onboarding: ${user.onboardingCompleted}`
  );

  // Enforce onboarding
  if (!user.onboardingCompleted && !pathname.startsWith("/onboarding")) {
    console.log("[RootLayout] Redirecting to /onboarding");
    redirect("/onboarding");
  }

  // If onboarding is completed, don't let them go back to /onboarding
  if (user.onboardingCompleted && pathname.startsWith("/onboarding")) {
    console.log("[RootLayout] Onboarding completed, redirecting to /dashboard");
    redirect("/dashboard");
  }

  return (
    <div className="root-layout">
      {!pathname.startsWith("/onboarding") && (
        <nav className="flex justify-between items-center">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Image src={logo} alt="logo" width={38} height={32} />
            <h2 className="text-primary-100 font-bold text-xl tracking-tight">
              OraCruit
            </h2>
          </Link>
          <UserNav user={user} />
        </nav>
      )}
      {children}
    </div>
  );
};

export default RootLayout;
