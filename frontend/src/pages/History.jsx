import { useState, useEffect } from "react";
import axios from "axios";
import { Search, MapPin, Calendar, AlertTriangle, TrendingUp } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const History = () => {
  const [disasters, setDisasters] = useState([]);
  const [filteredDisasters, setFilteredDisasters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchArea, setSearchArea] = useState("");
  const [filterType, setFilterType] = useState("");
  const [filterYear, setFilterYear] = useState("");

  useEffect(() => {
    fetchDisasters();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [disasters, searchArea, filterType, filterYear]);

  const fetchDisasters = async () => {
    try {
      const response = await axios.get(`${API}/disasters`);
      setDisasters(response.data);
      setFilteredDisasters(response.data);
    } catch (err) {
      console.error("Failed to fetch disasters:", err);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...disasters];

    if (searchArea) {
      filtered = filtered.filter(d => 
        d.area.toLowerCase().includes(searchArea.toLowerCase())
      );
    }

    if (filterType) {
      filtered = filtered.filter(d => d.disaster_type === filterType);
    }

    if (filterYear) {
      filtered = filtered.filter(d => d.year === parseInt(filterYear));
    }

    setFilteredDisasters(filtered);
  };

  const getImpactColor = (level) => {
    const colors = {
      "Low": "bg-yellow-100 text-yellow-800 border-yellow-300",
      "Medium": "bg-orange-100 text-orange-800 border-orange-300",
      "High": "bg-red-100 text-red-800 border-red-300",
      "Severe": "bg-red-200 text-red-900 border-red-400"
    };
    return colors[level] || "bg-gray-100 text-gray-800";
  };

  const uniqueTypes = [...new Set(disasters.map(d => d.disaster_type))].sort();
  const uniqueYears = [...new Set(disasters.map(d => d.year))].sort((a, b) => b - a);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center" data-testid="history-page">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading disaster history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12" data-testid="history-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Disaster History Browser</h1>
          <p className="text-lg text-gray-600">
            Explore historical disaster data by area, type, and time period.
            Learn from past experiences to prepare for the future.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            {/* Area Search */}
            <div>
              <label htmlFor="search-area" className="block text-sm font-medium text-gray-700 mb-2">
                Search by Area
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  id="search-area"
                  value={searchArea}
                  onChange={(e) => setSearchArea(e.target.value)}
                  placeholder="Enter area name..."
                  data-testid="search-area-input"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Type Filter */}
            <div>
              <label htmlFor="filter-type" className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Type
              </label>
              <input
                list="filter-types-list"
                id="filter-type"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                placeholder="Type or select disaster type..."
                data-testid="filter-type-select"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
              />
              <datalist id="filter-types-list">
                <option value="">All Types</option>
                {uniqueTypes.map(type => (
                  <option key={type} value={type} />
                ))}
              </datalist>
            </div>

            {/* Year Filter */}
            <div>
              <label htmlFor="filter-year" className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Year
              </label>
              <input
                list="filter-years-list"
                id="filter-year"
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
                placeholder="Type or select year..."
                data-testid="filter-year-select"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
              />
              <datalist id="filter-years-list">
                <option value="">All Years</option>
                {uniqueYears.map(year => (
                  <option key={year} value={year} />
                ))}
              </datalist>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 text-sm text-gray-600">
            Showing <span className="font-semibold" data-testid="results-count">{filteredDisasters.length}</span> of {disasters.length} disasters
          </div>
        </div>

        {/* Disaster Cards */}
        {filteredDisasters.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center" data-testid="no-results">
            <AlertTriangle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No disasters found</h3>
            <p className="text-gray-600">Try adjusting your filters or search criteria.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredDisasters.map((disaster) => (
              <div
                key={disaster.id}
                data-testid="disaster-card"
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
              >
                <div className="p-6">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {disaster.disaster_type}
                      </h3>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {disaster.area}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {disaster.year}
                        </span>
                      </div>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${getImpactColor(disaster.impact_level)}`}>
                      {disaster.impact_level} Impact
                    </span>
                  </div>

                  {/* Description */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Description</h4>
                    <p className="text-gray-700 leading-relaxed">{disaster.description}</p>
                  </div>

                  {/* Coping Strategies */}
                  {disaster.coping_strategies && (
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-green-600" />
                        Coping Strategies
                      </h4>
                      <p className="text-gray-700 leading-relaxed bg-green-50 p-3 rounded-lg">
                        {disaster.coping_strategies}
                      </p>
                    </div>
                  )}

                  {/* Lessons Learned */}
                  {disaster.lessons_learned && (
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                        <AlertTriangle className="h-4 w-4 text-blue-600" />
                        Lessons Learned
                      </h4>
                      <p className="text-gray-700 leading-relaxed bg-blue-50 p-3 rounded-lg">
                        {disaster.lessons_learned}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default History;