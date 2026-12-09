import { useState, type FormEvent } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { CardBadge, MomoBadge, PaypalBadge } from '@/components/portfolio/PayBadges';
import '@/styles/pay-modal.css';

const METHODS = [
  { id: 'card', cur: 'USD', label: 'Card', Badge: CardBadge, presets: [25, 50, 100], min: 1, hint: 'Pay securely with your card' },
  { id: 'mobile', cur: 'UGX', label: 'Mobile Money', Badge: MomoBadge, presets: [50000, 100000, 200000], min: 1000, hint: 'Approve the payment on your phone' },
  { id: 'paypal', cur: 'USD', label: 'PayPal', Badge: PaypalBadge, presets: [25, 50, 100], min: 1, hint: 'Pay with your PayPal account' },
] as const;

const fmt = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2, minimumFractionDigits: n % 1 ? 2 : 0 });

export function DonateButton({ className = '' }: { className?: string }) {
  const [method, setMethod] = useState<(typeof METHODS)[number]['id']>('card');
  const [amount, setAmount] = useState('');
  const [notice, setNotice] = useState('');
  const m = METHODS.find(x => x.id === method)!;
  const value = Number(amount) || 0;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setNotice(value < m.min ? `Enter an amount of at least ${m.cur} ${fmt(m.min)}.` : 'Online donations are not connected yet — no money has been taken. Thank you for your support!');
  };
  return (
    <Dialog onOpenChange={o => { if (!o) setNotice(''); }}>
      <DialogTrigger asChild><button type="button" className={`donate-button ${className}`}>DONATE</button></DialogTrigger>
      <DialogContent className="pay-modal">
        <div className="pay-head">
          <DialogTitle>Support Walta Doc Production</DialogTitle>
          <DialogDescription className="sr-only">Make a donation</DialogDescription>
        </div>
        <form className="pay-body" onSubmit={submit}>
          <div>
            <p className="pay-label">AMOUNT AND PAYMENT METHOD</p>
            <div className="pay-tiles" role="radiogroup" aria-label="Payment method">
              {METHODS.map(x => (
                <button type="button" role="radio" aria-checked={method === x.id} key={x.id}
                  className={method === x.id ? 'pay-tile is-active' : 'pay-tile'}
                  onClick={() => { setMethod(x.id); setAmount(''); setNotice(''); }}>
                  <x.Badge /><strong>{x.cur}</strong><span>{x.label}</span>
                </button>
              ))}
            </div>
            <div className="pay-amount">
              <p className="pay-label">AMOUNT</p>
              <label className="pay-amount-input"><span>{m.cur}</span>
                <input inputMode="decimal" aria-label={`Amount in ${m.cur}`} placeholder="0" value={amount}
                  onChange={e => setAmount(e.target.value.replace(/[^\d.]/g, ''))} />
              </label>
              <div className="pay-presets">
                {m.presets.map(p => <button type="button" key={p} onClick={() => setAmount(String(p))}>{m.cur === 'USD' ? `$${p}` : fmt(p)}</button>)}
              </div>
              <p className="pay-fine">{m.hint}</p>
            </div>
            <label className="pay-field">Your name (optional)<input name="name" autoComplete="name" /></label>
            <label className="pay-field">Note (optional)<textarea name="note" rows={3} placeholder="Leave a message with your donation" /></label>
          </div>
          <div className="pay-summary">
            <p className="pay-film">Walta Doc Production</p>
            <p className="pay-fine">Donation</p>
            <div className="pay-line"><span>Support</span><span>{m.cur} {fmt(value)}</span></div>
            <div className="pay-due"><span>Amount due</span><strong>{m.cur} {fmt(value)}</strong></div>
            <p className="pay-fine">Enter an amount of at least {m.cur} {fmt(m.min)} to pay with {m.label}.</p>
            <button type="submit" className="pay-submit">DONATE {m.cur} {fmt(value)}</button>
            {notice && <p className="pay-notice" role="status">{notice}</p>}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
