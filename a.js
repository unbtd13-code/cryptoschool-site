/* Собственная аналитика CRYPTO SCHOOL: без сторонних сервисов и без куки. Данные идут в бота школы на Fly (https://cryptoschool-oxapay-bot.fly.dev/stats/collect.php), смотреть их — там же, /stats/ (по паролю; cryptoschool.store/stats/ перенаправляет туда).
   Что собираем: открытие страницы, источник и UTM, устройство, язык, время на сайте (только пока вкладка открыта и есть движение), глубину прокрутки,
   до каких блоков дошёл, клики по ссылкам и кнопкам, сделки, которые открыли. IP не сохраняем (только дневной хеш), личных данных нет.
   Не считать себя: откройте сайт один раз со ссылкой ?notrack=1 (вернуть учёт — ?notrack=0). Браузеры с «Do Not Track» не учитываются. */
(function () {
  try {
    var URL_ = "https://cryptoschool-oxapay-bot.fly.dev/stats/collect.php", ls = window.localStorage, q = location.search;
    if (/[?&]notrack=1/.test(q)) ls.setItem("cs_notrack", "1");
    if (/[?&]notrack=0/.test(q)) ls.removeItem("cs_notrack");
    if (ls.getItem("cs_notrack") || navigator.doNotTrack === "1" || navigator.webdriver) return;
    if (/^(localhost|127\.|\[::1\])/.test(location.hostname) && !/[?&]track=1/.test(q)) return;
    var rnd = function () { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-6); };
    var vid = ls.getItem("cs_vid"), isNew = !vid;
    if (!vid) { vid = rnd(); ls.setItem("cs_vid", vid); }
    // сессия: 30 минут без активности — новая
    var ss = null, now = Date.now();
    try { ss = JSON.parse(ls.getItem("cs_s") || "null"); } catch (e) {}
    var fresh = !ss || !ss.id || now - ss.t > 30 * 60 * 1000;
    if (fresh) ss = { id: rnd(), t: now };
    var sid = ss.id;
    var touch = function () { ss.t = Date.now(); try { ls.setItem("cs_s", JSON.stringify(ss)); } catch (e) {} };
    touch();

    var path = location.pathname || "/";
    var send = function (o) {
      o.sid = sid; o.vid = vid; o.p = path;
      var s = JSON.stringify(o);
      try { if (navigator.sendBeacon && navigator.sendBeacon(URL_, new Blob([s], { type: "text/plain" }))) return; } catch (e) {}
      try { fetch(URL_, { method: "POST", body: s, keepalive: true, headers: { "Content-Type": "text/plain" } }); } catch (e) {}
    };
    var qp = function (k) { var m = new RegExp("[?&]" + k + "=([^&#]*)").exec(q); try { return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : ""; } catch (e) { return ""; } };

    // открытие страницы (+ описание посетителя, сервер использует его только при начале сессии)
    send({ t: "pv", nw: fresh && isNew ? 1 : 0, lang: navigator.language || "", tz: (Intl.DateTimeFormat().resolvedOptions() || {}).timeZone || "", sw: screen.width || 0, sh: screen.height || 0,
           ref: document.referrer || "", us: qp("utm_source"), um: qp("utm_medium"), uc: qp("utm_campaign"), sl: (document.documentElement.lang || "").slice(0, 5) });

    // время на сайте и прокрутка: считаем секунды только если вкладка видна и посетитель что-то делал последние 30 с
    var lastAct = Date.now(), active = 0, sent = 0, maxScroll = 0;
    ["mousemove", "scroll", "touchstart", "keydown", "click", "wheel"].forEach(function (e) { addEventListener(e, function () { lastAct = Date.now(); }, { passive: true }); });
    var calc = function () {
      var h = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight), v = (window.scrollY || 0) + innerHeight;
      if (h > 0) maxScroll = Math.max(maxScroll, Math.min(100, Math.round(v / h * 100)));
    };
    addEventListener("scroll", calc, { passive: true }); calc();
    setInterval(function () { if (document.visibilityState === "visible" && Date.now() - lastAct < 30000) active += 1000; }, 1000);
    var beat = function () { calc(); var d = active - sent; sent = active; touch(); send({ t: "hb", a: d, sc: maxScroll }); };
    setInterval(function () { if (document.visibilityState === "visible") beat(); }, 15000);
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") beat(); });
    addEventListener("pagehide", beat);

    // клики по ссылкам и кнопкам
    document.addEventListener("click", function (e) {
      var t = e.target && e.target.closest ? e.target.closest("a,button,summary,[data-link],[role=button]") : null;
      if (!t || t.hasAttribute("data-nt")) return; // data-nt — элементы, о которых сообщает своё событие
      var label = t.getAttribute("data-link") || t.id || t.getAttribute("aria-label") || (t.textContent || "").replace(/\s+/g, " ").trim().slice(0, 40) || t.tagName.toLowerCase();
      var href = t.getAttribute("href") || "", x = "";
      if (/^https?:\/\//i.test(href)) x = href.replace(/[?#].*$/, "").slice(0, 120);
      else if (href.charAt(0) === "#") x = href;
      var sec = t.closest("section[id]");
      send({ t: "ck", l: label, x: x, s: sec ? sec.id : "" });
    }, true);

    // до каких блоков дошёл (блок пересёк середину экрана); проверяем при прокрутке не чаще раза в 300 мс
    var seen = {}, secT = 0;
    var checkSec = function () {
      secT = 0;
      [].forEach.call(document.querySelectorAll("section[id]"), function (s) {
        if (seen[s.id]) return;
        var r = s.getBoundingClientRect();
        if (r.height > 0 && r.top < innerHeight * 0.6 && r.bottom > innerHeight * 0.4) { seen[s.id] = 1; send({ t: "sec", l: s.id }); }
      });
    };
    addEventListener("scroll", function () { if (!secT) secT = setTimeout(checkSec, 300); }, { passive: true });
    setTimeout(checkSec, 1200);
    // язык сайта
    document.addEventListener("change", function (e) { var s = e.target; if (s && s.closest && s.closest(".lang-switch")) send({ t: "ev", l: "lang_change", x: String(s.value || "").slice(0, 8) }); });
    // свои события страницы: window.dispatchEvent(new CustomEvent("cs:track", {detail: {l: "trade_open", x: "BTCUSDT"}}))
    addEventListener("cs:track", function (e) { var d = e.detail || {}; send({ t: "ev", l: String(d.l || "").slice(0, 60), x: String(d.x || "").slice(0, 140) }); });
  } catch (e) { /* аналитика не должна ломать сайт */ }
})();
