import { r as B, j as n } from "./dash-entry-FlI7fUkx.js";
import { sortRows as M, initialFocus as R, BarChart as T } from "./bar-DEQVpXdp.js";
const F = { useGrouping: "min2" }, m = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 1,
  ...F
}), D = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 1,
  signDisplay: "exceptZero",
  ...F
}), I = {
  light: { positive: "#108E26", negative: "#E31227", secondary: "#485056B0" },
  dark: { positive: "#24B23E", negative: "#FF3D51", secondary: "#D5DFE69E" }
};
function C({
  settings: r,
  props: o
}) {
  var w;
  const y = (w = o.series[0]) == null ? void 0 : w.key, l = M(o.data, y, o.sort ?? "none"), [d, E] = B.useState(), v = r.barData + r.barSort, h = o.focus ?? "none", S = h === "none" ? l.length - 1 : R(l, y, h), g = d && d.source === v && d.index < l.length ? d.index : S, x = l[g], A = l[g - 1], f = I[r.theme], c = "млн ₽", a = (e, t = x) => typeof (t == null ? void 0 : t[e]) == "number" ? t[e] : void 0, p = (e) => {
    const t = a(e), i = a(e, A);
    if (!(t == null || i == null || i === 0))
      return (t - i) / Math.abs(i) * 100;
  };
  let s = [], u = "";
  if (r.barData === "structure") {
    const e = o.series.reduce((t, i) => t + (a(i.key) ?? 0), 0);
    u = "Доля", s = o.series.map((t) => ({
      name: t.label,
      value: m.format(a(t.key) ?? 0) + " " + c,
      note: e ? Math.round((a(t.key) ?? 0) / e * 100) + "%" : ""
    })), s.push({ name: "Итого", value: m.format(e) + " " + c });
  } else {
    const e = a("actual"), t = a("plan");
    u = r.barData === "monthly" ? "К прошлому месяцу" : "", s = [
      { name: "Факт", value: e == null ? "нет данных" : m.format(e) + " " + c, note: p("actual") },
      { name: "План", value: t == null ? "нет данных" : m.format(t) + " " + c, note: p("plan") }
    ], e != null && t != null && (s.push({
      name: "Отклонение от плана",
      value: D.format(e - t) + " " + c
    }), t !== 0 && s.push({
      name: "Исполнение плана",
      value: Math.round(e / t * 100) + "%"
    }));
  }
  const j = {
    height: 32,
    padding: "0 6px",
    fontSize: 14
  }, k = {
    ...j,
    textAlign: "right",
    fontVariantNumeric: "tabular-nums",
    paddingLeft: 16,
    whiteSpace: "nowrap"
  }, b = {
    height: 33,
    padding: "0 6px",
    fontSize: 12,
    fontWeight: 600,
    color: f.secondary,
    textAlign: "left",
    background: "none",
    border: "none"
  };
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx(
      T,
      {
        ...o,
        selectedIndex: h === "none" ? void 0 : g,
        onSelect: (e, t) => E({ source: v, index: t })
      }
    ),
    r.barTable && x && /* @__PURE__ */ n.jsxs(
      "table",
      {
        "aria-live": "polite",
        style: {
          width: "100%",
          borderCollapse: "collapse",
          marginTop: 16,
          color: "var(--ink)"
        },
        children: [
          /* @__PURE__ */ n.jsx("thead", { style: { background: "none" }, children: /* @__PURE__ */ n.jsxs("tr", { children: [
            /* @__PURE__ */ n.jsx("th", { style: b, children: String(x[o.categoryKey]) }),
            /* @__PURE__ */ n.jsx("th", { style: { ...b, textAlign: "right" }, children: "Значение" }),
            u && /* @__PURE__ */ n.jsx("th", { style: { ...b, textAlign: "right" }, children: u })
          ] }) }),
          /* @__PURE__ */ n.jsx("tbody", { children: s.map((e) => /* @__PURE__ */ n.jsxs("tr", { children: [
            /* @__PURE__ */ n.jsx("td", { style: j, children: e.name }),
            /* @__PURE__ */ n.jsx("td", { style: k, children: e.value }),
            u && /* @__PURE__ */ n.jsx(
              "td",
              {
                style: {
                  ...k,
                  color: typeof e.note == "number" ? e.note >= 0 ? f.positive : f.negative : void 0
                },
                children: typeof e.note == "number" ? D.format(Math.round(e.note)) + "%" : e.note ?? ""
              }
            )
          ] }, e.name)) })
        ]
      }
    )
  ] });
}
export {
  C as default
};
