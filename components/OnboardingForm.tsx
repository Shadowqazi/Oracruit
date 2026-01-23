"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { UserRole } from "@/types";
import { completeOnboarding } from "@/lib/actions/auth.action";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface OnboardingFormProps {
  user: {
    firstName: string;
    lastName: string;
  };
}

const roles: UserRole[] = [
  "Student",
  "Teacher",
  "Developer",
  "Software Engineer",
  "Other",
];

const OnboardingForm: React.FC<OnboardingFormProps> = ({ user }) => {
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [role, setRole] = useState<UserRole | "">("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !role) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await completeOnboarding({
        firstName,
        lastName,
        role: role as UserRole,
      });
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError("Failed to complete onboarding. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-10 w-full max-w-md mx-auto animate-in fade-in zoom-in duration-500">
      <div className="flex flex-col gap-3 justify-center items-center">
        <h2 className="text-white text-4xl font-black tracking-tighter">
          Complete Your <span className="text-primary-200">Profile</span>
        </h2>
        <p className="text-light-400 text-center max-w-[280px] text-sm font-medium leading-relaxed">
          Tell us a bit more about yourself to get started.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="form flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <Label className="label">First Name</Label>
          <Input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="input"
            placeholder="Enter your first name"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label className="label">Last Name</Label>
          <Input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="input"
            placeholder="Enter your last name"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label className="label">Your Professional Role</Label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as UserRole)}
            className="input appearance-none outline-none"
            required
          >
            <option value="" disabled className="bg-dark-200">
              Select your professional role
            </option>
            {roles.map((r) => (
              <option key={r} value={r} className="bg-dark-200">
                {r}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <p className="text-destructive-100 text-sm text-center font-medium">
            {error}
          </p>
        )}

        <Button type="submit" disabled={loading} className="btn">
          {loading ? "Saving..." : "Complete Setup"}
        </Button>
      </form>
    </div>
  );
};

export default OnboardingForm;
