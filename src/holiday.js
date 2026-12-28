// Promo & tema Natal–Tahun Baru. Setelah tanggal ini situs otomatis kembali normal.
export const HOLIDAY_END = new Date('2027-01-10T23:59:59+07:00')
export const isHoliday = () => Date.now() <= HOLIDAY_END.getTime()

export const HOLIDAY = {
  id: {
    until: 'Berlaku sampai 10 Januari 2027',
    banner: 'Promo Nataru: website mulai Rp 399 ribu (normal Rp 500 ribu)',
    h1b: 'Mulai Rp 399 ribu.',
    stat: ['Rp 399rb', 'promo Nataru, ≈ USD 24'],
    webFrom: 'Promo mulai Rp 399 ribu',
    bubbles: [
      'Selamat Natal! 🎄 Semoga penuh damai dan sukacita.',
      'Selamat Tahun Baru 2027! 🎉 Saatnya usahamu tampil online.',
      'Ada promo Nataru: website mulai Rp 399 ribu, sampai 10 Januari ya!',
      'Baru: kelas bikin game Roblox pakai AI. Yuk gabung! 🎮',
    ],
    badge: 'PROMO NATARU',
    note: 'Promo Natal–Tahun Baru untuk pemesanan sampai 10 Januari 2027 (WIB). Starter Rp 399.000 ≈ USD 24. Paket Bisnis dan Web App diskon 10% dari penawaran.',
    plans: [
      { price: 'Mulai Rp 399.000', was: 'Rp 500.000', alt: '≈ USD 24', msg: 'Halo ichanz.web.id, saya mau ambil Promo Nataru paket Starter (mulai Rp 399.000). Boleh konsultasi?' },
      { price: 'Diskon 10%', alt: 'Dari harga penawaran', msg: 'Halo ichanz.web.id, saya mau tanya paket Bisnis dengan Promo Nataru diskon 10%.' },
      { price: 'Diskon 10%', alt: 'Dari harga penawaran', msg: 'Halo ichanz.web.id, saya punya ide web app dan mau pakai Promo Nataru diskon 10%.' },
    ],
  },
  fr: {
    until: 'Valable jusqu’au 10 janvier 2027',
    banner: 'Offre de fêtes : site web dès 24 $ (au lieu de 30 $)',
    h1b: 'À partir de 24 $.',
    stat: ['24 $', 'offre de fêtes, ≈ 399 000 Rp'],
    webFrom: 'Offre de fêtes dès 24 $',
    bubbles: [
      'Joyeux Noël ! 🎄 Paix et joie à vous.',
      'Bonne année 2027 ! 🎉 Mettez votre activité en ligne.',
      'Offre de fêtes : site web dès 24 $, jusqu’au 10 janvier !',
      'Nouveau : créez des jeux Roblox avec l’IA dans notre cours ! 🎮',
    ],
    badge: 'OFFRE DE FÊTES',
    note: 'Offre de Noël et du Nouvel An pour les commandes passées jusqu’au 10 janvier 2027 (UTC+7). Starter dès 24 $ ≈ 399 000 Rp. Formules Business et Web App : -10 % sur le devis.',
    plans: [
      { price: 'Dès 24 $', was: '30 $', alt: '≈ 399 000 Rp', msg: 'Bonjour ichanz.web.id, je voudrais profiter de l’offre de fêtes pour la formule Starter (dès 24 $ US). Pouvons-nous en parler ?' },
      { price: '-10 %', alt: 'Sur votre devis', msg: 'Bonjour ichanz.web.id, je voudrais un devis Business avec la remise de fêtes de 10 %.' },
      { price: '-10 %', alt: 'Sur votre devis', msg: 'Bonjour ichanz.web.id, j’ai une idée d’application web et je voudrais la remise de fêtes de 10 %.' },
    ],
  },
  en: {
    until: 'Valid until January 10, 2027',
    banner: 'Holiday offer: websites from $24 (normally $30)',
    h1b: 'From $24.',
    stat: ['$24', 'holiday offer, ≈ Rp 399,000'],
    webFrom: 'Holiday offer from $24',
    bubbles: [
      'Merry Christmas! 🎄 Wishing you peace and joy.',
      'Happy New Year 2027! 🎉 Time to get your business online.',
      'Holiday offer: websites from $24, until January 10!',
      'New: build Roblox games with AI in our class! 🎮',
    ],
    badge: 'HOLIDAY OFFER',
    note: 'Christmas–New Year offer for orders placed by January 10, 2027 (GMT+7). Starter from $24 ≈ Rp 399,000. Business and Web App plans get 10% off the quote.',
    plans: [
      { price: 'From $24', was: '$30', alt: '≈ Rp 399,000', msg: 'Hi ichanz.web.id, I would like the holiday offer for the Starter plan (from USD 24). Can we talk?' },
      { price: '10% off', alt: 'Off your quote', msg: 'Hi ichanz.web.id, I would like a Business plan quote with the 10% holiday discount.' },
      { price: '10% off', alt: 'Off your quote', msg: 'Hi ichanz.web.id, I have a web app idea and would like the 10% holiday discount.' },
    ],
  },
}
