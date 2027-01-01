import type { ReactNode } from "react";

/**
 * Hlavní sdělení úvodu. Platí to, které je v ACTIVE_MESSAGE.
 * V náhledu (ne na ostré adrese) jde vyzkoušet i ostatní: /?sdeleni=obchod, /?sdeleni=vyzkousejte
 */
export type Message = { title: ReactNode; body: string };

export const MESSAGES = {
  reseni: {
    title: (
      <>
        Řeknete mi problém. Postavím <em>řešení.</em>
      </>
    ),
    body: "Navrhuji a stavím weby, webové aplikace a automatizace. Dřív jsem prodával, vedl pobočku a podnikal. Proto se nejdřív ptám, co vám to má přinést, a teprve potom stavím.",
  },
  obchod: {
    title: (
      <>
        Znám to z obchodu. Umím to <em>postavit.</em>
      </>
    ),
    body: "Prošel jsem servisem, přímým prodejem i vedením pobočky. Dnes stavím weby, aplikace a automatizace pro lidi, kteří řeší totéž, co jsem řešil já: zákazníky, čas a peníze.",
  },
  vyzkousejte: {
    title: (
      <>
        Nemusíte si to představovat. <em>Vyzkoušejte</em> si to.
      </>
    ),
    body: "Místo dlouhé prezentace vám ukážu první funkční verzi. Weby, aplikace a automatizace stavím po částech, které si můžete hned proklikat.",
  },
} satisfies Record<string, Message>;

export type MessageKey = keyof typeof MESSAGES;
export const ACTIVE_MESSAGE: MessageKey = "reseni";
export const isMessageKey = (value: unknown): value is MessageKey =>
  typeof value === "string" && Object.hasOwn(MESSAGES, value);
