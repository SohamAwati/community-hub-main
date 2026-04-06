import { useState, useEffect } from "react";
import axios from "axios";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, Users, AlertTriangle, Target } from "lucide-react";
import ClimateInsights from "@/components/ClimateInsights";
import DisasterMap from "@/components/DisasterMap";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const COLORS = ['#3B82F6', '#EF4444', '#F59E0B', '#10B981', '#8B5CF6', '#EC4899', '#14B8A6', '#F97316'];

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API}/analytics/stats`);
      setStats(response.data);
    } catch (err) {
      setError("Failed to load analytics data");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center" data-testid="dashboard-page">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center" data-testid="dashboard-page">
        <div className="text-center text-red-600">
          <AlertTriangle className="h-12 w-12 mx-auto mb-4" />
          <p>{error || "No data available"}</p>
        </div>
      </div>
    );
  }

  const { disaster_stats, survey_stats } = stats;

  return (
    <div className="min-h-screen bg-gray-50 py-12" data-testid="dashboard-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Analytics Dashboard</h1>
          <p className="text-lg text-gray-600">
            Comprehensive insights into disaster patterns and community awareness levels.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6" data-testid="metric-total-disasters">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Disasters</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{disaster_stats.total}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <AlertTriangle className="h-8 w-8 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6" data-testid="metric-survey-responses">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Survey Responses</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{survey_stats.total}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <Users className="h-8 w-8 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6" data-testid="metric-awareness-rate">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Awareness Rate</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{survey_stats.awareness_rate}%</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <Target className="h-8 w-8 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6" data-testid="metric-disaster-types">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Disaster Types</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{Object.keys(disaster_stats.by_type).length}</p>
              </div>
              <div className="bg-orange-100 p-3 rounded-lg">
                <TrendingUp className="h-8 w-8 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Disaster Location Map */}
        <div className="mb-8">
          <DisasterMap />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Timeline Chart */}
          {disaster_stats.timeline && disaster_stats.timeline.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Disasters Over Time</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={disaster_stats.timeline}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="count" stroke="#3B82F6" strokeWidth={2} name="Disasters" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Disaster Type Distribution */}
          {disaster_stats.type_distribution && disaster_stats.type_distribution.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Disaster Types (Top 10)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={disaster_stats.type_distribution}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="type" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="count" fill="#EF4444" name="Count" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Impact Level Distribution */}
          {disaster_stats.by_impact && Object.keys(disaster_stats.by_impact).length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Impact Level Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={Object.entries(disaster_stats.by_impact).map(([key, value]) => ({
                      name: key,
                      value: value
                    }))}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {Object.entries(disaster_stats.by_impact).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Area Risk Distribution */}
          {disaster_stats.area_risk && disaster_stats.area_risk.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">High-Risk Areas (Top 10)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={disaster_stats.area_risk}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="area" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="count" fill="#F59E0B" name="Disaster Count" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Preparedness Levels */}
          {survey_stats.preparedness && Object.keys(survey_stats.preparedness).length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Community Preparedness Levels</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={Object.entries(survey_stats.preparedness).map(([key, value]) => ({
                      name: key,
                      value: value
                    }))}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {Object.entries(survey_stats.preparedness).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Evacuation Knowledge */}
          {survey_stats.evacuation_knowledge && Object.keys(survey_stats.evacuation_knowledge).length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Evacuation Route Knowledge</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={Object.entries(survey_stats.evacuation_knowledge).map(([key, value]) => ({
                  level: key,
                  count: value
                }))}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="level" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="count" fill="#10B981" name="Responses" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Key Insights */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Key Insights</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">⚠️ Awareness Gap</h4>
              <p className="text-blue-100">
                {survey_stats.awareness_rate < 50 
                  ? "Less than half the community is aware of past disasters. Urgent awareness campaigns needed."
                  : survey_stats.awareness_rate < 75
                  ? "Moderate awareness levels detected. Continue education programs to reach more people."
                  : "Good awareness levels! Maintain current education efforts."}
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">📈 Most Common Disasters</h4>
              <p className="text-blue-100">
                {disaster_stats.type_distribution && disaster_stats.type_distribution.length > 0
                  ? `${disaster_stats.type_distribution[0].type} is the most frequent disaster type with ${disaster_stats.type_distribution[0].count} recorded incidents.`
                  : "No disaster data available yet."}
              </p>
            </div>
          </div>
        </div>

        {/* Climate & Historical Context Section */}
        <div className="mt-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Climate & Historical Context</h2>
          <ClimateInsights />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;