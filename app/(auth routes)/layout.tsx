// app/(auth routes)/layout.tsx

'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

type PublicLayoutProps = {
  readonly children: React.ReactNode;
};

const PublicLayout = ({ children }: PublicLayoutProps) => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const refresh = async () => {
    router.refresh(); 
      setLoading(false);     
    };
    refresh();
  }, [router]);

  return <>{loading ? <div>Loading...</div> : children}</>;
};

export default PublicLayout;
