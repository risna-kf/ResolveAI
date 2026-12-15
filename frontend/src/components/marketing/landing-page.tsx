"use client";

import {
  ArrowRight,
  BarChart3,
  Bot,
  Database,
  Eye,
  EyeOff,
  FileSearch,
  GitBranch,
  Headset,
  Image as ImageIcon,
  Lock,
  ShieldCheck,
  Sparkles,
  Ticket,
  User,
  Workflow,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { ThemeControls } from "@/components/layout/theme-controls";
import { cn } from "@/lib/utils";

const ROLE_TARGETS = [
  { key: "employee", label: "Employee", href: "/employee" },
  { key: "support", label: "Support", href: "/support" },
  { key: "admin", label: "Admin", href: "/admin" },
] as const;

const FEATURE_CARDS = [
  {
    title: "Intelligent AI Assistance",
    description: "Receive contextual, step-by-step technical troubleshooting.",
    icon: Bot,
  },
  {
    title: "Multimodal Intelligence",
    description: "Analyse screenshots and understand technical error messages.",
    icon: ImageIcon,
  },
  {
    title: "Enterprise Knowledge",
    description: "Retrieve accurate information from authorised organisational documents.",
    icon: FileSearch,
  },
  {
    title: "Agentic Automation",
    description: "Automate support workflows through controlled AI agents.",
    icon: Workflow,
  },
  {
    title: "Smart Ticketing",
    description: "Classify, prioritise, assign and track support requests.",
    icon: Ticket,
  },
  {
    title: "AI Performance Insights",
    description: "Monitor support effectiveness and AI response reliability.",
    icon: BarChart3,
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Report",
    description: "Employees describe issues or attach error screenshots in the AI assistant.",
  },
  {
    step: "02",
    title: "Analyse",
    description: "Gemini multimodal and pgvector search authorised enterprise IT manuals.",
  },
  {
    step: "03",
    title: "Troubleshoot",
    description: "Grounded step-by-step troubleshooting guides self-service resolution.",
  },
  {
    step: "04",
    title: "Resolve or Escalate",
    description: "With user approval, LangGraph creates a structured support ticket.",
  },
];

export function LandingPage() {
  const [selectedRole, setSelectedRole] = useState<(typeof ROLE_TARGETS)[number]>(ROLE_TARGETS[0]);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-surface text-foreground">
      {/* Top Site Navigation matching Stitch zip4 */}
      <header className="sticky top-0 z-30 border-b border-border bg-surface-lowest/95 px-6 py-4 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-sm bg-primary text-primary-foreground">
              <Zap className="size-[18px]" />
            </span>
            <span className="font-heading text-base font-semibold tracking-tight">ResolveAI</span>
            <span className="hidden rounded-sm border border-border bg-surface-low px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground sm:inline-block">
              Enterprise
            </span>
          </div>

          <nav aria-label="Site navigation" className="hidden items-center gap-6 md:flex">
            <a
              href="#portals"
              className="text-[13px] font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              Portals
            </a>
            <a
              href="#features"
              className="text-[13px] font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-[13px] font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              How It Works
            </a>
            <a
              href="#technology"
              className="text-[13px] font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              Technology
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeControls />
            <Link
              href="/employee/assistant"
              className="inline-flex items-center gap-1.5 rounded-sm bg-coral px-3.5 py-2 text-[13px] font-semibold text-coral-foreground transition-opacity hover:opacity-90"
            >
              <Bot className="size-[18px]" />
              <span>Explore Demo</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero + Embedded Enterprise Sign-In Card matching Stitch zip4 */}
      <section className="relative overflow-hidden border-b border-border bg-[radial-gradient(ellipse_at_top_left,_rgba(255,138,91,0.12),_transparent_50%),radial-gradient(ellipse_at_bottom_right,_rgba(185,199,224,0.12),_transparent_55%)]">
        <div className="mx-auto max-w-[1280px] px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left 7 Cols */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-6 lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 self-start rounded-sm border border-border bg-surface-lowest/90 px-2.5 py-1">
                <span className="size-2 rounded-full bg-coral" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-wider">
                  Next-Generation Enterprise IT Support
                </span>
              </div>

              <h1 className="max-w-2xl font-heading text-3xl font-bold tracking-tight text-balance sm:text-[40px] sm:leading-[48px]">
                Intelligent IT Support. Reimagined with AI.
              </h1>

              <p className="max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                Resolve technical issues faster with AI-powered troubleshooting, enterprise
                knowledge retrieval and intelligent workflow automation.
              </p>

              {/* Architectural Proof Strip (zero fabricated metrics per Master Guide) */}
              <div className="grid max-w-xl grid-cols-3 gap-3 pt-1">
                <div className="rounded-md border border-border bg-surface-lowest/90 p-3.5">
                  <p className="font-heading text-lg font-semibold text-coral tabular-nums">
                    3 Portals
                  </p>
                  <p className="text-xs text-muted-foreground">Role-based scope</p>
                </div>
                <div className="rounded-md border border-border bg-surface-lowest/90 p-3.5">
                  <p className="font-heading text-lg font-semibold text-emerald-400">RAG Cited</p>
                  <p className="text-xs text-muted-foreground">Authorised docs</p>
                </div>
                <div className="rounded-md border border-border bg-surface-lowest/90 p-3.5">
                  <p className="font-heading text-lg font-semibold">Approved</p>
                  <p className="text-xs text-muted-foreground">Human-in-the-loop</p>
                </div>
              </div>

              {/* AI Product Preview Mini-Card (Master Guide Section 03 p. 6) */}
              <div className="max-w-xl rounded-md border border-border bg-surface-lowest p-4">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Sparkles className="size-3.5 text-coral" />
                    <span>ResolveAI Assistant — Online (Preview)</span>
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    VPN Troubleshooting Guide
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  <strong className="text-foreground">Employee:</strong> I can&apos;t connect to the
                  company VPN.
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  <strong className="text-coral">ResolveAI:</strong> I&apos;ve found a relevant
                  troubleshooting guide in your organisation&apos;s knowledge base.
                </p>
              </div>
            </motion.div>

            {/* Right 5 Cols: Enterprise Sign-In Card matching Stitch zip4 */}
            <div className="lg:col-span-5">
              <div className="flex flex-col gap-4 rounded-md border border-border bg-surface-lowest p-6">
                <header className="flex flex-col gap-1">
                  <h2 className="font-heading text-xl font-semibold">Sign in to ResolveAI</h2>
                  <p className="text-xs text-muted-foreground">
                    Select a workspace role preview or sign in with your corporate account.
                  </p>
                </header>

                {/* Role Selector Tabs */}
                <div
                  className="grid grid-cols-3 gap-1 rounded-sm border border-border bg-surface-low p-1"
                  role="tablist"
                  aria-label="Select portal role"
                >
                  {ROLE_TARGETS.map((role) => {
                    const active = role.key === selectedRole.key;
                    return (
                      <button
                        key={role.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedRole(role)}
                        className={cn(
                          "rounded-sm px-2 py-1.5 text-center text-[11px] font-semibold transition-colors",
                          active
                            ? "border border-border bg-surface-lowest text-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {role.label}
                      </button>
                    );
                  })}
                </div>

                <form
                  className="flex flex-col gap-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                  }}
                >
                  <label className="flex flex-col gap-1">
                    <span className="text-xs font-medium">Work email</span>
                    <input
                      type="email"
                      defaultValue="alex.rivera@resolveai.demo"
                      placeholder="you@company.com"
                      className="w-full rounded-sm border border-border bg-surface-low px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium">Password</span>
                      <Link
                        href="/forgot-password"
                        className="text-[11px] font-semibold text-primary hover:underline"
                      >
                        Forgot password?
                      </Link>
                    </div>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        defaultValue="••••••••••••"
                        className="w-full rounded-sm border border-border bg-surface-low px-3.5 py-2 pr-9 text-sm text-foreground focus:border-primary focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                      </button>
                    </div>
                  </label>

                  <Link
                    href={selectedRole.href}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-4 py-2.5 text-[13px] font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    <span>Enter {selectedRole.label} workspace</span>
                    <ArrowRight className="size-[18px]" />
                  </Link>
                </form>

                <div className="flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
                  <span>Protected by Supabase Auth &amp; RBAC</span>
                  <Link href="/login" className="font-semibold text-primary hover:underline">
                    Full Sign-In
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Portal Overview Strip matching Stitch zip4 */}
      <section id="portals" className="mx-auto w-full max-w-[1280px] px-6 py-10">
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          <Link
            href="/employee"
            className="flex h-full flex-col justify-between gap-3 rounded-md border border-border bg-surface-lowest p-6 transition-colors hover:border-primary"
          >
            <div className="flex flex-col gap-2">
              <User className="size-[22px] text-coral" />
              <h3 className="font-heading text-base font-semibold">Employee Portal</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Troubleshoot errors with Gemini AI, upload screenshots, search indexed manuals, and
                track tickets.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
              <span>Open dashboard</span>
              <ArrowRight className="size-4" />
            </span>
          </Link>

          <Link
            href="/support"
            className="flex h-full flex-col justify-between gap-3 rounded-md border border-border bg-surface-lowest p-6 transition-colors hover:border-primary"
          >
            <div className="flex flex-col gap-2">
              <Headset className="size-[22px] text-sky-400" />
              <h3 className="font-heading text-base font-semibold">IT Support Portal</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Triage escalated queues, monitor SLA status, and review AI-drafted resolution steps.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
              <span>Open queue</span>
              <ArrowRight className="size-4" />
            </span>
          </Link>

          <Link
            href="/admin"
            className="flex h-full flex-col justify-between gap-3 rounded-md border border-border bg-surface-lowest p-6 transition-colors hover:border-primary"
          >
            <div className="flex flex-col gap-2">
              <BarChart3 className="size-[22px] text-emerald-400" />
              <h3 className="font-heading text-base font-semibold">Admin Console</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Inspect RAG retrieval targets, configure AI guardrails, and view system audit logs.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
              <span>Open analytics</span>
              <ArrowRight className="size-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* Six Features Bento Grid (Master Guide Section 03 p. 6) */}
      <section id="features" className="mx-auto w-full max-w-[1280px] px-6 py-10">
        <div className="mb-6 flex flex-col gap-1">
          <span className="font-mono text-[11px] uppercase tracking-wider text-coral">
            Capabilities
          </span>
          <h2 className="font-heading text-2xl font-semibold tracking-tight">
            Built for grounded enterprise IT resolution
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {FEATURE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="flex flex-col gap-2 rounded-md border border-border bg-surface-lowest p-5"
              >
                <Icon className="size-5 text-coral" />
                <h3 className="font-heading text-base font-semibold">{card.title}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground">{card.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-y border-border bg-surface-low/60 py-12">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="mb-6 flex flex-col gap-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-coral">
              Workflow
            </span>
            <h2 className="font-heading text-2xl font-semibold tracking-tight">How it works</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-md border border-border bg-surface-lowest p-5"
              >
                <span className="font-mono text-xs text-coral">STEP {item.step}</span>
                <h3 className="mt-1 font-heading text-base font-semibold">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Architecture & Security (Master Guide Section 03 p. 5) */}
      <section id="technology" className="mx-auto w-full max-w-[1280px] px-6 py-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-md border border-border bg-surface-lowest p-6">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Database className="size-4" />
              <span>AI Architecture</span>
            </div>
            <h3 className="font-heading text-xl font-semibold">
              Gemini, pgvector RAG &amp; LangGraph
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              API credentials, vector search, and agent execution stay securely on the FastAPI
              backend.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-sm border border-border bg-surface-low p-3">
                <p className="font-semibold">Gemini Multimodal</p>
                <p className="mt-0.5 text-muted-foreground">Screenshot &amp; error analysis</p>
              </div>
              <div className="rounded-sm border border-border bg-surface-low p-3">
                <p className="font-semibold">pgvector Search</p>
                <p className="mt-0.5 text-muted-foreground">Authorised document chunks</p>
              </div>
            </div>
          </div>

          <div className="rounded-md border border-border bg-surface-lowest p-6">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <ShieldCheck className="size-4" />
              <span>Enterprise Security</span>
            </div>
            <h3 className="font-heading text-xl font-semibold">
              RBAC, Approvals &amp; Audit Trails
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Single-organisation boundary with invitation-only role assignment and human approval.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="flex items-start gap-2 rounded-sm border border-border bg-surface-low p-3">
                <Lock className="mt-0.5 size-3.5 shrink-0 text-primary" />
                <span>Three enforced roles</span>
              </div>
              <div className="flex items-start gap-2 rounded-sm border border-border bg-surface-low p-3">
                <GitBranch className="mt-0.5 size-3.5 shrink-0 text-emerald-400" />
                <span>Approval before ticket writes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-surface-lowest px-6 py-6">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            ResolveAI — Agentic AI &amp; Intelligent IT Support Platform (Frontend UI/UX Foundation)
          </p>
          <div className="flex items-center gap-5">
            <Link href="/login" className="hover:text-foreground">
              Access Workspace
            </Link>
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
