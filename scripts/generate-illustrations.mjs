import { mkdirSync, writeFileSync } from "node:fs";
// Original Lux artwork. Deliberately flat, with one upper-left highlight and cast ellipses.
const c = {
  ink: "#101010",
  green: "#0B3B2E",
  yellow: "#FFDD00",
  paper: "#FFFDF7",
  rose: "#FFD3D9",
  ice: "#CFE4FA",
};
const ellipse =
  '<ellipse cx="400" cy="535" rx="290" ry="30" fill="#101010" opacity=".12"/>';
function bottle(x, y, s = 1, fill = c.green) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M35 0H75V78L102 115V340Q102 360 82 360H28Q8 360 8 340V115L35 78Z" fill="${fill}" stroke="#101010" stroke-width="5" stroke-linejoin="round"/><path d="M35 0H75V25H35Z" fill="#FFDD00" stroke="#101010" stroke-width="5"/><path d="M23 143H87V263H23Z" fill="#FFFDF7"/><path d="M38 157V243" stroke="${fill}" stroke-width="8"/><path d="M30 105L20 126V320" stroke="#FFFFFF" stroke-width="8" opacity=".3"/><path d="M54 183H77M54 201H77M54 219H70" stroke="#101010" stroke-width="4"/></g>`;
}
function glass(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0H120L104 130H16Z" fill="#CFE4FA" stroke="#101010" stroke-width="5"/><path d="M11 49H109L100 117H20Z" fill="#FFDD00"/><path d="M28 60L52 53L62 83L35 89ZM71 69L95 61L96 92L72 97Z" fill="#FFFDF7"/><path d="M22 8L19 37" stroke="#FFFDF7" stroke-width="7"/></g>`;
}
function crate(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">${bottle(5, -135, 0.65)}${bottle(88, -155, 0.7)}${bottle(175, -130, 0.65)}<rect x="0" y="0" width="270" height="170" rx="12" fill="#FFDD00" stroke="#101010" stroke-width="6"/><path d="M0 45H270M0 115H270M45 46V114M105 46V114M165 46V114M225 46V114" stroke="#101010" stroke-width="6"/><rect x="91" y="130" width="88" height="18" rx="9" fill="#101010"/></g>`;
}
function gate() {
  return '<path d="M40 520V240H120V520M120 520V290H650V520M650 520V240H730V520" fill="#F6E7C4"/><path d="M142 519V310H628V519" fill="#0B3B2E"/><path d="M165 328V510M215 328V510M265 328V510M315 328V510M365 328V510M415 328V510M465 328V510M515 328V510M565 328V510M615 328V510M145 385H628M145 465H628" stroke="#FFFDF7" stroke-width="6"/><path d="M70 240V90H270V275M42 90L170 20L300 90" fill="#0E7A57"/><path d="M100 123H150V180H100ZM190 123H240V180H190Z" fill="#FFDD00"/>';
}
const branches =
  '<path d="M700 280Q650 170 725 35" stroke="#0B3B2E" stroke-width="13"/><g fill="#0B3B2E"><ellipse cx="682" cy="77" rx="45" ry="20" transform="rotate(30 682 77)"/><ellipse cx="747" cy="113" rx="45" ry="20" transform="rotate(-35 747 113)"/><ellipse cx="675" cy="162" rx="45" ry="20" transform="rotate(30 675 162)"/><ellipse cx="724" cy="215" rx="45" ry="20" transform="rotate(-35 724 215)"/></g>';
const phone =
  '<g transform="rotate(-8 400 300)"><rect x="260" y="55" width="260" height="470" rx="35" fill="#101010"/><rect x="275" y="72" width="230" height="432" rx="24" fill="#FFFDF7"/><rect x="335" y="85" width="110" height="17" rx="8" fill="#101010"/><rect x="295" y="130" width="190" height="85" rx="12" fill="#FFDD00"/><rect x="295" y="240" width="85" height="115" rx="12" fill="#CFE4FA"/><rect x="395" y="240" width="85" height="115" rx="12" fill="#FFD3D9"/><rect x="295" y="380" width="190" height="50" rx="25" fill="#0B3B2E"/></g>';
const moped =
  '<g stroke="#101010" stroke-width="6" stroke-linejoin="round"><circle cx="235" cy="470" r="65" fill="#101010"/><circle cx="580" cy="470" r="65" fill="#101010"/><circle cx="235" cy="470" r="31" fill="#FFFDF7"/><circle cx="580" cy="470" r="31" fill="#FFFDF7"/><path d="M230 445L300 305H460L490 220H540L590 440H510L460 470H310Z" fill="#FFDD00"/><path d="M310 305H440" stroke-width="28"/><path d="M490 220L465 160H520" fill="none"/><rect x="255" y="175" width="170" height="120" rx="10" fill="#0B3B2E"/><path d="M278 195H403M278 220H403" stroke="#FFFDF7"/></g>';
