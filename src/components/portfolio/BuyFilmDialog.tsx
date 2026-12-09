import { useRef, useState, type FormEvent } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { CardBadge, MomoBadge, PaypalBadge } from '@/components/portfolio/PayBadges';
import '@/styles/pay-modal.css';

export type BuyFilm = { title: string; meta: string; description: string; tone: string };

const METHODS = [
  { id: 'mobile', label: 'Mobile Money', sub: '(MTN / Airtel)', cur: 'UGX', price: 'UGX 5,000', Badge: MomoBadge },
  { id: 'card', label: 'Card', sub: '', cur: 'USD', price: 'USD 2.00', Badge: CardBadge },
  { id: 'paypal', label: 'PayPal', sub: '', cur: 'USD', price: 'USD 2.00', Badge: PaypalBadge },
] as const;

export function BuyFilmDialog({ film, onClose }: { film: BuyFilm | null; onClose: () => void }) {
  const [method, setMethod] = useState<(typeof METHODS)[number]['id']>('mobile');
  const [notice, setNotice] = useState('');
  const last = useRef<BuyFilm | null>(null);
  if (film) last.current = film;
  const shown = film ?? last.current;
  const m = METHODS.find(x => x.id === method)!;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setNotice('Online payment is not connected yet — no money has been taken. Please check back soon.');
  };
  return (
    <Dialog open={film !== null} onOpenChange={o => { if (!o) { setNotice(''); onClose(); } }}>
      <DialogContent className="pay-modal">
        <div className="pay-head">
          <DialogTitle>Pay to watch {shown?.title}</DialogTitle>
          <DialogDescription className="sr-only">Choose how to pay for {shown?.title}</DialogDescription>
        </div>
        <div className="pay-body">
          <div>
            <p className="pay-label">PAYMENT DETAILS</p>
            <div className="pay-list" role="radiogroup" aria-label="Payment method">
              {METHODS.map(x => (
                <label key={x.id} className={method === x.id ? 'pay-row is-active' : 'pay-row'}>
                  <input type="radio" name="buy-method" checked={method === x.id} onChange={() => setMethod(x.id)} />
                  <x.Badge />
                  <span className="pay-row-name">{x.label} {x.sub && <small>{x.sub}</small>}</span>
                  <span className="pay-row-cur">{x.cur}</span>
                </label>
              ))}
            </div>
            <p className="pay-fine">Mobile Money is charged in shillings, cards and PayPal in US dollars.</p>
          </div>
          <form className="pay-summary" onSubmit={submit}>
            {method === 'mobile' && <label className="pay-field">MTN or Airtel number<input required type="tel" placeholder="0770 123 456" autoComplete="tel" /></label>}
            {method === 'card' && <label className="pay-field">Email for your receipt<input required type="email" autoComplete="email" placeholder="you@example.com" /></label>}
            {method === 'paypal' && <p className="pay-fine">You'll be taken to PayPal to finish.</p>}
            {method === 'mobile' && <p className="pay-fine">You'll approve {m.price} on your phone to start watching.</p>}
            <p className="pay-film">{shown?.title}</p>
            <p className="pay-fine">One film · watch now</p>
            <div className="pay-line"><span>1 film</span><span>{m.price}</span></div>
            <div className="pay-line"><span>Total</span><span>{m.price}</span></div>
            <div className="pay-due"><span>Amount due</span><strong>{m.price}</strong></div>
            <button type="submit" className="pay-submit">PAY {m.price}</button>
            {notice && <p className="pay-notice" role="status">{notice}</p>}
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
