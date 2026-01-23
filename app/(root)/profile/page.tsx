import React from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/actions/auth.action";
import Image from "next/image";
import { UserRole } from "@/types";

const ProfilePage = async () => {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/sign-in");
  }

  if (!user.onboardingCompleted) {
    redirect("/onboarding");
  }

  return (
    <div className="flex flex-col gap-10 w-full max-w-4xl mx-auto animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col gap-3 justify-center items-center">
        <h2 className="text-white text-4xl font-black tracking-tighter">
          User <span className="text-primary-200">Profile</span>
        </h2>
        <p className="text-light-400 text-center max-w-[280px] text-sm font-medium leading-relaxed">
          Your personal information and account details.
        </p>
      </div>

      <div className="blue-gradient-dark rounded-3xl p-8 md:p-12 border border-light-600/10 shadow-2xl">
        <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center text-4xl font-bold text-dark-100 shadow-lg shadow-primary-100/20">
            {user.firstName?.[0] || user.name?.[0] || user.email?.[0] || "U"}
            {user.lastName?.[0] || ""}
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-extrabold mb-2 text-white">
              {user.name}
            </h1>
            <p className="text-primary-200 text-lg font-medium">
              {user.role} (Professional Role)
            </p>
            <p className="text-light-400">{user.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold border-b border-light-600/10 pb-2 text-white">
              Personal Information
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-light-400 text-sm uppercase tracking-wider">
                  First Name
                </p>
                <p className="text-xl font-medium text-white">
                  {user.firstName}
                </p>
              </div>
              <div>
                <p className="text-light-400 text-sm uppercase tracking-wider">
                  Last Name
                </p>
                <p className="text-xl font-medium text-white">
                  {user.lastName}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold border-b border-light-600/10 pb-2 text-white">
              Account Details
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-light-400 text-sm uppercase tracking-wider">
                  Professional Role
                </p>
                <p className="text-xl font-medium text-white">{user.role}</p>
              </div>
              <div>
                <p className="text-light-400 text-sm uppercase tracking-wider">
                  Joined
                </p>
                <p className="text-xl font-medium text-white">
                  {new Date(user.createdAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
