import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';

const nav = [['Home','/'],['About','/about'],['Projects','/projects'],['Updates','/updates'],['Gallery','/gallery'],['Contact','/contact']] as const;

function MenuIcon() {
  return (
    <svg className="bio-menu-icon" viewBox="0 0 200 200" aria-hidden="true">
      <path d="M156 64v6H44v-6h112z" />
      <path d="M156 97v6H44v-6h112z" />
      <path d="M156 130v6H44v-6h112z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg className="bio-menu-icon" viewBox="0 0 200 200" aria-hidden="true">
      <path d="M156 97v6H44v-6h112z" transform="rotate(45 100 100)" />
      <path d="M156 97v6H44v-6h112z" transform="rotate(-45 100 100)" />
    </svg>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="bio-header" onKeyDown={e => { if(e.key === 'Escape') setOpen(false); }}>
    <Link to="/" className="bio-brand" aria-label="Walta Doc Production, home"><img className="bio-brand-logo" src="/site-assets/0d8910fc396b84ff.avif" alt="Walta Doc Production" /></Link>
    <nav className="bio-desktop-nav" aria-label="Main navigation">{nav.map(([label,to]) => <Link key={to} to={to} className="bio-nav-link" activeProps={{'aria-current':'page'}}>{label}</Link>)}</nav>
    <Button variant="ghost" size="icon" className="bio-menu-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="site-mobile-nav" onClick={() => setOpen(!open)}>{open ? <CloseIcon/> : <MenuIcon/>}</Button>
    {open && <nav id="site-mobile-nav" className="bio-mobile-nav" aria-label="Mobile navigation">{nav.map(([label,to]) => <Link key={to} to={to} onClick={() => setOpen(false)}>{label}</Link>)}</nav>}
  </header>;
}
