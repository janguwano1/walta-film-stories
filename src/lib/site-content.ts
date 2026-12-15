import { z } from 'zod';
import { films, upcoming, photos, contactEmail, studioEmail, profileUrl } from '@/components/portfolio/data';
import { news } from '@/components/portfolio/news';
import { filmArt } from '@/components/portfolio/filmArt';

const shortText = z.string().trim().min(1).max(180);
const longText = z.string().trim().min(1).max(6000);
const urlText = z.string().trim().min(1).max(2000);

const filmSchema = z.object({
  id: shortText,
  slug: z.string().trim().min(1).max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and hyphens only.'),
  title: shortText,
  year: shortText,
  category: z.enum(['Documentary', 'Fiction', 'Upcoming']),
  credit: z.string().trim().max(240),
  description: longText,
  image: urlText,
  link: urlText,
  released: z.boolean(),
  visible: z.boolean(),
});

const newsSchema = z.object({
  id: shortText,
  image: urlText,
  imageAlt: shortText,
  date: shortText,
  dateTime: shortText,
  source: shortText,
  title: z.string().trim().min(1).max(300),
  description: longText,
  href: urlText,
  action: shortText,
  visible: z.boolean(),
});

const photoSchema = z.object({
  id: shortText,
  src: urlText.max(3_000_000),
  title: z.string().trim().min(1).max(240),
  category: z.enum(['Film stills', 'Behind the scenes', 'Press']),
  wide: z.boolean(),
  feature: z.boolean(),
  visible: z.boolean(),
});

const serviceSchema = z.object({ title: shortText, description: z.string().trim().min(1).max(600) });
const awardSchema = z.object({ title: shortText, detail: shortText });

export const siteContentSchema = z.object({
  settings: z.object({
    siteName: shortText,
    adminName: shortText,
    directEmail: z.string().trim().email().max(254),
    studioEmail: z.string().trim().email().max(254),
    phone: shortText,
    profileUrl: urlText,
    location: shortText,
    followTitle: z.string().trim().min(1).max(240),
    facebookUrl: urlText,
    linkedinUrl: urlText,
    watchUrl: urlText,
    donationTitle: shortText,
    filmPriceUgx: shortText,
    filmPriceUsd: shortText,
  }),
  home: z.object({
    reelKicker: shortText,
    reelTitle: shortText,
    reelDescription: z.string().trim().min(1).max(800),
    worksTitle: shortText,
    worksSubtitle: shortText,
    worksLocation: shortText,
    worksBodyOne: z.string().trim().min(1).max(1200),
    worksBodyTwo: z.string().trim().min(1).max(1200),
    visionTitle: shortText,
    visionBody: z.string().trim().min(1).max(5000),
    closingTitle: shortText,
    awardsHeading: shortText,
    awards: z.array(shortText).max(30),
  }),
  about: z.object({
    eyebrow: shortText,
    title: shortText,
    titleAccent: shortText,
    lead: z.string().trim().min(1).max(1000),
    aboutTitle: shortText,
    paragraphs: z.array(z.string().trim().min(1).max(3000)).min(1).max(12),
    quote: z.string().trim().min(1).max(500),
    craft: z.array(shortText).max(20),
    services: z.array(serviceSchema).max(20),
    process: z.array(shortText).max(20),
    awards: z.array(awardSchema).max(30),
    ctaTitle: z.string().trim().min(1).max(300),
    ctaLabel: shortText,
  }),
  gallery: z.object({
    eyebrow: shortText,
    title: shortText,
    intro: z.string().trim().min(1).max(1000),
    note: z.string().trim().min(1).max(500),
    photos: z.array(photoSchema).max(1000),
  }),
  updates: z.object({
    eyebrow: shortText,
    title: shortText,
    intro: z.string().trim().min(1).max(1000),
    eventsEmpty: z.string().trim().min(1).max(1000),
    bookingTitle: shortText,
    bookingIntro: z.string().trim().min(1).max(1500),
    items: z.array(newsSchema).max(200),
  }),
  contact: z.object({
    eyebrow: shortText,
    title: shortText,
    intro: z.string().trim().min(1).max(1000),
    formTitle: shortText,
  }),
  films: z.array(filmSchema).max(100),
});

