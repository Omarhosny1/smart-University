"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { answerFor, makeId, type ChatMessage } from "@/lib/assistant";
import { roleProfiles, type Role } from "@/lib/nav";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { cn } from "@/lib/cn";

const promptKeys: Record<Role, string[]> = {
  student: ["ai.prompt.student.1", "ai.prompt.student.2", "ai.prompt.student.3"],
  doctor: ["ai.prompt.doctor.1", "ai.prompt.doctor.2", "ai.prompt.doctor.3"],
  admin: ["ai.prompt.admin.1", "ai.prompt.admin.2", "ai.prompt.admin.3"],
};

const capKeys: Record<Role, string[]> = {
  student: ["ai.cap.student.1", "ai.cap.student.2", "ai.cap.student.3"],
  doctor: ["ai.cap.doctor.1", "ai.cap.doctor.2", "ai.cap.doctor.3"],
  admin: ["ai.cap.admin.1", "ai.cap.admin.2", "ai.cap.admin.3"],
};

export function AssistantPage({ role }: { role: Role }) {
  const { locale } = useLocale();
  return <AssistantPageInner key={`${role}-${locale}`} role={role} />;
}

function AssistantPageInner({ role }: { role: Role }) {
  const { t, locale } = useLocale();
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const profile = roleProfiles[role];

  const prompts = useMemo(() => promptKeys[role].map((k) => t(k)), [role, t]);
  const caps = useMemo(() => capKeys[role].map((k) => t(k)), [role, t]);

  const makeGreeting = (): ChatMessage => ({
    id: makeId(),
    role: "assistant",
    text:
      locale === "ar"
        ? `مرحباً، أنا مساعد الجامعة الذكي. كيف يمكنني مساعدتك في ${t(profile.portalKey)} اليوم؟`
        : `Hi, I'm the Smart University assistant. How can I help you in the ${t(profile.portalKey).toLowerCase()} today?`,
  });

  const [messages, setMessages] = useState<ChatMessage[]>(() => [makeGreeting()]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, busy]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    setMessages((prev) => [...prev, { id: makeId(), role: "user", text: trimmed }]);
    setInput("");
    setBusy(true);
    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: makeId(), role: "assistant", text: answerFor(role, trimmed, t, locale) },
      ]);
      setBusy(false);
      inputRef.current?.focus();
    }, 450);
  };

  const reset = () => {
    setMessages([makeGreeting()]);
    setInput("");
    setBusy(false);
    inputRef.current?.focus();
  };

  const titleKey = role === "student" ? "ai.page.student.title" : role === "doctor" ? "ai.page.doctor.title" : "ai.page.admin.title";
  const descKey = role === "student" ? "ai.page.student.desc" : role === "doctor" ? "ai.page.doctor.desc" : "ai.page.admin.desc";

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={t(profile.portalKey)}
        title={t(titleKey)}
        description={t(descKey)}
        actions={
          <Button variant="secondary" onClick={reset}>
            <Icon name="plus" size={15} />
            {t("ai.newChat")}
          </Button>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-start">
        <Card className="min-w-0 overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-muted/40 px-4 py-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-on-primary shadow-sm">
                <Icon name="sparkles" size={18} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">{t("ai.title")}</p>
                <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                  {t("ai.subtitle")}
                </p>
              </div>
            </div>
            <Badge tone="neutral" className="hidden sm:inline-flex">{t(role === "admin" ? "role.admin" : role === "doctor" ? "role.doctor" : "role.student")}</Badge>
          </div>

          <div ref={listRef} className="min-h-[22rem] max-h-[min(58dvh,42rem)] space-y-4 overflow-y-auto px-4 py-4 sm:px-5 sm:py-5" aria-live="polite" aria-label={t("ai.title")}>
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div key={msg.id} className={cn("flex gap-3", isUser ? "justify-end" : "justify-start")}>
                  {!isUser ? (
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon name="sparkles" size={14} />
                    </span>
                  ) : null}
                  <div className={cn("max-w-[88%] sm:max-w-[78%]", isUser && "order-1")}>
                    <p className={cn("mb-1 text-[10px] font-medium uppercase tracking-[0.08em] text-muted-foreground", isUser && "text-end")}>
                      {isUser ? t("topbar.profile") : t("ai.title")}
                    </p>
                    <div
                      className={cn(
                        "rounded-2xl px-4 py-3 text-[13px] leading-relaxed",
                        isUser
                          ? "rounded-ee-md bg-primary text-on-primary"
                          : "rounded-es-md border border-border bg-surface-muted/70 text-foreground"
                      )}
                    >
                      {msg.text}
                    </div>
                  </div>
                  {isUser ? (
                    <Avatar name={profile.name} initials={profile.initials} size="sm" className="mt-5 shrink-0" />
                  ) : null}
                </div>
              );
            })}
            {busy ? (
              <div className="flex gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon name="sparkles" size={14} />
                </span>
                <div className="rounded-2xl rounded-es-md border border-border bg-surface-muted/70 px-4 py-3">
                  <span className="inline-flex items-center gap-1" aria-label={t("common.loading")}>
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:-0.2s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:-0.1s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60" />
                  </span>
                </div>
              </div>
            ) : null}
          </div>

          <div className="border-t border-border bg-surface px-4 py-4 sm:px-5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <label htmlFor="assistant-page-input" className="mb-2 block text-[11px] font-medium text-muted-foreground">
                {t("ai.placeholder")}
              </label>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                <textarea
                  ref={inputRef}
                  id="assistant-page-input"
                  rows={2}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send(input);
                    }
                  }}
                  placeholder={t("ai.placeholder")}
                  className="max-h-40 min-h-[52px] flex-1 resize-y rounded-xl border border-border bg-surface px-3.5 py-3 text-sm text-foreground shadow-xs outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground focus:border-secondary focus:ring-2 focus:ring-secondary/25"
                />
                <Button type="submit" className="w-full sm:w-auto" disabled={!input.trim() || busy}>
                  <Icon name="send" size={15} className="rtl:-scale-x-100" />
                  {t("ai.send")}
                </Button>
              </div>
              <p className="mt-2 text-[10px] leading-relaxed text-muted-foreground">{t("ai.disclaimer")}</p>
            </form>
          </div>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <div>
                <CardTitle className="text-[14px]">{t("ai.suggestions")}</CardTitle>
                <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">{t("ai.subtitle")}</p>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                <Icon name="message-square" size={16} />
              </span>
            </CardHeader>
            <CardContent className="space-y-2">
              {prompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => send(prompt)}
                  className="flex w-full items-start gap-3 rounded-xl border border-border bg-surface px-3 py-3 text-start text-[12px] leading-relaxed text-foreground transition-colors hover:border-border-strong hover:bg-surface-muted/60"
                >
                  <Icon name="arrow-up-right" size={14} className="mt-0.5 shrink-0 text-muted-foreground rtl:-scale-x-100" />
                  <span className="min-w-0">{prompt}</span>
                </button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div>
                <CardTitle className="text-[14px]">{t("ai.capabilities")}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {caps.map((cap) => (
                <div key={cap} className="flex items-start gap-2.5 text-[12px] leading-relaxed text-muted-foreground">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success-soft text-success">
                    <Icon name="check" size={11} />
                  </span>
                  <span className="min-w-0">{cap}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="rounded-card border border-border bg-surface-muted/40 p-4">
            <div className="flex items-start gap-2.5">
              <Icon name="info" size={15} className="mt-0.5 shrink-0 text-info" />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-foreground">{t("ai.noteTitle")}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{t("ai.noteBody")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
