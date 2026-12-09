import { createFileRoute, redirect } from '@tanstack/react-router';

// The About page now lives at /about; keep the old address working.
export const Route = createFileRoute('/bio')({
  beforeLoad: () => { throw redirect({ to: '/about', statusCode: 301 }); },
});
