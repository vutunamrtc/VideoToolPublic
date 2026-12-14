import { BACKGROUND_MANIFEST, PROP_MANIFEST } from '../../../shared/assets';
import type {
  CustomBackgroundStyle,
  CustomObjectKind,
  CustomObjectPart,
  NamedCustomBackground,
  NamedCustomObject,
} from '../../../shared/schemas';

/** Tạo mã định danh kebab-case an toàn từ chuỗi tiếng Việt có dấu */
export function slugifyAssetId(raw: string, fallback = 'tai-nguyen'): string {
  const cleaned = raw
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return cleaned || fallback;
}

/** Sinh mã ID duy nhất không trùng với bất kỳ mã nào đang tồn tại */
export function makeUniqueAssetId(base: string, existingIds: ReadonlySet<string>): string {
  const stem = slugifyAssetId(base);
  if (!existingIds.has(stem)) return stem;
  let i = 2;
  while (existingIds.has(`${stem}-${i}`)) {
    i += 1;
  }
  return `${stem}-${i}`;
}

export interface BackgroundCreativePreset {
  id: string;
  title: string;
  tagline: string;
  template: Omit<NamedCustomBackground, 'id'>;
}

export const CUSTOM_BACKGROUND_PRESETS: readonly BackgroundCreativePreset[] = [];

export interface ObjectCreativePreset {
  id: string;
  title: string;
  tagline: string;
  template: Omit<NamedCustomObject, 'id'>;
}

export const CUSTOM_OBJECT_PRESETS: readonly ObjectCreativePreset[] = [];

export const BUILTIN_BG_STYLE_MAP: Record<string, CustomBackgroundStyle> = {
  'living-room': 'room',
  office: 'room',
  street: 'outdoor',
  bank: 'room',
  apartment: 'outdoor',
  cafe: 'room',
  bedroom: 'room',
  market: 'outdoor',
  'studio-board': 'studio',
  'nha-cap-4': 'outdoor',
  'cho-que': 'outdoor',
  'tra-da-via-he': 'outdoor',
  'cong-truong': 'outdoor',
  'canh-dong-lua': 'nature',
  'pho-co': 'outdoor',
  'phong-tro': 'room',
  'palace-hall': 'room',
  'inventor-workshop': 'room',
};

export function createCloneFromBuiltinBackground(
  builtinId: string,
  existingIds: ReadonlySet<string>,
): NamedCustomBackground {
  const meta = BACKGROUND_MANIFEST.find((b) => b.id === builtinId) ?? BACKGROUND_MANIFEST[0]!;
  return {
    id: makeUniqueAssetId(`${meta.id}-rieng`, existingIds),
    label: `${meta.label} (Tùy biến)`,
    description: `Biến thể tạo từ bối cảnh gốc "${meta.label}".`,
    style: BUILTIN_BG_STYLE_MAP[meta.id] ?? 'room',
    skyTop: meta.palette.skyTop,
    skyBottom: meta.palette.skyBottom,
    wall: meta.palette.wall,
    floor: meta.palette.floor,
    accent: meta.palette.accent,
    timeOfDay: meta.id === 'bedroom' || meta.id === 'studio-board' || meta.id === 'inventor-workshop' ? 'night' : 'day',
    subtitle: meta.label,
  };
}

export function createCloneFromBuiltinProp(
  builtinPropId: string,
  existingIds: ReadonlySet<string>,
): NamedCustomObject {
  const meta = PROP_MANIFEST.find((p) => p.id === builtinPropId) ?? PROP_MANIFEST[0]!;
  return {
    id: makeUniqueAssetId(`${meta.id}-rieng`, existingIds),
    label: `${meta.label} (Tùy biến)`,
    description: `Biến thể tạo từ vật thể gốc "${meta.label}".`,
    kind: 'composite',
    basePropId: meta.id,
    primaryColor: '#38BDF8',
    secondaryColor: '#22C55E',
    accentColor: '#F59E0B',
    defaultScale: meta.defaultScale,
    defaultMotion: 'float',
    glow: false,
    stickerOutline: true,
    parts: [],
  };
}

