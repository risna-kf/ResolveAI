"use client";

import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Database,
  FileSearch,
  GitBranch,
  Headset,
  Image as ImageIcon,
  Lock,
  ShieldCheck,
  Sparkles,
  Ticket,
  Workflow,
} from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { ThemeControls } from "@/components/layout/theme-controls";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const FEATURE_CARDS = [
  {
    title: "Intelligent AI Assistance",
    description: "Receive contextual, step-by-step technical troubleshooting.",
    icon: Bot,
    span: "md:col-span-2",
  },
  {
    title: "Multimodal Intelligence",
    description: "Analyse screenshots and understand technical error messages.",
    icon: ImageIcon,
    span: "md:col-span-1",
  },
  {
    title: "Enterprise Knowledge",
    description: "Retrieve accurate information from authorised organisational documents.",
    icon: FileSearch,
    span: "md:col-span-1",
  },
  {
    title: "Agentic Automation",
    description: "Automate support workflows through controlled AI agents.",
    icon: Workflow,
    span: "md:col-span-2",
  },
  {
    title: "Smart Ticketing",
    description: "Classify, prioritise, assign and track support requests.",
    icon: Ticket,
    span: "md:col-span-1",
  },
  {
    title: "AI Performance Insights",
    description: "Monitor support effectiveness and AI response reliability.",
    icon: BarChart3,
    span: "md:col-span-2",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Report",
    description: "Employees describe issues or upload error screenshots in the AI assistant.",
  },
  {
    step: "02",
    title: "Analyse",
    description: "Gemini and pgvector retrieve authorised internal IT documentation.",
  },
  {
    step: "03",
    title: "Troubleshoot",
    description: "Grounded step-by-step fixes guide self-service resolution with cited sources.",
  },
  {
    step: "04",
    title: "Resolve or Escalate",
    description: "With user approval, LangGraph prepares a structured ticket for IT Support.",
  },
];

const SHOWCASE_PORTALS = {
  employee: {
    label: "Employee Workspace",
    href: "/employee",
    summary:
      "Simple self-service portal with personal ticket overview, three-panel AI assistant, knowledge search, and notifications.",
    highlights: [
      "Personal ticket KPIs (Total, Open, In progress, Resolved)",
      "Three-panel AI assistant with screenshot upload and source citations",
      "Human-in-the-loop approval before creating a support ticket",
    ],
  },
  support: {
    label: "IT Support Workspace",
    href: "/support",
    summary:
      "Operational queue built for engineers to triage incidents, inspect AI summaries, record internal notes, and resolve tickets.",
    highlights: [
      "Priority ticket queue with SLA health and workload charts",
      "AI-generated issue summary and prior troubleshooting history",
      "Engineer-only internal notes and 6-stage lifecycle controls",
    ],
  },
  admin: {
    label: "Administrator Workspace",
    href: "/admin",
    summary:
      "Governance portal for managing RBAC users, RAG knowledge indexing, LangGraph workflows, AI evaluation targets, and audit logs.",
    highlights: [
      "RAG document management with chunk status and indexing controls",
      "Dedicated AI Evaluation Centre (Recall@5, citation correctness, macro-F1)",
      "Read-only LangGraph workflow trace and system audit log explorer",
    ],
  },
};

