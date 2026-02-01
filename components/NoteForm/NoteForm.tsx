'use client';

import css from './NoteForm.module.css';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { createNote } from '@/lib/api/clientApi';
import { useNoteDraftStore } from '@/lib/store/noteStore';
import type { NoteFormValues, NoteTag } from '../../types/note';

export default function NoteForm() {
  const router = useRouter();
  const { draft, setDraft, clearDraft } = useNoteDraftStore();

  const { mutate, isPending } = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      clearDraft();
      router.back();
      toast.success('Note created');
    },
    onError: () => {
      toast.error('Something went wrong');
    },
  });

  function updateDraft(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = event.target;
    setDraft({ ...draft, [name]: value });
  }

  function cancelCreation() {
    router.back();
  }

  function submitForm(formData: FormData) {
    const values: NoteFormValues = {
      title: String(formData.get('title') ?? ''),
      content: String(formData.get('content') ?? ''),
      tag: formData.get('tag') as NoteTag,
    };

    if (values.title.length < 3 || values.title.length > 50) {
      toast.error('Title must be between 3 and 50 characters');
      return;
    }

    if (values.content.length > 500) {
      toast.error('Content must be under 500 characters');
      return;
    }

    mutate(values);
  }

  return (
    <form className={css.form} action={submitForm}>
      <div className={css.formGroup}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          defaultValue={draft.title}
          onChange={updateDraft}
          className={css.input}
        />
      </div>

      <div className={css.formGroup}>
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          defaultValue={draft.content}
          onChange={updateDraft}
          className={css.textarea}
          rows={8}
        />
      </div>

      <div className={css.formGroup}>
        <label htmlFor="tag">Tag</label>
        <select
          id="tag"
          name="tag"
          defaultValue={draft.tag}
          onChange={updateDraft}
          className={css.select}
        >
          <option value="Todo">Todo</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Meeting">Meeting</option>
          <option value="Shopping">Shopping</option>
        </select>
      </div>

      <div className={css.actions}>
        <button
          type="button"
          onClick={cancelCreation}
          className={css.cancelButton}
          disabled={isPending}
        >
          Cancel
        </button>

        <button
          type="submit"
          className={css.submitButton}
          disabled={isPending}
        >
          Create note
        </button>
      </div>
    </form>
  );
}
