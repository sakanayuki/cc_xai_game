import { create } from 'zustand';
import { GamePhase, Room, Question, QuestionResult, ScoreEntry, Language } from '../types/game';
import { getQuestionsForFloor } from '../data/questions';

interface GameStore {
  // Meta
  phase: GamePhase;
  language: Language;
  playerName: string;

  // Game state
  currentFloor: 1 | 2 | 3;
  lives: number;
  rooms: Room[];
  currentRoomId: number | null;
  movingToRoomId: number | null; // for animation

  // Combat
  currentQuestion: Question | null;
  usedQuestionIds: Set<number>; // track used questions this game
  answerResult: 'correct' | 'incorrect' | null;
  escapedWithSmoke: boolean;

  // Items
  defeatedCount: number;
  items: { smokeBomb: number; shield: number };
  shieldActive: boolean;

  // Score & review
  score: number;
  questionResults: QuestionResult[];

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
}

function buildRooms(): Room[] {
  const stairsRoom = Math.floor(Math.random() * 5) + 1;
  return Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    hasEnemy: true,
    visited: false,
    hasStairs: i + 1 === stairsRoom,
  }));
}

function pickQuestion(floor: 1 | 2 | 3, used: Set<number>): Question | null {
  const pool = getQuestionsForFloor(floor).filter((q) => !used.has(q.id));
  if (pool.length === 0) {
    // reuse if exhausted
    return getQuestionsForFloor(floor)[Math.floor(Math.random() * getQuestionsForFloor(floor).length)] ?? null;
  }
  return pool[Math.floor(Math.random() * pool.length)];
}

function loadRankings(): ScoreEntry[] {
  try {
    return JSON.parse(localStorage.getItem('ai_dungeon_rankings') ?? '[]') as ScoreEntry[];
  } catch {
    return [];
  }
}

function saveRanking(entry: ScoreEntry): void {
  const list = loadRankings();
  list.push(entry);
  list.sort((a, b) => b.score - a.score);
  localStorage.setItem('ai_dungeon_rankings', JSON.stringify(list.slice(0, 10)));
}

export function getRankings(): ScoreEntry[] {
  return loadRankings();
}

