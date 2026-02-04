// Business value constants
export const BUSINESS_VALUE_PER_LEAD = 32400; // dollars per quote / lead

// Market-specific quote to sale conversion rates
export const MARKET_QUOTE_TO_SALE_RATE = {
  AU: 0.213,
  NZ: 0.066,
  ZA: 0.025,
  PH: 0.01,
  TH: 0.011,
  VN: 0.007,
};

// Test duration constants
export const Z_SCORES_CONFIDENCE = { 90: 1.645, 95: 1.96, 99: 2.576 };
export const Z_SCORES_POWER = { 80: 0.84, 85: 1.04, 90: 1.28 };

// Tab identifiers
export const TABS = {
  ADDING_CTA: 'adding_cta',
  PERCENT_UPLIFT: 'percent_uplift',
  TEST_DURATION: 'test_duration',
};
