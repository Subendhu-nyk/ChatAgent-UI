import React, { useState } from 'react';
import { Box, IconButton, InputBase, Stack } from '@mui/material';
import { Button as AntButton } from 'antd';
import { SendIcon, Smile, FileUp } from 'lucide-react';

const ChatInput = ({ onSend }) => {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (!message.trim()) return;
    onSend(message.trim());
    setMessage('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Box
      sx={{
        px: 2.5,
        py: 1.5,
        borderTop: '1px solid',
        borderColor: '#f3f4f6',
        bgcolor: 'white',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <InputBase
          fullWidth
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Type and press [enter]"
          sx={{
            flex: 1,
            fontSize: '0.95rem',
            color: '#4b5563',
            '& input::placeholder': {
              color: '#9ca3af',
              opacity: 1,
            },
          }}
        />

        <Stack direction="row" spacing={0.5} alignItems="center">
          <IconButton size="small" sx={{ color: '#374151' }}>
            <Smile size={22} />
          </IconButton>
          <IconButton size="small" sx={{ color: '#374151' }}>
            <FileUp size={22} />
          </IconButton>
          
          <AntButton
            shape="circle"
            icon={<SendIcon size={20} style={{ color: 'white', transform: 'rotate(-10deg)', marginLeft: '2px' }} />}
            onClick={handleSend}
            disabled={!message.trim()}
            style={{
              background: message.trim() 
                ? 'linear-gradient(135deg, #4f46e5, #3b82f6)' 
                : '#f3f4f6',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 44,
              height: 44,
              marginLeft: '8px',
              boxShadow: message.trim() ? '0 4px 12px rgba(79, 70, 229, 0.3)' : 'none'
            }}
          />
        </Stack>
      </Box>
    </Box>
  );
};

export default ChatInput;
