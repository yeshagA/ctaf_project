// Source: GGGI Assembly Member States and Membership Dates, published by GGGI, Jan 6, 2026.
// 54 member states as of that publication. OECS is a regional body (not a single
// country), so it has no ISO flag code — it renders with a globe icon instead.
export const GGGI_COUNTRIES = [
  { name: 'Denmark', code: 'DK' },
  { name: 'Guyana', code: 'GY' },
  { name: 'Kiribati', code: 'KI' },
  { name: 'Philippines', code: 'PH' },
  { name: 'Republic of Korea', code: 'KR' },
  { name: 'Viet Nam', code: 'VN' },
  { name: 'Cambodia', code: 'KH' },
  { name: 'Qatar', code: 'QA' },
  { name: 'Papua New Guinea', code: 'PG' },
  { name: 'United Arab Emirates', code: 'AE' },
  { name: 'United Kingdom', code: 'GB' },
  { name: 'Ethiopia', code: 'ET' },
  { name: 'Norway', code: 'NO' },
  { name: 'Fiji', code: 'FJ' },
  { name: 'Jordan', code: 'JO' },
  { name: 'Mongolia', code: 'MN' },
  { name: 'Costa Rica', code: 'CR' },
  { name: 'Indonesia', code: 'ID' },
  { name: 'Australia', code: 'AU' },
  { name: 'Mexico', code: 'MX' },
  { name: 'Vanuatu', code: 'VU' },
  { name: 'Senegal', code: 'SN' },
  { name: 'Hungary', code: 'HU' },
  { name: 'Thailand', code: 'TH' },
  { name: 'Rwanda', code: 'RW' },
  { name: 'Peru', code: 'PE' },
  { name: 'Lao PDR', code: 'LA' },
  { name: 'Paraguay', code: 'PY' },
  { name: 'Tonga', code: 'TO' },
  { name: 'Sri Lanka', code: 'LK' },
  { name: 'Uzbekistan', code: 'UZ' },
  { name: 'Burkina Faso', code: 'BF' },
  { name: 'Uganda', code: 'UG' },
  { name: 'OECS', code: null },
  { name: 'Angola', code: 'AO' },
  { name: 'Ecuador', code: 'EC' },
  { name: 'Kyrgyz Republic', code: 'KG' },
  { name: "Côte d'Ivoire", code: 'CI' },
  { name: 'Colombia', code: 'CO' },
  { name: 'Nicaragua', code: 'NI' },
  { name: 'Pakistan', code: 'PK' },
  { name: 'Turkmenistan', code: 'TM' },
  { name: 'Bahrain', code: 'BH' },
  { name: 'Nepal', code: 'NP' },
  { name: 'Kazakhstan', code: 'KZ' },
  { name: 'Zambia', code: 'ZM' },
  { name: 'El Salvador', code: 'SV' },
  { name: 'Togo', code: 'TG' },
  { name: 'Tajikistan', code: 'TJ' },
  { name: 'Kenya', code: 'KE' },
  { name: 'Benin', code: 'BJ' },
  { name: 'Algeria', code: 'DZ' },
  { name: 'Morocco', code: 'MA' },
  { name: 'Solomon Islands', code: 'SB' },
];

// Converts an ISO-2 code to its flag emoji (regional indicator symbols).
export function flagFromCode(code) {
  if (!code) return '🌐';
  return code
    .toUpperCase()
    .replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt(0)));
}

export const TECH_CATEGORIES = [
  'Renewable Energy',
  'Carbon Measurement (MRV)',
  'Smart Grid',
  'Climate Risk Mapping',
  'Other',
];