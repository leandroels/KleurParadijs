// Alle ingebouwde kleurplaten, per categorie.
import {
  svg, place, star, heart, cloud, flower, sun, moon, balloon, butterfly, hill, rainbow,
  bone, bow, zzz, pawPrint,
} from './helpers.js';
import {
  unicorn, princess, puppy, puppyHead, kitten, kittenHead,
  castle, doghouse, basket, fishbowl, cake, foodBowl,
} from './figures.js';

export const CATEGORIES = [
  { id: 'eenhoorn', icon: '🦄' },
  { id: 'prinses', icon: '👑' },
  { id: 'puppy', icon: '🐶' },
  { id: 'poesje', icon: '🐱' },
];

const yarn = `
  <circle cx="150" cy="500" r="60"/>
  <path d="M100,480 Q150,455 200,475 M95,510 Q150,485 205,505 M110,540 Q150,520 195,535" fill="none"/>
  <path d="M205,520 C240,560 220,585 260,580" fill="none"/>`;

const beachBall = (cx, cy, r) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}"/>` +
  `<path d="M${cx},${cy - r} Q${cx - r * 0.6},${cy} ${cx},${cy + r} M${cx},${cy - r} Q${cx + r * 0.6},${cy} ${cx},${cy + r}" fill="none"/>`;

const crownPage = `
  <path d="M90,520 Q400,470 710,520 L740,580 Q400,620 60,580 Z"/>
  <circle cx="70" cy="585" r="14"/><circle cx="730" cy="585" r="14"/>
  <path d="M150,430 L130,170 L270,300 L400,110 L530,300 L670,170 L650,430 Z"/>
  <circle cx="130" cy="160" r="24"/><circle cx="400" cy="95" r="28"/><circle cx="670" cy="160" r="24"/>
  <path d="M400,200 L440,250 L400,300 L360,250 Z"/>
  <circle cx="250" cy="355" r="18"/><circle cx="550" cy="355" r="18"/>
  <rect x="140" y="400" width="520" height="90" rx="20"/>
  <ellipse cx="270" cy="445" rx="32" ry="24"/>
  ${heart(400, 448, 28)}
  <ellipse cx="530" cy="445" rx="32" ry="24"/>
  <circle cx="190" cy="445" r="12"/><circle cx="610" cy="445" r="12"/>
  ${star(80, 90, 28)}${star(720, 90, 28)}${heart(90, 300, 24)}${heart(715, 300, 24)}`;

