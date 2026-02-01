"use client";

import css from "./NotesPage.module.css";
import "modern-normalize";
import { useEffect, useState, useMemo } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { useDebouncedCallback } from "use-debounce";
import toast, { Toaster } from "react-hot-toast";
import Link from "next/link";

import { fetchNotes } from "@/lib/api/clientApi";
import SearchBox from "@/components/SearchBox/SearchBox";
import Pagination from "@/components/Pagination/Pagination";
import NoteList from "@/components/NoteList/NoteList";
import type { NoteTag } from "@/types/note";

type NotesClientProps = {
  readonly tag?: NoteTag;
};

const PER_PAGE = 12;

export default function NotesClient({ tag }: NotesClientProps) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebouncedCallback((value: string) => {
    setPage(1);
    setSearch(value.trim());
  }, 500);

  const { data, isSuccess } = useQuery({
    queryKey: ["notes", page, search, tag ?? ""],
    queryFn: () =>
      fetchNotes({
        page,
        perPage: PER_PAGE,
        search,
        tag,
      }),
    placeholderData: keepPreviousData,
  });

  const notes = useMemo(() => data?.notes ?? [], [data?.notes]);
  const totalPages = useMemo(() => data?.totalPages ?? 0, [data?.totalPages]);

  useEffect(() => {
    if (isSuccess && notes.length === 0 && search) {
      toast.error("No notes found for your request.");
    }
  }, [isSuccess, notes.length, search]);

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox value={search} onChange={debouncedSearch} />

        {totalPages > 1 && (
          <Pagination page={page} totalPages={totalPages} onSetPage={setPage} />
        )}

        <Link
          href="/notes/action/create"
          aria-label="Create note"
          className={css.button}
        >
          Create note +
        </Link>
      </header>

      {notes.length > 0 && <NoteList notes={notes} />}
      <Toaster />
    </div>
  );
}
