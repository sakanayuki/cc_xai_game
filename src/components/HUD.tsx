import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';

export default function HUD() {
  const { t } = useTranslation();
  const { lives, score, items, shieldActive, currentFloor } = useGameStore();

  return (
    <div className="hud">
      <div className="hud-left">
        <span className="hud-label">{t('floor', { n: currentFloor })}</span>
        <span className="hud-lives">
          {Array.from({ length: 3 }, (_, i) => (
            <span key={i} className={i < lives ? 'heart full' : 'heart empty'}>
              {i < lives ? '♥' : '♡'}
            </span>
          ))}
        </span>
      </div>
      <div className="hud-center">
        <span className="hud-label">{t('score')}</span>
        <span className="hud-score">{String(score).padStart(6, '0')}</span>
      </div>
      <div className="hud-right">
        <span className="hud-label">{t('items')}</span>
        <span className="hud-item" title={t('smokeBombDesc')}>
          💨×{items.smokeBomb}
        </span>
        <span className={`hud-item ${shieldActive ? 'shield-glow' : ''}`} title={t('shieldDesc')}>
          🛡×{items.shield}
        </span>
      </div>
    </div>
  );
}
