import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGameStore, getRankings } from '../store/gameStore';
import { playSE } from '../hooks/useAudio';

export default function MenuScreen() {
  const { t } = useTranslation();
  const { playerName, setPlayerName, startGame, setLanguage, language, openWardrobe } = useGameStore();
  const [showRanking, setShowRanking] = useState(false);
  const [inputName, setInputName] = useState(playerName);
  const rankings = getRankings();

  const handleStart = () => {
    playSE('move');
    setPlayerName(inputName.trim() || t('defaultName'));
    startGame();
  };

  const toggleLang = () => { setLanguage(language === 'ja' ? 'en' : 'ja'); };

  return (
    <div className="menu-screen">
      <button className="lang-btn" onClick={toggleLang}>{t('lang')}</button>

      <div className="menu-logo">
        <div className="logo-jellyfish">🪼</div>
        <h1 className="menu-title">{t('title')}</h1>
        <p className="menu-subtitle">{t('subtitle')}</p>
      </div>

      <div className="menu-name">
        <label className="menu-label">{t('nameLabel')}</label>
        <input
          className="menu-input"
          type="text"
          maxLength={12}
          placeholder={t('namePlaceholder')}
          value={inputName}
          onChange={(e) => setInputName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleStart()}
        />
      </div>

      <div className="menu-buttons">
        <button className="btn btn-primary btn-lg" onClick={handleStart}>▶ {t('start')}</button>
        <button className="btn btn-secondary" onClick={() => { playSE('move'); openWardrobe(); }}>
          👗 {t('wardrobe')}
        </button>
        <button className="btn btn-secondary" onClick={() => setShowRanking((v) => !v)}>
          🏆 {t('ranking')}
        </button>
      </div>

      {showRanking && (
        <div className="ranking-panel">
          <div className="ranking-title">{t('rankingTitle')}</div>
          {rankings.length === 0 ? (
            <p className="ranking-empty">{t('noRanking')}</p>
          ) : (
            <ol className="ranking-list">
              {rankings.map((entry, i) => (
                <li key={i} className={`ranking-item ${i === 0 ? 'rank-1' : ''}`}>
                  <span className="rank-pos">{i + 1}{language === 'ja' ? t('rank') : '.'}</span>
                  <span className="rank-name">{entry.playerName}</span>
                  <span className="rank-score">{String(entry.score).padStart(6, '0')}</span>
                  <span className="rank-date">{entry.date}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}

      <div className="menu-info">
        <p>👾 = {language === 'ja' ? '敵を倒すとスコア+100' : '+100 score per enemy'}</p>
        <p>⭐ = {language === 'ja' ? 'レア敵・高難度問題！' : 'Rare enemy - harder questions!'}</p>
        <p>💨 = {language === 'ja' ? '煙玉で逃走' : 'Escape from battle'}</p>
        <p>🛡 = {language === 'ja' ? '盾で不正解を防ぐ' : 'Block 1 wrong answer'}</p>
      </div>
    </div>
  );
}
