import React from 'react';
import Link from 'next/link';

export interface ExplainerStep {
  title: string;
  text: string;
}
export interface ExplainerFaq {
  q: string;
  a: string;
}
export interface ExplainerLink {
  href: string;
  label: string;
  note?: string;
}

/**
 * Plain, readable explanation placed below a tool: how it works, what it does and does not do,
 * common questions and related guides. Rendered as normal HTML so people and search engines can read it.
 */
export default function ToolExplainer({
  id,
  title,
  intro,
  steps,
  getTitle,
  gets,
  limitsTitle,
  limits,
  faqs,
  links,
}: {
  id: string;
  title: string;
  intro: string;
  steps: ExplainerStep[];
  getTitle: string;
  gets: string[];
  limitsTitle: string;
  limits: string[];
  faqs: ExplainerFaq[];
  links: ExplainerLink[];
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-14 space-y-10 text-sm sm:text-base text-slate-700 leading-relaxed"
    >
      <div className="space-y-3">
        <h2 id={`${id}-h`} className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
          {title}
        </h2>
        <p>{intro}</p>
      </div>

      <ol className="grid gap-4 sm:grid-cols-2">
        {steps.map((s, i) => (
          <li key={s.title} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-black flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <h3 className="font-extrabold text-slate-900">{s.title}</h3>
            </div>
            <p className="mt-2 text-sm">{s.text}</p>
          </li>
        ))}
      </ol>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <h3 className="text-lg font-extrabold text-slate-900">{getTitle}</h3>
          <ul className="list-disc pl-5 space-y-1.5 text-sm">
            {gets.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-extrabold text-slate-900">{limitsTitle}</h3>
          <ul className="list-disc pl-5 space-y-1.5 text-sm">
            {limits.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-extrabold text-slate-900">Frequently asked questions</h3>
        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {faqs.map((f) => (
            <details key={f.q} className="group p-4">
              <summary className="cursor-pointer list-none font-bold text-slate-900 flex items-center justify-between gap-3">
                <span>{f.q}</span>
                <span aria-hidden className="text-slate-400 group-open:rotate-45 transition text-xl leading-none">+</span>
              </summary>
              <p className="mt-2 text-sm">{f.a}</p>
            </details>
          ))}
        </div>
      </div>

      <nav aria-label="Related guides" className="space-y-3">
        <h3 className="text-lg font-extrabold text-slate-900">Related guides</h3>
        <ul className="grid gap-2 sm:grid-cols-2">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="block rounded-xl border border-slate-200 p-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-50/50 transition"
              >
                {l.label}
                {l.note && <span className="block text-xs font-medium text-slate-500 mt-0.5">{l.note}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
