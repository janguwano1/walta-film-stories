import { useId, useRef, useState, type ReactNode } from 'react';
import { ImagePlus, LoaderCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

export function EditorHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return <div className="admin-editor-heading">
    <div><p className="admin-eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p></div>
    {action}
  </div>;
}

export function Field({ label, value, onChange, type = 'text', hint, required = true }: { label: string; value: string; onChange: (value: string) => void; type?: 'text' | 'email' | 'url'; hint?: string; required?: boolean }) {
  const id = useId();
  return <label className="admin-field" htmlFor={id}><span>{label}</span><input id={id} type={type} value={value} required={required} onChange={event => onChange(event.target.value)} />{hint && <small>{hint}</small>}</label>;
}

export function TextAreaField({ label, value, onChange, rows = 4, hint }: { label: string; value: string; onChange: (value: string) => void; rows?: number; hint?: string }) {
  const id = useId();
  return <label className="admin-field admin-field-wide" htmlFor={id}><span>{label}</span><textarea id={id} value={value} rows={rows} required onChange={event => onChange(event.target.value)} />{hint && <small>{hint}</small>}</label>;
}

export function ToggleField({ label, checked, onChange, description }: { label: string; checked: boolean; onChange: (checked: boolean) => void; description?: string }) {
  return <label className="admin-toggle"><input type="checkbox" checked={checked} onChange={event => onChange(event.target.checked)} /><span className="admin-toggle-track" aria-hidden="true"><span /></span><span><strong>{label}</strong>{description && <small>{description}</small>}</span></label>;
}

export async function readImageFile(file: File) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) throw new Error('Choose a JPEG, PNG or WebP image.');
  if (file.size > 1_000_000) throw new Error('For this browser-only mock, choose an image smaller than 1 MB.');
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('The image could not be read.'));
    reader.onerror = () => reject(new Error('The image could not be read.'));
    reader.readAsDataURL(file);
  });
}

export function ImageField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const upload = async (file: File | undefined) => {
    if (!file) return;
    setLoading(true);
    try { onChange(await readImageFile(file)); toast.success('Image added to the browser draft.'); }
    catch (error) { toast.error(error instanceof Error ? error.message : 'The image could not be added.'); }
    finally { setLoading(false); if (input.current) input.current.value = ''; }
  };
  return <div className="admin-field admin-field-wide admin-image-field">
    <span>{label}</span>
    <div className="admin-image-preview">{value ? <img src={value} alt="Current selection" /> : <span>No image selected</span>}</div>
    <input aria-label={`${label} web address`} type="text" value={value} required onChange={event => onChange(event.target.value)} />
    <input ref={input} className="admin-sr-file" type="file" accept="image/jpeg,image/png,image/webp" aria-label={`Upload ${label}`} onChange={event => void upload(event.target.files?.[0])} />
    <Button type="button" variant="outline" className="admin-secondary-button" disabled={loading} onClick={() => input.current?.click()}>{loading ? <LoaderCircle className="admin-spin" /> : <ImagePlus />}{loading ? 'READING IMAGE' : 'UPLOAD IMAGE'}</Button>
    <small>Paste an image address or upload a JPEG, PNG or WebP under 1 MB. Mock uploads stay in this browser.</small>
  </div>;
}

export function AdminNotice({ children }: { children: ReactNode }) {
  return <div className="admin-notice">{children}</div>;
}
