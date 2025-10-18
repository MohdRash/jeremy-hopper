import { useState, useRef, useEffect } from 'react';
import { Music, Volume2, VolumeX, Play, Pause } from 'lucide-react';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showPrompt, setShowPrompt] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const hasInteracted = sessionStorage.getItem('musicInteracted');
    if (hasInteracted) {
      setShowPrompt(false);
    }
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          console.log('Auto-play prevented');
        });
      }
      setIsPlaying(!isPlaying);
      setShowPrompt(false);
      sessionStorage.setItem('musicInteracted', 'true');
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        loop
        src="https://cdn.pixabay.com/audio/2024/11/14/audio_ef54ee71ca.mp3"
      />

      {showPrompt && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-12 max-w-md text-center space-y-6 border border-amber-400/30 shadow-2xl animate-fade-in">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-amber-400 to-rose-500 flex items-center justify-center animate-pulse">
              <Music className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-amber-400">Experience the Journey</h3>
            <p className="text-slate-300 text-lg leading-relaxed">
              This story is best experienced with emotional background music. Would you like to begin?
            </p>
            <button
              onClick={togglePlay}
              className="w-full py-4 px-8 bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 rounded-xl text-white font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-amber-500/50"
            >
              Begin the Journey
            </button>
            <button
              onClick={() => {
                setShowPrompt(false);
                sessionStorage.setItem('musicInteracted', 'true');
              }}
              className="text-slate-400 hover:text-slate-300 text-sm underline"
            >
              Continue without music
            </button>
          </div>
        </div>
      )}

      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-3">
        <button
          onClick={togglePlay}
          className="group w-16 h-16 bg-gradient-to-br from-slate-800 to-slate-900 hover:from-amber-500 hover:to-rose-500 rounded-full flex items-center justify-center border-2 border-amber-400/50 hover:border-amber-400 transition-all duration-300 shadow-xl hover:shadow-amber-500/50 backdrop-blur-sm"
          title={isPlaying ? 'Pause music' : 'Play music'}
        >
          {isPlaying ? (
            <Pause className="w-6 h-6 text-amber-400 group-hover:text-white transition-colors" />
          ) : (
            <Play className="w-6 h-6 text-amber-400 group-hover:text-white transition-colors ml-1" />
          )}
        </button>

        {isPlaying && (
          <button
            onClick={toggleMute}
            className="group w-16 h-16 bg-gradient-to-br from-slate-800 to-slate-900 hover:from-amber-500 hover:to-rose-500 rounded-full flex items-center justify-center border-2 border-amber-400/50 hover:border-amber-400 transition-all duration-300 shadow-xl hover:shadow-amber-500/50 backdrop-blur-sm animate-fade-in"
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? (
              <VolumeX className="w-6 h-6 text-amber-400 group-hover:text-white transition-colors" />
            ) : (
              <Volume2 className="w-6 h-6 text-amber-400 group-hover:text-white transition-colors" />
            )}
          </button>
        )}

        {isPlaying && (
          <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-400/20 rounded-full animate-ping" />
        )}
      </div>
    </>
  );
}
