import { Volume2, VolumeX } from "lucide-react";
import { motion } from "motion/react";

interface SoundToggleProps {
  muted: boolean;
  onToggle: () => void;
}

export function SoundToggle({ muted, onToggle }: SoundToggleProps) {
  return (
    <motion.button
      data-ocid="sound.toggle_button"
      onClick={onToggle}
      className="fixed bottom-6 left-6 z-50 w-11 h-11 flex items-center justify-center bg-black/80 backdrop-blur-md border border-white/10 text-foreground/70 transition-cinematic hover:text-foreground hover:border-accent"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={muted ? "Unmute audio" : "Mute audio"}
    >
      <motion.span
        key={muted ? "muted" : "unmuted"}
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.7 }}
        transition={{ duration: 0.2 }}
      >
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </motion.span>
    </motion.button>
  );
}
