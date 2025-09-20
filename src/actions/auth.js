"use server";

import {
  comparePasswords,
  createUserSession,
  generateSalt,
  hashPassword,
} from "@/app/auth/hashPassword";
import { db } from "@/drizzle/db";
import { SessionTable, UserTable } from "@/drizzle/schema";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function signUp(data) {
  const existingUser = await db.query.UserTable.findFirst({
    where: eq(UserTable.email, data.email),
  });

  if (existingUser) {
    return "Unable to create an account, this email address is already existed.";
  }

  const salt = generateSalt();

  const hashPass = await hashPassword(data.password, salt);

  const [newUser] = await db
    .insert(UserTable)
    .values({
      email: data.email,
      password: hashPass,
      name: data.name,
      salt: salt,
    })
    .returning();

  await createUserSession(newUser);
}

export async function signIn(data) {
  const existingUser = await db.query.UserTable.findFirst({
    where: eq(UserTable.email, data.email),
  });

  if (existingUser == null) {
    return "Unable to log in, you didn't have an account.";
  }

  const isCorrectPassword = await comparePasswords(
    data.password,
    existingUser.password,
    existingUser.salt
  );

  if (!isCorrectPassword) {
    return "Unable to log you in, Password is not correct";
  }

  await createUserSession(existingUser);
}

export async function handleLogOut() {
  const myCookies = await cookies();
  const sessionId = myCookies.get("sessionId")?.value;

  if (sessionId) {
    return;
  }

  await db.delete(SessionTable).where(eq(SessionTable.sessionId, sessionId));
  myCookies.delete("session-id");
  redirect("/");
}
