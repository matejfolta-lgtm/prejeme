import { useState, useRef } from "react";

/* ============================================================
   PŘEJEME! — prototyp placené stránky s osobním přáním (100 Kč)
   Vizuální směr: „papírnictví pop" — vystřižené papírové kartičky,
   tvrdé stíny, cenovka jako visačka, konfety jako systém barev.
   ============================================================ */

const C = {
  paper: "#FFF4E4",
  ink: "#231A33",
  candle: "#FF4F4F",
  sun: "#FFC53D",
  mint: "#2EC4B6",
  sky: "#4D7CFE",
  grape: "#8C52FF",
  white: "#FFFDF8",
};

const SHADOW = `6px 6px 0 ${C.ink}`;
const SHADOW_SM = `4px 4px 0 ${C.ink}`;

const OCCASIONS = [
  { id: "narozeniny", emoji: "🎂", label: "Narozeniny", sub: "klasika, co nikdy nezklame" },
  { id: "svatek", emoji: "🌼", label: "Svátek", sub: "jmeniny si zaslouží víc než SMS" },
  { id: "vanoce", emoji: "🎄", label: "Vánoce", sub: "místo papírového PF" },
  { id: "jentak", emoji: "🎉", label: "Jen tak", sub: "povýšení, odchod, díky" },
];

const THEMES = [
  { id: "trony", emoji: "🐉", name: "Trůny & draci", vibe: "ledová epika a oheň", from: "#2B2D42", to: "#8D0801", light: true },
  { id: "zlobr", emoji: "🐸", name: "Bažinatý zlobr", vibe: "močál a vrstvy humoru", from: "#3E7C17", to: "#1B4332", light: true },
  { id: "brucoun", emoji: "🎄", name: "Vánoční bručoun", vibe: "srdce o dvě čísla větší", from: "#5FAD41", to: "#0B6E4F", light: true },
  { id: "vesmir", emoji: "🚀", name: "Vesmírná sága", vibe: "mezihvězdná mise", from: "#0D1B2A", to: "#5E60CE", light: true },
  { id: "sitcom", emoji: "☕", name: "Sitcom kavárna", vibe: "gauč, kafe a smích z publika", from: "#F77F00", to: "#FCBF49", light: false },
  { id: "kouzla", emoji: "🦉", name: "Škola kouzel", vibe: "sovy, hábity, půlnoc", from: "#161C3B", to: "#3F2A56", light: true },
  { id: "hrdina", emoji: "💥", name: "Superhrdina", vibe: "POW! BAM! gratulace", from: "#D90429", to: "#FFD60A", light: true },
  { id: "retro", emoji: "👾", name: "Osmibit retro", vibe: "arkáda, rok 1989", from: "#2A0E4F", to: "#FF2E88", light: true },
  { id: "sampus", emoji: "🥂", name: "Šampaňské & zlato", vibe: "decentně slavnostní", from: "#1A1423", to: "#C9A227", light: true },
];

const LANGS = [
  { id: "cs", flag: "🇨🇿", label: "čeština", gen: "češtině" },
  { id: "sk", flag: "🇸🇰", label: "slovenčina", gen: "slovenštině" },
  { id: "en", flag: "🇬🇧", label: "English", gen: "angličtině" },
  { id: "de", flag: "🇩🇪", label: "Deutsch", gen: "němčině" },
  { id: "pl", flag: "🇵🇱", label: "polski", gen: "polštině" },
  { id: "uk", flag: "🇺🇦", label: "українська", gen: "ukrajinštině" },
  { id: "es", flag: "🇪🇸", label: "español", gen: "španělštině" },
  { id: "fr", flag: "🇫🇷", label: "français", gen: "francouzštině" },
];

const SONGS = [
  { id: "hsz", title: "Hodně štěstí, zdraví", desc: "sborová klasika", tag: "narozeniny", color: C.candle },
  { id: "hbjazz", title: "Happy Birthday — jazz piano", desc: "lehký lounge", tag: "narozeniny", color: C.sky },
  { id: "zivijo", title: "Živijó!", desc: "harmonika a sbor", tag: "svátek i narozeniny", color: C.sun },
  { id: "rock", title: "Rocková gratulace", desc: "kytary nahlas", tag: "univerzální", color: C.grape },
  { id: "tichanoc", title: "Tichá noc", desc: "koleda, akusticky", tag: "vánoce", color: C.mint },
  { id: "rolnicky", title: "Rolničky", desc: "koleda, svižně", tag: "vánoce", color: C.mint },
  { id: "aisong", title: "Píseň na míru od AI", desc: "jméno oslavence přímo v textu", tag: "★ hit", color: C.ink },
];

