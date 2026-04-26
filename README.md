# 🆘 Elder Home Rescue App

An emergency rescue web application designed specifically for elderly users with accessibility features, large buttons, voice feedback, and simple navigation.

## 🌍 Real GPS Location Features

This app uses your **real GPS location** to:

- **📍 Home Screen Location Banner** - Shows your current address and coordinates at the top of the screen
- **🗺️ Live Location Tracking** - Continuously tracks and displays your position
- **🔄 Real-time Updates** - Location updates automatically every few seconds
- **📍 Reverse Geocoding** - Converts GPS coordinates to readable street addresses using OpenStreetMap
- **🏥 Real Nearby Places** - Finds actual hospitals, pharmacies, police stations, etc. near YOU using OpenStreetMap Overpass API
- **📤 Share Exact Location** - Emergency messages include your precise location with Google Maps link

## 🆘 Features

### 1. Home Screen
- **Large Red SOS Button** - Centered, easy to find emergency button
- **High Contrast Design** - White background with dark text
- **Voice Feedback** - Audio confirmations for all actions
- **Simple Layout** - Only essential buttons visible

### 2. SOS Button Functionality
When pressed:
- ✅ Gets live GPS location using browser Geolocation API
- ✅ Prepares SMS with Google Maps link
- ✅ Plays loud alert sound
- ✅ Speaks: "Emergency alert sent. Help is on the way."
- ✅ Option to call 911 directly

### 3. Live Location Screen
- 📍 Shows Google Map with real-time location
- 🔄 Updates location continuously
- 📤 Share location via SMS or copy link
- 🗺️ Open in Google Maps for navigation

### 4. Nearby Places Feature
Find nearby emergency services:
- 🏥 Hospitals
- 💊 Pharmacies/Medical Stores
- 👮 Police Stations
- 🚑 Ambulance Services
- 🔧 Electric Repair Shops

Features:
- Map view and list view
- Navigate button (opens Google Maps)
- Call button for each place
- Distance indicators

### 5. AI Emergency Chatbot
- 💬 Simple chat interface with large text
- ⚡ Quick action buttons:
  - "I fell down"
  - "Chest pain"
  - "Fire in house"
  - "Need ambulance"
- 🤖 AI provides calm instructions and first aid guidance
- 🔊 Text-to-speech for responses

### 6. Settings Screen
- 📱 Add/Edit emergency contacts
- 💾 Saved using localStorage
- 🔊 Enable/Disable voice feedback
- 🏥 Medical information (blood group, allergies, medications)

## ♿ Accessibility Features

- **Very Large Buttons** - Minimum 44px touch targets
- **Large Font Sizes** - Minimum 20px text
- **High Contrast** - White background, dark text
- **Simple Navigation** - Bottom tab bar with icons
- **No Complex Gestures** - Single tap interactions only
- **Voice Feedback** - All actions have audio confirmation
- **Clear Labels** - Icons with text labels
- **Focus Indicators** - Visible focus states for keyboard navigation

## 🛠️ Technology Stack

- **React** - Frontend framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Web APIs**:
  - Geolocation API - Location tracking
  - Web Speech API - Text-to-speech
  - LocalStorage - Data persistence

## 📦 Project Structure

```
src/
├── App.tsx                    # Main application component
├── index.css                  # Global styles
├── main.tsx                   # Entry point
├── types/
│   └── index.ts               # TypeScript interfaces
├── components/
│   ├── Header.tsx             # App header with 911 button
│   ├── Navigation.tsx         # Bottom navigation bar
│   ├── SOSButton.tsx          # Emergency SOS button
│   └── LargeButton.tsx        # Accessible large button
├── screens/
│   ├── HomeScreen.tsx         # Main emergency screen
│   ├── LiveLocationScreen.tsx # Location tracking
│   ├── NearbyPlacesScreen.tsx # Find nearby services
│   ├── ChatbotScreen.tsx      # AI emergency assistant
│   └── SettingsScreen.tsx     # App settings
└── services/
    ├── locationService.ts     # Geolocation functions
    ├── speechService.ts       # Text-to-speech functions
    ├── placesService.ts       # Nearby places (mock data)
    ├── aiService.ts           # AI chatbot responses
    └── storageService.ts      # LocalStorage management
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or higher
- Modern web browser with Geolocation support

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## 🔌 API Integration

### Google Maps (Built-in)
The app uses Google Maps Embed API for displaying maps. For production use with high traffic, you should replace the API key in the map components.

### OpenStreetMap Overpass API (Real Data)
The app now uses **real OpenStreetMap data** to find nearby places:

- Fetches actual hospitals, pharmacies, police stations, fire stations, etc. near your location
- Falls back to generated nearby places if API is unavailable
- No API key required for OpenStreetMap

### Optional: Google Places API
For more comprehensive data, you can integrate Google Places API:

1. Get a Google Places API key
2. Update `src/services/placesService.ts`
3. Add API calls alongside or instead of OpenStreetMap

### OpenAI Integration (Mock Data)
Currently uses predefined responses. To integrate OpenAI:

1. Get an OpenAI API key
2. Update `src/services/aiService.ts`
3. Add API calls to GPT-3.5/4

## 📱 Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 🔒 Permissions Required

- **Location** - For SOS and nearby places
- **Notifications** (optional) - For alerts

## ⚠️ Important Notes

1. **This is a web application** - Works in browser, not a native mobile app
2. **Location permissions** - User must grant location access
3. **Voice synthesis** - Depends on browser support
4. **SMS** - Opens native SMS app with pre-filled message
5. **Emergency calls** - Uses `tel:` links for direct dialing

## 📄 License

MIT License - Feel free to use and modify for your needs.

---

**⚠️ DISCLAIMER**: This application is designed to assist in emergencies but should NOT be relied upon as the sole method of emergency communication. Always call local emergency services (911) directly in life-threatening situations.
