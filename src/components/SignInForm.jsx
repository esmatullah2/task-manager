"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { createTask } from "@/actions/tasks";
import { useRouter } from "next/navigation";
import { signIn, signUp } from "@/actions/auth";
import Link from "next/link";

export default function SignInForm() {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const response = await signIn({ email, password });

    if (response) {
      setErrorMsg(response);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <h2 className="text-red-500">{errorMsg}</h2>

      <div className="flex flex-col gap-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter Your email"
          id="email"
        />
      </div>
      <div className="flex flex-col gap-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          value={password}
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter Your password"
          id="password"
        />
      </div>
      <div className="flex justify-between">
        <Button type="submit" className="mt-5">
          Log In
        </Button>

        <Button variant="ghost" asChild>
          <Link href="/sign-up">Sing up</Link>
        </Button>
      </div>
    </form>
  );
}