const HOBBY_HINTS = ["rybaření", "fotbal", "káva", "zahrada", "hry", "pečení", "kolo", "seriály"];

const STEPS = ["Příležitost", "Téma", "Jazyk a hudba", "Oslavenec", "Text přání", "Náhled a platba"];

/* ---------- malé stavební prvky ---------- */

function Sticker({ children, rotate = 0, bg = C.white, style = {}, className = "" }) {
  return (
    <div
      className={className}
      style={{
        background: bg,
        border: `3px solid ${C.ink}`,
        borderRadius: 16,
        boxShadow: SHADOW,
        transform: `rotate(${rotate}deg)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Btn({ children, onClick, disabled, primary, style = {} }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="press"
      style={{
        fontFamily: "'Bricolage Grotesque', system-ui",
        fontWeight: 800,
        fontSize: 16,
        padding: "12px 22px",
        borderRadius: 14,
        border: `3px solid ${C.ink}`,
        background: disabled ? "#E8DECF" : primary ? C.candle : C.white,
        color: disabled ? "#9B8F7E" : primary ? C.white : C.ink,
        boxShadow: disabled ? "none" : SHADOW_SM,
        cursor: disabled ? "not-allowed" : "pointer",
        ...style,
      }}
    >
      {children}
    </button>
  );
}

function Eyebrow({ children, color = C.candle }) {
  return (
    <div
      style={{
        fontFamily: "'Bricolage Grotesque', system-ui",
        fontWeight: 800,
        fontSize: 13,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        color,
      }}
    >
      {children}
    </div>
  );
}

const inputStyle = {
  fontFamily: "'Bricolage Grotesque', system-ui",
  fontSize: 16,
  width: "100%",
  padding: "12px 14px",
  borderRadius: 12,
  border: `3px solid ${C.ink}`,
  background: C.white,
  color: C.ink,
  outline: "none",
};

/* ---------- falešný QR kód (jen vizuál) ---------- */
function FakeQR() {
  const pattern = [
    "111000111",
    "101011101",
    "111010111",
    "000110010",
    "110101011",
    "010011100",
    "111010110",
    "101001010",
    "111011011",
  ];
  return (
    <div
      aria-label="QR kód (ukázka)"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(9, 7px)",
        gap: 2,
        padding: 8,
        background: C.white,
        border: `3px solid ${C.ink}`,
        borderRadius: 10,
      }}
    >
      {pattern.flatMap((row, y) =>
        row.split("").map((c, x) => (
          <div key={`${x}-${y}`} style={{ width: 7, height: 7, background: c === "1" ? C.ink : "transparent", borderRadius: 1 }} />
        ))
      )}
    </div>
  );
}

/* ---------- živý náhled přání ---------- */
function PreviewCard({ state }) {
  const theme = THEMES.find((t) => t.id === state.theme);
  const song = SONGS.find((s) => s.id === state.song);
  const lang = LANGS.find((l) => l.id === state.lang);
  const occ = OCCASIONS.find((o) => o.id === state.occasion);
  const textColor = theme && !theme.light ? C.ink : C.white;

  const heading =
    state.occasion === "vanoce"
      ? "Veselé Vánoce"
      : state.occasion === "svatek"
      ? "Všechno nejlepší k svátku"
      : state.occasion === "jentak"
      ? "Gratulujeme"
      : "Všechno nejlepší";

  return (
    <Sticker rotate={-1.5} style={{ overflow: "hidden", padding: 0 }}>
      {/* hlavička s tématem */}
      <div
        style={{
          background: theme ? `linear-gradient(135deg, ${theme.from}, ${theme.to})` : `repeating-linear-gradient(45deg, #EDE3D2 0 12px, #F7EFE0 12px 24px)`,
          color: theme ? textColor : "#9B8F7E",
          padding: "18px 18px 14px",
          borderBottom: `3px solid ${C.ink}`,
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: 10, right: 12, fontSize: 26 }}>{theme ? theme.emoji : "❔"}</div>
        <div style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontWeight: 800, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.85 }}>
          {occ ? `${occ.emoji} ${occ.label}` : "vyber příležitost"} · {theme ? theme.name : "vyber téma"}
        </div>
        <div style={{ fontFamily: "'Shrikhand', cursive", fontSize: 26, lineHeight: 1.15, marginTop: 6 }}>
          {heading},<br />
          {state.name ? `${state.name}!` : <span style={{ opacity: 0.55 }}>…jméno?</span>}
        </div>
      </div>

      {/* fotky */}
      <div style={{ display: "flex", gap: 10, padding: "14px 18px 0" }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              border: `3px solid ${C.ink}`,
              background: state.photos[i] ? `center/cover url(${state.photos[i]})` : "#F1E6D2",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              color: "#B7A88F",
              transform: `rotate(${(i - 1) * 4}deg)`,
            }}
          >
            {!state.photos[i] && "📷"}
          </div>
        ))}
      </div>

      {/* text */}
      <div style={{ padding: "12px 18px", fontFamily: "'Bricolage Grotesque', system-ui", fontSize: 14, lineHeight: 1.5, color: C.ink }}>
        {state.aiText ? (
          state.aiText.length > 220 ? state.aiText.slice(0, 220) + "…" : state.aiText
        ) : (
          <span style={{ color: "#A4977F" }}>Tady se objeví text přání — napiš ho sám, nebo to nech na AI v kroku 5.</span>
        )}
      </div>

      {/* hudba + jazyk */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 18px 16px", flexWrap: "wrap" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            border: `3px solid ${C.ink}`,
            borderRadius: 999,
            padding: "6px 12px",
            background: song ? song.color : "#F1E6D2",
            color: song && song.color !== C.sun && song.color !== C.mint ? C.white : C.ink,
            fontFamily: "'Bricolage Grotesque', system-ui",
            fontWeight: 700,
            fontSize: 12.5,
          }}
        >
          <span aria-hidden="true">▶</span> {song ? song.title : "vyber písničku"}
        </div>
        <div style={{ fontSize: 18 }}>{lang ? lang.flag : "🏳️"}</div>
      </div>

      <div style={{ borderTop: `3px dashed ${C.ink}`, padding: "10px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#FFF9EE" }}>
        <span style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontSize: 12.5, color: "#7C7060" }}>prejeme.cz/p/k4t9x</span>
        <span style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontWeight: 800, fontSize: 12.5, color: C.candle }}>100 Kč</span>
      </div>
    </Sticker>
  );
}

