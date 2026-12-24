/* @ds-bundle: {"format":3,"namespace":"BARZILAIDesignSystem_802218","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"SlideFooter","sourcePath":"components/brand/SlideFooter.jsx"},{"name":"Wordmark","sourcePath":"components/brand/Wordmark.jsx"},{"name":"Card","sourcePath":"components/content/Card.jsx"},{"name":"Kicker","sourcePath":"components/content/Kicker.jsx"},{"name":"Quote","sourcePath":"components/content/Quote.jsx"},{"name":"StatBlock","sourcePath":"components/content/StatBlock.jsx"},{"name":"Tag","sourcePath":"components/content/Tag.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"e2b1a0500121","components/actions/IconButton.jsx":"87f2a19ee345","components/brand/SlideFooter.jsx":"24795cc1022d","components/brand/Wordmark.jsx":"d30c509c80ac","components/content/Card.jsx":"3c62b79d5249","components/content/Kicker.jsx":"b3a7aa6a13b1","components/content/Quote.jsx":"0fe846d9b22b","components/content/StatBlock.jsx":"bb48fac0e110","components/content/Tag.jsx":"05c11d6af4c8","slides/slides.jsx":"6f128cc7ffeb"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.BARZILAIDesignSystem_802218 = window.BARZILAIDesignSystem_802218 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BARZILAI Button — square-precise, monochrome-first, with one decisive
 * red as the primary action. Variants: primary (red), solid (ink),
 * outline, ghost. Sizes: sm / md / lg.
 */
function Button({
  children,
  variant = "primary",
  size = "md",
  iconLeft = null,
  iconRight = null,
  fullWidth = false,
  disabled = false,
  type = "button",
  onClick,
  style,
  ...rest
}) {
  const sizes = {
    sm: {
      fontSize: "0.75rem",
      padding: "8px 16px",
      gap: "8px",
      icon: 15
    },
    md: {
      fontSize: "0.8125rem",
      padding: "12px 24px",
      gap: "10px",
      icon: 17
    },
    lg: {
      fontSize: "0.875rem",
      padding: "16px 34px",
      gap: "12px",
      icon: 19
    }
  };
  const s = sizes[size] || sizes.md;
  const base = {
    display: fullWidth ? "flex" : "inline-flex",
    width: fullWidth ? "100%" : "auto",
    alignItems: "center",
    justifyContent: "center",
    gap: s.gap,
    fontFamily: "var(--font-body)",
    fontWeight: "var(--fw-medium)",
    fontSize: s.fontSize,
    lineHeight: 1,
    letterSpacing: "var(--ls-label)",
    textTransform: "uppercase",
    padding: s.padding,
    borderRadius: "var(--radius-sm)",
    border: "1px solid transparent",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.4 : 1,
    transition: "background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out)",
    WebkitFontSmoothing: "antialiased"
  };
  const variants = {
    primary: {
      background: "var(--bz-red)",
      color: "var(--bz-white)"
    },
    solid: {
      background: "var(--bz-ink)",
      color: "var(--bz-white)"
    },
    outline: {
      background: "transparent",
      color: "currentColor",
      borderColor: "var(--border-strong)"
    },
    ghost: {
      background: "transparent",
      color: "currentColor"
    }
  };
  const hovers = {
    primary: (e, on) => e.currentTarget.style.background = on ? "var(--bz-red-deep)" : "var(--bz-red)",
    solid: (e, on) => e.currentTarget.style.background = on ? "var(--bz-grey-800)" : "var(--bz-ink)",
    outline: (e, on) => e.currentTarget.style.borderColor = on ? "var(--bz-red)" : "var(--border-strong)",
    ghost: (e, on) => e.currentTarget.style.background = on ? "var(--surface-overlay)" : "transparent"
  };
  const handleHover = on => e => {
    if (!disabled) (hovers[variant] || (() => {}))(e, on);
  };
  const handleDown = e => {
    if (!disabled) e.currentTarget.style.transform = "translateY(1px)";
  };
  const handleUp = e => {
    e.currentTarget.style.transform = "translateY(0)";
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: handleHover(true),
    onMouseLeave: e => {
      handleHover(false)(e);
      handleUp(e);
    },
    onMouseDown: handleDown,
    onMouseUp: handleUp,
    style: {
      ...base,
      ...variants[variant],
      ...style
    }
  }, rest), iconLeft ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      width: s.icon,
      height: s.icon
    }
  }, iconLeft) : null, children, iconRight ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      width: s.icon,
      height: s.icon
    }
  }, iconRight) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BARZILAI IconButton — a square icon-only control. Pass a Lucide
 * (or any) SVG node as `children`. Variants mirror Button.
 */
