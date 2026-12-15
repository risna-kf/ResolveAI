import { ShieldAlert } from "lucide-react";
import Link from "next/link";
import { AuthShell } from "@/components/layout/auth-shell";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AccessDeniedPage() {
  return (
    <AuthShell>
      <Card className="w-full max-w-md border-destructive/30">
        <CardHeader className="space-y-2">
          <div className="flex items-center justify-between">
            <Badge variant="destructive">403 — Access Denied</Badge>
            <ShieldAlert className="size-5 text-destructive" />
          </div>
          <CardTitle className="text-2xl">
            <h1>You do not have access to this resource</h1>
          </CardTitle>
          <CardDescription>
            Your organisational role does not permit viewing this workspace or administrative route.
            If your account is inactive or needs role elevation, contact your IT Administrator.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Link href="/employee" className={buttonVariants({ variant: "default" })}>
            Return to Employee Portal
          </Link>
          <Link href="/login" className={buttonVariants({ variant: "outline" })}>
            Switch Account
          </Link>
        </CardContent>
      </Card>
    </AuthShell>
  );
}
