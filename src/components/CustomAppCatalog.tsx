import React, { useState, useEffect, useRef } from 'react';
import { 
  Typography, 
  Container, 
  TextField, 
  Box, 
  Chip, 
  Card, 
  Button,
  Grid
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import Fuse from 'fuse.js';

// Bitcoin Office Suite data with real icons from bitcoin-apps-suite
const bitcoinOfficeApps = [
  {
    id: 'bwriter',
    name: 'b/Writer',
    ticker: '$bWriter',
    description: 'Write, encrypt and store documents on Bitcoin blockchain',
    price: 0.42,
    change24h: 18.5,
    iconImage: '/app-icons/bitcoin-writer-logo.jpg',
    color: '#FF6B35',
    category: 'Bitcoin Office',
    url: 'https://bitcoin-writer.vercel.app'
  },
  {
    id: 'bspreadsheets',
    name: 'b/Spreadsheets',
    ticker: '$bSheets',
    description: 'Blockchain-based spreadsheet on Bitcoin',
    price: 0.28,
    change24h: -2.1,
    iconImage: '/app-icons/bitcoin-sheets-icon.png',
    color: '#0094FF',
    category: 'Bitcoin Office', 
    url: 'https://bitcoin-spreadsheet.vercel.app'
  },
  {
    id: 'bdrive',
    name: 'b/Drive',
    ticker: '$bDrive',
    description: 'Decentralized cloud storage on Bitcoin blockchain',
    price: 0.31,
    change24h: 5.2,
    iconImage: '/app-icons/bitcoin-drive.jpg',
    color: '#22C55E',
    category: 'Bitcoin Storage',
    url: 'https://bitcoin-drive.vercel.app'
  },
  {
    id: 'bemail',
    name: 'b/Email',
    ticker: '$bMail',
    description: 'Encrypted email service with Bitcoin-powered features',
    price: 0.24,
    change24h: 12.3,
    iconImage: '/app-icons/bitcoin-email.jpg',
    color: '#EF4444',
    category: 'Bitcoin Communication',
    url: 'https://bitcoin-email.vercel.app'
  },
  {
    id: 'bcalendar',
    name: 'b/Calendar',
    ticker: '$bCalendar',
    description: 'Blockchain-based calendar and scheduling',
    price: 0.22,
    change24h: 8.7,
    iconImage: '/app-icons/bitcoin-calendar.jpg',
    color: '#F59E0B',
    category: 'Bitcoin Office',
    url: 'https://bitcoin-calendar.vercel.app'
  },
  {
    id: 'bmusic',
    name: 'b/Music',
    ticker: '$bMusic',
    description: 'Decentralized music streaming on Bitcoin',
    price: 0.37,
    change24h: 15.1,
    iconImage: '/app-icons/bitcoin-music-icon.jpg',
    color: '#EC4899',
    category: 'Entertainment',
    url: 'https://bitcoin-music.vercel.app'
  }
];

interface CustomAppCatalogProps {
  onBackClick?: () => void;
}

const CustomAppCatalog: React.FC<CustomAppCatalogProps> = ({ onBackClick }) => {
  const [apps, setApps] = useState(bitcoinOfficeApps);
  const [filteredApps, setFilteredApps] = useState(bitcoinOfficeApps);
  const [search, setSearch] = useState('');
  const [fuseInstance, setFuseInstance] = useState<any>(null);

  // Initialize search
  useEffect(() => {
    const fuse = new Fuse(apps, {
      threshold: 0.3,
      keys: ['name', 'description', 'category', 'ticker']
    });
    setFuseInstance(fuse);
  }, [apps]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);
    
    if (fuseInstance) {
      if (value === '') {
        setFilteredApps(apps);
      } else {
        const results = fuseInstance.search(value);
        setFilteredApps(results.map(result => result.item));
      }
    }
  };

  const handleBackToApps = () => {
    window.location.hash = '#/dashboard/apps';
  };

  const openApp = (app: any) => {
    if (app.url) {
      window.open(app.url, '_blank');
    }
  };

  return (
    <Box sx={{ 
      backgroundColor: '#0F0F0F', 
      minHeight: '100vh',
      color: '#FFFFFF',
      p: 3
    }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Button 
            onClick={handleBackToApps} 
            sx={{ 
              mb: 3, 
              color: '#9CA3AF',
              '&:hover': { color: '#FFFFFF' }
            }}
          >
            ← Back to Apps
          </Button>
          
          {/* Hero Section */}
          <Box sx={{ 
            textAlign: 'center', 
            mb: 6,
            background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
            border: '1px solid #333',
            borderRadius: '16px',
            p: 6,
            position: 'relative',
            overflow: 'hidden'
          }}>
            <Typography 
              variant="h1" 
              sx={{ 
                fontSize: '4rem',
                fontWeight: 'bold',
                background: 'linear-gradient(135deg, #F59E0B, #FF6B35)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 2
              }}
            >
              Think Different: bApps
            </Typography>
            <Typography variant="h6" sx={{ color: '#9CA3AF' }}>
              {filteredApps.length} apps • {bitcoinOfficeApps.length} featured
            </Typography>
          </Box>
        </Box>

        {/* Bitcoin Office Section */}
        <Box sx={{ mb: 6 }}>
          <Box sx={{ 
            background: 'linear-gradient(135deg, #4C1D95 0%, #1E1B4B 100%)',
            borderRadius: '16px',
            p: 4,
            mb: 4,
            border: '1px solid #553C9A'
          }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#FFFFFF', mb: 1 }}>
                  Bitcoin Office ($bOffice)
                </Typography>
                <Typography variant="body1" sx={{ color: '#E0E7FF' }}>
                  Essential productivity suite - Writer, Spreadsheets, Drive, Email, Calendar, Music, Jobs, Search, Art, Education, Video & Paint
                </Typography>
              </Box>
              <Box sx={{ textAlign: 'right' }}>
                <Chip 
                  label="$bAPPS $1.28 +18.5%" 
                  sx={{ 
                    backgroundColor: '#10B981',
                    color: '#FFFFFF',
                    fontWeight: 'bold'
                  }}
                />
              </Box>
            </Box>

            {/* Apps Grid */}
            <Grid container spacing={3}>
              {filteredApps.map((app) => (
                <Grid item xs={12} sm={6} md={4} lg={2.4} key={app.id}>
                  <Card sx={{
                    backgroundColor: '#2A2A2A',
                    borderRadius: '12px',
                    border: '1px solid #404040',
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 25px rgba(0, 148, 255, 0.15)',
                      borderColor: '#0094FF'
                    },
                    cursor: 'pointer'
                  }}>
                    {/* App Icon */}
                    <Box sx={{ 
                      position: 'relative',
                      height: 120,
                      borderRadius: '12px 12px 0 0',
                      overflow: 'hidden',
                      background: '#2A2A2A'
                    }}>
                      <img
                        src={app.iconImage}
                        alt={app.name}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover'
                        }}
                        onError={(e: any) => {
                          e.target.style.display = 'none';
                        }}
                      />
                      {/* Blue corner accent */}
                      <Box sx={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        width: 0,
                        height: 0,
                        borderTop: '24px solid #0094FF',
                        borderLeft: '24px solid transparent',
                        borderTopRightRadius: '12px'
                      }} />
                    </Box>

                    {/* App Info */}
                    <Box sx={{ p: 2 }}>
                      <Typography variant="h6" sx={{ 
                        color: '#FFFFFF', 
                        fontWeight: 'bold',
                        fontSize: '0.9rem',
                        mb: 0.5
                      }}>
                        {app.name}
                      </Typography>
                      <Typography variant="body2" sx={{ 
                        color: '#9CA3AF',
                        fontSize: '0.75rem',
                        mb: 2,
                        height: '2.5rem',
                        overflow: 'hidden'
                      }}>
                        {app.description}
                      </Typography>

                      {/* Price Info */}
                      <Box sx={{ mb: 2, borderTop: '1px solid #404040', pt: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="caption" sx={{ color: '#9CA3AF' }}>Price</Typography>
                          <Typography variant="caption" sx={{ color: '#FFFFFF', fontFamily: 'monospace' }}>
                            ${app.price.toFixed(2)}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                          <Typography variant="caption" sx={{ color: '#9CA3AF' }}>24h</Typography>
                          <Typography variant="caption" sx={{ 
                            color: app.change24h > 0 ? '#10B981' : '#EF4444',
                            fontFamily: 'monospace'
                          }}>
                            {app.change24h > 0 ? '+' : ''}{app.change24h}%
                          </Typography>
                        </Box>
                      </Box>

                      {/* Action Buttons */}
                      <Grid container spacing={0.5}>
                        <Grid item xs={6}>
                          <Button
                            size="small"
                            variant="outlined"
                            sx={{
                              fontSize: '0.7rem',
                              py: 0.5,
                              borderColor: '#404040',
                              color: '#9CA3AF',
                              '&:hover': {
                                borderColor: '#0094FF',
                                backgroundColor: 'rgba(0, 148, 255, 0.1)'
                              }
                            }}
                            fullWidth
                          >
                            About
                          </Button>
                        </Grid>
                        <Grid item xs={6}>
                          <Button
                            size="small"
                            variant="outlined"
                            sx={{
                              fontSize: '0.7rem',
                              py: 0.5,
                              borderColor: '#404040',
                              color: '#9CA3AF',
                              '&:hover': {
                                borderColor: '#0094FF',
                                backgroundColor: 'rgba(0, 148, 255, 0.1)'
                              }
                            }}
                            fullWidth
                          >
                            Download
                          </Button>
                        </Grid>
                        <Grid item xs={6}>
                          <Button
                            size="small"
                            variant="contained"
                            sx={{
                              fontSize: '0.7rem',
                              py: 0.5,
                              background: 'linear-gradient(135deg, #10B981, #059669)',
                              '&:hover': {
                                background: 'linear-gradient(135deg, #059669, #047857)'
                              }
                            }}
                            fullWidth
                          >
                            Subscribe
                          </Button>
                        </Grid>
                        <Grid item xs={6}>
                          <Button
                            size="small"
                            variant="contained"
                            onClick={() => openApp(app)}
                            sx={{
                              fontSize: '0.7rem',
                              py: 0.5,
                              background: 'linear-gradient(135deg, #0094FF, #0084e6)',
                              '&:hover': {
                                background: 'linear-gradient(135deg, #0084e6, #0074d6)'
                              }
                            }}
                            fullWidth
                          >
                            {app.ticker?.replace('$b', '$₿') || 'Trade'}
                          </Button>
                        </Grid>
                      </Grid>
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Box>

        {/* Search Section */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <TextField
            value={search}
            onChange={handleSearchChange}
            placeholder="Search apps..."
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1, color: '#9CA3AF' }} />
            }}
            sx={{
              width: '400px',
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#1A1A1A',
                borderRadius: '25px',
                '& fieldset': {
                  borderColor: '#404040',
                },
                '&:hover fieldset': {
                  borderColor: '#0094FF',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#0094FF',
                },
              },
              '& .MuiInputBase-input': {
                color: '#FFFFFF',
              }
            }}
          />
        </Box>
      </Container>
    </Box>
  );
};

export default CustomAppCatalog;