function IconButton({
  children,
  variant = "ghost",
  size = "md",
  disabled = false,
  "aria-label": ariaLabel,
  onClick,
  style,
  ...rest
}) {
  const sizes = {
    sm: 32,
    md: 40,
    lg: 48
  };
  const dim = sizes[size] || sizes.md;
  const variants = {
    primary: {
      background: "var(--bz-red)",
      color: "var(--bz-white)",
      borderColor: "transparent"
    },
    solid: {
      background: "var(--bz-ink)",
      color: "var(--bz-white)",
      borderColor: "transparent"
    },
    outline: {
      background: "transparent",
      color: "currentColor",
      borderColor: "var(--border-strong)"
    },
    ghost: {
      background: "transparent",
      color: "currentColor",
      borderColor: "transparent"
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": ariaLabel,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: e => {
      if (!disabled && (variant === "ghost" || variant === "outline")) e.currentTarget.style.background = "var(--surface-overlay)";
    },
    onMouseLeave: e => {
      if (variant === "ghost" || variant === "outline") e.currentTarget.style.background = "transparent";
    },
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: dim,
      height: dim,
      borderRadius: "var(--radius-sm)",
      border: "1px solid",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.4 : 1,
      transition: "background var(--dur-fast) var(--ease-out)",
      ...variants[variant],
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      width: Math.round(dim * 0.45),
      height: Math.round(dim * 0.45)
    }
  }, children));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/brand/SlideFooter.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BARZILAI SlideFooter — the persistent footer rule on content
 * slides: COMPANY | EXHIBITION YEAR | VIEW LABEL on the left, a page
 * index on the right, divided by a hairline.
 */
function SlideFooter({
  company = "COMPANY NAME",
  exhibition = "EXHIBITION NAME YEAR",
  view = "",
  index = null,
  total = null,
  tone = "dark",
  style,
  ...rest
}) {
  const ink = tone === "light" ? "var(--bz-ink)" : "var(--bz-white)";
  const muted = tone === "light" ? "var(--bz-grey-500)" : "var(--text-muted)";
  const rule = tone === "light" ? "var(--bz-grey-200)" : "var(--border-hairline)";
  const seg = {
    fontSize: "var(--fs-micro)",
    letterSpacing: "var(--ls-label)",
    textTransform: "uppercase"
  };
  const parts = [company, exhibition, view].filter(Boolean);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--space-4)",
      paddingTop: "var(--space-4)",
      borderTop: `1px solid ${rule}`,
      fontFamily: "var(--font-body)",
      color: ink,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)"
    }
  }, parts.map((p, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 ? /*#__PURE__*/React.createElement("span", {
    style: {
      ...seg,
      color: muted
    }
  }, "|") : null, /*#__PURE__*/React.createElement("span", {
    style: {
      ...seg,
      color: i === 0 ? ink : muted,
      fontWeight: i === 0 ? "var(--fw-medium)" : "var(--fw-book)"
    }
  }, p)))), index != null ? /*#__PURE__*/React.createElement("div", {
    style: {
      ...seg,
      color: muted
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--bz-red)",
      fontWeight: "var(--fw-bold)"
    }
  }, String(index).padStart(2, "0")), total != null ? /*#__PURE__*/React.createElement("span", null, " / ", String(total).padStart(2, "0")) : null) : null);
}
Object.assign(__ds_scope, { SlideFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/SlideFooter.jsx", error: String((e && e.message) || e) }); }

// components/brand/Wordmark.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BARZILAI Wordmark — the logotype set in Forza Light with wide
 * tracking. Rendered as live text so it scales and recolors cleanly.
 * Use `tone` to pick white (on dark) or ink (on light).
 */
function Wordmark({
  tone = "white",
  size = 28,
  as: Tag = "span",
  style,
  ...rest
}) {
  const color = tone === "ink" ? "var(--bz-ink)" : tone === "red" ? "var(--bz-red)" : "var(--bz-white)";
  return /*#__PURE__*/React.createElement(Tag, _extends({
    "aria-label": "BARZILAI",
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-light)",
      fontSize: typeof size === "number" ? `${size}px` : size,
      letterSpacing: "var(--ls-wordmark)",
      // wide tracking adds trailing space; pad left to keep it optically centered
      paddingLeft: "var(--ls-wordmark)",
      textTransform: "uppercase",
      color,
      lineHeight: 1,
      whiteSpace: "nowrap",
      display: "inline-block",
      ...style
    }
  }, rest), "BARZILAI");
}
Object.assign(__ds_scope, { Wordmark });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Wordmark.jsx", error: String((e && e.message) || e) }); }

