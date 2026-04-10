import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import HUD from './HUD';
import { playSE } from '../hooks/useAudio';

export default function BattleScreen() {
  const { t } = useTranslation();
  const {
    currentQuestion,
    answerResult,
    items,
    shieldActive,
    language,
    answerQuestion,
    useSmokeBomb,
    dismissBattleResult,
    lives,
  } = useGameStore();

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (!currentQuestion) return null;

  const content = language === 'ja' ? currentQuestion.ja : currentQuestion.en;

  const handleAnswer = (idx: number) => {
    if (answerResult !== null) return;
    setSelectedIndex(idx);
    answerQuestion(idx);
    const isCorrect = idx === currentQuestion.correctIndex;
    playSE(isCorrect ? 'correct' : 'incorrect');
  };

  const handleSmoke = () => {
    playSE('smoke');
    useSmokeBomb();
    setSelectedIndex(null);
  };

  const handleNext = () => {
    setSelectedIndex(null);
    dismissBattleResult();
  };

  const getOptionClass = (idx: number) => {
    if (answerResult === null) return 'quiz-option';
    if (idx === currentQuestion.correctIndex) return 'quiz-option option-correct';
    if (idx === selectedIndex && !( idx === currentQuestion.correctIndex)) return 'quiz-option option-wrong';
    return 'quiz-option option-dim';
  };

  return (
    <div className="battle-screen">
      <HUD />

      {/* Enemy */}
      <div className="enemy-area">
        <div className="jellyfish">
          <div className="jelly-head" />
          <div className="jelly-tentacles">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="tentacle" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
        </div>
        <div className="enemy-label">{t('enemyAppears')}</div>
      </div>

      {/* Quiz area */}
      <div className="quiz-area">
        <div className="quiz-header">
          <span className="quiz-label">{t('question')}</span>
          {shieldActive && (
            <span className="shield-badge">🛡 {t('shield')}</span>
          )}
        </div>
        <div className="quiz-question">{content.question}</div>

        <div className="quiz-options">
          {content.options.map((opt, idx) => (
            <button
              key={idx}
              className={getOptionClass(idx)}
              onClick={() => handleAnswer(idx)}
              disabled={answerResult !== null}
            >
              <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
              {opt}
            </button>
          ))}
        </div>

        {/* Smoke bomb button */}
        {answerResult === null && items.smokeBomb > 0 && (
          <button className="btn btn-smoke" onClick={handleSmoke}>
            💨 {t('useSmokeBomb')} (×{items.smokeBomb})
          </button>
        )}
      </div>

      {/* Result overlay */}
      {answerResult !== null && (
        <div className="battle-result">
          <div className={`result-banner ${answerResult === 'correct' ? 'result-correct' : 'result-wrong'}`}>
            {answerResult === 'correct' ? `✓ ${t('correct')}` : `✗ ${t('incorrect')}`}
            {answerResult === 'incorrect' && (
              <span className="lives-remain"> ♥×{lives}</span>
            )}
          </div>
          <div className="result-explanation">
            <span className="expl-label">{t('explanation')}</span>
            <p>{content.explanation}</p>
          </div>
          <button className="btn btn-primary" onClick={handleNext}>
            {t('next')} ▶
          </button>
        </div>
      )}
    </div>
  );
}
