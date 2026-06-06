import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.yaqoob.socialpostpro',
  appName: 'Social Post Pro',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    url: 'http://localhost:8100', // For development only
    cleartext: true // Allow local development
  }
};

export default config;
