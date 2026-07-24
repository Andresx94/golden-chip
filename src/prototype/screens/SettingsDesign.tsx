import { motion } from "framer-motion";
import { useState } from "react";
import { useStore } from "../store";
import { LivingSky } from "../components/LivingSky";
import { GoldenChip } from "../components/GoldenChip";
import { ActiveGlass } from "../components/ActiveGlass";
import { MoodPill } from "../components/MoodPill";
import { TabBar } from "./Dashboard";
import { THEMES, THEME_ORDER, type ThemeId } from "../themes";
import type { SkyPhase } from "../types";

export function SettingsScreen() {
  const s = useStore();
  const [reduce, setReduce] = useState(false);
  const [haptics, setHaptics] = useState(true);
  const [quiet, setQuiet] = useState(false);
  return (
    <div className="absolute inset-0 flex flex-col">
      <LivingSky phase={s.skyPhase} />
      <div className="relative z-10 flex flex-1 flex-col px-6 pt-6 pb-24 overflow-auto no-scrollbar">
        <button onClick={() => s.back()} className="text-[13px] text-ink-mute">‹ Atrás</button>
        <div className="mt-4 text-[11px] uppercase tracking-[0.32em] text-ink-mute">Preferencias</div>
        <h2 className="mt-1 font-display text-[32px] leading-tight">Controles serenos.</h2>

        <Group title="Apariencia">
          <Row label="Temas visuales" value={s.theme.name} onTap={() => s.goto("appearance")} />
        </Group>

        <Group title="Esta noche">
          <Row label="Presupuesto de fichas" value={`${s.chipBudget} fichas`} onTap={() => s.goto("choose")} />
          <Row label="Cambiar el cielo" value={s.skyPhase} onTap={() => {
            const order: SkyPhase[] = ["goldenHour","sunset","blueHour","night","lateNight","moonlight"];
            const i = order.indexOf(s.skyPhase);
            s.setSkyPhase(order[(i+1) % order.length]);
          }} />
        </Group>

        <Group title="Sensación">
          <Toggle label="Vibraciones suaves" v={haptics} onChange={setHaptics} />
          <Toggle label="Movimiento reducido" v={reduce} onChange={setReduce} />
          <Toggle label="Modo silencioso" v={quiet} onChange={setQuiet} />
        </Group>

        <Group title="El arco de la noche">
          <Row label="Sistema de diseño" value="Fundamentos" onTap={() => s.goto("designSystem")} />
          <Row label="Resumen matinal" value="Vista previa" onTap={() => s.goto("summary")} />
          <Row label="Línea del tiempo" value="Abrir" onTap={() => s.goto("timeline")} />
        </Group>

        <div className="mt-6 text-center text-[11px] text-ink-mute">Golden Chip · v0.1 · No es una app médica.</div>
      </div>
      <TabBar />
    </div>
  );
}

export function AppearanceScreen() {
  const s = useStore();
  return (
    <div className="absolute inset-0 flex flex-col">
      <LivingSky phase={s.skyPhase} />
      <div className="relative z-10 flex flex-1 flex-col px-6 pt-6 pb-24 overflow-auto no-scrollbar">
        <button onClick={() => s.back()} className="text-[13px] text-ink-mute">‹ Atrás</button>
        <div className="mt-4 text-[11px] uppercase tracking-[0.32em] text-ink-mute">Apariencia</div>
        <h2 className="mt-1 font-display text-[32px] leading-tight">La piel de la noche.</h2>
        <p className="mt-2 text-[13px] text-ink-dim">Explora cuatro identidades visuales. Toda la app cambia — cielo, fichas, vidrio, luces y sombras.</p>

        <Group title="Personalización">
          <Row label="Temas visuales" value={s.theme.name} onTap={() => s.goto("themes")} />
        </Group>

        <div className="mt-6 glass-panel rounded-[24px] p-5">
          <div className="text-[11px] uppercase tracking-[0.24em] text-ink-mute">Tema activo</div>
          <div className="mt-2 font-display text-[24px]">{s.theme.name}</div>
          <div className="text-[13px] text-ink-dim mt-1">{s.theme.tagline}</div>
          <div className="mt-4 flex items-center gap-2">
            {s.theme.swatches.map((c) => (
              <div key={c} className="h-7 w-7 rounded-full border border-white/10" style={{ background: c }} />
            ))}
          </div>
        </div>
      </div>
      <TabBar />
    </div>
  );
}

