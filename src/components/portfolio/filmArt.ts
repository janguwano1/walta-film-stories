import taxi from '@/assets/films/last-taxi-landscape.jpg.asset.json';
import glacier from '@/assets/films/kisathamba-landscape.jpg.asset.json';
import toronto from '@/assets/films/masaka-to-toronto-landscape.jpg.asset.json';
import bibi from '@/assets/films/bibi-mtoto-landscape.jpg.asset.json';
import akello from '@/assets/films/akello-official-landscape.jpg.asset.json';
import zona from '@/assets/films/zona-neda-official-landscape.jpg.asset.json';
import disco from '@/assets/films/disco-of-the-dead-official-landscape.jpg.asset.json';

/** Shared 16:9 landscape artwork for the Projects catalogue. */
export const filmArt: Record<string, string> = {
  taxi: taxi.url, glacier: glacier.url, toronto: toronto.url, bibi: bibi.url,
  akello: akello.url, zona: zona.url, disco: disco.url,
};