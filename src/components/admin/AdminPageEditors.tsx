import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSiteContent } from '@/components/site-content/SiteContentProvider';
import type { SiteContent } from '@/lib/site-content';
import { EditorHeading, Field, TextAreaField } from './AdminFields';

function linesToItems(value: string) {
  return value.split('\n').map(item => item.trim()).filter(Boolean);
}

export function HomeEditor() {
  const { content, updateSection } = useSiteContent();
  const home = content.home;
  const update = <K extends keyof SiteContent['home']>(key: K, value: SiteContent['home'][K]) => updateSection('home', { ...home, [key]: value });
  return <section>
    <EditorHeading eyebrow="Public page" title="Home" description="Edit the reel introduction, Works copy, vision, awards and closing band." />
    <div className="admin-form-grid">
      <Field label="Reel kicker" value={home.reelKicker} onChange={value => update('reelKicker', value)} />
      <Field label="Reel title" value={home.reelTitle} onChange={value => update('reelTitle', value)} />
      <TextAreaField label="Reel description" value={home.reelDescription} onChange={value => update('reelDescription', value)} rows={3} />
      <Field label="Works heading" value={home.worksTitle} onChange={value => update('worksTitle', value)} />
      <Field label="Works subtitle" value={home.worksSubtitle} onChange={value => update('worksSubtitle', value)} />
      <Field label="Works location" value={home.worksLocation} onChange={value => update('worksLocation', value)} />
      <TextAreaField label="Works first paragraph" value={home.worksBodyOne} onChange={value => update('worksBodyOne', value)} />
      <TextAreaField label="Works second paragraph" value={home.worksBodyTwo} onChange={value => update('worksBodyTwo', value)} />
      <Field label="Vision heading" value={home.visionTitle} onChange={value => update('visionTitle', value)} />
      <Field label="Closing video heading" value={home.closingTitle} onChange={value => update('closingTitle', value)} />
      <TextAreaField label="Vision paragraph" value={home.visionBody} onChange={value => update('visionBody', value)} rows={8} />
      <Field label="Awards heading" value={home.awardsHeading} onChange={value => update('awardsHeading', value)} />
      <TextAreaField label="Home award names" value={home.awards.join('\n')} onChange={value => update('awards', linesToItems(value))} rows={8} hint="One award per line." />
    </div>
  </section>;
}

export function AboutEditor() {
  const { content, updateSection } = useSiteContent();
  const about = content.about;
  const update = <K extends keyof SiteContent['about']>(key: K, value: SiteContent['about'][K]) => updateSection('about', { ...about, [key]: value });
  return <section>
    <EditorHeading eyebrow="Public page" title="About" description="Manage the biography, craft, services, process, recognition and closing invitation." />
    <div className="admin-form-grid">
      <Field label="Eyebrow" value={about.eyebrow} onChange={value => update('eyebrow', value)} />
      <Field label="Name heading" value={about.title} onChange={value => update('title', value)} />
      <Field label="Accent heading" value={about.titleAccent} onChange={value => update('titleAccent', value)} />
      <Field label="About section heading" value={about.aboutTitle} onChange={value => update('aboutTitle', value)} />
      <TextAreaField label="Introduction" value={about.lead} onChange={value => update('lead', value)} />
      <TextAreaField label="Biography paragraphs" value={about.paragraphs.join('\n\n')} onChange={value => update('paragraphs', value.split(/\n\s*\n/).map(item => item.trim()).filter(Boolean))} rows={9} hint="Separate paragraphs with a blank line." />
      <Field label="Quote" value={about.quote} onChange={value => update('quote', value)} />
      <TextAreaField label="Craft skills" value={about.craft.join('\n')} onChange={value => update('craft', linesToItems(value))} hint="One skill per line." />
      <TextAreaField label="Work process" value={about.process.join('\n')} onChange={value => update('process', linesToItems(value))} hint="One step per line." />
      <Field label="Closing heading" value={about.ctaTitle} onChange={value => update('ctaTitle', value)} />
      <Field label="Closing button" value={about.ctaLabel} onChange={value => update('ctaLabel', value)} />
    </div>
    <div className="admin-subheading"><div><p className="admin-eyebrow">Repeating sections</p><h2>Services</h2></div><Button type="button" className="admin-secondary-button" onClick={() => update('services', [...about.services, { title: 'New service', description: 'Describe this service.' }])}><Plus />ADD SERVICE</Button></div>
    <div className="admin-repeat-grid">{about.services.map((service, index) => <article className="admin-repeat-card" key={`${index}-${service.title}`}>
      <Field label="Service" value={service.title} onChange={value => update('services', about.services.map((item, i) => i === index ? { ...item, title: value } : item))} />
      <TextAreaField label="Description" value={service.description} onChange={value => update('services', about.services.map((item, i) => i === index ? { ...item, description: value } : item))} rows={3} />
      <Button type="button" variant="ghost" className="admin-delete-button" onClick={() => update('services', about.services.filter((_, i) => i !== index))}><Trash2 />REMOVE</Button>
    </article>)}</div>
    <div className="admin-subheading"><div><p className="admin-eyebrow">Recognition</p><h2>About awards</h2></div><Button type="button" className="admin-secondary-button" onClick={() => update('awards', [...about.awards, { title: 'New recognition', detail: 'Festival · Year' }])}><Plus />ADD AWARD</Button></div>
    <div className="admin-repeat-grid">{about.awards.map((award, index) => <article className="admin-repeat-card" key={`${index}-${award.title}`}>
      <Field label="Award" value={award.title} onChange={value => update('awards', about.awards.map((item, i) => i === index ? { ...item, title: value } : item))} />
      <Field label="Festival and year" value={award.detail} onChange={value => update('awards', about.awards.map((item, i) => i === index ? { ...item, detail: value } : item))} />
      <Button type="button" variant="ghost" className="admin-delete-button" onClick={() => update('awards', about.awards.filter((_, i) => i !== index))}><Trash2 />REMOVE</Button>
    </article>)}</div>
  </section>;
}