export function LandingPage() {
  const [activeShowcase, setActiveShowcase] = useState<keyof typeof SHOWCASE_PORTALS>("employee");
  const currentShowcase = SHOWCASE_PORTALS[activeShowcase];

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="size-4" />
            </span>
            <span>ResolveAI</span>
          </Link>

          <nav
            aria-label="Landing navigation"
            className="hidden items-center gap-6 text-sm md:flex"
          >
            <a
              href="#top"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Home
            </a>
            <a
              href="#features"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              How It Works
            </a>
            <a
              href="#technology"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Technology
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeControls />
            <Link href="/login" className={buttonVariants({ variant: "default", size: "sm" })}>
              Sign In
            </Link>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b bg-gradient-to-b from-indigo-500/8 via-background to-background">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-6 lg:col-span-6"
            >
              <Badge
                variant="outline"
                className="border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300"
              >
                NEXT-GENERATION ENTERPRISE IT SUPPORT
              </Badge>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                Intelligent IT Support. Reimagined with AI.
              </h1>
              <p className="max-w-xl text-base text-muted-foreground sm:text-lg">
                Resolve technical issues faster with AI-powered troubleshooting, enterprise
                knowledge retrieval and intelligent workflow automation.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/login" className={buttonVariants({ size: "lg" })}>
                  <span>Access Workspace</span>
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/employee/assistant"
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  Explore Demo
                </Link>
              </div>
              <p className="text-xs text-muted-foreground">
                Single-organisation enterprise scope • Three role-based portals (Employee, IT
                Support, Administrator)
              </p>
            </motion.div>

            {/* AI Product Preview Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <Card className="border-indigo-500/25 shadow-lg">
                <CardHeader className="border-b bg-muted/40 py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="size-2.5 rounded-full bg-emerald-500" />
                      <span className="text-sm font-medium">ResolveAI Assistant — Online</span>
                    </div>
                    <Badge variant="secondary" className="text-[11px]">
                      Illustrative Preview
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 pt-5">
                  <div className="ml-auto max-w-[85%] rounded-xl bg-primary px-4 py-2.5 text-sm text-primary-foreground">
                    <p className="mb-1 text-[11px] font-medium opacity-80">Employee</p>
                    <p>I can&apos;t connect to the company VPN.</p>
                  </div>

                  <div className="space-y-3 rounded-xl border bg-muted/40 p-4 text-sm">
                    <div className="flex items-center gap-2 text-xs font-medium text-indigo-600 dark:text-indigo-300">
                      <Sparkles className="size-3.5" />
                      <span>Searching authorised knowledge base</span>
                    </div>
                    <p>
                      I&apos;ve found a relevant troubleshooting guide in your organisation&apos;s
                      knowledge base.
                    </p>
                    <ul className="space-y-1 text-xs text-muted-foreground">
                      <li>• Verify active internet connectivity and restart the VPN client.</li>
                      <li>• Confirm approved gateway settings and UDP ports 500/4500.</li>
                    </ul>
                    <div className="flex items-center justify-between rounded-lg border bg-background px-3 py-2 text-xs">
                      <span className="font-medium">Source: VPN Troubleshooting Guide</span>
                      <Badge variant="outline">Enterprise RAG</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Problem Statement */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-6 rounded-2xl border bg-card p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-2 lg:col-span-5">
              <Badge variant="outline">Why ResolveAI</Badge>
              <h2 className="text-2xl font-semibold tracking-tight">
                Traditional IT helpdesks slow down both employees and engineers.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-xl border bg-muted/30 p-4">
                <p className="text-sm font-medium">Repeated Level-1 Bottlenecks</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  VPN, SSO, and printer issues fill engineering queues even when documented answers
                  already exist.
                </p>
              </div>
              <div className="rounded-xl border bg-muted/30 p-4">
                <p className="text-sm font-medium">Uncontrolled Chatbot Risks</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Generic chatbots hallucinate steps and lack approval gates or evaluation metrics.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Six Feature Bento Grid */}
        <section id="features" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="mb-8 max-w-2xl space-y-2">
            <Badge variant="outline">Platform Capabilities</Badge>
            <h2 className="text-3xl font-semibold tracking-tight">
              Built for grounded troubleshooting and controlled automation
            </h2>
            <p className="text-sm text-muted-foreground">
              Every capability connects an approachable employee experience with operational rigor
              for IT Support and Administrators.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {FEATURE_CARDS.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.title}
                  className={cn("transition-shadow hover:shadow-md", feature.span)}
                >
                  <CardHeader className="space-y-3">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                      <Icon className="size-5" />
                    </span>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="border-y bg-muted/30 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-8 max-w-2xl space-y-2">
              <Badge variant="outline">How It Works</Badge>
              <h2 className="text-3xl font-semibold tracking-tight">
                From technical issue to verified resolution
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((item) => (
                <Card key={item.step}>
                  <CardHeader className="space-y-2">
                    <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                      STEP {item.step}
                    </span>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Product Showcase */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <Badge variant="outline">Role-Based Portals</Badge>
              <h2 className="text-3xl font-semibold tracking-tight">
                One platform, three dedicated workspaces
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(Object.keys(SHOWCASE_PORTALS) as Array<keyof typeof SHOWCASE_PORTALS>).map(
                (key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveShowcase(key)}
                    className={buttonVariants({
                      variant: activeShowcase === key ? "default" : "outline",
                      size: "sm",
                    })}
                  >
                    {SHOWCASE_PORTALS[key].label.replace(" Workspace", "")}
                  </button>
                )
              )}
            </div>
          </div>

          <Card>
            <CardContent className="grid gap-6 pt-6 lg:grid-cols-12 lg:items-center">
              <div className="space-y-4 lg:col-span-7">
                <CardTitle className="text-2xl">{currentShowcase.label}</CardTitle>
                <p className="text-sm text-muted-foreground">{currentShowcase.summary}</p>
                <ul className="space-y-2">
                  {currentShowcase.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={currentShowcase.href}
                  className={buttonVariants({ variant: "default" })}
                >
                  <span>Preview {currentShowcase.label}</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>

              <div className="grid gap-3 rounded-xl border bg-muted/40 p-5 lg:col-span-5">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Portal Route</span>
                  <code className="rounded bg-background px-2 py-0.5 font-mono">
                    {currentShowcase.href}
                  </code>
                </div>
                <div className="rounded-lg border bg-background p-4">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <Headset className="size-4 text-indigo-500" />
                    <span>Shared Next.js Design System</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Reuses centralized navigation, Zod validation schemas, and FastAPI client
                    contracts across roles.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* AI Architecture & Security */}
        <section id="technology" className="border-t bg-muted/20 py-16">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2">
            <Card>
              <CardHeader className="space-y-2">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-300">
                  <Database className="size-4" />
                  <span className="text-xs font-semibold uppercase tracking-wide">
                    AI &amp; Backend Architecture
                  </span>
                </div>
                <CardTitle>Gemini, Enterprise RAG &amp; LangGraph</CardTitle>
                <CardDescription>
                  Sensitive AI keys, vector retrieval, and business rules stay on the FastAPI
                  server.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
                <div className="rounded-lg border bg-background p-3">
                  <p className="font-medium text-foreground">Gemini Multimodal</p>
                  <p className="mt-1 text-xs">Analyses error messages and uploaded screenshots.</p>
                </div>
                <div className="rounded-lg border bg-background p-3">
                  <p className="font-medium text-foreground">pgvector RAG</p>
                  <p className="mt-1 text-xs">Grounds replies in authorised internal documents.</p>
                </div>
                <div className="rounded-lg border bg-background p-3">
                  <p className="font-medium text-foreground">LangGraph Orchestration</p>
                  <p className="mt-1 text-xs">Enforces human approval before ticket creation.</p>
                </div>
                <div className="rounded-lg border bg-background p-3">
                  <p className="font-medium text-foreground">Evaluation Harness</p>
                  <p className="mt-1 text-xs">Tracks Recall@5, citation accuracy, and macro-F1.</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="space-y-2">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck className="size-4" />
                  <span className="text-xs font-semibold uppercase tracking-wide">
                    Enterprise Security
                  </span>
                </div>
                <CardTitle>RBAC, Approval Gates &amp; Auditing</CardTitle>
                <CardDescription>
                  Designed for a single organisation with strict server-side permission boundaries.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-start gap-2.5 rounded-lg border bg-background p-3">
                  <Lock className="mt-0.5 size-4 shrink-0 text-indigo-500" />
                  <div>
                    <p className="font-medium text-foreground">Invitation-Only Role Model</p>
                    <p className="text-xs">
                      Employees cannot self-register as IT Support or Administrators.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-lg border bg-background p-3">
                  <GitBranch className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                  <div>
                    <p className="font-medium text-foreground">Human-in-the-Loop Approvals</p>
                    <p className="text-xs">
                      AI drafts ticket payloads and waits for explicit confirmation before
                      execution.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Card className="border-indigo-500/30 bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-emerald-500/10">
            <CardContent className="flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center">
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold tracking-tight">
                  Ready to explore the ResolveAI workspaces?
                </h2>
                <p className="text-sm text-muted-foreground">
                  Preview the Employee, IT Support Engineer, and Administrator portals using
                  illustrative demonstration workflows.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/login" className={buttonVariants({ size: "lg" })}>
                  Access Workspace
                </Link>
                <Link
                  href="/employee/assistant"
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  Explore Demo
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6">
          <p>
            ResolveAI — Agentic AI &amp; Intelligent IT Support Platform (Frontend UI/UX Foundation)
          </p>
          <div className="flex items-center gap-4">
            <Link href="/employee" className="hover:text-foreground">
              Employee
            </Link>
            <Link href="/support" className="hover:text-foreground">
              IT Support
            </Link>
            <Link href="/admin" className="hover:text-foreground">
              Admin
            </Link>
            <a
              href="https://github.com/risna-kf/ResolveAI"
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