// components/content/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BARZILAI Card — a precise surface defined by hairline rules and
 * generous padding more than by rounding. `tone` flips dark/light;
 * `accent` adds the signature red top rule.
 */
function Card({
  children,
  tone = "light",
  accent = false,
  elevated = false,
  padding = "var(--space-6)",
  style,
  ...rest
}) {
  const tones = {
    light: {
      background: "var(--bz-white)",
      color: "var(--bz-ink)",
      border: "1px solid var(--bz-grey-200)"
    },
    paper: {
      background: "var(--bz-paper)",
      color: "var(--bz-ink)",
      border: "1px solid var(--bz-grey-200)"
    },
    dark: {
      background: "var(--bz-grey-900)",
      color: "var(--bz-white)",
      border: "1px solid var(--border-hairline)"
    },
    ink: {
      background: "var(--bz-black)",
      color: "var(--bz-white)",
      border: "1px solid var(--border-hairline)"
    }
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "relative",
      borderRadius: "var(--radius-md)",
      padding,
      boxShadow: elevated ? "var(--elev-2)" : "none",
      overflow: "hidden",
      ...tones[tone],
      ...style
    }
  }, rest), accent ? /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "var(--border-accent)",
      background: "var(--bz-red)"
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Card.jsx", error: String((e && e.message) || e) }); }

// components/content/Kicker.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BARZILAI Kicker — the signature section opener: a short red tick,
 * a tracked uppercase eyebrow, and (optionally) a heading. Inherits
 * color, so it works on dark or light.
 */
function Kicker({
  label,
  heading = null,
  tick = true,
  align = "left",
  as: Heading = "h2",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      textAlign: align,
      ...style
    }
  }, rest), tick ? /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: "var(--border-accent)",
      background: "var(--bz-red)",
      marginBottom: "var(--space-4)",
      marginLeft: align === "center" ? "auto" : 0,
      marginRight: align === "center" ? "auto" : 0
    }
  }) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "var(--fs-caption)",
      fontWeight: "var(--fw-medium)",
      letterSpacing: "var(--ls-label)",
      textTransform: "uppercase",
      color: "var(--text-muted)"
    }
  }, label), heading ? /*#__PURE__*/React.createElement(Heading, {
    style: {
      margin: "var(--space-3) 0 0",
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-bold)",
      fontSize: "var(--fs-h2)",
      lineHeight: "var(--lh-heading)",
      letterSpacing: "var(--ls-tight)",
      color: "var(--text-strong)"
    }
  }, heading) : null);
}
Object.assign(__ds_scope, { Kicker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Kicker.jsx", error: String((e && e.message) || e) }); }

// components/content/Quote.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BARZILAI Quote — editorial testimonial. Large light-weight italic
 * setting, with a red opening mark, name, and role.
 */
function Quote({
  children,
  author,
  role,
  size = "lg",
  style,
  ...rest
}) {
  const sizes = {
    md: "var(--fs-h3)",
    lg: "var(--fs-h2)",
    xl: "var(--fs-h1)"
  };
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      margin: 0,
      maxWidth: "26em",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-light)",
      fontStyle: "italic",
      fontSize: sizes[size] || sizes.lg,
      lineHeight: "var(--lh-snug)",
      letterSpacing: "var(--ls-tight)",
      color: "var(--text-strong)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--bz-red)",
      fontWeight: "var(--fw-black)",
      marginRight: "0.06em"
    }
  }, "\u201C"), children, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--bz-red)",
      fontWeight: "var(--fw-black)"
    }
  }, "\u201D")), author || role ? /*#__PURE__*/React.createElement("figcaption", {
    style: {
      marginTop: "var(--space-5)",
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: "var(--border-rule)",
      background: "var(--bz-red)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-small)",
      letterSpacing: "var(--ls-caps)",
      textTransform: "uppercase",
      color: "var(--text-body)"
    }
  }, author, role ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-muted)"
    }
  }, author ? "  ·  " : "", role) : null)) : null);
}
Object.assign(__ds_scope, { Quote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Quote.jsx", error: String((e && e.message) || e) }); }

// components/content/StatBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BARZILAI StatBlock — a big standalone proof figure. The unit (e.g.
 * "+", "m²", "%") renders in red. Used in clusters: 25+ years,
 * 250m², 30+ partners.
 */
function StatBlock({
  value,
  unit = "",
  caption,
  size = "lg",
  style,
  ...rest
}) {
  const sizes = {
    sm: "2.25rem",
    md: "3rem",
    lg: "4.25rem",
    xl: "5.5rem"
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-black)",
      fontSize: sizes[size] || sizes.lg,
      lineHeight: "var(--lh-tight)",
      letterSpacing: "var(--ls-display)",
      color: "var(--text-strong)"
    }
  }, value, unit ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--bz-red)"
    }
  }, unit) : null), caption ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-3)",
      fontSize: "var(--fs-caption)",
      fontWeight: "var(--fw-medium)",
      letterSpacing: "var(--ls-caps)",
      textTransform: "uppercase",
      color: "var(--text-muted)"
    }
  }, caption) : null);
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/StatBlock.jsx", error: String((e && e.message) || e) }); }

