import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useSiteContent } from "@/components/site-content/SiteContentProvider";
import { AboutEditor, ContactEditor, HomeEditor, SettingsEditor } from "@/components/admin/AdminPageEditors";
import { AdminNotice, EditorHeading } from "@/components/admin/AdminFields";
import "../styles/admin.css";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — Walta Doc Production" }, { name: "robots", content: "noindex" }] }),
  component: AdminPage,
});

const tabs = ["Settings", "Home", "About", "Contact", "Backup"] as const;
type Tab = (typeof tabs)[number];

function BackupPanel() {
  const { content, importContent, resetContent } = useSiteContent();
  const file = useRef<HTMLInputElement>(null);
  const exportJson = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "walta-doc-production-content.json";
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return <section>
    <EditorHeading eyebrow="Safety" title="Backup" description="Download your edits, restore them in another browser, or return to the original website content." />
    <div className="admin-backup">
      <Button type="button" onClick={exportJson}>DOWNLOAD BACKUP</Button>
      <Button type="button" variant="outline" onClick={() => file.current?.click()}>RESTORE BACKUP</Button>
      <input ref={file} hidden type="file" accept="application/json" aria-label="Backup file" onChange={async e => {
        const f = e.target.files?.[0]; if (!f) return;
        const r = importContent(await f.text());
        if (r.ok) toast.success("Backup restored."); else toast.error(r.error);
        e.target.value = "";
      }} />
      <Button type="button" variant="destructive" onClick={() => { if (confirm("Reset all edits to the original website content?")) { resetContent(); toast.success("Original content restored."); } }}>RESET ALL EDITS</Button>
    </div>
  </section>;
}

function AdminPage() {
  const [tab, setTab] = useState<Tab>("Settings");
  const { savedAt, storageError } = useSiteContent();
  return <div className="admin-shell">
    <aside className="admin-side">
      <Link to="/" className="admin-brand">Walta Doc Production</Link>
      <p className="admin-eyebrow">Admin dashboard</p>
      <nav aria-label="Admin sections">{tabs.map(t => <button key={t} type="button" className={t === tab ? "is-active" : ""} aria-current={t === tab ? "page" : undefined} onClick={() => setTab(t)}>{t}</button>)}</nav>
      <Link to="/" className="admin-view-site">View website →</Link>
    </aside>
    <main className="admin-main">
      <AdminNotice><strong>Preview mode.</strong> Edits save automatically in this browser only and are not yet live for other visitors. {savedAt ? `Last saved ${new Date(savedAt).toLocaleTimeString()}.` : ""}</AdminNotice>
      {storageError && <AdminNotice>{storageError}</AdminNotice>}
      {tab === "Settings" && <SettingsEditor />}
      {tab === "Home" && <HomeEditor />}
      {tab === "About" && <AboutEditor />}
      {tab === "Contact" && <ContactEditor />}
      {tab === "Backup" && <BackupPanel />}
    </main>
  </div>;
}
