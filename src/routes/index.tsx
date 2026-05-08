import { useState } from "react";
import toilePattern from "@/assets/toile-pattern.png";
import bowOrnament from "@/assets/bow-ornament.png";
import fabricCream from "@/assets/fabric-cream.jpg";
import fabricBlue from "@/assets/fabric-blue.jpg";
import fabricNavy from "@/assets/fabric-navy.jpg";

const WEDDING_DATE = new Date("2025-09-20");

/* ---------- Decorative primitives ---------- */

function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`divider-dot text-current ${className}`}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
        <path
          d="M7 1c1 2 2.5 3.5 5 5-2.5 1.5-4 3-5 7-1-4-2.5-5.5-5-7 2.5-1.5 4-3 5-5z"
          fill="currentColor"
          opacity="0.7"
        />
      </svg>
    </div>
  );
}

function CornerScroll({
  position,
  dark,
}: {
  position: "tl" | "tr" | "bl" | "br";
  dark?: boolean;
}) {
  const rot = {
    tl: "rotate-0",
    tr: "rotate-90",
    br: "rotate-180",
    bl: "-rotate-90",
  }[position];
  const pos = {
    tl: "top-3 left-3",
    tr: "top-3 right-3",
    br: "bottom-3 right-3",
    bl: "bottom-3 left-3",
  }[position];
  const stroke = dark ? "var(--cream)" : "var(--ink)";
  return (
    <svg
      className={`absolute ${pos} ${rot} h-10 w-10 sm:h-14 sm:w-14`}
      viewBox="0 0 60 60"
      fill="none"
      stroke={stroke}
      strokeWidth="1"
      aria-hidden
    >
      <path d="M2 30 C 2 14, 14 2, 30 2" strokeLinecap="round" />
      <path d="M8 30 C 8 18, 18 8, 30 8" opacity="0.6" />
      <path d="M14 14 c 4 -2 8 -2 12 0 M14 14 c -2 4 -2 8 0 12" opacity="0.7" />
      <circle cx="14" cy="14" r="1.5" fill={stroke} />
      <path d="M22 18 q 4 -4 10 -4 M18 22 q -4 4 -4 10" opacity="0.5" />
    </svg>
  );
}

function Frame({
  children,
  dark = false,
  className = "",
}: {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative ${
        dark ? "ornate-card-dark" : "ornate-card"
      } px-7 py-12 sm:px-12 sm:py-16 ${className}`}
    >
      <CornerScroll position="tl" dark={dark} />
      <CornerScroll position="tr" dark={dark} />
      <CornerScroll position="bl" dark={dark} />
      <CornerScroll position="br" dark={dark} />
      {children}
    </div>
  );
}

/* Decorative vertical "toile" rail used on desktop edges */
function ToileRail({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none ${className}`}
      style={{
        backgroundImage: `url(${toilePattern})`,
        backgroundSize: "320px",
        backgroundRepeat: "repeat-y",
        WebkitMaskImage:
          "linear-gradient(180deg, transparent, black 8%, black 92%, transparent)",
        maskImage:
          "linear-gradient(180deg, transparent, black 8%, black 92%, transparent)",
      }}
    />
  );
}

function SectionLabel({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex items-center gap-4 text-current">
      <span className="font-display text-sm tracking-[0.4em] opacity-60">
        — {n} —
      </span>
      <span className="text-[10px] uppercase tracking-[0.4em] opacity-70">
        {label}
      </span>
    </div>
  );
}

/* ---------- Calendar ---------- */

