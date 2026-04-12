import { WardrobeItem, WardrobePart } from '../types/game';

export const WARDROBE_ITEMS: WardrobeItem[] = [
  // ── HEAD (10) ────────────────────────────────────────────────────────────────
  { id: 'head_01', part: 'head', nameJa: '旅人の帽子',     nameEn: "Traveler's Hat",   cssClass: 'hat-traveler',  unlockSource: 'enemy' },
  { id: 'head_02', part: 'head', nameJa: '魔法使いの帽子', nameEn: 'Wizard Hat',       cssClass: 'hat-wizard',    unlockSource: 'enemy' },
  { id: 'head_03', part: 'head', nameJa: '鉄兜',           nameEn: 'Iron Helm',        cssClass: 'hat-iron',      unlockSource: 'enemy' },
  { id: 'head_04', part: 'head', nameJa: 'バンダナ',       nameEn: 'Bandana',          cssClass: 'hat-bandana',   unlockSource: 'enemy' },
  { id: 'head_05', part: 'head', nameJa: '忍者頭巾',       nameEn: 'Ninja Hood',       cssClass: 'hat-ninja',     unlockSource: 'enemy' },
  { id: 'head_06', part: 'head', nameJa: '海賊帽',         nameEn: 'Pirate Hat',       cssClass: 'hat-pirate',    unlockSource: 'enemy' },
  { id: 'head_07', part: 'head', nameJa: 'ウサギ耳',       nameEn: 'Bunny Ears',       cssClass: 'hat-bunny',     unlockSource: 'rare'  },
  { id: 'head_08', part: 'head', nameJa: '金の冠',         nameEn: 'Gold Crown',       cssClass: 'hat-crown',     unlockSource: 'rare'  },
  { id: 'head_09', part: 'head', nameJa: 'ドラゴン兜',     nameEn: 'Dragon Helm',      cssClass: 'hat-dragon',    unlockSource: 'boss'  },
  { id: 'head_10', part: 'head', nameJa: '虹色ヘルム',     nameEn: 'Rainbow Helm',     cssClass: 'hat-rainbow',   unlockSource: 'boss'  },
  // ── BODY (10) ────────────────────────────────────────────────────────────────
  { id: 'body_01', part: 'body', nameJa: '旅人のローブ',   nameEn: "Traveler's Robe",  cssClass: 'body-robe',     unlockSource: 'enemy' },
  { id: 'body_02', part: 'body', nameJa: '革鎧',           nameEn: 'Leather Armor',    cssClass: 'body-leather',  unlockSource: 'enemy' },
  { id: 'body_03', part: 'body', nameJa: 'チェインメイル', nameEn: 'Chainmail',        cssClass: 'body-chain',    unlockSource: 'enemy' },
  { id: 'body_04', part: 'body', nameJa: '魔法のローブ',   nameEn: 'Mage Robe',        cssClass: 'body-mage',     unlockSource: 'enemy' },
  { id: 'body_05', part: 'body', nameJa: '忍者装束',       nameEn: 'Ninja Suit',       cssClass: 'body-ninja',    unlockSource: 'enemy' },
  { id: 'body_06', part: 'body', nameJa: '海賊コート',     nameEn: 'Pirate Coat',      cssClass: 'body-pirate',   unlockSource: 'enemy' },
  { id: 'body_07', part: 'body', nameJa: 'ゴースト装束',   nameEn: 'Ghost Cloak',      cssClass: 'body-ghost',    unlockSource: 'rare'  },
  { id: 'body_08', part: 'body', nameJa: '炎の鎧',         nameEn: 'Flame Armor',      cssClass: 'body-flame',    unlockSource: 'rare'  },
  { id: 'body_09', part: 'body', nameJa: 'ドラゴン鎧',     nameEn: 'Dragon Armor',     cssClass: 'body-dragon',   unlockSource: 'boss'  },
  { id: 'body_10', part: 'body', nameJa: '虹のローブ',     nameEn: 'Rainbow Robe',     cssClass: 'body-rainbow',  unlockSource: 'boss'  },
  // ── LEGS (10) ────────────────────────────────────────────────────────────────
  { id: 'legs_01', part: 'legs', nameJa: '旅人のブーツ',   nameEn: "Traveler's Boots", cssClass: 'legs-boots',    unlockSource: 'enemy' },
  { id: 'legs_02', part: 'legs', nameJa: '革のサンダル',   nameEn: 'Leather Sandals',  cssClass: 'legs-sandals',  unlockSource: 'enemy' },
  { id: 'legs_03', part: 'legs', nameJa: '重厚な靴',       nameEn: 'Heavy Shoes',      cssClass: 'legs-heavy',    unlockSource: 'enemy' },
  { id: 'legs_04', part: 'legs', nameJa: '忍者足袋',       nameEn: 'Ninja Tabi',       cssClass: 'legs-ninja',    unlockSource: 'enemy' },
  { id: 'legs_05', part: 'legs', nameJa: '海賊ブーツ',     nameEn: 'Pirate Boots',     cssClass: 'legs-pirate',   unlockSource: 'enemy' },
  { id: 'legs_06', part: 'legs', nameJa: '魔法の靴',       nameEn: 'Magic Shoes',      cssClass: 'legs-magic',    unlockSource: 'enemy' },
  { id: 'legs_07', part: 'legs', nameJa: '透明な足',       nameEn: 'Ghost Legs',       cssClass: 'legs-ghost',    unlockSource: 'rare'  },
  { id: 'legs_08', part: 'legs', nameJa: '炎の脚甲',       nameEn: 'Flame Greaves',    cssClass: 'legs-flame',    unlockSource: 'rare'  },
  { id: 'legs_09', part: 'legs', nameJa: 'ドラゴンの脚',   nameEn: 'Dragon Greaves',   cssClass: 'legs-dragon',   unlockSource: 'boss'  },
  { id: 'legs_10', part: 'legs', nameJa: '虹色の靴',       nameEn: 'Rainbow Shoes',    cssClass: 'legs-rainbow',  unlockSource: 'boss'  },
  // ── WEAPON (10) ──────────────────────────────────────────────────────────────
  { id: 'weap_01', part: 'weapon', nameJa: '木の杖',       nameEn: 'Wooden Staff',     cssClass: 'weap-staff',    unlockSource: 'enemy' },
  { id: 'weap_02', part: 'weapon', nameJa: '短剣',         nameEn: 'Dagger',           cssClass: 'weap-dagger',   unlockSource: 'enemy' },
  { id: 'weap_03', part: 'weapon', nameJa: '剣',           nameEn: 'Sword',            cssClass: 'weap-sword',    unlockSource: 'enemy' },
  { id: 'weap_04', part: 'weapon', nameJa: '弓',           nameEn: 'Bow',              cssClass: 'weap-bow',      unlockSource: 'enemy' },
  { id: 'weap_05', part: 'weapon', nameJa: '魔法の本',     nameEn: 'Magic Tome',       cssClass: 'weap-tome',     unlockSource: 'enemy' },
  { id: 'weap_06', part: 'weapon', nameJa: '手裏剣',       nameEn: 'Shuriken',         cssClass: 'weap-shuriken', unlockSource: 'enemy' },
  { id: 'weap_07', part: 'weapon', nameJa: '黄金の剣',     nameEn: 'Golden Sword',     cssClass: 'weap-gold',     unlockSource: 'rare'  },
  { id: 'weap_08', part: 'weapon', nameJa: '炎の剣',       nameEn: 'Flame Sword',      cssClass: 'weap-flame',    unlockSource: 'rare'  },
  { id: 'weap_09', part: 'weapon', nameJa: 'ドラゴンの牙', nameEn: 'Dragon Fang',      cssClass: 'weap-dragon',   unlockSource: 'boss'  },
  { id: 'weap_10', part: 'weapon', nameJa: '虹色の杖',     nameEn: 'Rainbow Staff',    cssClass: 'weap-rainbow',  unlockSource: 'boss'  },
];

export function getItemsByPart(part: WardrobePart): WardrobeItem[] {
  return WARDROBE_ITEMS.filter((item) => item.part === part);
}

export function pickRandomUnlockItem(
  unlockedIds: string[],
  eligibleSources: Array<'enemy' | 'rare' | 'boss'>
): WardrobeItem | null {
  const pool = WARDROBE_ITEMS.filter(
    (item) => !unlockedIds.includes(item.id) && eligibleSources.includes(item.unlockSource)
  );
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}
