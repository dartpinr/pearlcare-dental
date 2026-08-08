// Central content for PearlCare Dental Studio (fictional demo practice).
// Images are stock/demo photos from Unsplash used as demonstration placeholders only.

const img = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const brand = {
  name: 'PearlCare Dental Studio',
  shortName: 'PearlCare',
  tagline: 'Modern Dentistry. Healthier, Confident Smiles.',
  phone: '+91 90000 12345',
  phoneHref: '+919000012345',
  email: 'hello@pearlcaredental.example',
  address: '100 Feet Road, Indiranagar, Bengaluru',
  hours: [
    { days: 'Mon–Sat', time: '9:00 AM – 7:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  mapEmbed:
    'https://www.google.com/maps?q=100%20Feet%20Road%2C%20Indiranagar%2C%20Bengaluru&output=embed',
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Treatments', to: '/treatments' },
  { label: 'About', to: '/about' },
  { label: 'Patient Stories', to: '/patient-stories' },
  { label: 'Contact', to: '/contact' },
]

export const stats = [
  { value: '10+', label: 'Years of Experience' },
  { value: '5,000+', label: 'Patients Served' },
  { value: '15+', label: 'Dental Treatments' },
  { value: '4.9/5', label: 'Patient Rating' },
]

export const heroChecks = [
  'Experienced Dental Team',
  'Modern Treatment Approach',
  'Patient-Focused Care',
]

// Six cards on the homepage ("How can we help?")
export const featuredTreatments = [
  {
    title: 'General Dentistry',
    desc: 'Routine checkups, cleaning and preventive dental care.',
    icon: 'tooth',
  },
  {
    title: 'Root Canal Treatment',
    desc: 'Modern treatment focused on preserving your natural tooth.',
    icon: 'root',
  },
  {
    title: 'Dental Implants',
    desc: 'Long-lasting tooth replacement designed for function and confidence.',
    icon: 'implant',
  },
  {
    title: 'Invisalign & Aligners',
    desc: 'A discreet approach to achieving a straighter smile.',
    icon: 'aligner',
  },
  {
    title: 'Cosmetic Dentistry',
    desc: 'Treatments designed to improve the appearance of your smile.',
    icon: 'cosmetic',
  },
  {
    title: 'Braces & Orthodontics',
    desc: 'Personalized orthodontic care for children, teens and adults.',
    icon: 'braces',
  },
]

export const whyPoints = [
  {
    num: '01',
    title: 'Patient-first approach',
    desc: 'We take time to understand your concerns and explain your treatment options clearly.',
  },
  {
    num: '02',
    title: 'Modern dental care',
    desc: 'We use contemporary techniques and technology to make treatment more comfortable and predictable.',
  },
  {
    num: '03',
    title: 'Personalized treatment plans',
    desc: 'Every smile is different. Your treatment plan is built around your individual needs and goals.',
  },
  {
    num: '04',
    title: 'Comfortable environment',
    desc: 'From your first consultation to follow-up care, we aim to make every visit relaxed and comfortable.',
  },
]

export const dentist = {
  name: 'Dr. Ananya Rao',
  credentials: 'BDS, MDS — Prosthodontics',
  bio: 'Dr. Ananya Rao focuses on restorative and cosmetic dentistry, with an emphasis on clear communication and personalized patient care.',
  focus: [
    'Dental Implants',
    'Cosmetic Dentistry',
    'Crowns & Bridges',
    'Full-Mouth Rehabilitation',
  ],
  image: img('1588776814546-1ffcf47267a5', 900),
}

// Full treatments page groups
export const treatmentGroups = [
  {
    title: 'Preventive Care',
    items: [
      { title: 'Dental Cleaning', desc: 'Professional cleanings to keep your teeth and gums healthy.', icon: 'clean' },
      { title: 'Dental Checkups', desc: 'Regular exams to catch concerns early and protect your smile.', icon: 'checkup' },
      { title: 'Gum Care', desc: 'Prevention and treatment for healthy gums.', icon: 'gum' },
      { title: 'Fluoride Treatment', desc: 'Strengthening enamel to help prevent cavities.', icon: 'fluoride' },
    ],
  },
  {
    title: 'Restorative Dentistry',
    items: [
      { title: 'Root Canal Treatment', desc: 'Saving your natural tooth with gentle, modern care.', icon: 'root' },
      { title: 'Dental Crowns', desc: 'Durable crowns that restore strength and shape.', icon: 'crown' },
      { title: 'Bridges', desc: 'Replacing missing teeth to restore function and smile.', icon: 'bridge' },
      { title: 'Fillings', desc: 'Discreet fillings that blend with your natural teeth.', icon: 'filling' },
    ],
  },
  {
    title: 'Cosmetic Dentistry',
    items: [
      { title: 'Teeth Whitening', desc: 'A brighter, more confident smile in a single visit.', icon: 'whitening' },
      { title: 'Veneers', desc: 'Custom veneers to refine shape, shade and alignment.', icon: 'veneer' },
      { title: 'Smile Makeovers', desc: 'A complete plan to transform your smile.', icon: 'cosmetic' },
    ],
  },
  {
    title: 'Orthodontics',
    items: [
      { title: 'Invisalign', desc: 'A discreet, clear-aligner approach to straightening.', icon: 'aligner' },
      { title: 'Clear Aligners', desc: 'Nearly invisible aligners for a straighter smile.', icon: 'aligner' },
      { title: 'Braces', desc: 'Reliable orthodontic care for all ages.', icon: 'braces' },
    ],
  },
  {
    title: 'Implant Dentistry',
    items: [
      { title: 'Single Dental Implants', desc: 'A permanent, natural-feeling replacement option.', icon: 'implant' },
      { title: 'Implant-Supported Crowns', desc: 'Crowns anchored on implants for lasting support.', icon: 'crown' },
      { title: 'Implant Consultations', desc: 'A clear assessment of your implant options.', icon: 'checkup' },
    ],
  },
]

export const journey = [
  { num: '01', title: 'Tell us about your concerns', desc: "We'll discuss your dental concerns, goals and previous treatment history." },
  { num: '02', title: 'Comprehensive examination', desc: 'Your dentist will assess your oral health and identify areas that may need attention.' },
  { num: '03', title: 'Understand your options', desc: "We'll explain the findings and discuss suitable treatment options." },
  { num: '04', title: 'Plan your next step', desc: "You'll receive a personalized treatment plan based on your needs." },
]

export const testimonials = [
  {
    quote:
      'The entire experience felt comfortable and well organized. The dentist explained everything clearly and answered all my questions.',
    name: 'Riya M.',
  },
  {
    quote:
      'The clinic has a very welcoming environment, and I appreciated how clearly the treatment options were explained.',
    name: 'Arjun K.',
  },
  {
    quote:
      'Professional team, clean clinic and a smooth experience from consultation to follow-up.',
    name: 'Sneha K.',
  },
]

export const beforeAfter = [
  {
    title: 'Smile Whitening',
    desc: 'Brightening shade for a more confident smile.',
    image: img('1596178065887-1198b6148b2b', 900),
  },
  {
    title: 'Clear Aligners',
    desc: 'Gradual, discreet alignment over several months.',
    image: img('1606811971618-4486d14f3f99', 900),
  },
  {
    title: 'Cosmetic Restoration',
    desc: 'Restoring the look and function of damaged teeth.',
    image: img('1629909613654-28e377c37b09', 900),
  },
]

export const faqs = [
  {
    q: 'Do I need an appointment?',
    a: 'Appointments are recommended so our team can give you enough time for your consultation.',
  },
  {
    q: 'How often should I visit the dentist?',
    a: 'Regular dental checkups can help identify problems early. Your dentist can recommend a schedule based on your individual needs.',
  },
  {
    q: 'Do you offer Invisalign?',
    a: 'Yes. PearlCare offers consultations for clear aligners and orthodontic treatment.',
  },
  {
    q: 'Do you provide emergency dental appointments?',
    a: 'Contact the clinic and our team will advise you on the appropriate next step.',
  },
  {
    q: 'Do you accept children?',
    a: 'Yes. We provide dental care for children as well as adults.',
  },
]

export const images = {
  hero: img('1629909613654-28e377c37b09', 1100),
  aboutClinic: img('1588776814546-1ffcf47267a5', 1000),
  why: img('1606811971618-4486d14f3f99', 1000),
  dentistPortrait: dentist.image,
  clinicInterior: img('1584515933487-779824d29309', 1100),
  smilingPatient: img('1544005313-94ddf0286df2', 900),
  team: img('1598256989800-fe5f95da9787', 1100),
  equipment: img('1594736797933-d0501ba2fe65', 900),
}

export const treatmentOptions = [
  'General Checkup',
  'Cleaning',
  'Root Canal',
  'Dental Implant',
  'Invisalign / Aligners',
  'Braces',
  'Cosmetic Dentistry',
  'Other',
]
