import { create } from 'zustand';
import {
  GamePhase, Room, Question, QuestionResult, ScoreEntry, Language,
  FloorNumber, EnemyType, WardrobeState, WardrobeItem, WardrobePart,
} from '../types/game';
import { getQuestionsForFloor, getRareEnemyQuestions } from '../data/questions';
import { getNormalEnemyForFloor } from '../data/enemies';
import { pickRandomUnlockItem } from '../data/wardrobe';

interface GameStore {
  // Meta
  phase: GamePhase;
  wardrobePreviousPhase: GamePhase;
  language: Language;
  playerName: string;

  // Game state
  currentFloor: FloorNumber;
  lives: number;
  rooms: Room[];
  currentRoomId: number | null;
  movingToRoomId: number | null;

  // Combat
  currentQuestion: Question | null;
  usedQuestionIds: Set<number>;
  answerResult: 'correct' | 'incorrect' | null;
  escapedWithSmoke: boolean;

  // Enemy
  currentEnemyType: EnemyType | null;
  isRareEnemy: boolean;
  isBossFloor: boolean;
  bossHitsLanded: number;
  bossHitsRequired: number;

  // Items
  defeatedCount: number;
  items: { smokeBomb: number; shield: number };
  shieldActive: boolean;

  // Score & review
  score: number;
  questionResults: QuestionResult[];

  // Wardrobe
  wardrobe: WardrobeState;
  lastUnlockedItem: WardrobeItem | null;

  // Actions
  setLanguage: (lang: Language) => void;
  setPlayerName: (name: string) => void;
  startGame: () => void;
  moveToRoom: (roomId: number) => void;
  finishMove: () => void;
  startBattle: () => void;
  answerQuestion: (index: number) => void;
  useSmokeBomb: () => void;
  dismissBattleResult: () => void;
  claimItem: (choice: 'smokeBomb' | 'shield') => void;
  proceedAfterStairs: () => void;
  retryFromFloor: () => void;
  restartGame: () => void;
  openWardrobe: () => void;
  closeWardrobe: () => void;
  equipItem: (part: WardrobePart, itemId: string | null) => void;
  dismissWardrobeUnlock: () => void;
}

function buildRooms(floor: FloorNumber): Room[] {
  if (floor === 10) {
    return [{ id: 1, hasEnemy: true, visited: false, hasStairs: false, isRare: false }];
  }
  const stairsRoom = Math.floor(Math.random() * 5) + 1;
  return Array.from({ length: 5 }, (_, i) => {
    const id = i + 1;
    const isStairs = id === stairsRoom;
    return {
      id,
      hasEnemy: true,
      visited: false,
      hasStairs: isStairs,
      isRare: !isStairs && Math.random() < 0.10,
    };
  });
}

function pickQuestion(floor: FloorNumber, used: Set<number>, rare: boolean): Question | null {
  const pool = rare
    ? getRareEnemyQuestions(floor).filter((q) => !used.has(q.id))
    : getQuestionsForFloor(floor).filter((q) => !used.has(q.id));
  if (pool.length === 0) {
    const fallback = rare ? getRareEnemyQuestions(floor) : getQuestionsForFloor(floor);
    return fallback[Math.floor(Math.random() * fallback.length)] ?? null;
  }
  return pool[Math.floor(Math.random() * pool.length)];
}

function loadRankings(): ScoreEntry[] {
  try { return JSON.parse(localStorage.getItem('ai_dungeon_rankings') ?? '[]') as ScoreEntry[]; }
  catch { return []; }
}

function saveRanking(entry: ScoreEntry): void {
  const list = loadRankings();
  list.push(entry);
  list.sort((a, b) => b.score - a.score);
  localStorage.setItem('ai_dungeon_rankings', JSON.stringify(list.slice(0, 10)));
}

export function getRankings(): ScoreEntry[] { return loadRankings(); }

function loadWardrobe(): WardrobeState {
  try {
    return JSON.parse(localStorage.getItem('ai_dungeon_wardrobe') ?? 'null') ?? {
      unlockedIds: [], equipped: { head: null, body: null, legs: null, weapon: null },
    };
  } catch {
    return { unlockedIds: [], equipped: { head: null, body: null, legs: null, weapon: null } };
  }
}

function saveWardrobe(state: WardrobeState): void {
  localStorage.setItem('ai_dungeon_wardrobe', JSON.stringify(state));
}

const initialWardrobe = loadWardrobe();

