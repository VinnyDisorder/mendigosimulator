import { useEffect, useRef, useState } from "react";

export interface AnimParticle {
  id: number;
  emoji: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  rotate: number;
  scale: number;
  duration: number;
}

let particleId = 0;

const ACAO_PARTICLES: Record<string, string[]> = {
  coletar: ["🧴", "🥫", "🍶", "♻️", "🗑️"],
  pedir: ["🪙", "💰", "💵", "🤲"],
  procurar_comida: ["🍞", "🍌", "🍎", "🔍"],
  dormir: ["💤", "😴", "🌙"],
  bico: ["🧹", "📦", "💪", "🧱"],
  beber: ["🍺", "🍻", "🥴"],
  usar_item: ["✨", "💊", "💚", "☕"],
  comprar: ["🛍️", "📦", "✅"],
  vender_reciclaveis: ["💰", "🪙", "♻️", "💵"],
  mudar_bairro: ["🚶", "🏃", "🧭"],
  resolver_evento: ["✨", "❗", "🎲"],
};

function gerarParticles(acaoTipo: string, count: number): AnimParticle[] {
  const emojis = ACAO_PARTICLES[acaoTipo] || ["✨"];
  const particles: AnimParticle[] = [];
  for (let i = 0; i < count; i++) {
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    const startX = 30 + Math.random() * 40;
    const startY = 45 + Math.random() * 20;
    const angle = Math.random() * Math.PI * 2;
    const dist = 25 + Math.random() * 35;
    const endX = startX + Math.cos(angle) * dist;
    const endY = startY + Math.sin(angle) * dist - 20;
    particles.push({
      id: particleId++,
      emoji,
      startX,
      startY,
      endX,
      endY,
      rotate: (Math.random() - 0.5) * 720,
      scale: 0.8 + Math.random() * 0.8,
      duration: 800 + Math.random() * 500,
    });
  }
  return particles;
}

interface ActionAnimationProps {
  acaoTipo: string | null;
  onComplete: () => void;
}

export function ActionAnimation({ acaoTipo, onComplete }: ActionAnimationProps) {
  const [particles, setParticles] = useState<AnimParticle[]>([]);
  const [flashKey, setFlashKey] = useState(0);
  const completedRef = useRef(false);

  useEffect(() => {
    if (!acaoTipo) {
      setParticles([]);
      completedRef.current = false;
      return;
    }
    completedRef.current = false;
    const count = acaoTipo === "dormir" ? 4 : acaoTipo === "mudar_bairro" ? 3 : 6 + Math.floor(Math.random() * 4);
    setParticles(gerarParticles(acaoTipo, count));
    setFlashKey((k) => k + 1);

    const timer = setTimeout(() => {
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete();
      }
    }, 1400);
    return () => clearTimeout(timer);
  }, [acaoTipo, onComplete]);

  if (!acaoTipo || particles.length === 0) return null;

  const isTravel = acaoTipo === "mudar_bairro";
  const isSleep = acaoTipo === "dormir";

  return (
    <div className="fixed inset-0 z-30 pointer-events-none overflow-hidden">
      <div key={flashKey} className="absolute inset-0 bg-amber-400/10 animate-flash" />

      {isTravel && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-6xl animate-travel">🚶</div>
        </div>
      )}

      {isSleep && (
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 flex gap-2">
          {particles.map((p) => (
            <div
              key={p.id}
              className="text-4xl animate-sleepZ"
              style={{ animationDelay: `${(p.id % 4) * 200}ms` }}
            >
              {p.emoji}
            </div>
          ))}
        </div>
      )}

      {!isSleep && !isTravel &&
        particles.map((p) => (
          <div
            key={p.id}
            className="absolute text-3xl animate-fly"
            style={{
              left: `${p.startX}%`,
              top: `${p.startY}%`,
              ["--end-x" as string]: `${p.endX}%`,
              ["--end-y" as string]: `${p.endY}%`,
              ["--rotate" as string]: `${p.rotate}deg`,
              ["--scale" as string]: `${p.scale}`,
              animationDuration: `${p.duration}ms`,
            }}
          >
            {p.emoji}
          </div>
        ))}
    </div>
  );
}
