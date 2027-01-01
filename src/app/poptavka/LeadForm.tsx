"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LEAD_EMAIL, LEAD_TYPES, type LeadType } from "@/lib/lead";
import type { DeliveryMode } from "@/lib/lead-delivery";
import { readUtm, track } from "@/lib/track";
import styles from "./poptavka.module.css";

type Status =
  | { state: "idle" | "sending" }
  | { state: "error"; message: string; field?: string; href: string }
  | { state: "sent"; test: boolean }
  | { state: "mail"; href: string };

export function LeadForm({
  initialType,
  source,
  mode,
}: {
  initialType: LeadType;
  source: string;
  mode: DeliveryMode;
}) {
  const [typ, setTyp] = useState<LeadType>(initialType);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const opened = useRef(0);

  useEffect(() => {
    opened.current = performance.now();
  }, []);

  const finished = status.state === "sent" || status.state === "mail";
  useEffect(() => {
    if (finished) doneRef.current?.focus();
  }, [finished]);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status.state === "sending") return;
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;

    // Hotová zpráva do e-mailu: bez odesílání hlavní cesta, při selhání záloha.
    const body = `${data.zprava}\n\n${data.jmeno}\n${data.email}`;
    const href = `mailto:${LEAD_EMAIL}?subject=${encodeURIComponent(LEAD_TYPES[typ].subject)}&body=${encodeURIComponent(body)}`;

    if (mode === "mailto") {
      track("lead_email_open", { typ, zdroj: source });
      window.location.href = href;
      setStatus({ state: "mail", href });
      return;
    }

    setStatus({ state: "sending" });
    try {
      const response = await fetch("/api/poptavka", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          typ,
          zdroj: source,
          utm: Object.fromEntries(readUtm()),
          trvani: Math.round(performance.now() - opened.current),
        }),
      });
      const result = await response.json();
      if (!result.ok) {
        setStatus({ state: "error", message: result.error, field: result.field, href });
        if (result.field) formRef.current?.querySelector<HTMLElement>(`[name="${result.field}"]`)?.focus();
        return;
      }
      // jen skutečně přijatá poptávka, ne zachycený robot
      if (!result.ignored) track("generate_lead", { typ, zdroj: source });
      setStatus({ state: "sent", test: Boolean(result.test) });
    } catch {
      setStatus({ state: "error", message: "Odeslání se nepovedlo, zkontrolujte připojení.", href });
    }
  };

  if (status.state === "sent") {
    return (
      <div className={styles.done} role="status">
        <h2 ref={doneRef} tabIndex={-1}>Díky, mám to.</h2>
        <p>Ozvu se vám na e-mail, který jste uvedli.</p>
        {status.test ? <p className={styles.test}>Zkušební verze webu: zpráva se nikam neodeslala.</p> : null}
        <Link href="/#projekty">Podívat se na projekty</Link>
      </div>
    );
  }
  if (status.state === "mail") {
    return (
      <div className={styles.done} role="status">
        <h2 ref={doneRef} tabIndex={-1}>Zpráva je připravená ve vašem e-mailu.</h2>
        <p>Stačí ji tam odeslat. Neotevřel se? <a href={status.href}>Zkusit znovu</a>, nebo pište přímo na {LEAD_EMAIL}.</p>
        <button type="button" className={styles.back} onClick={() => setStatus({ state: "idle" })}>Zpět k formuláři</button>
      </div>
    );
  }

  const field = status.state === "error" ? status.field : undefined;
  const invalid = (name: string) =>
    field === name ? { "aria-invalid": true, "aria-describedby": "poptavka-chyba" } : {};

  return (
    <form ref={formRef} className={styles.form} onSubmit={submit}>
      <fieldset>
        <legend>O co máte zájem</legend>
        {(Object.keys(LEAD_TYPES) as LeadType[]).map((key) => (
          <label key={key}>
            <input type="radio" name="typ" value={key} checked={typ === key} onChange={() => setTyp(key)} />
            <span>{LEAD_TYPES[key].label}</span>
          </label>
        ))}
      </fieldset>

      <div className={styles.pair}>
        <label>
          <span>Jméno</span>
          <input name="jmeno" autoComplete="name" required minLength={2} maxLength={80} {...invalid("jmeno")} />
        </label>
        <label>
          <span>E-mail</span>
          <input name="email" type="email" autoComplete="email" required maxLength={160} {...invalid("email")} />
        </label>
      </div>

      <label>
        <span>Zpráva</span>
        <small id="poptavka-hint">{LEAD_TYPES[typ].hint}</small>
        <textarea name="zprava" rows={6} required minLength={10} maxLength={4000} aria-describedby="poptavka-hint" {...invalid("zprava")} />
      </label>

      <label className={styles.trap} aria-hidden="true">
        Toto pole nevyplňujte
        <input name="firma_web" tabIndex={-1} autoComplete="off" />
      </label>

      {status.state === "error" ? (
        <p className={styles.error} id="poptavka-chyba" role="alert">
          {status.message} {field ? null : <a href={status.href}>Poslat e-mailem</a>}
        </p>
      ) : null}

      <div className={styles.submit}>
        <button type="submit" disabled={status.state === "sending"}>
          {status.state === "sending" ? "Odesílám…" : mode === "mailto" ? "Připravit e-mail" : "Odeslat"}
        </button>
        <p>
          Údaje použiju jen k odpovědi. <Link href="/ochrana-osobnich-udaju">Ochrana osobních údajů</Link>
        </p>
      </div>
      <noscript>Formulář potřebuje JavaScript. Napište mi prosím na {LEAD_EMAIL}.</noscript>
    </form>
  );
}
