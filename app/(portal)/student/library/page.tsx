"use client";

import { useMemo, useState } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Modal } from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { SearchInput, Select } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { books, type Book } from "@/lib/mock-data";
import { cn } from "@/lib/cn";

const typeTone = {
  textbook: "primary",
  reference: "info",
  slides: "gold",
} as const;

export default function LibraryPage() {
  const { t } = useLocale();
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [saved, setSaved] = useState<Set<string>>(new Set(["b1"]));
  const [selected, setSelected] = useState<Book | null>(null);

  const filtered = useMemo(() => {
    return books.filter((book) => {
      const matchesType = type === "all" || book.type === type;
      const matchesQuery =
        !query.trim() ||
        `${book.title} ${book.author} ${book.course}`.toLowerCase().includes(query.toLowerCase());
      return matchesType && matchesQuery;
    });
  }, [query, type]);

  const toggleSaved = (id: string) => {
    setSaved((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const download = (book: Book) => {
    if (!book.available) return;
    toast({
      variant: "success",
      title: t("ui.downloaded"),
      description: `${book.title} · ${book.size} (demo)`,
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Digital library · Fall 2026"
        title={t("page.student.library.title")}
        description={t("page.student.library.desc")}
        actions={
          <Badge tone="gold">
            <Icon name="bookmark" size={12} />
            {saved.size} {t("ui.saved").toLowerCase()}
          </Badge>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t("common.searchBooks")}
          aria-label={t("common.search")}
          wrapperClassName="w-full sm:max-w-sm"
        />
        <Select
          value={type}
          onChange={(event) => setType(event.target.value)}
          aria-label={t("common.type")}
          className="sm:w-48"
        >
          <option value="all">{t("common.all")}</option>
          <option value="textbook">{t("ui.textbook")}</option>
          <option value="reference">{t("ui.reference")}</option>
          <option value="slides">{t("ui.slides")}</option>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <EmptyState
            icon="book-open"
            title={t("common.noResults")}
            description={t("common.noResultsDesc")}
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setQuery("");
                  setType("all");
                }}
              >
                {t("common.reset")}
              </Button>
            }
          />
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((book) => (
            <Card
              key={book.id}
              className="group flex flex-col overflow-hidden transition-[border-color,box-shadow] hover:border-border-strong hover:shadow-pop"
            >
              <div
                className={cn(
                  "relative flex h-36 items-end overflow-hidden p-4",
                  book.type === "textbook"
                    ? "bg-gradient-to-br from-[#1e3a5f] via-[#25476f] to-[#16293f]"
                    : book.type === "reference"
                      ? "bg-gradient-to-br from-[#0f5e66] via-[#14727b] to-[#0a3f46]"
                      : "bg-gradient-to-br from-[#8a6a24] via-[#a67d2f] to-[#6b5018]",
                )}
              >
                <div className="absolute inset-0 bg-grid opacity-30" aria-hidden="true" />
                <div className="absolute end-3 top-3 flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleSaved(book.id)}
                    aria-label={saved.has(book.id) ? t("ui.saved") : t("ui.save")}
                    aria-pressed={saved.has(book.id)}
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-black/20 text-white/80 backdrop-blur-sm transition-colors hover:bg-black/35 hover:text-white",
                      saved.has(book.id) && "text-gold",
                    )}
                  >
                    {/* Re-keyed on toggle so the pop animation replays each time. */}
                    <span key={saved.has(book.id) ? "on" : "off"} className={cn("inline-flex", saved.has(book.id) && "icon-pop")}>
                      <Icon name="bookmark" size={13} fill={saved.has(book.id) ? "currentColor" : "none"} />
                    </span>
                  </button>
                </div>
                <div className="relative">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/60">
                    {book.course}
                  </p>
                  <p className="mt-1 line-clamp-2 font-display text-lg font-medium leading-snug text-white">
                    {book.title}
                  </p>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone={typeTone[book.type]}>{t(`ui.${book.type}`)}</Badge>
                  <span className="numeric text-[10px] text-muted-foreground">
                    {book.year} · {book.size}
                  </span>
                </div>
                <p className="mt-2.5 text-[11px] font-medium text-foreground">{book.author}</p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">{book.edition}</p>
                <div className="mt-4 flex items-center gap-2 border-t border-border pt-3">
                  <Button variant="secondary" size="sm" className="flex-1" onClick={() => setSelected(book)}>
                    <Icon name="eye" size={13} />
                    {t("ui.preview")}
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1"
                    disabled={!book.available}
                    onClick={() => download(book)}
                  >
                    <Icon name="download" size={13} />
                    {book.available ? t("common.download") : t("common.unavailable")}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        title={selected?.title ?? ""}
        description={selected ? `${selected.author} · ${selected.edition}` : undefined}
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelected(null)}>
              {t("common.close")}
            </Button>
            <Button disabled={!selected?.available} onClick={() => selected && download(selected)}>
              <Icon name="download" size={15} />
              {t("common.download")}
            </Button>
          </>
        }
      >
        {selected ? (
          <div className="space-y-4">
            <div className="flex h-36 items-center justify-center rounded-xl bg-gradient-to-br from-[#1e3a5f] to-[#16293f] p-6 text-center">
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-gold">{selected.course}</p>
                <p className="mt-2 font-display text-xl leading-snug text-white">{selected.title}</p>
                <p className="mt-1.5 text-[11px] text-white/60">{selected.author}</p>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-2 text-[11px]">
              {[
                [t("ui.author"), selected.author],
                [t("ui.edition"), selected.edition],
                [t("ui.size"), selected.size],
                [t("common.year"), String(selected.year)],
                [t("common.course"), selected.course],
                [t("common.status"), selected.available ? t("common.available") : t("common.unavailable")],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-border bg-surface-muted/50 px-3 py-2">
                  <dt className="text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{label}</dt>
                  <dd className="mt-0.5 font-medium text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
