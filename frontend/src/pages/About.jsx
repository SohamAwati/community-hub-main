import { Target, Users, Heart, Leaf, Shield, TrendingUp } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12" data-testid="about-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Community Risk Hub</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A Community Engagement Project dedicated to building resilient communities through
            disaster memory and awareness.
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Target className="h-8 w-8 text-blue-600" />
            <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
          </div>
          <p className="text-lg text-gray-700 leading-relaxed">
            To preserve community disaster memory and build awareness through participatory data collection,
            ensuring that lessons from the past inform preparedness for the future. We believe that informed
            communities are resilient communities.
          </p>
        </div>

        {/* Problem Statement */}
        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-lg p-8 mb-8 border-l-4 border-red-500">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">The Problem We’re Solving</h2>
          <div className="space-y-4 text-gray-700">
            <p className="leading-relaxed">
              <strong className="text-red-700">Memory Fade:</strong> Historical disaster information is often lost
              over time, leaving communities unprepared for recurring threats. New residents and younger generations
              lack knowledge of area-specific risks.
            </p>
            <p className="leading-relaxed">
              <strong className="text-orange-700">Awareness Gaps:</strong> Many communities lack awareness of
              evacuation routes, emergency contacts, and disaster preparedness measures, leading to higher
              casualties during disasters.
            </p>
            <p className="leading-relaxed">
              <strong className="text-yellow-700">No Central Repository:</strong> Scattered disaster information
              makes it difficult to identify patterns, seasonal trends, and high-risk areas for effective
              disaster management.
            </p>
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">1. Community Shares</h3>
              <p className="text-gray-600">
                People submit their disaster experiences, including what happened, how they coped, and
                lessons learned.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">2. Data is Analyzed</h3>
              <p className="text-gray-600">
                Our platform analyzes patterns, identifies high-risk areas, and measures community awareness
                through surveys.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">3. Communities Prepare</h3>
              <p className="text-gray-600">
                Insights are shared back with communities to improve preparedness, awareness campaigns, and
                disaster response planning.
              </p>
            </div>
          </div>
        </div>

        {/* SDG Alignment */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-8 text-white mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Leaf className="h-8 w-8" />
            <h2 className="text-3xl font-bold">Sustainable Development Goals Alignment</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur rounded-lg p-6">
              <h3 className="text-xl font-bold mb-2">🏭 SDG 11: Sustainable Cities & Communities</h3>
              <p className="text-green-50">
                Making cities inclusive, safe, resilient, and sustainable by preserving disaster memory and
                improving preparedness.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-6">
              <h3 className="text-xl font-bold mb-2">🌍 SDG 13: Climate Action</h3>
              <p className="text-green-50">
                Strengthening resilience and adaptive capacity to climate-related hazards and natural
                disasters through data-driven insights.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-6">
              <h3 className="text-xl font-bold mb-2">🏝 SDG 3: Good Health & Well-being</h3>
              <p className="text-green-50">
                Reducing deaths and injuries from disasters through better preparedness and awareness,
                protecting community health.
              </p>
            </div>
          </div>
        </div>

        {/* Impact */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Heart className="h-8 w-8 text-red-600" />
            <h2 className="text-3xl font-bold text-gray-900">Expected Impact</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ Improved Awareness</h3>
              <p className="text-gray-700">
                Educate communities about area-specific risks, evacuation routes, and emergency contacts.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ Better Preparedness</h3>
              <p className="text-gray-700">
                Help communities prepare for disasters by learning from past experiences and coping strategies.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ Data-Driven Planning</h3>
              <p className="text-gray-700">
                Provide authorities with data to develop targeted interventions and resource allocation.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">✅ Community Resilience</h3>
              <p className="text-gray-700">
                Build long-term resilience by creating a culture of disaster awareness and preparedness.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-blue-600 rounded-lg p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Join Us in Building Safer Communities</h2>
          <p className="text-xl mb-6 text-blue-100">
            Every experience shared, every survey completed, makes our communities safer and more prepared.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/submit-disaster"
              data-testid="cta-share-experience"
              className="bg-white hover:bg-gray-100 text-blue-900 font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Share Your Experience
            </a>
            <a
              href="/survey"
              data-testid="cta-take-survey-about"
              className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-900 text-white font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Take the Survey
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;