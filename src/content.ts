/** All copy, prices and photos in one place. */
export const PHONE = { display: '+48 797 711 085', tel: 'tel:+48797711085', sms: 'sms:+48797711085' }

export const NAV = [
  { label: 'O nas', href: '#o-nas' },
  { label: 'Pokoje i ceny', href: '#pokoje' },
  { label: 'Udogodnienia', href: '#udogodnienia' },
  { label: 'Rezerwacja', href: '#rezerwacja' },
]

export const HERO = {
  eyebrow: 'Noclegi · Stalowa Wola',
  word: 'PRZYSTAŃ',
  image: 'img/hero.jpg',
  cta: 'Sprawdź dostępność',
  from: 'Pokoje od 200 zł za dobę',
}

/** Statement line: strings are words, objects are round inline photos. */
export const STATEMENT: (string | { img: string; alt: string })[][] = [
  ['SPOKOJNY', { img: 'img/fasada.jpg', alt: 'Budynek Przystani' }, 'NOCLEG'],
  ['W', 'SERCU', { img: 'img/kuchnia.jpg', alt: 'Kuchnia dla gości' }, 'STALOWEJ'],
  ['WOLI'],
]

export const FACTS = {
  eyebrow: 'Przystań',
  title: ['Krótko', 'o nas'],
  text:
    'Wiemy, że podróż potrafi zmęczyć. Dlatego w Przystani stawiamy na spokój, czystość i uczciwe ceny. Nowoczesne pokoje mają prywatną łazienkę, klimatyzację i Wi-Fi, a na każdym piętrze czeka w pełni wyposażona kuchnia.',
  rows: [
    ['Pokoje', '12 + apartament'],
    ['Miejsca', '31 osób'],
    ['Zameldowanie', 'od 15:00'],
    ['Wymeldowanie', 'do 11:00'],
    ['Parking', 'bezpłatny, monitorowany'],
  ],
  image: 'img/pion.jpg',
}

export interface Room {
  id: string
  name: string
  guests: number
  note: string
  price: number
  image: string
}

export const ROOMS: Room[] = [
  { id: 'r2', name: 'Pokój dwuosobowy', guests: 2, note: 'Prywatna łazienka', price: 200, image: 'img/room-2.jpg' },
  { id: 'r2k', name: 'Pokój dwuosobowy', guests: 2, note: 'Łazienka + aneks kuchenny', price: 220, image: 'img/room-2k.jpg' },
  { id: 'r3', name: 'Pokój trzyosobowy', guests: 3, note: 'Łazienka + aneks kuchenny', price: 285, image: 'img/room-3.jpg' },
  { id: 'r4', name: 'Pokój czteroosobowy', guests: 4, note: 'Łazienka + aneks kuchenny', price: 375, image: 'img/room-4.jpg' },
  { id: 'apt', name: 'Apartament dwupokojowy', guests: 4, note: 'Dwa pokoje, pełne wyposażenie', price: 395, image: 'img/room-apt.jpg' },
]

export const AMENITIES = [
  'Klimatyzacja',
  'Telewizor',
  'Wi-Fi',
  'Stół z krzesłami',
  'Łazienka z prysznicem',
  'Suszarka do włosów',
  'Ręczniki',
  'Bezpłatny parking',
]

export const LONG_STAY = {
  eyebrow: 'Delegacja, praca, dłuższy pobyt',
  title: 'Zostajesz na dłużej? Ustalimy cenę.',
  text: 'Przy dłuższych pobytach cena jest do negocjacji. Zadzwoń, powiedz, na ile przyjeżdżasz, a dopasujemy ofertę.',
}
