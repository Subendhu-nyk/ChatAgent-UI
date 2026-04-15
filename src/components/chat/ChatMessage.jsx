import React from 'react';
import { Box, Typography } from '@mui/material';
import { Waves } from 'lucide-react';
import CherryBotImg from '../../assets/CherryFace.png';

const ChatMessage = ({ content, isBot, showAvatar = true }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: 1.25,
        alignItems: 'flex-end',
        justifyContent: isBot ? 'flex-start' : 'flex-end', // Restored whole block alignment
        mb: 2,
        width: '100%',
      }}
    >
      {/* Bot Icon - Mini Blue Circle with Waves glyph matching reference image */}
      {isBot && (
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            // background: 'linear-gradient(135deg, #192646ff, #4d45b3ff)',
            border: '1px solid #5a53c1ff',
            boxShadow: '0 2px 4px rgba(79, 70, 229, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            mb: 0.5,
            visibility: showAvatar ? 'visible' : 'hidden',
            boxShadow: '0 2px 4px rgba(79, 70, 229, 0.2)',
          }}
        >
          <img src={CherryBotImg} style={{ width: 40, height: 40 }} alt="CherryBot" />
        </Box>
      )}
      
      <Box
        sx={{
          maxWidth: '82%',
          px: 2,
          py: 1.25,
          fontSize: '0.95rem',
          lineHeight: 1.4,
          borderRadius: 4,
          borderBottomLeftRadius: isBot ? 2 : 20, // Restored individual geometry
          borderBottomRightRadius: isBot ? 20 : 2,
          bgcolor: isBot ? '#f4f4f5' : 'transparent',
          background: isBot 
            ? '#f4f4f5' 
            : 'linear-gradient(to right, #4f46e5, #3b82f6)',
          color: isBot ? '#1f2937' : 'white',
        }}
      >
        <Typography 
          variant="body2" 
          sx={{ 
            whiteSpace: 'pre-wrap', 
            fontSize: 'inherit',
            fontWeight: 400,
            textAlign: 'left' // Ensure text is left-aligned INSIDE the block
          }}
        >
          {content}
        </Typography>
      </Box>
    </Box>
  );
};

export default ChatMessage;
