import dallasImage from '@/assets/news/taff-dallas-weekly.jpg.asset.json';
import vanguardImage from '@/assets/news/taff-vanguard.jpeg.asset.json';
import mbuImage from '@/assets/news/last-taxi-mbu.jpg.asset.json';
import doclabImage from '@/assets/news/doclab-montreal-mbu.jpg.asset.json';
import thrImage from '@/assets/news/great-lakes-lab-thr.jpg.asset.json';

export const news = [
  {
    image: thrImage.url,
    imageAlt: 'Participants at the Great Lakes Creative Producers Lab',
    date: 'OCTOBER 21, 2026',
    dateTime: '2026-10-21',
    source: 'THE HOLLYWOOD REPORTER',
    title: 'Walta Selected for the 2026 Great Lakes Creative Producers Lab',
    description: 'Walta Gabriel Busulwa joins the documentary cohort of 13 producers and two observers from seven African countries. The Kigali lab develops the creative, leadership and practical skills needed to bring locally rooted films to international audiences.',
    href: 'https://www.hollywoodreporter.com/movies/movie-news/great-lakes-creative-producers-lab-africa-film-producers-2026-1236736677/',
    action: 'READ THE COHORT ANNOUNCEMENT',
  },
  {
    image: mbuImage.url,
    imageAlt: 'Last Taxi to Kawempe featured by Mbu',
    date: 'APRIL 16, 2026',
    dateTime: '2026-04-16',
    source: 'MBU',
    title: 'Last Taxi to Kawempe to Premiere at New York African Film Festival',
    description: 'Walta’s latest short film is set for its world premiere at the 33rd New York African Film Festival, running across multiple New York venues in May 2026.',
    href: 'https://mbu.ug/2026/04/16/last-taxi-to-kawempe-premieres-at-new-york-african-film-festival-in-2026/',
    action: 'READ THE FESTIVAL STORY',
  },
  {
    image: doclabImage.url,
    imageAlt: 'Walta Gabriel Busuulwa at Doclab Montreal',
    date: 'NOVEMBER 30, 2025',
    dateTime: '2025-11-30',
    source: 'MBU',
    title: 'Walta Selected for Doclab Montreal Class of 2025',
    description: 'Walta presented his Canada–Uganda documentary The Disco of the Dead to leaders from CBC, Al Jazeera, Sundance Institute, Visions du Réel and more — securing an official distributor for the film.',
    href: 'https://mbu.ug/2025/11/30/ugandan-filmmaker-walta-gabriel-busuulwa-doclab-montreal/',
    action: 'READ THE MBU STORY',
  },
  {
    image: vanguardImage.url,
    imageAlt: 'The African Film Festival 10th anniversary celebration',
    date: 'MAY 24, 2025',
    dateTime: '2025-05-24',
    source: 'VANGUARD',
    title: 'TAFF Celebrates 10 Years of African Cinema in the Diaspora',
    description: 'The African Film Festival’s tenth-anniversary lineup includes Masaka to Toronto, Walta’s documentary following matooke from Masaka to Toronto and exploring cultural preservation in diaspora communities.',
    href: 'https://www.vanguardngr.com/2025/05/taff-celebrates-10-years-of-showcasing-african-cinema-in-diaspora/',
    action: 'READ THE VANGUARD ARTICLE',
  },
  {
    image: dallasImage.url,
    imageAlt: 'The African Film Festival 2025 tenth anniversary poster',
    date: 'MAY 2025',
    dateTime: '2025-05',
    source: 'DALLAS WEEKLY',
    title: 'African Film Festival Marks a Decade of African Storytelling',
    description: 'Masaka to Toronto is highlighted among more than 40 films from Africa and the diaspora submitted for TAFF’s tenth anniversary, alongside screenings, masterclasses, networking and panel discussions.',
    href: 'https://dallasweekly.com/2025/05/african-film-festival-decade/',
    action: 'READ THE DALLAS WEEKLY ARTICLE',
  },
] as const;
