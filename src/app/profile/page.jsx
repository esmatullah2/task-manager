import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getUser } from "../auth/getUserSession";
import { redirect } from "next/navigation";
import { LogOutButton } from "@/components/LogOutButton";

export default async function ProfilePage() {
  const userData = await getUser();

  if (userData === null) {
    return redirect("/sign-in");
  }
  return (
    <div className="pt-8">
      <Card className="max-w-3xl w-full mx-auto">
        <CardHeader>
          <CardTitle>{userData.user.name}</CardTitle>
          <CardDescription>{userData.user.email}</CardDescription>
        </CardHeader>

        <CardFooter>
          <LogOutButton />
        </CardFooter>
      </Card>
    </div>
  );
}
