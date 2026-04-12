import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { getItemsByPart, WARDROBE_ITEMS } from '../data/wardrobe';
import { WardrobePart } from '../types/game';

const PARTS: WardrobePart[] = ['head', 'body', 'legs', 'weapon'];
const PART_ICONS: Record<WardrobePart, string> = { head: '🪖', body: '👕', legs: '👢', weapon: '⚔' };

function getCssClass(itemId: string | null): string {
  if (!itemId) return '';
  return WARDROBE_ITEMS.find((item) => item.id === itemId)?.cssClass ?? '';
}

export default function WardrobeScreen() {
  const { t } = useTranslation();
  const { wardrobe, equipItem, closeWardrobe, language } = useGameStore();
  const [activeTab, setActiveTab] = useState<WardrobePart>('head');

  const items = getItemsByPart(activeTab);

  const { head, body, legs, weapon } = wardrobe.equipped;
  const charClass = ['pixel-char',
    getCssClass(head), getCssClass(body), getCssClass(legs), getCssClass(weapon),
  ].filter(Boolean).join(' ');

  return (
    <div className="wardrobe-screen">
      <div className="wardrobe-title">👗 {t('wardrobe')}</div>
      <div className="wardrobe-subtitle">{t('wardrobeSubtitle')}</div>

      <div className="wardrobe-body">
        {/* Left: Avatar Preview */}
        <div className="wardrobe-preview">
          <div className="wardrobe-preview-label">{language === 'ja' ? 'プレビュー' : 'Preview'}</div>
          <div className="wardrobe-preview-avatar">
            <div className={charClass}>
              <div className="char-head" />
              <div className="char-body" />
              <div className="char-legs" />
            </div>
          </div>
        </div>

        {/* Right: Tabs + Grid */}
        <div className="wardrobe-right">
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
                    {language === 'ja' ? item.nameJa : item.nameEn}
                  </div>
                  {!unlocked && <span className="wardrobe-lock">🔒</span>}
                  {equipped && <span className="wardrobe-equipped-mark">✓</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <button className="wardrobe-close btn btn-secondary" onClick={closeWardrobe}>
        ← {t('back')}
      </button>
    </div>
  );
}