// components/content/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BARZILAI Tag — a small uppercase tracked label. Doubles as a
 * floor-plan zone marker (with an optional swatch). Tones: red,
 * teal, neutral, outline.
 */
function Tag({
  children,
  tone = "neutral",
  swatch = false,
  style,
  ...rest
}) {
  const tones = {
    red: {
      background: "var(--bz-red)",
      color: "#fff",
      border: "1px solid transparent"
    },
    teal: {
      background: "var(--bz-teal)",
      color: "#fff",
      border: "1px solid transparent"
    },
    neutral: {
      background: "var(--surface-overlay)",
      color: "currentColor",
      border: "1px solid var(--border-hairline)"
    },
    outline: {
      background: "transparent",
      color: "currentColor",
      border: "1px solid var(--border-strong)"
    }
  };
  const swatchColor = {
    red: "var(--bz-red)",
    teal: "var(--bz-teal)",
    neutral: "var(--bz-grey-500)",
    outline: "var(--bz-grey-500)"
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      padding: "5px 10px",
      borderRadius: "var(--radius-xs)",
      fontFamily: "var(--font-body)",
      fontSize: "var(--fs-micro)",
      fontWeight: "var(--fw-medium)",
      letterSpacing: "var(--ls-label)",
      textTransform: "uppercase",
      lineHeight: 1,
      ...tones[tone],
      ...style
    }
  }, rest), swatch ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: 1,
      background: swatchColor[tone]
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Tag.jsx", error: String((e && e.message) || e) }); }

// slides/slides.jsx
try { (() => {
/* global React */
// BARZILAI sample deck slides — composed from the design-system components.
// Each slide renders into a 1280×720 frame. Exported to window for the
// per-slide cards and the interactive index deck.
const DS = window.BARZILAIDesignSystem_802218;
const {
  Wordmark,
  SlideFooter,
  Kicker,
  StatBlock,
  Card,
  Tag,
  Quote,
  Button
} = DS;
const IMG = "../assets/imagery";
const frame = {
  position: "relative",
  width: 1280,
  height: 720,
  overflow: "hidden",
  fontFamily: "var(--font-body)",
  background: "var(--bz-black)",
  color: "var(--bz-white)"
};
const pad = "72px 88px";
function Eyebrow({
  children,
  color = "var(--bz-red)"
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: "var(--fw-medium)",
      letterSpacing: "var(--ls-label)",
      textTransform: "uppercase",
      color
    }
  }, children);
}

/* 1 — Title */
function TitleSlide() {
  return /*#__PURE__*/React.createElement("div", {
    style: frame
  }, /*#__PURE__*/React.createElement("img", {
    src: `${IMG}/stand-allot.png`,
    alt: "",
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      opacity: 0.55
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "linear-gradient(90deg, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.55) 55%, rgba(10,10,10,0.2) 100%)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      padding: pad,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement(Wordmark, {
    tone: "white",
    size: 26
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 56,
      height: 3,
      background: "var(--bz-red)",
      marginBottom: 26
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      letterSpacing: "var(--ls-label)",
      textTransform: "uppercase",
      color: "var(--text-muted)",
      marginBottom: 14
    }
  }, "Design proposal \xB7 MWC 2026"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-black)",
      fontSize: 96,
      lineHeight: 0.92,
      letterSpacing: "var(--ls-display)",
      textTransform: "uppercase"
    }
  }, "ALLOT"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 22,
      fontSize: 18,
      color: "var(--text-body)",
      letterSpacing: "var(--ls-caps)"
    }
  }, "118 m\xB2 \xA0\xB7\xA0 Hall 2 \xA0\xB7\xA0 Barcelona")), /*#__PURE__*/React.createElement(SlideFooter, {
    company: "ALLOT",
    exhibition: "MWC 2026",
    view: "Title",
    index: 1,
    total: 8,
    tone: "dark"
  })));
}

