"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, Select, Textarea } from "@/components/ui/input";
import { Icon } from "@/components/ui/icon";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/portal/status-badge";
import { DataTable, type DataTableColumn } from "@/components/ui/table";
import { useComplaints, type ComplaintCategory, type ComplaintStatus, type ComplaintSubmission, type ComplaintType } from "@/lib/complaints-store";

const statuses: ComplaintStatus[] = ["pending","underReview","resolved","rejected"];
const categories: ComplaintCategory[] = ["academic","staff","lectures","exams","technical","administrative","other"];
const types: ComplaintType[] = ["complaint","suggestion","inquiry"];

export default function AdminComplaintsPage() {
  const { t, locale } = useLocale();
  const { toast } = useToast();
  const { submissions, update } = useComplaints();
  const [status, setStatus] = useState("all");
  const [type, setType] = useState("all");
  const [category, setCategory] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [reply, setReply] = useState("");
  const [note, setNote] = useState("");
  const [noteFor, setNoteFor] = useState<string | null>(null);

  const filtered = useMemo(() => submissions.filter((s) => (status==='all' || s.status===status) && (type==='all' || s.type===type) && (category==='all' || s.category===category)), [submissions, status, type, category]);
  const selected = submissions.find((s)=>s.id === (selectedId ?? filtered[0]?.id)) ?? filtered[0] ?? null;
  const noteValue = selected && noteFor === selected.id ? note : (selected?.internalNotes ?? "");

  const fmt = (iso: string) => new Date(iso).toLocaleString(locale === "ar" ? "ar-EG" : "en-US", { dateStyle: "medium", timeStyle: "short" });

  const setStatusValue = (next: ComplaintStatus) => {
    if (!selected) return;
    update(selected.id, { status: next }, "Sara Al-Rashid", { action: "status", note: `Status changed to ${next}` });
    toast({ variant: "success", title: t("complaints.updatedToast"), description: t(`complaints.status.${next === 'underReview' ? 'underReview' : next}`) });
  };

  const sendReply = () => {
    if (!selected || !reply.trim()) return;
    const statusNext: ComplaintStatus = selected.status === 'pending' ? 'underReview' : selected.status;
    update(selected.id, { adminReply: reply.trim(), status: statusNext, ...(note.trim() ? { internalNotes: note.trim() } : {}) }, "Sara Al-Rashid", { action: "reply", note: "Reply sent" });
    setReply("");
    toast({ variant: "success", title: t("complaints.replyToast"), description: selected.studentName });
  };

  const saveNote = () => {
    if (!selected) return;
    update(selected.id, { internalNotes: noteValue }, "Sara Al-Rashid");
    setNoteFor(selected.id);
    setNote(noteValue);
    toast({ variant: "success", title: t("ui.savedToast") });
  };

  const columns: DataTableColumn<ComplaintSubmission>[] = [
    { key: 'subject', header: t('complaints.subject'), sortable: true, sortValue: (r)=>r.subject, render: (r) => (
      <div className="min-w-0"><p className="truncate text-[12px] font-medium text-foreground">{r.subject}</p><p className="mt-0.5 truncate text-[10px] text-muted-foreground">{r.studentName} · {r.studentId}</p></div>
    )},
    { key: 'type', header: t('complaints.type'), align:'center', render: (r) => <Badge tone={r.type==='complaint'?'error':r.type==='suggestion'?'gold':'info'}>{t(`complaints.${r.type}`)}</Badge> },
    { key: 'category', header: t('complaints.category'), render: (r) => <span className="text-[11px] text-muted-foreground">{t(`complaints.category.${r.category}`)}</span> },
    { key: 'status', header: t('common.status'), align:'center', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'date', header: t('common.date'), sortable:true, sortValue:(r)=>r.createdAt, render:(r)=> <span className="text-[10px] text-muted-foreground">{new Date(r.createdAt).toLocaleDateString(locale==='ar'?'ar-EG':'en-US')}</span> },
    { key: 'actions', header:'', align:'end', render:(r)=> <Button variant="ghost" size="sm" onClick={()=>{setSelectedId(r.id); setNoteFor(r.id); setNote(r.internalNotes);}}>{t('common.viewDetails')}</Button> },
  ];

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={t('group.insights')} title={t('page.admin.complaints.title')} description={t('page.admin.complaints.desc')} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label={t('complaints.allSubmissions')} value={submissions.length} icon="inbox" tone="primary" />
        <StatCard label={t('complaints.status.pending')} value={submissions.filter(s=>s.status==='pending').length} icon="clock" tone="warning" />
        <StatCard label={t('complaints.status.underReview')} value={submissions.filter(s=>s.status==='underReview').length} icon="activity" tone="info" />
        <StatCard label={t('complaints.status.resolved')} value={submissions.filter(s=>s.status==='resolved').length} icon="check-circle" tone="success" />
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        getRowKey={(r)=>r.id}
        getSearchText={(r)=>`${r.subject} ${r.studentName} ${r.studentId} ${r.description} ${r.type} ${r.category} ${r.status}`}
        initialSort={{ key:'date', dir:'desc' }}
        onRowClick={(r)=>{ setSelectedId(r.id); setNoteFor(r.id); setNote(r.internalNotes); }}
        toolbar={
          <div className="flex flex-col gap-2 sm:flex-row">
            <Select value={type} onChange={(e)=>setType(e.target.value)} className="sm:w-36" aria-label={t('complaints.type')}><option value="all">{t('common.all')}</option>{types.map(v=><option key={v} value={v}>{t(`complaints.${v}`)}</option>)}</Select>
            <Select value={category} onChange={(e)=>setCategory(e.target.value)} className="sm:w-44" aria-label={t('complaints.category')}><option value="all">{t('common.all')}</option>{categories.map(v=><option key={v} value={v}>{t(`complaints.category.${v}`)}</option>)}</Select>
            <Select value={status} onChange={(e)=>setStatus(e.target.value)} className="sm:w-40" aria-label={t('common.status')}><option value="all">{t('common.all')}</option>{statuses.map(v=><option key={v} value={v}>{t(`complaints.status.${v==='underReview'?'underReview':v}`)}</option>)}</Select>
          </div>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,0.95fr)]">
        <Card className="min-w-0">
          <CardHeader>
            <div>
              <CardTitle>{selected?.subject || t('common.details')}</CardTitle>
              <CardDescription>{selected ? `${selected.studentName} ? ${selected.studentId}` : t('complaints.selectSubmission')}</CardDescription>
            </div>
            {selected ? <StatusBadge status={selected.status} /> : null}
          </CardHeader>
          <CardContent>
            {!selected ? <p className="text-sm text-muted-foreground">{t('complaints.selectSubmission')}</p> : (
              <div className="space-y-5">
                <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                  <Avatar name={selected.studentName} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-medium text-foreground">{selected.studentName}</p>
                    <p className="text-[10px] text-muted-foreground">{selected.studentId} ? {fmt(selected.createdAt)}</p>
                  </div>
                  <Badge tone={selected.type==='complaint'?'error':selected.type==='suggestion'?'gold':'info'}>{t(`complaints.${selected.type}`)}</Badge>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-border bg-surface-muted/40 px-3 py-2.5"><p className="text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{t('complaints.category')}</p><p className="mt-1 text-[12px] font-medium">{t(`complaints.category.${selected.category}`)}</p></div>
                  <div className="rounded-lg border border-border bg-surface-muted/40 px-3 py-2.5"><p className="text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{t('common.status')}</p><div className="mt-2"><Select value={selected.status} onChange={(e)=>setStatusValue(e.target.value as ComplaintStatus)}>{statuses.map(v=><option key={v} value={v}>{t(`complaints.status.${v==='underReview'?'underReview':v}`)}</option>)}</Select></div></div>
                </div>
                <div><p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t('complaints.description')}</p><p className="mt-2 whitespace-pre-wrap text-[13px] leading-relaxed">{selected.description}</p></div>
                {selected.attachments.length>0 ? <div><p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t('complaints.attachments')}</p><div className="mt-2 flex flex-wrap gap-2">{selected.attachments.map((a)=>(<span key={a.name+String(a.size)} className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-muted px-2.5 py-1.5 text-[11px]"><Icon name="file" size={13} className="text-muted-foreground" />{a.name}</span>))}</div></div> : null}
                <div className="rounded-lg border border-border bg-surface-muted/30 p-4"><p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t('complaints.adminReply')}</p><p className="mt-2 whitespace-pre-wrap text-[12px] leading-relaxed">{selected.adminReply || t('complaints.noReply')}</p></div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{t('complaints.history')}</p>
                  <div className="mt-3 space-y-3">{selected.history.slice().reverse().map((h)=>(<div key={h.id} className="flex gap-3 text-[11px]"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary/50" /><div><p className="font-medium text-foreground">{h.note}</p><p className="mt-0.5 text-muted-foreground">{h.by} ? {fmt(h.at)}</p></div></div>))}</div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader><div><CardTitle>{t('complaints.reply')}</CardTitle><CardDescription>{t('complaints.internalNotesHint')}</CardDescription></div></CardHeader>
          <CardContent className="space-y-4">
            <Field label={t('complaints.adminReply')}>
              <Textarea rows={5} value={reply} onChange={(e)=>setReply(e.target.value)} placeholder={t('complaints.adminReply')} />
            </Field>
            <div className="flex justify-end"><Button onClick={sendReply} disabled={!selected || !reply.trim()}><Icon name="send" size={15} />{t('complaints.sendReply')}</Button></div>
            <div className="border-t border-border pt-4">
              <Field label={t('complaints.internalNotes')} hint={t('complaints.internalNotesHint')}>
                <Textarea rows={4} value={noteValue} onChange={(e)=>{ setNoteFor(selected?.id ?? null); setNote(e.target.value); }} />
              </Field>
              <div className="mt-3 flex justify-end"><Button variant="secondary" onClick={saveNote} disabled={!selected}><Icon name="check" size={15} />{t('common.save')}</Button></div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
