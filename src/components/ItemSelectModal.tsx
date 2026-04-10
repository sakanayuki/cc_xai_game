import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { playSE } from '../hooks/useAudio';

export default function ItemSelectModal() {
  const { t } = useTranslation();
  const { claimItem } = useGameStore();

  const handle = (choice: 'smokeBomb' | 'shield') => {
    playSE('item');
    claimItem(choice);
  };

  return (
    <div className="overlay item-overlay">
      <div className="overlay-box item-box">
        <div className="overlay-title">⭐ {t('itemSelectTitle')}</div>
        <p className="overlay-desc">{t('itemSelectDesc')}</p>

        <div className="item-choices">
          <button className="item-choice" onClick={() => handle('smokeBomb')}>
            <span className="item-icon">💨</span>
            <span className="item-name">{t('smokeBomb')}</span>
            <span className="item-desc">{t('smokeBombDesc')}</span>
          </button>
          <div className="item-or">VS</div>
          <button className="item-choice" onClick={() => handle('shield')}>
            <span className="item-icon">🛡</span>
            <span className="item-name">{t('shield')}</span>
            <span className="item-desc">{t('shieldDesc')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