/* 2 — Statement */
function StatementSlide() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...frame,
      background: "var(--bz-black)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      padding: pad,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 56,
      height: 3,
      background: "var(--bz-red)",
      marginBottom: 34
    }
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-black)",
      fontSize: 84,
      lineHeight: 0.95,
      letterSpacing: "var(--ls-display)",
      textTransform: "uppercase",
      maxWidth: 1000
    }
  }, "Ambitious leaders", /*#__PURE__*/React.createElement("br", null), "connected by the", /*#__PURE__*/React.createElement("br", null), "power of ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--bz-red)"
    }
  }, "inspiring"), " creativity")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 88,
      bottom: 56,
      right: 88
    }
  }, /*#__PURE__*/React.createElement(SlideFooter, {
    company: "BARZILAI",
    exhibition: "Exhibition Experts",
    view: "Manifesto",
    index: 2,
    total: 8,
    tone: "dark"
  })));
}

/* 3 — Who we are + stats */
function WhoWeAreSlide() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...frame,
      background: "var(--bz-black)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      padding: pad,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: 56
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 80,
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement(Kicker, {
    label: "Who we are",
    heading: "A global leader in the exhibition arena"
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "6px 0 0",
      fontSize: 19,
      lineHeight: "var(--lh-body)",
      color: "var(--text-body)"
    }
  }, "With over 25 years of experience, BARZILAI Exhibition Experts delivers exceptionally valuable stand experiences worldwide. Passion, authenticity and excellence are at the core of our work.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 72
    }
  }, /*#__PURE__*/React.createElement(StatBlock, {
    value: "25",
    unit: "+",
    caption: "Years"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "30",
    unit: "+",
    caption: "Global partners"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "78",
    caption: "Where we work"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "100s",
    caption: "Projects delivered"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 88,
      bottom: 56,
      right: 88
    }
  }, /*#__PURE__*/React.createElement(SlideFooter, {
    company: "BARZILAI",
    exhibition: "Exhibition Experts",
    view: "Who we are",
    index: 3,
    total: 8,
    tone: "dark"
  })));
}

/* 4 — Services (light) */
function ServicesSlide() {
  const items = [["Project management", "Full-service from planning to on-site execution — flexible, reliable, on time."], ["Creative design", "Bold, strategic 3D and graphic design that brings your brand to life."], ["Global execution", "Worldwide production and logistics with trusted partners and quality control."], ["Clear communication", "Multilingual team, one point of contact, smooth collaboration throughout."]];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...frame,
      background: "var(--bz-white)",
      color: "var(--bz-ink)"
    },
    "data-theme": "light"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      padding: pad,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: 44
    }
  }, /*#__PURE__*/React.createElement(Kicker, {
    label: "What we do",
    heading: "Four disciplines, one turnkey team"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 18
    }
  }, items.map(([t, d], i) => /*#__PURE__*/React.createElement(Card, {
    key: i,
    tone: "light",
    accent: true,
    elevated: true,
    padding: "28px 30px"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-bold)",
      fontSize: 22,
      letterSpacing: "var(--ls-tight)"
    }
  }, t), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "10px 0 0",
      fontSize: 15.5,
      lineHeight: "var(--lh-body)",
      color: "var(--text-body)"
    }
  }, d))))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 88,
      bottom: 56,
      right: 88
    }
  }, /*#__PURE__*/React.createElement(SlideFooter, {
    company: "BARZILAI",
    exhibition: "Exhibition Experts",
    view: "Services",
    index: 4,
    total: 8,
    tone: "light"
  })));
}

