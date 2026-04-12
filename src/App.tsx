import { useGameStore } from './store/gameStore';
import { getFloorTheme } from './data/enemies';
import { useBGM } from './hooks/useAudio';
import MenuScreen from './components/MenuScreen';
import FloorMap from './components/FloorMap';
import BattleScreen from './components/BattleScreen';
import ItemSelectModal from './components/ItemSelectModal';
import GameOverScreen from './components/GameOverScreen';
import EndingScreen from './components/EndingScreen';
import WardrobeScreen from './components/WardrobeScreen';
import WardrobeUnlockModal from './components/WardrobeUnlockModal';

export default function App() {
  const { phase, currentFloor } = useGameStore();

  const bgmPlaying = phase === 'map' || phase === 'battle' || phase === 'itemSelect' || phase === 'wardrobeUnlock';
  useBGM(bgmPlaying);

  const theme = getFloorTheme(currentFloor);

  return (
    <div className={`app-root theme-${theme}`}>
      {phase === 'menu' && <MenuScreen />}
      {phase === 'wardrobe' && <WardrobeScreen />}
      {phase === 'map' && <FloorMap />}
      {phase === 'battle' && <BattleScreen />}
      {phase === 'wardrobeUnlock' && <WardrobeUnlockModal />}
      {phase === 'itemSelect' && <ItemSelectModal />}
      {phase === 'gameover' && <GameOverScreen />}
      {phase === 'gameclear' && <EndingScreen />}
    </div>
  );
}
