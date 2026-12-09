import type { ReactNode } from 'react';
export function PageHeading({eyebrow,title,intro,action}:{eyebrow:string;title:string;intro:string;action?:ReactNode}) {
 return <section className="portfolio-heading"><div><p className="portfolio-eyebrow">{eyebrow}</p><h1>{title}</h1><p className="portfolio-intro">{intro}</p></div>{action}</section>;
}
