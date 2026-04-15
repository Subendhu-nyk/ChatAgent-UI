import React from 'react';
import { Box } from '@mui/material';
import { Button as AntButton } from 'antd';

const QuickReplies = ({ options, onSelect }) => {
  return (
    <Box 
      sx={{ 
        pl: 5, 
        mb: 2,
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: 1.5,
        pr: 1
      }}
    >
      {options.map((option) => (
        <AntButton
          key={option}
          onClick={() => onSelect(option)}
          block
          style={{
            borderRadius: '24px',
            border: '1px solid #dcdce0',
            color: '#4f46e5',
            fontSize: '0.875rem',
            height: '42px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 12px',
            fontWeight: 500,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#4f46e5';
            e.currentTarget.style.backgroundColor = '#f8f8ff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#dcdce0';
            e.currentTarget.style.backgroundColor = 'white';
          }}
        >
          {option}
        </AntButton>
      ))}
    </Box>
  );
};

export default QuickReplies;