export type SiteContent = z.infer<typeof siteContentSchema>;
export type FilmContent = z.infer<typeof filmSchema>;
export type NewsContent = z.infer<typeof newsSchema>;
export type PhotoContent = z.infer<typeof photoSchema>;
export type SiteSection = keyof SiteContent;

export const SITE_CONTENT_STORAGE_KEY = 'walta-doc-production-content-v2';

export function createDefaultContent(): SiteContent {
  return {
    settings: {
      siteName: 'Walta Doc Production',
      adminName: 'Walta Gabriel Busulwa',
      directEmail: contactEmail,
      studioEmail,
      phone: '+1 (437) 224-8771',
      profileUrl,
      location: 'Toronto, Canada · Uganda',
      followTitle: 'Like & Follow OUR journey on Social Media!',
      facebookUrl: 'https://www.facebook.com/waltadocs',
      linkedinUrl: 'https://linkedin.com/in/walta-gabriel-busulwa-9a0a42234',
      watchUrl: 'https://www.youtube.com/watch?v=Vtz6gk91SzQ',
      donationTitle: 'Support Walta Doc Production',
      filmPriceUgx: 'UGX 5,000',
      filmPriceUsd: 'USD 2.00',
    },
    home: {
      reelKicker: 'THE REEL',
      reelTitle: 'WALTA REEL',
      reelDescription: 'A showreel of Walta Gabriel Busulwa’s documentary and fiction work — stories rooted in Africa, told with care, and shared with audiences around the world.',
      worksTitle: 'WORKS',
      worksSubtitle: 'Films by Walta Gabriel Busulwa',
      worksLocation: 'Kampala · Toronto',
      worksBodyOne: 'Walta Gabriel Busulwa and WaltaDocs are in the news: Walta was selected for the 2026 Great Lakes Creative Producers Lab, and Last Taxi to Kawempe premieres at the New York African Film Festival.',
      worksBodyTwo: 'Read the latest press stories below, from The Hollywood Reporter to Mbu, or open Updates for every festival moment and announcement.',
      visionTitle: "Filmmaker's Vision",
      visionBody: 'Toronto-based filmmaker Walta Gabriel Busulwa keeps Uganda at the heart of his storytelling, connecting life in Kampala and Masaka with the wider diaspora. His films preserve language, culture and identity across borders, as Masaka to Toronto (2024) follows matooke from Uganda to Canada. From acting in 2011 to professional filmmaking in 2015, his journey reflects a belief in careful preparation, paperwork and investing in his craft rather than rushing to shoot. Working across fiction and documentary, he values documentary’s ability to tell stories faithfully on smaller budgets while preserving lived experience — something he believes AI cannot replace.',
      closingTitle: 'ROOTED IN AFRICA',
      awardsHeading: 'Awards & Wins',
      awards: ['Best Actor', 'Best Feature Film', 'Best Supporting Actor', 'Best Director', 'Best Screenplay', 'Best Cinematography', 'Best Indigenous Film', '2026 Academy Awards'],
    },
    about: {
      eyebrow: 'Ugandan–Canadian filmmaker',
      title: 'WALTA GABRIEL',
      titleAccent: 'BUSULWA.',
      lead: 'Writer, director and producer crafting documentary and fiction films that bridge African and diasporic stories for audiences around the world.',
      aboutTitle: 'ABOUT ME',
      paragraphs: [
        'Gabriel Walta Busulwa is an award-winning Ugandan-Canadian filmmaker whose work bridges African and diasporic narratives with themes of Afrofuturism, Pan-Africanism, global development, and Canadian Black cinema. He studied Film at Toronto Metropolitan University.',
        'His shorts (Akello, BiBi MTOTO, The Refuge) and documentaries (Matooke: Masaka to Toronto) have screened internationally and earned him awards including Best Director at the Coast Film Festival (Kenya, 2018) and Best Documentary at the Uganda Film Festival (2025).',
        'He has participated in global film labs and residencies such as Cinephilia Film & TV Workroom (USA), Interaction Doc Lab (Serbia), and Ogo-Tawa Black Arts Lab (Canada).',
        'Gabriel is currently in post-production with Disco of the Dead (2025), in late development with Zona and Neda (short fiction fantasy drama).',
      ],
      quote: 'Every ordinary story deserves a chance.',
      craft: ['Directing', 'Screenwriting', 'Producing', 'Documentary', 'Fiction'],
      services: [
        { title: 'Film Direction', description: 'Documentary and narrative direction from first idea to final cut.' },
        { title: 'Screenwriting', description: 'Stories shaped for the screen, rooted in real human experience.' },
        { title: 'Production', description: 'Producing independent films across Uganda, Canada and beyond.' },
      ],
      process: ['Listen & research', 'Write the story', 'Shoot with care', 'Share with the world'],
      awards: [
        { title: 'Best Documentary', detail: 'Uganda Film Festival · 2025' },
        { title: 'Award of Distinction', detail: 'Canada Shorts · 2024' },
        { title: 'Best Director', detail: 'Coast Film Festival · 2019' },
        { title: 'Official Selection', detail: 'Silicon Valley African Film Festival · 2025' },
      ],
      ctaTitle: 'LET’S MAKE SOMETHING THAT MATTERS.',
      ctaLabel: 'CONTACT ME',
    },
    gallery: {
      eyebrow: 'Through the lens',
      title: 'GALLERY',
      intro: 'On set, on screen and behind the scenes — moments from the films of Walta Gabriel Busulwa.',
      note: 'Production photographs and press moments from the films of Walta Gabriel Busulwa.',
      photos: photos.map((photo, index) => ({
        id: `photo-${index + 1}`,
        src: photo.src,
        title: photo.title,
        category: photo.category,
        wide: photo.wide ?? false,
        feature: photo.feature ?? false,
        visible: true,
      })),
    },
    updates: {
      eyebrow: 'On screen & in conversation',
      title: 'UPDATES',
      intro: 'Festival moments, new stories and opportunities to connect with Walta.',
      eventsEmpty: 'No public dates are confirmed yet. New screenings, talks and festival appearances will be listed here when announced.',
      bookingTitle: 'BOOK AN EVENT',
      bookingIntro: 'Invite Walta for a screening, filmmaker conversation or workshop. Share your date, location and plans to begin a booking enquiry.',
      items: news.map((item, index) => ({ ...item, id: `news-${index + 1}`, visible: true })),
    },
    contact: {
      eyebrow: 'Start a conversation',
      title: 'LET’S CONNECT',
      intro: 'A film idea, a screening, a collaboration—or simply a conversation. I’d love to hear from you.',
      formTitle: 'SEND AN ENQUIRY',
    },
    films: [
      ...films.map((film): FilmContent => ({
        id: `film-${film.tone}`,
        slug: film.tone,
        title: film.title,
        year: film.year,
        category: film.type,
        credit: film.credit,
        description: film.description,
        image: filmArt[film.tone] ?? '',
        link: profileUrl,
        released: true,
        visible: true,
      })),
      ...upcoming.map((film, index): FilmContent => {
        const slug = index === 0 ? 'zona' : 'disco';
        return {
          id: `film-${slug}`,
          slug,
          title: film.title,
          year: 'SOON',
          category: 'Upcoming',
          credit: '',
          description: film.description,
          image: filmArt[slug] ?? '',
          link: index === 0 ? 'https://filmtalentacademy.com/gabriel-walta-busulwa/' : profileUrl,
          released: false,
          visible: true,
        };
      }),
    ],
  };
}

export function parseSiteContent(input: unknown) {
  return siteContentSchema.safeParse(input);
}

export function makeContentId(prefix: string) {
  const id = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `${prefix}-${id}`;
}
