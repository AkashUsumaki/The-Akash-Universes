import { useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { navigation, useNavState } from '@/state/navigation';

const BACKGROUND_AUDIO = '/images/Nasa_releases_audio_of_what_a_black_hole__sounds__like(MP3_160K).mp3';

export function SoundToggle() {
  const enabled = useNavState((state) => state.soundEnabled);
  const visible = useNavState((state) => state.introPhase) === 'ready';
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!enabled || !visible) {
      audio.pause();
      audio.currentTime = 0;
      return;
    }

    audio.volume = 0.35;
    void audio.play().catch(() => undefined);
  }, [enabled, visible]);

  return (
    <>
      <audio ref={audioRef} src={BACKGROUND_AUDIO} loop preload="auto" aria-hidden="true" />
      {visible && (
        <button
          onClick={() => navigation.toggleSound()}
          aria-label={enabled ? 'Mute background sound' : 'Enable background sound'}
          className="fixed bottom-6 left-6 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/70 backdrop-blur-sm transition-all hover:border-sky-400/50 hover:text-sky-300"
        >
          {enabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
      )}
    </>
  );
}
