import { FileQuestion } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader className="items-center space-y-2">
          <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <FileQuestion className="size-6" />
          </span>
          <CardTitle className="text-2xl">Page not found</CardTitle>
          <CardDescription>
            The ResolveAI route you requested does not exist or has moved.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center gap-3">
          <Link href="/" className={buttonVariants({ variant: "outline" })}>
            Landing Page
          </Link>
          <Link href="/employee" className={buttonVariants({ variant: "default" })}>
            Employee Portal
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
