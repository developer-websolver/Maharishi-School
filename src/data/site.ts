/**
 * Single source of truth for school details (taken from the school brochure).
 * Every phone, email, address and map link on the site reads from here.
 */
const MAP_QUERY =
  'Maharishi Vidya Mandir, 1513-E, East Main Road, Anna Nagar Western Extension, Chennai 600101'

export const SCHOOL = {
  name: 'Maharishi Vidya Mandir',
  branch: 'Anna Nagar',
  fullName: 'Maharishi Vidya Mandir, Anna Nagar',
  tagline: 'The Knowledge Gurukul in Anna Nagar',
  motto: 'Knowledge is structured in consciousness',
  managedBy: 'LEO Educational Society',
  cbseAffiliation: '1931386',
  affiliationNote: 'Affiliated to CBSE, New Delhi, Senior Secondary Level',
  academicYear: '2027 – 2028',
  classes: 'Pre-KG to Class IX & Class XI',
  officeHours: '10:00 AM – 4:00 PM',
  workingDays: 'Monday – Saturday',
  schoolHours: '9:00 AM – 4:30 PM',
  address: {
    name:'MAHARISHI VIDHYA MANDIR -ANNANAGAR',
    street: '1513-E, East Main Road',
    area: 'Anna Nagar Western Extension',
    city: 'Chennai – 600101',
  },
  phones: [
    { display: '+91 7305 666 486', href: 'tel:+917305666486' },
    { display: '+91 7305 666 487', href: 'tel:+917305666487' },
  ],
  // Receives every enquiry from the website forms (see lib/form.ts).
  email: 'info@mvmannanagar.com',
  website: { display: 'www.mvmannanagar.com', href: 'https://www.mvmannanagar.com' },
  mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`,
  mapLinkUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`,
} as const

/** Classes offered for admission (Pre-KG to Class IX and Class XI). */
export const ADMISSION_CLASSES = [
  'Pre-KG',
  'LKG',
  'UKG',
  'Class I',
  'Class II',
  'Class III',
  'Class IV',
  'Class V',
  'Class VI',
  'Class VII',
  'Class VIII',
  'Class IX',
  'Class XI',
]

/** One link per section of the single page. `id` matches the section's id. */
export const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About Us', id: 'about' },
  { label: 'Academics', id: 'academics' },
  { label: 'Admissions', id: 'admissions' },
  { label: 'Contact', id: 'contact' },
] as const

export const SECTION_IDS = NAV_LINKS.map((link) => link.id)
