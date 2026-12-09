import { Facebook, Linkedin } from 'lucide-react';
import { socials } from './data';

export function SocialLinks() {
  return <nav className="verified-social-links" aria-label="Walta social media">
    {socials.map(social => {
      const Icon = social.label === 'Facebook' ? Facebook : Linkedin;
      return <a key={social.label} href={social.href} target="_blank" rel="noreferrer noopener" aria-label={social.label} title={social.label}><Icon size={24} aria-hidden="true" /></a>;
    })}
  </nav>;
}