export const useGameStore = create<GameStore>((set, get) => ({
  phase: 'menu',
  wardrobePreviousPhase: 'menu',
  language: 'ja',
  playerName: '冒険者',
  currentFloor: 1,
  lives: 3,
  rooms: buildRooms(1),
  currentRoomId: null,
  movingToRoomId: null,
  currentQuestion: null,
  usedQuestionIds: new Set(),
  answerResult: null,
  escapedWithSmoke: false,
  currentEnemyType: null,
  isRareEnemy: false,
  isBossFloor: false,
  bossHitsLanded: 0,
  bossHitsRequired: 3,
  defeatedCount: 0,
  items: { smokeBomb: 0, shield: 0 },
  shieldActive: false,
  score: 0,
  questionResults: [],
  wardrobe: initialWardrobe,
  lastUnlockedItem: null,

  setLanguage: (lang) => {
    set({ language: lang });
    import('../i18n').then((mod) => mod.default.changeLanguage(lang));
  },

  setPlayerName: (name) => set({ playerName: name || '冒険者' }),

  startGame: () => {
    set({
      phase: 'map',
      currentFloor: 1,
      lives: 3,
      rooms: buildRooms(1),
      currentRoomId: null,
      movingToRoomId: null,
      currentQuestion: null,
      usedQuestionIds: new Set(),
      answerResult: null,
      escapedWithSmoke: false,
      currentEnemyType: null,
      isRareEnemy: false,
      isBossFloor: false,
      bossHitsLanded: 0,
      defeatedCount: 0,
      items: { smokeBomb: 0, shield: 0 },
      shieldActive: false,
      score: 0,
      questionResults: [],
      lastUnlockedItem: null,
    });
  },

  moveToRoom: (roomId) => {
    const { rooms, phase } = get();
    if (phase !== 'map') return;
    const room = rooms.find((r) => r.id === roomId);
    if (!room) return;
    const updatedRooms = rooms.map((r) => r.id === roomId ? { ...r, visited: true } : r);
    set({ movingToRoomId: roomId, rooms: updatedRooms });
  },

  finishMove: () => {
    const { movingToRoomId, rooms } = get();
    if (movingToRoomId === null) return;
    const room = rooms.find((r) => r.id === movingToRoomId);
    set({ currentRoomId: movingToRoomId, movingToRoomId: null });
    if (room?.hasStairs) {
      set({ phase: 'map' });
    }
  },

  startBattle: () => {
    const { currentFloor, usedQuestionIds, rooms, currentRoomId } = get();
    const room = rooms.find((r) => r.id === currentRoomId);
    const isBoss = currentFloor === 10;
    const isRare = !isBoss && (room?.isRare ?? false);

    let enemyType: EnemyType;
    if (isBoss) enemyType = 'dragon';
    else if (isRare) enemyType = 'rareJellyfish';
    else enemyType = getNormalEnemyForFloor(currentFloor);

    const q = pickQuestion(currentFloor, usedQuestionIds, isRare || isBoss);
    set({
      phase: 'battle',
      currentQuestion: q,
      answerResult: null,
      escapedWithSmoke: false,
      currentEnemyType: enemyType,
      isRareEnemy: isRare,
      isBossFloor: isBoss,
      bossHitsLanded: 0,
    });
  },

  answerQuestion: (index) => {
    const {
      currentQuestion, lives, shieldActive, score, questionResults, language,
      rooms, currentRoomId, defeatedCount, items,
      isBossFloor, bossHitsLanded, isRareEnemy,
      wardrobe,
    } = get();
    if (!currentQuestion) return;

    const correct = index === currentQuestion.correctIndex;
    const qText = language === 'ja' ? currentQuestion.ja.question : currentQuestion.en.question;
    const newResults = [...questionResults, { questionId: currentQuestion.id, question: qText, correct, floor: get().currentFloor }];
    const newUsed = new Set(get().usedQuestionIds);
    newUsed.add(currentQuestion.id);

    if (correct) {
      if (isBossFloor) {
        const newHits = bossHitsLanded + 1;
        set({ answerResult: 'correct', bossHitsLanded: newHits, score: score + 100, questionResults: newResults, usedQuestionIds: newUsed });
      } else {
        const updatedRooms = rooms.map((r) => r.id === currentRoomId ? { ...r, hasEnemy: false } : r);
        // レア敵はdeferredCountを増やさない（itemSelectと競合回避）
        const newDefeated = isRareEnemy ? defeatedCount : defeatedCount + 1;

        // アンロック判定
        let lastUnlockedItem: WardrobeItem | null = null;
        const unlockSources: Array<'enemy' | 'rare' | 'boss'> = isRareEnemy ? ['rare'] : ['enemy'];
        const shouldUnlock = isRareEnemy || Math.random() < 0.30;
        if (shouldUnlock) {
          lastUnlockedItem = pickRandomUnlockItem(wardrobe.unlockedIds, unlockSources);
          if (lastUnlockedItem) {
            const newWardrobe = { ...wardrobe, unlockedIds: [...wardrobe.unlockedIds, lastUnlockedItem.id] };
            saveWardrobe(newWardrobe);
            set({ wardrobe: newWardrobe });
          }
        }

        set({ answerResult: 'correct', score: score + 100, questionResults: newResults, usedQuestionIds: newUsed, rooms: updatedRooms, defeatedCount: newDefeated, lastUnlockedItem });
      }
    } else {
      if (isBossFloor) set({ bossHitsLanded: 0 });
      if (shieldActive) {
        const newShieldCount = Math.max(0, items.shield - 1);
        set({ answerResult: 'incorrect', shieldActive: newShieldCount > 0, questionResults: newResults, usedQuestionIds: newUsed, items: { ...items, shield: newShieldCount } });
      } else {
        set({ answerResult: 'incorrect', lives: lives - 1, questionResults: newResults, usedQuestionIds: newUsed });
      }
    }
  },

  dismissBattleResult: () => {
    const { answerResult, defeatedCount, lives, isBossFloor, bossHitsLanded, bossHitsRequired, lastUnlockedItem, currentFloor, usedQuestionIds } = get();

    if (lives <= 0) {
      set({ phase: 'gameover', answerResult: null, currentQuestion: null });
      return;
    }

    // ボス戦中（まだ撃破していない）
    if (isBossFloor && answerResult === 'correct' && bossHitsLanded < bossHitsRequired) {
      const q = pickQuestion(currentFloor, usedQuestionIds, true);
      set({ currentQuestion: q, answerResult: null });
      return;
    }

    // ボス撃破
    if (isBossFloor && answerResult === 'correct' && bossHitsLanded >= bossHitsRequired) {
      // ボスアンロック
      const { wardrobe } = get();
      const item = pickRandomUnlockItem(wardrobe.unlockedIds, ['boss']);
      let newLastUnlocked: WardrobeItem | null = null;
      if (item) {
        const newWardrobe = { ...wardrobe, unlockedIds: [...wardrobe.unlockedIds, item.id] };
        saveWardrobe(newWardrobe);
        set({ wardrobe: newWardrobe, lastUnlockedItem: item });
        newLastUnlocked = item;
      }
      const { playerName, score } = get();
      const finalScore = score + 500;
      saveRanking({ playerName, score: finalScore, date: new Date().toLocaleDateString() });
      if (newLastUnlocked) {
        set({ phase: 'wardrobeUnlock', score: finalScore, answerResult: null, currentQuestion: null });
      } else {
        set({ phase: 'gameclear', score: finalScore, answerResult: null, currentQuestion: null });
      }
      return;
    }

    // wardrobeUnlockがある場合
    if (lastUnlockedItem !== null) {
      set({ phase: 'wardrobeUnlock', answerResult: null, currentQuestion: null });
      return;
    }

    // 通常敵3体撃破でitemSelect
    if (answerResult === 'correct' && defeatedCount % 3 === 0 && defeatedCount > 0) {
      set({ phase: 'itemSelect', answerResult: null, currentQuestion: null });
      return;
    }

    set({ phase: 'map', answerResult: null, currentQuestion: null });
  },

  useSmokeBomb: () => {
    const { items } = get();
    if (items.smokeBomb <= 0) return;
    set({ items: { ...items, smokeBomb: items.smokeBomb - 1 }, phase: 'map', currentQuestion: null, answerResult: null, escapedWithSmoke: true });
    setTimeout(() => set({ escapedWithSmoke: false }), 2000);
  },

  claimItem: (choice) => {
    const { items } = get();
    const newItems = { ...items, [choice]: items[choice] + 1 };
    const newShieldActive = choice === 'shield' ? true : get().shieldActive;
    set({ phase: 'map', items: newItems, shieldActive: newShieldActive, currentQuestion: null });
  },

  proceedAfterStairs: () => {
    const { currentFloor, score } = get();
    const floorBonus = 200;
    if (currentFloor >= 9) {
      const nextFloor = 10 as FloorNumber;
      set({ currentFloor: nextFloor, rooms: buildRooms(nextFloor), currentRoomId: null, movingToRoomId: null, score: score + floorBonus, phase: 'map' });
    } else {
      const nextFloor = (currentFloor + 1) as FloorNumber;
      set({ currentFloor: nextFloor, rooms: buildRooms(nextFloor), currentRoomId: null, movingToRoomId: null, score: score + floorBonus, phase: 'map' });
    }
  },

  retryFromFloor: () => {
    const { currentFloor } = get();
    set({ phase: 'map', lives: 3, rooms: buildRooms(currentFloor), currentRoomId: null, movingToRoomId: null, currentQuestion: null, answerResult: null, escapedWithSmoke: false, bossHitsLanded: 0, lastUnlockedItem: null });
  },

  restartGame: () => set({ phase: 'menu' }),

  openWardrobe: () => set((state) => ({ wardrobePreviousPhase: state.phase, phase: 'wardrobe' })),
  closeWardrobe: () => set((state) => ({ phase: state.wardrobePreviousPhase })),

  equipItem: (part, itemId) => {
    const { wardrobe } = get();
    const newWardrobe = { ...wardrobe, equipped: { ...wardrobe.equipped, [part]: itemId } };
    saveWardrobe(newWardrobe);
    set({ wardrobe: newWardrobe });
  },

  dismissWardrobeUnlock: () => {
    const { isBossFloor, bossHitsLanded, bossHitsRequired } = get();
    set({ lastUnlockedItem: null });
    // ボス撃破後ならgameclear
    if (isBossFloor && bossHitsLanded >= bossHitsRequired) {
      set({ phase: 'gameclear' });
    } else {
      set({ phase: 'map' });
    }
  },
}));
