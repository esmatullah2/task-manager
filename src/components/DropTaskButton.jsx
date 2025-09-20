"use client";

import { Trash2Icon } from "lucide-react";
import { Button } from "./ui/button";
import { dropTask } from "@/actions/tasks";
import { useRouter } from "next/navigation";

export default async function DropTaskButton(props) {
  const router = useRouter();

  return (
    <Button
      variant="destructive"
      size="sm"
      onClick={async () => {
        dropTask(props.taskId);
        router.refresh();
        console.log(props.taskId);
      }}
    >
      <Trash2Icon />
      Delete
    </Button>
  );
}
