'use client';

import { useAuthInit } from '@/hooks/useAuthInit';

export default function AuthInitializer({
  children,
}: {
  children: React.ReactNode;
}) {
  useAuthInit();
  return <>{children}</>;
}