export function ThemesScreen() {
  const s = useStore();
  return (
    <div className="absolute inset-0 flex flex-col">
      <LivingSky phase={s.skyPhase} />
      <div className="relative z-10 flex flex-1 flex-col px-6 pt-6 pb-24 overflow-auto no-scrollbar">
        <button onClick={() => s.back()} className="text-[13px] text-ink-mute">‹ Atrás</button>
        <div className="mt-4 text-[11px] uppercase tracking-[0.32em] text-ink-mute">Temas visuales</div>
        <h2 className="mt-1 font-display text-[32px] leading-tight">Elige la personalidad.</h2>
        <p className="mt-2 text-[13px] text-ink-dim">El cambio es instantáneo. Todo se transforma con animación suave.</p>

        <div className="mt-6 grid grid-cols-1 gap-3">
          {THEME_ORDER.map((id) => (
            <ThemeCard key={id} id={id} active={s.themeId === id} onSelect={() => s.setTheme(id)} />
          ))}
        </div>

        <div className="mt-6 glass-panel rounded-[24px] p-5">
          <div className="text-[11px] uppercase tracking-[0.24em] text-ink-mute">Vista previa</div>
          <div className="mt-3 flex items-center gap-4">
            <GoldenChip size={56} idle={false} label="GC" />
            <ActiveGlass level={0.55} width={72} height={100} />
            <MoodPill emoji="🎶" tag="En sintonía" />
          </div>
          <div className="mt-4 flex gap-2">
            <button className="btn-primary rounded-full px-4 py-2 text-[13px] font-semibold">Principal</button>
            <button className="btn-secondary rounded-full px-4 py-2 text-[13px]">Secundario</button>
          </div>
        </div>
      </div>
      <TabBar />
    </div>
  );
}

function ThemeCard({ id, active, onSelect }: { id: ThemeId; active: boolean; onSelect: () => void }) {
  const t = THEMES[id];
  const preview = t.skyStops.sunset;
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      className="relative overflow-hidden rounded-[24px] p-5 text-left"
      style={{
        background: `linear-gradient(160deg, ${preview[0]}, ${preview[1]} 55%, ${preview[3]})`,
        border: `1px solid ${active ? "var(--accent-border)" : "rgba(255,255,255,0.08)"}`,
        boxShadow: active
          ? "0 10px 32px -12px color-mix(in srgb, var(--accent) 55%, transparent)"
          : "0 8px 24px -14px rgba(0,0,0,0.6)",
      }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 20% 20%, rgba(255,255,255,0.14), transparent 60%)" }} />
      <div className="relative flex items-center justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-[0.28em]" style={{ color: "rgba(255,255,255,0.7)" }}>Tema</div>
          <div className="font-display text-[24px]" style={{ color: "#fff" }}>{t.name}</div>
          <div className="text-[12px] mt-1" style={{ color: "rgba(255,255,255,0.72)" }}>{t.tagline}</div>
          <div className="mt-3 flex items-center gap-1.5">
            {t.swatches.map((c) => (
              <div key={c} className="h-5 w-5 rounded-full border border-white/20" style={{ background: c }} />
            ))}
          </div>
        </div>
        {active && (
          <motion.div
            layoutId="theme-active"
            className="rounded-full px-3 py-1 text-[11px] font-semibold"
            style={{ background: "rgba(255,255,255,0.9)", color: "#0B0B10" }}
          >
            Activo
          </motion.div>
        )}
      </div>
    </motion.button>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <div className="mb-2 text-[11px] uppercase tracking-[0.24em] text-ink-mute">{title}</div>
      <div className="glass-panel divide-y divide-white/5 rounded-2xl">{children}</div>
    </div>
  );
}
function Row({ label, value, onTap }: { label: string; value: string; onTap?: () => void }) {
  return (
    <button onClick={onTap} className="flex w-full items-center justify-between px-4 py-3.5 text-left">
      <span className="text-[14px]">{label}</span>
      <span className="text-[13px] text-ink-mute capitalize">{value} ›</span>
    </button>
  );
}
function Toggle({ label, v, onChange }: { label: string; v: boolean; onChange: (n: boolean) => void }) {
  return (
    <div className="flex items-center justify-between px-4 py-3.5">
      <span className="text-[14px]">{label}</span>
      <button onClick={() => onChange(!v)} className="relative h-7 w-12 rounded-full transition-colors" style={{ background: v ? "linear-gradient(180deg, var(--btn-1), var(--btn-2))" : "rgba(255,255,255,0.14)" }}>
        <motion.div layout className="absolute top-0.5 h-6 w-6 rounded-full bg-white shadow" style={{ left: v ? 22 : 2 }} />
      </button>
    </div>
  );
}

