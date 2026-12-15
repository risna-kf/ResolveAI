"use client";

import {
  ArrowRight,
  BarChart3,
  Bot,
  FileSearch,
  Headset,
  Image as ImageIcon,
  ShieldCheck,
  Sparkles,
  Ticket,
  User,
  Workflow,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { ThemeControls } from "@/components/layout/theme-controls";
import { buttonVariants } from "@/components/ui/button";

const FEATURE_CARDS = [
  {
    title: "Intelligent AI Assistance",
    description: "Step-by-step troubleshooting tailored to your exact technical issue.",
    icon: Bot,
  },
  {
    title: "Screenshot Analysis",
    description: "Upload error screenshots so ResolveAI reads codes and logs automatically.",
    icon: ImageIcon,
  },
  {
    title: "Verified IT Guides",
    description: "Answers come directly from your company's approved IT manuals.",
    icon: FileSearch,
  },
  {
    title: "Human-Approved Tickets",
    description:
      "Creates a support ticket with your troubleshooting history only when you approve.",
    icon: Workflow,
  },
  {
    title: "Smart Ticket Routing",
    description: "Automatically categorises, prioritises, and routes requests to the right team.",
    icon: Ticket,
  },
  {
    title: "Reliability & Insights",
    description: "Tracks queue health, resolution trends, and AI evaluation targets.",
    icon: BarChart3,
  },
];

const STEPS = [
  {
    step: "1",
    title: "Describe your issue",
    description: "Ask a question in plain language or attach an error screenshot.",
  },
  {
    step: "2",
    title: "Get guided fixes",
    description: "ResolveAI checks internal IT manuals and gives clear troubleshooting steps.",
  },
  {
    step: "3",
    title: "Escalate in one click",
    description: "If you still need help, approve creating a pre-filled ticket for IT Support.",
  },
];

export function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-foreground">
      {/* Clean Header */}
      <header className="sticky top-0 z-30 border-b border-border bg-surface-lowest/95 px-4 py-3.5 backdrop-blur-sm sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Zap className="size-4" />
            </span>
            <span className="font-heading text-base font-semibold tracking-tight">ResolveAI</span>
          </Link>

          <nav aria-label="Site navigation" className="hidden items-center gap-6 text-sm md:flex">
            <a href="#features" className="text-muted-foreground hover:text-foreground">
              Features
            </a>
            <a href="#how-it-works" className="text-muted-foreground hover:text-foreground">
              How It Works
            </a>
            <a href="#portals" className="text-muted-foreground hover:text-foreground">
              Portals
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeControls />
            <Link href="/login" className={buttonVariants({ variant: "outline", size: "sm" })}>
              Sign In
            </Link>
            <Link
              href="/employee/assistant"
              className={buttonVariants({ variant: "default", size: "sm" })}
            >
              Explore Demo
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-border bg-gradient-to-b from-primary/5 via-surface to-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-5 lg:col-span-6"
          >
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-surface-lowest px-3 py-1 text-xs font-medium text-muted-foreground">
              <Sparkles className="size-3.5 text-primary" />
              <span>Enterprise IT Support</span>
            </span>

            <h1 className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-5xl">
              Intelligent IT Support. Reimagined with AI.
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
              Get instant, step-by-step IT help grounded in your company&apos;s manuals—and escalate
              to IT Support in one click whenever you need a human.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/employee" className={buttonVariants({ size: "lg" })}>
                <span>Open Employee Helpdesk</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link href="/login" className={buttonVariants({ variant: "outline", size: "lg" })}>
                Sign In
              </Link>
            </div>
          </motion.div>

          {/* Clean Product Preview Card */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-border bg-surface-lowest p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-emerald-500" />
                  <span className="text-sm font-semibold">ResolveAI Assistant</span>
                </div>
                <span className="text-xs text-muted-foreground">Preview</span>
              </div>

              <div className="space-y-4 text-sm">
                <div className="ml-auto w-fit max-w-[85%] rounded-xl bg-primary px-4 py-2.5 text-primary-foreground">
                  I can&apos;t connect to the company VPN.
                </div>

                <div className="space-y-2.5 rounded-xl border border-border bg-surface-low p-4">
                  <p className="font-medium">
                    I&apos;ve found a relevant troubleshooting guide in your organisation&apos;s
                    knowledge base:
                  </p>
                  <ul className="space-y-1 text-xs text-muted-foreground">
                    <li>1. Verify active internet connectivity and restart the VPN client.</li>
                    <li>2. Confirm approved gateway settings and UDP ports 500/4500.</li>
                  </ul>
                  <div className="pt-1 text-xs font-medium text-primary">
                    Source: VPN Troubleshooting Guide.pdf • Page 4
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Portals */}
      <section id="portals" className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6">
          <h2 className="font-heading text-2xl font-semibold tracking-tight">
            Designed for every role in IT support
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Each team gets a focused workspace built for their daily tasks.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <Link
            href="/employee"
            className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface-lowest p-6 transition-colors hover:border-primary"
          >
            <div className="space-y-2">
              <User className="size-5 text-primary" />
              <h3 className="font-heading text-lg font-semibold">Employee Helpdesk</h3>
              <p className="text-sm text-muted-foreground">
                Ask AI for instant troubleshooting, submit tickets, and read IT help guides.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
              <span>Open Employee view</span>
              <ArrowRight className="size-4" />
            </span>
          </Link>

          <Link
            href="/support"
            className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface-lowest p-6 transition-colors hover:border-primary"
          >
            <div className="space-y-2">
              <Headset className="size-5 text-sky-600 dark:text-sky-400" />
              <h3 className="font-heading text-lg font-semibold">IT Support Desk</h3>
              <p className="text-sm text-muted-foreground">
                Triage incoming tickets, review AI summaries, and resolve issues faster.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
              <span>Open Support view</span>
              <ArrowRight className="size-4" />
            </span>
          </Link>

          <Link
            href="/admin"
            className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface-lowest p-6 transition-colors hover:border-primary"
          >
            <div className="space-y-2">
              <ShieldCheck className="size-5 text-emerald-600 dark:text-emerald-400" />
              <h3 className="font-heading text-lg font-semibold">Admin Console</h3>
              <p className="text-sm text-muted-foreground">
                Manage users, upload knowledge documents, inspect AI evaluation, and audit logs.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
              <span>Open Admin view</span>
              <ArrowRight className="size-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-border bg-surface-low/50 py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-6 font-heading text-2xl font-semibold tracking-tight">
            Core capabilities
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-xl border border-border bg-surface-lowest p-5"
                >
                  <Icon className="size-5 text-primary" />
                  <h3 className="mt-3 font-heading text-base font-semibold">{card.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{card.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="mb-6 font-heading text-2xl font-semibold tracking-tight">How it works</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {STEPS.map((item) => (
            <div key={item.step} className="rounded-xl border border-border bg-surface-lowest p-5">
              <span className="inline-flex size-7 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                {item.step}
              </span>
              <h3 className="mt-3 font-heading text-base font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-auto border-t border-border bg-surface-lowest px-4 py-6 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>ResolveAI — Enterprise IT Support &amp; AI Assistance</p>
          <div className="flex items-center gap-5">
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
