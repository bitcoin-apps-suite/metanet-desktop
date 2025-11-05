import React, { useState, useEffect } from 'react';
import { UserInterface } from '@bsv/brc100-ui-react-components';
import CustomMenu from './CustomMenu';
import { Box, useMediaQuery, useTheme } from '@mui/material';

interface CustomUserInterfaceWithMenuProps {
  onWalletReady: any;
  nativeHandlers?: any;
  appVersion?: string;
  appName?: string;
}

const CustomUserInterfaceWithMenu: React.FC<CustomUserInterfaceWithMenuProps> = (props) => {
  const [menuOpen, setMenuOpen] = useState(true);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Apply basic dark theme styling
  useEffect(() => {
    const applyTheme = () => {
      document.body.style.backgroundColor = '#0F0F0F';
      document.body.style.color = '#FFFFFF';
      document.body.classList.add('bitcoin-apps-suite-theme');
    };

    setTimeout(applyTheme, 100);

    // Hide the original BSV menu
    const hideOriginalMenu = () => {
      const interval = setInterval(() => {
        // Find and hide the original BSV drawer/menu
        const originalDrawer = document.querySelector('.MuiDrawer-root:not([data-custom-menu])');
        if (originalDrawer) {
          (originalDrawer as HTMLElement).style.display = 'none';
          clearInterval(interval);
        }
      }, 100);

      setTimeout(() => clearInterval(interval), 5000);
    };

    setTimeout(hideOriginalMenu, 500);

    // Handle mobile responsiveness
    if (isMobile) {
      setMenuOpen(false);
    }
  }, [isMobile]);

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      {/* Custom Menu */}
      <CustomMenu 
        menuOpen={menuOpen} 
        setMenuOpen={setMenuOpen}
      />
      
      {/* Main Content Area */}
      <Box 
        sx={{ 
          flexGrow: 1, 
          marginLeft: menuOpen ? '240px' : 0,
          transition: 'margin-left 0.2s ease',
          overflow: 'hidden'
        }}
      >
        {/* Use a wrapper to hide the original BSV menu */}
        <Box sx={{ 
          '& .MuiDrawer-root': { display: 'none !important' },
          height: '100%'
        }}>
          <UserInterface {...props} />
        </Box>
      </Box>
    </Box>
  );
};

export default CustomUserInterfaceWithMenu;