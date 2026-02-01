export type NoteTag = 'Todo' | 'Work' | 'Personal' | 'Meeting' | 'Shopping';


export type Note = {
  id: string;
  title: string;
  content: string;
  tag: NoteTag;
  createdAt: string;
  updatedAt: string;
}
 export type NoteFormValues = {
  title: string;
  content: string;
  tag: NoteTag;
 }

 export type FetchNotesResponse = {
  readonly notes: Note[];
  readonly totalPages: number;
 };

 export type FetchNotesParams = {
  page?: number;
  perPage?: number; 
  search?: string;
  tag?: NoteTag;
};
