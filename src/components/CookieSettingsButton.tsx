"use client";

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("tn-open-cookie-settings"))}
    >
      Nastavení cookies
    </button>
  );
}
