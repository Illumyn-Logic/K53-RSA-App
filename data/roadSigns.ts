import catalog from '@/data/roadSigns.json';
import { signAssets } from '@/data/signAssets.generated';

export const signFamilies = [
  { id: 'regulatory', name: 'Regulatory', description: 'Instructions, restrictions and priority controls.' },
  { id: 'warning', name: 'Warning', description: 'Hazards and road conditions ahead.' },
  { id: 'temporary', name: 'Temporary', description: 'Changes to the usual traffic arrangements.' },
  { id: 'markings', name: 'Road markings', description: 'Lines, crossings and areas painted on the road.' },
  { id: 'information', name: 'Information', description: 'Useful information about the road and facilities.' },
  { id: 'guidance', name: 'Guidance', description: 'Names, routes and directions to destinations.' },
  { id: 'signals', name: 'Signals', description: 'Traffic lights, lane signals and officer or flag controls.' },
  { id: 'combination', name: 'Combined signs', description: 'Read the main sign together with its plates and conditions.' },
] as const;
export type SignFamily = typeof signFamilies[number]['id'];
export type RoadSign = typeof catalog.signs[number];
export const roadSigns = catalog.signs;
export const signsReviewedOn = catalog.reviewedOn;
export const signsManualUrl = catalog.manualUrl as `https://${string}`;
export const signArtworkCredit = catalog.artworkCredit;
const signsById = new Map(roadSigns.map((sign) => [sign.id, sign]));
export const getRoadSign = (id: string | undefined) => id ? signsById.get(id) : undefined;
export const getSignImage = (id: string) => signAssets[id];
export const getSignFamily = (id: string) => signFamilies.find((family) => family.id === id);

export function getSignSections(family: string) {
  return [...new Set(roadSigns.filter(sign => sign.family === family).map(sign => sign.section))];
}

export function filterRoadSigns(query: string, family: string = 'all', section: string = 'all') {
  const terms = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  return roadSigns.filter((sign) => {
    if (family !== 'all' && sign.family !== family) return false;
    if (section !== 'all' && sign.section !== section) return false;
    const text = [sign.id, sign.code, sign.name, sign.section, sign.meaning, sign.action, sign.remember ?? '', getSignFamily(sign.family)?.name ?? ''].join(' ').toLocaleLowerCase();
    return terms.every((term) => text.includes(term));
  });
}
