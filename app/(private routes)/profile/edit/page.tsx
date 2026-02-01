// app/(private routes)/profile/edit/page.tsx

"use client";

import css from "./EditProfilePage.module.css";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import toast, { Toaster } from "react-hot-toast";

import { getMe, updateMe } from "@/lib/api/clientApi";
import { useAuthStore } from "@/lib/store/authStore";

export default function EditProfilePage() {
  const router = useRouter();

  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);

  const [username, setUsername] = useState(user?.username ?? "");

  const editProfileMutation = useMutation({
    mutationFn: updateMe, 
    onSuccess: async () => {
      const updatedUser = await getMe();
      setUser(updatedUser);
      router.push("/profile");
    },
    onError: () => {
      toast.error("Failed to edit username. Please try again.");
    },
  });

  const handleCancel = () => {
    router.back();
  };

  const handleSubmit = (formData: FormData) => {
    const newUsername = String(formData.get("username") ?? "").trim();

    if (newUsername.length < 3 || newUsername.length > 50) {
      toast.error("Username must be between 3 and 50 characters!");
      return;
    }

    editProfileMutation.mutate(newUsername);
  };

  if (!user) {
    return (
      <main className={css.mainContent}>
        <div className={css.profileCard}>User not found. Please sign in.</div>
      </main>
    );
  }

  return (
    <main className={css.mainContent}>
      <div className={css.profileCard}>
        <h1 className={css.formTitle}>Edit Profile</h1>

        <Image
          src={user.avatar}
          alt="User Avatar"
          width={120}
          height={120}
          className={css.avatar}
        />

        <form className={css.profileInfo} action={handleSubmit}>
          <div className={css.usernameWrapper}>
            <label htmlFor="username">Username:</label>
            <input
              id="username"
              name="username"
              type="text"
              className={css.input}
              defaultValue={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={editProfileMutation.isPending}
            />
          </div>

          <p>Email: {user.email}</p>

          <div className={css.actions}>
            <button
              type="submit"
              className={css.saveButton}
              disabled={editProfileMutation.isPending}
            >
              Save
            </button>

            <button
              type="button"
              className={css.cancelButton}
              onClick={handleCancel}
              disabled={editProfileMutation.isPending}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      <Toaster />
    </main>
  );
}
