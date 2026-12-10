import { notFound } from 'next/navigation';

import { states } from '@/config/site';

export default async function StateLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ state: string }>;
}) {
  const { state } = await params;
  if (!states.some((item) => item.slug === state)) notFound();

  return children;
}
