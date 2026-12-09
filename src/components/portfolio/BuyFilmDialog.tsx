import { useRef, useState, type FormEvent } from 'react';
import { CreditCard, Smartphone, Wallet, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { filmArt } from '@/components/portfolio/filmArt';

export type BuyFilm = { title: string; meta: string; description: string; tone: string };

const METHODS = [
  { id: 'card', label: 'Card', icon: CreditCard },
  { id: 'mobile', label: 'Mobile Money', icon: Smartphone },
  { id: 'paypal', label: 'PayPal', icon: Wallet },
] as const;

export function BuyFilmDialog({ film, onClose }: { film: BuyFilm | null; onClose: () => void }) {
  const [method, setMethod] = useState<(typeof METHODS)[number]['id']>('card');
  const [notice, setNotice] = useState('');
  const last = useRef<BuyFilm | null>(null);
  if (film) last.current = film;
  const shown = film ?? last.current;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setNotice('Online payment is not connected yet — no money has been taken. Please check back soon.');
  };
  return (
    <Dialog open={film !== null} onOpenChange={o => { if (!o) { setNotice(''); onClose(); } }}>
      <DialogContent className="buy-modal">
        <div className="buy-film">
          <img src={filmArt[shown?.tone ?? 'taxi']} alt={`${shown?.title ?? ''} poster`} />
          <DialogTitle>{shown?.title}</DialogTitle>
          <DialogDescription>{shown?.meta}</DialogDescription>
          <p>{shown?.description}</p>
        </div>
        <form className="buy-pay" onSubmit={submit}>
          <h3>PAYMENT METHOD</h3>
          <div className="buy-methods" role="radiogroup" aria-label="Payment method">
            {METHODS.map(m => (
              <button type="button" key={m.id} role="radio" aria-checked={method === m.id}
                className={method === m.id ? 'is-active' : ''} onClick={() => setMethod(m.id)}>
                <m.icon aria-hidden="true" /> {m.label}
              </button>
            ))}
          </div>
          <div className="buy-fields">
            <label className="span-2">Full name<input required name="name" autoComplete="name" /></label>
            <label className="span-2">Email<input required type="email" name="email" autoComplete="email" /></label>
            {method === 'card' && <>
              <label className="span-2">Card number<input required inputMode="numeric" placeholder="1234 5678 9012 3456" autoComplete="cc-number" /></label>
              <label>Expiry<input required placeholder="MM / YY" autoComplete="cc-exp" /></label>
              <label>CVC<input required inputMode="numeric" placeholder="123" autoComplete="cc-csc" /></label>
            </>}
            {method === 'mobile' && <>
              <label>Network<select required><option>MTN</option><option>Airtel</option></select></label>
              <label>Phone number<input required type="tel" placeholder="+256 …" autoComplete="tel" /></label>
            </>}
            {method === 'paypal' && <p className="span-2 buy-hint">You'll be taken to PayPal to finish.</p>}
          </div>
          <Button type="submit" className="portfolio-button buy-submit"><Lock aria-hidden="true" /> PAY & WATCH</Button>
          {notice && <p className="buy-notice" role="status">{notice}</p>}
        </form>
      </DialogContent>
    </Dialog>
  );
}
