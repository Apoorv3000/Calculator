import { Z_SCORES_CONFIDENCE, Z_SCORES_POWER } from './constants';

/**
 * Calculate expected engagements based on visitors and engagement rate
 * @param {number} visitors - Number of visitors
 * @param {number} engagementRate - Engagement rate as percentage
 * @returns {number} Expected engagements
 */
export const calculateExpectedEngagements = (visitors, engagementRate) => {
  const v = Number(visitors || 0);
  const er = Number(engagementRate || 0) / 100;
  return v * er;
};

/**
 * Calculate additional quotes based on engagements and completion rate
 * @param {number} engagements - Number of engagements
 * @param {number} completionRate - Completion rate as percentage
 * @returns {number} Additional quotes
 */
export const calculateAdditionalQuotes = (engagements, completionRate) => {
  const cr = Number(completionRate || 0) / 100;
  return engagements * cr;
};

/**
 * Calculate current conversion rate
 * @param {number} visits - Number of visits
 * @param {number} submits - Number of submits
 * @returns {number} Conversion rate as percentage
 */
export const calculateCurrentCR = (visits, submits) => {
  const v = Number(visits || 0);
  const s = Number(submits || 0);
  if (!v) return 0;
  return (s / v) * 100;
};

/**
 * Calculate new conversion rate with uplift
 * @param {number} currentCR - Current conversion rate as percentage
 * @param {number} upliftPercent - Uplift as percentage
 * @returns {number} New conversion rate as percentage
 */
export const calculateNewCR = (currentCR, upliftPercent) => {
  const uplift = Number(upliftPercent || 0);
  return currentCR * (1 + uplift / 100);
};

/**
 * Calculate additional transactions from uplift
 * @param {number} visits - Number of visits
 * @param {number} currentCR - Current conversion rate as percentage
 * @param {number} newCR - New conversion rate as percentage
 * @returns {number} Additional transactions
 */
export const calculateAdditionalTransactions = (visits, currentCR, newCR) => {
  const v = Number(visits || 0);
  const currentTrans = Math.round((currentCR / 100) * v);
  const newTrans = Math.round((newCR / 100) * v);
  return Math.max(0, newTrans - currentTrans);
};

/**
 * Calculate estimated sales
 * @param {number} additionalQuotes - Additional quotes or transactions
 * @param {number} quoteToSaleRate - Quote to sale conversion rate
 * @returns {number} Estimated sales
 */
export const calculateEstimatedSales = (additionalQuotes, quoteToSaleRate) => {
  return Number(additionalQuotes || 0) * quoteToSaleRate;
};

/**
 * Estimate test duration in days
 * @param {number} upliftPercent - Expected uplift as percentage
 * @param {number} baselineCR - Baseline conversion rate as percentage
 * @param {number} dailyVisitors - Daily visitors count
 * @param {number} confidenceLevel - Confidence level (90, 95, or 99)
 * @param {number} statisticalPower - Statistical power (80, 85, or 90)
 * @returns {number|null} Estimated days or null if invalid
 */
export const estimateTestDuration = (
  upliftPercent,
  baselineCR,
  dailyVisitors,
  confidenceLevel,
  statisticalPower
) => {
  if (!baselineCR || !dailyVisitors) return null;

  const p1 = baselineCR / 100;
  const p2 = p1 * (1 + upliftPercent / 100);
  if (p1 <= 0 || p2 <= 0) return null;

  const zAlpha = Z_SCORES_CONFIDENCE[confidenceLevel] || 1.96;
  const zBeta = Z_SCORES_POWER[statisticalPower] || 0.84;

  const pooledVar = p1 * (1 - p1) + p2 * (1 - p2);
  const diff = Math.abs(p2 - p1);

  const samplePerVariant = Math.pow(zAlpha + zBeta, 2) * pooledVar / Math.pow(diff, 2);

  const visitorsPerVariantPerDay = dailyVisitors / 2;
  if (!visitorsPerVariantPerDay) return null;

  return Math.ceil(samplePerVariant / visitorsPerVariantPerDay);
};
