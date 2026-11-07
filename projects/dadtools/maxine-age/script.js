const fonts = [
  "Data70.woff2",
  "Hershey-Futural-40.woff",
  "NIS-JTC-Win-M9-Condensed.woff2",
  "OldLondon.woff2",
  "texgyreschola-italic.woff2",
  "unison-pro-bold.woff"
];

function pickFont() {
  const file = fonts[Math.floor(Math.random() * fonts.length)];
  const format = file.slice(file.lastIndexOf(".") + 1);
  const style = document.createElement("style");
  style.textContent =
    '@font-face{font-family:"Age Face";src:url("fonts/' +
    encodeURIComponent(file) +
    '") format("' + format +
    '");font-weight:400;font-style:normal;font-display:swap;}';
  document.head.appendChild(style);
}

pickFont();

const birth = new Date(2026, 8, 26);

function unit(count, singular, plural) {
  return count + "\u00a0" + (count === 1 ? singular : plural);
}

function onDay(year, monthIndex, day) {
  const last = new Date(year, monthIndex + 1, 0).getDate();
  return new Date(year, monthIndex, Math.min(day, last));
}

function daysBetween(start, end) {
  return Math.round((end - start) / 86400000);
}

function ageLine(parts) {
  return parts.join(", ") + "\u00a0old";
}

function completedMonths(today) {
  let months = 0;
  let mark = birth;
  for (;;) {
    const next = onDay(birth.getFullYear(), birth.getMonth() + months + 1, birth.getDate());
    if (next > today) break;
    months += 1;
    mark = next;
  }
  return { months: months, mark: mark };
}

function ageText(now) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (today < birth) return ageLine([unit(0, "day", "days")]);

  const passed = completedMonths(today);
  const months = passed.months;
  const into = daysBetween(passed.mark, today);

  if (months < 3) {
    const days = daysBetween(birth, today);
    const weeks = Math.floor(days / 7);
    const weekDays = days % 7;
    if (!weeks) return ageLine([unit(days, "day", "days")]);
    const parts = [unit(weeks, "week", "weeks")];
    if (weekDays) parts.push(unit(weekDays, "day", "days"));
    return ageLine(parts);
  }

  if (months < 24) {
    const weeks = Math.floor(into / 7);
    if (weeks >= 4) {
      const next = months + 1;
      if (next >= 24 && next % 12 === 0) return "almost\u00a0" + unit(next / 12, "year", "years") + "\u00a0old";
      return "almost\u00a0" + unit(next, "month", "months") + "\u00a0old";
    }
    const parts = [unit(months, "month", "months")];
    if (weeks) parts.push(unit(weeks, "week", "weeks"));
    return ageLine(parts);
  }

  const years = Math.floor(months / 12);
  const remMonths = months % 12;
  const parts = [unit(years, "year", "years")];
  if (remMonths) parts.push(unit(remMonths, "month", "months"));
  return ageLine(parts);
}

function render() {
  document.getElementById("age").textContent = ageText(new Date());
}

function scheduleNextDay() {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  setTimeout(function () {
    render();
    scheduleNextDay();
  }, next - now + 1000);
}

render();
scheduleNextDay();
