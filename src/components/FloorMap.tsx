import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import { getFloorTheme } from '../data/enemies';
import { WARDROBE_ITEMS } from '../data/wardrobe';
import RoomCard from './RoomCard';
import HUD from './HUD';
import { playSE } from '../hooks/useAudio';

export default function FloorMap() {
  const { t } = useTranslation();
  const {
    rooms, currentRoomId, movingToRoomId, moveToRoom, finishMove,
    startBattle, proceedAfterStairs, currentFloor, escapedWithSmoke, playerName,
    wardrobe,
  } = useGameStore();

  const [stairsOverlay, setStairsOverlay] = useState(false);
  const prevRoomId = useRef<number | null>(null);
  const [charPos, setCharPos] = useState<number | null>(null);
  const moveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const theme = getFloorTheme(currentFloor);
  const isBossFloor = currentFloor === 10;

  const handleRoomClick = (roomId: number) => {
    if (movingToRoomId !== null) return;
    playSE('move');
    moveToRoom(roomId);
  };

  useEffect(() => {
    if (movingToRoomId !== null) {
      setCharPos(movingToRoomId);
      if (moveTimerRef.current) clearTimeout(moveTimerRef.current);
      moveTimerRef.current = setTimeout(() => { finishMove(); }, 700);
    }
    return () => { if (moveTimerRef.current) clearTimeout(moveTimerRef.current); };
  }, [movingToRoomId, finishMove]);

  useEffect(() => {
    if (currentRoomId === null) return;
    if (currentRoomId === prevRoomId.current) return;
    prevRoomId.current = currentRoomId;
    const room = rooms.find((r) => r.id === currentRoomId);
    if (!room) return;
    if (room.hasStairs) { playSE('clear'); setStairsOverlay(true); }
    else if (room.hasEnemy) { setTimeout(() => startBattle(), 400); }
  }, [currentRoomId, rooms, startBattle]);

  const { head, body, legs, weapon } = wardrobe.equipped;
  const getCssClass = (id: string | null) => id ? (WARDROBE_ITEMS.find((item) => item.id === id)?.cssClass ?? '') : '';
  const charClass = ['pixel-char', getCssClass(head), getCssClass(body), getCssClass(legs), getCssClass(weapon)].filter(Boolean).join(' ');

  return (
    <div className={`floor-map-screen theme-${theme}`}>
      <HUD />
      <div className={`floor-title ${isBossFloor ? 'boss-floor-title' : ''}`}>
        {isBossFloor ? `⚔ ${t('bossFloor')}` : t('floor', { n: currentFloor })}
      </div>

      {escapedWithSmoke && <div className="smoke-escape-notice">{t('smokeEscape')}</div>}

      {isBossFloor ? (
        // Floor 10: single boss room
        <div className="floor-map boss-floor-map">
          <div className="room-row room-row-center">
            <RoomCard
              room={rooms[0]}
              isActive={charPos === rooms[0].id}
              isMoving={movingToRoomId !== null}
              onClick={() => handleRoomClick(rooms[0].id)}
            />
          </div>
        </div>
      ) : (
        // Floors 1-9: standard 5-room layout
        <div className="floor-map">
          <div className="room-row">
            {rooms.filter((r) => r.id <= 2).map((room) => (
              <RoomCard key={room.id} room={room} isActive={charPos === room.id} isMoving={movingToRoomId !== null} onClick={() => handleRoomClick(room.id)} />
            ))}
          </div>
          <div className="room-row room-row-center">
            {rooms.filter((r) => r.id === 3).map((room) => (
              <RoomCard key={room.id} room={room} isActive={charPos === room.id} isMoving={movingToRoomId !== null} onClick={() => handleRoomClick(room.id)} />
            ))}
          </div>
          <div className="room-row">
            {rooms.filter((r) => r.id >= 4).map((room) => (
              <RoomCard key={room.id} room={room} isActive={charPos === room.id} isMoving={movingToRoomId !== null} onClick={() => handleRoomClick(room.id)} />
            ))}
          </div>
        </div>
      )}

      <div className={`player-char ${movingToRoomId !== null ? 'char-walking' : ''}`}>
        <div className={charClass}>
          <div className="char-head" />
          <div className="char-body" />
          <div className="char-legs" />
        </div>
        <div className="char-name">{playerName}</div>
      </div>

      {stairsOverlay && !isBossFloor && (
        <div className="overlay stairs-overlay">
          <div className="overlay-box">
            <div className="overlay-title">🪜 {t('stairs')}</div>
            <p className="overlay-desc">{t('stairsDesc')}</p>
            <button className="btn btn-primary" onClick={() => { setStairsOverlay(false); proceedAfterStairs(); }}>
              {t('nextFloor')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
