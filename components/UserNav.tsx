"use client";

import React from "react";
import Link from "next/link";
import { User } from "@/types";
import { useClerk } from "@clerk/nextjs";
import { User as UserIcon, LogOut } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface UserNavProps {
  user: User;
}

const UserNav: React.FC<UserNavProps> = ({ user }) => {
  const { signOut } = useClerk();

  const handleLogout = async () => {
    await signOut();
    window.location.href = "/";
  };

  const initials = (
    (user.firstName?.[0] || "") + (user.lastName?.[0] || "") ||
    user.name?.[0] ||
    user.email?.[0] ||
    "U"
  ).toUpperCase();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="relative h-10 w-10 rounded-full outline-none hover:opacity-80 transition-opacity">
          <Avatar className="h-10 w-10 border border-white/10">
            <AvatarImage src="" alt={user.name} />
            <AvatarFallback className="bg-gradient-to-br from-primary-100 to-primary-200 text-white font-bold">
              {initials}
            </AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="w-48 blue-gradient-dark border-white/10 text-white p-2"
        align="end"
        forceMount
      >
        <DropdownMenuItem
          asChild
          className="cursor-pointer focus:bg-white/10 focus:text-white rounded-lg"
        >
          <Link href="/profile" className="flex items-center w-full">
            <UserIcon className="mr-2 h-4 w-4" />
            <span>Profile</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-white/5 my-2" />
        <DropdownMenuItem
          onClick={handleLogout}
          className="cursor-pointer text-red-400 focus:bg-red-500/10 focus:text-red-400 rounded-lg"
        >
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserNav;
