import React from 'react';
import { Box, Typography, List, ListItemButton, Divider } from '@mui/material';
import { ChevronRight } from 'lucide-react';

const CategoryList = ({ categories, onSelect }) => {
  return (
    <Box 
      sx={{ 
        pl: 5, 
        mb: 2, 
        overflow: 'hidden',
      }}
    >
      <Box 
        sx={{ 
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 3,
          overflow: 'hidden'
        }}
      >
        <List disablePadding>
          {categories.map((category, index) => (
            <React.Fragment key={category}>
              <ListItemButton
                onClick={() => onSelect(category)}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  px: 2,
                  py: 1.5,
                  '&:hover': {
                    bgcolor: 'action.hover',
                  },
                }}
              >
                <Typography variant="body2" sx={{ color: 'text.primary' }}>
                  {category}
                </Typography>
                <ChevronRight size={16} style={{ opacity: 0.5 }} />
              </ListItemButton>
              {index < categories.length - 1 && <Divider />}
            </React.Fragment>
          ))}
        </List>
      </Box>
    </Box>
  );
};

export default CategoryList;
