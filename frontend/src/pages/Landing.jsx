import { Link } from "react-router-dom";
import { AlertTriangle, Users, BarChart3, MapPin, Shield, TrendingUp } from "lucide-react";

const Landing = () => {
  return (
    <div className="bg-white" data-testid="landing-page">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <AlertTriangle className="h-20 w-20 text-orange-400" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6" data-testid="hero-title">
              Community Risk Hub
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Preserving Disaster Memory. Building Community Resilience.
            </p>
            <p className="text-lg mb-10 text-blue-200 max-w-2xl mx-auto">
              Learn from the past. Prepare for the future. Together, we build safer communities
              through shared experiences and collective awareness.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/submit-disaster"
                data-testid="cta-submit-disaster"
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition-colors text-lg shadow-lg"
              >
                Share Your Experience
              </Link>
              <Link
                to="/dashboard"
                data-testid="cta-view-dashboard"
                className="bg-white hover:bg-gray-100 text-blue-900 font-semibold px-8 py-4 rounded-lg transition-colors text-lg shadow-lg"
              >
                View Analytics Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Problem Statement */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Disaster Memory Matters
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Communities often forget past disasters, leading to repeated vulnerabilities.
            We bridge this gap through collective memory and awareness.
          </p>
        </div>

        {/* Problems Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
            <h3 className="text-xl font-bold text-red-900 mb-3">Memory Fade</h3>
            <p className="text-red-800">
              Historical disaster data is lost over time, leaving communities unprepared for
              recurring threats.
            </p>
          </div>
          <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg">
            <h3 className="text-xl font-bold text-orange-900 mb-3">Awareness Gaps</h3>
            <p className="text-orange-800">
              New residents and younger generations lack knowledge of area-specific risks and
              evacuation routes.
            </p>
          </div>
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-lg">
            <h3 className="text-xl font-bold text-yellow-900 mb-3">No Central Repository</h3>
            <p className="text-yellow-800">
              Scattered information makes it difficult to identify patterns and prepare
              effectively.
            </p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            How We Build Resilience
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Community Stories</h3>
              <p className="text-gray-600">
                Collect and preserve disaster experiences, coping strategies, and lessons learned
                from real people.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Area-Wise History</h3>
              <p className="text-gray-600">
                Browse disaster history by location to understand area-specific risks and
                vulnerabilities.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Data Visualization</h3>
              <p className="text-gray-600">
                Interactive charts showing disaster trends, frequency, and impact levels across
                time and regions.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Awareness Surveys</h3>
              <p className="text-gray-600">
                Measure community preparedness and identify knowledge gaps to target interventions
                effectively.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Risk Patterns</h3>
              <p className="text-gray-600">
                Identify seasonal patterns and recurring disaster types to improve early warning
                systems.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="bg-yellow-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <AlertTriangle className="h-6 w-6 text-yellow-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Historical Context</h3>
              <p className="text-gray-600">
                Integrate climate and weather data to understand environmental factors behind
                disasters.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Impact Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-12 text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Building Safer Communities</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            By documenting and sharing disaster experiences, we create a knowledge base that helps
            communities prepare, respond, and recover more effectively.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/survey"
              data-testid="cta-take-survey"
              className="bg-white hover:bg-gray-100 text-blue-900 font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Take Awareness Survey
            </Link>
            <Link
              to="/history"
              data-testid="cta-explore-history"
              className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-900 text-white font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Explore Disaster History
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;