export const useGameStore = create<GameStore>((set, get) => ({
  phase: 'menu',
  language: 'ja',
  playerName: '冒険者',
  currentFloor: 1,
  lives: 3,
  rooms: buildRooms(),
  currentRoomId: null,
  movingToRoomId: null,
  currentQuestion: null,
  usedQuestionIds: new Set(),
  answerResult: null,
  escapedWithSmoke: false,
  defeatedCount: 0,
  items: { smokeBomb: 0, shield: 0 },
  shieldActive: false,
  score: 0,
  questionResults: [],

  setLanguage: (lang) => {
    set({ language: lang });
    // also update i18n
    import('../i18n').then((mod) => mod.default.changeLanguage(lang));
  },

  setPlayerName: (name) => set({ playerName: name || '冒険者' }),

  startGame: () => {
    set({
      phase: 'map',
      currentFloor: 1,
      lives: 3,
      rooms: buildRooms(),
      currentRoomId: null,
      movingToRoomId: null,
      currentQuestion: null,
      usedQuestionIds: new Set(),
      answerResult: null,
      escapedWithSmoke: false,
      defeatedCount: 0,
      items: { smokeBomb: 0, shield: 0 },
      shieldActive: false,
      score: 0,
      questionResults: [],
    });
  },

  moveToRoom: (roomId) => {
    const { rooms, phase } = get();
    if (phase !== 'map') return;
    const room = rooms.find((r) => r.id === roomId);
    if (!room) return;

    // Mark visited
    const updatedRooms = rooms.map((r) =>
      r.id === roomId ? { ...r, visited: true } : r
    );

    set({ movingToRoomId: roomId, rooms: updatedRooms });
  },

  finishMove: () => {
    const { movingToRoomId, rooms } = get();
    if (movingToRoomId === null) return;
    const room = rooms.find((r) => r.id === movingToRoomId);
    set({ currentRoomId: movingToRoomId, movingToRoomId: null });

    if (room?.hasStairs) {
      // Show stairs discovery
      set({ phase: 'map' }); // stays on map, FloorMap will show stairs overlay
    }
  },

  startBattle: () => {
    const { currentFloor, usedQuestionIds } = get();
    const q = pickQuestion(currentFloor, usedQuestionIds);
    set({ phase: 'battle', currentQuestion: q, answerResult: null, escapedWithSmoke: false });
  },

  answerQuestion: (index) => {
    const { currentQuestion, lives, shieldActive, score, questionResults, language, rooms, currentRoomId, defeatedCount, items } = get();
    if (!currentQuestion) return;

    const correct = index === currentQuestion.correctIndex;
    const qText =
      language === 'ja'
        ? currentQuestion.ja.question
        : currentQuestion.en.question;

    const result: QuestionResult = {
      questionId: currentQuestion.id,
      question: qText,
      correct,
      floor: currentQuestion.floor,
    };

    const newResults = [...questionResults, result];
    const newUsed = new Set(get().usedQuestionIds);
    newUsed.add(currentQuestion.id);

    if (correct) {
      // Defeat enemy
      const updatedRooms = rooms.map((r) =>
        r.id === currentRoomId ? { ...r, hasEnemy: false } : r
      );
      const newDefeated = defeatedCount + 1;
      const newScore = score + 100;

      set({
        answerResult: 'correct',
        score: newScore,
        questionResults: newResults,
        usedQuestionIds: newUsed,
        rooms: updatedRooms,
        defeatedCount: newDefeated,
      });

      // Check item reward (every 3 defeats)
      if (newDefeated % 3 === 0) {
        // will show itemSelect after dismiss
      }
    } else {
      // Wrong answer
      if (shieldActive) {
        // Shield absorbs the wrong answer
        const newShieldCount = Math.max(0, items.shield - 1);
        set({
          answerResult: 'incorrect',
          shieldActive: newShieldCount > 0,
          questionResults: newResults,
          usedQuestionIds: newUsed,
          items: { ...items, shield: newShieldCount },
        });
      } else {
        const newLives = lives - 1;
        set({
          answerResult: 'incorrect',
          lives: newLives,
          questionResults: newResults,
          usedQuestionIds: newUsed,
        });
      }
    }
  },

  dismissBattleResult: () => {
    const { answerResult, defeatedCount, lives } = get();

    // Game over if lives exhausted (only when shield did NOT absorb)
    if (lives <= 0) {
      set({ phase: 'gameover', answerResult: null, currentQuestion: null });
      return;
    }

    // Item reward every 3 defeated
    if (answerResult === 'correct' && defeatedCount % 3 === 0 && defeatedCount > 0) {
      set({ phase: 'itemSelect', answerResult: null, currentQuestion: null });
      return;
    }

    // Check if lives just hit 0
    if (get().lives <= 0) {
      set({ phase: 'gameover', answerResult: null, currentQuestion: null });
      return;
    }

    set({ phase: 'map', answerResult: null, currentQuestion: null });
  },

  useSmokeBomb: () => {
    const { items } = get();
    if (items.smokeBomb <= 0) return;
    set({
      items: { ...items, smokeBomb: items.smokeBomb - 1 },
      phase: 'map',
      currentQuestion: null,
      answerResult: null,
      escapedWithSmoke: true,
    });
    // Reset escapedWithSmoke after a short time (handled in UI)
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

    if (currentFloor === 3) {
      // Game clear!
      const { playerName } = get();
      const finalScore = score + floorBonus;
      saveRanking({ playerName, score: finalScore, date: new Date().toLocaleDateString() });
      set({ phase: 'gameclear', score: finalScore });
    } else {
      const nextFloor = (currentFloor + 1) as 1 | 2 | 3;
      set({
        currentFloor: nextFloor,
        rooms: buildRooms(),
        currentRoomId: null,
        movingToRoomId: null,
        score: score + floorBonus,
        phase: 'map',
      });
    }
  },

  retryFromFloor: () => {
    set({
      phase: 'map',
      lives: 3,
      rooms: buildRooms(),
      currentRoomId: null,
      movingToRoomId: null,
      currentQuestion: null,
      answerResult: null,
      escapedWithSmoke: false,
    });
  },

  restartGame: () => {
    set({
      phase: 'menu',
    });
  },
}));
