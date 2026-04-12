import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { getEnemyDef } from '../data/enemies';
import HUD from './HUD';
import EnemyDisplay from './EnemyDisplay';
import { playSE } from '../hooks/useAudio';

export default function BattleScreen() {
  const { t } = useTranslation();
  const {
    currentQuestion, answerResult, items, shieldActive, language,
    answerQuestion, useSmokeBomb, dismissBattleResult, lives,
    currentEnemyType, isRareEnemy, isBossFloor, bossHitsLanded, bossHitsRequired,
  } = useGameStore();

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (!currentQuestion || !currentEnemyType) return null;

  const content = language === 'ja' ? currentQuestion.ja : currentQuestion.en;
  const enemyDef = getEnemyDef(currentEnemyType);
  const enemyName = language === 'ja' ? enemyDef.nameJa : enemyDef.nameEn;

  const handleAnswer = (idx: number) => {
    if (answerResult !== null) return;
    setSelectedIndex(idx);
    answerQuestion(idx);
    playSE(idx === currentQuestion.correctIndex ? 'correct' : 'incorrect');
  };

  const handleSmoke = () => { playSE('smoke'); useSmokeBomb(); setSelectedIndex(null); };
  const handleNext = () => { setSelectedIndex(null); dismissBattleResult(); };

  const getOptionClass = (idx: number) => {
    if (answerResult === null) return 'quiz-option';
    if (idx === currentQuestion.correctIndex) return 'quiz-option option-correct';
    if (idx === selectedIndex) return 'quiz-option option-wrong';
    return 'quiz-option option-dim';
  };

  return (
    <div className="battle-screen">
      <HUD />

      <div className="enemy-area">
        {isRareEnemy && <div className="rare-banner">★ {t('rareEnemy')}</div>}
        {isBossFloor && <div className="boss-banner">⚔ {t('bossFloor')}</div>}
        <EnemyDisplay
          enemyType={currentEnemyType}
          isBoss={isBossFloor}
          bossHitsLanded={bossHitsLanded}
          bossHitsRequired={bossHitsRequired}
        />
        <div className="enemy-label">
          {isBossFloor ? t('bossAppears', { name: enemyName }) : `${enemyName}${t('appears')}`}
        </div>
      </div>

      <div className="quiz-area">
        <div className="quiz-header">
          <span className="quiz-label">{t('question')}</span>
          {shieldActive && <span className="shield-badge">🛡 {t('shield')}</span>}
        </div>
        <div className="quiz-question">{content.question}</div>
        <div className="quiz-options">
          {content.options.map((opt, idx) => (
            <button key={idx} className={getOptionClass(idx)} onClick={() => handleAnswer(idx)} disabled={answerResult !== null}>
              <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
              {opt}
            </button>
          ))}
        </div>
        {answerResult === null && items.smokeBomb > 0 && (
          <button className="btn btn-smoke" onClick={handleSmoke}>
            💨 {t('useSmokeBomb')} (×{items.smokeBomb})
          </button>
        )}
      </div>

      {answerResult !== null && (
        <div className="battle-result">
          <div className={`result-banner ${answerResult === 'correct' ? 'result-correct' : 'result-wrong'}`}>
            {answerResult === 'correct' ? `✓ ${t('correct')}` : `✗ ${t('incorrect')}`}
            {answerResult === 'incorrect' && <span className="lives-remain"> ♥×{lives}</span>}
            {isBossFloor && answerResult === 'correct' && (
              <span className="boss-hit-count"> {bossHitsLanded}/{bossHitsRequired}</span>
            )}
          </div>
          <div className="result-explanation">
            <span className="expl-label">{t('explanation')}</span>
            <p>{content.explanation}</p>
          </div>
          <button className="btn btn-primary" onClick={handleNext}>{t('next')} ▶</button>
        </div>
      )}
    </div>
  );
}
