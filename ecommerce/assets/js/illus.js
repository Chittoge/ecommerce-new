/* =========================================================
   PASARIKA — ilustrasi produk (SVG inline)
   Semua gambar digambar sendiri agar situs tetap ringan,
   tajam di semua layar, dan tidak bergantung pada aset luar.
   ========================================================= */
window.Illustration = (function () {
  'use strict';

  const palettes = [
    { bg1: '#F5EEFF', bg2: '#E2D5FE', accent: '#7C3AED', dark: '#4C1D95', light: '#C4B5FD', ink: '#26124D' },
    { bg1: '#FFF1E9', bg2: '#FFDCC9', accent: '#FF6B35', dark: '#C2410C', light: '#FED7AA', ink: '#4A1D0C' },
    { bg1: '#E9FCF5', bg2: '#C8F6E5', accent: '#0EA372', dark: '#065F46', light: '#6EE7B7', ink: '#053B2C' },
    { bg1: '#EAF4FF', bg2: '#CFE7FF', accent: '#3B82F6', dark: '#1D4ED8', light: '#BFDBFE', ink: '#0B2A5B' },
    { bg1: '#FFF8E6', bg2: '#FFEBB8', accent: '#F59E0B', dark: '#B45309', light: '#FDE68A', ink: '#4A2A04' },
    { bg1: '#FFF0F6', bg2: '#FFD6E7', accent: '#EC4899', dark: '#BE185D', light: '#FBCFE8', ink: '#4C0B2B' },
    { bg1: '#F1F5F9', bg2: '#DDE5EF', accent: '#64748B', dark: '#334155', light: '#CBD5E1', ink: '#0F172A' },
    { bg1: '#E8FAFB', bg2: '#C8F2F4', accent: '#0EA5A4', dark: '#0F766E', light: '#99F6E4', ink: '#053B3A' }
  ];

  const types = {
    headphone: function (p) {
      return '' +
        '<path d="M132 210a68 68 0 0 1 136 0" fill="none" stroke="' + p.dark + '" stroke-width="17" stroke-linecap="round"/>' +
        '<path d="M143 205a57 57 0 0 1 114 0" fill="none" stroke="' + p.light + '" stroke-width="5" stroke-linecap="round" opacity=".55"/>' +
        '<rect x="94" y="180" width="60" height="110" rx="29" fill="' + p.accent + '"/>' +
        '<rect x="246" y="180" width="60" height="110" rx="29" fill="' + p.accent + '"/>' +
        '<rect x="110" y="197" width="28" height="76" rx="14" fill="' + p.light + '" opacity=".75"/>' +
        '<rect x="262" y="197" width="28" height="76" rx="14" fill="' + p.light + '" opacity=".75"/>' +
        '<circle cx="124" cy="238" r="5" fill="#fff" opacity=".65"/>' +
        '<circle cx="276" cy="238" r="5" fill="#fff" opacity=".65"/>';
    },

    earbuds: function (p) {
      return '' +
        '<rect x="124" y="184" width="152" height="132" rx="46" fill="' + p.accent + '"/>' +
        '<path d="M134 238h132" stroke="' + p.dark + '" stroke-width="4" opacity=".22"/>' +
        '<rect x="152" y="206" width="96" height="10" rx="5" fill="#fff" opacity=".32"/>' +
        '<circle cx="162" cy="146" r="27" fill="' + p.dark + '"/>' +
        '<rect x="151" y="154" width="22" height="62" rx="11" fill="' + p.dark + '"/>' +
        '<circle cx="238" cy="146" r="27" fill="' + p.dark + '"/>' +
        '<rect x="227" y="154" width="22" height="62" rx="11" fill="' + p.dark + '"/>' +
        '<circle cx="162" cy="145" r="11" fill="' + p.light + '" opacity=".6"/>' +
        '<circle cx="238" cy="145" r="11" fill="' + p.light + '" opacity=".6"/>' +
        '<circle cx="200" cy="278" r="5" fill="#fff" opacity=".55"/>';
    },

    camera: function (p) {
      return '' +
        '<rect x="170" y="108" width="60" height="28" rx="9" fill="' + p.dark + '"/>' +
        '<rect x="86" y="130" width="228" height="164" rx="30" fill="' + p.accent + '"/>' +
        '<rect x="104" y="148" width="78" height="24" rx="12" fill="' + p.light + '" opacity=".45"/>' +
        '<circle cx="286" cy="162" r="10" fill="' + p.light + '"/>' +
        '<circle cx="205" cy="214" r="64" fill="' + p.dark + '"/>' +
        '<circle cx="205" cy="214" r="46" fill="' + p.ink + '" opacity=".88"/>' +
        '<circle cx="205" cy="214" r="27" fill="' + p.light + '"/>' +
        '<circle cx="192" cy="198" r="10" fill="#fff" opacity=".7"/>' +
        '<rect x="104" y="258" width="46" height="12" rx="6" fill="' + p.dark + '" opacity=".35"/>';
    },

    sneaker: function (p) {
      return '' +
        '<path d="M72 284h258c14 0 22 9 22 20s-8 20-22 20H94c-14 0-22-9-22-20z" fill="' + p.dark + '"/>' +
        '<rect x="82" y="270" width="252" height="22" rx="11" fill="#fff" opacity=".92"/>' +
        '<path d="M88 272c-2-22 8-36 30-44l58-25c14-6 27-1 33 13l18 40 50 8c19 3 30 10 33 20H88z" fill="' + p.accent + '"/>' +
        '<path d="M214 203l18 40 50 8" fill="none" stroke="' + p.dark + '" stroke-width="4" opacity=".3"/>' +
        '<path d="M194 232l24 11M186 244l24 11M178 256l24 11" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/>' +
        '<path d="M96 268c0-14 7-23 21-29" fill="none" stroke="' + p.light + '" stroke-width="7" stroke-linecap="round" opacity=".7"/>' +
        '<rect x="292" y="240" width="24" height="34" rx="10" fill="' + p.dark + '" opacity=".35"/>';
    },

    watch: function (p) {
      return '' +
        '<rect x="165" y="56" width="70" height="120" rx="28" fill="' + p.dark + '"/>' +
        '<rect x="165" y="232" width="70" height="116" rx="28" fill="' + p.dark + '"/>' +
        '<circle cx="200" cy="204" r="74" fill="' + p.accent + '"/>' +
        '<circle cx="200" cy="204" r="57" fill="#FFFDF7"/>' +
        '<path d="M200 158v12M246 204h-12M200 250v-12M154 204h12" stroke="' + p.light + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M200 204v-32" stroke="' + p.ink + '" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M200 204l24 16" stroke="' + p.accent + '" stroke-width="7" stroke-linecap="round"/>' +
        '<circle cx="200" cy="204" r="7" fill="' + p.dark + '"/>' +
        '<rect x="272" y="194" width="14" height="26" rx="6" fill="' + p.light + '"/>';
    },

    lamp: function (p) {
      return '' +
        '<ellipse cx="200" cy="318" rx="78" ry="16" fill="' + p.dark + '"/>' +
        '<path d="M200 318V196" stroke="' + p.dark + '" stroke-width="11" stroke-linecap="round"/>' +
        '<path d="M150 112h100l-23 86h-54z" fill="' + p.accent + '"/>' +
        '<path d="M162 124h76l-18 62h-40z" fill="#fff" opacity=".16"/>' +
        '<rect x="174" y="196" width="52" height="12" rx="6" fill="' + p.dark + '"/>' +
        '<circle cx="200" cy="212" r="13" fill="#FFF3C4"/>' +
        '<path d="M176 222l-32 66h112l-32-66z" fill="#FFE89A" opacity=".38"/>' +
        '<circle cx="200" cy="222" r="5" fill="#fff" opacity=".9"/>';
    },

    chair: function (p) {
      return '' +
        '<rect x="118" y="272" width="16" height="56" rx="8" fill="' + p.dark + '"/>' +
        '<rect x="266" y="272" width="16" height="56" rx="8" fill="' + p.dark + '"/>' +
        '<rect x="138" y="288" width="12" height="40" rx="6" fill="' + p.dark + '" opacity=".55"/>' +
        '<rect x="250" y="288" width="12" height="40" rx="6" fill="' + p.dark + '" opacity=".55"/>' +
        '<rect x="120" y="102" width="160" height="158" rx="54" fill="' + p.accent + '"/>' +
        '<rect x="142" y="124" width="116" height="112" rx="36" fill="' + p.light + '" opacity=".45"/>' +
        '<rect x="86" y="196" width="44" height="100" rx="21" fill="' + p.dark + '"/>' +
        '<rect x="270" y="196" width="44" height="100" rx="21" fill="' + p.dark + '"/>' +
        '<rect x="106" y="202" width="188" height="76" rx="30" fill="' + p.accent + '"/>' +
        '<rect x="124" y="216" width="152" height="48" rx="23" fill="' + p.light + '" opacity=".5"/>';
    },

    backpack: function (p) {
      return '' +
        '<path d="M152 120c0-25 22-44 48-44s48 19 48 44" fill="none" stroke="' + p.dark + '" stroke-width="11" stroke-linecap="round"/>' +
        '<rect x="122" y="114" width="156" height="196" rx="46" fill="' + p.accent + '"/>' +
        '<path d="M122 162c-27 13-38 39-34 74" fill="none" stroke="' + p.dark + '" stroke-width="10" stroke-linecap="round"/>' +
        '<path d="M278 162c27 13 38 39 34 74" fill="none" stroke="' + p.dark + '" stroke-width="10" stroke-linecap="round"/>' +
        '<rect x="143" y="186" width="114" height="96" rx="25" fill="' + p.light + '" opacity=".5"/>' +
        '<path d="M143 236h114" stroke="' + p.dark + '" stroke-width="4" opacity=".3"/>' +
        '<rect x="182" y="228" width="36" height="18" rx="7" fill="' + p.dark + '" opacity=".55"/>' +
        '<circle cx="200" cy="148" r="7" fill="#fff" opacity=".4"/>';
    },

    serum: function (p) {
      return '' +
        '<rect x="186" y="92" width="28" height="48" rx="8" fill="' + p.dark + '"/>' +
        '<rect x="212" y="98" width="40" height="13" rx="6" fill="' + p.dark + '"/>' +
        '<rect x="164" y="134" width="72" height="30" rx="12" fill="' + p.accent + '"/>' +
        '<rect x="148" y="160" width="104" height="154" rx="30" fill="' + p.accent + '"/>' +
        '<rect x="160" y="194" width="80" height="90" rx="14" fill="#FFFDF8" opacity=".95"/>' +
        '<rect x="174" y="212" width="52" height="8" rx="4" fill="' + p.light + '"/>' +
        '<rect x="174" y="228" width="36" height="7" rx="3.5" fill="' + p.light + '" opacity=".7"/>' +
        '<circle cx="200" cy="258" r="13" fill="' + p.accent + '" opacity=".6"/>' +
        '<circle cx="156" cy="180" r="6" fill="#fff" opacity=".35"/>';
    },

    phone: function (p) {
      return '' +
        '<rect x="132" y="62" width="136" height="268" rx="36" fill="' + p.ink + '"/>' +
        '<rect x="143" y="73" width="114" height="246" rx="27" fill="' + p.accent + '"/>' +
        '<circle cx="200" cy="86" r="6" fill="' + p.ink + '"/>' +
        '<rect x="166" y="100" width="68" height="7" rx="3.5" fill="#fff" opacity=".5"/>' +
        '<rect x="159" y="124" width="26" height="26" rx="8" fill="#fff" opacity=".28"/>' +
        '<rect x="187" y="124" width="26" height="26" rx="8" fill="#fff" opacity=".2"/>' +
        '<rect x="215" y="124" width="26" height="26" rx="8" fill="#fff" opacity=".28"/>' +
        '<rect x="159" y="156" width="26" height="26" rx="8" fill="#fff" opacity=".2"/>' +
        '<rect x="187" y="156" width="26" height="26" rx="8" fill="#fff" opacity=".32"/>' +
        '<rect x="215" y="156" width="26" height="26" rx="8" fill="#fff" opacity=".2"/>' +
        '<rect x="159" y="188" width="26" height="26" rx="8" fill="#fff" opacity=".28"/>' +
        '<rect x="187" y="188" width="26" height="26" rx="8" fill="#fff" opacity=".2"/>' +
        '<rect x="215" y="188" width="26" height="26" rx="8" fill="#fff" opacity=".28"/>' +
        '<rect x="176" y="272" width="48" height="6" rx="3" fill="#fff" opacity=".55"/>';
    },

    laptop: function (p) {
      return '' +
        '<rect x="100" y="86" width="200" height="144" rx="15" fill="' + p.ink + '"/>' +
        '<rect x="110" y="96" width="180" height="124" rx="9" fill="' + p.accent + '"/>' +
        '<rect x="126" y="112" width="72" height="8" rx="4" fill="#fff" opacity=".55"/>' +
        '<rect x="126" y="128" width="112" height="6" rx="3" fill="#fff" opacity=".28"/>' +
        '<rect x="126" y="144" width="56" height="6" rx="3" fill="#fff" opacity=".2"/>' +
        '<circle cx="250" cy="184" r="16" fill="#fff" opacity=".2"/>' +
        '<path d="M78 230h244l22 32H56z" fill="' + p.dark + '"/>' +
        '<rect x="152" y="236" width="96" height="9" rx="4.5" fill="' + p.light + '" opacity=".45"/>' +
        '<rect x="182" y="274" width="36" height="6" rx="3" fill="' + p.dark + '" opacity=".15"/>';
    },

    speaker: function (p) {
      return '' +
        '<rect x="180" y="70" width="40" height="14" rx="7" fill="' + p.accent + '"/>' +
        '<rect x="146" y="82" width="108" height="238" rx="42" fill="' + p.ink + '"/>' +
        '<rect x="162" y="100" width="76" height="132" rx="26" fill="' + p.accent + '" opacity=".92"/>' +
        '<circle cx="200" cy="148" r="27" fill="' + p.dark + '"/>' +
        '<circle cx="200" cy="148" r="10" fill="' + p.light + '"/>' +
        '<circle cx="200" cy="196" r="15" fill="' + p.dark + '" opacity=".8"/>' +
        '<circle cx="200" cy="272" r="13" fill="' + p.light + '"/>' +
        '<rect x="178" y="250" width="44" height="6" rx="3" fill="' + p.light + '" opacity=".4"/>';
    },

    plant: function (p) {
      return '' +
        '<path d="M200 266V148" stroke="#166534" stroke-width="7" stroke-linecap="round"/>' +
        '<ellipse cx="166" cy="186" rx="44" ry="21" fill="#34D399" transform="rotate(-28 166 186)"/>' +
        '<ellipse cx="236" cy="164" rx="44" ry="21" fill="#10B981" transform="rotate(28 236 164)"/>' +
        '<ellipse cx="164" cy="136" rx="38" ry="18" fill="#6EE7B7" transform="rotate(-42 164 136)"/>' +
        '<ellipse cx="238" cy="118" rx="36" ry="17" fill="#059669" transform="rotate(38 238 118)"/>' +
        '<ellipse cx="200" cy="98" rx="17" ry="38" fill="#34D399"/>' +
        '<rect x="144" y="252" width="112" height="22" rx="10" fill="' + p.dark + '"/>' +
        '<path d="M154 272h92l-12 60h-68z" fill="' + p.accent + '"/>' +
        '<path d="M166 282h68l-4 18h-60z" fill="#fff" opacity=".14"/>';
    },

    sunglasses: function (p) {
      return '' +
        '<path d="M90 178L62 162M310 178l28-16" stroke="' + p.dark + '" stroke-width="9" stroke-linecap="round"/>' +
        '<rect x="86" y="158" width="100" height="72" rx="32" fill="' + p.ink + '"/>' +
        '<rect x="214" y="158" width="100" height="72" rx="32" fill="' + p.ink + '"/>' +
        '<rect x="102" y="172" width="68" height="44" rx="21" fill="' + p.accent + '"/>' +
        '<rect x="230" y="172" width="68" height="44" rx="21" fill="' + p.accent + '"/>' +
        '<path d="M186 184h28" stroke="' + p.dark + '" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M112 182h18" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"/>' +
        '<path d="M240 182h18" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"/>';
    },

    coffee: function (p) {
      return '' +
        '<path d="M186 102c0-14 14-16 14-30" fill="none" stroke="' + p.dark + '" stroke-width="6" stroke-linecap="round" opacity=".3"/>' +
        '<path d="M214 108c0-12 12-14 12-26" fill="none" stroke="' + p.dark + '" stroke-width="5" stroke-linecap="round" opacity=".22"/>' +
        '<path d="M136 152h128l-14 158c-1 10-9 17-19 17h-62c-10 0-18-7-19-17z" fill="' + p.accent + '"/>' +
        '<rect x="126" y="134" width="148" height="26" rx="13" fill="' + p.dark + '"/>' +
        '<rect x="158" y="116" width="84" height="20" rx="10" fill="' + p.dark + '" opacity=".85"/>' +
        '<rect x="148" y="206" width="104" height="56" rx="9" fill="' + p.light + '" opacity=".45"/>' +
        '<rect x="148" y="206" width="104" height="10" rx="5" fill="' + p.dark + '" opacity=".2"/>' +
        '<circle cx="200" cy="238" r="14" fill="' + p.dark + '" opacity=".25"/>';
    },

    keyboard: function (p) {
      let keys = '';
      for (let r = 0; r < 4; r++) {
        const cols = r === 3 ? 10 : 12;
        for (let c = 0; c < cols; c++) {
          keys += '<rect x="' + (86 + c * 19) + '" y="' + (170 + r * 19) + '" width="15" height="15" rx="4" fill="' + p.light + '" opacity="' + (0.5 + (c % 3) * 0.12) + '"/>';
        }
      }
      return '' +
        '<rect x="64" y="146" width="272" height="124" rx="22" fill="' + p.dark + '"/>' +
        '<rect x="72" y="154" width="256" height="108" rx="15" fill="' + p.accent + '"/>' +
        keys +
        '<rect x="150" y="246" width="112" height="14" rx="5" fill="' + p.light + '" opacity=".55"/>' +
        '<circle cx="310" cy="138" r="7" fill="' + p.accent + '"/>';
    },

    helmet: function (p) {
      return '' +
        '<path d="M104 250c0-58 43-104 96-104s96 46 96 104v12H104z" fill="' + p.accent + '"/>' +
        '<path d="M118 184c16-38 46-58 82-58" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".4"/>' +
        '<rect x="92" y="252" width="216" height="36" rx="18" fill="' + p.dark + '"/>' +
        '<path d="M128 210c12-26 34-40 62-40h20c28 0 50 14 62 40l-24 6c-10-20-24-30-38-30h-20c-14 0-28 10-38 30z" fill="' + p.ink + '" opacity=".32"/>' +
        '<circle cx="294" cy="228" r="7" fill="' + p.light + '"/>' +
        '<path d="M158 288c6 18 22 30 42 30s36-12 42-30" fill="none" stroke="' + p.dark + '" stroke-width="8" stroke-linecap="round"/>';
    },

    tumbler: function (p) {
      return '' +
        '<rect x="176" y="82" width="48" height="26" rx="11" fill="' + p.dark + '"/>' +
        '<rect x="150" y="102" width="100" height="32" rx="15" fill="' + p.dark + '"/>' +
        '<rect x="158" y="126" width="84" height="196" rx="34" fill="' + p.accent + '"/>' +
        '<rect x="176" y="168" width="48" height="10" rx="5" fill="' + p.light + '" opacity=".6"/>' +
        '<rect x="176" y="190" width="48" height="94" rx="14" fill="' + p.light + '" opacity=".28"/>' +
        '<circle cx="200" cy="238" r="14" fill="' + p.dark + '" opacity=".28"/>' +
        '<path d="M200 230v16M192 238h16" stroke="' + p.light + '" stroke-width="3" stroke-linecap="round"/>';
    },

    console: function (p) {
      return '' +
        '<rect x="118" y="108" width="164" height="200" rx="34" fill="' + p.accent + '"/>' +
        '<rect x="140" y="134" width="120" height="96" rx="14" fill="' + p.ink + '"/>' +
        '<rect x="150" y="144" width="100" height="76" rx="8" fill="' + p.light + '" opacity=".85"/>' +
        '<rect x="164" y="160" width="52" height="7" rx="3.5" fill="' + p.accent + '" opacity=".55"/>' +
        '<rect x="164" y="176" width="72" height="6" rx="3" fill="' + p.accent + '" opacity=".35"/>' +
        '<rect x="164" y="190" width="36" height="6" rx="3" fill="' + p.accent + '" opacity=".3"/>' +
        '<circle cx="160" cy="262" r="17" fill="' + p.dark + '"/>' +
        '<path d="M160 250v24M148 262h24" stroke="' + p.light + '" stroke-width="6" stroke-linecap="round"/>' +
        '<circle cx="240" cy="256" r="10" fill="' + p.dark + '"/>' +
        '<circle cx="262" cy="272" r="10" fill="' + p.light + '"/>' +
        '<rect x="226" y="282" width="24" height="6" rx="3" fill="' + p.dark + '" opacity=".4"/>';
    },

    snack: function (p) {
      return '' +
        '<path d="M130 110h140l-12 200c-1 10-9 17-19 17h-78c-10 0-18-7-19-17z" fill="' + p.accent + '"/>' +
        '<path d="M130 110h140l-4 24H134z" fill="' + p.dark + '" opacity=".3"/>' +
        '<path d="M142 300h116l-2 20c-1 10-9 17-19 17h-74c-10 0-18-7-19-17z" fill="' + p.dark + '" opacity=".28"/>' +
        '<circle cx="200" cy="200" r="54" fill="#FFFDF6" opacity=".94"/>' +
        '<text x="200" y="194" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="25" font-weight="900" fill="' + p.dark + '">PEDAS</text>' +
        '<text x="200" y="216" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" letter-spacing="2" fill="' + p.dark + '" opacity=".65">SINGKONG</text>' +
        '<path d="M186 232c8-10 22-10 28 2" fill="none" stroke="' + p.accent + '" stroke-width="5" stroke-linecap="round"/>';
    }
  };

  let uid = 0;

  function render(type, paletteIndex) {
    const p = palettes[Math.abs(paletteIndex || 0) % palettes.length];
    const draw = types[type] || types.headphone;
    const gid = 'pbg' + (++uid);

    return '' +
      '<svg class="illus" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + p.bg1 + '"/><stop offset="1" stop-color="' + p.bg2 + '"/>' +
      '</linearGradient></defs>' +
      '<rect width="400" height="400" fill="url(#' + gid + ')"/>' +
      '<circle cx="332" cy="66" r="92" fill="' + p.accent + '" opacity=".09"/>' +
      '<circle cx="64" cy="336" r="74" fill="' + p.dark + '" opacity=".06"/>' +
      '<circle cx="344" cy="306" r="30" fill="#fff" opacity=".3"/>' +
      '<ellipse cx="200" cy="336" rx="112" ry="16" fill="' + p.dark + '" opacity=".12"/>' +
      draw(p) +
      '</svg>';
  }

  function palette(index) {
    return palettes[Math.abs(index || 0) % palettes.length];
  }

  return { render: render, palette: palette, types: Object.keys(types) };
})();
