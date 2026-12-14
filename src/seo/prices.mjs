import { formatCost } from './guide-tools-model.mjs';

// ABUJA's starting rates in CHF. Market estimates in the calculators are independent.
export const rates = {
  website: 1990,
  annualMaintenance: 200,
  wooCommerce: 2990,
  customShop: 5990,
  mobileApp: 4990,
  webApp: 5990,
  portal: 6990,
  audit: 490,
  landingDesign: 690,
  websiteDesign: 1290,
  mobileDesign: 1990,
  dashboardDesign: 2490,
};

export const chf = amount => formatCost([amount, amount], 'de');
export const prices = Object.fromEntries(Object.entries(rates).map(([key, value]) => [key, chf(value)]));

export function fillPrices(template) {
  return template.replaceAll(/%%PRICE_(\w+)%%/g, (_, key) => {
    if (!Object.hasOwn(prices, key)) throw new Error(`Unknown ABUJA price: ${key}`);
    return prices[key];
  });
}
