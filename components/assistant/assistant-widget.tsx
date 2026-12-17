"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { IconSwap } from "@/components/motion/icon-swap";
import { spring } from "@/components/motion/presets";
import { useLocale } from "@/components/providers/locale-provider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { roleProfiles, type Role } from "@/lib/nav";
import { answerFor, makeId, type ChatMessage } from "@/lib/assistant";

function detectRole(pathname: string): Role {
  if (pathname.startsWith("/admin")) return "admin";
  if (pathname.startsWith("/doctor")) return "doctor";
  return "student";
}

export function AssistantWidget() {
  const pathname = usePathname();
  const { t, locale } = useLocale();
  const role = useMemo(() => detectRole(pathname), [pathname]);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const prompts = useMemo(() => {
    const map: Record<Role, string[]> = {
      student: [t("ai.prompt.student.1"), t("ai.prompt.student.2"), t("ai.prompt.student.3")],
      doctor: [t("ai.prompt.doctor.1"), t("ai.prompt.doctor.2"), t("ai.prompt.doctor.3")],
      admin: [t("ai.prompt.admin.1"), t("ai.prompt.admin.2"), t("ai.prompt.admin.3")],
    };
    return map[role];
  }, [role, t]);

  const [messages, setMessages] = useState<ChatMessage[]>(() => []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset greeting when workspace/locale changes.
    setMessages([
      {
        id: makeId(),
        role: "assistant",
        text:
          locale === "ar"
            ? `مرحباً، أنا مساعد الجامعة الذكي. كيف يمكنني مساعدتك في ${t(roleProfiles[role].portalKey)} اليوم؟`
            : `Hi, I'm the Smart University assistant. How can I help you in the ${t(roleProfiles[role].portalKey).toLowerCase()} today?`,
      },
    ]);
  }, [role, locale, t]);

  useEffect(() => {
    if (!open) return;
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open, busy]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || busy) return;
    const userMsg: ChatMessage = { id: makeId(), role: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setBusy(true);
    window.setTimeout(() => {
      const reply: ChatMessage = {
        id: makeId(),
        role: "assistant",
        text: answerFor(role, trimmed, t, locale),
      };
      setMessages((prev) => [...prev, reply]);
      setBusy(false);
    }, 450);
  };

  return (
    <div className="fixed bottom-4 end-4 z-[90] sm:bottom-6 sm:end-6">
      <AnimatePresence>
        {open ? (
          <motion.div
            key="assistant-panel"
            // Grow out of the launcher button in the bottom (inline-end) corner.
            className="mb-3 origin-bottom-right rtl:origin-bottom-left"
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0, transition: spring }}
            exit={{ opacity: 0, scale: 0.94, y: 8, transition: { duration: 0.15 } }}
          >
            <Card className="flex h-[min(32rem,calc(100dvh-7.5rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden border-border-strong/80 shadow-pop">
              <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-muted/60 px-4 py-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-on-primary shadow-sm">
                    <Icon name="sparkles" size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-foreground">{t("ai.title")}</p>
                    <p className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                      {t("ai.subtitle")}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
                  aria-label={t("common.close")}
                >
                  <Icon name="x" size={16} />
                </button>
              </div>

              <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
                {messages.length <= 1 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {prompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => send(prompt)}
                        className="rounded-full border border-border bg-surface px-2.5 py-1.5 text-[10px] font-medium text-muted-foreground transition-colors hover:border-border-strong hover:bg-surface-muted hover:text-foreground"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                ) : null}

                {messages.map((msg) => (
                  <div key={msg.id} className={cn("flex", msg.role === "user" ? "justify-end" : "justify-start")}>
                    <div
                      className={cn(
                        "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[12px] leading-relaxed",
                        msg.role === "user"
                          ? "rounded-ee-md bg-primary text-on-primary"
                          : "rounded-es-md border border-border bg-surface-muted text-foreground"
                      )}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {busy ? (
                  <div className="flex justify-start">
                    <div className="rounded-2xl rounded-es-md border border-border bg-surface-muted px-3.5 py-2.5 text-[12px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:-0.2s]" />
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:-0.1s]" />
                        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60" />
                      </span>
                    </div>
                  </div>
                ) : null}
              </div>

              <form
                className="border-t border-border bg-surface p-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
              >
                <div className="flex items-end gap-2">
                  <label htmlFor="assistant-input" className="sr-only">
                    {t("ai.placeholder")}
                  </label>
                  <textarea
                    id="assistant-input"
                    rows={1}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        send(input);
                      }
                    }}
                    placeholder={t("ai.placeholder")}
                    className="max-h-28 min-h-10 flex-1 resize-none rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground shadow-xs outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground focus:border-secondary focus:ring-2 focus:ring-secondary/25"
                  />
                  <Button type="submit" size="icon" aria-label={t("ai.send")} disabled={!input.trim() || busy}>
                    <Icon name="send" size={16} className="rtl:-scale-x-100" />
                  </Button>
                </div>
                <p className="mt-2 px-1 text-[9px] leading-relaxed text-muted-foreground">{t("ai.disclaimer")}</p>
              </form>
            </Card>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "ms-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-on-primary shadow-pop transition-all duration-200 hover:scale-[1.03] hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          open && "scale-95"
        )}
        aria-label={open ? t("ai.close") : t("ai.open")}
        aria-expanded={open}
        aria-haspopup="dialog"
      >
        <IconSwap name={open ? "x" : "sparkles"} size={22} />
      </button>
    </div>
  );
}
