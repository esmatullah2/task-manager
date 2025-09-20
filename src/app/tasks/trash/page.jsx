import DropTaskButton from "@/components/DropTaskButton";
import TaskRestoreButton from "@/components/TaskRestoreButton";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { db } from "@/drizzle/db";
import { TaskTable } from "@/drizzle/schema";
import { eq } from "drizzle-orm";
import { ArchiveRestoreIcon, Trash2Icon } from "lucide-react";

export default async function TrashPage(params) {
  const tasks = await db.query.TaskTable.findMany({
    where: eq(TaskTable.isDeleted, true),
  });

  return (
    <div className="pt-8 space-y-4">
      {tasks.map((task) => {
        return (
          <Card key={task.id} className="max-w-3xl mx-auto">
            <CardHeader>
              <CardDescription className="font-bold">
                {task.content}
              </CardDescription>
            </CardHeader>

            <CardFooter className="flex justify-end gap-2">
              <TaskRestoreButton taskId={task.id} />
              <DropTaskButton taskId={task.id} />
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
