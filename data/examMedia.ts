import type { ImageSourcePropType } from 'react-native';
import type { ExamMedia } from '@/types/assessments';
import { hmvMedia } from '@/data/hmvTest1Media';

type RegisteredMedia = { sha256: string; source: ImageSourcePropType };
const assets: Readonly<Record<string, RegisteredMedia>> = Object.fromEntries(Object.values(hmvMedia).map(asset => [JSON.stringify([asset.id, asset.version]), asset]));
export function resolveExamMedia(media: ExamMedia): ImageSourcePropType | undefined {
  const asset = assets[JSON.stringify([media.id, media.version])];
  return asset?.sha256 === media.sha256 ? asset.source : undefined;
}
