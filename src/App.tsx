import { useGameStore } from './store/gameStore';
import { useBGM } from './hooks/useAudio';
import MenuScreen from './components/MenuScreen';
import FloorMap from './components/FloorMap';
import BattleScreen from './components/BattleScreen';
import ItemSelectModal from './components/ItemSelectModal';
import GameOverScreen from './components/GameOverScreen';
import EndingScreen from './components/EndingScreen';

export default function App() {
  const { phase } = useGameStore();

  // BGM plays during gameplay
  const bgmPlaying = phase === 'map' || phase === 'battle' || phase === 'itemSelect';
  useBGM(bgmPlaying);

  return (
    <div className="app-root">
      {phase === 'menu' && <MenuScreen />}
      {phase === 'map' && <FloorMap />}
      {phase === 'battle' && <BattleScreen />}
      {phase === 'itemSelect' && <ItemSelectModal />}
      {phase === 'gameover' && <GameOverScreen />}
      {phase === 'gameclear' && <EndingScreen />}
    </div>
  );
}