export function ContactEditor() {
  const { content, updateSection } = useSiteContent();
  const contact = content.contact;
  const update = <K extends keyof SiteContent['contact']>(key: K, value: SiteContent['contact'][K]) => updateSection('contact', { ...contact, [key]: value });
  return <section><EditorHeading eyebrow="Public page" title="Contact" description="Edit the introduction and enquiry form heading. Email addresses and social links are under Settings." />
    <div className="admin-form-grid"><Field label="Eyebrow" value={contact.eyebrow} onChange={value => update('eyebrow', value)} /><Field label="Page heading" value={contact.title} onChange={value => update('title', value)} /><Field label="Form heading" value={contact.formTitle} onChange={value => update('formTitle', value)} /><TextAreaField label="Introduction" value={contact.intro} onChange={value => update('intro', value)} /></div>
  </section>;
}

export function SettingsEditor() {
  const { content, updateSection } = useSiteContent();
  const settings = content.settings;
  const update = <K extends keyof SiteContent['settings']>(key: K, value: SiteContent['settings'][K]) => updateSection('settings', { ...settings, [key]: value });
  return <section><EditorHeading eyebrow="Shared across the website" title="Settings" description="Manage the brand, profile, contact details, social accounts and payment labels." />
    <div className="admin-form-grid">
      <Field label="Website name" value={settings.siteName} onChange={value => update('siteName', value)} />
      <Field label="Admin display name" value={settings.adminName} onChange={value => update('adminName', value)} />
      <Field label="Direct email" type="email" value={settings.directEmail} onChange={value => update('directEmail', value)} />
      <Field label="Studio email" type="email" value={settings.studioEmail} onChange={value => update('studioEmail', value)} />
      <Field label="Studio phone" value={settings.phone} onChange={value => update('phone', value)} />
      <Field label="Location" value={settings.location} onChange={value => update('location', value)} />
      <Field label="FilmFreeway profile" type="url" value={settings.profileUrl} onChange={value => update('profileUrl', value)} />
      <Field label="Watch films link" type="url" value={settings.watchUrl} onChange={value => update('watchUrl', value)} />
      <Field label="Facebook link" type="url" value={settings.facebookUrl} onChange={value => update('facebookUrl', value)} />
      <Field label="LinkedIn link" type="url" value={settings.linkedinUrl} onChange={value => update('linkedinUrl', value)} />
      <TextAreaField label="Follow footer heading" value={settings.followTitle} onChange={value => update('followTitle', value)} rows={2} />
      <Field label="Donation window title" value={settings.donationTitle} onChange={value => update('donationTitle', value)} />
      <Field label="Mobile Money film price" value={settings.filmPriceUgx} onChange={value => update('filmPriceUgx', value)} hint="Example: UGX 5,000" />
      <Field label="Card and PayPal film price" value={settings.filmPriceUsd} onChange={value => update('filmPriceUsd', value)} hint="Example: USD 2.00" />
    </div>
  </section>;
}
