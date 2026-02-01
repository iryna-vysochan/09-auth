// components/AuthProvider/AuthProvider.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

import { checkSession } from "@/lib/api/clientApi";
import { useAuthStore } from "@/lib/store/authStore";

const privateRoutes = ["/profile", "/notes"];

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const setUser = useAuthStore((s) => s.setUser);
  const clearIsAuthenticated = useAuthStore((s) => s.clearIsAuthenticated);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const [loading, setLoading] = useState(true);


  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const user = await checkSession();

        if (!mounted) return;

        if (user) {
          setUser(user);
        } else {
          clearIsAuthenticated();
        }
      } catch {
        if (!mounted) return;
        clearIsAuthenticated();
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [setUser, clearIsAuthenticated]);


  useEffect(() => {
    if (loading) return;

    const isPrivate = privateRoutes.some((r) => pathname.startsWith(r));
    if (!isAuthenticated && isPrivate) {
      router.replace("/sign-in");
    }
  }, [loading, isAuthenticated, pathname, router]);

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;

  const isPrivate = privateRoutes.some((r) => pathname.startsWith(r));
  if (!isAuthenticated && isPrivate) return null;

  return <>{children}</>;
}
