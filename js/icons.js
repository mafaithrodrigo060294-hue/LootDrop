/* ================= LOOTDROP :: icons =================
   SVG art. UI icons are line icons. Item icons are 3D-style shapes. */

const UI_ICON = {
  cart:'<circle cx="9" cy="20" r="1.6"/><circle cx="18" cy="20" r="1.6"/><path d="M2.5 3h2.2l2.6 12.2h11.4"/><path d="M6 6.5h14l-2 6.8H7.4"/>',
  search:'<circle cx="11" cy="11" r="6.6"/><path d="M16 16l5 5"/>',
  user:'<circle cx="12" cy="8" r="3.7"/><path d="M4.5 20.5c0-3.9 3.4-6.4 7.5-6.4s7.5 2.5 7.5 6.4"/>',
  menu:'<path d="M3.5 7h17M3.5 12h17M3.5 17h17"/>',
  close:'<path d="M5.5 5.5l13 13M18.5 5.5l-13 13"/>',
  check:'<path d="M4.5 12.5l5 5 10-11"/>',
  arrow:'<path d="M4 12h15"/><path d="M13.5 6.5L20 12l-6.5 5.5"/>',
  left:'<path d="M14.5 5.5L8 12l6.5 6.5"/>',
  right:'<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
  down:'<path d="M6 9.5l6 6 6-6"/>',
  lock:'<rect x="4.5" y="10.5" width="15" height="10" rx="2.6"/><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5"/>',
  mail:'<rect x="3" y="5.5" width="18" height="13" rx="2.6"/><path d="M3.8 7l8.2 6 8.2-6"/>',
  chat:'<path d="M21 11.6c0 4.2-4 7.6-9 7.6a10 10 0 01-2.6-.34L4 21l1.2-3.6A7.2 7.2 0 013 11.6C3 7.4 7 4 12 4s9 3.4 9 7.6z"/>',
  gamepad:'<rect x="2.5" y="7.5" width="19" height="10" rx="5"/><path d="M7 12.5h3M8.5 11v3"/><circle cx="16" cy="12" r="1"/><circle cx="18.3" cy="13.7" r="1"/>',
  shield:'<path d="M12 3l7.5 3v6c0 4.4-3.1 8-7.5 9.4C7.6 20 4.5 16.4 4.5 12V6L12 3z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  sparkle:'<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9L12 3.5z"/><path d="M18.5 16.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z"/>',
  trash:'<path d="M4 7h16M9.5 7V5.2A1.2 1.2 0 0110.7 4h2.6a1.2 1.2 0 011.2 1.2V7"/><path d="M6.5 7l.9 12.1A2 2 0 009.4 21h5.2a2 2 0 002-1.9L17.5 7"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  external:'<path d="M14 4h6v6"/><path d="M20 4l-8.5 8.5"/><path d="M18 14v4.5a1.5 1.5 0 01-1.5 1.5H5.5A1.5 1.5 0 014 18.5V7.5A1.5 1.5 0 015.5 6H10"/>',
  logout:'<path d="M14 5H6.5A1.5 1.5 0 005 6.5v11A1.5 1.5 0 006.5 19H14"/><path d="M16.5 8l4 4-4 4"/><path d="M20.5 12H10"/>',
  receipt:'<path d="M6 3.5h12v17l-3-1.8-3 1.8-3-1.8-3 1.8v-17z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  send:'<path d="M21 4L10.5 14.5"/><path d="M21 4l-6.5 17-4-7.5L3 9.5 21 4z"/>',
  bolt:'<path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z"/>',
  ticket:'<path d="M3.5 8.5V6a1.5 1.5 0 011.5-1.5h14A1.5 1.5 0 0120.5 6v2.5a3.5 3.5 0 000 7V18a1.5 1.5 0 01-1.5 1.5H5A1.5 1.5 0 013.5 18v-2.5a3.5 3.5 0 000-7z"/><path d="M14 5.5v13" stroke-dasharray="2 3"/>',
  trophy:'<path d="M8 4.5h8V10a4 4 0 11-8 0V4.5z"/><path d="M8 6H5v2a3 3 0 003 3M16 6h3v2a3 3 0 01-3 3"/><path d="M12 14v3M9 20.5h6"/>',
  gift:'<rect x="3.5" y="8.5" width="17" height="12" rx="2"/><path d="M3.5 12.5h17M12 8.5v12"/><path d="M12 8.5S10.5 3.5 8 4.2 8 8.5 12 8.5zM12 8.5s1.5-5 4-4.3S16 8.5 12 8.5z"/>',
  info:'<circle cx="12" cy="12" r="8.7"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r=".9" fill="currentColor" stroke="none"/>',
  google:'<path d="M20.5 12.2c0-.7-.06-1.3-.18-1.9H12v3.6h4.8a4.1 4.1 0 01-1.8 2.7v2.2h2.9c1.7-1.6 2.6-3.9 2.6-6.6z"/>',
  apple:'<path d="M16 12.5c0-2 1.6-3 1.7-3.1-.9-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7C7.9 7.9 6.7 8.7 6 10c-1.4 2.4-.4 6 1 8 .7 1 1.5 2 2.5 2s1.4-.6 2.6-.6 1.5.6 2.6.6 1.8-1 2.5-2c.8-1.1 1.1-2.2 1.1-2.3-.1 0-2.3-.9-2.3-3.2z"/><path d="M14.3 6.2c.6-.7 1-1.7.9-2.7-.9.1-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 2-.5 2.5-1.2z"/>'
};

