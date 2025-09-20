"use client";

import { Trash2Icon } from "lucide-react";
import { Button } from "./ui/button";
import { deleteTasks } from "@/actions/tasks";
import { useRouter } from "next/navigation";

export default function DeleteTaskButton(props) {
  const router = useRouter();
  return (
    <Button
      variant="destructive"
      size="sm"
      className="ml-auto"
      onClick={async () => {
        deleteTasks(props.taskId);
        router.refresh();
      }}
    >
      <span className="sr-only">Delete Task</span>
      Delete
      <Trash2Icon />
    </Button>
  );
}
