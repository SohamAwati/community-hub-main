import { useState, useEffect } from "react";
import axios from "axios";
import { Cloud, TrendingUp, Calendar, AlertCircle } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ClimateInsights = () => {
  const [seasonalData, setSeasonalData] = useState(null);
  const [yearlyTrends, setYearlyTrends] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchClimateData();
  }, []);

  const fetchClimateData = async () => {
    try {
      const [seasonal, yearly] = await Promise.all([
        axios.get(`${API}/climate/seasonal-pattern`),
        axios.get(`${API}/climate/yearly-trends`)
      ]);
      setSeasonalData(seasonal.data);
      setYearlyTrends(yearly.data);
    } catch (err) {
      console.error("Failed to fetch climate data:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Seasonal Patterns */}
      {seasonalData && seasonalData.insights.length > 0 && (
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg shadow-md p-6 border border-blue-200">
          <div className="flex items-center gap-2 mb-4">
            <Cloud className="h-6 w-6 text-blue-600" />
            <h3 className="text-xl font-bold text-gray-900">Seasonal Disaster Patterns</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Historical context showing when different disasters have occurred (no predictions)
          </p>
          <div className="space-y-3">
            {seasonalData.insights.map((insight, index) => (
              <div key={index} className="bg-white rounded-lg p-4 border-l-4 border-blue-500">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="h-4 w-4 text-blue-600" />
                      <span className="font-semibold text-gray-900">{insight.season}</span>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{insight.context}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="bg-blue-100 px-2 py-1 rounded">
                        {insight.disaster_type}
                      </span>
                      <span>
                        {insight.historical_count} recorded {insight.historical_count === 1 ? 'event' : 'events'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Yearly Trends */}
      {yearlyTrends && yearlyTrends.trends.length > 0 && (
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg shadow-md p-6 border border-purple-200">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-6 w-6 text-purple-600" />
            <h3 className="text-xl font-bold text-gray-900">Historical Trends</h3>
          </div>
          
          {yearlyTrends.analysis && (
            <div className="bg-white rounded-lg p-4 mb-4 border-l-4 border-purple-500">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-purple-600 mt-0.5" />
                <p className="text-gray-700">{yearlyTrends.analysis}</p>
              </div>
            </div>
          )}

          <div className="text-sm text-gray-600 mb-3">
            Analyzing {yearlyTrends.years_covered} years of historical data
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            {yearlyTrends.trends.slice(-6).reverse().map((trend) => (
              <div key={trend.year} className="bg-white rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-bold text-gray-900">{trend.year}</span>
                  <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {trend.total_disasters} events
                  </span>
                </div>
                {trend.most_common_types.length > 0 && (
                  <div className="text-xs text-gray-600">
                    Most common: {trend.most_common_types[0].type} ({trend.most_common_types[0].count})
                  </div>
                )}
                {trend.high_impact_count > 0 && (
                  <div className="text-xs text-red-600 mt-1">
                    {trend.high_impact_count} high/severe impact event{trend.high_impact_count !== 1 ? 's' : ''}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Info Box */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
          <div className="text-sm text-yellow-800">
            <strong>Note:</strong> This data shows historical patterns and context only. It does not
            predict future disasters. Use this information to understand area-specific vulnerabilities
            and seasonal trends.
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClimateInsights;
