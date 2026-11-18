import { useEffect } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, MapPinOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
export default function NotFoundPage() {
 useEffect(() => { document.title = 'Page Not Found — LynkTrace'; }, []);
 return <main className="flex min-h-dvh w-full items-center justify-center bg-[var(--bg)] px-6 text-[var(--text)]">
  <section className="w-full max-w-md text-left">
   <MapPinOff className="mb-6 size-8 text-[var(--text3)]" aria-hidden="true" />
   <p className="mb-3 font-mono text-sm text-[var(--text3)]">404</p>
   <h1 className="text-[length:var(--type-title)] font-semibold">Page not found</h1>
   <p className="mt-3 mb-6 text-sm leading-relaxed text-[var(--text2)]">Check the address or return to your dashboard to continue.</p>
   <Button asChild><Link to="/dashboard"><ArrowLeft className="size-4" />Back to dashboard</Link></Button>
  </section>
 </main>;
}
