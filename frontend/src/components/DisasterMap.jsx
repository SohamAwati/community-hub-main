import { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import axios from "axios";
import { MapPin, Search, Navigation, AlertTriangle, Calendar, TrendingUp } from "lucide-react";
import "leaflet/dist/leaflet.css";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Fix for default marker icons in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

// Custom marker icons based on impact level
const createCustomIcon = (impactLevel, count) => {
  const colors = {
    "Low": "#FCD34D",      // Yellow
    "Medium": "#FB923C",   // Orange
    "High": "#EF4444",     // Red
    "Severe": "#991B1B"    // Dark Red
  };
  
  const color = colors[impactLevel] || "#6B7280";
  
  return L.divIcon({
    className: "custom-marker",
    html: `
      <div style="
        background-color: ${color};
        width: 36px;
        height: 36px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <span style="
          transform: rotate(45deg);
          color: white;
          font-weight: bold;
          font-size: 12px;
        ">${count}</span>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36]
  });
};

// Component to handle map centering
function ChangeMapView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, zoom);
    }
  }, [center, zoom, map]);
  return null;
}

const DisasterMap = () => {
  const [disasters, setDisasters] = useState([]);
  const [geocodedDisasters, setGeocodedDisasters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [mapCenter, setMapCenter] = useState([20.5937, 78.9629]); // Center of India
  const [mapZoom, setMapZoom] = useState(5);
  const searchTimeoutRef = useRef(null);

  useEffect(() => {
    fetchDisasters();
  }, []);

  const fetchDisasters = async () => {
    try {
      const response = await axios.get(`${API}/disasters`);
      const disastersData = response.data;
      setDisasters(disastersData);
      
      // Geocode disasters
      geocodeDisasters(disastersData);
    } catch (err) {
      console.error("Failed to fetch disasters:", err);
      setLoading(false);
    }
  };

  const geocodeDisasters = async (disastersData) => {
    const geocoded = [];
    const areaCache = {}; // Cache to avoid duplicate geocoding
    
    for (const disaster of disastersData) {
      const areaKey = disaster.area.toLowerCase().trim();
      
      // Check cache first
      if (areaCache[areaKey]) {
        geocoded.push({
          ...disaster,
          lat: areaCache[areaKey].lat,
          lon: areaCache[areaKey].lon
        });
        continue;
      }
      
      try {
        // Use Nominatim (OpenStreetMap) geocoding service
        const response = await axios.get(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(disaster.area)}&limit=1`,
          { headers: { 'User-Agent': 'CommunityRiskHub/1.0' } }
        );
        
        if (response.data && response.data.length > 0) {
          const { lat, lon } = response.data[0];
          areaCache[areaKey] = { lat: parseFloat(lat), lon: parseFloat(lon) };
          
          geocoded.push({
            ...disaster,
            lat: parseFloat(lat),
            lon: parseFloat(lon)
          });
        }
        
        // Rate limiting: wait 1 second between requests (Nominatim requirement)
        await new Promise(resolve => setTimeout(resolve, 1100));
      } catch (err) {
        console.error(`Failed to geocode ${disaster.area}:`, err);
      }
    }
    
    setGeocodedDisasters(geocoded);
    setLoading(false);
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);
    
    if (!query || query.length < 3) {
      setSearchResults([]);
      return;
    }
    
    // Debounce search
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    
    searchTimeoutRef.current = setTimeout(async () => {
      setSearching(true);
      try {
        const response = await axios.get(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`,
          { headers: { 'User-Agent': 'CommunityRiskHub/1.0' } }
        );
        setSearchResults(response.data || []);
      } catch (err) {
        console.error("Search failed:", err);
        setSearchResults([]);
      } finally {
        setSearching(false);
      }
    }, 500);
  };

  const handleLocationSelect = (result) => {
    const lat = parseFloat(result.lat);
    const lon = parseFloat(result.lon);
    setMapCenter([lat, lon]);
    setMapZoom(12);
    setSearchQuery(result.display_name);
    setSearchResults([]);
    
    // Check for disasters in this area
    const nearbyDisasters = geocodedDisasters.filter(d => {
      const distance = Math.sqrt(
        Math.pow(d.lat - lat, 2) + Math.pow(d.lon - lon, 2)
      );
      return distance < 0.5; // Roughly 50km radius
    });
    
    if (nearbyDisasters.length === 0) {
      // Show a temporary message
      alert(`No recorded disasters found in this area. This could be a good sign for relocation!`);
    }
  };

  // Group disasters by location
  const groupedDisasters = geocodedDisasters.reduce((acc, disaster) => {
    const key = `${disaster.lat.toFixed(4)},${disaster.lon.toFixed(4)}`;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(disaster);
    return acc;
  }, {});

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading disaster map and geocoding locations...</p>
        <p className="text-sm text-gray-500 mt-2">This may take a moment for accurate positioning</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden" data-testid="disaster-map">
      {/* Map Header with Search */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3 mb-4">
          <MapPin className="h-6 w-6 text-blue-600" />
          <h3 className="text-2xl font-bold text-gray-900">Disaster Location Map</h3>
        </div>
        <p className="text-sm text-gray-600 mb-4">
          Explore disaster locations or search for an area you're considering for relocation
        </p>
        
        {/* Search Box */}
        <div className="relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search for a city, area, or location..."
              data-testid="map-search-input"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {searching && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
              </div>
            )}
          </div>
          
          {/* Search Results Dropdown */}
          {searchResults.length > 0 && (
            <div className="absolute z-50 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg max-h-64 overflow-y-auto">
              {searchResults.map((result, index) => (
                <button
                  key={index}
                  onClick={() => handleLocationSelect(result)}
                  className="w-full text-left px-4 py-3 hover:bg-blue-50 border-b border-gray-100 last:border-b-0 transition-colors"
                >
                  <div className="flex items-start gap-2">
                    <Navigation className="h-4 w-4 text-blue-600 mt-1 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {result.display_name}
                      </p>
                      <p className="text-xs text-gray-500">{result.type}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-3 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-yellow-400 border-2 border-white"></div>
            <span className="text-gray-600">Low Impact</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-orange-400 border-2 border-white"></div>
            <span className="text-gray-600">Medium Impact</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-white"></div>
            <span className="text-gray-600">High Impact</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-red-900 border-2 border-white"></div>
            <span className="text-gray-600">Severe Impact</span>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div style={{ height: "600px", width: "100%" }}>
        <MapContainer
          center={mapCenter}
          zoom={mapZoom}
          style={{ height: "100%", width: "100%" }}
          scrollWheelZoom={true}
        >
          <ChangeMapView center={mapCenter} zoom={mapZoom} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* Render markers for grouped disasters */}
          {Object.entries(groupedDisasters).map(([key, disastersAtLocation]) => {
            const firstDisaster = disastersAtLocation[0];
            const mostSevere = disastersAtLocation.reduce((max, d) => {
              const severity = { "Low": 1, "Medium": 2, "High": 3, "Severe": 4 };
              return (severity[d.impact_level] || 0) > (severity[max.impact_level] || 0) ? d : max;
            }, firstDisaster);
            
            return (
              <Marker
                key={key}
                position={[firstDisaster.lat, firstDisaster.lon]}
                icon={createCustomIcon(mostSevere.impact_level, disastersAtLocation.length)}
              >
                <Popup maxWidth={400} className="custom-popup">
                  <div className="p-2">
                    <h4 className="font-bold text-lg mb-2 text-gray-900">
                      {firstDisaster.area}
                    </h4>
                    <p className="text-sm text-gray-600 mb-3">
                      {disastersAtLocation.length} disaster{disastersAtLocation.length > 1 ? 's' : ''} recorded
                    </p>
                    
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {disastersAtLocation.map((disaster) => (
                        <div key={disaster.id} className="border-l-4 border-blue-500 pl-3 py-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-semibold text-gray-900">{disaster.disaster_type}</span>
                            <span className={`text-xs px-2 py-1 rounded ${
                              disaster.impact_level === "Severe" ? "bg-red-900 text-white" :
                              disaster.impact_level === "High" ? "bg-red-500 text-white" :
                              disaster.impact_level === "Medium" ? "bg-orange-400 text-white" :
                              "bg-yellow-400 text-gray-900"
                            }`}>
                              {disaster.impact_level}
                            </span>
                          </div>
                          <div className="text-xs text-gray-600 flex items-center gap-1 mb-1">
                            <Calendar className="h-3 w-3" />
                            <span>{disaster.year}</span>
                          </div>
                          <p className="text-xs text-gray-700 line-clamp-2">{disaster.description}</p>
                          {disaster.lessons_learned && (
                            <div className="mt-1 text-xs text-blue-700 flex items-start gap-1">
                              <TrendingUp className="h-3 w-3 mt-0.5 flex-shrink-0" />
                              <span className="line-clamp-2">{disaster.lessons_learned}</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    
                    {disastersAtLocation.length > 2 && (
                      <div className="mt-3 pt-2 border-t border-gray-200">
                        <p className="text-xs text-gray-500 italic">
                          ⚠️ Multiple disasters in this area. Consider risk factors before relocating.
                        </p>
                      </div>
                    )}
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>

      {/* Map Footer */}
      <div className="p-4 bg-blue-50 border-t border-blue-200">
        <div className="flex items-start gap-2 text-sm">
          <AlertTriangle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <p className="text-blue-900">
            <strong>Relocation Tip:</strong> Search for your target area to check historical disasters. 
            Areas with no or few markers may be safer, but always verify with local authorities.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DisasterMap;
