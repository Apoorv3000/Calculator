import React from 'react';
import { BUSINESS_VALUE_PER_LEAD, MARKET_QUOTE_TO_SALE_RATE } from '../../utils/constants';
import { fmtCurrency } from '../../utils/formatters';
import SelectField from './SelectField';

export default function BusinessValueSection({
  selectedMarket,
  onMarketChange,
  additionalQuotes,
  estimatedSales
}) {
  const quoteToSaleRate = MARKET_QUOTE_TO_SALE_RATE[selectedMarket] ?? 0;

  const marketOptions = [
    { value: 'AU', label: 'AU' },
    { value: 'NZ', label: 'NZ' },
    { value: 'ZA', label: 'ZA' },
    { value: 'PH', label: 'PH' },
    { value: 'TH', label: 'TH' },
    { value: 'VN', label: 'VN' },
  ];

  return (
    <section className="bg-white rounded-xl border p-5 mb-6">
      <h4 className="text-sm font-semibold text-gray-700 mb-3">Business value</h4>

      <SelectField
        label="Market"
        value={selectedMarket}
        onChange={onMarketChange}
        options={marketOptions}
        className="mb-4"
      />

      <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
        <div className="p-3 rounded-md bg-gray-50">
          <div className="text-xs">Quote → Sale conversion rate</div>
          <div className="font-medium text-gray-800">
            {(quoteToSaleRate * 100).toFixed(1) + "%"}
          </div>
        </div>

        <div className="p-3 rounded-md bg-yellow-100 border border-yellow-300 rounded-xl shadow-sm">
          <div className="text-xs">Potential additional business value</div>
          <div className="font-medium text-yellow-800">
            {fmtCurrency(estimatedSales * BUSINESS_VALUE_PER_LEAD)}
          </div>
        </div>

        <div className="p-3 rounded-md bg-gray-50 col-span-2">
          <div className="text-xs">Additional quotes (monthly)</div>
          <div className="font-medium text-gray-800">
            {Math.round(additionalQuotes).toLocaleString()}
          </div>
          <div className="text-sm text-gray-500 mt-1">
            Sales value = additional quotes × quote-to-sale conversion × average sale value
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-500 mt-4">
        These values are reported considering a 365-day waiting period for sales and are based on
        all-market lead-to-sale conversion data from 2024.
      </p>
    </section>
  );
}
