import React from 'react';
import InputField from '../shared/InputField';
import BusinessValueSection from '../shared/BusinessValueSection';
import { fmt } from '../../utils/formatters';

export default function AddingCTATab({
  visitors,
  setVisitors,
  currentEngagementRate,
  setCurrentEngagementRate,
  expectedEngagementRate,
  setExpectedEngagementRate,
  completionRate,
  setCompletionRate,
  decimals,
  setDecimals,
  expectedEngagements,
  additionalQuotes,
  estimatedSales,
  selectedMarket,
  setSelectedMarket
}) {
  return (
    <>
      <section className="bg-gray-50 rounded-xl p-5 mb-6 border">
        <h2 className="font-semibold text-gray-700 mb-3">Basic information</h2>

        <InputField
          label="Page visits per month"
          value={visitors}
          onChange={setVisitors}
          className="mb-4"
        />

        <div className="grid grid-cols-2 gap-4">
          <InputField
            label="Current CTA engagement rate (%)"
            value={currentEngagementRate}
            onChange={setCurrentEngagementRate}
            step="0.01"
            suffix="%"
          />

          <InputField
            label="Expected CTA engagement rate (%)"
            value={expectedEngagementRate}
            onChange={setExpectedEngagementRate}
            step="0.01"
            suffix="%"
          />
        </div>

        <InputField
          label="Quote completion rate of CTA (%)"
          value={completionRate}
          onChange={setCompletionRate}
          step="0.01"
          suffix="%"
          className="mt-4"
        />

        <div className="flex items-center gap-3 mt-4">
          <label className="text-sm text-gray-600">Decimal places</label>
          <select
            value={decimals}
            onChange={(e) => setDecimals(Number(e.target.value))}
            className="ml-2 rounded-md border px-3 py-2 text-sm"
          >
            <option value={0}>0</option>
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={3}>3</option>
          </select>
          <div className="ml-auto text-sm text-gray-500">
            Calculations use the <strong>expected CTA engagement rate</strong>.
          </div>
        </div>
      </section>

      <section className="rounded-xl p-5 bg-gradient-to-r from-indigo-100 to-purple-100 mb-6">
        <div className="flex items-start gap-4">
          <div>
            <p className="text-sm text-gray-600">Additional quotes generated per month</p>
            <h3 className="text-4xl font-extrabold text-gray-800 -mt-1">
              {fmt(additionalQuotes, decimals)}
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              based on Expected CTA engagement rate
            </p>
          </div>
          <div className="ml-auto text-right text-sm text-gray-600">
            <p>
              Total visits<br />
              <span className="font-semibold text-gray-800">
                {Number(visitors).toLocaleString()}
              </span>
            </p>
            <p className="mt-3">
              Expected CTA engagements<br />
              <span className="font-semibold text-indigo-700">
                {fmt(expectedEngagements, decimals)}
              </span>
            </p>
          </div>
        </div>
      </section>

      <BusinessValueSection
        selectedMarket={selectedMarket}
        onMarketChange={setSelectedMarket}
        additionalQuotes={additionalQuotes}
        estimatedSales={estimatedSales}
      />

      <section className="bg-gray-50 rounded-xl p-5 mb-6 border">
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Breakdown</h4>
        <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
          <div className="p-3 rounded-md bg-gray-50">
            <div className="text-xs">Visitors</div>
            <div className="font-medium text-gray-800">
              {Number(visitors).toLocaleString()}
            </div>
          </div>

          <div className="p-3 rounded-md bg-gray-50">
            <div className="text-xs">CTA engagements (expected)</div>
            <div className="font-medium text-indigo-700">
              {fmt(expectedEngagements, decimals)}
            </div>
          </div>

          <div className="p-3 rounded-md bg-gray-50 col-span-2">
            <div className="text-xs">Quote completion rate</div>
            <div className="font-medium text-gray-800">{completionRate}%</div>
            <div className="text-sm text-gray-500 mt-1">
              Expected additional quotes:{" "}
              <span className="font-semibold">{fmt(additionalQuotes, decimals)}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
