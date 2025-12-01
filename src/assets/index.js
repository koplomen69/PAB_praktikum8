// src/assets/index.js

// 1. First export all your icons (this is why every file imports this folder)
export * from './icons';

// 2. ONLY on native (Android/iOS) we register the root component
//    We use a safe dynamic import with correct relative path + fallback
if (process.env.EXPO_OS !== 'web') {
  // This path works because src/assets/index.js → ../../App.js = project root App.js
  import('../../App')
    .then((AppModule) => {
      const { registerRootComponent } = require('expo');
      registerRootComponent(AppModule.default || AppModule);
    })
    .catch((err) => console.warn('Failed to register root component:', err));
}