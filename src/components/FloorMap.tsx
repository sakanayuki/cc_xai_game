import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGameStore } from '../store/gameStore';
import RoomCard from './RoomCard';
import HUD from './HUD';
import { playSE } from '../hooks/useAudio';

export default function FloorMap() {
  const { t } = useTranslation();
  const {
    rooms,
    currentRoomId,
    movingToRoomId,
    moveToRoom,
    finishMove,
    startBattle,
    proceedAfterStairs,
    currentFloor,
    escapedWithSmoke,
    playerName,
  } = useGameStore();

  const [stairsOverlay, setStairsOverlay] = useState(false);
  const prevRoomId = useRef<number | null>(null);

  // Character position (maps to room index)
  const [charPos, setCharPos] = useState<number | null>(null);
  const moveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleRoomClick = (roomId: number) => {
    if (movingToRoomId !== null) return;
    playSE('move');
    moveToRoom(roomId);
  };

  // Animate character, then finish move
  useEffect(() => {
    if (movingToRoomId !== null) {
      setCharPos(movingToRoomId);
      if (moveTimerRef.current) clearTimeout(moveTimerRef.current);
      moveTimerRef.current = setTimeout(() => {
        finishMove();
      }, 700);
    }
    return () => {
      if (moveTimerRef.current) clearTimeout(moveTimerRef.current);
    };
  }, [movingToRoomId, finishMove]);

  // After finishMove, check what happened
  useEffect(() => {
    if (currentRoomId === null) return;
    if (currentRoomId === prevRoomId.current) return;
    prevRoomId.current = currentRoomId;

    const room = rooms.find((r) => r.id === currentRoomId);
    if (!room) return;

    if (room.hasStairs) {
      playSE('clear');
      setStairsOverlay(true);
    } else if (room.hasEnemy) {
      // Start battle after a short delay
      setTimeout(() => startBattle(), 400);
    }
  }, [currentRoomId, rooms, startBattle]);

  // Layout: top row [1,2], middle [3], bottom row [4,5]
  const topRooms = rooms.filter((r) => r.id <= 2);
  const midRoom = rooms.find((r) => r.id === 3)!;
  const botRooms = rooms.filter((r) => r.id >= 4);

  return (
    <div className="floor-map-screen">
      <HUD />

      <div className="floor-title">{t('floor', { n: currentFloor })}</div>

      {escapedWithSmoke && (
        <div className="smoke-escape-notice">{t('smokeEscape')}</div>
      )}

      <div className="floor-map">
        {/* Top row */}
        <div className="room-row">
          {topRooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              isActive={charPos === room.id}
              isMoving={movingToRoomId !== null}
              onClick={() => handleRoomClick(room.id)}
            />
          ))}
        </div>

        {/* Middle row */}
        <div className="room-row room-row-center">
          <RoomCard
            key={midRoom.id}
            room={midRoom}
            isActive={charPos === midRoom.id}
            isMoving={movingToRoomId !== null}
            onClick={() => handleRoomClick(midRoom.id)}
          />
        </div>

        {/* Bottom row */}
        <div className="room-row">
          {botRooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              isActive={charPos === room.id}
              isMoving={movingToRoomId !== null}
              onClick={() => handleRoomClick(room.id)}
            />
          ))}
        </div>
      </div>

      {/* Player character */}
      <div className={`player-char ${movingToRoomId !== null ? 'char-walking' : ''}`}>
        <div className="pixel-char">
          <div className="char-head" />
          <div className="char-body" />
          <div className="char-legs" />
        </div>
        <div className="char-name">
          {playerName}
        </div>
      </div>

      {/* Stairs overlay */}
      {stairsOverlay && (
        <div className="overlay stairs-overlay">
          <div className="overlay-box">
            <div className="overlay-title">🪜 {t('stairs')}</div>
            <p className="overlay-desc">{t('stairsDesc')}</p>
            <button
              className="btn btn-primary"
              onClick={() => {
                setStairsOverlay(false);
                proceedAfterStairs();
              }}
            >
              {t('nextFloor')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
