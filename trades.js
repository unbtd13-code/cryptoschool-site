/* ================================================================
   РЕАЛЬНЫЕ СДЕЛКИ КОМАНДЫ — скриншоты с биржи в блоке «Сделки» (бывший блок отзывов)
   ================================================================
   Как добавить сделку: положите скриншот в папку trades/ (JPG, высота ~800 px) и допишите строку в конец списка:
     { src: "trades/t24.jpg", w: ширина, h: высота, alt: "BTCUSDT, шорт 10x, Bybit", date: "05.10.2026", loss: false }
   date: "дд.мм.гггг", time: "чч:мм", ts: <мс UTC> — дата и время сделки по UTC+7 (плашка на карточке; по ts кольцо берёт самые свежие). У Bybit на скриншоте времени нет: у них пока стоит момент отправки скриншота — впишите реальное время закрытия.
   srcEn / wEn / hEn — та же картинка с подписями на английском (для английского сайта). Нет srcEn — на английском сайте сделка не показывается.
   loss: true — у карточки красная рамка (убыточная сделка). Убыточные сделки показываем тоже.
   Перед публикацией ЗАКРЫВАЙТЕ на скриншоте реферальный код, QR-код и ID счёта. Показывайте только закрытые сделки.
   Если список пуст, блок показывает карточки «Как устроен курс» (или отзывы учеников — см. reviews.js).
   ================================================================ */
window.TRADES = [
  {src: "trades/t01.jpg", w: 870, h: 800, alt: "MUBARAKUSDT, лонг 20x, MEXC", date: "05.10.2026", time: "13:30", ts: 1791181800000, loss: false},
  {src: "trades/t02.jpg", w: 717, h: 800, alt: "SUIUSDT, шорт 15x, Bybit", srcEn: "trades/t02-en.jpg", wEn: 721, hEn: 800, date: "05.10.2026", loss: false},
  {src: "trades/t03.jpg", w: 715, h: 800, alt: "WLDUSDT, шорт 15x, Bybit", srcEn: "trades/t03-en.jpg", wEn: 717, hEn: 800, date: "05.10.2026", loss: true},
  {src: "trades/t04.jpg", w: 870, h: 800, alt: "BEAMXUSDT, шорт 20x, MEXC", srcEn: "trades/t04-en.jpg", wEn: 870, hEn: 800, date: "05.10.2026", time: "06:31", ts: 1791156660000, loss: false},
  {src: "trades/t05.jpg", w: 717, h: 800, alt: "MAGICUSDT, шорт 10x, Bybit", srcEn: "trades/t05-en.jpg", wEn: 721, hEn: 800, date: "05.10.2026", loss: false},
  {src: "trades/t06.jpg", w: 870, h: 800, alt: "NEARUSDT, лонг 20x, MEXC", date: "05.10.2026", time: "16:16", ts: 1791191760000, loss: false},
  {src: "trades/t07.jpg", w: 870, h: 800, alt: "AKTUSDT, шорт 20x, MEXC", srcEn: "trades/t07-en.jpg", wEn: 870, hEn: 800, date: "05.10.2026", time: "05:35", ts: 1791153300000, loss: true},
  {src: "trades/t08.jpg", w: 717, h: 800, alt: "STRKUSDT, шорт 10x, Bybit", srcEn: "trades/t08-en.jpg", wEn: 721, hEn: 800, date: "05.10.2026", loss: false},
  {src: "trades/t09.jpg", w: 717, h: 800, alt: "ETHUSDT, шорт 25x, Bybit", srcEn: "trades/t09-en.jpg", wEn: 721, hEn: 800, date: "05.10.2026", loss: false},
  {src: "trades/t10.jpg", w: 715, h: 800, alt: "MUBARAKUSDT, шорт 10x, Bybit", srcEn: "trades/t10-en.jpg", wEn: 717, hEn: 800, date: "05.10.2026", loss: false},
  {src: "trades/t11.jpg", w: 870, h: 800, alt: "KSMUSDT, шорт 20x, MEXC", srcEn: "trades/t11-en.jpg", wEn: 870, hEn: 800, date: "04.10.2026", time: "15:13", ts: 1791101580000, loss: false},
  {src: "trades/t12.jpg", w: 715, h: 800, alt: "WLDUSDT, лонг 15x, Bybit", srcEn: "trades/t12-en.jpg", wEn: 717, hEn: 800, date: "05.10.2026", loss: true},
  {src: "trades/t13.jpg", w: 717, h: 800, alt: "BTWUSDT, лонг 10x, Bybit", srcEn: "trades/t13-en.jpg", wEn: 721, hEn: 800, date: "05.10.2026", loss: false},
  {src: "trades/t14.jpg", w: 717, h: 800, alt: "PUMPFUNUSDT, лонг 25x, Bybit", srcEn: "trades/t14-en.jpg", wEn: 721, hEn: 800, date: "05.10.2026", loss: false},
  {src: "trades/t15.jpg", w: 870, h: 800, alt: "AKTUSDT, лонг 20x, MEXC", srcEn: "trades/t15-en.jpg", wEn: 870, hEn: 800, date: "05.10.2026", time: "05:46", ts: 1791153960000, loss: false},
  {src: "trades/t16.jpg", w: 717, h: 800, alt: "BTWUSDT, лонг 10x, Bybit", srcEn: "trades/t16-en.jpg", wEn: 721, hEn: 800, date: "05.10.2026", loss: false},
  {src: "trades/t17.jpg", w: 717, h: 800, alt: "NEARUSDT, шорт 15x, Bybit", srcEn: "trades/t17-en.jpg", wEn: 721, hEn: 800, date: "05.10.2026", loss: false},
  {src: "trades/t18.jpg", w: 715, h: 800, alt: "MUBARAKUSDT, шорт 10x, Bybit", srcEn: "trades/t18-en.jpg", wEn: 717, hEn: 800, date: "05.10.2026", loss: false},
  {src: "trades/t19.jpg", w: 717, h: 800, alt: "ETHUSDT, шорт 10x, Bybit", srcEn: "trades/t19-en.jpg", wEn: 721, hEn: 800, date: "05.10.2026", loss: false},
  {src: "trades/t20.jpg", w: 717, h: 800, alt: "BTWUSDT, шорт 10x, Bybit", srcEn: "trades/t20-en.jpg", wEn: 721, hEn: 800, date: "05.10.2026", loss: false},
  {src: "trades/t21.jpg", w: 717, h: 800, alt: "SOLUSDT, лонг 10x, Bybit", srcEn: "trades/t21-en.jpg", wEn: 721, hEn: 800, date: "05.10.2026", loss: false},
  {src: "trades/t22.jpg", w: 717, h: 800, alt: "BTCUSDT, шорт 25x, Bybit", srcEn: "trades/t22-en.jpg", wEn: 721, hEn: 800, date: "05.10.2026", loss: false},
  {src: "trades/t23.jpg", w: 717, h: 800, alt: "ETHUSDT, шорт 10x, Bybit", srcEn: "trades/t23-en.jpg", wEn: 721, hEn: 800, date: "05.10.2026", loss: false}
];
