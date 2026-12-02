"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { Slide } from "@/content/guia";

/** Renderiza `trechos entre crases` como código. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/g).map((part, i) =>
        part.startsWith("`") && part.endsWith("`") ? (
          <code
            key={i}
            className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-zinc-800"
          >
            {part.slice(1, -1)}
          </code>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function SlideBody({ slide }: { slide: Slide }) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
          {slide.kicker}
        </p>
        <h2 className="mt-2 text-2xl font-semibold leading-tight sm:text-4xl">{slide.title}</h2>
      </div>

      {slide.lead && (
        <p className="max-w-3xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
          <Rich text={slide.lead} />
        </p>
      )}

      {slide.points && (
        <div className="grid gap-3 sm:grid-cols-2">
          {slide.points.map((p) => (
            <div
              key={p.title}
              className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <p className="font-medium">{p.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                <Rich text={p.text} />
              </p>
            </div>
          ))}
        </div>
      )}

      {slide.table && (
        <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-zinc-50 text-zinc-500 dark:bg-zinc-950">
              <tr>
                {slide.table.head.map((h) => (
                  <th key={h} className="px-4 py-3 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {slide.table.rows.map((row) => (
                <tr key={row[0]}>
                  <td className="px-4 py-3 font-medium">{row[0]}</td>
                  <td className="px-4 py-3">{row[1]}</td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {slide.steps && (
        <ol className="flex flex-col gap-3">
          {slide.steps.map((s, i) => (
            <li key={s} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white dark:bg-white dark:text-zinc-900">
                {i + 1}
              </span>
              <span className="pt-0.5 leading-relaxed">
                <Rich text={s} />
              </span>
            </li>
          ))}
        </ol>
      )}

      {slide.note && (
        <p className="rounded-xl border-l-4 border-emerald-500 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
          <Rich text={slide.note} />
        </p>
      )}
    </div>
  );
}

export function SlideDeck({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const total = slides.length;

  const go = useCallback(
    (next: number) => setIndex(Math.min(Math.max(next, 0), total - 1)),
    [total],
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === "PageDown") go(index + 1);
      if (e.key === "ArrowLeft" || e.key === "PageUp") go(index - 1);
      if (e.key === "Home") go(0);
      if (e.key === "End") go(total - 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, total, go]);

  const isFirst = index === 0;
  const isLast = index === total - 1;

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between gap-4 px-4 py-4 sm:px-10">
        <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">
          ← Voltar ao início
        </Link>
        <span className="text-sm tabular-nums text-zinc-500">
          {index + 1} / {total}
        </span>
      </header>

      <div className="h-1 w-full bg-zinc-200 dark:bg-zinc-800">
        <div
          className="h-full bg-emerald-500 transition-all duration-300"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>

      <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-10">
        <section
          key={index}
          aria-live="polite"
          className="w-full max-w-4xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-12 dark:border-zinc-800 dark:bg-zinc-900"
        >
          <SlideBody slide={slides[index]} />
        </section>
      </main>

      <footer className="flex items-center justify-between gap-4 px-4 pb-8 sm:px-10">
        <button
          onClick={() => go(index - 1)}
          disabled={isFirst}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm hover:bg-zinc-100 disabled:opacity-30 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          ← Anterior
        </button>

        <nav aria-label="Slides" className="hidden gap-2 sm:flex">
          {slides.map((s, i) => (
            <button
              key={s.kicker}
              onClick={() => go(i)}
              aria-label={`Ir para: ${s.kicker}`}
              aria-current={i === index}
              title={s.kicker}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? "w-6 bg-emerald-500" : "w-2.5 bg-zinc-300 hover:bg-zinc-400 dark:bg-zinc-700"
              }`}
            />
          ))}
        </nav>

        {isLast ? (
          <Link
            href="/"
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900"
          >
            Começar →
          </Link>
        ) : (
          <button
            onClick={() => go(index + 1)}
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900"
          >
            Próximo →
          </button>
        )}
      </footer>
    </div>
  );
}