function uiIcon(name, cls){
  const p = UI_ICON[name];
  if(!p) return '';
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"' + (cls?' class="'+cls+'"':'') + ' aria-hidden="true">' + p + '</svg>';
}

function starIcon(){
  return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l2.9 6.1 6.7.9-4.9 4.6 1.2 6.6L12 17.6 6.1 20.8l1.2-6.6L2.4 9.6l6.7-.9L12 2.6z"/></svg>';
}

/* ---------- brand logo: yellow loot crate with a magenta trail ---------- */
function logoMark(){
  return '' +
  '<svg viewBox="0 0 64 64" aria-hidden="true">' +
    '<defs>' +
      '<linearGradient id="ldTop" x1="0" y1="0" x2=".6" y2="1">' +
        '<stop offset="0" stop-color="#FFF8CE"/><stop offset=".5" stop-color="#FFE14D"/><stop offset="1" stop-color="#F0B93B"/>' +
      '</linearGradient>' +
      '<linearGradient id="ldLeft" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#F7C63C"/><stop offset="1" stop-color="#C98C00"/>' +
      '</linearGradient>' +
      '<linearGradient id="ldRight" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#D9A11C"/><stop offset="1" stop-color="#8F5E00"/>' +
      '</linearGradient>' +
      '<linearGradient id="ldTrail" x1="0" y1="1" x2="1" y2="0">' +
        '<stop offset="0" stop-color="#E638CE" stop-opacity="0"/><stop offset=".55" stop-color="#E638CE"/><stop offset="1" stop-color="#8B63FF"/>' +
      '</linearGradient>' +
    '</defs>' +
    '<path d="M5 54c6-1 10-6 12-13" stroke="url(#ldTrail)" stroke-width="4" stroke-linecap="round" fill="none"/>' +
    '<path d="M32 7 L57 21 L32 35 L7 21 Z" fill="url(#ldTop)"/>' +
    '<path d="M7 21 L32 35 L32 59 L7 45 Z" fill="url(#ldLeft)"/>' +
    '<path d="M57 21 L32 35 L32 59 L57 45 Z" fill="url(#ldRight)"/>' +
    '<path d="M17 16.5 L41 29.5 M47 16.5 L23 29.5" stroke="#7A5200" stroke-opacity=".32" stroke-width="2.2" stroke-linecap="round"/>' +
    '<rect x="14" y="32" width="10" height="13" rx="2.6" fill="#FFDA4A" stroke="#7A5200" stroke-opacity=".45" stroke-width="1.3"/>' +
    '<circle cx="19" cy="37" r="1.5" fill="#5C3B00"/>' +
    '<path d="M32 7 L57 21 L57 45 L32 59 L7 45 L7 21 Z M7 21 L32 35 L57 21 M32 35 V59" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="1.4"/>' +
  '</svg>' +
  '';
}

