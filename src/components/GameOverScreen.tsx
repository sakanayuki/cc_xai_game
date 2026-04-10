import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { playSE } from '../hooks/useAudio';

export default function GameOverScreen() {
  const { t } = useTranslation();
  const { retryFromFloor, restartGame, currentFloor } = useGameStore();

  useEffect(() => {
    playSE('gameover');
  }, []);

  return (
    <div className="full-screen gameover-screen">
      <div className="gameover-skull">💀</div>
      <h1 className="gameover-title">{t('gameOver')}</h1>
      <p className="gameover-desc">{t('gameOverDesc')}</p>
      <p className="gameover-floor">{t('floor', { n: currentFloor })}</p>

      <div className="gameover-buttons">
        <button className="btn btn-primary" onClick={retryFromFloor}>
          ↩ {t('retry')}
        </button>
        <button className="btn btn-secondary" onClick={restartGame}>
          {t('backToMenu')}
        </button>
      </div>
    </div>
  );
}
