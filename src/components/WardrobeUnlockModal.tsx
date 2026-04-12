import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';

export default function WardrobeUnlockModal() {
  const { t } = useTranslation();
  const { lastUnlockedItem, dismissWardrobeUnlock, openWardrobe, language } = useGameStore();

  if (!lastUnlockedItem) return null;

  const name = language === 'ja' ? lastUnlockedItem.nameJa : lastUnlockedItem.nameEn;

  return (
    <div className="wardrobe-unlock-overlay">
      <div className="wardrobe-unlock-box">
        <div className="unlock-title">✨ {t('itemUnlocked')}</div>
        <div className="unlock-item-icon">🎁</div>
        <div className="unlock-item-name">{name}</div>
        <div className="unlock-buttons">
          <button className="btn btn-primary" onClick={openWardrobe}>
            👗 {t('viewWardrobe')}
          </button>
          <button className="btn btn-secondary" onClick={dismissWardrobeUnlock}>
            {t('continueGame')}
          </button>
        </div>
      </div>
    </div>
  );
}
