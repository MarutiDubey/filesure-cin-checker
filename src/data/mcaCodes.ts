/**
 * Reference tables for Indian MCA CIN & LLPIN validation.
 *
 * Sources consulted during Phase 1 research:
 * - MCA CIN 21-char format overview (Companies Act / RoC structure):
 *   https://www.mca.gov.in/
 * - State/RoC jurisdiction codes (including legacy/updated transitions such as OR->OD, TG/TS, UT/UR):
 *   Cross-checked across MCA-aligned registries & public references.
 *
 * Known ambiguities documented transparently in implementation-notes.md:
 * - Telangana (TG vs TS): Conflicting sources label each as primary vs legacy; both accepted with a neutral note.
 * - Odisha (OD vs OR): OD used for newer incorporations; OR appears on legacy CINs.
 * - Uttarakhand (UT / UR / UK): UT and legacy UR accepted; UK is marked as an alternate code seen in some references.
 * - Sub-RoC codes (PN, MR, DC, TZ, UW, WR, AD) and ME collision (Nagpur sub-RoC vs legacy Meghalaya):
 *   Clearly annotated so the UI never hides ambiguity or silently guesses a misleading jurisdiction.
 */

export interface CodeEntry {
  label: string;
  note?: string;
}

export const LISTING_STATUS_CODES: Record<string, CodeEntry> = {
  L: { label: 'Listed' },
  U: { label: 'Unlisted' },
};

export const STATE_CODES: Record<string, CodeEntry> = {
  // Primary Indian states and Union Territories
  AN: { label: 'Andaman and Nicobar Islands' },
  AP: { label: 'Andhra Pradesh' },
  AR: { label: 'Arunachal Pradesh' },
  AS: { label: 'Assam' },
  BR: { label: 'Bihar' },
  CG: { label: 'Chhattisgarh' },
  CH: { label: 'Chandigarh' },
  DD: {
    label: 'Daman and Diu',
    note: 'Legacy territory code (now merged with Dadra and Nagar Haveli); does not establish current office location.',
  },
  DL: { label: 'Delhi' },
  DN: {
    label: 'Dadra and Nagar Haveli',
    note: 'Legacy territory code (now merged with Daman and Diu); does not establish current office location.',
  },
  GA: { label: 'Goa' },
  GJ: { label: 'Gujarat' },
  HP: { label: 'Himachal Pradesh' },
  HR: { label: 'Haryana' },
  JH: { label: 'Jharkhand' },
  JK: {
    label: 'Jammu and Kashmir',
    note: 'Encoded regional code; older CINs may not distinguish between Jammu & Kashmir and Ladakh.',
  },
  KA: { label: 'Karnataka' },
  KL: { label: 'Kerala' },
  LA: { label: 'Ladakh' },
  LD: { label: 'Lakshadweep' },
  MH: { label: 'Maharashtra' },
  ML: { label: 'Meghalaya' },
  MN: { label: 'Manipur' },
  MP: { label: 'Madhya Pradesh' },
  MZ: { label: 'Mizoram' },
  NL: { label: 'Nagaland' },
  OD: { label: 'Odisha' },
  PB: { label: 'Punjab' },
  PY: { label: 'Puducherry' },
  RJ: { label: 'Rajasthan' },
  SK: { label: 'Sikkim' },
  TN: { label: 'Tamil Nadu' },
  TR: { label: 'Tripura' },
  UP: { label: 'Uttar Pradesh' },
  UT: { label: 'Uttarakhand' },
  WB: { label: 'West Bengal' },

  // Telangana (sources conflict on primary vs legacy — both accepted with neutral note)
  TG: {
    label: 'Telangana',
    note: 'Both TG and TS appear in CIN sources; verify exact RoC record on MCA if needed.',
  },
  TS: {
    label: 'Telangana',
    note: 'Both TG and TS appear in CIN sources; verify exact RoC record on MCA if needed.',
  },

  // Documented legacy / alternate codes
  OR: { label: 'Odisha', note: 'Legacy state code (newer registrations use OD).' },
  BH: { label: 'Bihar', note: 'Legacy state code (newer registrations use BR).' },
  CT: { label: 'Chhattisgarh', note: 'Legacy state code (newer registrations use CG).' },
  MI: { label: 'Mizoram', note: 'Legacy state code (newer registrations use MZ).' },
  UR: { label: 'Uttarakhand', note: 'Legacy state code (newer registrations use UT).' },
  UK: {
    label: 'Uttarakhand',
    note: 'Alternate code reported in some references; primary MCA code is typically UT.',
  },

  // Restructured / sub-RoC codes reported in secondary registries
  AD: { label: 'Andhra Pradesh', note: 'Sub-RoC / alternate code reported in some MCA filings.' },
  DC: { label: 'Delhi (RoC Delhi-II)', note: 'Restructured sub-RoC jurisdiction code.' },
  PN: { label: 'Maharashtra (RoC Pune)', note: 'Sub-RoC jurisdiction code for Pune.' },
  MR: { label: 'Maharashtra (RoC Mumbai-II)', note: 'Restructured sub-RoC jurisdiction code.' },
  TZ: { label: 'Tamil Nadu (RoC Coimbatore)', note: 'Sub-RoC jurisdiction code.' },
  UW: { label: 'Uttar Pradesh (RoC UP-II / Noida)', note: 'Restructured sub-RoC jurisdiction code.' },
  WR: { label: 'West Bengal (RoC Kolkata-II)', note: 'Restructured sub-RoC jurisdiction code.' },
  ME: {
    label: 'Maharashtra (Nagpur) / Meghalaya (legacy)',
    note: 'Ambiguous code: secondary references list ME for both Nagpur sub-RoC and legacy Meghalaya.',
  },
};

export const COMPANY_TYPE_CODES: Record<string, CodeEntry> = {
  PLC: { label: 'Public Limited Company' },
  PTC: { label: 'Private Limited Company' },
  OPC: { label: 'One Person Company' },
  GOI: { label: 'Government of India Company (Central Govt.)' },
  SGC: { label: 'State Government Company' },
  NPL: { label: 'Not-for-Profit Company (Section 8)' },
  ULL: { label: 'Public Unlimited Liability Company' },
  ULT: { label: 'Private Unlimited Liability Company' },
  FLC: {
    label: 'Financial Lease / Foreign Public Company (FLC)',
    note: 'Government manuals differ: some describe FLC as a public financial lease company while others describe a foreign public limited company. Check MCA master data for the exact classification.',
  },
  FTC: {
    label: 'Subsidiary of a Foreign Company',
    note: 'Older and newer government manuals describe FTC slightly differently; verify exact entity classification on MCA records.',
  },
  GAP: {
    label: 'General Association (Public)',
    note: 'Government manuals use varying expansions for GAP; consult official MCA records for the exact classification.',
  },
  GAT: {
    label: 'General Association (Private)',
    note: 'Government manuals use varying expansions for GAT; consult official MCA records for the exact classification.',
  },
};

/**
 * Earliest year of statutory Indian company registration under historic Companies Acts
 * (Joint Stock Companies Act, 1850). Upper bound is computed dynamically at runtime.
 */
export const MIN_INCORPORATION_YEAR = 1850;

export const MAX_RECOMMENDED_BATCH_SIZE = 5000;
