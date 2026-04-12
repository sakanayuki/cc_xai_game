import { EnemyType, FloorTheme } from '../types/game';

export interface EnemyDefinition {
  type: EnemyType;
  cssClass: string;
  nameJa: string;
  nameEn: string;
  isRare: boolean;
  isBoss: boolean;
}

export const ENEMY_DEFINITIONS: EnemyDefinition[] = [
  { type: 'jellyfish',     cssClass: 'enemy-jellyfish',      nameJa: 'クラゲ',       nameEn: 'Jellyfish',      isRare: false, isBoss: false },
  { type: 'slime',         cssClass: 'enemy-slime',          nameJa: 'スライム',     nameEn: 'Slime',          isRare: false, isBoss: false },
  { type: 'ghost',         cssClass: 'enemy-ghost',          nameJa: 'ゴースト',     nameEn: 'Ghost',          isRare: false, isBoss: false },
  { type: 'golem',         cssClass: 'enemy-golem',          nameJa: 'ゴーレム',     nameEn: 'Golem',          isRare: false, isBoss: false },
  { type: 'bat',           cssClass: 'enemy-bat',            nameJa: 'コウモリ',     nameEn: 'Bat',            isRare: false, isBoss: false },
  { type: 'wisp',          cssClass: 'enemy-wisp',           nameJa: 'ウィスプ',     nameEn: 'Wisp',           isRare: false, isBoss: false },
  { type: 'skeleton',      cssClass: 'enemy-skeleton',       nameJa: 'スケルトン',   nameEn: 'Skeleton',       isRare: false, isBoss: false },
  { type: 'rareJellyfish', cssClass: 'enemy-rare-jellyfish', nameJa: 'レアクラゲ',   nameEn: 'Rare Jellyfish', isRare: true,  isBoss: false },
  { type: 'dragon',        cssClass: 'enemy-dragon',         nameJa: 'ドラゴン',     nameEn: 'Dragon',         isRare: false, isBoss: true  },
];

export function getEnemyDef(type: EnemyType): EnemyDefinition {
  return ENEMY_DEFINITIONS.find((e) => e.type === type) ?? ENEMY_DEFINITIONS[0];
}

// フロアに応じた通常敵を返す
export function getNormalEnemyForFloor(floor: number): EnemyType {
  if (floor <= 3) {
    return Math.random() < 0.5 ? 'jellyfish' : 'slime';
  } else if (floor <= 6) {
    const r = Math.random();
    if (r < 0.34) return 'ghost';
    if (r < 0.67) return 'golem';
    return 'bat';
  } else {
    return Math.random() < 0.5 ? 'wisp' : 'skeleton';
  }
}

// フロアのビジュアルテーマを返す
export function getFloorTheme(floor: number): FloorTheme {
  if (floor <= 3) return 'dungeon';
  if (floor <= 6) return 'icecave';
  if (floor <= 9) return 'volcano';
  return 'lair';
}
