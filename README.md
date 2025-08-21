# Student Marketplace - Romania

A marketplace app for Romanian university students to buy and sell items within their academic community.

## Features

- 🎓 University email authentication
- 📱 Cross-platform (iOS & Android)
- 🛒 Browse and search listings
- ❤️ Save favorite items
- 📸 Image upload for listings
- 💬 Contact sellers
- 👤 User profiles

## Setup Instructions

### 1. Database Setup

1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Run the SQL script from `database/schema.sql`
4. Enable Storage for listing images:
   - Go to Storage in Supabase
   - Create a new bucket named "listings"
   - Make it public

### 2. Run the App

```bash
# Navigate to project directory
cd student-marketplace

# Install dependencies (if not already done)
npm install

# Start the Expo development server
npx expo start
```

### 3. Test on Your Device

- Install Expo Go app on your iOS device
- Scan the QR code from the terminal
- The app will load on your device

## Project Structure

```
student-marketplace/
├── src/
│   ├── config/
│   │   └── supabase.js         # Supabase configuration
│   ├── contexts/
│   │   └── AuthContext.js      # Authentication context
│   ├── navigation/
│   │   └── AppNavigator.js     # Navigation setup
│   └── screens/
│       ├── auth/
│       │   ├── LoginScreen.js
│       │   └── SignUpScreen.js
│       └── main/
│           ├── HomeScreen.js
│           ├── CreateListingScreen.js
│           ├── ListingDetailScreen.js
│           ├── FavoritesScreen.js
│           └── ProfileScreen.js
├── database/
│   └── schema.sql              # Database schema
└── App.js                      # Main app entry

```

## Supported Universities

The app validates university email domains from major Romanian universities including:
- ASE București
- Universitatea din București
- Politehnica București
- UBB Cluj
- And many more...

## Technologies Used

- React Native with Expo
- Supabase (Backend & Database)
- React Navigation
- AsyncStorage for session persistence

## Development Notes

- API keys are currently embedded for development
- For production, move keys to environment variables
- Consider implementing push notifications
- Add real-time messaging between users