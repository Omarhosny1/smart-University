"use client";

import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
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
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState<SortingState>(
    initialSort ? [{ id: initialSort.key, desc: initialSort.dir === "desc" }] : [],
  );

  const tanstackColumns = useMemo<ColumnDef<T, unknown>[]>(
    () =>
      columns.map((col) => ({
        id: col.key,
        header: () => col.header,
        accessorFn: col.sortValue ? (row: T) => col.sortValue!(row) : () => "",
        enableSorting: Boolean(col.sortable && col.sortValue),
        cell: ({ row }) => col.render(row.original),
        meta: { className: col.className, headerClassName: col.headerClassName, align: col.align },
      })),
    [columns],
  );

  const table = useReactTable({
    data,
    columns: tanstackColumns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: (row, _columnId, filterValue: string) => {
      if (!getSearchText) return true;
      const needle = String(filterValue).trim().toLowerCase();
      if (!needle) return true;
      return getSearchText(row.original).toLowerCase().includes(needle);
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize } },
    getRowId: (row) => getRowKey(row),
    autoResetPageIndex: true,
  });

  const rows = table.getRowModel().rows;
  const filteredCount = table.getFilteredRowModel().rows.length;
  const { pageIndex, pageSize: currentPageSize } = table.getState().pagination;
  const pageCount = Math.max(1, table.getPageCount());
  const start = pageIndex * currentPageSize;
  const hasToolbar = searchable || Boolean(toolbar);

  return (
    <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
      {hasToolbar ? (
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
          {searchable ? (
            <SearchInput
              value={globalFilter}
              onChange={(event) => setGlobalFilter(event.target.value)}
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
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id} className="border-b border-border">
                  {headerGroup.headers.map((header) => {
                    const meta = header.column.columnDef.meta as
                      | { className?: string; headerClassName?: string; align?: "start" | "center" | "end" }
                      | undefined;
                    const canSort = header.column.getCanSort();
                    const sorted = header.column.getIsSorted();
                    return (
                      <th
                        key={header.id}
                        scope="col"
                        aria-sort={sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : undefined}
                        className={cn(
                          "whitespace-nowrap px-4 py-3 text-start text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground",
                          meta?.align === "center" && "text-center",
                          meta?.align === "end" && "text-end",
                          meta?.headerClassName,
                        )}
                      >
                        {canSort ? (
                          <button
                            type="button"
                            onClick={header.column.getToggleSortingHandler()}
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                              sorted && "text-foreground",
                            )}
                          >
                            {flexRender(header.column.columnDef.header, header.getContext())}
                            <Icon
                              name={sorted === "asc" ? "chevron-up" : sorted === "desc" ? "chevron-down" : "chevrons-up-down"}
                              size={13}
                              className="opacity-60"
                            />
                          </button>
                        ) : (
                          flexRender(header.column.columnDef.header, header.getContext())
                        )}
                      </th>
                    );
                  })}
                </tr>
              ))}
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.id}
                  onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                  className={cn(
                    "border-b border-border last:border-0 transition-colors hover:bg-surface-muted",
                    onRowClick && "cursor-pointer",
                  )}
                >
                  {row.getVisibleCells().map((cell) => {
                    const meta = cell.column.columnDef.meta as
                      | { className?: string; headerClassName?: string; align?: "start" | "center" | "end" }
                      | undefined;
                    return (
                      <td
                        key={cell.id}
                        className={cn(
                          "px-4 align-middle",
                          dense ? "py-2.5" : "py-3.5",
                          meta?.align === "center" && "text-center",
                          meta?.align === "end" && "text-end",
                          meta?.className,
                        )}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {filteredCount > currentPageSize ? (
        <div className="flex flex-col items-center justify-between gap-3 border-t border-border px-4 py-3 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            {t("common.showing")} <span className="numeric font-medium text-foreground">{start + 1}</span>
            {"–"}
            <span className="numeric font-medium text-foreground">
              {Math.min(start + currentPageSize, filteredCount)}
            </span>{" "}
            {t("common.of")} <span className="numeric font-medium text-foreground">{filteredCount}</span>
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              aria-label={t("common.previous")}
            >
              <Icon name="chevron-left" size={16} className="rtl:rotate-180" />
            </Button>
            <span className="numeric px-2 text-xs text-muted-foreground">
              {pageIndex + 1} / {pageCount}
            </span>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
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
