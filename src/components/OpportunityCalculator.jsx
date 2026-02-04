import React, { useState, useMemo } from "react";
import AddingCTATab from "./tabs/AddingCTATab";
import PercentUpliftTab from "./tabs/PercentUpliftTab";
import TestDurationTab from "./tabs/TestDurationTab";
import { TABS, MARKET_QUOTE_TO_SALE_RATE } from "../utils/constants";
import {
  calculateExpectedEngagements,
  calculateAdditionalQuotes,
  calculateCurrentCR,
  calculateNewCR,
  calculateAdditionalTransactions,
  calculateEstimatedSales,
  estimateTestDuration,
} from "../utils/calculations";

export default function OpportunityCalculator() {
  const [activeTab, setActiveTab] = useState(TABS.ADDING_CTA);
  const [selectedMarket, setSelectedMarket] = useState("AU");

  // Adding a CTA tab state
  const [visitors, setVisitors] = useState(18268);
  const [currentEngagementRate, setCurrentEngagementRate] = useState(1);
  const [expectedEngagementRate, setExpectedEngagementRate] = useState(1.5);
  const [completionRate, setCompletionRate] = useState(5.6);
  const [decimals, setDecimals] = useState(2);

  // % Uplift tab state
  const [segmentVisits, setSegmentVisits] = useState(1000);
  const [segmentSubmits, setSegmentSubmits] = useState(56);
  const [expectedUpliftPercent, setExpectedUpliftPercent] = useState(10);
  const [segmentDecimals] = useState(2);

  // Test duration tab state
  const [confidenceLevel, setConfidenceLevel] = useState(95);
  const [statisticalPower, setStatisticalPower] = useState(80);
  const [baselineCR, setBaselineCR] = useState(0);
  const [dailyVisitors, setDailyVisitors] = useState(0);
  const [customUplift, setCustomUplift] = useState(0);

  const quoteToSaleRate = useMemo(() => {
    return MARKET_QUOTE_TO_SALE_RATE[selectedMarket] ?? 0;
  }, [selectedMarket]);

  // Computed values - Adding a CTA
  const expectedEngagements = useMemo(() => {
    return calculateExpectedEngagements(visitors, expectedEngagementRate);
  }, [visitors, expectedEngagementRate]);

  const additionalQuotes = useMemo(() => {
    return calculateAdditionalQuotes(expectedEngagements, completionRate);
  }, [expectedEngagements, completionRate]);

  const estimatedSalesFromCTA = useMemo(() => {
    return calculateEstimatedSales(additionalQuotes, quoteToSaleRate);
  }, [additionalQuotes, quoteToSaleRate]);

  // Computed values - % Uplift
  const currentCR = useMemo(() => {
    return calculateCurrentCR(segmentVisits, segmentSubmits);
  }, [segmentVisits, segmentSubmits]);

  const newCR = useMemo(() => {
    return calculateNewCR(currentCR, expectedUpliftPercent);
  }, [currentCR, expectedUpliftPercent]);

  const additionalTransactions = useMemo(() => {
    return calculateAdditionalTransactions(segmentVisits, currentCR, newCR);
  }, [segmentVisits, currentCR, newCR]);

  const estimatedSalesFromUplift = useMemo(() => {
    return calculateEstimatedSales(additionalTransactions, quoteToSaleRate);
  }, [additionalTransactions, quoteToSaleRate]);

  // Test duration helper
  const estimateDays = (upliftPercent) => {
    return estimateTestDuration(
      upliftPercent,
      baselineCR,
      dailyVisitors,
      confidenceLevel,
      statisticalPower
    );
  };

  const tabButtonClass = (isActive) => {
    return (
      "px-4 py-2 rounded-lg font-medium " +
      (isActive ? "bg-white shadow text-gray-900" : "text-gray-600")
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-violet-600 to-purple-700 p-6 flex items-start justify-center">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl p-6">
        <header className="mb-4">
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
            <span className="text-3xl">📊</span>
            Opportunity Calculator
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Estimate additional quotes or model uplift impact for a specific segment.
          </p>
        </header>

        {/* Tabs */}
        <div className="bg-gray-50 rounded-xl p-2 mb-6 flex gap-2">
          <button
            onClick={() => setActiveTab(TABS.ADDING_CTA)}
            className={tabButtonClass(activeTab === TABS.ADDING_CTA)}
          >
            Adding a CTA
          </button>

          <button
            onClick={() => setActiveTab(TABS.PERCENT_UPLIFT)}
            className={tabButtonClass(activeTab === TABS.PERCENT_UPLIFT)}
          >
            % Uplift
          </button>

          <button
            onClick={() => setActiveTab(TABS.TEST_DURATION)}
            className={tabButtonClass(activeTab === TABS.TEST_DURATION)}
          >
            Days to Complete the Test
          </button>
        </div>

        {/* Tab content */}
        {activeTab === TABS.ADDING_CTA && (
          <AddingCTATab
            visitors={visitors}
            setVisitors={setVisitors}
            currentEngagementRate={currentEngagementRate}
            setCurrentEngagementRate={setCurrentEngagementRate}
            expectedEngagementRate={expectedEngagementRate}
            setExpectedEngagementRate={setExpectedEngagementRate}
            completionRate={completionRate}
            setCompletionRate={setCompletionRate}
            decimals={decimals}
            setDecimals={setDecimals}
            expectedEngagements={expectedEngagements}
            additionalQuotes={additionalQuotes}
            estimatedSales={estimatedSalesFromCTA}
            selectedMarket={selectedMarket}
            setSelectedMarket={setSelectedMarket}
          />
        )}

        {activeTab === TABS.PERCENT_UPLIFT && (
          <PercentUpliftTab
            segmentVisits={segmentVisits}
            setSegmentVisits={setSegmentVisits}
            segmentSubmits={segmentSubmits}
            setSegmentSubmits={setSegmentSubmits}
            expectedUpliftPercent={expectedUpliftPercent}
            setExpectedUpliftPercent={setExpectedUpliftPercent}
            currentCR={currentCR}
            newCR={newCR}
            additionalTransactions={additionalTransactions}
            estimatedSales={estimatedSalesFromUplift}
            selectedMarket={selectedMarket}
            setSelectedMarket={setSelectedMarket}
            segmentDecimals={segmentDecimals}
          />
        )}

        {activeTab === TABS.TEST_DURATION && (
          <TestDurationTab
            confidenceLevel={confidenceLevel}
            setConfidenceLevel={setConfidenceLevel}
            statisticalPower={statisticalPower}
            setStatisticalPower={setStatisticalPower}
            baselineCR={baselineCR}
            setBaselineCR={setBaselineCR}
            dailyVisitors={dailyVisitors}
            setDailyVisitors={setDailyVisitors}
            customUplift={customUplift}
            setCustomUplift={setCustomUplift}
            estimateDays={estimateDays}
          />
        )}

        <footer className="mt-6 text-xs text-gray-500">
          Tip: Use the % Uplift tab to quickly model uplift scenarios for a specific
          cohort. Switch to "Adding a CTA" to estimate CTA-driven quote generation.
        </footer>
      </div>
    </div>
  );
}
