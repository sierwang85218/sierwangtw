import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX, Music, HelpCircle } from "lucide-react";

export default function AudioSynthesizer() {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [synthLabel, setSynthLabel] = useState<string>("Ambient Off");
  const [showTooltip, setShowTooltip] = useState<boolean>(false);
  
  const audioCtxRef = useRef<AudioContext | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const lfoRef = useRef<OscillatorNode | null>(null);

  const initSynth = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // Filter to make sound warm and soft
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(280, ctx.currentTime);
      filter.Q.setValueAtTime(2, ctx.currentTime);
      filterRef.current = filter;

      // Main Gain Node
      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainRef.current = gainNode;

      // Oscillator 1: Root note C2 (65.41 Hz) - Triangle for soft flute-like textures
      const osc1 = ctx.createOscillator();
      osc1.type = "triangle";
      osc1.frequency.setValueAtTime(65.41, ctx.currentTime);
      osc1Ref.current = osc1;

      // Oscillator 2: Fifth note G2 (98.00 Hz) - Sine for deep base support
      const osc2 = ctx.createOscillator();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(98.00, ctx.currentTime);
      osc2Ref.current = osc2;

      // LFO to slowly sweep filter frequency (creates ocean-breeze synth effect)
      const lfo = ctx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(0.08, ctx.currentTime); // very slow: 12 seconds per cycle
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(120, ctx.currentTime); // modulate ±120Hz
      
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfoRef.current = lfo;

      // Connections
      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      // Start oscillators
      osc1.start(0);
      osc2.start(0);
      lfo.start(0);

      setSynthLabel("Synthesizer Active");
    } catch (e) {
      console.error("Web Audio API not supported", e);
      setSynthLabel("Audio Unsupp.");
    }
  };

  const toggleSound = () => {
    if (!audioCtxRef.current) {
      initSynth();
    }

    const ctx = audioCtxRef.current;
    const gainNode = gainRef.current;

    if (!ctx || !gainNode) return;

    if (ctx.state === "suspended") {
      ctx.resume();
    }

    if (isPlaying) {
      // Fade out to prevent popping
      gainNode.gain.setValueAtTime(gainNode.gain.value, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);
      setIsPlaying(false).toString() // Just safe updates
    } else {
      // Fade in to sound comfortable: 0.12 target volume over 2 seconds
      gainNode.gain.setValueAtTime(0.0001, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 2.0);
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    return () => {
      // Clean up synth when unmounting
      try {
        if (osc1Ref.current) osc1Ref.current.stop();
        if (osc2Ref.current) osc2Ref.current.stop();
        if (lfoRef.current) lfoRef.current.stop();
        if (audioCtxRef.current) {
          audioCtxRef.current.close();
        }
      } catch (e) {
        // Safe catch
      }
    };
  }, []);

  return (
    <div id="synth-control" className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      {/* Waveform indicator */}
      {isPlaying && (
        <div className="flex items-end gap-[3px] h-6 px-3 py-1.5 rounded-full bg-brand-700/80 backdrop-blur-md border border-white/10 text-[10px] font-mono text-accent-emerald select-none">
          <div className="w-[2px] h-full bg-accent-emerald visualizer-bar" style={{ animationDelay: "0s" }}></div>
          <div className="w-[2px] h-full bg-accent-emerald visualizer-bar" style={{ animationDelay: "0.2s" }}></div>
          <div className="w-[2px] h-full bg-accent-emerald visualizer-bar" style={{ animationDelay: "0.4s" }}></div>
          <div className="w-[2px] h-full bg-accent-emerald visualizer-bar" style={{ animationDelay: "0.1s" }}></div>
          <span className="ml-1.5 leading-none">ZEN ACCORD</span>
        </div>
      )}

      {/* Main button */}
      <div className="relative">
        <button
          id="btn-toggle-sound"
          onClick={toggleSound}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          className={`group flex items-center justify-center w-12 h-12 rounded-full shadow-lg border outline-none cursor-pointer transition-all duration-500 hover:scale-110 ${
            isPlaying 
              ? "bg-accent-emerald border-accent-emerald text-white shadow-accent-emerald/20" 
              : "bg-brand-500 border-brand-900/10 text-white hover:bg-brand-700"
          }`}
          aria-label="Toggle brand background atmosphere sound"
        >
          {isPlaying ? (
            <Volume2 className="w-5 h-5 animate-pulse" />
          ) : (
            <VolumeX className="w-5 h-5 text-zinc-300 group-hover:text-white" />
          )}
        </button>

        {/* Tooltip */}
        {showTooltip && (
          <div className="absolute right-0 bottom-14 w-60 p-3 rounded-xl bg-brand-700 text-white border border-white/10 shadow-xl text-xs font-sans transition-all z-50 pointer-events-none">
            <div className="font-semibold flex items-center gap-1.5 mb-1 text-accent-emerald">
              <Music className="w-4.5 h-4.5" />
              <span>品牌沉浸式音效 LFO Synth</span>
            </div>
            <p className="text-zinc-300 leading-relaxed">
              點擊啟用網頁調頻音振，以純粹 G調五度音（65Hz / 98Hz）與正弦低頻震盪，調適空間留白，享受完全沉浸式的文創策展體驗。
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
