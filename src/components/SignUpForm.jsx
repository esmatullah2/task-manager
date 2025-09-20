"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { createTask } from "@/actions/tasks";
import { useRouter } from "next/navigation";
import { signUp } from "@/actions/auth";
import Link from "next/link";

export default function SignUpForm() {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const response = await signUp({ name, email, password });

    if (response) {
      setErrorMsg(response);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <h2 className="text-red-500">{errorMsg}</h2>
      <div className="flex flex-col gap-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter Your name"
          id="name"
        />
      </div>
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
          Create Account
        </Button>

        <Button variant="ghost" asChild>
          <Link href="/sign-in">Already have an account? Sign In</Link>
        </Button>
      </div>
    </form>
  );
}
