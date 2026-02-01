// app/notes/filter/[...slug]/page.tsx

import { HydrationBoundary,QueryClient , dehydrate } from "@tanstack/react-query";
import { fetchNotes } from "@/lib/api/serverApi"; 
import NotesClient from "./Notes.client";
import type { Metadata } from "next";
import type { NoteTag } from "@/types/note";

const PER_PAGE = 12;

const VALID_TAGS: NoteTag[] = ["Todo", "Work", "Personal", "Meeting", "Shopping"];

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

function parseTagFromSlug(slug?: string): NoteTag | undefined {
  if (!slug || slug === "all") return undefined;
  return VALID_TAGS.includes(slug as NoteTag) ? (slug as NoteTag) : undefined;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tag = parseTagFromSlug(slug?.[0]);

  const filterName = tag ?? "All notes";

  return {
    title: `NoteHub | ${filterName}`,
    description: `Viewing notes filtered by: ${filterName}`,
    openGraph: {
      title: `NoteHub | ${filterName}`,
      description: `Viewing notes filtered by: ${filterName}`,
      url: `https://notehub.app/notes/filter/${slug?.[0] ?? "all"}`,
      images: [
        {
          url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        },
      ],
    },
  };
}

export default async function FilteredNotesPage({ params }: PageProps) {
  const { slug } = await params;
  const tag = parseTagFromSlug(slug?.[0]);

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["notes", 1, "", tag ?? ""],
    queryFn: () =>
      fetchNotes({
        page: 1,
        perPage: PER_PAGE,
        tag,
      }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={tag} />
    </HydrationBoundary>
  );
}
