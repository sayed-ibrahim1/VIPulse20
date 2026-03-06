# 🎵 VIPulse — Your Ultimate Music App

A feature-rich music and video player app built with React Native (Expo).

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎵 Music Player | All device music auto-loaded, search, shuffle, repeat |
| 🎬 Video Player | All device videos with fullscreen player & controls |
| 🌌 8D / 16D / 32D / 64D / 128D | 3D orbit spatial audio effects |
| 🌌 Galaxy Sound | Special cosmic audio mode |
| 📊 1/4/8/16/32 Bar EQ | Animated equalizer visualizer |
| 🔊 Volume LV 0–500 | Ultra high volume boost control |
| 🔐 Private Zone | Password-protected secure area |
| 🌐 Browser | Built-in Google browser |
| 🌙/☀️ Dark/Light Mode | System-wide theme switch |
| 🔔 Notification Bar | Now playing in notification bar |
| 📍 Permissions | File, location, notification on launch |

---

## 📱 Requirements

- Node.js v18 or newer
- npm or yarn
- Expo CLI
- Android phone (for local music access)

---

## 🚀 Quick Start

### Step 1 — Clone from GitHub
```bash
git clone https://github.com/YOUR_USERNAME/VIPulse.git
cd VIPulse
```

### Step 2 — Install dependencies
```bash
npm install
```

### Step 3 — Install Expo CLI (if not installed)
```bash
npm install -g expo-cli
```

### Step 4 — Start the app
```bash
npx expo start
```

---

## 📲 Install on Android (APK)

### Method 1: Expo Go (Quick Test)
1. Install **Expo Go** from Play Store
2. Run `npx expo start`
3. Scan the QR code with Expo Go

### Method 2: Build APK (Full Install)
```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure

# Build Android APK
eas build -p android --profile preview
```

After build, download the `.apk` file from the Expo dashboard and install on your Android phone.

### Method 3: Local APK Build
```bash
# Run Android locally (requires Android Studio)
npx expo run:android
```

---

## 📁 Project Structure

```
VIPulse/
├── App.js                      ← Main entry point
├── app.json                    ← Expo configuration
├── package.json                ← Dependencies
├── babel.config.js             ← Babel config
└── src/
    ├── context/
    │   └── AppContext.js       ← Global state (theme, player, effects)
    ├── screens/
    │   ├── SplashScreen.js     ← Animated splash + permissions
    │   ├── HomeScreen.js       ← Music/Video tabs
    │   ├── MusicScreen.js      ← Full music player
    │   ├── VideoScreen.js      ← Video gallery + player
    │   ├── PrivateScreen.js    ← Password-protected zone
    │   ├── SettingsScreen.js   ← App settings
    │   └── GoogleScreen.js     ← Built-in browser
    └── utils/
        ├── audioEffects.js     ← 8D/16D/etc. effect configs
        └── permissions.js      ← Permission handlers
```

---

## 🎧 Audio Effects Guide

| Effect | Description |
|---|---|
| Normal | Original clean sound |
| 8D | Gentle 3D orbit panning |
| 16D | Smooth spatial rotation |
| 32D | Faster orbit effect |
| 64D | Intense immersive audio |
| 128D | Maximum orbit intensity |
| Galaxy | Cosmic ambient sound |

## 📊 EQ Bar Guide

| Bar | Description |
|---|---|
| 1bar | Single band EQ |
| 4bar | 4-band equalization |
| 8bar | 8-band detailed EQ |
| 16bar | 16-band professional EQ |
| 32bar | 32-band studio-quality EQ |

## 🔊 Volume System

- Volume range: **LV 0 to LV 500**
- LV 100 = normal device volume
- LV 200+ = boosted output
- LV 500 = maximum amplification

---

## 🔐 Private Zone

1. First launch: Set your password (min 4 characters)
2. Enter correct password → Access granted ✅
3. Wrong password → Access denied ❌ (shake animation)
4. Forgot password? → Reset option available
5. Private notes & password manager inside

---

## 🐛 Troubleshooting

**"No music found"**
→ Allow file/storage permission when prompted

**"Cannot play this track"**
→ Some DRM-protected files may not work

**Build fails**
→ Run `npm install` again then `npx expo start --clear`

**Expo Go shows error**
→ Make sure all packages installed: `npm install`

---

## 🛠 GitHub Setup

```bash
# Initialize git
git init
git add .
git commit -m "🎵 VIPulse v1.0 - Initial release"

# Push to GitHub
git remote add origin https://github.com/YOUR_USERNAME/VIPulse.git
git branch -M main
git push -u origin main
```

---

## 📋 Permissions Used

| Permission | Why |
|---|---|
| READ_EXTERNAL_STORAGE | Load music & videos from device |
| READ_MEDIA_AUDIO | Access audio files (Android 13+) |
| READ_MEDIA_VIDEO | Access video files (Android 13+) |
| ACCESS_FINE_LOCATION | Location for personalization |
| FOREGROUND_SERVICE | Background music playback |
| RECEIVE_BOOT_COMPLETED | Auto-restore on reboot |

---

## 💜 Made with Expo & React Native

**VIPulse** — Feel the Galaxy Sound 🌌
