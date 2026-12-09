import { useState } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { contactEmail } from './data';
export function EnquiryForm({booking=false}:{booking?:boolean}) {
 const [ready,setReady] = useState(false);
 return <form className="enquiry-form" onSubmit={e=>{
  e.preventDefault();const data = new FormData(e.currentTarget);
  const value=(name:string)=>String(data.get(name) ?? '');
  const body=`Name: ${value('name')}\nEmail: ${value('email')}\nOrganisation: ${value('organisation')}\n${booking ? `Event date: ${value('date')}\nLocation: ${value('location')}\n` : ''}\n${value('message')}`;
  window.location.href=`mailto:${contactEmail}?subject=${encodeURIComponent(`${booking ? 'Event booking' : value('subject')} — ${value('name')}`)}&body=${encodeURIComponent(body)}`;setReady(true);
 }}>
 <div className="form-row"><label>Your name *<input name="name" autoComplete="name" required placeholder="Full name" /></label><label>Email address *<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label></div>
 <label>Organisation<input name="organisation" autoComplete="organization" placeholder="Company, festival or community" /></label>
 {booking ? <div className="form-row"><label>Preferred date *<input name="date" type="date" required /></label><label>Event location *<input name="location" required placeholder="City or online" /></label></div> : <label>Enquiry type<select name="subject"><option>Film collaboration</option><option>Screening & distribution</option><option>Press & interviews</option><option>General enquiry</option></select></label>}
 <label>{booking ? 'Tell me about your event' : 'Your message'} *<textarea name="message" required rows={5} placeholder={booking ? 'Screening, talk or workshop — share your plans…' : 'Tell me what you have in mind…'} /></label>
 <div className="form-submit"><Button type="submit" className="portfolio-button">{booking ? 'REQUEST A BOOKING' : 'COMPOSE EMAIL'}<ArrowUpRight/></Button><span><Mail size={14}/> Opens your email app</span></div>
 {ready && <p className="form-feedback" role="status">Your email draft is ready in your email app. Send it there to complete your enquiry. If it didn’t open, email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>}
 </form>;
}
