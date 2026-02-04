import React from 'react';
import InputField from '../shared/InputField';
import SelectField from '../shared/SelectField';

export default function TestDurationTab({
  confidenceLevel,
  setConfidenceLevel,
  statisticalPower,
  setStatisticalPower,
  baselineCR,
  setBaselineCR,
  dailyVisitors,
  setDailyVisitors,
  customUplift,
  setCustomUplift,
  estimateDays
}) {
  const confidenceOptions = [
    { value: 90, label: '90%' },
    { value: 95, label: '95%' },
    { value: 99, label: '99%' },
  ];

  const powerOptions = [
    { value: 80, label: '80%' },
    { value: 85, label: '85%' },
    { value: 90, label: '90%' },
  ];

  return (
    <section className="bg-white rounded-xl border p-5">
      <h2 className="font-semibold text-gray-700 mb-4">Days to Complete the Test</h2>

      <section className="bg-gray-50 rounded-xl p-5 border">
        <h3 className="font-semibold text-gray-700 mb-4">Basic information</h3>

        <div className="grid grid-cols-1 gap-4">
          <SelectField
            label="Confidence level (%)"
            value={confidenceLevel}
            onChange={(val) => setConfidenceLevel(Number(val))}
            options={confidenceOptions}
          />

          <SelectField
            label="Statistical power (%)"
            value={statisticalPower}
            onChange={(val) => setStatisticalPower(Number(val))}
            options={powerOptions}
          />

          <InputField
            label="Baseline conversion rate (%)"
            value={baselineCR}
            onChange={setBaselineCR}
            step="0.01"
            suffix="%"
          />

          <InputField
            label="Daily visitors (total)"
            value={dailyVisitors}
            onChange={setDailyVisitors}
          />

          <InputField
            label="Expected uplift (%)"
            value={customUplift}
            onChange={setCustomUplift}
            step="0.1"
            suffix="%"
          />
        </div>

        <div className="mt-6 text-sm text-gray-600">
          <p className="font-semibold mb-2">Assumptions</p>
          <ul className="list-disc list-inside space-y-1">
            <li>2 variants including control</li>
            <li>Equal traffic split</li>
            <li>Two-tailed test</li>
          </ul>
        </div>

        <div className="mt-6 rounded-xl p-4 bg-white border">
          <h4 className="text-sm font-semibold text-gray-700 mb-3">
            Estimated test duration (days)
          </h4>
          <div className="grid grid-cols-1 gap-2 text-sm text-gray-700">
            <div>
              5% uplift:{" "}
              <span className="font-semibold">{estimateDays(5) ?? "–"}</span>
            </div>
            <div>
              10% uplift:{" "}
              <span className="font-semibold">{estimateDays(10) ?? "–"}</span>
            </div>
            <div>
              Custom uplift:{" "}
              <span className="font-semibold">{estimateDays(customUplift) ?? "–"}</span>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            This is an estimate based on Adobe-style A/B test duration methodology.
          </p>
        </div>
      </section>
    </section>
  );
}
