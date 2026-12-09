import { createFileRoute, redirect } from '@tanstack/react-router';

// The Résumé page was removed; keep old links working by sending visitors Home.
export const Route = createFileRoute('/resume')({
  beforeLoad: () => { throw redirect({ to: '/', statusCode: 301 }); },
});
