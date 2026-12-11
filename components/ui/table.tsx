"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { SearchInput } from "@/components/ui/input";
import { useLocale } from "@/components/providers/locale-provider";
import { cn } from "@/lib/cn";

export interface DataTableColumn<T> {
  key: string;
  header: ReactNode;
  render: (row: T) => ReactNode;
  sortable?: boolean;
  sortValue?: (row: T) => string | number;
  className?: string;
  headerClassName?: string;
  align?: "start" | "center" | "end";
}

interface DataTableProps<T> {
  data: T[];
  columns: DataTableColumn<T>[];
  getRowKey: (row: T) => string;
  searchable?: boolean;
  searchPlaceholder?: string;
  getSearchText?: (row: T) => string;
  toolbar?: ReactNode;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
  pageSize?: number;
  initialSort?: { key: string; dir: "asc" | "desc" };
  caption?: string;
  dense?: boolean;
  onRowClick?: (row: T) => void;
}

export function DataTable<T>({
  data,
  columns,
  getRowKey,
  searchable = true,
  searchPlaceholder,
  getSearchText,
  toolbar,
  emptyTitle,
  emptyDescription,
  emptyAction,
  pageSize = 8,
  initialSort,
  caption,
  dense,
  onRowClick,
}: DataTableProps<T>) {
  const { t } = useLocale();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<{ key: string; dir: "asc" | "desc" } | null>(
    initialSort ?? null,
  );
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (!getSearchText || !query.trim()) return data;
    const needle = query.trim().toLowerCase();
    return data.filter((row) => getSearchText(row).toLowerCase().includes(needle));
  }, [data, getSearchText, query]);

  const sorted = useMemo(() => {
    if (!sort) return filtered;
    const column = columns.find((item) => item.key === sort.key);
    if (!column?.sortValue) return filtered;
    const copy = [...filtered];
    copy.sort((a, b) => {
      const left = column.sortValue!(a);
      const right = column.sortValue!(b);
      if (typeof left === "number" && typeof right === "number") {
        return sort.dir === "asc" ? left - right : right - left;
      }
      return sort.dir === "asc"
        ? String(left).localeCompare(String(right))
        : String(right).localeCompare(String(left));
    });
    return copy;
  }, [columns, filtered, sort]);

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * pageSize;
  const rows = sorted.slice(start, start + pageSize);

  const toggleSort = (key: string) => {
    setPage(1);
    setSort((current) => {
      if (current?.key !== key) return { key, dir: "asc" };
      if (current.dir === "asc") return { key, dir: "desc" };
      return null;
    });
  };

  const hasToolbar = searchable || Boolean(toolbar);

  return (
    <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
      {hasToolbar ? (
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
          {searchable ? (
            <SearchInput
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder={searchPlaceholder ?? t("common.searchPlaceholder")}
              aria-label={searchPlaceholder ?? t("common.search")}
              wrapperClassName="w-full sm:max-w-xs"
            />
          ) : (
            <span />
          )}
          {toolbar ? <div className="flex flex-wrap items-center gap-2">{toolbar}</div> : null}
        </div>
      ) : null}

      {rows.length === 0 ? (
        <div className="p-4">
          <EmptyState
            icon="search"
            title={emptyTitle ?? t("common.noResults")}
            description={emptyDescription ?? t("common.noResultsDesc")}
            action={emptyAction}
          />
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            {caption ? <caption className="sr-only">{caption}</caption> : null}
            <thead>
              <tr className="border-b border-border bg-surface-muted/60">
                {columns.map((column) => {
                  const isSorted = sort?.key === column.key;
                  return (
                    <th
                      key={column.key}
                      scope="col"
                      aria-sort={
                        isSorted ? (sort.dir === "asc" ? "ascending" : "descending") : undefined
                      }
                      className={cn(
                        "whitespace-nowrap px-4 py-3 text-start text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground",
                        column.align === "center" && "text-center",
                        column.align === "end" && "text-end",
                        column.headerClassName,
                      )}
                    >
                      {column.sortable && column.sortValue ? (
                        <button
                          type="button"
                          onClick={() => toggleSort(column.key)}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            isSorted && "text-foreground",
                          )}
                        >
                          {column.header}
                          <Icon
                            name={
                              isSorted
                                ? sort.dir === "asc"
                                  ? "chevron-up"
                                  : "chevron-down"
                                : "chevrons-up-down"
                            }
                            size={13}
                            className="opacity-60"
                          />
                        </button>
                      ) : (
                        column.header
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={getRowKey(row)}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={cn(
                    "border-b border-border/70 last:border-0 transition-colors hover:bg-surface-muted/60",
                    onRowClick && "cursor-pointer",
                  )}
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cn(
                        "px-4 align-middle text-foreground",
                        dense ? "py-2.5" : "py-3.5",
                        column.align === "center" && "text-center",
                        column.align === "end" && "text-end",
                        column.className,
                      )}
                    >
                      {column.render(row)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {sorted.length > pageSize ? (
        <div className="flex flex-col items-center justify-between gap-3 border-t border-border px-4 py-3 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            {t("common.showing")} <span className="numeric font-medium text-foreground">{start + 1}</span>
            {"–"}
            <span className="numeric font-medium text-foreground">
              {Math.min(start + pageSize, sorted.length)}
            </span>{" "}
            {t("common.of")} <span className="numeric font-medium text-foreground">{sorted.length}</span>
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setPage((value) => Math.max(1, value - 1))}
              disabled={currentPage === 1}
              aria-label={t("common.previous")}
            >
              <Icon name="chevron-left" size={16} className="rtl:rotate-180" />
            </Button>
            <span className="numeric px-2 text-xs text-muted-foreground">
              {currentPage} / {pageCount}
            </span>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
              disabled={currentPage === pageCount}
              aria-label={t("common.next")}
            >
              <Icon name="chevron-right" size={16} className="rtl:rotate-180" />
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
