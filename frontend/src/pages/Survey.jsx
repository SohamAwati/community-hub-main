import { useState } from "react";
import axios from "axios";
import { AlertCircle, CheckCircle } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const EVACUATION_KNOWLEDGE = ["None", "Partial", "Complete"];
const PREPAREDNESS_LEVELS = ["Not Prepared", "Somewhat Prepared", "Well Prepared"];

const Survey = () => {
  const [formData, setFormData] = useState({
    area: "",
    aware_of_past_disasters: "",
    evacuation_route_knowledge: "",
    emergency_contact_knowledge: "",
    preparedness_level: ""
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
      await axios.post(`${API}/surveys`, {
        area: formData.area,
        aware_of_past_disasters: formData.aware_of_past_disasters === "yes",
        evacuation_route_knowledge: formData.evacuation_route_knowledge,
        emergency_contact_knowledge: formData.emergency_contact_knowledge === "yes",
        preparedness_level: formData.preparedness_level
      });
      setSuccess(true);
      // Reset form
      setFormData({
        area: "",
        aware_of_past_disasters: "",
        evacuation_route_knowledge: "",
        emergency_contact_knowledge: "",
        preparedness_level: ""
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError("Failed to submit survey. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12" data-testid="survey-page">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Community Awareness Survey</h1>
          <p className="text-lg text-gray-600">
            Help us understand the awareness levels in your community. Your responses will help
            identify gaps and improve disaster preparedness programs.
          </p>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3" data-testid="survey-success-message">
            <CheckCircle className="h-6 w-6 text-green-600" />
            <div>
              <p className="text-green-900 font-semibold">Thank you for participating!</p>
              <p className="text-green-700 text-sm">Your responses have been recorded.</p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3" data-testid="survey-error-message">
            <AlertCircle className="h-6 w-6 text-red-600" />
            <p className="text-red-900">{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8 space-y-6">
          {/* Area */}
          <div>
            <label htmlFor="area" className="block text-sm font-medium text-gray-700 mb-2">
              Your Area / Locality <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="area"
              name="area"
              value={formData.area}
              onChange={handleChange}
              placeholder="e.g., Mumbai, Maharashtra"
              required
              data-testid="survey-area-input"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Awareness of Past Disasters */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Are you aware of past disasters in your area? <span className="text-red-500">*</span>
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="aware_of_past_disasters"
                  value="yes"
                  checked={formData.aware_of_past_disasters === "yes"}
                  onChange={handleChange}
                  required
                  data-testid="aware-yes"
                  className="w-4 h-4 text-blue-600"
                />
                <span>Yes</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="aware_of_past_disasters"
                  value="no"
                  checked={formData.aware_of_past_disasters === "no"}
                  onChange={handleChange}
                  data-testid="aware-no"
                  className="w-4 h-4 text-blue-600"
                />
                <span>No</span>
              </label>
            </div>
          </div>

          {/* Evacuation Route Knowledge */}
          <div>
            <label htmlFor="evacuation_route_knowledge" className="block text-sm font-medium text-gray-700 mb-2">
              Knowledge of Evacuation Routes <span className="text-red-500">*</span>
            </label>
            <input
              list="evacuation-knowledge-list"
              id="evacuation_route_knowledge"
              name="evacuation_route_knowledge"
              value={formData.evacuation_route_knowledge}
              onChange={handleChange}
              placeholder="Type or select level..."
              required
              data-testid="evacuation-knowledge-select"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
            />
            <datalist id="evacuation-knowledge-list">
              {EVACUATION_KNOWLEDGE.map(level => (
                <option key={level} value={level} />
              ))}
            </datalist>
          </div>

          {/* Emergency Contact Knowledge */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Do you know emergency contact numbers for your area? <span className="text-red-500">*</span>
            </label>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="emergency_contact_knowledge"
                  value="yes"
                  checked={formData.emergency_contact_knowledge === "yes"}
                  onChange={handleChange}
                  required
                  data-testid="emergency-contact-yes"
                  className="w-4 h-4 text-blue-600"
                />
                <span>Yes</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="emergency_contact_knowledge"
                  value="no"
                  checked={formData.emergency_contact_knowledge === "no"}
                  onChange={handleChange}
                  data-testid="emergency-contact-no"
                  className="w-4 h-4 text-blue-600"
                />
                <span>No</span>
              </label>
            </div>
          </div>

          {/* Preparedness Level */}
          <div>
            <label htmlFor="preparedness_level" className="block text-sm font-medium text-gray-700 mb-2">
              Overall Preparedness Level <span className="text-red-500">*</span>
            </label>
            <input
              list="preparedness-levels-list"
              id="preparedness_level"
              name="preparedness_level"
              value={formData.preparedness_level}
              onChange={handleChange}
              placeholder="Type or select level..."
              required
              data-testid="preparedness-select"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
            />
            <datalist id="preparedness-levels-list">
              {PREPAREDNESS_LEVELS.map(level => (
                <option key={level} value={level} />
              ))}
            </datalist>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            data-testid="submit-survey-button"
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            {loading ? "Submitting..." : "Submit Survey"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Survey;