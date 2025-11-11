"use client";

import React from "react";
import { Button } from "./ui/button";
import { logOut } from "@/actions/logout";
import { LogOut } from "lucide-react";

export default function SignOutBtn() {
  const handleSignOut = async () => {
    await logOut();
    window.location.reload();
  };
  return (
    <Button
      variant={"outline"}
      className="flex items-center justify-start w-full gap-2 py-4"
      onClick={handleSignOut}
    >
      <LogOut /> Sign Out
    </Button>
  );
}
