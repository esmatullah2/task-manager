"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { createTask, updateTask } from "@/actions/tasks";
import { useRouter } from "next/navigation";

export default function NewTaskForm(props) {
  const [task, setTask] = useState(props.taskContent ? props.taskContent : "");

  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();

    if (props.taskId) {
      await updateTask(props.taskId, task);
    } else {
      await createTask(task);
    }
    router.push("/tasks");
  }

  return (
    <form className="flex flex-col gap-y-4" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-y-2">
        <Label htmlFor="title">Title Content</Label>
        <Textarea
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task content"
          id="title"
          className="resize-none h-32"
        />
      </div>

      <Button type="submit" className="mt-5">
        Save Task
      </Button>
    </form>
  );
}
