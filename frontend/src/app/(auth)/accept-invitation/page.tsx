"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { UserPlus } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { AuthShell } from "@/components/layout/auth-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { acceptInvitationSchema, type AcceptInvitationInput } from "@/features/auth/schemas";

export default function AcceptInvitationPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AcceptInvitationInput>({
    resolver: zodResolver(acceptInvitationSchema),
    defaultValues: { fullName: "", password: "", confirmPassword: "" },
  });

  const onSubmit = (data: AcceptInvitationInput) => {
    toast.success("Invitation activation preview", {
      description: `Account setup validated for ${data.fullName}.`,
    });
  };

  return (
    <AuthShell>
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2">
          <div className="flex items-center justify-between">
            <Badge variant="secondary">Invitation Verified</Badge>
            <UserPlus className="size-4 text-muted-foreground" />
          </div>
          <CardTitle className="text-2xl">
            <h1>Accept organisation invite</h1>
          </CardTitle>
          <CardDescription>
            Assigned role: <strong>Employee</strong> (assigned by Administrator). Set your name and
            password to activate your workspace.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div className="space-y-2">
              <Label htmlFor="full-name">Full Name</Label>
              <Input id="full-name" placeholder="Daniel Okafor" {...register("fullName")} />
              {errors.fullName ? (
                <p className="text-xs text-destructive">{errors.fullName.message}</p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="invite-password">Password</Label>
              <Input id="invite-password" type="password" {...register("password")} />
              {errors.password ? (
                <p className="text-xs text-destructive">{errors.password.message}</p>
              ) : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="invite-confirm">Confirm Password</Label>
              <Input id="invite-confirm" type="password" {...register("confirmPassword")} />
              {errors.confirmPassword ? (
                <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>
              ) : null}
            </div>
            <Button type="submit" className="w-full">
              Activate Account
            </Button>
          </form>
          <p className="text-center text-xs text-muted-foreground">
            Already activated?{" "}
            <Link href="/login" className="text-primary hover:underline">
              Return to Sign In
            </Link>
          </p>
        </CardContent>
      </Card>
    </AuthShell>
  );
}