const art = {
  "hero-gate":
    gate() +
    branches +
    crate(230, 365, 0.85) +
    bottle(520, 160, 1) +
    glass(610, 400, 0.75),
  "cat-beer": crate(195, 305, 1.5),
  "cat-wine":
    bottle(240, 75, 1.25, c.green) +
    '<path d="M470 270H600V350Q595 405 535 405Q475 405 470 350ZM535 405V520M495 520H575" fill="#FFD3D9" stroke="#101010" stroke-width="5"/>',
  "cat-spirits": bottle(235, 100, 1.2, c.green) + glass(470, 350, 1.2),
  "cat-mixers":
    '<g stroke="#101010" stroke-width="5"><rect x="180" y="180" width="180" height="340" rx="35" fill="#0B3B2E"/><rect x="390" y="130" width="180" height="390" rx="35" fill="#FFDD00"/><path d="M180 240H360V430H180Z" fill="#FFFDF7"/><path d="M390 220H570V420H390Z" fill="#FFFDF7"/><path d="M220 200H320M430 155H530"/></g>',
  "cat-ice":
    '<path d="M165 220H635L585 520H215Z" fill="#0B3B2E" stroke="#101010" stroke-width="6"/><path d="M190 220Q400 -50 610 220" fill="none" stroke="#101010" stroke-width="14"/><path d="M220 225L270 175L330 215L290 280ZM350 200L410 160L470 210L410 270ZM490 225L540 180L590 225L535 280Z" fill="#CFE4FA" stroke="#101010" stroke-width="4"/><path d="M250 330H550" stroke="#FFDD00" stroke-width="20"/>',
  "cat-snacks":
    '<path d="M200 120H495L535 520H160Z" fill="#FFDD00" stroke="#101010" stroke-width="6"/><path d="M190 180H503M173 455H527" stroke="#101010" stroke-width="8"/><ellipse cx="350" cy="320" rx="100" ry="80" fill="#FFFDF7"/><path d="M310 280L370 300L350 350L290 320ZM370 320L415 300L430 350L380 380Z" fill="#FFD3D9" stroke="#101010" stroke-width="4"/>',
  "step-phone": phone,
  "step-pick": crate(200, 320, 1.4),
  "step-route": moped,
  "step-gate": gate() + bottle(380, 190, 0.8),
  "partner-shop":
    '<path d="M150 200H650V520H150Z" fill="#F6E7C4"/><path d="M120 200L160 110H640L680 200Z" fill="#0B3B2E"/><path d="M180 110L160 200M260 110L250 200M340 110L340 200M420 110L430 200M500 110L520 200M580 110L610 200" stroke="#FFDD00" stroke-width="35"/><path d="M190 270H400V440H190ZM455 270H600V520H455Z" fill="#0B3B2E"/>' +
    bottle(255, 290, 0.35),
  "partner-deliver": moped,
  "partner-earnings":
    '<g transform="rotate(-10 400 300)"><rect x="140" y="180" width="510" height="280" rx="20" fill="#0B3B2E" stroke="#101010" stroke-width="6"/><rect x="175" y="212" width="440" height="216" rx="20" fill="#CFEBDD"/><ellipse cx="400" cy="320" rx="80" ry="85" fill="#FFDD00"/><path d="M400 260V380M435 280H385Q355 280 360 310Q360 330 400 330Q445 330 440 355Q440 375 365 365" stroke="#101010" stroke-width="10" fill="none"/></g>',
  "app-picnic": phone + bottle(125, 210, 0.85) + glass(545, 390, 1.05),
  coverage:
    '<path d="M0 100L800 230M60 600L360 0M800 540L0 330M700 0L480 600" stroke="#F6E7C4" stroke-width="55"/><path d="M60 600L360 0M800 540L0 330" stroke="#101010" stroke-width="3" stroke-dasharray="10 12"/><path d="M395 140C285 140 275 280 395 400C515 280 505 140 395 140Z" fill="#FFDD00" stroke="#101010" stroke-width="6"/><circle cx="395" cy="236" r="38" fill="#0B3B2E"/>',
  clouds:
    '<path d="M80 310Q20 200 160 180Q140 60 290 100Q380 -10 470 130Q620 90 620 220Q790 200 730 330Z" fill="#F6E7C4"/>' +
    branches,
  clink:
    glass(175, 275, 1.3) +
    glass(440, 240, 1.3) +
    '<path d="M360 130L375 190M415 120L400 185M450 165L430 195" stroke="#101010" stroke-width="9" stroke-linecap="round"/>',
  "edge-closed":
    '<rect x="160" y="150" width="480" height="300" rx="25" fill="#F6E7C4" stroke="#101010" stroke-width="6"/><path d="M240 150L320 50H480L560 150" fill="none" stroke="#101010" stroke-width="8"/><path d="M260 270H540M290 330H510" stroke="#0B3B2E" stroke-width="22"/>',
};
mkdirSync("public/ill", { recursive: true });
for (const [name, body] of Object.entries(art))
  writeFileSync(
    `public/ill/ill-${name}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">${ellipse}${body}</svg>`,
  );
console.log(`Generated ${Object.keys(art).length} original SVG compositions.`);
