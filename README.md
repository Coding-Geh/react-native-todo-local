# Todo App

A modern, clean todo list application built with Expo and React Native, featuring dark mode support and internationalization.

## Features

- ✅ **Clean, Modern Design** - Minimal interface inspired by modern design principles
- 🌙 **Dark Mode Support** - Automatic system theme detection with manual toggle
- 🌍 **Internationalization Ready** - i18n system with English as default (easily extensible)
- 💾 **Persistent Storage** - Todos saved locally using AsyncStorage
- ✨ **Smooth Animations** - Subtle animations for better user experience
- 📱 **Mobile Optimized** - Touch-friendly interface with proper spacing
- 🔄 **CRUD Operations** - Add, edit, delete, and toggle todo completion
- 🏷️ **Filter System** - View all, active, or completed todos
- 📊 **Task Counters** - Real-time count of active and completed tasks

## Tech Stack

- **Expo** - React Native development platform
- **TypeScript** - Type-safe JavaScript
- **React Native Reanimated** - Smooth animations
- **AsyncStorage** - Local data persistence
- **Expo Localization** - Internationalization support
- **Vector Icons** - Beautiful iconography

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Expo CLI
- Expo Go app on your mobile device

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Scan the QR code with Expo Go (Android) or Camera app (iOS)

### Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS simulator
- `npm run web` - Run in web browser

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AddTodoInput.tsx
│   ├── EmptyState.tsx
│   ├── FilterTabs.tsx
│   ├── Header.tsx
│   └── TodoItem.tsx
├── contexts/           # React contexts
│   └── ThemeContext.tsx
├── hooks/              # Custom hooks
│   └── useTodos.ts
├── i18n/              # Internationalization
│   └── index.ts
├── locales/           # Translation files
│   └── en.ts
├── screens/           # Screen components
│   └── TodoScreen.tsx
├── theme/             # Theme configuration
│   └── colors.ts
└── types/             # TypeScript type definitions
    └── todo.ts
```

## Features Overview

### Theme System
- **Light Mode**: Clean white background with subtle shadows
- **Dark Mode**: True black background for OLED optimization
- **System Mode**: Automatically follows device theme preference
- **Manual Toggle**: Tap the theme button in the header

### Todo Management
- **Add Todos**: Tap the plus button or press enter
- **Edit Todos**: Tap the pencil icon to edit in-place
- **Complete Todos**: Tap the checkbox to mark as done
- **Delete Todos**: Tap the trash icon to remove
- **Filter Views**: Switch between All, Active, and Completed

### Internationalization
The app is ready for multiple languages. To add a new language:

1. Create a new locale file in `src/locales/`
2. Add the translations following the English structure
3. Import and register in `src/i18n/index.ts`

## Design Principles

Following mobile development best practices:

- **Touch-First**: 44pt minimum touch targets
- **Performance**: Optimized animations and smooth scrolling
- **Accessibility**: Screen reader support and proper contrast
- **Native Feel**: Platform-appropriate interactions and feedback
- **Offline-First**: All data stored locally, no network dependency

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this code for your own projects!
