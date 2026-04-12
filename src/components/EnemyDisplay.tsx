import { EnemyType } from '../types/game';

interface Props {
  enemyType: EnemyType;
  isBoss: boolean;
  bossHitsLanded?: number;
  bossHitsRequired?: number;
}

export default function EnemyDisplay({ enemyType, isBoss, bossHitsLanded = 0, bossHitsRequired = 3 }: Props) {
  return (
    <div className={`enemy-creature ${enemyType}`}>
      {enemyType === 'jellyfish' && (
        <div className="enemy-jellyfish-body">
          <div className="jelly-head" />
          <div className="jelly-tentacles">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="tentacle" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
        </div>
      )}
      {enemyType === 'rareJellyfish' && (
        <div className="enemy-rare-jellyfish-body">
          <div className="jelly-head rare" />
          <div className="jelly-tentacles rare">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="tentacle rare" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
          <div className="rare-star">★</div>
        </div>
      )}
      {enemyType === 'slime' && (
        <div className="enemy-slime-body">
          <div className="slime-blob" />
          <div className="slime-eyes" />
        </div>
      )}
      {enemyType === 'ghost' && (
        <div className="enemy-ghost-body">
          <div className="ghost-shape">👻</div>
        </div>
      )}
      {enemyType === 'golem' && (
        <div className="enemy-golem-body">
          <div className="golem-block">
            <div className="golem-eyes" />
          </div>
        </div>
      )}
      {enemyType === 'bat' && (
        <div className="enemy-bat-body">
          <div className="bat-container">
            <div className="bat-wing-left" />
            <div className="bat-torso">
              <div className="bat-eyes">
                <span className="bat-eye" />
                <span className="bat-eye" />
              </div>
            </div>
            <div className="bat-wing-right" />
          </div>
        </div>
      )}
      {enemyType === 'wisp' && (
        <div className="enemy-wisp-body">
          <div className="wisp-orb">✨</div>
        </div>
      )}
      {enemyType === 'skeleton' && (
        <div className="enemy-skeleton-body">
          <div className="skel-skull">💀</div>
          <div className="skel-frame" />
        </div>
      )}
      {enemyType === 'dragon' && (
        <div className="enemy-dragon-body">
          <div className="dragon-wings">
            <div className="dragon-wing left" />
            <div className="dragon-wing right" />
          </div>
          <div className="dragon-core">🐉</div>
          <div className="dragon-fire">🔥</div>
        </div>
      )}

      {isBoss && (
        <div className="boss-progress">
          {Array.from({ length: bossHitsRequired }, (_, i) => (
            <span key={i} className={i < bossHitsLanded ? 'boss-hit filled' : 'boss-hit empty'}>
              {i < bossHitsLanded ? '●' : '○'}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
