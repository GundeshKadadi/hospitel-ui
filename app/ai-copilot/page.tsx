
"use client";
import AppShell from "@/components/layout/app-shell";
import { useState } from "react";
import { apiRequest } from "@/lib/api";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Bot,
  CheckCircle2,
  Clock3,
  Command,
  FileText,
  HeartPulse,
  MoreHorizontal,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TrendingUp,
  Users,
} from "lucide-react";

type ChatMessage = {
  id: number;
  role: "assistant" | "user";
  content: string;
  time: string;
};

const suggestedQuestions = [
  {
    icon: BedDouble,
    title: "Bed capacity",
    question: "Give me an overview of current bed capacity.",
  },
  {
    icon: Clock3,
    title: "Discharge delays",
    question: "What are the main discharge bottlenecks today?",
  },
  {
    icon: Activity,
    title: "Hospital operations",
    question: "Summarize today's hospital operations.",
  },
  {
    icon: TrendingUp,
    title: "Priority actions",
    question: "What should the hospital team prioritize today?",
  },
];

function getCurrentTime() {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
}

export default function AICopilotPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [question, setQuestion] = useState("");
  const [sending, setSending] = useState(false);

  async function sendMessage(value: string) {
    const trimmed = value.trim();

    if (!trimmed || sending) return;

    const userMessage: ChatMessage = {
      id: messages.length,
      role: "user",
      content: trimmed,
      time: getCurrentTime(),
    };

    setMessages((previous) => [...previous, userMessage]);
    setQuestion("");
    setSending(true);
    try {
      const history = [...messages, userMessage].map(({ role, content }) => ({ role, content }));
      const response = await apiRequest<{ success: boolean; data: { message: string } }>("/ai/chat", {
        method: "POST",
        body: { messages: history },
      });
      const assistantMessage: ChatMessage = {
        id: messages.length + 1,
        role: "assistant",
        content: response.data.message,
        time: getCurrentTime(),
      };
      setMessages((previous) => [...previous, assistantMessage]);
    } catch (reason) {
      const errorMessage: ChatMessage = {
        id: messages.length + 1,
        role: "assistant",
        content: reason instanceof Error ? reason.message : "Unable to contact the AI service.",
        time: getCurrentTime(),
      };
      setMessages((previous) => [...previous, errorMessage]);
    } finally {
      setSending(false);
    }
  }

  function startNewChat() {
    setMessages([]);
    setQuestion("");
  }

  return (
    <AppShell>
        <div className="min-h-screen bg-[#F5F8FC] text-slate-800">
        <div className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-8">
            {/* Page heading */}
            <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#116B70]">
                <Sparkles size={16} />
                <span>INTELLIGENT HOSPITAL OPERATIONS</span>
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-[#10243B] sm:text-3xl">
                AI Operations Copilot
                </h1>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                Explore operational insights, identify potential bottlenecks, and
                plan your team&apos;s next actions.
                </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                Demo mode
                </span>

                <button
                onClick={startNewChat}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#10243B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#193754]"
                >
                <Plus size={16} />
                New conversation
                </button>
            </div>
            </div>

            {/* Demo notice */}
            <div className="mb-6 flex gap-3 rounded-2xl border border-teal-100 bg-teal-50/70 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#116B70] shadow-sm">
                <ShieldCheck size={21} />
            </div>

            <div>
                <p className="text-sm font-semibold text-[#10243B]">
                Your hospital AI workspace
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-600 sm:text-sm">
                This prototype uses sample operational figures and predefined
                responses. It is not connected to patient records, a live
                hospital database, or an AI model.
                </p>
            </div>
            </div>

            {/* KPI cards */}
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
                title="Total patients"
                value="1,248"
                subtitle="Sample hospital figure"
                icon={Users}
                iconClass="bg-blue-50 text-blue-700"
                trend="+8.2%"
                trendUp
            />

            <MetricCard
                title="Bed occupancy"
                value="82%"
                subtitle="164 occupied / 200 beds"
                icon={BedDouble}
                iconClass="bg-teal-50 text-teal-700"
                trend="36 not occupied"
            />

            <MetricCard
                title="OPD waiting"
                value="14"
                subtitle="82 visits in today's demo"
                icon={Clock3}
                iconClass="bg-orange-50 text-orange-700"
                trend="Needs review"
            />

            <MetricCard
                title="Operational alerts"
                value="14"
                subtitle="Sample outstanding alerts"
                icon={Activity}
                iconClass="bg-rose-50 text-rose-700"
                trend="4 discharge blockers"
            />
            </div>

            {/* Main workspace */}
            <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_330px]">
            {/* Chat panel */}
            <section className="flex min-h-[650px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#10243B] text-white">
                    <Bot size={23} />
                    </div>

                    <div>
                    <h2 className="font-semibold text-[#10243B]">
                        CityCare Copilot
                    </h2>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                        <span className="h-2 w-2 rounded-full bg-amber-500" />
                        Sample data assistant
                    </p>
                    </div>
                </div>

                <button
                    onClick={startNewChat}
                    title="Clear conversation"
                    className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                    <MoreHorizontal size={21} />
                </button>
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-6">
                {messages.length === 0 ? (
                    <div className="flex flex-1 flex-col items-center justify-center py-8">
                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-teal-50 text-[#116B70]">
                        <Sparkles size={31} />
                    </div>

                    <h3 className="text-center text-xl font-bold text-[#10243B]">
                        How can I help your hospital today?
                    </h3>

                    <p className="mt-2 max-w-md text-center text-sm leading-6 text-slate-500">
                        Ask a question about hospital operations or select one of
                        the suggestions below to explore the demo.
                    </p>

                    <div className="mt-8 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
                        {suggestedQuestions.map((item) => {
                        const Icon = item.icon;

                        return (
                            <button
                            key={item.title}
                            onClick={() => sendMessage(item.question)}
                            disabled={sending}
                            className="group rounded-2xl border border-slate-200 p-4 text-left transition hover:border-teal-300 hover:bg-teal-50/40 disabled:opacity-50"
                            >
                            <div className="mb-3 flex items-center justify-between">
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-[#116B70] transition group-hover:bg-white">
                                <Icon size={18} />
                                </div>
                                <ArrowUpRight
                                size={17}
                                className="text-slate-300 transition group-hover:text-[#116B70]"
                                />
                            </div>

                            <p className="text-sm font-semibold text-[#10243B]">
                                {item.title}
                            </p>
                            <p className="mt-1 text-xs leading-5 text-slate-500">
                                {item.question}
                            </p>
                            </button>
                        );
                        })}
                    </div>
                    </div>
                ) : (
                    <div className="flex flex-1 flex-col gap-5">
                    {messages.map((message) => (
                        <div
                        key={message.id}
                        className={`flex gap-3 ${
                            message.role === "user"
                            ? "justify-end"
                            : "justify-start"
                        }`}
                        >
                        {message.role === "assistant" && (
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#10243B] text-white">
                            <Bot size={19} />
                            </div>
                        )}

                        <div
                            className={`max-w-[88%] rounded-2xl px-4 py-3 sm:max-w-[80%] ${
                            message.role === "user"
                                ? "bg-[#116B70] text-white"
                                : "border border-slate-100 bg-slate-50 text-slate-700"
                            }`}
                        >
                            <p className="whitespace-pre-wrap text-sm leading-6">
                            {message.content}
                            </p>
                            <p
                            className={`mt-2 text-[10px] ${
                                message.role === "user"
                                ? "text-teal-100"
                                : "text-slate-400"
                            }`}
                            >
                            {message.time}
                            {message.role === "assistant" &&
                                " · Demo response"}
                            </p>
                        </div>

                        {message.role === "user" && (
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[#116B70]">
                            <Users size={18} />
                            </div>
                        )}
                        </div>
                    ))}

                    {sending && (
                        <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#10243B] text-white">
                            <Bot size={19} />
                        </div>
                        <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-500">
                            Preparing demo response...
                        </div>
                        </div>
                    )}

                    <div className="mt-auto pt-4">
                        <button
                        onClick={startNewChat}
                        className="text-xs font-semibold text-[#116B70] hover:underline"
                        >
                        Start a new conversation
                        </button>
                    </div>
                    </div>
                )}
                </div>

                {/* Chat input */}
                <form
                onSubmit={(event) => {
                    event.preventDefault();
                    sendMessage(question);
                }}
                className="border-t border-slate-100 bg-white p-4 sm:p-5"
                >
                <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2 transition focus-within:border-teal-300 focus-within:ring-2 focus-within:ring-teal-50">
                    <textarea
                    value={question}
                    onChange={(event) => setQuestion(event.target.value)}
                    onKeyDown={(event) => {
                        if (
                        event.key === "Enter" &&
                        !event.shiftKey &&
                        !event.nativeEvent.isComposing
                        ) {
                        event.preventDefault();
                        sendMessage(question);
                        }
                    }}
                    placeholder="Ask about beds, discharge delays, operations..."
                    rows={2}
                    className="max-h-32 min-h-12 flex-1 resize-y bg-transparent px-3 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-400"
                    />

                    <button
                    type="submit"
                    disabled={!question.trim() || sending}
                    className="mb-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#116B70] text-white transition hover:bg-[#0D565A] disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Send message"
                    >
                    <Send size={17} />
                    </button>
                </div>

                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1">
                    <p className="text-[11px] text-slate-400">
                    Enter to send · Shift + Enter for a new line
                    </p>
                    <p className="text-[11px] text-slate-400">
                    <ShieldCheck size={12} className="mr-1 inline" />
                    Do not enter real patient information
                    </p>
                </div>
                </form>
            </section>

            {/* Right sidebar */}
            <aside className="space-y-5">
                {/* Operational insights */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex items-center justify-between">
                    <div>
                    <h2 className="font-bold text-[#10243B]">
                        Operations insights
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                        Based on sample dashboard alerts
                    </p>
                    </div>
                    <Sparkles size={19} className="text-[#116B70]" />
                </div>

                <div className="space-y-3">
                    <InsightRow
                    icon={BedDouble}
                    iconClass="bg-rose-50 text-rose-600"
                    title="Discharge blockers"
                    detail="4 cases flagged"
                    status="Review"
                    onClick={() =>
                        sendMessage(
                        "What are the main discharge bottlenecks today?"
                        )
                    }
                    />

                    <InsightRow
                    icon={CheckCircle2}
                    iconClass="bg-amber-50 text-amber-700"
                    title="Beds for cleaning"
                    detail="7 beds flagged"
                    status="Pending"
                    onClick={() =>
                        sendMessage("Give me an overview of current bed capacity.")
                    }
                    />

                    <InsightRow
                    icon={FileText}
                    iconClass="bg-blue-50 text-blue-700"
                    title="Laboratory delays"
                    detail="3 alerts flagged"
                    status="Review"
                    onClick={() =>
                        sendMessage(
                        "What should the hospital team prioritize today?"
                        )
                    }
                    />
                </div>

                <button
                    onClick={() =>
                    sendMessage("Summarize today's hospital operations.")
                    }
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#10243B] transition hover:bg-slate-50"
                >
                    Generate operations summary
                    <ArrowRight size={15} />
                </button>
                </section>

                {/* Suggested workflows */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex items-center gap-2">
                    <Command size={18} className="text-[#116B70]" />
                    <h2 className="font-bold text-[#10243B]">
                    Suggested workflows
                    </h2>
                </div>

                <div className="space-y-1">
                    <WorkflowButton
                    icon={BedDouble}
                    label="Review bed capacity"
                    onClick={() =>
                        sendMessage(
                        "Give me an overview of current bed capacity."
                        )
                    }
                    />
                    <WorkflowButton
                    icon={Clock3}
                    label="Investigate discharge delays"
                    onClick={() =>
                        sendMessage(
                        "What are the main discharge bottlenecks today?"
                        )
                    }
                    />
                    <WorkflowButton
                    icon={Stethoscope}
                    label="Review today's operations"
                    onClick={() =>
                        sendMessage("Summarize today's hospital operations.")
                    }
                    />
                    <WorkflowButton
                    icon={HeartPulse}
                    label="Prioritize operational alerts"
                    onClick={() =>
                        sendMessage(
                        "What should the hospital team prioritize today?"
                        )
                    }
                    />
                </div>
                </section>

                {/* Coming next */}
                <section className="overflow-hidden rounded-2xl bg-[#10243B] p-5 text-white shadow-sm">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                    <Bot size={21} />
                </div>

                <h2 className="font-bold">What comes next?</h2>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                    Connect the Copilot to secure hospital APIs and an AI model for
                    context-aware operational assistance.
                </p>

                <div className="mt-4 space-y-3">
                    <RoadmapItem label="Secure role-based access" />
                    <RoadmapItem label="Connect live hospital metrics" />
                    <RoadmapItem label="Add AI-powered analysis" />
                    <RoadmapItem label="Track recommendations and outcomes" />
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="text-xs leading-5 text-slate-400">
                    AI recommendations will support staff workflows, not replace
                    clinical judgment or authorized hospital decisions.
                    </p>
                </div>
                </section>
            </aside>
            </div>

            {/* Footer */}
            <div className="mt-6 flex flex-col gap-2 border-t border-slate-200 pt-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-1.5">
                <ShieldCheck size={14} />
                CityCare Hospital · AI Operations Copilot
            </p>
            <p>Prototype only · No live data or AI service connected</p>
            </div>
        </div>
        </div>
    </AppShell>
  );
}

function MetricCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconClass,
  trend,
  trendUp,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: typeof Users;
  iconClass: string;
  trend: string;
  trendUp?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-[#10243B]">
            {value}
          </p>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconClass}`}
        >
          <Icon size={21} />
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-500">{subtitle}</p>

      <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-slate-500">
        {trendUp ? (
          <ArrowUpRight size={14} className="text-emerald-600" />
        ) : (
          <ArrowDownRight size={14} className="text-slate-400" />
        )}
        {trend}
      </div>
    </div>
  );
}

function InsightRow({
  icon: Icon,
  iconClass,
  title,
  detail,
  status,
  onClick,
}: {
  icon: typeof BedDouble;
  iconClass: string;
  title: string;
  detail: string;
  status: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition hover:bg-slate-50"
    >
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconClass}`}
      >
        <Icon size={19} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-[#10243B]">
          {title}
        </p>
        <p className="mt-1 text-xs text-slate-500">{detail}</p>
      </div>

      <span className="shrink-0 rounded-full bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600">
        {status}
      </span>
    </button>
  );
}

function WorkflowButton({
  icon: Icon,
  label,
  onClick,
}: {
  icon: typeof BedDouble;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-slate-50"
    >
      <Icon size={17} className="shrink-0 text-[#116B70]" />
      <span className="flex-1 text-sm font-medium text-slate-700">
        {label}
      </span>
      <ArrowRight size={15} className="text-slate-300" />
    </button>
  );
}

function RoadmapItem({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2.5 text-sm text-slate-200">
      <CheckCircle2 size={16} className="shrink-0 text-teal-300" />
      {label}
    </div>
  );
}
