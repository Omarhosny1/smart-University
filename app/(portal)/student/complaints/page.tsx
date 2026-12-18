"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { Icon } from "@/components/ui/icon";
import { Modal } from "@/components/ui/dialog";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/portal/status-badge";
import { getSubmissionsFor, useComplaints, type ComplaintCategory, type ComplaintType, type SubmissionAttachment } from "@/lib/complaints-store";
import { studentProfile } from "@/lib/mock-data";
import { cn } from "@/lib/cn";

const categories: ComplaintCategory[] = ["academic","staff","lectures","exams","technical","administrative","other"];
const types: ComplaintType[] = ["complaint","suggestion","inquiry"];

function typeIcon(t: ComplaintType) { return t === "complaint" ? "alert-circle" : t === "suggestion" ? "sparkles" : "help"; }

export default function StudentComplaintsPage() {
  const { t, locale } = useLocale();
  const { toast } = useToast();
  const { submissions, create } = useComplaints();
  const mine = useMemo(() => getSubmissionsFor(studentProfile.studentId, submissions), [submissions]);
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [form, setForm] = useState({ type: "complaint" as ComplaintType, category: "academic" as ComplaintCategory, subject: "", description: "" });
  const [files, setFiles] = useState<SubmissionAttachment[]>([]);
  const selected = mine.find((s) => s.id === selectedId) ?? mine[0] ?? null;

  const reset = () => { setForm({ type: "complaint", category: "academic", subject: "", description: "" }); setFiles([]); };

  const onFiles = async (list: FileList | null) => {
    if (!list) return;
    const picked = Array.from(list).slice(0, 3);
    const mapped = await Promise.all(picked.map(async (file) => {
      const dataUrl = await new Promise<string | undefined>((resolve) => {
        if (file.size > 350_000 || !file.type.startsWith("image/")) { resolve(undefined); return; }
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => resolve(undefined);
        reader.readAsDataURL(file);
      });
      return { name: file.name, size: file.size, type: file.type, dataUrl } as SubmissionAttachment;
    }));
    setFiles((prev) => [...prev, ...mapped].slice(0, 4));
  };

  const submit = () => {
    if (!form.subject.trim() || !form.description.trim()) return;
    const item = create({ studentId: studentProfile.studentId, studentName: "Omar Hassan", type: form.type, category: form.category, subject: form.subject.trim(), description: form.description.trim(), attachments: files });
    setSelectedId(item.id);
    setOpen(false);
    reset();
    toast({ variant: "success", title: t("complaints.submittedToast"), description: item.subject });
  };

  const fmt = (iso: string) => new Date(iso).toLocaleString(locale === "ar" ? "ar-EG" : "en-US", { dateStyle: "medium", timeStyle: "short" });

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={studentProfile.studentId}
        title={t("page.student.complaints.title")}
        description={t("page.student.complaints.desc")}
        actions={<Button onClick={() => setOpen(true)}><Icon name="plus" size={15} />{t("complaints.newSubmission")}</Button>}
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.35fr)]">
        <Card className="min-w-0">
          <CardHeader>
            <div>
              <CardTitle>{t("complaints.mySubmissions")}</CardTitle>
              <CardDescription>{mine.length} {t("common.total").toLowerCase()}</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {mine.length === 0 ? (
              <div className="p-4"><EmptyState icon="message-square" title={t("complaints.noSubmissions")} description={t("complaints.noSubmissionsDesc")} action={<Button size="sm" onClick={() => setOpen(true)}>{t("complaints.newSubmission")}</Button>} /></div>
            ) : (
              <div className="divide-y divide-border">
                {mine.map((s) => (
                  <button key={s.id} type="button" onClick={() => setSelectedId(s.id)} className={cn("flex w-full items-start gap-3 px-5 py-4 text-start transition-colors hover:bg-surface-muted/40", selected?.id === s.id && "bg-primary/[0.04]")}> 
                    <span className={cn("mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", s.type === 'complaint' ? 'bg-error-soft text-error' : s.type === 'suggestion' ? 'bg-accent-soft text-accent-strong' : 'bg-info-soft text-info')}>
                      <Icon name={typeIcon(s.type)} size={16} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="truncate text-[12px] font-semibold text-foreground">{s.subject}</p>
                        <StatusBadge status={s.status} />
                      </div>
                      <p className="mt-1 line-clamp-2 text-[11px] text-muted-foreground">{s.description}</p>
                      <p className="mt-2 text-[10px] text-muted-foreground">{fmt(s.createdAt)}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <div>
              <CardTitle>{selected?.subject || t("common.details")}</CardTitle>
              <CardDescription>{selected ? `${t(`complaints.${selected.type}`)} ? ${t(`complaints.category.${selected.category}`)}` : t("complaints.selectSubmission")}</CardDescription>
            </div>
            {selected ? <StatusBadge status={selected.status} /> : null}
          </CardHeader>
          <CardContent>
            {!selected ? (
              <EmptyState icon="inbox" title={t("complaints.selectSubmission")} description={t("complaints.noSubmissionsDesc")} />
            ) : (
              <div className="space-y-5">
                <div className="grid gap-3 sm:grid-cols-2">
                  {[ [t("complaints.type"), t(`complaints.${selected.type}`)], [t("complaints.category"), t(`complaints.category.${selected.category}`)], [t("common.date"), fmt(selected.createdAt)], [t("common.status"), t(`complaints.status.${selected.status === 'underReview' ? 'underReview' : selected.status}`)] ].map(([label,value]) => (
                    <div key={String(label)} className="rounded-lg border border-border bg-surface-muted/40 px-3 py-2.5">
                      <p className="text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{label}</p>
                      <p className="mt-1 text-[12px] font-medium text-foreground">{value}</p>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("complaints.description")}</p>
                  <p className="mt-2 whitespace-pre-wrap text-[13px] leading-relaxed text-foreground">{selected.description}</p>
                </div>
                {selected.attachments.length > 0 ? (
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("complaints.attachments")}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {selected.attachments.map((a) => (
                        <span key={a.name+String(a.size)} className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-muted px-2.5 py-1.5 text-[11px] text-foreground">
                          <Icon name="file" size={13} className="text-muted-foreground" />
                          <span className="max-w-[180px] truncate">{a.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
                <div className="rounded-lg border border-border bg-surface-muted/30 p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("complaints.adminReply")}</p>
                  <p className="mt-2 whitespace-pre-wrap text-[12px] leading-relaxed text-foreground">{selected.adminReply || t("complaints.noReply")}</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t("complaints.history")}</p>
                  <div className="mt-3 space-y-3">
                    {selected.history.slice().reverse().map((h) => (
                      <div key={h.id} className="flex gap-3 text-[11px]">
                        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary/50" />
                        <div>
                          <p className="font-medium text-foreground">{h.note}</p>
                          <p className="mt-0.5 text-muted-foreground">{h.by} ? {fmt(h.at)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Modal open={open} onOpenChange={setOpen} title={t("complaints.newSubmission")} description={t("page.student.complaints.desc")} size="lg"
        footer={<><Button variant="secondary" onClick={() => setOpen(false)}>{t("common.cancel")}</Button><Button onClick={submit} disabled={!form.subject.trim() || !form.description.trim()}><Icon name="send" size={15} />{t("complaints.submit")}</Button></>}>
        <div className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("complaints.type")}> 
              <Select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as ComplaintType })}>
                {types.map((v) => <option key={v} value={v}>{t(`complaints.${v}`)}</option>)}
              </Select>
            </Field>
            <Field label={t("complaints.category")}>
              <Select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as ComplaintCategory })}>
                {categories.map((v) => <option key={v} value={v}>{t(`complaints.category.${v}`)}</option>)}
              </Select>
            </Field>
          </div>
          <Field label={t("complaints.subject")} required>
            <Input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder={t("complaints.subject")} />
          </Field>
          <Field label={t("complaints.description")} required>
            <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={5} placeholder={t("complaints.description")} />
          </Field>
          <Field label={t("complaints.attachments")} hint={t("complaints.attachmentHint") }>
            <Input type="file" multiple accept="image/*,.pdf,.doc,.docx" onChange={(e) => void onFiles(e.target.files)} />
          </Field>
          {files.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {files.map((f, i) => (
                <span key={f.name+i} className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-muted px-2.5 py-1.5 text-[11px]">
                  <Icon name="file" size={13} className="text-muted-foreground" />{f.name}
                  <button type="button" onClick={() => setFiles((p)=>p.filter((_,idx)=>idx!==i))} className="text-muted-foreground hover:text-foreground" aria-label={t("common.remove")}>?</button>
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </Modal>
    </div>
  );
}