/* ---------- 3D item icons ---------- */
let _iconUid = 0;
function itemIcon(kind){
  const id = 'g' + (++_iconUid);
  const defs = (c1,c2,c3) =>
    '<defs><linearGradient id="'+id+'a" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="'+c1+'"/><stop offset=".55" stop-color="'+c2+'"/><stop offset="1" stop-color="'+c3+'"/>' +
    '</linearGradient>' +
    '<radialGradient id="'+id+'s" cx=".35" cy=".28" r=".8">' +
      '<stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>';

  const svg = (inner, colors) =>
    '<svg viewBox="0 0 100 100" aria-hidden="true">' + defs.apply(null, colors) + inner + '</svg>';

  switch(kind){
    case 'gem':
      return svg(
        '<path d="M50 12l30 20-12 44H32L20 32z" fill="url(#'+id+'a)"/>' +
        '<path d="M50 12l12 20-12 44L38 32z" fill="#fff" opacity=".22"/>' +
        '<path d="M20 32h60L50 12z" fill="#fff" opacity=".3"/>' +
        '<path d="M50 76l18-44 12 0-18 44z" fill="#000" opacity=".18"/>' +
        '<circle cx="44" cy="34" r="9" fill="url(#'+id+'s)"/>',
        ['#C9F7FF','#69D9FF','#1466D8']);

    case 'chest':
      return svg(
        '<ellipse cx="50" cy="82" rx="30" ry="6" fill="#000" opacity=".28"/>' +
        '<rect x="20" y="42" width="60" height="36" rx="7" fill="url(#'+id+'a)"/>' +
        '<path d="M20 42c0-10 8-16 30-16s30 6 30 16z" fill="#FFE9A0"/>' +
        '<rect x="20" y="41" width="60" height="4" fill="#8A5E00" opacity=".5"/>' +
        '<rect x="44" y="20" width="12" height="58" fill="#000" opacity=".12"/>' +
        '<rect x="43" y="52" width="14" height="16" rx="4" fill="#FFE14D" stroke="#8A5E00" stroke-opacity=".4"/>' +
        '<circle cx="50" cy="59" r="2.6" fill="#5A3A00"/>' +
        '<rect x="25" y="24" width="16" height="4" rx="2" fill="#fff" opacity=".6"/>',
        ['#FFD36E','#F0A93B','#A65A00']);

    case 'pass':
      return svg(
        '<ellipse cx="50" cy="84" rx="28" ry="5" fill="#000" opacity=".26"/>' +
        '<rect x="18" y="24" width="64" height="48" rx="9" fill="url(#'+id+'a)"/>' +
        '<path d="M18 40h64" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>' +
        '<path d="M50 33l4.4 9 10 .9-7.4 6.7 2 9.8-9-5.2-9 5.2 2-9.8-7.4-6.7 10-.9z" fill="#FFF3B0"/>' +
        '<rect x="24" y="28" width="20" height="4" rx="2" fill="#fff" opacity=".6"/>' +
        '<circle cx="72" cy="30" r="4" fill="#fff" opacity=".35"/>',
        ['#9C7BFF','#6C3BFF','#35109E']);

    case 'skin':
      return svg(
        '<ellipse cx="50" cy="85" rx="24" ry="5" fill="#000" opacity=".26"/>' +
        '<path d="M50 14c11 0 18 8 18 20 0 8-3 12-3 20l6 26H29l6-26c0-8-3-12-3-20 0-12 7-20 18-20z" fill="url(#'+id+'a)"/>' +
        '<path d="M32 54c6 4 12 6 18 6s12-2 18-6" stroke="#fff" stroke-opacity=".28" stroke-width="3" fill="none"/>' +
        '<path d="M40 30c2-3 5-5 10-5" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="46" y="48" width="8" height="22" rx="4" fill="#000" opacity=".18"/>',
        ['#FFA9E6','#E638CE','#7A1270']);

    case 'crate':
      return svg(
        '<ellipse cx="50" cy="83" rx="28" ry="5" fill="#000" opacity=".26"/>' +
        '<rect x="22" y="34" width="56" height="46" rx="6" fill="url(#'+id+'a)"/>' +
        '<rect x="22" y="34" width="56" height="8" fill="#fff" opacity=".22"/>' +
        '<path d="M22 48h56M22 66h56M38 34v46M62 34v46" stroke="#3B2A00" stroke-opacity=".35" stroke-width="3"/>' +
        '<rect x="42" y="52" width="16" height="12" rx="3" fill="#FFE14D" opacity=".9"/>' +
        '<path d="M50 8v10M40 14l10 4 10-4" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round" fill="none"/>',
        ['#8FCBFF','#3C8DFF','#123C9E']);

    case 'voucher':
      return svg(
        '<ellipse cx="50" cy="82" rx="26" ry="5" fill="#000" opacity=".24"/>' +
        '<path d="M16 34h68v12a6 6 0 000 12v10H16V58a6 6 0 000-12V34z" fill="url(#'+id+'a)"/>' +
        '<path d="M38 34v34" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-dasharray="3 4"/>' +
        '<circle cx="27" cy="47" r="4" fill="#0E2B22" opacity=".5"/>' +
        '<path d="M52 44h20M52 52h14" stroke="#0E2B22" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>',
        ['#A6FFE1','#3FE0B0','#0E8C68']);

    case 'trophy':
      return svg(
        '<ellipse cx="50" cy="85" rx="22" ry="5" fill="#000" opacity=".26"/>' +
        '<path d="M32 16h36v20a18 18 0 11-36 0V16z" fill="url(#'+id+'a)"/>' +
        '<path d="M32 20H22v6a12 12 0 0012 12M68 20h10v6a12 12 0 01-12 12" stroke="#FFE186" stroke-width="4" fill="none"/>' +
        '<rect x="46" y="56" width="8" height="14" fill="#C98C00"/>' +
        '<path d="M34 76h32v6H34z" fill="#E0A800"/>' +
        '<ellipse cx="44" cy="28" rx="6" ry="9" fill="#fff" opacity=".3"/>',
        ['#FFF0B0','#FFC93B','#B57600']);

    case 'coin':
    default:
      return svg(
        '<ellipse cx="50" cy="80" rx="26" ry="6" fill="#000" opacity=".26"/>' +
        '<ellipse cx="50" cy="66" rx="26" ry="11" fill="#B57600"/>' +
        '<ellipse cx="50" cy="62" rx="26" ry="11" fill="url(#'+id+'a)"/>' +
        '<ellipse cx="50" cy="50" rx="26" ry="11" fill="#8A5E00"/>' +
        '<ellipse cx="50" cy="46" rx="26" ry="11" fill="url(#'+id+'a)"/>' +
        '<ellipse cx="50" cy="34" rx="26" ry="11" fill="#7A5200"/>' +
        '<ellipse cx="50" cy="30" rx="26" ry="11" fill="url(#'+id+'a)"/>' +
        '<ellipse cx="50" cy="30" rx="15" ry="6" fill="#fff" opacity=".35"/>' +
        '<path d="M43 26h14M50 21v18" stroke="#8A5E00" stroke-width="3" stroke-linecap="round"/>',
        ['#FFF3A6','#FFD23F','#C48A00']);
  }
}
