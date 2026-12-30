/**
 * ─────────────────────────────────────────────────────────────
 *  BUSINESS DETAILS - Shivsai Car Rental
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: 'Shivsai Car Rental',
  nameStart: 'Shivsai ',
  nameEnd: 'Car Rental',
  tagline: 'Rent. Ride. Relax.',
  description:
    'Your trusted partner for local, outstation, and airport cab bookings across 120+ locations in Pune and Maharashtra.',

  phone: '+91 93714 12111',
  phoneRaw: '+919371412111',
  whatsapp: '919371412111',
  email: 'hello@shivsaicarrental.com',
  supportEmail: 'support@shivsaicarrental.com',
  address:
    'Shop No 24, First Floor, Nirman Ajinkyatara Society, Ambegaon Bk, Near Dattamandir, Sinhgad College Campus, Sinhgad Road, Pune',
  addressShort: 'Shop No 24, First Floor',
  addressSub:
    'Nirman Ajinkyatara Society, Ambegaon Bk, Near Dattamandir, Sinhgad College Campus, Sinhgad Road, Pune',
  shortLocation: 'Ambegaon Bk, Sinhgad Road, Pune',
  mapLink:
    'https://maps.google.com/?q=Shivsai+Car+Rental+Shop+No+24+First+Floor+Nirman+Ajinkyatara+Society+Ambegaon+Bk+Near+Dattamandir+Sinhgad+College+Campus+Sinhgad+Road+Pune',
  hours: 'Open 24 × 7 | all days',

  socials: {
    facebook: '#',
    instagram: '#',
    x: '#',
    youtube: '#',
    linkedin: '#',
  },
  appLinks: {
    playStore: '#',
    appStore: '#',
  },
  partnerLink: '#',
}

export const whatsappLink = (text = '') =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`
