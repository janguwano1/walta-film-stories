export const profileUrl = 'https://filmfreeway.com/WaltaGabrielBusulwa';
export const contactEmail = 'waltagabrielbusulwa@gmail.com';
export const studioEmail = 'waltadocs@gmail.com';
export const filmEmail = 'info@thesilencewefleemovie.com';
export const socials = [
  // Facebook is linked from FilmFreeway; LinkedIn identifies Walta and Waltadocs.
  // The FilmFreeway Instagram link is unavailable: do not invent a replacement.
  { label: 'Facebook', href: 'https://www.facebook.com/waltadocs' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/walta-gabriel-busulwa-9a0a42234' },
] as const;
export const films = [
  {title:'Last Taxi to Kawempe',year:'2026',type:'Fiction',credit:'Writer · Director · Producer',description:'A short film by Walta Gabriel Busulwa, announced for the 33rd New York African Film Festival.',tone:'taxi'},
  {title:'Kisathamba: A Dying Glacier',year:'2025',type:'Documentary',credit:'Writer · Director · Producer',description:'Walta’s feature documentary project, bringing his documentary practice to a changing landscape.',tone:'glacier'},
  {title:'Masaka to Toronto',year:'2024',type:'Documentary',credit:'Writer · Director · Producer',description:'An award-winning documentary connecting African and diasporic experiences. Best Documentary at Uganda Film Festival 2025 and Award of Distinction at Canada Shorts 2024.',tone:'toronto'},
  {title:'BIBI MTOTO',year:'2019',type:'Fiction',credit:'Director · Producer',description:'A short film from Walta’s internationally screened body of work.',tone:'bibi'},
  {title:'Akello',year:'2017',type:'Fiction',credit:'Writer · Director · Producer',description:'An early short film in Walta’s work across African and diasporic storytelling.',tone:'akello'},
] as const;
export const upcoming = [
 {title:'Zona & Neda',type:'Short fiction · In development',description:'A pregnant woman and her police officer husband enter a surreal town of lost souls, where mystical trials will determine whether they can return home before their child is born.'},
 {title:'Disco of the Dead',type:'Upcoming project · Release to be announced',description:'A new film in Walta’s developing slate. Further release and screening details are still to be confirmed.'},
] as const;
export type GalleryPhoto = { src: string; title: string; category: 'Film stills' | 'Behind the scenes' | 'Press'; wide?: boolean; feature?: boolean };

const newMoments = Object.entries(import.meta.glob<{ url: string }>('../../assets/gallery/walta-moment-*.jpg.asset.json', { eager: true, import: 'default' })).sort(([a],[b])=>Number(a.match(/moment-(\d+)/)?.[1] ?? 0)-Number(b.match(/moment-(\d+)/)?.[1] ?? 0)).map(([,m],i):GalleryPhoto=>({src:m.url,title:`Walta Doc Production moment ${i+1}`,category:'Behind the scenes',wide:i%7===0}));
export const photos: GalleryPhoto[] = [...newMoments];
export function pageMeta(title:string, description:string) {
 return {meta:[{title:`${title} — Walta Doc Production`},{name:'description',content:description},{property:'og:title',content:`${title} — Walta Doc Production`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};
}
