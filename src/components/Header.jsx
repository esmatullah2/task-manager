import { getUser } from "@/app/auth/getUserSession";
import { db } from "@/drizzle/db";
import { TaskTable } from "@/drizzle/schema";
import { eq } from "drizzle-orm";
import {
  ClipboardList,
  ListTodoIcon,
  LogInIcon,
  PlusIcon,
  Trash2Icon,
  User2Icon,
} from "lucide-react";
import Link from "next/link";

export default async function Header() {
  const userData = await getUser();

  let count = 0;
  if (userData) {
    count = await db
      .select()
      .from(TaskTable)
      .where(eq(TaskTable.isDeleted, true))
      .then((rows) => rows.length);
  }
  return (
    <header className="w-full h-16 border-b border-gray-200 fixed top-0 backdrop-blur-md">
      <div className="flex justify-between items-center h-full px-6">
        <Link href="/" className="flex justify-center items-center">
          {/* <ClipboardList className="w-6 h-6" /> */}
          {userData != null ? (
            <span
              className="border-4 border-amber-500 rounded-full bg-secondary size-11
             flex items-center justify-center shadow font-bold text-2xl text-neutral-700 
             hover:scale-110 transition-all hover:text-2xl "
            >
              {userData.user.name.at(0)}
            </span>
          ) : null}
        </Link>

        <ul className="flex gap-x-3 items-center">
          <li>
            <Link
              href="/tasks"
              className="flex items-center justify-center gap-x-1"
            >
              <ListTodoIcon className="inline-block w-5 h-5" />
              <span>Tasks</span>
            </Link>
          </li>
          <li>
            <Link
              href="/tasks/new"
              className="flex items-center justify-center gap-x-1"
            >
              <PlusIcon className="inline-block w-5 h-5" />
              <span>New Task</span>
            </Link>
          </li>
          <li className="relative">
            <Link
              href="/tasks/trash"
              className="flex items-center justify-center gap-x-1 relative"
            >
              <Trash2Icon className="inline-block w-5 h-5" />
              <span>Trash</span>

              {count > 0 ? (
                <p className="absolute -top-4 left-0 bg-red-600 text-white text-xs font-bold rounded-full px-2 py-0.5">
                  {count}
                </p>
              ) : null}
            </Link>
          </li>

          {userData ? (
            <li>
              <Link
                href="/profile"
                className="flex items-center justify-center gap-x-1"
              >
                <User2Icon className="inline-block w-5 h-5" />
                <span>Profile</span>
              </Link>
            </li>
          ) : (
            <li>
              <Link
                href="/sign-in"
                className="flex items-center justify-center gap-x-1"
              >
                <LogInIcon className="inline-block w-5 h-5" />
                <span>Log in</span>
              </Link>
            </li>
          )}
        </ul>
      </div>
    </header>
  );
}
