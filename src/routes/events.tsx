import { createFileRoute, redirect } from '@tanstack/react-router';

// The Updates page now lives at /updates; keep the old address working.
export const Route = createFileRoute('/events')({
  beforeLoad: () => { throw redirect({ to: '/updates', statusCode: 301 }); },
});
