from fastapi import FastAPI, APIRouter, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone
from collections import Counter
import httpx


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ============================================
# DISASTER MODELS
# ============================================
class DisasterCreate(BaseModel):
    disaster_type: str
    year: int
    area: str
    impact_level: str  # Low, Medium, High, Severe
    description: str
    coping_strategies: Optional[str] = ""
    lessons_learned: Optional[str] = ""

class Disaster(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    disaster_type: str
    year: int
    area: str
    impact_level: str
    description: str
    coping_strategies: str
    lessons_learned: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# ============================================
# SURVEY MODELS
# ============================================
class SurveyCreate(BaseModel):
    area: str
    aware_of_past_disasters: bool
    evacuation_route_knowledge: str  # None, Partial, Complete
    emergency_contact_knowledge: bool
    preparedness_level: str  # Not Prepared, Somewhat Prepared, Well Prepared

class Survey(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    area: str
    aware_of_past_disasters: bool
    evacuation_route_knowledge: str
    emergency_contact_knowledge: bool
    preparedness_level: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# ============================================
# DISASTER ROUTES
# ============================================
@api_router.get("/")
async def root():
    return {"message": "Community Risk Hub API", "version": "1.0.0"}

@api_router.post("/disasters", response_model=Disaster)
async def create_disaster(input: DisasterCreate):
    disaster_dict = input.model_dump()
    disaster_obj = Disaster(**disaster_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = disaster_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    await db.disasters.insert_one(doc)
    return disaster_obj

@api_router.get("/disasters", response_model=List[Disaster])
async def get_disasters(
    area: Optional[str] = Query(None, description="Filter by area"),
    disaster_type: Optional[str] = Query(None, description="Filter by disaster type"),
    year: Optional[int] = Query(None, description="Filter by year")
):
    query = {}
    if area:
        query['area'] = {'$regex': area, '$options': 'i'}  # Case-insensitive search
    if disaster_type:
        query['disaster_type'] = disaster_type
    if year:
        query['year'] = year
    
    disasters = await db.disasters.find(query, {"_id": 0}).sort("year", -1).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for disaster in disasters:
        if isinstance(disaster.get('timestamp'), str):
            disaster['timestamp'] = datetime.fromisoformat(disaster['timestamp'])
    
    return disasters

@api_router.get("/disasters/area/{area}", response_model=List[Disaster])
async def get_disasters_by_area(area: str):
    disasters = await db.disasters.find(
        {"area": {'$regex': area, '$options': 'i'}}, 
        {"_id": 0}
    ).sort("year", -1).to_list(1000)
    
    for disaster in disasters:
        if isinstance(disaster.get('timestamp'), str):
            disaster['timestamp'] = datetime.fromisoformat(disaster['timestamp'])
    
    return disasters


# ============================================
# SURVEY ROUTES
# ============================================
@api_router.post("/surveys", response_model=Survey)
async def create_survey(input: SurveyCreate):
    survey_dict = input.model_dump()
    survey_obj = Survey(**survey_dict)
    
    doc = survey_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    await db.surveys.insert_one(doc)
    return survey_obj

@api_router.get("/surveys", response_model=List[Survey])
async def get_surveys(area: Optional[str] = Query(None)):
    query = {}
    if area:
        query['area'] = {'$regex': area, '$options': 'i'}
    
    surveys = await db.surveys.find(query, {"_id": 0}).to_list(1000)
    
    for survey in surveys:
        if isinstance(survey.get('timestamp'), str):
            survey['timestamp'] = datetime.fromisoformat(survey['timestamp'])
    
    return surveys


# ============================================
# ANALYTICS ROUTES
# ============================================
@api_router.get("/analytics/stats")
async def get_analytics_stats():
    """Get comprehensive statistics for the dashboard"""
    
    # Get all disasters and surveys
    disasters = await db.disasters.find({}, {"_id": 0}).to_list(10000)
    surveys = await db.surveys.find({}, {"_id": 0}).to_list(10000)
    
    # Disaster statistics
    total_disasters = len(disasters)
    disaster_types = Counter([d['disaster_type'] for d in disasters])
    years = Counter([d['year'] for d in disasters])
    impact_levels = Counter([d['impact_level'] for d in disasters])
    areas = Counter([d['area'] for d in disasters])
    
    # Survey statistics
    total_surveys = len(surveys)
    awareness_rate = sum(1 for s in surveys if s.get('aware_of_past_disasters', False)) / total_surveys * 100 if total_surveys > 0 else 0
    preparedness_levels = Counter([s['preparedness_level'] for s in surveys])
    evacuation_knowledge = Counter([s['evacuation_route_knowledge'] for s in surveys])
    
    # Timeline data (disasters per year)
    timeline_data = [
        {"year": year, "count": count} 
        for year, count in sorted(years.items())
    ]
    
    # Disaster type data
    type_data = [
        {"type": dtype, "count": count} 
        for dtype, count in disaster_types.most_common(10)
    ]
    
    # Area risk data (top 10 areas)
    area_data = [
        {"area": area, "count": count} 
        for area, count in areas.most_common(10)
    ]
    
    return {
        "disaster_stats": {
            "total": total_disasters,
            "by_type": dict(disaster_types),
            "by_year": dict(years),
            "by_impact": dict(impact_levels),
            "timeline": timeline_data,
            "type_distribution": type_data,
            "area_risk": area_data
        },
        "survey_stats": {
            "total": total_surveys,
            "awareness_rate": round(awareness_rate, 2),
            "preparedness": dict(preparedness_levels),
            "evacuation_knowledge": dict(evacuation_knowledge)
        }
    }

@api_router.get("/analytics/area-comparison")
async def get_area_comparison():
    """Compare disaster frequency and awareness across areas"""
    
    disasters = await db.disasters.find({}, {"_id": 0}).to_list(10000)
    surveys = await db.surveys.find({}, {"_id": 0}).to_list(10000)
    
    # Group by area
    area_disasters = {}
    area_surveys = {}
    
    for d in disasters:
        area = d['area']
        area_disasters[area] = area_disasters.get(area, 0) + 1
    
    for s in surveys:
        area = s['area']
        if area not in area_surveys:
            area_surveys[area] = {"total": 0, "aware": 0}
        area_surveys[area]["total"] += 1
        if s.get('aware_of_past_disasters', False):
            area_surveys[area]["aware"] += 1
    
    # Combine data
    comparison = []
    all_areas = set(list(area_disasters.keys()) + list(area_surveys.keys()))
    
    for area in all_areas:
        disaster_count = area_disasters.get(area, 0)
        survey_data = area_surveys.get(area, {"total": 0, "aware": 0})
        awareness_rate = (survey_data["aware"] / survey_data["total"] * 100) if survey_data["total"] > 0 else 0
        
        comparison.append({
            "area": area,
            "disaster_count": disaster_count,
            "survey_responses": survey_data["total"],
            "awareness_rate": round(awareness_rate, 2)
        })
    
    return sorted(comparison, key=lambda x: x['disaster_count'], reverse=True)[:15]


# ============================================
# CLIMATE/HISTORICAL WEATHER CONTEXT API
# ============================================
@api_router.get("/climate/seasonal-pattern")
async def get_seasonal_pattern():
    """Get seasonal disaster patterns - showing which months have most disasters"""
    
    disasters = await db.disasters.find({}, {"_id": 0}).to_list(10000)
    
    # For demonstration, we'll create seasonal insights based on disaster types
    # In real scenario, you'd have month data from timestamps
    
    seasonal_insights = {
        "monsoon_months": ["June", "July", "August", "September"],
        "summer_months": ["March", "April", "May"],
        "winter_months": ["December", "January", "February"],
        "insights": []
    }
    
    # Count disaster types
    type_counts = Counter([d['disaster_type'] for d in disasters])
    
    # Generate contextual insights (CEP-safe, no predictions)
    if type_counts.get('Floods', 0) > 0:
        seasonal_insights["insights"].append({
            "season": "Monsoon (June-September)",
            "disaster_type": "Floods",
            "historical_count": type_counts.get('Floods', 0),
            "context": "Historical data shows floods occurred most frequently during monsoon season."
        })
    
    if type_counts.get('Heatwaves', 0) > 0:
        seasonal_insights["insights"].append({
            "season": "Summer (March-May)",
            "disaster_type": "Heatwaves",
            "historical_count": type_counts.get('Heatwaves', 0),
            "context": "Heatwaves have historically been recorded during summer months."
        })
    
    if type_counts.get('Cold Waves', 0) > 0:
        seasonal_insights["insights"].append({
            "season": "Winter (December-February)",
            "disaster_type": "Cold Waves",
            "historical_count": type_counts.get('Cold Waves', 0),
            "context": "Cold waves have historically occurred during winter months."
        })
    
    if type_counts.get('Cyclones', 0) > 0 or type_counts.get('Hurricanes', 0) > 0:
        seasonal_insights["insights"].append({
            "season": "Pre-Monsoon & Post-Monsoon (April-May, October-November)",
            "disaster_type": "Cyclones/Hurricanes",
            "historical_count": type_counts.get('Cyclones', 0) + type_counts.get('Hurricanes', 0),
            "context": "Tropical cyclones have historically formed during pre and post-monsoon periods."
        })
    
    # Overall statistics
    seasonal_insights["total_disasters"] = len(disasters)
    seasonal_insights["unique_types"] = len(type_counts)
    
    return seasonal_insights


@api_router.get("/climate/yearly-trends")
async def get_yearly_trends():
    """Analyze year-over-year trends in disaster frequency"""
    
    disasters = await db.disasters.find({}, {"_id": 0}).to_list(10000)
    
    if not disasters:
        return {"trends": [], "analysis": "No historical data available yet."}
    
    # Group by year
    yearly_data = {}
    for d in disasters:
        year = d['year']
        if year not in yearly_data:
            yearly_data[year] = []
        yearly_data[year].append(d)
    
    # Calculate trends
    trends = []
    for year in sorted(yearly_data.keys()):
        year_disasters = yearly_data[year]
        type_counts = Counter([d['disaster_type'] for d in year_disasters])
        most_common = type_counts.most_common(3)
        
        trends.append({
            "year": year,
            "total_disasters": len(year_disasters),
            "most_common_types": [{"type": t, "count": c} for t, c in most_common],
            "high_impact_count": sum(1 for d in year_disasters if d['impact_level'] in ['High', 'Severe'])
        })
    
    # Generate analysis
    analysis = ""
    if len(trends) > 1:
        recent_year = trends[-1]
        previous_year = trends[-2]
        change = recent_year['total_disasters'] - previous_year['total_disasters']
        
        if change > 0:
            analysis = f"Disaster frequency increased by {change} events from {previous_year['year']} to {recent_year['year']}."
        elif change < 0:
            analysis = f"Disaster frequency decreased by {abs(change)} events from {previous_year['year']} to {recent_year['year']}."
        else:
            analysis = f"Disaster frequency remained stable between {previous_year['year']} and {recent_year['year']}."
    
    return {
        "trends": trends,
        "analysis": analysis,
        "years_covered": len(yearly_data)
    }


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()