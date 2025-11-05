import React, { useState, useEffect, createContext, useContext } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import SettingsPageEnhancer from './SettingsPageEnhancer';
import ColorPicker from './ColorPicker';

// Create a context for theme management
const ThemeContext = createContext({
  primaryColor: '#0094FF',
  setPrimaryColor: (color: string) => {},
});

export const useTheme = () => useContext(ThemeContext);

interface DynamicThemeProviderProps {
  children: React.ReactNode;
}

const DynamicThemeProvider: React.FC<DynamicThemeProviderProps> = ({ children }) => {
  const [primaryColor, setPrimaryColor] = useState('#0094FF');

  // Create theme based on current primary color
  const theme = createTheme({
    palette: {
      mode: 'dark',
      primary: {
        main: primaryColor,
      },
      background: {
        default: '#0F0F0F',
        paper: '#1A1A1A',
      },
      text: {
        primary: '#FFFFFF',
        secondary: '#9CA3AF',
      },
    },
    templates: {
      page_wrap: {
        // This is needed to prevent the error
      }
    }
  });

  // Apply color changes to CSS variables for components that don't use Material-UI
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', primaryColor);
    root.style.setProperty('--primary-color-rgb', hexToRgb(primaryColor));
    
    // Update body background
    document.body.style.backgroundColor = '#0F0F0F';
    document.body.style.color = '#FFFFFF';
    
    // Apply the color to existing BSV components dynamically
    const updateBSVComponents = () => {
      // Update any existing buttons with primary color
      const primaryButtons = document.querySelectorAll('.MuiButton-containedPrimary, .MuiFab-primary, .MuiButton-contained');
      primaryButtons.forEach((button) => {
        (button as HTMLElement).style.backgroundColor = `${primaryColor} !important`;
        (button as HTMLElement).style.borderColor = `${primaryColor} !important`;
      });
      
      // Update outlined buttons
      const outlinedButtons = document.querySelectorAll('.MuiButton-outlinedPrimary, .MuiButton-outlined');
      outlinedButtons.forEach((button) => {
        (button as HTMLElement).style.borderColor = `${primaryColor} !important`;
        (button as HTMLElement).style.color = `${primaryColor} !important`;
      });
      
      // Update text buttons
      const textButtons = document.querySelectorAll('.MuiButton-textPrimary, .MuiButton-text');
      textButtons.forEach((button) => {
        (button as HTMLElement).style.color = `${primaryColor} !important`;
      });
      
      // Update selected menu items and their background
      const selectedMenuItems = document.querySelectorAll('.MuiListItemButton-root');
      selectedMenuItems.forEach((item) => {
        const isSelected = item.getAttribute('aria-selected') === 'true' || 
                          item.classList.contains('Mui-selected') ||
                          window.location.hash.includes(item.textContent?.toLowerCase() || '');
        
        if (isSelected) {
          (item as HTMLElement).style.backgroundColor = `rgba(${hexToRgb(primaryColor)}, 0.12) !important`;
        }
        
        // Add hover effect
        (item as HTMLElement).addEventListener('mouseenter', () => {
          if (!isSelected) {
            (item as HTMLElement).style.backgroundColor = `rgba(${hexToRgb(primaryColor)}, 0.08) !important`;
          }
        });
        
        (item as HTMLElement).addEventListener('mouseleave', () => {
          if (!isSelected) {
            (item as HTMLElement).style.backgroundColor = 'transparent !important';
          }
        });
      });
      
      // Update icons in selected menu items
      const allMenuIcons = document.querySelectorAll('.MuiListItemIcon-root');
      allMenuIcons.forEach((icon) => {
        const menuItem = icon.closest('.MuiListItemButton-root');
        if (menuItem) {
          const isSelected = menuItem.getAttribute('aria-selected') === 'true' || 
                            menuItem.classList.contains('Mui-selected') ||
                            window.location.hash.includes(menuItem.textContent?.toLowerCase() || '');
          
          if (isSelected) {
            (icon as HTMLElement).style.color = `${primaryColor} !important`;
          }
        }
      });
      
      // Update chips and badges
      const chips = document.querySelectorAll('.MuiChip-root, .MuiBadge-root');
      chips.forEach((chip) => {
        if (chip.classList.contains('MuiChip-colorPrimary') || chip.classList.contains('MuiBadge-colorPrimary')) {
          (chip as HTMLElement).style.backgroundColor = `${primaryColor} !important`;
        }
      });
      
      // Update progress bars and sliders
      const progressBars = document.querySelectorAll('.MuiLinearProgress-barColorPrimary, .MuiSlider-colorPrimary .MuiSlider-thumb');
      progressBars.forEach((bar) => {
        (bar as HTMLElement).style.backgroundColor = `${primaryColor} !important`;
      });
      
      // Update form controls
      const formControls = document.querySelectorAll('.MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline, .MuiFormLabel-root.Mui-focused');
      formControls.forEach((control) => {
        (control as HTMLElement).style.borderColor = `${primaryColor} !important`;
        (control as HTMLElement).style.color = `${primaryColor} !important`;
      });
      
      // Update links and text primary color elements
      const primaryTexts = document.querySelectorAll('.MuiTypography-colorPrimary, .MuiLink-colorPrimary, a[color="primary"]');
      primaryTexts.forEach((text) => {
        (text as HTMLElement).style.color = `${primaryColor} !important`;
      });
      
      // Target BSV Desktop specific elements by content and context
      const allButtons = document.querySelectorAll('button');
      allButtons.forEach((button) => {
        const text = button.textContent?.toLowerCase() || '';
        const isMainAction = text.includes('view app catalog') || 
                            text.includes('install') || 
                            text.includes('download') || 
                            text.includes('connect') || 
                            text.includes('save') || 
                            text.includes('submit') ||
                            text.includes('sign in') ||
                            text.includes('create') ||
                            button.getAttribute('variant') === 'contained';
        
        if (isMainAction && !button.classList.contains('MuiButton-containedSecondary') && !button.classList.contains('MuiButton-containedError')) {
          (button as HTMLElement).style.backgroundColor = `${primaryColor} !important`;
          (button as HTMLElement).style.borderColor = `${primaryColor} !important`;
          (button as HTMLElement).style.color = 'white !important';
        }
      });
      
      // Target any element that looks like it should use primary color
      const elementsWithPrimary = document.querySelectorAll('[class*="primary"], [color="primary"], [variant="contained"]');
      elementsWithPrimary.forEach((element) => {
        if (!element.classList.contains('secondary') && !element.classList.contains('error')) {
          (element as HTMLElement).style.backgroundColor = `${primaryColor} !important`;
          (element as HTMLElement).style.borderColor = `${primaryColor} !important`;
        }
      });
      
      // Update the current page/route indicator in sidebar
      const currentPath = window.location.hash.toLowerCase();
      const sidebarItems = document.querySelectorAll('.MuiListItemButton-root');
      sidebarItems.forEach((item) => {
        const itemText = item.textContent?.toLowerCase() || '';
        const isCurrentPage = currentPath.includes(itemText) || 
                             (currentPath.includes('apps') && itemText === 'apps') ||
                             (currentPath.includes('identity') && itemText === 'identity') ||
                             (currentPath.includes('settings') && itemText === 'settings') ||
                             (currentPath.includes('security') && itemText === 'security') ||
                             (currentPath.includes('trust') && itemText === 'trust') ||
                             (currentPath.includes('transfer') && itemText === 'transfer');
        
        if (isCurrentPage) {
          (item as HTMLElement).style.backgroundColor = `rgba(${hexToRgb(primaryColor)}, 0.12) !important`;
          const icon = item.querySelector('.MuiListItemIcon-root');
          if (icon) {
            (icon as HTMLElement).style.color = `${primaryColor} !important`;
          }
        }
      });
      
      // BRUTE FORCE: Color every element that could possibly need theming
      const bruteForceTheming = () => {
        // Find and color ALL buttons
        const allBtns = document.querySelectorAll('button, [role="button"], .MuiButton-root');
        allBtns.forEach((btn) => {
          if (!btn.textContent?.toLowerCase().includes('cancel') && 
              !btn.textContent?.toLowerCase().includes('close') &&
              !btn.classList.contains('MuiButton-text')) {
            (btn as HTMLElement).style.setProperty('background-color', primaryColor, 'important');
            (btn as HTMLElement).style.setProperty('border-color', primaryColor, 'important');
            (btn as HTMLElement).style.setProperty('color', 'white', 'important');
          }
        });
        
        // Color the balance section header
        const balanceElements = document.querySelectorAll('*');
        balanceElements.forEach((el) => {
          if (el.textContent?.includes('Your Balance') || el.textContent?.includes('sats')) {
            (el as HTMLElement).style.setProperty('color', primaryColor, 'important');
          }
        });
        
        // Color any element that looks like a header
        const possibleHeaders = document.querySelectorAll('h1, h2, h3, h4, h5, h6, [class*="title" i], [class*="header" i]');
        possibleHeaders.forEach((header) => {
          (header as HTMLElement).style.setProperty('color', primaryColor, 'important');
        });
        
        // Color borders and outlines
        const cardElements = document.querySelectorAll('.MuiPaper-root, .MuiCard-root, [class*="card" i]');
        cardElements.forEach((card) => {
          (card as HTMLElement).style.setProperty('border-color', `${primaryColor}40`, 'important');
        });
        
        // Add accent color to the sidebar
        const drawer = document.querySelector('.MuiDrawer-paper');
        if (drawer) {
          (drawer as HTMLElement).style.setProperty('border-right', `2px solid ${primaryColor}60`, 'important');
        }
      };
      
      bruteForceTheming();
    };

    // Inject CSS for comprehensive theming
    const injectCustomCSS = () => {
      // Remove existing custom CSS
      const existingStyle = document.getElementById('dynamic-theme-css');
      if (existingStyle) {
        existingStyle.remove();
      }
      
      // Create new style element
      const style = document.createElement('style');
      style.id = 'dynamic-theme-css';
      style.textContent = `
        /* Primary buttons */
        .MuiButton-containedPrimary,
        .MuiFab-primary,
        .MuiButton-contained:not(.MuiButton-containedSecondary):not(.MuiButton-containedError) {
          background-color: ${primaryColor} !important;
          border-color: ${primaryColor} !important;
        }
        
        .MuiButton-containedPrimary:hover,
        .MuiFab-primary:hover,
        .MuiButton-contained:not(.MuiButton-containedSecondary):not(.MuiButton-containedError):hover {
          background-color: ${primaryColor}dd !important;
        }
        
        /* Outlined buttons */
        .MuiButton-outlinedPrimary,
        .MuiButton-outlined:not(.MuiButton-outlinedSecondary):not(.MuiButton-outlinedError) {
          border-color: ${primaryColor} !important;
          color: ${primaryColor} !important;
        }
        
        .MuiButton-outlinedPrimary:hover,
        .MuiButton-outlined:not(.MuiButton-outlinedSecondary):not(.MuiButton-outlinedError):hover {
          background-color: rgba(${hexToRgb(primaryColor)}, 0.08) !important;
        }
        
        /* Text buttons */
        .MuiButton-textPrimary,
        .MuiButton-text:not(.MuiButton-textSecondary):not(.MuiButton-textError) {
          color: ${primaryColor} !important;
        }
        
        /* Menu items */
        .MuiListItemButton-root.Mui-selected,
        .MuiListItemButton-root[aria-selected="true"] {
          background-color: rgba(${hexToRgb(primaryColor)}, 0.12) !important;
        }
        
        .MuiListItemButton-root.Mui-selected .MuiListItemIcon-root,
        .MuiListItemButton-root[aria-selected="true"] .MuiListItemIcon-root {
          color: ${primaryColor} !important;
        }
        
        .MuiListItemButton-root:hover {
          background-color: rgba(${hexToRgb(primaryColor)}, 0.08) !important;
        }
        
        /* Form controls */
        .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline,
        .MuiInput-underline.Mui-focused:after,
        .MuiFilledInput-root.Mui-focused:after {
          border-color: ${primaryColor} !important;
        }
        
        .MuiFormLabel-root.Mui-focused,
        .MuiInputLabel-root.Mui-focused {
          color: ${primaryColor} !important;
        }
        
        /* Checkboxes and radios */
        .MuiCheckbox-colorPrimary.Mui-checked,
        .MuiRadio-colorPrimary.Mui-checked {
          color: ${primaryColor} !important;
        }
        
        /* Progress and sliders */
        .MuiLinearProgress-barColorPrimary,
        .MuiSlider-colorPrimary .MuiSlider-thumb,
        .MuiSlider-colorPrimary .MuiSlider-track {
          background-color: ${primaryColor} !important;
        }
        
        /* Chips and badges */
        .MuiChip-colorPrimary,
        .MuiBadge-colorPrimary .MuiBadge-badge {
          background-color: ${primaryColor} !important;
        }
        
        /* Links and primary text */
        .MuiTypography-colorPrimary,
        .MuiLink-colorPrimary,
        a[color="primary"] {
          color: ${primaryColor} !important;
        }
        
        /* Tabs */
        .MuiTab-textColorPrimary.Mui-selected,
        .MuiTabs-indicator {
          color: ${primaryColor} !important;
          background-color: ${primaryColor} !important;
        }
        
        /* Switch */
        .MuiSwitch-colorPrimary.Mui-checked .MuiSwitch-thumb {
          background-color: ${primaryColor} !important;
        }
        
        .MuiSwitch-colorPrimary.Mui-checked .MuiSwitch-track {
          background-color: ${primaryColor}80 !important;
        }
        
        /* BSV Desktop specific overrides - NUCLEAR APPROACH */
        
        /* Force color on ALL primary-looking elements */
        button:not([class*="secondary" i]):not([class*="error" i]):not([class*="text" i]),
        .MuiButton-root:not(.MuiButton-textSecondary):not(.MuiButton-textError),
        [role="button"]:not([class*="secondary" i]):not([class*="error" i]) {
          background-color: ${primaryColor} !important;
          border-color: ${primaryColor} !important;
          color: white !important;
        }
        
        /* Force color on drawer/sidebar elements */
        .MuiDrawer-paper,
        .MuiPaper-root[class*="drawer" i] {
          background-color: #1a1a1a !important;
          border-right: 1px solid ${primaryColor}30 !important;
        }
        
        /* Sidebar header and balance area */
        .MuiDrawer-paper > div:first-child,
        .MuiDrawer-paper .MuiBox-root:first-child {
          background: linear-gradient(135deg, ${primaryColor}20, ${primaryColor}10) !important;
          border-bottom: 1px solid ${primaryColor}40 !important;
        }
        
        /* Main content area */
        main,
        .MuiBox-root[role="main"],
        [class*="main" i] {
          background-color: #0F0F0F !important;
        }
        
        /* Cards and paper elements */
        .MuiPaper-root:not(.MuiDrawer-paper),
        .MuiCard-root {
          background-color: #1a1a1a !important;
          border: 1px solid ${primaryColor}20 !important;
        }
        
        /* Headers and titles */
        h1, h2, h3, h4, h5, h6,
        .MuiTypography-h1,
        .MuiTypography-h2,
        .MuiTypography-h3,
        .MuiTypography-h4,
        .MuiTypography-h5,
        .MuiTypography-h6 {
          color: ${primaryColor} !important;
        }
        
        /* View App Catalog button and similar primary actions */
        button:contains("View App Catalog"),
        button:contains("Install"),
        button:contains("Download"),
        button:contains("Connect"),
        button:contains("Save"),
        button:contains("Submit"),
        [role="button"]:not([class*="Secondary"]):not([class*="Error"]) {
          background-color: ${primaryColor} !important;
          border-color: ${primaryColor} !important;
          color: white !important;
        }
        
        /* Input focus states */
        input:focus,
        textarea:focus,
        .MuiInputBase-root.Mui-focused {
          border-color: ${primaryColor} !important;
          outline-color: ${primaryColor} !important;
        }
        
        /* Any element with primary color class or attribute */
        [class*="primary" i]:not([class*="secondary" i]):not([class*="error" i]),
        [color="primary"],
        [variant="contained"]:not([color="secondary"]):not([color="error"]) {
          background-color: ${primaryColor} !important;
          border-color: ${primaryColor} !important;
        }
        
        /* Selected/active states */
        [aria-selected="true"],
        .selected,
        .active,
        [class*="selected" i],
        [class*="active" i] {
          background-color: rgba(${hexToRgb(primaryColor)}, 0.15) !important;
          border-color: ${primaryColor} !important;
        }
        
        /* Icons in selected states */
        [aria-selected="true"] svg,
        .selected svg,
        .active svg,
        [class*="selected" i] svg,
        [class*="active" i] svg {
          color: ${primaryColor} !important;
          fill: ${primaryColor} !important;
        }
        
        /* Progress indicators */
        [role="progressbar"],
        .progress,
        [class*="progress" i] {
          background-color: ${primaryColor} !important;
        }
        
        /* Accent elements */
        .accent,
        [class*="accent" i],
        .highlight,
        [class*="highlight" i] {
          color: ${primaryColor} !important;
          background-color: rgba(${hexToRgb(primaryColor)}, 0.1) !important;
        }
      `;
      
      document.head.appendChild(style);
    };
    
    // Apply changes immediately and set up observer for dynamic updates
    injectCustomCSS();
    updateBSVComponents();
    
    // Set up a mutation observer to catch dynamically added BSV components
    const observer = new MutationObserver(() => {
      updateBSVComponents();
    });
    
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'aria-selected'],
    });
    
    return () => observer.disconnect();
  }, [primaryColor]);

  // Helper function to convert hex to RGB
  const hexToRgb = (hex: string): string => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (result) {
      const r = parseInt(result[1], 16);
      const g = parseInt(result[2], 16);
      const b = parseInt(result[3], 16);
      return `${r}, ${g}, ${b}`;
    }
    return '0, 148, 255'; // fallback
  };

  const handleColorChange = (color: string) => {
    setPrimaryColor(color);
  };

  return (
    <ThemeContext.Provider value={{ primaryColor, setPrimaryColor }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
        <SettingsPageEnhancer 
          onColorChange={handleColorChange} 
          currentColor={primaryColor} 
        />
        <ColorPicker onColorChange={handleColorChange} />
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};

export default DynamicThemeProvider;