import { useState } from "react";

const PAGE_SIZE = 10;

export function matchesGuestSearch(guest, search) {
  if (!search) return true;
  const needle = search.trim().toLowerCase();
  return (
    guest.name.toLowerCase().includes(needle) ||
    (guest.table || "").toLowerCase().includes(needle) ||
    (guest.seat || "").toLowerCase().includes(needle)
  );
}

export function useGuestSearch(guests) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  function updateSearch(value) {
    setSearch(value);
    setPage(1);
  }

  const filtered = guests.filter((g) => matchesGuestSearch(g, search));
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);

  return {
    search,
    setSearch: updateSearch,
    page: currentPage,
    setPage,
    totalPages,
    pageItems,
    totalCount: filtered.length,
  };
}
