import { motion } from "framer-motion";
import { useStore } from "../store";
import { GoldenChip } from "../components/GoldenChip";
import { ActiveGlass } from "../components/ActiveGlass";
import { MoodPill } from "../components/MoodPill";
import { TabBar } from "./Dashboard";
import { THEMES, THEME_ORDER, type ThemeId } from "../themes";
import { SKY_LABELS, SKY_PHASES } from "../logic";
import { WATER_EVERY_OPTIONS } from "../data";
import { usePwaInstall } from "../../pwa";

export function SettingsScreen() {
  const s = useStore();
  const pwa = usePwaInstall();

  // Cielo: Automático (según la hora) → cada fase → Automático
  const nextSky = () => {
    if (s.skyOverride === null) return s.setSkyOverride(SKY_PHASES[0]);
    const i = SKY_PHASES.indexOf(s.skyOverride);
    s.setSkyOverride(i === SKY_PHASES.length - 1 ? null : SKY_PHASES[i + 1]);
  };

  return (
    <div className="absolute inset-0 flex flex-col">
      <div className="relative z-10 flex flex-1 flex-col px-6 pt-6 pb-24 overflow-auto no-scrollbar">
        <div className="text-[11px] uppercase tracking-[0.32em] text-ink-mute">Preferencias</div>
        <h2 className="mt-1 font-display text-[32px] leading-tight">Controles serenos.</h2>

        {!pwa.installed && (
          <Group title="App">
            {pwa.canPrompt ? (
              <Row label="Instalar en el teléfono" value="Instalar" onTap={pwa.install} />
            ) : (
              <div className="px-4 py-3.5 text-[13px] leading-relaxed text-ink-dim">
                {pwa.ios
                  ? "Para tenerla como app: en Safari toca Compartir y luego «Agregar a inicio»."
                  : "Para tenerla como app: abre el menú del navegador y elige «Instalar app» o «Agregar a la pantalla de inicio»."}
              </div>
            )}
          </Group>
        )}

        <Group title="Esta noche">
          <Row
            label="Fichas de la noche"
            value={`${s.chipBudget} fichas`}
            onTap={() => s.goto("choose")}
          />
          <Row
            label="Agua"
            value={`1 cada ${s.prefs.waterEvery} ficha${s.prefs.waterEvery === 1 ? "" : "s"}`}
            onTap={() => {
              const i = WATER_EVERY_OPTIONS.indexOf(s.prefs.waterEvery);
              s.setPref("waterEvery", WATER_EVERY_OPTIONS[(i + 1) % WATER_EVERY_OPTIONS.length]);
            }}
          />
          <Row label="Cómo se juega" value="Ver" onTap={() => s.goto("guide")} />
          {s.night && s.timeline.length > 0 && (
            <Row label="Cerrar la noche" value="Resumen" onTap={() => s.goto("summary")} />
          )}
        </Group>

        <Group title="Apariencia">
          <Row label="Tema" value={s.theme.name} onTap={() => s.goto("themes")} />
          <Row
            label="Cielo"
            value={s.skyOverride ? SKY_LABELS[s.skyOverride] : "Automático"}
            onTap={nextSky}
          />
        </Group>

        <Group title="Sensación">
          <Toggle
            label="Vibraciones suaves"
            v={s.prefs.haptics}
            onChange={(v) => s.setPref("haptics", v)}
          />
          <Toggle
            label="Movimiento reducido"
            v={s.prefs.reduceMotion}
            onChange={(v) => s.setPref("reduceMotion", v)}
          />
          <Toggle
            label="Sin avisos en la noche"
            v={s.prefs.quiet}
            onChange={(v) => s.setPref("quiet", v)}
          />
        </Group>

        <Group title="Datos">
          <div className="px-4 py-3.5 text-[12px] leading-relaxed text-ink-mute">
            Todo se guarda solo en este teléfono. No hay cuentas ni servidor.
          </div>
          <Row
            label="Borrar todos los datos"
            value="Borrar"
            onTap={() => {
              if (
                window.confirm("¿Borrar la noche, la historia y los ajustes? No se puede deshacer.")
              ) {
                s.resetAll();
                s.resetTo("splash");
              }
            }}
          />
        </Group>

        <div className="mt-6 text-center text-[11px] text-ink-mute">
          Golden Chip · v0.3 · Es un juego y un estimado, no una app médica. Si tomaste, no manejes.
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
      <div className="relative z-10 flex flex-1 flex-col px-6 pt-6 pb-24 overflow-auto no-scrollbar">
        <button onClick={() => s.back()} className="text-[13px] text-ink-mute">
          ‹ Atrás
        </button>
        <div className="mt-4 text-[11px] uppercase tracking-[0.32em] text-ink-mute">
          Temas visuales
        </div>
        <h2 className="mt-1 font-display text-[32px] leading-tight">Elige la personalidad.</h2>
        <p className="mt-2 text-[13px] text-ink-dim">
          El cambio es instantáneo. Todo se transforma con animación suave.
        </p>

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
            <button className="btn-primary rounded-full px-4 py-2 text-[13px] font-semibold">
              Principal
            </button>
            <button className="btn-secondary rounded-full px-4 py-2 text-[13px]">Secundario</button>
          </div>
        </div>
      </div>
      <TabBar />
    </div>
  );
}

function ThemeCard({
  id,
  active,
  onSelect,
}: {
  id: ThemeId;
  active: boolean;
  onSelect: () => void;
}) {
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
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 20% 20%, rgba(255,255,255,0.14), transparent 60%)",
        }}
      />
      <div className="relative flex items-center justify-between">
        <div>
          <div
            className="text-[11px] uppercase tracking-[0.28em]"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            Tema
          </div>
          <div className="font-display text-[24px]" style={{ color: "#fff" }}>
            {t.name}
          </div>
          <div className="text-[12px] mt-1" style={{ color: "rgba(255,255,255,0.72)" }}>
            {t.tagline}
          </div>
          <div className="mt-3 flex items-center gap-1.5">
            {t.swatches.map((c) => (
              <div
                key={c}
                className="h-5 w-5 rounded-full border border-white/20"
                style={{ background: c }}
              />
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
    <button
      onClick={onTap}
      className="flex w-full items-center justify-between px-4 py-3.5 text-left"
    >
      <span className="text-[14px]">{label}</span>
      <span className="text-[13px] text-ink-mute capitalize">{value} ›</span>
    </button>
  );
}
function Toggle({
  label,
  v,
  onChange,
}: {
  label: string;
  v: boolean;
  onChange: (n: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between px-4 py-3.5">
      <span className="text-[14px]">{label}</span>
      <button
        onClick={() => onChange(!v)}
        className="relative h-7 w-12 rounded-full transition-colors"
        style={{
          background: v
            ? "linear-gradient(180deg, var(--btn-1), var(--btn-2))"
            : "rgba(255,255,255,0.14)",
        }}
      >
        <motion.div
          layout
          className="absolute top-0.5 h-6 w-6 rounded-full bg-white shadow"
          style={{ left: v ? 22 : 2 }}
        />
      </button>
    </div>
  );
}
