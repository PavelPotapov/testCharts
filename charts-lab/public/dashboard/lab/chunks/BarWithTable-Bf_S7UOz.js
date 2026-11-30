import { cE as B, h as M, cF as R, ag as n, cG as T } from "./dash-entry-BlRgNdp5.js";
const D = { useGrouping: "min2" }, h = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 1,
  ...D
}), w = new Intl.NumberFormat("ru-RU", {
  maximumFractionDigits: 1,
  signDisplay: "exceptZero",
  ...D
}), I = {
  light: { positive: "#108E26", negative: "#E31227", secondary: "#485056B0" },
  dark: { positive: "#24B23E", negative: "#FF3D51", secondary: "#D5DFE69E" }
};
function z({
  settings: r,
  props: o
}) {
  var k;
  const y = (k = o.series[0]) == null ? void 0 : k.key, l = B(o.data, y, o.sort ?? "none"), [d, E] = M.useState(), v = r.barData + r.barSort, m = o.focus ?? "none", S = m === "none" ? l.length - 1 : R(l, y, m), g = d && d.source === v && d.index < l.length ? d.index : S, x = l[g], A = l[g - 1], f = I[r.theme], c = "млн ₽", a = (e, t = x) => typeof (t == null ? void 0 : t[e]) == "number" ? t[e] : void 0, p = (e) => {
    const t = a(e), i = a(e, A);
    if (!(t == null || i == null || i === 0))
      return (t - i) / Math.abs(i) * 100;
  };
  let s = [], u = "";
  if (r.barData === "structure") {
    const e = o.series.reduce((t, i) => t + (a(i.key) ?? 0), 0);
    u = "Доля", s = o.series.map((t) => ({
      name: t.label,
      value: h.format(a(t.key) ?? 0) + " " + c,
      note: e ? Math.round((a(t.key) ?? 0) / e * 100) + "%" : ""
    })), s.push({ name: "Итого", value: h.format(e) + " " + c });
  } else {
    const e = a("actual"), t = a("plan");
    u = r.barData === "monthly" ? "К прошлому месяцу" : "", s = [
      { name: "Факт", value: e == null ? "нет данных" : h.format(e) + " " + c, note: p("actual") },
      { name: "План", value: t == null ? "нет данных" : h.format(t) + " " + c, note: p("plan") }
    ], e != null && t != null && (s.push({
      name: "Отклонение от плана",
      value: w.format(e - t) + " " + c
    }), t !== 0 && s.push({
      name: "Исполнение плана",
      value: Math.round(e / t * 100) + "%"
    }));
  }
  const j = {
    height: 32,
    padding: "0 6px",
    fontSize: 14
  }, F = {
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
        selectedIndex: m === "none" ? void 0 : g,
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
            /* @__PURE__ */ n.jsx("td", { style: F, children: e.value }),
            u && /* @__PURE__ */ n.jsx(
              "td",
              {
                style: {
                  ...F,
                  color: typeof e.note == "number" ? e.note >= 0 ? f.positive : f.negative : void 0
                },
                children: typeof e.note == "number" ? w.format(Math.round(e.note)) + "%" : e.note ?? ""
              }
            )
          ] }, e.name)) })
        ]
      }
    )
  ] });
}
export {
  z as default
};
