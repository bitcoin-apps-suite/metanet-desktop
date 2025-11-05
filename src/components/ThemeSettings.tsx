import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Divider,
} from '@mui/material';
import {
  Palette as PaletteIcon,
  Refresh as ResetIcon,
} from '@mui/icons-material';

interface ThemeSettingsProps {
  onColorChange: (color: string) => void;
  currentColor: string;
}

const ThemeSettings: React.FC<ThemeSettingsProps> = ({ onColorChange, currentColor }) => {
  const [selectedColor, setSelectedColor] = useState(currentColor);

  // Predefined color palette with names
  const colorPalette = [
    { color: '#0094FF', name: 'BSV Blue' },
    { color: '#FF6B35', name: 'Sunset Orange' },
    { color: '#22C55E', name: 'Success Green' },
    { color: '#EF4444', name: 'Alert Red' },
    { color: '#F59E0B', name: 'Warning Yellow' },
    { color: '#EC4899', name: 'Pink' },
    { color: '#8B5CF6', name: 'Purple' },
    { color: '#06B6D4', name: 'Cyan' },
    { color: '#84CC16', name: 'Lime' },
    { color: '#F97316', name: 'Orange' },
    { color: '#14B8A6', name: 'Teal' },
    { color: '#6366F1', name: 'Indigo' },
  ];

  const handleColorSelect = (color: string) => {
    setSelectedColor(color);
    onColorChange(color);
    
    // Save to localStorage
    localStorage.setItem('bsv-desktop-theme-color', color);
  };

  const handleReset = () => {
    const defaultColor = '#0094FF';
    handleColorSelect(defaultColor);
  };

  // Load saved color on mount
  useEffect(() => {
    const savedColor = localStorage.getItem('bsv-desktop-theme-color');
    if (savedColor) {
      setSelectedColor(savedColor);
    }
  }, []);

  return (
    <Box 
      sx={{ 
        mb: 4,
        mt: 4,
        p: 3,
        backgroundColor: '#1a1a1a',
        border: '1px solid #333',
        borderRadius: '12px',
      }}
    >
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <PaletteIcon sx={{ mr: 2, color: selectedColor }} />
        <Typography variant="h5" sx={{ color: '#fff', fontWeight: 'bold' }}>
          Choose Your Theme
        </Typography>
      </Box>

      <Typography variant="body2" sx={{ color: '#9ca3af', mb: 3 }}>
        Choose a color theme for your BSV Desktop interface. This will change the color of buttons, 
        selected menu items, headers, and other accent elements throughout the application.
      </Typography>

      <Divider sx={{ borderColor: '#333', mb: 3 }} />

      {/* Current Color Display */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
          Current Theme
        </Typography>
        <Card 
          sx={{ 
            backgroundColor: selectedColor,
            color: '#fff',
            p: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              {colorPalette.find(p => p.color === selectedColor)?.name || 'Custom Color'}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              {selectedColor.toUpperCase()}
            </Typography>
          </Box>
          <Box
            sx={{
              width: 40,
              height: 40,
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <PaletteIcon />
          </Box>
        </Card>
      </Box>

      {/* Color Palette */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
          Choose Theme Color
        </Typography>
        <Grid container spacing={2}>
          {colorPalette.map((palette) => (
            <Grid item xs={6} sm={4} md={3} key={palette.color}>
              <Card
                onClick={() => handleColorSelect(palette.color)}
                sx={{
                  cursor: 'pointer',
                  backgroundColor: palette.color,
                  border: selectedColor === palette.color ? '3px solid #fff' : '2px solid transparent',
                  borderRadius: '12px',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    transform: 'scale(1.05)',
                    boxShadow: `0 8px 25px ${palette.color}40`,
                  },
                }}
              >
                <CardContent sx={{ textAlign: 'center', py: 3 }}>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: '#fff', 
                      fontWeight: 'bold',
                      textShadow: '0 1px 2px rgba(0,0,0,0.5)'
                    }}
                  >
                    {palette.name}
                  </Typography>
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      color: 'rgba(255,255,255,0.8)',
                      textShadow: '0 1px 2px rgba(0,0,0,0.5)'
                    }}
                  >
                    {palette.color}
                  </Typography>
                  {selectedColor === palette.color && (
                    <Box
                      sx={{
                        mt: 1,
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: '#fff',
                        margin: '8px auto 0',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
                      }}
                    />
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Custom Color */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
          Custom Color
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <input
            type="color"
            value={selectedColor}
            onChange={(e) => handleColorSelect(e.target.value)}
            style={{
              width: '60px',
              height: '40px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              backgroundColor: 'transparent',
            }}
          />
          <Box>
            <Typography variant="body2" sx={{ color: '#fff' }}>
              Choose any custom color
            </Typography>
            <Typography variant="caption" sx={{ color: '#9ca3af' }}>
              Click to open color picker
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Reset Button */}
      <Box sx={{ textAlign: 'center' }}>
        <Button
          onClick={handleReset}
          variant="outlined"
          startIcon={<ResetIcon />}
          sx={{
            borderColor: '#666',
            color: '#9ca3af',
            '&:hover': {
              borderColor: selectedColor,
              backgroundColor: `${selectedColor}20`,
              color: selectedColor,
            },
          }}
        >
          Reset to Default (BSV Blue)
        </Button>
      </Box>
    </Box>
  );
};

export default ThemeSettings;