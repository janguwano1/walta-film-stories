import interviewPhoto from '@/assets/walta-front-row-interview.jpg.asset.json';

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

const newMoments = Object.entries(import.meta.glob<{ url: string }>('../../assets/gallery/walta-moment-*.jpg.asset.json', { eager: true, import: 'default' })).sort(([a],[b])=>a.localeCompare(b)).map(([,m],i):GalleryPhoto=>({src:m.url,title:`Walta Doc Production moment ${i+1}`,category:'Behind the scenes',wide:i%7===0}));
export const photos: GalleryPhoto[] = [
 ...newMoments,
 {src:interviewPhoto.url,title:'Walta Gabriel Busulwa on Front Row Podcast',category:'Press',wide:true},
 {src:'/site-assets/64015737089cc845.avif',title:'Soldiers ready for action',category:'Film stills',wide:true},
 {src:'/site-assets/f38b6b6198c90827.avif',title:'Mr. Kintu dragged from his home',category:'Film stills'},
 {src:'/site-assets/2f966dea3ca7484b.avif',title:'Last night for the Kintus',category:'Film stills'},
 {src:'/site-assets/36156672255b1322.avif',title:'At the U.S. Immigration Office',category:'Film stills',wide:true},
 {src:'/site-assets/02048c5e978e4029.avif',title:'Interview with KTVU',category:'Press'},
 {src:'/site-assets/a8e18a0a92b3266d.avif',title:'Filming in Santa Rosa',category:'Behind the scenes'},
 {src:'/site-assets/e316e32c0f62a984.avif',title:'Preparing the ICE scene',category:'Behind the scenes'},
 {src:'/site-assets/f57f9e908fedd6f7.avif',title:'On location in Petaluma',category:'Behind the scenes'},
 {src:'/site-assets/ec428775b19be166.png',title:'A conversation with Bay Area news',category:'Press',wide:true},
 {src:'/site-assets/3d2bb02030ad4b1e.png',title:'Planning the dance scene',category:'Behind the scenes'},
 {src:'/site-assets/53f2fac9b05addd1.jpg',title:'Naomi and Harriet',category:'Film stills',feature:true},
 {src:'/site-assets/c9292980e9577b5b.png',title:'Sound on set',category:'Behind the scenes'},
];
export function pageMeta(title:string, description:string) {
 return {meta:[{title:`${title} — Walta Doc Production`},{name:'description',content:description},{property:'og:title',content:`${title} — Walta Doc Production`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};
}
