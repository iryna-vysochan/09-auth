"use client";

import css from "./AuthNavigation.module.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { useAuthStore } from "@/lib/store/authStore";
import { logout } from "@/lib/api/clientApi";

const AuthNavigation = () => {
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const clearIsAuthenticated = useAuthStore((state) => state.clearIsAuthenticated);

  const [pending, setPending] = useState(false);

  const handlerLogout = async () => {
    if (pending) return;

    setPending(true);
    try {
      await logout();
    } catch {

    } finally {
      clearIsAuthenticated();
      router.push("/sign-in");
      setPending(false);
    }
  };

  return isAuthenticated ? (
    <>
      <li className={css.navigationItem}>
        <Link
          href="/notes/filter/all"
          prefetch={false}
          className={css.navigationLink}
        >
          Notes
        </Link>
      </li>

      <li className={css.navigationItem}>
        <Link href="/profile" prefetch={false} className={css.navigationLink}>
          Profile
        </Link>
      </li>

      <li className={css.navigationItem}>
        <p className={css.userEmail}>{user?.email}</p>
        <button
          type="button"
          className={css.logoutButton}
          onClick={handlerLogout}
          disabled={pending}
        >
          {pending ? "Logging out..." : "Logout"}
        </button>
      </li>
    </>
  ) : (
    <>
      <li className={css.navigationItem}>
        <Link href="/sign-in" prefetch={false} className={css.navigationLink}>
          Login
        </Link>
      </li>

      <li className={css.navigationItem}>
        <Link href="/sign-up" prefetch={false} className={css.navigationLink}>
          Sign up
        </Link>
      </li>
    </>
  );
};

export default AuthNavigation;
