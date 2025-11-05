import React, { useState, useContext, useEffect } from 'react';
import {
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Drawer,
  Box,
  Divider,
  Button,
  Chip,
  Grid,
} from '@mui/material';
import {
  Apps as BrowseIcon,
  Settings as SettingsIcon,
  Badge as IdentityIcon,
  ExitToApp as LogoutIcon,
  Security as SecurityIcon,
  Add as AddIcon,
  Person as PersonIcon,
  Email as SubscribeIcon,
} from '@mui/icons-material';
import SyncAltIcon from '@mui/icons-material/SyncAlt';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';

// Custom styling for menu items (copied from BSV)
const menuItemStyle = (isSelected: boolean) => ({
  borderRadius: '8px',
  margin: '4px 8px',
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: 'rgba(25, 118, 210, 0.1)',
  },
  ...(isSelected && {
    backgroundColor: 'rgba(25, 118, 210, 0.12)',
    '&:hover': {
      backgroundColor: 'rgba(25, 118, 210, 0.2)',
    },
  }),
});

interface CustomMenuProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  menuRef?: React.RefObject<HTMLDivElement>;
}

const CustomMenu: React.FC<CustomMenuProps> = ({ menuOpen, setMenuOpen, menuRef }) => {
  const [currentPath, setCurrentPath] = useState(window.location.hash);
  
  // Mock context data - replace with actual BSV context when available
  const mockContext = {
    logout: () => {
      console.log('Logout clicked');
      window.location.hash = '#/';
    },
    activeProfile: { name: 'default' },
    appName: 'BSV Desktop',
    appVersion: 'v0.6.5'
  };

  // Listen for hash changes
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash);
    };
    
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Navigation helper
  const navigation = {
    push: (path: string) => {
      setMenuOpen(false);
      window.location.hash = `#${path}`;
    }
  };

  const handleSubscribeClick = () => {
    console.log('Subscribe clicked');
    alert('Subscribe functionality - replace with your implementation!');
  };

  return (
    <Drawer
      ref={menuRef}
      variant="persistent"
      anchor="left"
      open={menuOpen}
      sx={{
        width: 240,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 240,
          boxSizing: 'border-box',
          backgroundColor: '#1a1a1a',
          color: '#ffffff',
          borderRight: '1px solid #333',
        },
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Header */}
        <Box sx={{ p: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
            Your Balance
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#fff' }}>
            99,983 sats
          </Typography>
        </Box>

        <Divider sx={{ borderColor: '#333' }} />

        {/* Profile Section */}
        <Box sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <PersonIcon sx={{ mr: 1 }} />
            <Box>
              <Typography variant="body2" sx={{ color: '#fff' }}>
                Profiles
              </Typography>
              <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                Active: {mockContext.activeProfile.name}
              </Typography>
            </Box>
          </Box>
        </Box>

        <Divider sx={{ borderColor: '#333' }} />

        {/* Main Navigation */}
        <List component="nav" sx={{ mb: 2, flex: 1 }}>
          <ListItemButton
            onClick={() => navigation.push('/dashboard/apps')}
            selected={currentPath === '#/dashboard/apps'}
            sx={menuItemStyle(currentPath === '#/dashboard/apps')}
          >
            <ListItemIcon sx={{ 
              minWidth: 40, 
              color: currentPath === '#/dashboard/apps' ? 'primary.main' : 'inherit' 
            }}>
              <BrowseIcon />
            </ListItemIcon>
            <ListItemText 
              primary={
                <Typography 
                  variant="body1" 
                  fontWeight={currentPath === '#/dashboard/apps' ? 600 : 400}
                >
                  Apps
                </Typography>
              } 
            />
          </ListItemButton>

          <ListItemButton
            onClick={() => navigation.push('/dashboard/identity')}
            selected={currentPath === '#/dashboard/identity'}
            sx={menuItemStyle(currentPath === '#/dashboard/identity')}
          >
            <ListItemIcon sx={{ 
              minWidth: 40, 
              color: currentPath === '#/dashboard/identity' ? 'primary.main' : 'inherit' 
            }}>
              <IdentityIcon />
            </ListItemIcon>
            <ListItemText 
              primary={
                <Typography 
                  variant="body1" 
                  fontWeight={currentPath === '#/dashboard/identity' ? 600 : 400}
                >
                  Identity
                </Typography>
              } 
            />
          </ListItemButton>

          <ListItemButton
            onClick={() => navigation.push('/dashboard/trust')}
            selected={currentPath === '#/dashboard/trust'}
            sx={menuItemStyle(currentPath === '#/dashboard/trust')}
          >
            <ListItemIcon sx={{ 
              minWidth: 40, 
              color: currentPath === '#/dashboard/trust' ? 'primary.main' : 'inherit' 
            }}>
              <VerifiedUserIcon />
            </ListItemIcon>
            <ListItemText 
              primary={
                <Typography 
                  variant="body1" 
                  fontWeight={currentPath === '#/dashboard/trust' ? 600 : 400}
                >
                  Trust
                </Typography>
              } 
            />
          </ListItemButton>

          <ListItemButton
            onClick={() => navigation.push('/dashboard/security')}
            selected={currentPath === '#/dashboard/security'}
            sx={menuItemStyle(currentPath === '#/dashboard/security')}
          >
            <ListItemIcon sx={{ 
              minWidth: 40, 
              color: currentPath === '#/dashboard/security' ? 'primary.main' : 'inherit' 
            }}>
              <SecurityIcon />
            </ListItemIcon>
            <ListItemText 
              primary={
                <Typography 
                  variant="body1" 
                  fontWeight={currentPath === '#/dashboard/security' ? 600 : 400}
                >
                  Security
                </Typography>
              } 
            />
          </ListItemButton>

          <ListItemButton
            onClick={() => navigation.push('/dashboard/settings')}
            selected={currentPath === '#/dashboard/settings'}
            sx={menuItemStyle(currentPath === '#/dashboard/settings')}
          >
            <ListItemIcon sx={{ 
              minWidth: 40, 
              color: currentPath === '#/dashboard/settings' ? 'primary.main' : 'inherit' 
            }}>
              <SettingsIcon />
            </ListItemIcon>
            <ListItemText 
              primary={
                <Typography 
                  variant="body1" 
                  fontWeight={currentPath === '#/dashboard/settings' ? 600 : 400}
                >
                  Settings
                </Typography>
              } 
            />
          </ListItemButton>

          <ListItemButton
            onClick={() => navigation.push('/dashboard/transfer')}
            selected={currentPath === '#/dashboard/transfer'}
            sx={menuItemStyle(currentPath === '#/dashboard/transfer')}
          >
            <ListItemIcon sx={{ 
              minWidth: 40, 
              color: currentPath === '#/dashboard/transfer' ? 'primary.main' : 'inherit' 
            }}>
              <SyncAltIcon />
            </ListItemIcon>
            <ListItemText 
              primary={
                <Typography 
                  variant="body1" 
                  fontWeight={currentPath === '#/dashboard/transfer' ? 600 : 400}
                >
                  Transfer
                </Typography>
              } 
            />
          </ListItemButton>

          {/* Custom Subscribe Menu Item */}
          <ListItemButton
            onClick={handleSubscribeClick}
            sx={menuItemStyle(false)}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              <SubscribeIcon />
            </ListItemIcon>
            <ListItemText 
              primary={
                <Typography variant="body1" fontWeight={400}>
                  Subscribe
                </Typography>
              } 
            />
          </ListItemButton>
        </List>

        {/* Bottom Section */}
        <Box sx={{ mt: 'auto', mb: 2 }}>
          <ListItemButton
            onClick={mockContext.logout}
            sx={menuItemStyle(false)}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText 
              primary={
                <Typography variant="body1">
                  Logout
                </Typography>
              } 
            />
          </ListItemButton>

          <Typography 
            variant="caption" 
            color="textSecondary" 
            align="center" 
            sx={{ display: 'block', mt: 2, px: 2 }}
          >
            {mockContext.appName} {mockContext.appVersion}
          </Typography>
        </Box>
      </Box>
    </Drawer>
  );
};

export default CustomMenu;