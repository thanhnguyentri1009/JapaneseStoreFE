import { useState, useCallback } from 'react';

interface UsePaginationOptions {
  initialPage?: number;
  initialPerPage?: number;
}

interface UsePaginationReturn {
  page: number;
  perPage: number;
  totalPages: (total: number) => number;
  handlePageChange: (newPage: number) => void;
  handlePerPageChange: (newPerPage: number) => void;
  reset: () => void;
}

export function usePagination({
  initialPage = 1,
  initialPerPage = 12,
}: UsePaginationOptions = {}): UsePaginationReturn {
  const [page, setPage] = useState(initialPage);
  const [perPage, setPerPage] = useState(initialPerPage);

  const totalPages = useCallback((total: number) => Math.max(1, Math.ceil(total / perPage)), [perPage]);

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  const handlePerPageChange = useCallback((newPerPage: number) => {
    setPerPage(newPerPage);
    setPage(1);
  }, []);

  const reset = useCallback(() => {
    setPage(initialPage);
    setPerPage(initialPerPage);
  }, [initialPage, initialPerPage]);

  return { page, perPage, totalPages, handlePageChange, handlePerPageChange, reset };
}
