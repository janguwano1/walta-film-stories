import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { createDefaultContent, parseSiteContent, SITE_CONTENT_STORAGE_KEY, type SiteContent, type SiteSection } from '@/lib/site-content';

type ImportResult = { ok: true } | { ok: false; error: string };

type SiteContentContextValue = {
  content: SiteContent;
  hydrated: boolean;
  savedAt: number | null;
  storageError: string;
  updateSection: <K extends SiteSection>(section: K, value: SiteContent[K]) => void;
  updateContent: (recipe: (current: SiteContent) => SiteContent) => void;
  importContent: (json: string) => ImportResult;
  resetContent: () => void;
};

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(() => createDefaultContent());
  const [hydrated, setHydrated] = useState(false);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [storageError, setStorageError] = useState('');

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(SITE_CONTENT_STORAGE_KEY);
      if (stored) {
        const result = parseSiteContent(JSON.parse(stored));
        if (result.success) setContent(result.data);
        else setStorageError('The saved draft could not be read. The original website content is shown instead.');
      }
    } catch {
      setStorageError('The saved draft could not be read. The original website content is shown instead.');
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(SITE_CONTENT_STORAGE_KEY, JSON.stringify(content));
      setSavedAt(Date.now());
      setStorageError('');
    } catch {
      setStorageError('This browser is out of draft storage. Export a backup, then remove large uploaded images or reset the draft.');
    }
  }, [content, hydrated]);

  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key !== SITE_CONTENT_STORAGE_KEY || !event.newValue) return;
      try {
        const result = parseSiteContent(JSON.parse(event.newValue));
        if (result.success) setContent(result.data);
      } catch {
        // Another tab wrote an invalid draft; keep the current valid content.
      }
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const updateSection = useCallback(<K extends SiteSection,>(section: K, value: SiteContent[K]) => {
    setContent(current => ({ ...current, [section]: value }));
  }, []);

  const updateContent = useCallback((recipe: (current: SiteContent) => SiteContent) => {
    setContent(current => recipe(current));
  }, []);

  const importContent = useCallback((json: string): ImportResult => {
    try {
      const result = parseSiteContent(JSON.parse(json));
      if (!result.success) return { ok: false, error: 'This file is not a valid Walta Doc Production website backup.' };
      setContent(result.data);
      setStorageError('');
      return { ok: true };
    } catch {
      return { ok: false, error: 'This file is not readable JSON. Choose a backup exported from this dashboard.' };
    }
  }, []);

  const resetContent = useCallback(() => {
    setContent(createDefaultContent());
    setStorageError('');
  }, []);

  const value = useMemo<SiteContentContextValue>(() => ({
    content,
    hydrated,
    savedAt,
    storageError,
    updateSection,
    updateContent,
    importContent,
    resetContent,
  }), [content, hydrated, savedAt, storageError, updateSection, updateContent, importContent, resetContent]);

  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent() {
  const context = useContext(SiteContentContext);
  if (!context) throw new Error('useSiteContent must be used inside SiteContentProvider');
  return context;
}
