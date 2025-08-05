# LiftUPAccessibilityApp

# 🦄 LiftUP AI - Accessibility-First React Native App

A beautiful, accessible React Native application built with Expo that showcases comprehensive accessibility features and real-time UI adaptations. Features advanced accessibility options including high contrast mode, dyslexia support, and dynamic text styling.

### ♿ **Comprehensive Accessibility**
- **9 Different Accessibility Options** with real-time updates
- **Advanced High Contrast Mode** with yellow-on-black for dark mode and black-on-yellow for light mode
- **Dyslexia Support** with OpenDyslexic font family
- **Dynamic Text Sizing** with 1.3x scaling for better readability
- **Customizable Text Spacing** and line height adjustments
- **Text Alignment Options** (left, center, right)
- **Link Highlighting** with underline decoration and button border
- **Motion Reduction** for users with vestibular disorders
- Screen reader support with proper ARIA labels and accessibility roles

### 🚀 **Technical Features**
- Context API for centralized state management
- Custom hooks (`useTextStyle`) for reusable accessibility logic
- Smooth modal animations with `Animated.spring`
- Real-time style updates without re-renders
- Clean, modular code architecture
- Expo Vector Icons integration

## 🛠️ Installation

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/shakilmahammud/LiftUPAccessibilityApp.git
   cd LiftUPAccessibilityApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install required Expo packages**
   ```bash
   npx expo install expo-linear-gradient @expo/vector-icons
   ```

4. **Start the development server**
   ```bash
   npx expo start
   ```

5. **Run on your preferred platform**
   - 📱 Scan QR code with Expo Go app (iOS/Android)
   - 📱 Press `i` for iOS Simulator
   - 🤖 Press `a` for Android Emulator
   - 🌐 Press `w` for web (if supported)

## 🎯 Accessibility Features

### 🔧 **Available Options**

| Feature | Description | Visual Impact | Code Implementation |
|---------|-------------|---------------|-------------------|
| **Contrast+** | High contrast mode with WCAG AAA colors | Yellow on black (dark) / Black on yellow (light) | `textColor: "#FFFF00"` |
| **Bigger Text** | 1.3x font size increase | All text scaled proportionally | `fontSize * 1.3` |
| **Text Spacing** | Increased letter spacing | 2px letter spacing for readability | `letterSpacing: 2` |
| **Line Height** | Enhanced line spacing | 1.8x line height for better flow | `lineHeight * 1.8` |
| **Text Align** | Alignment options | Left → Center → Right rotation | `textAlign: 'center'` |
| **Dyslexia** | Dyslexia-friendly font | OpenDyslexic font family | `fontFamily: "OpenDyslexic"` |
| **Pause Animations** | Reduces motion | Disables spring animations | `useNativeDriver: false` |
| **Cursor** | Visual cursor highlight | Focus ring indicators | Custom cursor styling |
| **Highlight Links** | Link highlighting | Underlined text decoration | `textDecorationLine: "underline"` |
