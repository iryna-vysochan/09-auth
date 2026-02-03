// app/(auth routes)/layout.tsx

'use client';

import type React from 'react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

type PublicLayoutProps = {
  readonly children: React.ReactNode;
};

export default function PublicLayout({ children }: PublicLayoutProps) {
const router = useRouter();

  useEffect(() => {
    router.refresh();
  }, [router]);
  return <>{children}</>;
}
