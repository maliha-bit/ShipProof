// Dummy data for the prototype. Names, banks and amounts are invented.
const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=70`;

export const IMAGES = {
  port: u('photo-1578575437130-527eed3abbec'),
  factory: u('photo-1586528116311-ad8dd3c8310d'),
  truck: u('photo-1601584115197-04ecc0da31d7'),
};

export const STEP_TYPES = ['Bank', 'Documents', 'Customs', 'Delivery'];

const steps = (owners, states, dues) =>
  STEP_TYPES.map((type, i) => ({ type, owner: owners[i], state: states[i], due: dues[i] }));

export const SHIPMENTS = [
  {
    id: 'SH-104', buyer: 'Nordvik Apparel AB', goods: 'Cotton yarn, 42 t', lc: 'LC-0921/26',
    bank: 'Meghna Commercial Bank', vessel: 'MV Karnaphuli Star', eta: '06 Dec', freeDays: 4,
    dwell: 5, risk: 85000, hoursLeft: 18,
    steps: steps(
      ['Nusrat J. (Bank desk)', 'Tanvir H. (Docs)', 'Rafiq A. (C&F clerk)', 'Kamal U. (Transport)'],
      ['done', 'done', 'late', 'todo'],
      ['02 Dec', '04 Dec', 'Today 3:00 PM', '07 Dec']
    ),
  },
  {
    id: 'SH-107', buyer: 'Lindqvist Home', goods: 'Dyes & chemicals, 18 t', lc: 'LC-0944/26',
    bank: 'Padma Trust Bank', vessel: 'MV Sea Lotus', eta: '07 Dec', freeDays: 4,
    dwell: 3, risk: 42000, hoursLeft: 30,
    steps: steps(
      ['Nusrat J. (Bank desk)', 'Mitu R. (Docs)', 'Rafiq A. (C&F clerk)', 'Kamal U. (Transport)'],
      ['done', 'risk', 'todo', 'todo'],
      ['03 Dec', 'Today 6:00 PM', '08 Dec', '09 Dec']
    ),
  },
  {
    id: 'SH-111', buyer: 'Bergmann Textil GmbH', goods: 'Spare parts, 3 t', lc: 'LC-0951/26',
    bank: 'Meghna Commercial Bank', vessel: 'MV Bay Pioneer', eta: '10 Dec', freeDays: 4,
    dwell: 0, risk: 15000, hoursLeft: 72,
    steps: steps(
      ['Sadia K. (Bank desk)', 'Tanvir H. (Docs)', 'Jahid M. (C&F clerk)', 'Kamal U. (Transport)'],
      ['risk', 'todo', 'todo', 'todo'],
      ['Tomorrow 11:00 AM', '08 Dec', '11 Dec', '12 Dec']
    ),
  },
  {
    id: 'SH-098', buyer: 'Nordvik Apparel AB', goods: 'Polyester fibre, 30 t', lc: 'LC-0887/26',
    bank: 'Padma Trust Bank', vessel: 'MV Meghna Pride', eta: '29 Nov', freeDays: 4,
    dwell: 3, risk: 0, hoursLeft: 0,
    steps: steps(
      ['Nusrat J. (Bank desk)', 'Mitu R. (Docs)', 'Jahid M. (C&F clerk)', 'Kamal U. (Transport)'],
      ['done', 'done', 'done', 'done'],
      ['24 Nov', '26 Nov', '30 Nov', '01 Dec']
    ),
  },
  {
    id: 'SH-102', buyer: 'Aurora Knitwear', goods: 'Accessories, 6 t', lc: 'LC-0903/26',
    bank: 'Meghna Commercial Bank', vessel: 'MV Sangu Express', eta: '03 Dec', freeDays: 4,
    dwell: 2, risk: 0, hoursLeft: 48,
    steps: steps(
      ['Sadia K. (Bank desk)', 'Mitu R. (Docs)', 'Jahid M. (C&F clerk)', 'Kamal U. (Transport)'],
      ['done', 'done', 'done', 'todo'],
      ['28 Nov', '30 Nov', '04 Dec', '06 Dec']
    ),
  },
];

// AI-extracted LC fields for SH-104; `check` = low OCR confidence, needs a person.
export const LC_FIELDS = [
  { key: 'LC number', value: 'LC-0921/26', conf: 99 },
  { key: 'Issuing bank', value: 'Meghna Commercial Bank', conf: 97 },
  { key: 'Amount (USD)', value: '1,84,500.00', conf: 71, check: true },
  { key: 'Latest shipment date', value: '28 Nov 2026', conf: 95 },
  { key: 'HS code', value: '5205.12', conf: 64, check: true },
  { key: 'Port of discharge', value: 'Chattogram, BD', conf: 98 },
];

export const ESCALATION_RULES = [
  'Step 2 h before deadline with no update → SMS to step owner',
  'Deadline passed → SMS to commercial manager',
  'Still silent after 4 h → SMS to factory owner',
];

// Carbon Proof sample for PO-2231
export const CARBON = {
  po: 'PO-2231', buyer: 'Nordvik Apparel AB', perKg: 2.1, prev: 1.8, output: 18400,
  sources: [
    { name: 'Grid electricity', kg: 21800, note: '31,400 kWh × grid factor' },
    { name: 'Diesel generator', kg: 12100, note: '4,520 L × 2.68 kg/L' },
    { name: 'Inbound trucking', kg: 4740, note: '1,160 km × 4.1 t' },
  ],
  // diesel litres per tonne of output
  diesel: [
    { m: 'Jul', v: 201 }, { m: 'Aug', v: 196 }, { m: 'Sep', v: 208 },
    { m: 'Oct', v: 199 }, { m: 'Nov', v: 202 }, { m: 'Dec', v: 246 },
  ],
};