/* ---------- hlavní aplikace ---------- */
export default function App() {
  const [step, setStep] = useState(0);
  const [started, setStarted] = useState(false);
  const [paid, setPaid] = useState(false);
  const [copied, setCopied] = useState(false);

  const [state, setState] = useState({
    occasion: null,
    theme: null,
    lang: "cs",
    song: null,
    name: "",
    job: "",
    place: "",
    hobbies: [],
    hobbyDraft: "",
    promptExtra: "",
    aiText: "",
    photos: [null, null, null],
  });
  const [aiBusy, setAiBusy] = useState(false);
  const [aiNote, setAiNote] = useState("");

  const builderRef = useRef(null);
  const set = (patch) => setState((s) => ({ ...s, ...patch }));

  const startBuilder = () => {
    setStarted(true);
    setTimeout(() => builderRef.current && builderRef.current.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  const addHobby = (h) => {
    const v = (h ?? state.hobbyDraft).trim();
    if (!v || state.hobbies.includes(v) || state.hobbies.length >= 6) return;
    set({ hobbies: [...state.hobbies, v], hobbyDraft: "" });
  };

  const onPhoto = (i, file) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    const photos = [...state.photos];
    photos[i] = url;
    set({ photos });
  };

  const fallbackText = () => {
    const n = state.name || "kamaráde";
    const hob = state.hobbies[0] ? ` Ať ti jde ${state.hobbies[0]} líp než kdy dřív a` : " Ať se ti daří a";
    return `Všechno nejlepší, ${n}!${hob} ať máš rok plný dobrých zpráv, dobrého jídla a lidí, se kterými je legrace. Slavíme s tebou — i na dálku!`;
  };

  const generateAI = async () => {
    setAiBusy(true);
    setAiNote("");
    const occ = OCCASIONS.find((o) => o.id === state.occasion);
    const theme = THEMES.find((t) => t.id === state.theme);
    const lang = LANGS.find((l) => l.id === state.lang) || LANGS[0];
    const prompt = `Napiš krátké osobní přání (60–90 slov) v ${lang.gen}. Příležitost: ${occ ? occ.label : "narozeniny"}. Adresát: ${state.name || "oslavenec"}. Záliby: ${state.hobbies.join(", ") || "neuvedeno"}. Práce: ${state.job || "neuvedeno"}. Místo či budova: ${state.place || "neuvedeno"}. Styl a nálada: ${theme ? theme.name + " — " + theme.vibe : "veselé"}. ${state.promptExtra ? "Další pokyny od autora: " + state.promptExtra + "." : ""} Má být vtipné, ale srdečné. Vrať POUZE samotný text přání, bez nadpisu, bez uvozovek, bez vysvětlování.`;
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = (data.content || [])
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("\n")
        .trim();
      if (!text) throw new Error("empty");
      set({ aiText: text });
    } catch (e) {
      set({ aiText: fallbackText() });
      setAiNote("AI teď neodpověděla, vložil se náhradní text — klidně ho uprav.");
    } finally {
      setAiBusy(false);
    }
  };

  const canNext =
    (step === 0 && !!state.occasion) ||
    (step === 1 && !!state.theme) ||
    (step === 2 && !!state.song) ||
    step === 3 ||
    (step === 4 && state.aiText.trim().length > 0) ||
    step === 5;

  const copyLink = () => {
    try {
      navigator.clipboard && navigator.clipboard.writeText("https://prejeme.cz/p/k4t9x");
    } catch (e) {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  /* ---------- kroky ---------- */
  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {OCCASIONS.map((o) => {
              const active = state.occasion === o.id;
              return (
                <button
                  key={o.id}
                  onClick={() => set({ occasion: o.id })}
                  className="press text-left"
                  style={{
                    border: `3px solid ${C.ink}`,
                    borderRadius: 16,
                    background: active ? C.sun : C.white,
                    boxShadow: active ? SHADOW : SHADOW_SM,
                    padding: 16,
                    cursor: "pointer",
                  }}
                >
                  <div style={{ fontSize: 30 }}>{o.emoji}</div>
                  <div style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontWeight: 800, fontSize: 18, marginTop: 6 }}>{o.label}</div>
                  <div style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontSize: 13.5, color: "#6E6354", marginTop: 2 }}>{o.sub}</div>
                </button>
              );
            })}
          </div>
        );

      case 1:
        return (
          <div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {THEMES.map((t, i) => {
                const active = state.theme === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => set({ theme: t.id })}
                    className="press text-left"
                    style={{
                      border: `3px solid ${C.ink}`,
                      borderRadius: 16,
                      overflow: "hidden",
                      background: C.white,
                      boxShadow: active ? SHADOW : SHADOW_SM,
                      outline: active ? `3px solid ${C.candle}` : "none",
                      outlineOffset: 3,
                      cursor: "pointer",
                      transform: `rotate(${((i % 3) - 1) * 0.8}deg)`,
                    }}
                  >
                    <div
                      style={{
                        height: 64,
                        background: `linear-gradient(135deg, ${t.from}, ${t.to})`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 30,
                        borderBottom: `3px solid ${C.ink}`,
                      }}
                    >
                      {t.emoji}
                    </div>
                    <div style={{ padding: "8px 10px" }}>
                      <div style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontWeight: 800, fontSize: 14.5, lineHeight: 1.2 }}>{t.name}</div>
                      <div style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontSize: 12, color: "#6E6354", marginTop: 2 }}>{t.vibe}</div>
                    </div>
                  </button>
                );
              })}
            </div>
            <p style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontSize: 12.5, color: "#8A7D69", marginTop: 14 }}>
              Témata jsou autorské styly inspirované žánry — žádné licencované postavy ani záběry.
            </p>
          </div>
        );

      case 2:
        return (
          <div className="flex flex-col gap-6">
            <div>
              <Eyebrow color={C.sky}>Jazyk přání</Eyebrow>
              <div className="flex flex-wrap gap-2" style={{ marginTop: 10 }}>
                {LANGS.map((l) => {
                  const active = state.lang === l.id;
                  return (
                    <button
                      key={l.id}
                      onClick={() => set({ lang: l.id })}
                      className="press"
                      style={{
                        fontFamily: "'Bricolage Grotesque', system-ui",
                        fontWeight: 700,
                        fontSize: 14,
                        padding: "8px 14px",
                        borderRadius: 999,
                        border: `3px solid ${C.ink}`,
                        background: active ? C.sky : C.white,
                        color: active ? C.white : C.ink,
                        boxShadow: active ? SHADOW_SM : "none",
                        cursor: "pointer",
                      }}
                    >
                      {l.flag} {l.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <div>
              <Eyebrow color={C.grape}>Písnička</Eyebrow>
              <div className="flex flex-col gap-3" style={{ marginTop: 10 }}>
                {SONGS.map((s) => {
                  const active = state.song === s.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => set({ song: s.id })}
                      className="press text-left"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        border: `3px solid ${C.ink}`,
                        borderRadius: 14,
                        background: active ? "#FFF1D6" : C.white,
                        boxShadow: active ? SHADOW_SM : "none",
                        padding: "10px 14px",
                        cursor: "pointer",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: "50%",
                          border: `3px solid ${C.ink}`,
                          background: s.color,
                          color: s.color === C.sun || s.color === C.mint ? C.ink : C.white,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 13,
                          flexShrink: 0,
                        }}
                      >
                        ▶
                      </span>
                      <span style={{ flex: 1 }}>
                        <span style={{ display: "block", fontFamily: "'Bricolage Grotesque', system-ui", fontWeight: 800, fontSize: 15 }}>{s.title}</span>
                        <span style={{ display: "block", fontFamily: "'Bricolage Grotesque', system-ui", fontSize: 12.5, color: "#6E6354" }}>{s.desc}</span>
                      </span>
                      <span
                        style={{
                          fontFamily: "'Bricolage Grotesque', system-ui",
                          fontWeight: 800,
                          fontSize: 11,
                          textTransform: "uppercase",
                          letterSpacing: "0.08em",
                          border: `2px solid ${C.ink}`,
                          borderRadius: 999,
                          padding: "3px 9px",
                          background: C.paper,
                        }}
                      >
                        {s.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontSize: 12.5, color: "#8A7D69", marginTop: 12 }}>
                V prototypu se hudba nepřehrává — ostrá verze použije vlastní a AI nahrávky.
              </p>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="flex flex-col gap-5">
            <div>
              <Eyebrow color={C.mint}>3 fotky oslavence</Eyebrow>
              <div className="flex gap-4" style={{ marginTop: 10 }}>
                {[0, 1, 2].map((i) => (
                  <label
                    key={i}
                    className="press"
                    style={{
                      width: 86,
                      height: 86,
                      borderRadius: 16,
                      border: `3px ${state.photos[i] ? "solid" : "dashed"} ${C.ink}`,
                      background: state.photos[i] ? `center/cover url(${state.photos[i]})` : C.white,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      fontSize: 24,
                      color: "#B7A88F",
                      boxShadow: state.photos[i] ? SHADOW_SM : "none",
                      transform: `rotate(${(i - 1) * 2}deg)`,
                    }}
                  >
                    {!state.photos[i] && "+"}
                    <input type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => onPhoto(i, e.target.files && e.target.files[0])} />
                  </label>
                ))}
              </div>
            </div>

            <label style={{ display: "block" }}>
              <Eyebrow>Jméno oslavence</Eyebrow>
              <input style={{ ...inputStyle, marginTop: 8 }} value={state.name} onChange={(e) => set({ name: e.target.value })} placeholder="např. Petr" />
            </label>

            <div>
              <Eyebrow color={C.grape}>Záliby (až 6)</Eyebrow>
              <div className="flex flex-wrap gap-2" style={{ marginTop: 8 }}>
                {state.hobbies.map((h) => (
                  <span
                    key={h}
                    style={{
                      fontFamily: "'Bricolage Grotesque', system-ui",
                      fontWeight: 700,
                      fontSize: 13.5,
                      border: `3px solid ${C.ink}`,
                      borderRadius: 999,
                      background: C.mint,
                      padding: "5px 12px",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    {h}
                    <button onClick={() => set({ hobbies: state.hobbies.filter((x) => x !== h) })} aria-label={`Odebrat ${h}`} style={{ border: "none", background: "transparent", cursor: "pointer", fontWeight: 800 }}>
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2" style={{ marginTop: 8 }}>
                <input
                  style={{ ...inputStyle, flex: 1 }}
                  value={state.hobbyDraft}
                  onChange={(e) => set({ hobbyDraft: e.target.value })}
                  onKeyDown={(e) => e.key === "Enter" && addHobby()}
                  placeholder="napiš zálibu a stiskni Enter"
                />
                <Btn onClick={() => addHobby()}>Přidat</Btn>
              </div>
              <div className="flex flex-wrap gap-2" style={{ marginTop: 8 }}>
                {HOBBY_HINTS.filter((h) => !state.hobbies.includes(h)).map((h) => (
                  <button
                    key={h}
                    onClick={() => addHobby(h)}
                    style={{
                      fontFamily: "'Bricolage Grotesque', system-ui",
                      fontSize: 12.5,
                      border: `2px dashed ${C.ink}`,
                      borderRadius: 999,
                      background: "transparent",
                      padding: "4px 10px",
                      cursor: "pointer",
                      color: "#6E6354",
                    }}
                  >
                    + {h}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label style={{ display: "block" }}>
                <Eyebrow color={C.sky}>Práce / pozice</Eyebrow>
                <input style={{ ...inputStyle, marginTop: 8 }} value={state.job} onChange={(e) => set({ job: e.target.value })} placeholder="např. účetní, zedník…" />
              </label>
              <label style={{ display: "block" }}>
                <Eyebrow color={C.sun}>Místo / budova</Eyebrow>
                <input style={{ ...inputStyle, marginTop: 8 }} value={state.place} onChange={(e) => set({ place: e.target.value })} placeholder="např. kancelář ve Zlíně" />
              </label>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="flex flex-col gap-4">
            <label style={{ display: "block" }}>
              <Eyebrow color={C.grape}>Pokyny pro AI (volitelné)</Eyebrow>
              <textarea
                style={{ ...inputStyle, marginTop: 8, minHeight: 70, resize: "vertical" }}
                value={state.promptExtra}
                onChange={(e) => set({ promptExtra: e.target.value })}
                placeholder="např. zmiň, že konečně dostavěl pergolu, a ať to rýmuje"
              />
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <Btn primary onClick={generateAI} disabled={aiBusy}>
                {aiBusy ? "AI píše…" : "✨ Napsat přání s AI"}
              </Btn>
              <span style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontSize: 13, color: "#6E6354" }}>
                Použije jméno, záliby, práci i téma. Výsledek můžeš libovolně upravit.
              </span>
            </div>
            {aiNote && (
              <div style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontSize: 13, color: C.candle, fontWeight: 700 }}>{aiNote}</div>
            )}
            <label style={{ display: "block" }}>
              <Eyebrow>Text přání</Eyebrow>
              <textarea
                style={{ ...inputStyle, marginTop: 8, minHeight: 140, resize: "vertical" }}
                value={state.aiText}
                onChange={(e) => set({ aiText: e.target.value })}
                placeholder="…nebo ho napiš vlastními slovy"
              />
            </label>
          </div>
        );

      case 5:
        return (
          <div className="flex flex-col gap-5">
            {!paid ? (
              <>
                <Sticker rotate={0.6} bg="#FFF9EE" style={{ padding: 18 }}>
                  <div style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontWeight: 800, fontSize: 16, marginBottom: 10 }}>Shrnutí objednávky</div>
                  {[
                    ["Personalizované přání", "100 Kč"],
                    ["Hudba a téma", "v ceně"],
                    ["Vlastní odkaz + QR kód", "v ceně"],
                    ["Online 12 měsíců", "v ceně"],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Bricolage Grotesque', system-ui", fontSize: 14, padding: "5px 0", borderBottom: `2px dashed #E3D6BF` }}>
                      <span>{k}</span>
                      <span style={{ fontWeight: 700 }}>{v}</span>
                    </div>
                  ))}
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Bricolage Grotesque', system-ui", fontWeight: 800, fontSize: 18, paddingTop: 10 }}>
                    <span>Celkem</span>
                    <span style={{ color: C.candle }}>100 Kč</span>
                  </div>
                </Sticker>
                <div className="flex flex-wrap items-center gap-3">
                  <Btn primary onClick={() => setPaid(true)} style={{ fontSize: 18, padding: "14px 28px" }}>
                    Zaplatit 100 Kč
                  </Btn>
                  <span style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontSize: 12.5, color: "#6E6354" }}>karta · Apple Pay · Google Pay (v prototypu jen ukázka)</span>
                </div>
              </>
            ) : (
              <div style={{ position: "relative" }}>
                <div className="confetti" aria-hidden="true">
                  {Array.from({ length: 18 }).map((_, i) => (
                    <span key={i} className="confetto" style={{ left: `${(i * 53) % 100}%`, background: [C.candle, C.sun, C.mint, C.sky, C.grape][i % 5], animationDelay: `${(i % 6) * 0.12}s` }} />
                  ))}
                </div>
                <Sticker rotate={-0.8} bg={C.white} style={{ padding: 20 }}>
                  <div style={{ fontFamily: "'Shrikhand', cursive", fontSize: 26, color: C.mint }}>Zaplaceno! 🎉</div>
                  <p style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontSize: 14.5, marginTop: 6 }}>
                    Přání je naživo. Pošli odkaz, nebo nech kolegy naskenovat QR kód — třeba z obrazovky v zasedačce.
                  </p>
                  <div className="flex flex-wrap items-center gap-4" style={{ marginTop: 14 }}>
                    <div style={{ flex: 1, minWidth: 220, display: "flex", gap: 8 }}>
                      <input readOnly value="https://prejeme.cz/p/k4t9x" style={{ ...inputStyle, fontWeight: 700 }} onFocus={(e) => e.target.select()} />
                      <Btn onClick={copyLink}>{copied ? "✓" : "Kopírovat"}</Btn>
                    </div>
                    <FakeQR />
                  </div>
                </Sticker>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  /* ---------- layout ---------- */
  return (
    <div style={{ background: C.paper, minHeight: "100vh", color: C.ink }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Shrikhand&family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap');
        * { box-sizing: border-box; }
        button.press { transition: transform .08s ease, box-shadow .08s ease; }
        button.press:not(:disabled):active { transform: translate(3px,3px) !important; box-shadow: 1px 1px 0 ${C.ink} !important; }
        :focus-visible { outline: 3px solid ${C.sky}; outline-offset: 2px; }
        .confetti { position:absolute; inset:-20px 0 auto 0; height:0; z-index:5; pointer-events:none; }
        .confetto { position:absolute; top:-10px; width:10px; height:14px; border:2px solid ${C.ink}; border-radius:3px; animation: fall 1.6s ease-in forwards; }
        @keyframes fall { to { transform: translateY(340px) rotate(540deg); opacity:0; } }
        @keyframes floaty { 0%,100% { transform: translateY(0) rotate(-2deg);} 50% { transform: translateY(-8px) rotate(-2deg);} }
        .floaty { animation: floaty 4.5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { *, .floaty, .confetto { animation: none !important; transition: none !important; } }
      `}</style>

      {/* hlavička */}
      <header className="flex items-center justify-between flex-wrap gap-3" style={{ maxWidth: 1080, margin: "0 auto", padding: "20px 20px 0" }}>
        <div style={{ fontFamily: "'Shrikhand', cursive", fontSize: 28, color: C.candle, textShadow: `2px 2px 0 ${C.ink}` }}>Přejeme!</div>
        <div
          style={{
            fontFamily: "'Bricolage Grotesque', system-ui",
            fontWeight: 800,
            fontSize: 14,
            border: `3px solid ${C.ink}`,
            borderRadius: 10,
            background: C.sun,
            boxShadow: SHADOW_SM,
            padding: "8px 14px",
            transform: "rotate(3deg)",
          }}
        >
          🏷️ 100 Kč / přání
        </div>
      </header>

      {/* hero */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center" style={{ maxWidth: 1080, margin: "0 auto", padding: "36px 20px 28px" }}>
        <div>
          <Eyebrow>Přání na dálku i pro kolegy v práci</Eyebrow>
          <h1 style={{ fontFamily: "'Shrikhand', cursive", fontSize: "clamp(34px, 5.5vw, 56px)", lineHeight: 1.08, margin: "10px 0 14px" }}>
            Přání, které <span style={{ color: C.candle }}>trefí</span> přesně jeho.
          </h1>
          <p style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontSize: 17, lineHeight: 1.55, maxWidth: 460 }}>
            Vyber téma a písničku, nahraj tři fotky, přidej záliby — a text klidně nech napsat AI. Za pět minut posíláš odkaz, který udělá větší radost než kytka z benzínky.
          </p>
          <div className="flex flex-wrap gap-3" style={{ marginTop: 20 }}>
            <Btn primary onClick={startBuilder} style={{ fontSize: 18, padding: "14px 28px" }}>
              Vytvořit přání →
            </Btn>
          </div>
          <div className="flex flex-wrap gap-2" style={{ marginTop: 18 }}>
            {["🌍 na dálku", "🏢 do práce", "⏰ na poslední chvíli", "🌐 8 jazyků"].map((t) => (
              <span key={t} style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontWeight: 700, fontSize: 12.5, border: `2px solid ${C.ink}`, borderRadius: 999, padding: "4px 11px", background: C.white }}>
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* koláž karet */}
        <div style={{ position: "relative", minHeight: 300 }} aria-hidden="true">
          <Sticker rotate={5} bg={`linear-gradient(135deg, ${THEMES[0].from}, ${THEMES[0].to})`} style={{ position: "absolute", right: 10, top: 8, width: "62%", height: 170, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52 }}>
            🐉
          </Sticker>
          <Sticker rotate={-7} bg={`linear-gradient(135deg, ${THEMES[6].from}, ${THEMES[6].to})`} style={{ position: "absolute", left: 0, top: 78, width: "52%", height: 150, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 46 }}>
            💥
          </Sticker>
          <div className="floaty" style={{ position: "absolute", right: "18%", top: 150, width: "55%" }}>
            <Sticker rotate={-2} style={{ padding: 14 }}>
              <div style={{ fontFamily: "'Shrikhand', cursive", fontSize: 19, color: C.candle }}>Všechno nejlepší, Petře!</div>
              <div className="flex gap-2" style={{ marginTop: 8 }}>
                {["🎣", "⚽", "☕"].map((e, i) => (
                  <div key={i} style={{ width: 40, height: 40, borderRadius: "50%", border: `3px solid ${C.ink}`, background: [C.mint, C.sun, C.sky][i], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17 }}>
                    {e}
                  </div>
                ))}
              </div>
              <div style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontWeight: 700, fontSize: 12, marginTop: 10, display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ border: `2px solid ${C.ink}`, borderRadius: 999, padding: "2px 8px", background: C.grape, color: C.white }}>▶ Živijó!</span> 🇨🇿
              </div>
            </Sticker>
          </div>
        </div>
      </section>

      {/* jak to funguje */}
      <section style={{ maxWidth: 1080, margin: "0 auto", padding: "8px 20px 36px" }}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            ["1", "Vyber styl", "příležitost, téma, jazyk a písničku", C.sun],
            ["2", "Přidej osobu", "3 fotky, záliby, práce — text napíše AI", C.mint],
            ["3", "Zaplať a pošli", "100 Kč, hotový odkaz + QR kód", C.candle],
          ].map(([n, t, d, col], i) => (
            <Sticker key={n} rotate={i === 1 ? 1.2 : -1} style={{ padding: 16 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={{ fontFamily: "'Shrikhand', cursive", fontSize: 26, color: col, textShadow: `2px 2px 0 ${C.ink}`, lineHeight: 1 }}>{n}</div>
                <div>
                  <div style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontWeight: 800, fontSize: 16 }}>{t}</div>
                  <div style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontSize: 13.5, color: "#6E6354", marginTop: 2 }}>{d}</div>
                </div>
              </div>
            </Sticker>
          ))}
        </div>
      </section>

      {/* builder */}
      <section ref={builderRef} style={{ maxWidth: 1080, margin: "0 auto", padding: "8px 20px 60px", scrollMarginTop: 20 }}>
        {!started ? (
          <div style={{ textAlign: "center", padding: "30px 0 10px" }}>
            <Btn primary onClick={startBuilder} style={{ fontSize: 18, padding: "14px 28px" }}>
              Spustit tvorbu přání
            </Btn>
          </div>
        ) : (
          <>
            {/* progres */}
            <div className="flex flex-wrap items-center gap-2" style={{ marginBottom: 18 }}>
              {STEPS.map((s, i) => {
                const done = i < step;
                const active = i === step;
                return (
                  <button
                    key={s}
                    onClick={() => i <= step && setStep(i)}
                    style={{
                      fontFamily: "'Bricolage Grotesque', system-ui",
                      fontWeight: 800,
                      fontSize: 12,
                      border: `3px solid ${C.ink}`,
                      borderRadius: 999,
                      padding: "6px 12px",
                      background: active ? C.candle : done ? C.mint : C.white,
                      color: active ? C.white : C.ink,
                      boxShadow: active ? SHADOW_SM : "none",
                      cursor: i <= step ? "pointer" : "default",
                      opacity: i > step ? 0.55 : 1,
                    }}
                  >
                    {done ? "✓ " : `${i + 1}. `}
                    {s}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
              {/* kroky */}
              <div className="lg:col-span-3">
                <Sticker rotate={0} style={{ padding: 22 }}>
                  <h2 style={{ fontFamily: "'Shrikhand', cursive", fontSize: 24, margin: "0 0 16px", color: C.ink }}>
                    {step + 1}. {STEPS[step]}
                  </h2>
                  {renderStep()}
                  <div className="flex justify-between items-center" style={{ marginTop: 22 }}>
                    <Btn onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
                      ← Zpět
                    </Btn>
                    {step < 5 ? (
                      <Btn primary onClick={() => canNext && setStep((s) => s + 1)} disabled={!canNext}>
                        Pokračovat →
                      </Btn>
                    ) : null}
                  </div>
                </Sticker>
              </div>

              {/* živý náhled */}
              <div className="lg:col-span-2" style={{ position: "sticky", top: 16 }}>
                <Eyebrow color={C.grape}>Živý náhled</Eyebrow>
                <div style={{ marginTop: 10 }}>
                  <PreviewCard state={state} />
                </div>
                <p style={{ fontFamily: "'Bricolage Grotesque', system-ui", fontSize: 12.5, color: "#8A7D69", marginTop: 12 }}>
                  Takhle přání uvidí oslavenec — i s hudbou a animací tématu.
                </p>
              </div>
            </div>
          </>
        )}
      </section>

      {/* patička */}
      <footer style={{ borderTop: `3px solid ${C.ink}`, background: "#FBEFD9" }}>
        <div className="flex flex-wrap justify-between gap-3" style={{ maxWidth: 1080, margin: "0 auto", padding: "16px 20px", fontFamily: "'Bricolage Grotesque', system-ui", fontSize: 12.5, color: "#6E6354" }}>
          <span>Přejeme! · pracovní prototyp · 100 Kč za přání, žádné předplatné</span>
          <span>Témata jsou autorské styly, hudba z vlastních a AI nahrávek.</span>
        </div>
      </footer>
    </div>
  );
}
