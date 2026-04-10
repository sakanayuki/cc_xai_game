import { useTranslation } from 'react-i18next';
import { Room } from '../types/game';
import { useGameStore } from '../store/gameStore';

interface Props {
  room: Room;
  isActive: boolean;
  isMoving: boolean;
  onClick: () => void;
}

export default function RoomCard({ room, isActive, isMoving, onClick }: Props) {
  const { t } = useTranslation();
  const { phase } = useGameStore();

  const canClick = phase === 'map' && !isMoving;

  let statusText = '';
  let statusClass = '';

  if (!room.visited) {
    statusText = t('unknown');
    statusClass = 'room-unknown';
  } else if (room.hasStairs && room.visited) {
    statusText = t('stairsHere');
    statusClass = 'room-stairs';
  } else if (room.hasEnemy) {
    statusText = t('hasEnemy');
    statusClass = 'room-enemy';
  } else {
    statusText = t('visited');
    statusClass = 'room-cleared';
  }

  return (
    <button
      className={`room-card ${statusClass} ${isActive ? 'room-active' : ''} ${!canClick ? 'room-disabled' : ''}`}
      onClick={canClick ? onClick : undefined}
      aria-label={`${t('room', { n: room.id })} - ${statusText}`}
    >
      <div className="room-number">{room.id}</div>
      <div className="room-icon">
        {!room.visited && '?'}
        {room.visited && room.hasStairs && '🪜'}
        {room.visited && !room.hasStairs && room.hasEnemy && '🪼'}
        {room.visited && !room.hasStairs && !room.hasEnemy && '✓'}
      </div>
      <div className="room-status">{statusText}</div>
    </button>
  );
}
