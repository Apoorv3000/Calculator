import React from 'react';
import InputField from '../shared/InputField';
import BusinessValueSection from '../shared/BusinessValueSection';
import { fmtFixed } from '../../utils/formatters';

export default function PercentUpliftTab({
  segmentVisits,
  setSegmentVisits,
  segmentSubmits,
  setSegmentSubmits,
  expectedUpliftPercent,
  setExpectedUpliftPercent,
  currentCR,
  newCR,
  additionalTransactions,
  estimatedSales,
  selectedMarket,
  setSelectedMarket,
  segmentDecimals
}) {
  return (
    <section className="bg-white rounded-xl border p-5">
      <h2 className="font-semibold text-gray-700 mb-3">Basic information</h2>

      <div className="grid grid-cols-1 gap-4 mb-4">
        <InputField
          label="Monthly visits to the segment"
          value={segmentVisits}
          onChange={setSegmentVisits}
        />

        <InputField
          label="How many of them submitted form"
          value={segmentSubmits}
          onChange={setSegmentSubmits}
        />

        <div>
          <label className="block text-sm text-gray-600 mb-2">
            Conversion rate (auto)
          </label>
          <div className="p-3 rounded-md bg-gray-50 border">
            <div className="text-xs text-gray-500">Submitted / Monthly visits</div>
            <div className="font-medium text-gray-800 text-lg">
              {fmtFixed(currentCR, segmentDecimals)}%
            </div>
          </div>
        </div>

        <InputField
          label="Expected uplift (relative % increase)"
          value={expectedUpliftPercent}
          onChange={setExpectedUpliftPercent}
          step="0.1"
          suffix="% (relative)"
          helperText="This increases the current conversion rate by the percentage you enter. Example: enter 10 for a 10% relative uplift (CR × 1.10)."
        />
      </div>

      <section className="rounded-xl p-5 bg-gradient-to-r from-indigo-100 to-purple-100 mb-6">
        <div className="flex items-start gap-4">
          <div>
            <p className="text-sm text-gray-600">
              Additional quotes generated per month
            </p>
            <h3 className="text-4xl font-extrabold text-gray-800 -mt-1">
              {additionalTransactions.toLocaleString()}
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              after applying expected uplift
            </p>
          </div>
          <div className="ml-auto text-right text-sm text-gray-600">
            <p>
              Current CR<br />
              <span className="font-semibold text-gray-800">
                {fmtFixed(currentCR, segmentDecimals)}%
              </span>
            </p>
            <p className="mt-3">
              New CR<br />
              <span className="font-semibold text-indigo-700">
                {fmtFixed(newCR, segmentDecimals)}%
              </span>
            </p>
          </div>
        </div>
      </section>

      <BusinessValueSection
        selectedMarket={selectedMarket}
        onMarketChange={setSelectedMarket}
        additionalQuotes={additionalTransactions}
        estimatedSales={estimatedSales}
      />

      <div className="mt-4 text-sm text-gray-600">
        <p>
          <strong>How it works:</strong> Conversion rate = (submitted / monthly visits)
          × 100 (shown up to 2 decimals). Expected uplift is treated as a relative
          percentage increase on the current CR. Additional transactions = new
          conversions − current conversions.
        </p>
      </div>
    </section>
  );
}
