import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { db } from "@/drizzle/db";
import Link from "next/link";
import { getUser } from "../auth/getUserSession";
import { and, eq } from "drizzle-orm";
import { TaskTable } from "@/drizzle/schema";
import { Trash2Icon } from "lucide-react";
import { redirect } from "next/navigation";
import DeleteTaskButton from "@/components/DeleteTaskButton";

export default async function TasksPage() {
  const userData = await getUser();
  if (userData == null) {
    return redirect("/sign-in");
  }

  const tasks = await db.query.TaskTable.findMany({
    where: and(
      eq(TaskTable.userId, userData.userId),
      eq(TaskTable.isDeleted, false)
    ),
  });

  if (tasks.length === 0) {
    return (
      <div className="pt-8">
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle>No Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <Button>
              <Link href="/tasks/new">Create New Task</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="pt-8 space-y-4">
      {tasks.map((task) => {
        return (
          <Card key={task.id} className="max-w-3xl mx-auto">
            <Link href={`/tasks/${task.id}`} className="block">
              <CardHeader>
                <CardTitle>{task.createdAt.toString()}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-semibold tracking-wide text-lg">
                  {task.content}
                </CardDescription>

                <CardDescription className="text-lg font-bold text-neutral-950">
                  <span className="text-neutral-500">Author:</span>{" "}
                  {userData.user.name.toUpperCase()}
                </CardDescription>
              </CardContent>
            </Link>
            <CardFooter>
              <DeleteTaskButton taskId={task.id} />
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
