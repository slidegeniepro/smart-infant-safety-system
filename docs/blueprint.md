# **App Name**: InfantGuard

## Core Features:

- Secure User Authentication: Allows parents to sign up and log in using email and password, securely managed by Firebase Authentication for user data.
- Real-time Dashboard: Displays the infant's current status (Safe/Alert) along with real-time Air Quality Level, Room Temperature, and Baby Cry Detection Status using clear Green, Yellow, and Red color indicators.
- Proactive Alert System: Sends immediate push notifications via Firebase Cloud Messaging for dangerous conditions like high air pollution, detected baby crying, or elevated temperatures.
- IoT Sensor Data Integration: Integrates and processes real-time sensor data from the connected ESP32 microcontroller, storing and retrieving values from Firebase Realtime Database or Cloud Firestore.
- Historical Data & Alerts: Provides a dedicated history page where parents can review previous alerts and a timeline of sensor data.
- Demonstration Mode: Includes a simulation mode with interactive buttons to trigger 'Baby Cry Detected', 'Air Pollution High', and 'High Temperature' alerts for testing and demonstration purposes.
- User Settings & Thresholds: Allows users to customize application settings, including enabling/disabling notifications, setting personalized safety threshold values for sensors, and logging out.

## Style Guidelines:

- Primary Color: A soft, serene blue (#84BFC9) to evoke calmness and trust, providing a soothing feel while maintaining readability against light backgrounds.
- Background Color: A very light, almost white, blue-tinted shade (#EBF5F7) for a clean, airy, and gentle aesthetic suitable for baby care.
- Accent Color: A delicate, soft green-blue (#7DCEB4) used sparingly to highlight interactive elements and draw attention to important information without being overly bold.
- Headline and Body Font: 'Inter' (sans-serif) for its modern, neutral, and highly readable characteristics, ensuring a clean and accessible user experience for all text.
- Utilize a consistent set of clean, minimalist line icons for sensor data (e.g., temperature, air quality, sound) to enhance visual clarity and easy understanding.
- The dashboard features a clear, organized grid-based layout for real-time data, emphasizing primary safety status, with key information presented at a glance for parental convenience. The overall design prioritizes simplicity and intuitive navigation.
- Subtle, smooth transition animations for navigation between pages and when new sensor data refreshes on the dashboard, providing a fluid and pleasant user experience without distractions.