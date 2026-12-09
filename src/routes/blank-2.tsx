import { createFileRoute, redirect } from '@tanstack/react-router';

// The Gallery page now lives at /gallery; keep the old address working.
export const Route = createFileRoute('/blank-2')({
  beforeLoad: () => { throw redirect({ to: '/gallery', statusCode: 301 }); },
});
