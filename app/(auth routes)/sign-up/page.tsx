// app/(auth routes)/sign-up/page.tsx
"use client";

import css from "./SignUpPage.module.css";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { register, getMe } from "@/lib/api/clientApi";
import { useAuthStore } from "@/lib/store/authStore";

const SignUp = () => {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  const [error, setError] = useState<string>("");
  const [pending, setPending] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    if (pending) return;

    setError("");
    setPending(true);

    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    if (!email || !password) {
      setError("Email and password are required.");
      setPending(false);
      return;
    }

    try {
      await register({ email, password });

      const user = await getMe();
      setUser(user);

      router.push("/profile");
    } catch {
      setError("Registration failed. Please try another email.");
    } finally {
      setPending(false);
    }
  };

  return (
    <main className={css.mainContent}>
      <form className={css.form} action={handleSubmit}>
        <h1 className={css.formTitle}>Sign up</h1>

        <div className={css.formGroup}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            className={css.input}
            required
            disabled={pending}
          />
        </div>

        <div className={css.formGroup}>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            className={css.input}
            required
            disabled={pending}
          />
        </div>

        <div className={css.actions}>
          <button
            type="submit"
            className={css.submitButton}
            disabled={pending}
          >
            {pending ? "Registering..." : "Register"}
          </button>
        </div>

        {!!error && <p className={css.error}>{error}</p>}
      </form>
    </main>
  );
};

export default SignUp;
