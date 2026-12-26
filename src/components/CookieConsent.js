"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "kinetic_cookie_consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setVisible(window.localStorage.getItem(STORAGE_KEY) !== "accepted" && window.localStorage.getItem(STORAGE_KEY) !== "rejected");
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  if (!visible) return null;
  const choose = (value) => {
    window.localStorage.setItem(STORAGE_KEY, value);
    window.dispatchEvent(new CustomEvent("kinetic-cookie-consent", { detail: value }));
    setVisible(false);
  };

  return (
    <aside role="dialog" aria-label="Çerez tercihi" className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-2xl border border-zinc-700 bg-zinc-950 p-4 text-zinc-100 shadow-lg sm:inset-x-auto sm:right-5 sm:bottom-5">
      <p className="text-sm font-semibold">Çerez tercihini seç</p>
      <p className="mt-1 text-xs leading-5 text-zinc-300">KineticAI gerekli oturum ve güvenlik işlevleri için sınırlı tarayıcı depolaması kullanır. Reklam çerezleri yalnızca izin verirsen etkinleştirilir.</p>
      <p className="mt-2 text-xs text-zinc-400"><Link className="underline" href="/cerez-politikasi">Çerez politikası</Link> ve <Link className="underline" href="/gizlilik-politikasi">gizlilik politikası</Link></p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => choose("rejected")} className="min-h-10 border border-zinc-600 px-3 text-xs font-medium hover:bg-zinc-800">Yalnızca gerekli</button>
        <button type="button" onClick={() => choose("accepted")} className="min-h-10 bg-white px-3 text-xs font-semibold text-zinc-950 hover:bg-zinc-200">Analitik ve reklam çerezlerine izin ver</button>
      </div>
    </aside>
  );
}