function Calendar() {
  const days = [
    [1, 2, 3, 4, 5, 6, 7],
    [8, 9, 10, 11, 12, 13, 14],
    [15, 16, 17, 18, 19, 20, 21],
    [22, 23, 24, 25, 26, 27, 28],
    [29, 30, 0, 0, 0, 0, 0],
  ];
  const dow = ["пн", "вт", "ср", "чт", "пт", "сб", "вс"];
  return (
    <div className="mx-auto w-full max-w-[300px]">
      <div className="grid grid-cols-7 gap-y-2 text-center text-sm font-light">
        {dow.map((d) => (
          <div key={d} className="text-[10px] uppercase tracking-widest opacity-60">
            {d}
          </div>
        ))}
        {days.flat().map((n, i) => {
          if (n === 0) return <div key={i} />;
          const isDay = n === 20;
          return (
            <div
              key={i}
              className="relative flex h-9 items-center justify-center text-base"
            >
              {isDay && (
                <svg
                  className="absolute inset-0 m-auto h-10 w-10"
                  viewBox="0 0 36 36"
                  fill="var(--ink)"
                  aria-hidden
                >
                  <path d="M18 6c2 4 5 6 10 8-3 1-5 2-7 4-2 3-3 6-3 12-0-6-1-9-3-12-2-2-4-3-7-4 5-2 8-4 10-8z" />
                </svg>
              )}
              <span
                className={`relative ${
                  isDay ? "text-[color:var(--cream)] font-medium" : ""
                }`}
              >
                {n}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Countdown() {
  const diff = Math.max(0, WEDDING_DATE.getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const items = [
    { v: days, l: "дней" },
    { v: hours, l: "часов" },
  ];
  return (
    <div className="flex justify-center gap-10">
      {items.map((i) => (
        <div key={i.l} className="text-center">
          <div className="font-display text-4xl">{i.v}</div>
          <div className="text-[10px] uppercase tracking-[0.3em] opacity-70">
            {i.l}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Page ---------- */

function Index() {
  const [name, setName] = useState("");
  const [companion, setCompanion] = useState("");
  const [attending, setAttending] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[color:var(--cream)]">
      {/* Desktop side toile rails */}
      <ToileRail className="fixed left-0 top-0 hidden h-full w-[140px] opacity-40 lg:block xl:w-[180px]" />
      <ToileRail className="fixed right-0 top-0 hidden h-full w-[140px] opacity-40 lg:block xl:w-[180px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-8 lg:px-[200px] xl:px-[240px]">
        {/* ============ HERO ============ */}
        <section className="relative pt-10 pb-16 sm:pt-16 lg:pt-24 lg:pb-28">
          {/* Mobile: framed card. Desktop: spacious editorial spread */}
          <div className="lg:hidden">
            <Frame>
              <HeroContent />
            </Frame>
          </div>

          <div className="hidden lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center">
            <div className="col-span-5 relative">
              <div
                className="aspect-[3/4] w-full rounded-sm shadow-[0_30px_80px_-30px_rgba(20,40,90,0.45)]"
                style={{
                  backgroundImage: `url(${toilePattern})`,
                  backgroundSize: "420px",
                  backgroundRepeat: "repeat",
                }}
              />
              <div className="absolute inset-6 border border-[color:var(--ink)]/40" />
              <div className="absolute inset-10 flex items-center justify-center">
                <img
                  src={bowOrnament}
                  alt=""
                  className="h-20 w-auto"
                  width={120}
                  height={80}
                />
              </div>
            </div>
            <div className="col-span-7 pl-6">
              <SectionLabel n="I" label="Приглашение на торжество" />
              <h1 className="mt-8 font-display text-[7rem] leading-[0.85] font-light tracking-tight text-[color:var(--ink)] xl:text-[9rem]">
                Wedding
              </h1>
              <div className="script -mt-6 text-[5rem] text-[color:var(--ink-soft)] xl:text-[6rem]">
                Day
              </div>
              <div className="mt-10 flex items-center gap-6">
                <div className="h-px flex-1 bg-[color:var(--ink)]/40" />
                <div className="font-display text-2xl tracking-[0.4em] text-[color:var(--ink)]">
                  20.09.2025
                </div>
                <div className="h-px flex-1 bg-[color:var(--ink)]/40" />
              </div>
              <p className="mt-10 max-w-[440px] text-lg font-light italic leading-relaxed text-[color:var(--ink)]/85">
                Создай нам нашу неповторимую историю любви — день, в который мы
                скажем «да» друг другу — счастливо, искренне и навсегда.
              </p>
            </div>
          </div>
        </section>

        {/* ============ INVITATION + CALENDAR ============ */}
        <section className="relative py-12 lg:py-24">
          <div className="lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center">
            {/* Letter */}
            <div className="lg:col-span-7 lg:pr-8">
              <SectionLabel n="II" label="Дата торжества" />
              <h2 className="mt-6 font-display text-4xl font-light text-[color:var(--ink)] sm:text-5xl lg:text-6xl">
                Дорогие <span className="script text-[color:var(--ink-soft)]">друзья</span>{" "}
                и&nbsp;близкие
              </h2>
              <p className="mt-8 max-w-[520px] text-base font-light italic leading-loose text-[color:var(--ink)]/85 lg:text-lg">
                С радостью приглашаем вас на наш самый важный день — свадьбу,
                которая состоится <span className="not-italic font-medium">20 сентября 2025</span> года.
                Мы будем счастливы разделить с вами этот трепетный момент.
              </p>
              <div className="mt-10 hidden lg:block">
                <Countdown />
              </div>
            </div>

            {/* Calendar card */}
            <div className="mt-10 lg:col-span-5 lg:mt-0">
              <Frame>
                <h3 className="section-title text-center text-lg text-[color:var(--ink)]">
                  Сентябрь 2025
                </h3>
                <Ornament className="mt-3 text-[color:var(--ink)]" />
                <div className="mt-6">
                  <Calendar />
                </div>
                <Ornament className="mt-6 text-[color:var(--ink)]" />
                <div className="mt-4">
                  <Countdown />
                </div>
              </Frame>
            </div>
          </div>
        </section>

        {/* ============ PROGRAM (full-bleed dark band) ============ */}
        <section className="relative py-12 lg:py-24">
          <div className="ornate-card-dark relative px-6 py-14 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
            <CornerScroll position="tl" dark />
            <CornerScroll position="tr" dark />
            <CornerScroll position="bl" dark />
            <CornerScroll position="br" dark />

            <div className="text-center">
              <SectionLabel n="III" label="Расписание дня" />
              <h2 className="mt-4 section-title text-3xl text-[color:var(--cream)] sm:text-4xl">
                Программа
              </h2>
              <Ornament className="mt-4 text-[color:var(--cream)]" />
            </div>

            {/* Mobile: vertical stack. Desktop: 4-column timeline */}
            <div className="mt-12 lg:hidden">
              <div className="space-y-8">
                {SCHEDULE.map((s, i) => (
                  <div key={s.time} className="text-center text-[color:var(--cream)]">
                    <div className="font-display text-2xl tracking-wider">
                      {s.time}
                    </div>
                    <div className="mt-2 text-xs uppercase tracking-[0.3em] opacity-90">
                      {s.title}
                    </div>
                    {s.desc && (
                      <p className="mx-auto mt-2 max-w-[280px] text-sm font-light italic opacity-75">
                        {s.desc}
                      </p>
                    )}
                    {i < SCHEDULE.length - 1 && (
                      <Ornament className="mt-6 text-[color:var(--cream)] opacity-60" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 hidden lg:block">
              <div className="relative grid grid-cols-4 gap-6">
                <div className="absolute left-[6%] right-[6%] top-3 h-px bg-[color:var(--cream)]/40" />
                {SCHEDULE.map((s) => (
                  <div
                    key={s.time}
                    className="relative flex flex-col items-center text-center text-[color:var(--cream)]"
                  >
                    <div className="relative z-10 h-6 w-6 rotate-45 border border-[color:var(--cream)]/70 bg-[color:var(--ink)]" />
                    <div className="mt-6 font-display text-2xl tracking-wider">
                      {s.time}
                    </div>
                    <div className="mt-2 text-[10px] uppercase tracking-[0.3em] opacity-90">
                      {s.title}
                    </div>
                    {s.desc && (
                      <p className="mt-3 text-sm font-light italic opacity-75">
                        {s.desc}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============ DRESS CODE (asymmetric: text left, big swatches right) ============ */}
        <section className="relative py-12 lg:py-24">
          <div className="lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center">
            <div className="lg:col-span-5">
              <SectionLabel n="IV" label="Палитра вечера" />
              <h2 className="mt-6 font-display text-4xl font-light text-[color:var(--ink)] sm:text-5xl lg:text-6xl">
                Дресс-<span className="script text-[color:var(--ink-soft)]">код</span>
              </h2>
              <p className="mt-6 max-w-[420px] text-base font-light italic leading-loose text-[color:var(--ink)]/85">
                Будем признательны, если вы поддержите нас и придёте, подобрав
                образ в одном из наших оттенков — пудровый, кремовый и индиго.
              </p>
            </div>

            <div className="mt-10 lg:col-span-7 lg:mt-0">
              <div className="grid grid-cols-3 gap-4 sm:gap-8">
                {[
                  { src: fabricCream, label: "Cream", hex: "#F2E2C2" },
                  { src: fabricBlue, label: "Powder", hex: "#BFD8E8" },
                  { src: fabricNavy, label: "Indigo", hex: "#1E3A6E" },
                ].map((s, i) => (
                  <div
                    key={s.label}
                    className={`flex flex-col items-center gap-3 ${
                      i === 1 ? "lg:translate-y-8" : ""
                    }`}
                  >
                    <div
                      className="aspect-square w-full bg-cover bg-center ring-1 ring-[color:var(--ink)]/30"
                      style={{ backgroundImage: `url(${s.src})` }}
                      role="img"
                      aria-label={s.label}
                    />
                    <span className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--ink)]/70">
                      {s.label}
                    </span>
                    <span className="-mt-2 font-display text-xs text-[color:var(--ink)]/50">
                      {s.hex}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============ DETAILS (centered, narrower column) ============ */}
        <section className="relative py-12 lg:py-24">
          <div className="mx-auto max-w-[680px] text-center">
            <SectionLabel n="V" label="Несколько слов" />
            <h2 className="mt-6 font-display text-4xl font-light text-[color:var(--ink)] sm:text-5xl">
              Детали
            </h2>
            <Ornament className="mt-6 text-[color:var(--ink)]" />

            <div className="mt-10 grid gap-10 sm:grid-cols-2 sm:text-left">
              <div>
                <h3 className="font-display text-xl text-[color:var(--ink)]">
                  Подарки
                </h3>
                <p className="mt-3 text-sm font-light italic leading-loose text-[color:var(--ink)]/80">
                  Лучшим подарком станет ваше присутствие. Если захотите дополнить —
                  будем рады вашему вниманию в любой форме.
                </p>
              </div>
              <div>
                <h3 className="font-display text-xl text-[color:var(--ink)]">
                  Цветы
                </h3>
                <p className="mt-3 text-sm font-light italic leading-loose text-[color:var(--ink)]/80">
                  Пожалуйста, не дарите нам цветы — мы будем благодарны за
                  тёплые объятия и добрые пожелания.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ RSVP ============ */}
        <section className="relative py-12 lg:py-24">
          <div className="lg:grid lg:grid-cols-12 lg:gap-10 lg:items-stretch">
            <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:justify-center lg:pr-6">
              <SectionLabel n="VI" label="Ответьте, пожалуйста" />
              <h2 className="mt-6 font-display text-5xl font-light text-[color:var(--ink)] xl:text-6xl">
                Анкета <span className="script text-[color:var(--ink-soft)]">гостя</span>
              </h2>
              <p className="mt-6 max-w-[380px] text-base font-light italic leading-loose text-[color:var(--ink)]/85">
                Будем благодарны за ответ до{" "}
                <span className="not-italic font-medium">1 августа 2025</span>. Это
                поможет нам подготовить идеальный вечер для каждого гостя.
              </p>
              <img
                src={bowOrnament}
                alt=""
                className="mt-10 h-12 w-auto opacity-80"
                width={64}
                height={48}
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-7">
              <Frame dark>
                <div className="text-center lg:hidden">
                  <h2 className="section-title text-2xl text-[color:var(--cream)]">
                    Анкета
                  </h2>
                  <Ornament className="mt-4 text-[color:var(--cream)]" />
                  <p className="mx-auto mt-4 max-w-[320px] text-sm font-light italic text-[color:var(--cream)]/85">
                    Дайте нам знать о своём решении до 1 августа 2025 года.
                  </p>
                </div>

                {submitted ? (
                  <p className="py-12 text-center font-display text-3xl text-[color:var(--cream)]">
                    Спасибо! Ждём встречи ✦
                  </p>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="mx-auto mt-6 flex max-w-[440px] flex-col gap-6 text-left text-[color:var(--cream)] lg:mt-0"
                  >
                    <Field
                      label="Имя"
                      value={name}
                      onChange={setName}
                      placeholder="Ваше имя"
                    />
                    <Field
                      label="Имя партнёра"
                      value={companion}
                      onChange={setCompanion}
                      placeholder="Если придёте вдвоём"
                    />
                    <fieldset className="space-y-3">
                      <legend className="text-xs uppercase tracking-[0.3em] opacity-70">
                        Я приду
                      </legend>
                      {[
                        "С удовольствием",
                        "Подтвержду позже",
                        "К сожалению, не смогу",
                      ].map((opt) => (
                        <label
                          key={opt}
                          className="flex cursor-pointer items-center gap-3 text-sm font-light"
                        >
                          <span
                            className="grid h-4 w-4 place-items-center border border-[color:var(--cream)]/60"
                            aria-hidden
                          >
                            {attending === opt && (
                              <span className="h-2 w-2 bg-[color:var(--cream)]" />
                            )}
                          </span>
                          <input
                            type="radio"
                            name="attending"
                            value={opt}
                            checked={attending === opt}
                            onChange={(e) => setAttending(e.target.value)}
                            className="sr-only"
                          />
                          {opt}
                        </label>
                      ))}
                    </fieldset>

                    <button
                      type="submit"
                      className="mx-auto mt-4 border border-[color:var(--cream)]/70 px-12 py-3 text-xs uppercase tracking-[0.4em] transition hover:bg-[color:var(--cream)] hover:text-[color:var(--ink)]"
                    >
                      Отправить
                    </button>
                  </form>
                )}
              </Frame>
            </div>
          </div>
        </section>

        {/* ============ OUTRO ============ */}
        <section className="py-16 text-center lg:py-28">
          <Ornament className="text-[color:var(--ink)]" />
          <p className="mt-8 font-display text-4xl tracking-[0.2em] text-[color:var(--ink)] sm:text-5xl lg:text-6xl">
            До скорой <span className="script text-[color:var(--ink-soft)]">встречи</span>!
          </p>
          <img
            src={bowOrnament}
            alt=""
            className="mx-auto mt-8 h-12 w-auto opacity-80"
            width={56}
            height={48}
            loading="lazy"
          />
          <div className="mt-6 font-display text-sm tracking-[0.4em] text-[color:var(--ink)]/60">
            20 · 09 · 2025
          </div>
        </section>
      </div>
    </main>
  );
}

const SCHEDULE = [
  {
    time: "12:00",
    title: "Фотосессия",
    desc: "Прогулка и кадры на память в саду",
  },
  {
    time: "15:00",
    title: "Сбор гостей",
    desc: "Приветственные напитки на летней террасе",
  },
  {
    time: "16:00",
    title: "Церемония",
    desc: "Самый трепетный момент нашего дня",
  },
  {
    time: "17:00",
    title: "Банкет",
    desc: "Ужин, тосты и танцы до ночи",
  },
];

function HeroContent() {
  return (
    <div className="text-center">
      <p className="text-[10px] uppercase tracking-[0.4em] opacity-70">
        Приглашение на торжество
      </p>
      <img
        src={bowOrnament}
        alt=""
        className="mx-auto mt-6 h-12 w-auto opacity-90"
        width={64}
        height={48}
      />
      <h1 className="mt-6 font-display text-6xl font-light leading-none tracking-wide sm:text-7xl">
        WEDDING
      </h1>
      <div className="script -mt-4 text-5xl text-[color:var(--ink-soft)] sm:text-6xl">
        Day
      </div>
      <Ornament className="mt-6" />
      <p className="mx-auto mt-6 max-w-[320px] text-sm leading-relaxed font-light italic opacity-85">
        Создай нам нашу неповторимую историю любви — день, в который мы скажем
        «да» друг другу — счастливо, искренне и навсегда.
      </p>
      <Ornament className="mt-8" />
      <div className="mt-6 font-display text-3xl tracking-[0.3em]">
        20.09.2025
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.3em] opacity-70">
        {label}
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full border-b border-[color:var(--cream)]/60 bg-transparent pb-2 text-base font-light outline-none transition focus:border-[color:var(--cream)] placeholder:opacity-40"
      />
    </label>
  );
}

export default Index;
