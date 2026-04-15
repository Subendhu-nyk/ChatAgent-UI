import React, { useState, useRef, useEffect } from 'react';
import { Box, Typography, Button, IconButton, useTheme, useMediaQuery } from '@mui/material';
import { ChevronRight } from 'lucide-react';
import CherryBotImg from '../../assets/Cherrybot2.png';

const ChatWelcome = ({ onLearnMore }) => {
  const [isClicked, setIsClicked] = useState(false);
  const buttonRef = useRef(null);
  const [buttonWidth, setButtonWidth] = useState(0);
  const theme = useTheme();
  const isShortScreen = useMediaQuery('(max-height: 700px)');

  useEffect(() => {
    if (buttonRef.current) {
      setButtonWidth(buttonRef.current.offsetWidth);
    }
  }, []);

  const handleClick = () => {
    if (isClicked) return;
    setIsClicked(true);
    setTimeout(() => {
      onLearnMore();
    }, 800);
  };

  // Calculate slide distance: Button width - paddingLeft(8) - paddingRight(24) - iconWidth(44)
  const slideDistance = buttonWidth ? buttonWidth - 8 - 24 - 44 : 285;

  return (
    <Box
      sx={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '100%',
        width: '100%',
        pt: isShortScreen ? 3 : 6,
        pb: 4,
        px: 3,
        boxSizing: 'border-box'
      }}
    >
      {/* Title Section */}
      <Box sx={{ textAlign: 'center' }}>
        <Typography
          variant="h3"
          sx={{
            color: 'white',
            fontWeight: 300,
            fontSize: '2.5rem',
            lineHeight: 1.1,
            mb: 0.5
          }}
        >
          Meet the
        </Typography>
        <Typography
          variant="h3"
          sx={{
            color: '#c4b5fd',
            fontWeight: 800,
            fontSize: '2.5rem',
            lineHeight: 1.1
          }}
        >
          Cherry Bot!
        </Typography>
      </Box>

      {/* Speech Bubble Section - Positioned exactly after title */}
      <Box
        sx={{
          position: 'absolute',
          top: '170px',
          left: '50%',
          transform: 'translateX(-50%)',

          bgcolor: 'rgba(255, 255, 255, 0.12)',
          backdropFilter: 'blur(8px)',
          borderRadius: '24px',
          py: 1.2,
          px: 2.5,
          border: '1px solid rgba(255, 255, 255, 0.2)',
          zIndex: 2,
          boxShadow: '0 8px 32px rgba(0,0,0,0.2)',

          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: '-10px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 0,
            height: 0,
            borderLeft: '10px solid transparent',
            borderRight: '10px solid transparent',
            borderTop: '10px solid rgba(255, 255, 255, 0.12)',
          }
        }}
      >
        <Typography sx={{ color: 'white', fontSize: '0.85rem', fontWeight: 500 }}>
          Need our help now?
        </Typography>
      </Box>

      {/* Main Character Section */}
      <Box sx={{ width: '100%', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 2 }}>
        {/* Robot Image */}
        <Box
          component="img"
          src={CherryBotImg}
          alt="Cherry Bot"
          sx={{
            height: 'auto',
            maxHeight: '300px',
            objectFit: 'contain',
            zIndex: 1,
            filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.4))'
          }}
        />
      </Box>

      {/* Action Button Section */}
      <Button
        ref={buttonRef}
        variant="contained"
        fullWidth
        onClick={handleClick}
        sx={{
          py: 1,
          pl: 1,
          pr: 3,
          borderRadius: '100px',
          background: isClicked ? '#7c3aed' : 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          textTransform: 'none',
          color: 'white',
          boxShadow: isClicked ? '0 8px 24px rgba(124, 58, 237, 0.4)' : 'none',
          transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
          overflow: 'hidden',
          '&:hover': {
            background: isClicked ? '#7c3aed' : 'rgba(255, 255, 255, 0.12)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
          }
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {/* Circular Purple Icon */}
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #a78bfa, #7c3aed)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(124, 58, 237, 0.3)',
              transform: isClicked ? `translateX(${slideDistance}px)` : 'none',
              transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
              zIndex: 2
            }}
          >
            <ChevronRight size={24} color="white" />
          </Box>
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: '1.1rem',
              letterSpacing: '0.02em',
              opacity: isClicked ? 0 : 1,
              transition: 'opacity 0.4s ease',
              whiteSpace: 'nowrap'
            }}
          >
            Get Started
          </Typography>
        </Box>
        <Typography
          sx={{
            opacity: isClicked ? 0 : 0.5,
            fontWeight: 800,
            fontSize: '1.18rem',
            letterSpacing: '0.1em',
            fontFamily: 'monospace',
            transition: 'opacity 0.4s ease'
          }}
        >
          {">>>"}
        </Typography>
      </Button>
    </Box>
  );
};

export default ChatWelcome;