export const PAGES = [
  // ---------- Eenhoorns ----------
  { id: 'eenhoorn', cat: 'eenhoorn', svg: svg(`
    ${hill()}${rainbow(150, 230, 120)}${cloud(55, 240, 30)}${cloud(245, 240, 30)}
    ${unicorn()}
    ${star(700, 85, 30)}${star(725, 330, 22)}${star(340, 150, 20)}${heart(690, 450, 26)}`) },
  { id: 'eenhoorn-portret', cat: 'eenhoorn', svg: svg(`
    ${place(unicorn(), -769, -91, 2.2)}
    ${flower(199, 329, 24)}${flower(212, 481, 22)}
    ${star(90, 110, 28)}${heart(70, 270, 24)}${star(720, 100, 30)}${heart(740, 420, 26)}${star(640, 545, 26)}`) },
  { id: 'eenhoorn-nacht', cat: 'eenhoorn', svg: svg(`
    ${hill(550, 30)}${moon(110, 120, 55)}${cloud(90, 470, 22)}
    ${place(unicorn(), 40, 30, 0.92)}
    ${star(300, 60, 22)}${star(470, 40, 18)}${star(720, 90, 28)}${star(740, 250, 20)}${star(90, 320, 22)}${star(720, 420, 24)}`) },
  { id: 'eenhoorn-ballonnen', cat: 'eenhoorn', svg: svg(`
    ${hill(555, 30)}
    ${place(unicorn(), -40, 70, 0.85)}
    ${balloon(600, 110, 42, 150)}${balloon(705, 160, 40, 130)}
    ${flower(620, 525, 20)}${flower(730, 540, 18)}
    ${heart(140, 90, 30)}${star(300, 70, 22)}`) },
  { id: 'eenhoorn-bloemen', cat: 'eenhoorn', svg: svg(`
    ${hill(550, 35)}${sun(110, 100, 45)}${butterfly(700, 110, 38)}
    ${place(unicorn(), 100, 70, 0.85, true)}
    ${flower(110, 470, 24, 72)}${flower(745, 465, 22, 78)}${flower(190, 505, 18, 38)}
    ${heart(560, 90, 24)}`) },
  { id: 'eenhoorn-baby', cat: 'eenhoorn', svg: svg(`
    ${hill(550, 30)}
    ${place(unicorn(), -60, 108, 0.8)}
    ${place(unicorn(), 420, 270, 0.5, true)}
    ${heart(530, 150, 32)}${star(660, 80, 26)}${star(740, 200, 20)}${star(100, 80, 24)}`) },

  // ---------- Prinsessen ----------
  { id: 'prinses', cat: 'prinses', svg: svg(`
    ${heart(120, 150, 36)}${heart(690, 470, 30)}${star(150, 420, 28)}${star(680, 140, 26)}${cloud(110, 290, 24)}
    ${princess()}`) },
  { id: 'prinses-kasteel', cat: 'prinses', svg: svg(`
    ${place(castle(), 360, 178, 0.62)}
    ${hill(560, 25)}
    ${place(princess(), -110, 40, 0.9)}
    ${cloud(100, 95, 26)}${star(560, 90, 24)}${heart(60, 420, 26)}`) },
  { id: 'prinses-portret', cat: 'prinses', svg: svg(`
    ${place(princess(), -480, -84, 2.2)}
    ${heart(90, 100, 34)}${heart(710, 90, 30)}${star(90, 330, 26)}${star(705, 300, 26)}`) },
  { id: 'prinses-kroon', cat: 'prinses', svg: svg(crownPage) },
  { id: 'prinses-kasteel-groot', cat: 'prinses', svg: svg(`
    ${place(castle(), 60, 20, 0.85)}
    ${hill(545, 30)}
    ${cloud(80, 110, 26)}${cloud(725, 140, 26)}${star(70, 300, 22)}${star(730, 300, 22)}
    ${flower(70, 495, 20, 45)}${flower(740, 495, 20, 45)}`) },
  { id: 'prinses-poesje', cat: 'prinses', svg: svg(`
    ${place(princess(false), -80, 80, 0.85)}
    ${place(kitten(), 380, 300, 0.48)}
    ${heart(590, 200, 40)}${heart(700, 90, 26)}${heart(130, 90, 26)}${star(480, 90, 24)}`) },

  // ---------- Puppy's ----------
  { id: 'puppy', cat: 'puppy', svg: svg(`
    ${heart(140, 140, 38)}${heart(660, 120, 32)}${star(250, 70, 26)}${star(720, 250, 24)}
    ${beachBall(140, 500, 55)}${pawPrint(680, 510)}
    ${puppy()}`) },
  { id: 'puppy-hok', cat: 'puppy', svg: svg(`
    ${doghouse()}${hill(578, 20)}
    ${place(puppyHead(), 120, 272.5, 0.7)}
    <ellipse cx="355" cy="560" rx="42" ry="22"/><ellipse cx="445" cy="560" rx="42" ry="22"/>
    ${bone(110, 540, 40)}${sun(690, 90, 40)}${heart(110, 120, 30)}${butterfly(110, 330, 30)}`) },
  { id: 'puppy-bal', cat: 'puppy', svg: svg(`
    ${hill(560, 25)}${sun(100, 90, 40)}${cloud(400, 85, 30)}
    ${place(puppy(), 20, 100, 0.8)}
    ${beachBall(650, 470, 70)}
    ${flower(80, 480, 22, 50)}${butterfly(700, 200, 35)}`) },
  { id: 'puppy-portret', cat: 'puppy', svg: svg(`
    ${place(puppy(), -400, -170, 2)}
    ${star(70, 60, 28)}${heart(730, 60, 28)}${bone(100, 550, 40)}${bone(700, 550, 40)}`) },
  { id: 'puppy-feest', cat: 'puppy', svg: svg(`
    ${cake(200, 560)}
    ${place(puppy({ happy: true }), 300, 140, 0.75)}
    ${balloon(120, 80, 38, 100)}${balloon(300, 90, 38, 100)}${balloon(560, 85, 36, 60)}
    ${star(720, 70, 26)}`) },
  { id: 'puppy-bot', cat: 'puppy', svg: svg(`
    ${place(puppy(), -60, 120, 0.78)}
    ${foodBowl(600, 560)}${bone(600, 380, 60)}
    ${heart(690, 100, 30)}${heart(560, 210, 22)}${pawPrint(70, 120, 0.8)}${star(300, 80, 24)}`) },

  // ---------- Poesjes ----------
  { id: 'poesje', cat: 'poesje', svg: svg(`
    ${heart(130, 130, 40)}${heart(680, 120, 30)}${star(250, 80, 30)}${star(720, 260, 25)}${yarn}
    ${kitten()}`) },
  { id: 'poesje-slaapt', cat: 'poesje', svg: svg(`
    ${basket()}
    ${place(kittenHead({ sleep: true }), 120, 149.5, 0.7)}
    <ellipse cx="330" cy="382" rx="40" ry="22"/><ellipse cx="470" cy="382" rx="40" ry="22"/>
    ${zzz(560, 170, 1.2)}${moon(690, 90, 45)}${star(100, 80, 24)}${star(250, 60, 18)}${star(720, 230, 20)}`) },
  { id: 'poesje-portret', cat: 'poesje', svg: svg(`
    ${place(kitten(), -320, -88, 1.8)}
    ${bow(400, 505, 45)}
    ${heart(80, 80, 30)}${heart(720, 80, 30)}${star(70, 300, 22)}${star(730, 300, 22)}
    ${pawPrint(80, 560, 0.8)}${pawPrint(720, 560, 0.8)}`) },
  { id: 'poesje-vissenkom', cat: 'poesje', svg: svg(`
    <ellipse cx="610" cy="548" rx="150" ry="22"/>
    ${place(kitten(), -70, 140, 0.78)}
    ${fishbowl(610, 420, 120)}
    <circle cx="600" cy="250" r="10"/><circle cx="625" cy="215" r="13"/><circle cx="595" cy="180" r="8"/>
    ${star(720, 80, 26)}${heart(500, 90, 28)}`) },
  { id: 'poesje-bloemen', cat: 'poesje', svg: svg(`
    ${hill(545, 30)}${sun(700, 90, 45)}
    ${place(kitten(), 90, 120, 0.78)}
    ${flower(100, 460, 26, 80)}${flower(190, 500, 20, 45)}${flower(700, 460, 26, 80)}
    ${butterfly(130, 170, 40)}${butterfly(560, 120, 28)}`) },
  { id: 'poesje-vriendjes', cat: 'poesje', svg: svg(`
    ${hill(570, 20)}
    ${place(kitten(), -40, 220, 0.6)}
    ${place(puppy(), 380, 220, 0.6)}
    ${heart(400, 140, 70)}${heart(130, 100, 26)}${heart(680, 110, 26)}${star(720, 240, 20)}`) },
];

/** Leeg blad voor vrij tekenen; staat in elke categorie achteraan. */
export const BLANK = { id: 'leeg', cat: '*', svg: svg('') };