export function DesignSystemScreen() {
  const s = useStore();
  return (
    <div className="absolute inset-0 flex flex-col">
      <LivingSky phase="night" />
      <div className="relative z-10 flex flex-1 flex-col px-6 pt-6 pb-24 overflow-auto no-scrollbar">
        <div className="text-[11px] uppercase tracking-[0.32em] text-ink-mute">Sistema de diseño</div>
        <h2 className="font-display text-[32px] leading-tight">Fundamentos de Golden Chip.</h2>

        <Section title="Paleta activa">
          <div className="grid grid-cols-4 gap-2">
            {s.theme.swatches.map((c, i) => (
              <div key={c + i} className="rounded-xl p-2" style={{ background: "rgba(255,255,255,0.04)" }}>
                <div className="h-12 w-full rounded-lg" style={{ background: c }} />
                <div className="mt-1.5 text-[10px] text-ink-mute">{c}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Tipografía">
          <div className="rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.04)" }}>
            <div className="font-display text-[36px] leading-none">Ritmo.</div>
            <div className="mt-1 text-[11px] text-ink-mute">Instrument Serif · Display</div>
            <div className="mt-4 text-[15px]">La noche todavía es joven.</div>
            <div className="mt-1 text-[11px] text-ink-mute">Inter · Cuerpo</div>
          </div>
        </Section>

        <Section title="Firma">
          <div className="grid grid-cols-2 gap-3">
            <div className="glass-panel flex items-center justify-center rounded-2xl py-6"><GoldenChip size={64} label="GC" idle={false} /></div>
            <div className="glass-panel flex items-center justify-center rounded-2xl py-6"><ActiveGlass level={0.55} width={80} height={110} /></div>
          </div>
        </Section>

        <Section title="Componentes">
          <div className="flex flex-wrap gap-2">
            <button className="btn-primary rounded-full px-4 py-2 text-[13px] font-semibold">Lanzar ficha</button>
            <button className="btn-secondary rounded-full px-4 py-2 text-[13px]">Más tarde</button>
            <button className="rounded-full px-4 py-2 text-[13px] text-ink-mute">Omitir</button>
            <MoodPill emoji="😎" tag="En sintonía" />
            <span className="rounded-full px-3 py-1 text-[12px]" style={{ background: "rgba(77,166,255,0.16)", color: "var(--electric)" }}>Agua</span>
            <span className="rounded-full px-3 py-1 text-[12px]" style={{ background: "rgba(245,166,35,0.18)", color: "var(--amber)" }}>Aviso ámbar</span>
          </div>
        </Section>

        <Section title="Tokens de movimiento">
          <div className="rounded-2xl p-4 text-[12px] leading-relaxed text-ink-dim" style={{ background: "rgba(255,255,255,0.04)" }}>
            spring(220, 22) · ease-out-quart<br/>280ms · 420ms · 580ms · fundido de fase 6h
          </div>
        </Section>

        <button onClick={() => s.goto("dashboard")} className="mt-6 rounded-full py-3 text-center text-[13px] text-ink-mute" style={{ background: "rgba(255,255,255,0.04)" }}>
          Volver a la noche
        </button>
      </div>
      <TabBar />
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <div className="mb-2 text-[11px] uppercase tracking-[0.24em] text-ink-mute">{title}</div>
      {children}
    </div>
  );
}
