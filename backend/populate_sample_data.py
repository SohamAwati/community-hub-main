import requests
import json
import os

BACKEND_URL = os.environ.get('BACKEND_URL', 'http://localhost:8001') + '/api'

# Sample disaster data
disasters = [
    {
        "disaster_type": "Floods",
        "year": 2020,
        "area": "Mumbai, Maharashtra",
        "impact_level": "High",
        "description": "Heavy monsoon rains caused severe flooding in low-lying areas, affecting thousands of homes.",
        "coping_strategies": "Community members helped evacuate elderly residents. Local schools were converted into temporary shelters.",
        "lessons_learned": "Need for better drainage systems and early warning systems. Community coordination was crucial."
    },
    {
        "disaster_type": "Earthquakes",
        "year": 2021,
        "area": "Uttarakhand",
        "impact_level": "Severe",
        "description": "A 6.2 magnitude earthquake struck the region, causing building collapse and landslides.",
        "coping_strategies": "Disaster response teams mobilized quickly. Temporary camps were set up within 24 hours.",
        "lessons_learned": "Earthquake-resistant construction is essential in this region. Emergency supplies should be pre-positioned."
    },
    {
        "disaster_type": "Cyclones",
        "year": 2022,
        "area": "Odisha",
        "impact_level": "High",
        "description": "Cyclone Amphan made landfall with winds up to 185 km/h, destroying coastal infrastructure.",
        "coping_strategies": "Early evacuation saved thousands of lives. Government shelters provided safety.",
        "lessons_learned": "Early warning systems work. Coastal communities need cyclone-resistant housing."
    },
    {
        "disaster_type": "Droughts",
        "year": 2019,
        "area": "Maharashtra",
        "impact_level": "Severe",
        "description": "Prolonged drought affected agriculture, causing crop failures and water scarcity.",
        "coping_strategies": "Water conservation measures implemented. Tankers supplied water to affected villages.",
        "lessons_learned": "Rainwater harvesting and drought-resistant crops needed. Early intervention is critical."
    },
    {
        "disaster_type": "Floods",
        "year": 2023,
        "area": "Chennai, Tamil Nadu",
        "impact_level": "Medium",
        "description": "Torrential rains led to waterlogging in urban areas, disrupting transport and daily life.",
        "coping_strategies": "Residents used social media to coordinate rescue efforts. Volunteers distributed food.",
        "lessons_learned": "Urban planning must account for extreme rainfall. Better drainage infrastructure needed."
    },
    {
        "disaster_type": "Heatwaves",
        "year": 2022,
        "area": "Delhi",
        "impact_level": "High",
        "description": "Record-breaking temperatures above 45°C led to health emergencies and power outages.",
        "coping_strategies": "Cooling centers were set up. Public awareness campaigns on heat safety conducted.",
        "lessons_learned": "Vulnerable populations need special attention during heatwaves. Green cover reduces urban heat."
    },
    {
        "disaster_type": "Landslides",
        "year": 2021,
        "area": "Kerala",
        "impact_level": "Severe",
        "description": "Heavy rains triggered landslides in hilly regions, burying homes and blocking roads.",
        "coping_strategies": "Rescue operations used heavy machinery. Community members assisted in evacuation.",
        "lessons_learned": "Deforestation increases landslide risk. Early warning systems and land-use planning essential."
    },
    {
        "disaster_type": "Floods",
        "year": 2018,
        "area": "Kerala",
        "impact_level": "Severe",
        "description": "Worst floods in nearly a century displaced millions and caused massive infrastructure damage.",
        "coping_strategies": "Fishermen used boats for rescue. Community kitchens fed thousands of displaced people.",
        "lessons_learned": "Dam management protocols need review. Community resilience and solidarity were key to recovery."
    }
]

# Sample survey data
surveys = [
    {
        "area": "Mumbai, Maharashtra",
        "aware_of_past_disasters": True,
        "evacuation_route_knowledge": "Complete",
        "emergency_contact_knowledge": True,
        "preparedness_level": "Well Prepared"
    },
    {
        "area": "Delhi",
        "aware_of_past_disasters": False,
        "evacuation_route_knowledge": "None",
        "emergency_contact_knowledge": False,
        "preparedness_level": "Not Prepared"
    },
    {
        "area": "Odisha",
        "aware_of_past_disasters": True,
        "evacuation_route_knowledge": "Complete",
        "emergency_contact_knowledge": True,
        "preparedness_level": "Well Prepared"
    },
    {
        "area": "Kerala",
        "aware_of_past_disasters": True,
        "evacuation_route_knowledge": "Partial",
        "emergency_contact_knowledge": True,
        "preparedness_level": "Somewhat Prepared"
    },
    {
        "area": "Chennai, Tamil Nadu",
        "aware_of_past_disasters": True,
        "evacuation_route_knowledge": "Partial",
        "emergency_contact_knowledge": False,
        "preparedness_level": "Somewhat Prepared"
    },
    {
        "area": "Maharashtra",
        "aware_of_past_disasters": False,
        "evacuation_route_knowledge": "None",
        "emergency_contact_knowledge": False,
        "preparedness_level": "Not Prepared"
    },
    {
        "area": "Uttarakhand",
        "aware_of_past_disasters": True,
        "evacuation_route_knowledge": "Partial",
        "emergency_contact_knowledge": True,
        "preparedness_level": "Somewhat Prepared"
    }
]

def populate_data():
    print("Adding sample disasters...")
    for disaster in disasters:
        response = requests.post(f"{BACKEND_URL}/disasters", json=disaster)
        if response.status_code == 200:
            print(f"✓ Added: {disaster['disaster_type']} in {disaster['area']}")
        else:
            print(f"✗ Failed: {disaster['disaster_type']} - {response.text}")
    
    print("\nAdding sample surveys...")
    for survey in surveys:
        response = requests.post(f"{BACKEND_URL}/surveys", json=survey)
        if response.status_code == 200:
            print(f"✓ Added survey from: {survey['area']}")
        else:
            print(f"✗ Failed survey: {survey['area']} - {response.text}")
    
    print("\n✅ Sample data population complete!")
    print(f"\nTotal disasters added: {len(disasters)}")
    print(f"Total surveys added: {len(surveys)}")

if __name__ == "__main__":
    populate_data()
