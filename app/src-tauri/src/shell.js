// Runs in the program's window before the Library's own scripts (build 973).
(function () {
  if (window.top !== window) return;
  window.__laxerProgram = true;
  const open = u => { try { window.__TAURI__.opener.openUrl(u); } catch (e) {} };
  // links to other sites open in the reader's own browser
  document.addEventListener("click", e => {
    const a = e.target && e.target.closest && e.target.closest("a[href]"); if (!a) return;
    const u = a.href || ""; if (/^(https?:|mailto:)/i.test(u) && !u.startsWith(location.origin)) { e.preventDefault(); e.stopPropagation(); open(u); }
  }, true);
  const wo = window.open; window.open = function (u) { if (u && /^(https?:|mailto:)/i.test(String(u))) { open(String(u)); return null; } return wo.apply(window, arguments); };
  // once a day: is a newer build out on the website?
  const SITE = "https://christopherlaxer.github.io/library/", DL = "https://github.com/christopherlaxer/library/releases/latest/download/Laxers-Library-Setup.exe", K = "laxer-program-checked";
  const mine = () => { const s = document.querySelector(".colophon span"); const m = s && s.textContent.match(/Build (\d+)/); return m ? +m[1] : 0; };
  const check = async () => {
    try { const last = +(localStorage.getItem(K) || 0); if (Date.now() - last < 20 * 3600 * 1000) return; } catch (e) {}
    let v = null; try { v = await (await fetch(SITE + "version.json", { cache: "no-store" })).json(); } catch (e) { return; }
    try { localStorage.setItem(K, String(Date.now())); } catch (e) {}
    const have = mine(); if (!v || !v.build || !have || v.build <= have) return;
    const bar = document.createElement("div"); bar.id = "lxupdate"; bar.setAttribute("role", "status");
    bar.style.cssText = "position:fixed;left:50%;bottom:max(14px,env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:99999;display:flex;gap:.8rem;align-items:center;flex-wrap:wrap;justify-content:center;max-width:calc(100vw - 32px);padding:.6rem 1rem;border:1px solid #c9a45c;border-radius:12px;background:#0f1530f2;color:#f0e2bd;font:16px/1.35 'EB Garamond',Georgia,serif;box-shadow:0 8px 30px #000a";
    const t = document.createElement("span"); t.textContent = "A newer build of the Library is out (Build " + v.build + ").";
    const b = document.createElement("button"); b.type = "button"; b.textContent = "Download it"; b.style.cssText = "min-height:40px;padding:0 1rem;border-radius:999px;border:1px solid #c9a45c;background:#c9a45c22;color:#f0e2bd;font:inherit;cursor:pointer";
    const x = document.createElement("button"); x.type = "button"; x.textContent = "Later"; x.style.cssText = b.style.cssText + ";border-color:#c9a45c66;background:none";
    b.addEventListener("click", () => { open(DL); bar.remove(); }); x.addEventListener("click", () => bar.remove());
    bar.append(t, b, x); document.body.append(bar); };
  window.addEventListener("load", () => setTimeout(check, 4000));
})();
