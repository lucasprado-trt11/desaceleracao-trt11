import { Icon } from '@/components/ui/Icon';
import { withBase } from '@/lib/base';

/**
 * Player de narração (arquivo MP3 real, gerado por scripts/synthesize-audio.ps1).
 * Nunca inicia sozinho: só toca quando a pessoa aperta o play do próprio player.
 */
export function AudioPlayer({ src, label }: { src: string; label: string }) {
  return (
    <div className="audio-box" role="group" aria-label={label}>
      <p className="dz-label">
        <Icon name="headphones" size={18} /> {label}
      </p>
      <audio controls preload="none" src={src}>
        Seu navegador não reproduz áudio. Use a transcrição abaixo.
      </audio>
      <p className="dz-hint">Use o controle de volume do player. A transcrição completa está logo abaixo.</p>
    </div>
  );
}

/** Nome do arquivo de áudio de uma prática, quando ela oferece áudio. */
export const practiceAudioSrc = (slug: string, seconds: number) => withBase(`/audio/${slug}-${seconds}.mp3`);
export const contentAudioSrc = (slug: string) => withBase(`/audio/conteudo-${slug}.mp3`);
