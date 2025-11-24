"use client";

import { PaginationButtonProps, PaginationProps } from "@/types/components";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ReactNode } from "react";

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

  const renderPageNumbers = () => {
    const pages: ReactNode[] = [];
    const MAX_VISIBLE_PAGES =
      typeof window !== "undefined" && window.innerWidth < 640 ? 3 : 5;

    let startPage = Math.max(
      1,
      currentPage - Math.floor(MAX_VISIBLE_PAGES / 2)
    );
    const endPage = Math.min(totalPages, startPage + MAX_VISIBLE_PAGES - 1);

    if (endPage - startPage < MAX_VISIBLE_PAGES - 1) {
      startPage = Math.max(1, endPage - MAX_VISIBLE_PAGES + 1);
    }

    if (startPage > 1) {
      pages.push(
        <PaginationButton key={1} href={getPageUrl(1)}>
          1
        </PaginationButton>
      );
      if (startPage > 2) {
        pages.push(
          <span key="ellipsis-start" className="px-2 text-foreground">
            ...
          </span>
        );
      }
    }

    for (let page = startPage; page <= endPage; page++) {
      pages.push(
        <PaginationButton
          key={page}
          href={getPageUrl(page)}
          isActive={page === currentPage}
          ariaLabel={
            page === currentPage ? `Page ${page} (actuelle)` : `Page ${page}`
          }
        >
          {page}
        </PaginationButton>
      );
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push(
          <span key="ellipsis-end" className="px-2 text-foreground">
            ...
          </span>
        );
      }
      pages.push(
        <PaginationButton key={totalPages} href={getPageUrl(totalPages)}>
          {totalPages}
        </PaginationButton>
      );
    }

    return pages;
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
