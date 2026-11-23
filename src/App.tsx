import { useEffect } from 'react';
import { SolarSystem } from '@/components/SolarSystem/SolarSystem';
import { LoadingScreen } from '@/components/UI/LoadingScreen';
import { SoundToggle } from '@/components/UI/SoundToggle';
import { TopNav } from '@/components/UI/TopNav';
import { HoverHint } from '@/components/UI/HoverHint';
import { useKeyboardNav, useInitialRoute } from '@/hooks/useKeyboardNav';
import { useNavState } from '@/state/navigation';

export default function App() {
  const phase = useNavState((s) => s.introPhase);
  const ready = phase === 'ready';

  useKeyboardNav(ready);
  useInitialRoute(true);

  useEffect(() => {
    if (!ready) document.title = 'AKASH K — Full Stack Developer';
  }, [ready]);

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#020207] text-white">
      <SolarSystem />
      <LoadingScreen />
      <TopNav />
      <SoundToggle />
      <HoverHint />
    </div>
  );
}
