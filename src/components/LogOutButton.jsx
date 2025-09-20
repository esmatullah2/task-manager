"use client";

import { handleLogOut } from "@/actions/auth";
import { Button } from "./ui/button";

export function LogOutButton() {
  return <Button onClick={async () => await handleLogOut()}>Log Out</Button>;
}
