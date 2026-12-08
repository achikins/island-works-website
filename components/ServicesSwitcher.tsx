"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { managedIt, software } from "@/lib/content";

const tabs = [
  { id: "it", label: "Managed IT" },
  { id: "sw", label: "Software" },
] as const;

type TabId = (typeof tabs)[number]["id"];

function Facts({ rows }: { rows: string[][] }) {
  return (
    <dl className="facts">
      {rows.map(([dt, dd]) => (
        <div key={dt}>
          <dt>{dt}</dt>
          <dd>{dd}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ServicesSwitcher() {
  const [active, setActive] = useState<TabId>("it");
  // Until hydration both panels render, so the page reads in full without scripting.
  const [ready, setReady] = useState(false);
  const refs = useRef<Record<TabId, HTMLButtonElement | null>>({ it: null, sw: null });

  useEffect(() => setReady(true), []);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = tabs[(i + d + tabs.length) % tabs.length].id;
    setActive(next);
    refs.current[next]?.focus();
  };

  const hidden = (id: TabId) => ready && active !== id;

  return (
    <div className="switch">
      <div className="seg" role="tablist" aria-label="Services">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[t.id] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-controls={`panel-${t.id}`}
            aria-selected={active === t.id}
            tabIndex={active === t.id ? 0 : -1}
            onClick={() => setActive(t.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="panel" role="tabpanel" id="panel-it" aria-labelledby="tab-it" hidden={hidden("it")}>
        <div className="panel__text">
          <h3 className="panel__title">{managedIt.title}</h3>
          <p>{managedIt.line}</p>
          <Facts rows={managedIt.facts} />
        </div>
        <figure
          className="sync sync--single"
          data-slot="managed-it"
          data-kind="product"
          data-alt="A screenshot of the device and account register Island Works keeps for a provider, with staff names removed"
        >
          <div className="entry" role="img" aria-label="Sample register for an example provider: laptops, house tablets, staff accounts and backups, all current">
            <div className="entry__head">
              <span>Devices and accounts</span>
              <span>Example Supports</span>
            </div>
            <ul className="entry__list">
              {managedIt.register.map(([title, note]) => (
                <li key={title}>
                  <span>
                    <b>{title}</b>
                    {note}
                  </span>
                  <span className="chip chip--done">Current</span>
                </li>
              ))}
            </ul>
          </div>
        </figure>
      </div>

      <div className="panel" role="tabpanel" id="panel-sw" aria-labelledby="tab-sw" hidden={hidden("sw")}>
        <div className="panel__text">
          <h3 className="panel__title">{software.title}</h3>
          <p>{software.line}</p>
          <Facts rows={software.facts} />
        </div>
        <figure
          className="sync"
          data-slot="software"
          data-kind="product"
          data-alt="A screenshot of software Island Works has built for a provider, with participant details removed"
        >
          <div className="sync__sources" aria-hidden="true">
            {software.sources.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <div className="entry sync__record" role="img" aria-label="Sample diagram: rostering, CRM, case notes and payroll feeding one participant record">
            <div className="entry__head">
              <span>Participant record</span>
              <span>Example</span>
            </div>
            <dl className="sync__fields">
              {software.record.map(([dt, dd]) => (
                <div key={dt}>
                  <dt>{dt}</dt>
                  <dd>{dd}</dd>
                </div>
              ))}
            </dl>
          </div>
        </figure>
      </div>
    </div>
  );
}
