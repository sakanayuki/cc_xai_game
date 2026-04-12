import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { getItemsByPart } from '../data/wardrobe';
import { WardrobePart } from '../types/game';

const PARTS: WardrobePart[] = ['head', 'body', 'legs', 'weapon'];
const PART_ICONS: Record<WardrobePart, string> = { head: '🪖', body: '👕', legs: '👢', weapon: '⚔' };

export default function WardrobeScreen() {
  const { t } = useTranslation();
  const { wardrobe, equipItem, closeWardrobe } = useGameStore();
  const [activeTab, setActiveTab] = useState<WardrobePart>('head');

  const items = getItemsByPart(activeTab);

  return (
    <div className="wardrobe-screen">
      <div className="wardrobe-title">👗 {t('wardrobe')}</div>
      <div className="wardrobe-subtitle">{t('wardrobeSubtitle')}</div>

      <div className="wardrobe-tabs">
        {PARTS.map((part) => (
          <button
            key={part}
            className={`wardrobe-tab ${activeTab === part ? 'active' : ''}`}
            onClick={() => setActiveTab(part)}
          >
            {PART_ICONS[part]} {t(`wardrobePart_${part}`)}
          </button>
        ))}
      </div>

      <div className="wardrobe-grid">
        {items.map((item) => {
          const unlocked = wardrobe.unlockedIds.includes(item.id);
          const equipped = wardrobe.equipped[activeTab] === item.id;
          return (
            <button
              key={item.id}
              className={`wardrobe-item-card ${unlocked ? '' : 'locked'} ${equipped ? 'equipped' : ''}`}
              onClick={() => {
                if (!unlocked) return;
                equipItem(activeTab, equipped ? null : item.id);
              }}
            >
              <div className="wardrobe-item-icon">{PART_ICONS[activeTab]}</div>
              <div className="wardrobe-item-name">
                {useGameStore.getState().language === 'ja' ? item.nameJa : item.nameEn}
              </div>
              {!unlocked && <span className="wardrobe-lock">🔒</span>}
              {equipped && <span className="wardrobe-lock">✓</span>}
            </button>
          );
        })}
      </div>

      <button className="wardrobe-close btn btn-secondary" onClick={closeWardrobe}>
        ← {t('backToMenu')}
      </button>
    </div>
  );
}
