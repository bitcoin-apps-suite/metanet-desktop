import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  IconButton,
  Collapse,
  Grid,
  Fab,
} from '@mui/material';
import {
  Palette as PaletteIcon,
  Close as CloseIcon,
} from '@mui/icons-material';

interface ColorPickerProps {
  onColorChange: (color: string) => void;
}

const ColorPicker: React.FC<ColorPickerProps> = ({ onColorChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState('#0094FF');

  // Predefined color palette
  const colors = [
    '#0094FF', // Original BSV Blue
    '#FF6B35', // Orange
    '#22C55E', // Green
    '#EF4444', // Red
    '#F59E0B', // Yellow
    '#EC4899', // Pink
    '#8B5CF6', // Purple
    '#06B6D4', // Cyan
    '#84CC16', // Lime
    '#F97316', // Orange
    '#14B8A6', // Teal
    '#6366F1', // Indigo
  ];

  const handleColorSelect = (color: string) => {
    setSelectedColor(color);
    onColorChange(color);
    
    // Save to localStorage
    localStorage.setItem('bsv-desktop-theme-color', color);
  };

  // Load saved color on mount
  useEffect(() => {
    const savedColor = localStorage.getItem('bsv-desktop-theme-color');
    if (savedColor) {
      setSelectedColor(savedColor);
      onColorChange(savedColor);
    }
  }, [onColorChange]);

  return (
    <>
      {/* Floating Action Button */}
      <Fab
        color="primary"
        onClick={() => setIsOpen(!isOpen)}
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 1000,
          backgroundColor: selectedColor,
          '&:hover': {
            backgroundColor: selectedColor,
            filter: 'brightness(0.9)',
          },
        }}
      >
        <PaletteIcon />
      </Fab>

      {/* Color Picker Panel */}
      <Collapse in={isOpen}>
        <Paper
          elevation={8}
          sx={{
            position: 'fixed',
            bottom: 100,
            right: 24,
            width: 280,
            zIndex: 1000,
            backgroundColor: '#1a1a1a',
            border: '1px solid #333',
            borderRadius: '12px',
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              p: 2,
              borderBottom: '1px solid #333',
              backgroundColor: selectedColor,
            }}
          >
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 'bold' }}>
              Theme Colors
            </Typography>
            <IconButton
              size="small"
              onClick={() => setIsOpen(false)}
              sx={{ color: '#fff' }}
            >
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Color Grid */}
          <Box sx={{ p: 2 }}>
            <Grid container spacing={1}>
              {colors.map((color) => (
                <Grid item xs={3} key={color}>
                  <Box
                    onClick={() => handleColorSelect(color)}
                    sx={{
                      width: '100%',
                      height: 48,
                      backgroundColor: color,
                      borderRadius: '8px',
                      cursor: 'pointer',
                      border: selectedColor === color ? '3px solid #fff' : '2px solid transparent',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      '&:hover': {
                        transform: 'scale(1.05)',
                        boxShadow: `0 4px 12px ${color}40`,
                      },
                    }}
                  >
                    {selectedColor === color && (
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          backgroundColor: '#fff',
                        }}
                      />
                    )}
                  </Box>
                </Grid>
              ))}
            </Grid>

            {/* Custom Color Input */}
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" sx={{ color: '#9ca3af', mb: 1 }}>
                Custom Color:
              </Typography>
              <input
                type="color"
                value={selectedColor}
                onChange={(e) => handleColorSelect(e.target.value)}
                style={{
                  width: '100%',
                  height: '40px',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  backgroundColor: 'transparent',
                }}
              />
            </Box>

            {/* Color Info */}
            <Box sx={{ mt: 2, textAlign: 'center' }}>
              <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                Selected: {selectedColor.toUpperCase()}
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Collapse>
    </>
  );
};

export default ColorPicker;