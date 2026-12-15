"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Mail } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { AuthShell } from "@/components/layout/auth-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { forgotPasswordSchema, type ForgotPasswordInput } from "@/features/auth/schemas";

export default function ForgotPasswordPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = (data: ForgotPasswordInput) => {
    toast.success("Password reset request preview", {
      description: `If ${data.email} is active, a recovery email will be dispatched in Phase 04.`,
    });
  };

  return (
    <AuthShell>
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl">
              <h1>Forgot password</h1>
            </CardTitle>
            <Mail className="size-4 text-muted-foreground" />
          </div>
          <CardDescription>
            Enter your work email address to receive password recovery instructions.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div className="space-y-2">
              <Label htmlFor="reset-email">Work Email</Label>
              <Input
                id="reset-email"
                type="email"
                placeholder="alex.rivera@company.com"
                {...register("email")}
              />
              {errors.email ? (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              ) : null}
            </div>
            <Button type="submit" className="w-full">
              Send Reset Instructions
            </Button>
          </form>
          <div className="flex justify-between text-xs text-muted-foreground">
            <Link href="/login" className="text-primary hover:underline">
              Back to Sign In
            </Link>
            <Link href="/reset-password" className="hover:text-foreground hover:underline">
              Preview Reset Screen
            </Link>
          </div>
        </CardContent>
      </Card>
    </AuthShell>
  );
}
