import { Button } from "@/components/ui/button";
import { db } from "@/drizzle/db";
import { TaskTable } from "@/drizzle/schema";
import Link from "next/link";

export default async function Home() {
  return (
    <div className="h-screen bg-gradient-to-br from-orange-60 to-70%">
      <div className="flex flex-col gap-y-6 items-center justify-center ">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl xl:text-7xl text-center text-balance mt-16">
          Get yourself done with our Task Manager app
        </h1>
        <p className="text-center text-balance text-lg text-neutral-500">
          This is a simple task manager app built with Next.js and Drizzle ORM.
          This is a simple task manager app built with Next.js and Drizzle ORM.
          This is a simple task manager app built with Next.js and Drizzle ORM.
        </p>
        <Button size="lg" asChild>
          <Link href="/tasks/new">Get Started</Link>
        </Button>
      </div>
    </div>
  );
}
