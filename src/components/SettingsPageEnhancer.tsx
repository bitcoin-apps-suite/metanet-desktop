import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import ThemeSettings from './ThemeSettings';

interface SettingsPageEnhancerProps {
  onColorChange: (color: string) => void;
  currentColor: string;
}

const SettingsPageEnhancer: React.FC<SettingsPageEnhancerProps> = ({ onColorChange, currentColor }) => {
  const [isSettingsPage, setIsSettingsPage] = useState(false);

  useEffect(() => {
    const checkForSettingsPage = () => {
      const currentPath = window.location.hash;
      const isOnSettings = currentPath.includes('/dashboard/settings');
      setIsSettingsPage(isOnSettings);
      
      console.log('Checking settings page:', { currentPath, isOnSettings });

      if (isOnSettings) {
        // Wait for the settings page to load
        const addThemeSettings = () => {
          let attempts = 0;
          const maxAttempts = 20;

          const tryInject = () => {
            attempts++;

            // Only inject if we're actually on the settings page and can find existing content
            if (!window.location.hash.includes('/dashboard/settings')) {
              return false;
            }

            // Look for ANY existing content on the settings page
            const existingContent = document.querySelector('main *');
            if (!existingContent) {
              // Settings page hasn't loaded yet
              if (attempts < maxAttempts) {
                setTimeout(tryInject, 500);
              }
              return false;
            }

            // Find a safe place to add our content
            const targetContainer = document.querySelector('main') || document.body;
            
            console.log('Settings page detected, adding theme settings...', { 
              targetContainer, 
              existingContent, 
              attempts 
            });
            
            if (targetContainer && !document.getElementById('theme-settings-injected')) {
              // Create a container for our theme settings
              const themeContainer = document.createElement('div');
              themeContainer.id = 'theme-settings-injected';
              themeContainer.style.cssText = `
                margin: 32px 16px;
                width: calc(100% - 32px);
                position: relative;
                z-index: 1;
              `;

              // Safely add to the END without breaking anything
              targetContainer.appendChild(themeContainer);

              // Render our theme settings component
              const root = createRoot(themeContainer);
              root.render(
                <ThemeSettings 
                  onColorChange={onColorChange} 
                  currentColor={currentColor} 
                />
              );

              console.log('Theme settings injected into Settings page');
              return true;
            }

            if (attempts < maxAttempts) {
              setTimeout(tryInject, 500);
            }
            return false;
          };

          tryInject();
        };

        // Add theme settings immediately and keep retrying
        addThemeSettings();
      } else {
        // Remove theme settings when not on settings page
        const existingThemeSettings = document.getElementById('theme-settings-injected');
        if (existingThemeSettings) {
          existingThemeSettings.remove();
        }
      }
    };

    // Check initially
    checkForSettingsPage();

    // Listen for route changes
    const handleHashChange = () => {
      checkForSettingsPage();
    };

    window.addEventListener('hashchange', handleHashChange);

    // Also listen for DOM changes in case the page loads without hash change
    const observer = new MutationObserver(() => {
      checkForSettingsPage();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      observer.disconnect();
    };
  }, [onColorChange, currentColor]);

  // This component doesn't render anything visible
  return null;
};

export default SettingsPageEnhancer;