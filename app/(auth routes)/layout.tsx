// app/(auth routes)/layout.tsx

'use client';

type PublicLayoutProps = {
  readonly children: React.ReactNode;
};

export default function PublicLayout({ children }: PublicLayoutProps) {
  return <>{children}</>;
}
