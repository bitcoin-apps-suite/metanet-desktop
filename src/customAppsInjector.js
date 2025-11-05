// Custom apps injector - replaces the default BSV apps with our bitcoin-apps-suite apps
export const injectCustomApps = () => {
  // Our custom bitcoin-apps-suite apps data
  const bitcoinApps = [
    {
      appName: 'b/Writer',
      appIconImageUrl: '/app-icons/bitcoin-writer-logo.jpg',
      domain: 'bitcoin-writer.vercel.app',
      description: 'Write, encrypt and store documents on Bitcoin blockchain'
    },
    {
      appName: 'b/Spreadsheets', 
      appIconImageUrl: '/app-icons/bitcoin-sheets-icon.png',
      domain: 'bitcoin-spreadsheet.vercel.app',
      description: 'Blockchain-based spreadsheet on Bitcoin'
    },
    {
      appName: 'b/Drive',
      appIconImageUrl: '/app-icons/bitcoin-drive.jpg', 
      domain: 'bitcoin-drive.vercel.app',
      description: 'Decentralized cloud storage on Bitcoin blockchain'
    },
    {
      appName: 'b/Email',
      appIconImageUrl: '/app-icons/bitcoin-email.jpg',
      domain: 'bitcoin-email.vercel.app',
      description: 'Encrypted email service with Bitcoin-powered features'
    },
    {
      appName: 'b/Calendar',
      appIconImageUrl: '/app-icons/bitcoin-calendar.jpg',
      domain: 'bitcoin-calendar.vercel.app',
      description: 'Blockchain-based calendar and scheduling'
    },
    {
      appName: 'b/Music',
      appIconImageUrl: '/app-icons/bitcoin-music-icon.jpg',
      domain: 'bitcoin-music.vercel.app',
      description: 'Decentralized music streaming on Bitcoin'
    }
  ];

  // Try to find and replace the apps in the DOM/React components
  const replaceAppsInDOM = () => {
    try {
      // Wait for the apps page to load and replace content
      const checkForAppsPage = () => {
        const appsContainer = document.querySelector('[data-testid="apps-page"]') || 
                            document.querySelector('[class*="Apps"]') ||
                            document.querySelector('[class*="apps"]');
        
        if (appsContainer) {
          console.log('Found apps container, injecting custom apps');
          // Logic to replace the content would go here
          return true;
        }
        return false;
      };

      // Check every 500ms for apps page to load
      const interval = setInterval(() => {
        if (checkForAppsPage()) {
          clearInterval(interval);
        }
      }, 500);

      // Clear interval after 10 seconds
      setTimeout(() => clearInterval(interval), 10000);
      
    } catch (error) {
      console.log('Error injecting custom apps:', error);
    }
  };

  // Start the replacement process
  replaceAppsInDOM();
  
  return bitcoinApps;
};