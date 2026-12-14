"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Lock, Sparkles } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ThemeControls } from "@/components/layout/theme-controls";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginSchema, type LoginInput } from "@/features/auth/schemas";

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: LoginInput) => {
    toast.info("Authentication preview", {
      description: `Supabase Auth will verify ${values.email} in Phase 04.`,
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="border-b">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="size-4" />
            </span>
            <span>ResolveAI</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/" className={buttonVariants({ variant: "ghost", size: "sm" })}>
              <ArrowLeft className="size-4" />
              <span>Back to Home</span>
            </Link>
            <ThemeControls />
          </div>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-2">
            <div className="flex items-center justify-between">
              <Badge variant="secondary">Auth Preview</Badge>
              <Lock className="size-4 text-muted-foreground" />
            </div>
            <CardTitle className="text-2xl">
              <h1>Sign in to ResolveAI</h1>
            </CardTitle>
            <CardDescription>
              Preview form validation with React Hook Form and Zod. Role-based Supabase Auth will be
              connected in Phase 04.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              <div className="space-y-2">
                <Label htmlFor="email">Corporate Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="alex.rivera@company.com"
                  aria-invalid={Boolean(errors.email)}
                  {...register("email")}
                />
                {errors.email ? (
                  <p className="text-xs text-destructive">{errors.email.message}</p>
                ) : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  aria-invalid={Boolean(errors.password)}
                  {...register("password")}
                />
                {errors.password ? (
                  <p className="text-xs text-destructive">{errors.password.message}</p>
                ) : null}
              </div>

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                Preview Sign In
              </Button>
            </form>

            <div className="space-y-2 border-t pt-4">
              <p className="text-xs font-medium text-muted-foreground">
                Quick preview access (no auth guard yet)
              </p>
              <div className="grid grid-cols-3 gap-2">
                <Link
                  href="/employee"
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  Employee
                </Link>
                <Link
                  href="/support"
                  className={buttonVariants({ variant: "outline", size: "sm" })}
                >
                  Support
                </Link>
                <Link href="/admin" className={buttonVariants({ variant: "outline", size: "sm" })}>
                  Admin
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
