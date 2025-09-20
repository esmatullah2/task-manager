"use server";

import { getUser } from "@/app/auth/getUserSession";
import { db } from "@/drizzle/db";
import { TaskTable } from "@/drizzle/schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

export async function createTask(taskValue) {
  const userData = await getUser();

  if (userData == null) return redirect("/sign-in");

  await db.insert(TaskTable).values({
    content: taskValue,
    userId: userData.userId,
  });
}

export async function updateTask(taskId, taskValue) {
  await db
    .update(TaskTable)
    .set({ content: taskValue })
    .where(eq(TaskTable.id, taskId));
}

export async function deleteTasks(taskId) {
  await db
    .update(TaskTable)
    .set({ isDeleted: true })
    .where(eq(TaskTable.id, taskId));
}

export async function restoreTask(taskId) {
  await db
    .update(TaskTable)
    .set({ isDeleted: false })
    .where(eq(TaskTable.id, taskId));
}

export async function dropTask(taskId) {
  await db.delete(TaskTable).where(eq(TaskTable.id, taskId));
}
