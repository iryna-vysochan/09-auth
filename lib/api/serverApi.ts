// lib/api/serverApi.ts
import { cookies } from "next/headers";
import { nextServer } from "./api";
import type { User } from "@/types/user";
import type { FetchNotesResponse, Note, FetchNotesParams } from "@/types/note";
import type { AxiosResponse } from "axios";

async function buildCookieHeader(): Promise<string> {
  const cookieStore = await cookies(); 
  return cookieStore
    .getAll()
    .map((c) => `${c.name}=${c.value}`)
    .join("; ");
}

export const fetchNotes = async ({
  page = 1,
  perPage = 12,
  search,
  tag,
}: FetchNotesParams = {}): Promise<FetchNotesResponse> => {
  const cookieHeader = await buildCookieHeader();

  const { data } = await nextServer.get<FetchNotesResponse>("/notes", {
    params: {
      page,
      perPage,
      ...(search ? { search } : {}),
      ...(tag ? { tag } : {}),
    },
    headers: { Cookie: cookieHeader },
  });

  return data;
};

export const fetchNoteById = async (id: string): Promise<Note> => {
  const cookieHeader = await buildCookieHeader();

  const { data } = await nextServer.get<Note>(`/notes/${id}`, {
    headers: { Cookie: cookieHeader },
  });

  return data;
};

export const checkSession = async (): Promise<AxiosResponse<User | null>> => {
  const cookieHeader = await buildCookieHeader();

  const res = await nextServer.get<User | null>("/auth/session", {
    headers: { Cookie: cookieHeader },
    validateStatus: (status) => status >= 200 && status < 500,
  });

  return res;
};

export const getMe = async (): Promise<User> => {
  const cookieHeader = await buildCookieHeader();

  const { data } = await nextServer.get<User>("/users/me", {
    headers: { Cookie: cookieHeader },
    validateStatus: (status) => status >= 200 && status < 500,
  });

  return data;
};

export const checkSessionForProxy = async (
  cookieHeader: string
): Promise<{ isSessionValid: boolean; setCookie: string[] }> => {
  const res = await nextServer.get("/auth/session", {
    headers: { Cookie: cookieHeader },
    validateStatus: (status) => status >= 200 && status < 500,
  });
  const setCookie = (res.headers?.["set-cookie"] ?? []) as string[];

  return {
    isSessionValid: res.status === 200,
    setCookie,
  };
};