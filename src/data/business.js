// Single source of truth. Anything not known for certain is null/empty and the site adapts:
// nothing is shown, and nothing is invented, until you fill it in.
//
// Confirmed: business name, Livermore CA, phone (925) 352-6738.
// Everything else must come from the owner.

export const BIZ = {
  name: 'Snoopy’s Professional Auto Detailing',
  short: 'Snoopy’s',
  city: 'Livermore',
  region: 'CA',
  phone: '(925) 352-6738',
  tel: '+19253526738',
  email: null, // shown if set
  instagram: null, // full URL, shown if set
  facebook: null,
  yelp: null,
}

// Nearby towns actually served, e.g. ['Pleasanton', 'Dublin']. Empty until confirmed.
export const ALSO_SERVING = []

// What the owner actually offers. Empty until confirmed: the section is hidden when empty.
// Format: { title: 'Interior detail', text: 'One short sentence.' }
export const SERVICES = []

// Short, true statements (e.g. 'Mobile service', 'Ceramic coating') — only if confirmed.
export const FACTS = []

// Business hours as strings, e.g. ['Mon–Sat 8am–6pm']. Empty until confirmed.
export const HOURS = []

// Plain-text prices if the owner wants them shown, e.g. [{ label: 'Interior detail', price: 'from $150' }]
export const PRICES = []

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/contact', label: 'Get a quote' },
]
