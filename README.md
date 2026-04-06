# Community Risk Hub - Disaster Memory & Awareness Platform

A comprehensive Community Engagement Project (CEP) dedicated to preserving disaster memory and building community resilience through participatory data collection and awareness.

## 🎯 Project Overview

**Community Risk Hub** addresses the critical problem of disaster memory fade and awareness gaps in communities. By collecting and analyzing historical disaster data along with community awareness surveys, we create actionable insights that help communities prepare for and respond to disasters more effectively.

## 🌟 Key Features

### Phase 1: Landing & Navigation ✅
- Professional landing page explaining project mission
- Comprehensive navigation across all sections
- SDG-aligned footer with quick links
- Responsive mobile-first design

### Phase 2: Disaster Data Collection ✅
- **Submit Disaster Form**: Collect community disaster experiences
  - 19 disaster types (Floods, Earthquakes, Cyclones, etc.)
  - Year, area, impact level tracking
  - Coping strategies and lessons learned
  - Form validation and success feedback

### Phase 3: Awareness Surveys ✅
- **Community Survey Module**: Measure preparedness gaps
  - Awareness of past disasters
  - Evacuation route knowledge
  - Emergency contact knowledge
  - Overall preparedness levels

### Phase 4: Historical Browser ✅
- **Disaster History Explorer**: Browse by area, type, and year
  - Advanced filtering (area search, type, year)
  - Detailed disaster cards with impact levels
  - Coping strategies and lessons learned display
  - Real-time search results

### Phase 5: Analytics Dashboard ✅
- **Comprehensive Visualization**:
  - Key metrics (total disasters, surveys, awareness rate)
  - Timeline chart (disasters over years)
  - Disaster type distribution (bar chart)
  - Impact level distribution (pie chart)
  - High-risk areas analysis
  - Preparedness levels visualization
  - Evacuation knowledge breakdown
  - Key insights and recommendations

### Phase 6: Climate Context Integration ✅
- **Historical Weather Patterns**:
  - Seasonal disaster patterns (monsoon, summer, winter)
  - Year-over-year trend analysis
  - Contextual insights (CEP-safe, no predictions)
  - Historical frequency analysis

## 🛠️ Technology Stack

### Frontend
- **React 19.0.0**: Modern UI with hooks
- **React Router 7.5.1**: Client-side routing
- **Tailwind CSS 3.4+**: Utility-first styling
- **Recharts 3.6.0**: Data visualization
- **Axios**: HTTP client
- **Lucide React**: Icon library
- **Radix UI**: Accessible component primitives

### Backend
- **FastAPI**: High-performance Python API framework
- **Motor**: Async MongoDB driver
- **Pydantic**: Data validation
- **HTTPX**: Async HTTP client
- **Python 3.11**: Modern Python features

### Database
- **MongoDB**: NoSQL document database
  - Collections: `disasters`, `surveys`
  - UUID-based IDs (no ObjectID serialization issues)

## 📊 API Endpoints

### Disaster Management
- `POST /api/disasters` - Submit disaster data
- `GET /api/disasters` - Get all disasters (with filters)
- `GET /api/disasters/area/{area}` - Get disasters by area

### Survey Management
- `POST /api/surveys` - Submit awareness survey
- `GET /api/surveys` - Get all surveys (with filters)

### Analytics
- `GET /api/analytics/stats` - Comprehensive statistics
- `GET /api/analytics/area-comparison` - Area-wise comparison

### Climate Context
- `GET /api/climate/seasonal-pattern` - Seasonal disaster patterns
- `GET /api/climate/yearly-trends` - Year-over-year trends

## 🎓 SDG Alignment

### SDG 11: Sustainable Cities and Communities
- Building resilient communities through disaster memory preservation
- Improving urban disaster preparedness and response

### SDG 13: Climate Action
- Understanding climate-related disaster patterns
- Strengthening adaptive capacity to climate hazards

### SDG 3: Good Health and Well-being
- Reducing disaster-related deaths and injuries
- Protecting community health through better preparedness

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and Yarn
- Python 3.11+
- MongoDB running on localhost:27017

### Installation

1. **Clone and navigate to project**
```bash
cd /app
```

2. **Install backend dependencies**
```bash
cd backend
pip install -r requirements.txt
```

3. **Install frontend dependencies**
```bash
cd ../frontend
yarn install
```

4. **Start services using supervisor**
```bash
sudo supervisorctl restart all
```

5. **Populate sample data (optional)**
```bash
cd /app/backend
python populate_sample_data.py
```

### Environment Variables

**Backend (.env)**
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=test_database
CORS_ORIGINS=*
```

**Frontend (.env)**
```
REACT_APP_BACKEND_URL=https://community-risk-hub.preview.emergentagent.com
```

## 📱 Usage

1. **Submit Disaster Experience**: Share historical disaster data
2. **Take Awareness Survey**: Assess community preparedness
3. **Browse History**: Explore area-wise disaster records
4. **View Dashboard**: Analyze patterns and trends
5. **Learn About SDGs**: Understand project alignment

## 🧪 Testing

### Test Backend APIs
```bash
# Test root endpoint
curl http://localhost:8001/api/

# Test disaster retrieval
curl http://localhost:8001/api/disasters

# Test analytics
curl http://localhost:8001/api/analytics/stats
```

### Access Frontend
Navigate to: `https://community-risk-hub.preview.emergentagent.com`

## 📈 Sample Data

The project includes a script to populate sample disaster and survey data:
- 8 sample disasters (various types, years, areas)
- 7 sample surveys (different awareness levels)

Run: `python /app/backend/populate_sample_data.py`

## 🎨 Design Principles

- **Disaster-Aware Colors**: Blue (trust), Orange (alert), Red (urgency)
- **Accessibility**: Clear contrast, readable fonts, semantic HTML
- **Responsive**: Mobile-first approach, works on all devices
- **Data-Driven**: Visual insights for quick understanding
- **User-Friendly**: Simple forms, clear feedback, intuitive navigation

## 🔒 CEP Compliance

✅ **No Predictions**: Only historical data and context
✅ **Community Participation**: User-generated content
✅ **Educational Focus**: Awareness and preparedness
✅ **SDG Aligned**: Clear sustainable development goals
✅ **Data Privacy**: No personal information collected

## 📝 Future Enhancements

- GIS mapping integration for geographical visualization
- Multi-language support for wider reach
- Mobile app for field data collection
- Real-time notification system (context only, no predictions)
- Integration with government disaster management APIs
- Export reports for authorities and NGOs

## 👥 Target Audience

- Community members sharing experiences
- New residents learning about local risks
- Local authorities planning interventions
- NGOs conducting awareness programs
- Researchers studying disaster patterns

## 🤝 Contributing

This is a CEP project focused on community safety. Contributions welcome:
1. Report bugs or suggest features
2. Submit disaster experiences from your area
3. Complete awareness surveys
4. Share with your community

## 📄 License

This project is developed as a Community Engagement Project for educational and social benefit purposes.

## 🙏 Acknowledgments

- Communities sharing their experiences
- Survey participants
- SDG framework for guidance
- Open-source libraries and tools

---

**Built with ❤️ for Community Safety**

*Together, we build resilient communities through shared memory and collective awareness.*