/* 5 — Full-bleed render */
function RenderSlide() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...frame
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: `${IMG}/stand-vega.png`,
    alt: "",
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "linear-gradient(0deg, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0) 38%)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 88,
      top: 72
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: "red"
  }, "3D Visual \xB7 Perspective 1")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 88,
      right: 88,
      bottom: 56
    }
  }, /*#__PURE__*/React.createElement(SlideFooter, {
    company: "VEGA",
    exhibition: "RSA 2026",
    view: "3D Visual",
    index: 5,
    total: 8,
    tone: "dark"
  })));
}

/* 6 — Global map */
function GlobalSlide() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...frame,
      background: "var(--bz-white)",
      color: "var(--bz-ink)"
    },
    "data-theme": "light"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      padding: "72px 88px 56px",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement(Kicker, {
    label: "We are global",
    heading: "Proven excellence, anywhere"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: "red",
    swatch: true
  }, "04 Production sites"), /*#__PURE__*/React.createElement(Tag, {
    tone: "teal",
    swatch: true
  }, "06 Strategic partners"), /*#__PURE__*/React.createElement(Tag, {
    tone: "outline"
  }, "78 Where we work"))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: `${IMG}/global-map.png`,
    alt: "World map of BARZILAI sites",
    style: {
      width: "100%",
      maxWidth: 980
    }
  })), /*#__PURE__*/React.createElement(SlideFooter, {
    company: "BARZILAI",
    exhibition: "Exhibition Experts",
    view: "Global reach",
    index: 6,
    total: 8,
    tone: "light"
  })));
}

/* 7 — Quote */
function QuoteSlide() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...frame,
      background: "var(--bz-grey-950)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      padding: pad,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Howmet \xB7 Paris Air Show 2025"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 30
    }
  }, /*#__PURE__*/React.createElement(Quote, {
    size: "xl",
    author: "Patricia Marvaldi",
    role: "Senior Executive, Commercial & Event"
  }, "Barzilai was a major contributor to Howmet Aerospace's success during Paris Air Show 2025."))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 88,
      right: 88,
      bottom: 56
    }
  }, /*#__PURE__*/React.createElement(SlideFooter, {
    company: "BARZILAI",
    exhibition: "Testimonial",
    view: "Howmet",
    index: 7,
    total: 8,
    tone: "dark"
  })));
}

/* 8 — Thank you */
function ThankYouSlide() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...frame,
      background: "var(--bz-black)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      padding: pad,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 56,
      height: 3,
      background: "var(--bz-red)",
      marginBottom: 30
    }
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-black)",
      fontSize: 110,
      lineHeight: 0.9,
      letterSpacing: "var(--ls-display)",
      textTransform: "uppercase"
    }
  }, "Thank", /*#__PURE__*/React.createElement("br", null), "you", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--bz-red)"
    }
  }, "!")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 40,
      display: "flex",
      alignItems: "center",
      gap: 26
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg"
  }, "Get in touch"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      letterSpacing: "var(--ls-caps)",
      color: "var(--text-muted)"
    }
  }, "www.barzilaidesign.com"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      right: 88,
      bottom: 56
    }
  }, /*#__PURE__*/React.createElement(Wordmark, {
    tone: "white",
    size: 22
  })));
}
window.BZSlides = {
  TitleSlide,
  StatementSlide,
  WhoWeAreSlide,
  ServicesSlide,
  RenderSlide,
  GlobalSlide,
  QuoteSlide,
  ThankYouSlide
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "slides/slides.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.SlideFooter = __ds_scope.SlideFooter;

__ds_ns.Wordmark = __ds_scope.Wordmark;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Kicker = __ds_scope.Kicker;

__ds_ns.Quote = __ds_scope.Quote;

__ds_ns.StatBlock = __ds_scope.StatBlock;

__ds_ns.Tag = __ds_scope.Tag;

})();
