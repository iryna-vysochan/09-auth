// lib/api/clientApi.ts
import { nextServer } from "./api";
import type { User } from "@/types/user";
import type {
  FetchNotesResponse,
  Note,
  NoteFormValues,
  FetchNotesParams,
} from "@/types/note";

export type UserRegisterRequest = {
  email: string;
  password: string;
};

export const fetchNotes = async ({
  page = 1,
  perPage = 12,
  search,
  tag,
}: FetchNotesParams = {}): Promise<FetchNotesResponse> => {
  const { data } = await nextServer.get<FetchNotesResponse>("/notes", {
    params: {
      page,
      perPage,
      ...(search ? { search } : {}),
      ...(tag ? { tag } : {}),
    },
  });
  return data;
};

export const fetchNoteById = async (id: string): Promise<Note> => {
  const { data } = await nextServer.get<Note>(`/notes/${id}`);
  return data;
};

export const createNote = async (newNote: NoteFormValues): Promise<Note> => {
  const { data } = await nextServer.post<Note>("/notes", newNote);
  return data;
};

export const deleteNote = async (id: string): Promise<Note> => {
  const { data } = await nextServer.delete<Note>(`/notes/${id}`);
  return data;
};

export const register = async (payload: UserRegisterRequest): Promise<User> => {
  const { data } = await nextServer.post<User>("/auth/register", payload);
  return data;
};

export const login = async (payload: UserRegisterRequest): Promise<User> => {
  const { data } = await nextServer.post<User>("/auth/login", payload);
  return data;
};

export const logout = async (): Promise<void> => {
  await nextServer.post("/auth/logout");
};

export const checkSession = async (): Promise<User | null> => {
  const res = await nextServer.get<User | null>("/auth/session", {
    validateStatus: (status) => status >= 200 && status < 500,
  });

  const data = res.data;

  if (!data || typeof data !== "object") return null;

  if ("email" in data && "username" in data && "avatar" in data) {
    return data as User;
  }

  return null;
};
export const getMe = async (): Promise<User> => {
  const { data } = await nextServer.get<User>("/users/me");
  return data;
};

export const updateMe = async (username: string): Promise<User> => {
  const { data } = await nextServer.patch<User>("/users/me", { username });
  return data;
};
