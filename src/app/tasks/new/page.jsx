import { getUser } from "@/app/auth/getUserSession";
import NewTaskForm from "@/components/NewTaskForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { redirect } from "next/navigation";

export default async function NewTaskPage() {
  const userData = await getUser();

  if (userData == null) {
    return redirect("/sign-in");
  }

  return (
    <div className="pt-12">
      <Card className="max-w-5xl mx-auto">
        <CardHeader>
          <CardTitle>New Task</CardTitle>
          <CardDescription>
            Create a new task to stay organized and productive.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <NewTaskForm />
        </CardContent>
      </Card>
    </div>
  );
}
