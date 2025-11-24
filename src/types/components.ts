import { ReactNode } from "react";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export interface PaginationButtonProps {
  href: string;
  isActive?: boolean;
  isDisabled?: boolean;
  ariaLabel?: string;
  children: ReactNode;
}
