"use client";
import { SignOutButton } from "@clerk/nextjs";
import { Button } from "./ui/button";

const LogoutButton = () => {
  return (
    <SignOutButton redirectUrl="/">
      <Button className="bg-red-600 text-white hover:bg-red-700 cursor-pointer rounded-full px-6">
        Logout
      </Button>
    </SignOutButton>
  );
};

export default LogoutButton;