export const PROP_CATEGORIES: ReadonlyArray<{ id: string; label: string; keywords: string[] }> = [
  { id: 'all', label: 'Tất cả', keywords: [] },
  { id: 'finance', label: 'Đời sống & Tài chính', keywords: ['tiền', 'tiết kiệm', 'ngân hàng', 'văn phòng', 'đời sống', 'chi tiêu', 'ăn uống', 'đồ uống', 'mua nhà'] },
  { id: 'nature', label: 'Thiên nhiên & Vũ trụ', keywords: ['vũ trụ', 'hành tinh', 'thiên nhiên', 'thời tiết', 'nước', 'rừng'] },
  { id: 'animals', label: 'Động vật', keywords: ['động vật', 'thú cưng', 'chim', 'cá'] },
  { id: 'science', label: 'Khoa học & Lịch sử', keywords: ['khoa học', 'điện', 'phát minh', 'lịch sử', 'vật lý', 'nguyên lý', 'công nghệ'] },
  { id: 'vehicles', label: 'Phương tiện', keywords: ['phương tiện', 'di chuyển', 'xe', 'bay'] },
];

export const CUSTOM_OBJECT_SHAPE_LABELS: Record<CustomObjectPart['shape'], string> = {
  circle: 'Hình tròn',
  ellipse: 'Hình bầu dục',
  rect: 'Hình chữ nhật',
  roundRect: 'Bo góc (RoundRect)',
  star: 'Ngôi sao',
  ring: 'Vòng tròn rỗng',
  polygon: 'Đa giác / Tam giác',
  line: 'Đường thẳng',
  text: 'Chữ / Ký hiệu',
};

export function createDefaultPart(shape: CustomObjectPart['shape']): CustomObjectPart {
  switch (shape) {
    case 'circle':
      return { shape: 'circle', x: 0, y: 0, radius: 34, fill: '#38BDF8', stroke: '#1E293B', strokeWidth: 4, partMotion: 'none' };
    case 'ellipse':
      return { shape: 'ellipse', x: 0, y: 0, radiusX: 44, radiusY: 26, fill: '#22C55E', stroke: '#1E293B', strokeWidth: 4, partMotion: 'none' };
    case 'rect':
      return { shape: 'rect', x: 0, y: 0, width: 72, height: 48, fill: '#F59E0B', stroke: '#1E293B', strokeWidth: 4, partMotion: 'none' };
    case 'roundRect':
      return { shape: 'roundRect', x: 0, y: 0, width: 84, height: 56, cornerRadius: 14, fill: '#6366F1', stroke: '#1E293B', strokeWidth: 4, partMotion: 'none' };
    case 'star':
      return { shape: 'star', x: 0, y: -12, radius: 34, innerRadius: 15, starPoints: 5, fill: '#FACC15', stroke: '#1E293B', strokeWidth: 4, partMotion: 'pulse' };
    case 'ring':
      return { shape: 'ring', x: 0, y: 0, radiusX: 48, radiusY: 48, fill: '#38BDF8', stroke: '#38BDF8', strokeWidth: 8, partMotion: 'spin' };
    case 'polygon':
      return { shape: 'polygon', x: 0, y: 0, points: [0, -48, 48, 36, -48, 36], fill: '#EC4899', stroke: '#1E293B', strokeWidth: 4, partMotion: 'none' };
    case 'line':
      return { shape: 'line', x: 0, y: 0, points: [-46, 0, 46, 0], fill: '#F8FAFC', stroke: '#F8FAFC', strokeWidth: 6, partMotion: 'none' };
    case 'text':
      return { shape: 'text', x: 0, y: 0, text: 'VIP', fontSize: 30, fill: '#FFFFFF', partMotion: 'none' };
  }
}

export const CUSTOM_KIND_OPTIONS: ReadonlyArray<{ value: CustomObjectKind; label: string }> = [
  { value: 'composite', label: 'Ghép nhiều hình khối (Composite)' },
  { value: 'badge', label: 'Thẻ biểu tượng có nhãn (Badge)' },
  { value: 'planet', label: 'Hành tinh tự quay (Planet)' },
  { value: 'animal', label: 'Động vật 4 chân (Animal)' },
  { value: 'vehicle', label: 'Phương tiện có bánh quay (Vehicle)' },
];
