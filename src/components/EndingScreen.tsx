import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { playSE } from '../hooks/useAudio';

export default function EndingScreen() {
  const { t } = useTranslation();
  const { score, questionResults, restartGame, language } = useGameStore();
  const [showDetails, setShowDetails] = useState(false);
  const [animDone, setAnimDone] = useState(false);

  useEffect(() => {
    playSE('clear');
    const t1 = setTimeout(() => playSE('clear'), 800);
    const t2 = setTimeout(() => {
      setAnimDone(true);
    }, 2000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const correctCount = questionResults.filter((r) => r.correct).length;
  const total = questionResults.length;
  const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  return (
    <div className="full-screen ending-screen">
      <div className={`ending-stars ${animDone ? 'stars-show' : ''}`}>
        {'⭐'.repeat(Math.min(5, Math.ceil(accuracy / 20)))}
      </div>

      <h1 className="ending-title">{t('gameClear')}</h1>
      <p className="ending-sub">{t('gameClearDesc')}</p>

      <div className="ending-score-box">
        <div className="ending-score-label">{t('finalScore')}</div>
        <div className="ending-score">{String(score).padStart(8, '0')}</div>
        <div className="ending-accuracy">
          {correctCount}/{total} {language === 'ja' ? '正解' : 'correct'} ({accuracy}%)
        </div>
      </div>

      <button
        className="btn btn-secondary btn-sm"
        onClick={() => setShowDetails((v) => !v)}
      >
        {showDetails
          ? (language === 'ja' ? '▲ 閉じる' : '▲ Hide')
          : `▼ ${t('quizReview')}`}
      </button>

      {showDetails && (
        <div className="quiz-review">
          {questionResults.map((r, i) => (
            <div key={r.questionId} className={`review-item ${r.correct ? 'review-correct' : 'review-wrong'}`}>
              <span className="review-num">{i + 1}.</span>
              <span className="review-mark">{r.correct ? '○' : '×'}</span>
              <span className="review-q">{r.question}</span>
              <span className="review-floor">[{t('floorLabel', { n: r.floor })}]</span>
            </div>
          ))}
        </div>
      )}

      <div className="ending-buttons">
        <button className="btn btn-primary" onClick={restartGame}>
          {t('playAgain')}
        </button>
      </div>
    </div>
  );
}
