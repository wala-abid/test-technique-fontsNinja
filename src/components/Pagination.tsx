"use client";

import { PaginationButtonProps, PaginationProps } from "@/types/components";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";

function PaginationButton({
  href,
  isActive = false,
  isDisabled = false,
  ariaLabel,
  children,
}: PaginationButtonProps) {
  const baseStyles =
    "px-2 py-1 sm:px-4 sm:py-2 transition-colors text-sm sm:text-base";
  const activeStyles = isActive
    ? "bg-primary text-white rounded-xl sm:rounded-2xl"
    : "hover:bg-primary hover:text-white rounded-xl sm:rounded-2xl";

  const disabledStyles = isDisabled ? "pointer-events-none opacity-30" : "";

  return (
    <Link
      href={href}
      className={`${baseStyles} ${activeStyles} ${disabledStyles}`.trim()}
      aria-disabled={isDisabled}
      aria-label={ariaLabel}
      aria-current={isActive ? "page" : undefined}
    >
      {children}
    </Link>
  );
}

export default function Pagination({
  currentPage,
  totalPages,
}: PaginationProps) {
  const searchParams = useSearchParams();

  const getPageUrl = (page: number): string => {
    if (page === 1) return "/";

    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());
    return `/?${params.toString()}`;
  };

  const pageItems = useMemo(() => {
    const MAX_VISIBLE_PAGES =
      typeof window !== "undefined" && window.innerWidth < 640 ? 3 : 5;

    const calculateRange = () => {
      const halfVisible = Math.floor(MAX_VISIBLE_PAGES / 2);
      let start = Math.max(1, currentPage - halfVisible);
      const end = Math.min(totalPages, start + MAX_VISIBLE_PAGES - 1);

      if (end - start < MAX_VISIBLE_PAGES - 1) {
        start = Math.max(1, end - MAX_VISIBLE_PAGES + 1);
      }

      return { start, end };
    };

    const { start, end } = calculateRange();
    const items: Array<number | "ellipsis"> = [];

    if (start > 1) {
      items.push(1);
      if (start > 2) items.push("ellipsis");
    }

    for (let page = start; page <= end; page++) {
      items.push(page);
    }

    if (end < totalPages) {
      if (end < totalPages - 1) items.push("ellipsis");
      items.push(totalPages);
    }

    return items;
  }, [currentPage, totalPages]);

  const renderPageNumbers = () => {
    return pageItems.map((item, index) => {
      if (item === "ellipsis") {
        return (
          <span
            key={`ellipsis-${index}`}
            className="px-2 text-foreground"
            aria-hidden="true"
          >
            ...
          </span>
        );
      }

      const page = item;
      const isActive = page === currentPage;

      return (
        <PaginationButton
          key={page}
          href={getPageUrl(page)}
          isActive={isActive}
          ariaLabel={isActive ? `Page ${page} (actuelle)` : `Page ${page}`}
        >
          {page}
        </PaginationButton>
      );
    });
  };

  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  return (
    <nav
      className="flex items-center justify-start gap-0.5 sm:gap-1 mt-6 sm:mt-8 flex-wrap"
      aria-label="Pagination"
    >
      <PaginationButton
        href={getPageUrl(Math.max(1, currentPage - 1))}
        isDisabled={isFirstPage}
        ariaLabel="Page précédente"
      >
        ←
      </PaginationButton>

      {renderPageNumbers()}

      <PaginationButton
        href={getPageUrl(Math.min(totalPages, currentPage + 1))}
        isDisabled={isLastPage}
        ariaLabel="Page suivante"
      >
        →
      </PaginationButton>
    </nav>
  );
}
