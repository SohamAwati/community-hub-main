import { useState } from "react";
import axios from "axios";
import { AlertCircle, CheckCircle } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const DISASTER_TYPES = [
  "Floods",
  "Earthquakes",
  "Cyclones",
  "Hurricanes",
  "Tornadoes",
  "Droughts",
  "Heatwaves",
  "Cold Waves",
  "Landslides",
  "Avalanches",
  "Wildfires",
  "Forest Fires",
  "Tsunamis",
  "Volcanic Eruptions",
  "Industrial Accidents",
  "Chemical Spills",
  "Building Collapse",
  "Epidemics",
  "Other"
];

const IMPACT_LEVELS = ["Low", "Medium", "High", "Severe"];

const SubmitDisaster = () => {
  const [formData, setFormData] = useState({
    disaster_type: "",
    year: new Date().getFullYear(),
    area: "",
    impact_level: "",
    description: "",
    coping_strategies: "",
    lessons_learned: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      await axios.post(`${API}/disasters`, {
        ...formData,
        year: parseInt(formData.year)
      });
      setSuccess(true);
      // Reset form
      setFormData({
        disaster_type: "",
        year: new Date().getFullYear(),
        area: "",
        impact_level: "",
        description: "",
        coping_strategies: "",
        lessons_learned: ""
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError("Failed to submit disaster data. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12" data-testid="submit-disaster-page">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Share Your Disaster Experience</h1>
          <p className="text-lg text-gray-600">
            Your experience can help others prepare and respond to disasters more effectively.
            All information is valuable for building community resilience.
          </p>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3" data-testid="success-message">
            <CheckCircle className="h-6 w-6 text-green-600" />
            <div>
              <p className="text-green-900 font-semibold">Thank you for sharing!</p>
              <p className="text-green-700 text-sm">Your experience has been recorded and will help build community awareness.</p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3" data-testid="error-message">
            <AlertCircle className="h-6 w-6 text-red-600" />
            <p className="text-red-900">{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8 space-y-6">
          {/* Disaster Type */}
          <div>
            <label htmlFor="disaster_type" className="block text-sm font-medium text-gray-700 mb-2">
              Disaster Type <span className="text-red-500">*</span>
            </label>
            <input
              list="disaster-types-list"
              id="disaster_type"
              name="disaster_type"
              value={formData.disaster_type}
              onChange={handleChange}
              placeholder="Type or select disaster type..."
              required
              data-testid="disaster-type-select"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
            />
            <datalist id="disaster-types-list">
              {DISASTER_TYPES.map(type => (
                <option key={type} value={type} />
              ))}
            </datalist>
          </div>

          {/* Year */}
          <div>
            <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-2">
              Year of Occurrence <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              id="year"
              name="year"
              value={formData.year}
              onChange={handleChange}
              min="1900"
              max={new Date().getFullYear()}
              required
              data-testid="year-input"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Area */}
          <div>
            <label htmlFor="area" className="block text-sm font-medium text-gray-700 mb-2">
              Area / Locality <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="area"
              name="area"
              value={formData.area}
              onChange={handleChange}
              placeholder="e.g., Mumbai, Maharashtra"
              required
              data-testid="area-input"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Impact Level */}
          <div>
            <label htmlFor="impact_level" className="block text-sm font-medium text-gray-700 mb-2">
              Impact Level <span className="text-red-500">*</span>
            </label>
            <input
              list="impact-levels-list"
              id="impact_level"
              name="impact_level"
              value={formData.impact_level}
              onChange={handleChange}
              placeholder="Type or select impact level..."
              required
              data-testid="impact-level-select"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
            />
            <datalist id="impact-levels-list">
              {IMPACT_LEVELS.map(level => (
                <option key={level} value={level} />
              ))}
            </datalist>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Describe what happened, the extent of damage, and how it affected the community..."
              required
              data-testid="description-textarea"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Coping Strategies */}
          <div>
            <label htmlFor="coping_strategies" className="block text-sm font-medium text-gray-700 mb-2">
              Coping Strategies (Optional)
            </label>
            <textarea
              id="coping_strategies"
              name="coping_strategies"
              value={formData.coping_strategies}
              onChange={handleChange}
              rows="3"
              placeholder="What strategies did the community use to cope with the disaster?"
              data-testid="coping-strategies-textarea"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Lessons Learned */}
          <div>
            <label htmlFor="lessons_learned" className="block text-sm font-medium text-gray-700 mb-2">
              Lessons Learned (Optional)
            </label>
            <textarea
              id="lessons_learned"
              name="lessons_learned"
              value={formData.lessons_learned}
              onChange={handleChange}
              rows="3"
              placeholder="What lessons can be learned from this experience to better prepare for future disasters?"
              data-testid="lessons-learned-textarea"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            data-testid="submit-disaster-button"
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            {loading ? "Submitting..." : "Submit Disaster Report"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SubmitDisaster;