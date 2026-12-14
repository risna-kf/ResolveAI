import { ArrowRight, Bot, Headset, Shield, Sparkles } from "lucide-react";
import Link from "next/link";
import { ThemeControls } from "@/components/layout/theme-controls";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const PORTAL_CARDS = [
  {
    title: "Employee Portal",
    href: "/employee",
    description:
      "Ask the AI troubleshooting assistant, submit support tickets, and search internal IT knowledge.",
    badge: "Self-Service",
    icon: Bot,
  },
  {
    title: "IT Support Portal",
    href: "/support",
    description:
      "Triage incoming queues, work on assigned incidents, and inspect past resolution history.",
    badge: "Operations",
    icon: Headset,
  },
  {
    title: "Administrator Portal",
    href: "/admin",
    description:
      "Manage users, RAG knowledge sources, SLA analytics, AI configuration, and audit trails.",
    badge: "Governance",
    icon: Shield,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="size-4" />
            </span>
            <span>ResolveAI</span>
            <Badge variant="secondary" className="hidden sm:inline-flex">
              Phase 02 Foundation
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/login" className={buttonVariants({ variant: "outline", size: "sm" })}>
              Login Preview
            </Link>
            <ThemeControls />
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-12 px-4 py-12 sm:px-6">
        <section className="max-w-3xl space-y-5">
          <Badge variant="outline">Enterprise IT Service Workspace</Badge>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Intelligent IT support across employees, engineers, and administrators.
          </h1>
          <p className="text-base text-muted-foreground sm:text-lg">
            ResolveAI separates self-service AI triage, engineering queues, and platform governance
            into dedicated portals backed by a centralized FastAPI service layer.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/employee" className={buttonVariants({ size: "lg" })}>
              <span>Open Employee Portal</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/login" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Preview Authentication
            </Link>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          {PORTAL_CARDS.map((portal) => {
            const Icon = portal.icon;
            return (
              <Card key={portal.href} className="flex flex-col justify-between">
                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-muted">
                      <Icon className="size-5" />
                    </span>
                    <Badge variant="secondary">{portal.badge}</Badge>
                  </div>
                  <CardTitle>{portal.title}</CardTitle>
                  <CardDescription>{portal.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link
                    href={portal.href}
                    className={buttonVariants({
                      variant: "outline",
                      className: "w-full justify-between",
                    })}
                  >
                    <span>Enter {portal.title}</span>
                    <ArrowRight className="size-4" />
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </section>
      </main>
    </div>
  );
}
