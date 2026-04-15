import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Box, Paper, IconButton, Typography, Stack, Avatar, Menu, MenuItem, ListItemIcon, ListItemText } from '@mui/material';
import { ChatIcon } from '../../assets/icons';
import { MoreHorizontal, X, Waves, Trash2, ChevronDown } from 'lucide-react';
import ChatWelcome from './ChatWelcome';
import ChatMessage from './ChatMessage';
import QuickReplies from './QuickReplies';
import CategoryList from './CategoryList';
import ChatInput from './ChatInput';
import CherryBotImg from '../../assets/CherryBot.png';

const initialChatItems = [
  { id: 1, content: "Hi There,\nHow can I help you today?", isBot: true },
  {
    id: 2,
    type: "quickReplies",
    options: ["Special Offers", "Summer Outfits", "Buy a Giftcard", "New Collection"],
  },
];

const FloatingChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [phase, setPhase] = useState(1);
  const [items, setItems] = useState(initialChatItems);
  const [nextId, setNextId] = useState(10);
  const [anchorEl, setAnchorEl] = useState(null);
  const scrollRef = useRef(null);

  // SAP Queries for Phase 2
  const sapQueries = [
    "Show top 5 products by sales volume this quarter",
    "Approve purchase order #40001234",
    "How can I reset my SAP Fiori password?",
    "Take me to the sales dashboard",
    "Check inventory status for region North"
  ];
  const [queryIndex, setQueryIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (phase !== 2) return;

    let timeout;
    const currentQuery = sapQueries[queryIndex];

    if (isTyping) {
      if (currentText.length < currentQuery.length) {
        timeout = setTimeout(() => {
          setCurrentText(currentQuery.slice(0, currentText.length + 1));
        }, 50);
      } else {
        timeout = setTimeout(() => setIsTyping(false), 1000);
      }
    } else {
      if (currentText.length > 0) {
        timeout = setTimeout(() => {
          setCurrentText(currentText.slice(0, -1));
        }, 10);
      } else {
        setIsTyping(true);
        setQueryIndex((prev) => (prev + 1) % sapQueries.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [currentText, isTyping, queryIndex, phase]);

  // Drag and Drop state
  const [position, setPosition] = useState({ x: 24, y: 24 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragQuadrant, setDragQuadrant] = useState({ isTop: false, isLeft: false });
  const dragStart = useRef({ x: 0, y: 0, pos: { x: 24, y: 24 } });

  // FAB Size mapping
  const fabSize = isOpen ? 52 : 72;

  // Quadrant detection
  const isTopHalf = position.y > window.innerHeight / 2;
  const isLeftHalf = position.x > window.innerWidth / 2;

  useEffect(() => {
    if (!isOpen || phase !== 1) return;
    const timer = setTimeout(() => setPhase(2), 50000);
    return () => clearTimeout(timer);
  }, [isOpen, phase]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [items]);

  // Drag and Drop Logic
  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e) => {
      const deltaX = dragStart.current.x - e.clientX;
      const deltaY = dragStart.current.y - e.clientY;

      const newX = Math.max(0, Math.min(window.innerWidth - 80, dragStart.current.pos.x + deltaX));
      const newY = Math.max(0, Math.min(window.innerHeight - 80, dragStart.current.pos.y + deltaY));

      setPosition({ x: newX, y: newY });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const handleMouseDown = (e) => {
    if (e.button !== 0) return;

    // Check if clicked on interactive element
    const interactiveElement = e.target.closest('button, input, textarea, a, [role="menuitem"], .MuiMenu-root, .MuiInputBase-root, .MuiListItemButton-root');

    // If it's an interactive element but NOT our toggle button, ignore the drag
    if (interactiveElement && !interactiveElement.classList.contains('fab-toggle')) {
      return;
    }

    setIsDragging(true);
    // Freeze current quadrant during drag to prevent jumping
    setDragQuadrant({ isTop: isTopHalf, isLeft: isLeftHalf });

    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      pos: { ...position }
    };

    // Selectively preventDefault: don't block clicks from reaching children if move hasn't started
    // but prevent selection/other jitter.
    e.preventDefault();
  };

  const handleOpen = () => {
    if (isDragging) return;
    setIsOpen(true);
    setPhase(1);
    setItems(initialChatItems);
    setNextId(10);
  };

  const handleClose = () => {
    setIsOpen(false);
    setPhase(1);
  };

  const handleToggle = () => {
    const delta = Math.abs(position.x - dragStart.current.pos.x) + Math.abs(position.y - dragStart.current.pos.y);
    if (delta > 5) return;

    if (isOpen) handleClose();
    else handleOpen();
  };

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleClearChat = useCallback(() => {
    setItems(initialChatItems);
    setNextId(10);
    setPhase(2);
    handleMenuClose();
  }, []);

  const addItems = useCallback((...newItems) => {
    setItems((prev) => [
      ...prev,
      ...newItems.map((item, i) => ({ ...item, id: nextId + i })),
    ]);
    setNextId((prev) => prev + newItems.length);
  }, [nextId]);

  const goToPhase3 = useCallback(() => {
    setPhase(3);
  }, []);

  const handleQuickReply = useCallback((option) => {
    goToPhase3();
    setTimeout(() => {
      addItems(
        { content: option, isBot: false },
        { content: "Sure, What are you interested in?", isBot: true },
        {
          type: "categories",
          categories: ["Men's Fashion", "Women's Fashion", "Accessories", "Footwear"],
        }
      );
    }, 300);
  }, [addItems, goToPhase3]);

  const handleCategory = useCallback((category) => {
    addItems(
      { content: category, isBot: false },
      {
        content: `Great choice! Here are our top picks in ${category}. Would you like to see more?`,
        isBot: true,
      },
      {
        type: "quickReplies",
        options: ["Show More", "View Cart", "Back to Menu"],
      }
    );
  }, [addItems]);

  const handleSend = useCallback((message) => {
    if (phase !== 3) goToPhase3();
    setTimeout(() => {
      addItems(
        { content: message, isBot: false },
        {
          content: "Thanks for your message! Let me help you with that.",
          isBot: true,
        }
      );
    }, phase !== 3 ? 300 : 0);
  }, [addItems, phase, goToPhase3]);

  const getHeaderHeight = () => {
    if (phase === 1) return '100%';
    if (phase === 2) return 300;
    return 80;
  };

  // Dynamic Anchor Calculation
  const boxStyles = {
    position: 'fixed',
    zIndex: 1300,
    display: 'flex',
    flexDirection: isTopHalf ? 'column-reverse' : 'column',
    alignItems: isLeftHalf ? 'flex-start' : 'flex-end',
    gap: 2,
    userSelect: isDragging ? 'none' : 'auto',
    transition: isDragging ? 'none' : 'all 0.3s ease-out',
    // Switch between bottom/top and right/left anchors
    // During drag, use the frozen quadrant to avoid "jumps"
    bottom: (isDragging ? dragQuadrant.isTop : isTopHalf) ? 'auto' : position.y,
    top: (isDragging ? dragQuadrant.isTop : isTopHalf) ? (window.innerHeight - position.y - fabSize) : 'auto',
    right: (isDragging ? dragQuadrant.isLeft : isLeftHalf) ? 'auto' : position.x,
    left: (isDragging ? dragQuadrant.isLeft : isLeftHalf) ? (window.innerWidth - position.x - fabSize) : 'auto',
    '@keyframes redGlow': {
      '0%': { boxShadow: '0 24px 64px rgba(239, 68, 68, 0.15)' },
      '50%': { boxShadow: '0 24px 80px rgba(239, 68, 68, 0.4)' },
      '100%': { boxShadow: '0 24px 64px rgba(239, 68, 68, 0.15)' },
    }
  };

  return (
    <Box sx={boxStyles}>
      {/* Chat Window */}
      {isOpen && (
        <Paper
          elevation={0}
          onMouseDown={handleMouseDown}
          sx={{
            width: 'min(410px, 92vw)',
            height: 'min(610px, 85vh)',
            maxHeight: 'min(610px, 85vh)',
            borderRadius: 8,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            transition: isDragging ? 'none' : 'all 0.3s ease-out',
            animation: 'redGlow 3s ease-in-out infinite',
            boxShadow: '0 24px 64px rgba(0,0,0,0.2)',
            cursor: isDragging ? 'grabbing' : 'grab',
          }}
        >
          <Box
            sx={{
              position: 'relative',
              background: phase === 1
                ? 'radial-gradient(circle at center, #1e1b4b 0%, #0f172a 100%)'
                : 'radial-gradient(circle at center, #4d45b3ff 0%, #192646ff 100%)',
              display: 'flex',
              flexDirection: 'column',
              transition: isDragging ? 'none' : 'all 700ms ease-in-out',
              height: getHeaderHeight(),
              flexShrink: 0,
              overflow: 'hidden',
            }}
          >
            {/* Header Controls */}
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, p: 2.5, position: 'absolute', top: 0, right: 0, zIndex: 20 }}>
              <IconButton
                size="small"
                onClick={handleMenuClick}
                sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', color: 'white', '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.2)' } }}
              >
                <MoreHorizontal size={18} />
              </IconButton>

              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                disableScrollLock
                PaperProps={{
                  sx: {
                    mt: 1,
                    bgcolor: 'rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(20px)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                    borderRadius: '16px',
                    minWidth: 150,
                    border: '1px solid rgba(255,255,255,0.3)',
                    overflow: 'hidden',
                    '& .MuiList-root': { py: 0.5 }
                  }
                }}
              >
                <MenuItem onClick={handleClearChat} sx={{ color: '#ef4444' }}>
                  <ListItemIcon sx={{ color: 'inherit' }}>
                    <Trash2 size={16} />
                  </ListItemIcon>
                  <ListItemText primary="Clear Chat" />
                </MenuItem>
              </Menu>

              <IconButton
                size="small"
                onClick={handleClose}
                sx={{ bgcolor: 'rgba(255, 255, 255, 0.1)', color: 'white', '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.2)' } }}
              >
                <X size={18} />
              </IconButton>
            </Box>

            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
              <Box
                sx={{
                  height: phase === 1 ? '100%' : 300,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: phase === 3 ? 0 : 1,
                  visibility: phase === 3 ? 'hidden' : 'visible',
                  transition: 'all 700ms ease-in-out',
                  flexShrink: 0
                }}
              >
                {phase === 1 ? (
                  <ChatWelcome onLearnMore={() => setPhase(2)} />
                ) : (
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, px: 4, pt: 2 }}>
                    <Box sx={{ width: 70, height: 70, p: 1, borderRadius: '50%', bgcolor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2, boxShadow: '0 8px 16px rgba(0,0,0,0.1)' }}>
                      <Avatar src={CherryBotImg} sx={{ width: 64, height: 64, bgcolor: 'transparent' }} />
                    </Box>
                    <Typography variant="h5" sx={{ color: 'white', fontWeight: 800, mb: 0.5, letterSpacing: -0.5 }}>Cherry</Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)', textAlign: 'center', fontSize: '0.9rem' }}>You can ask me anything what you want</Typography>

                    {/* Request ID Display */}
                    <Box
                      sx={{
                        mt: 2,
                        minHeight: '44px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Typography
                        sx={{
                          color: '#facc15', // Vibrant yellow
                          fontWeight: 700,
                          fontSize: '1rem',
                          letterSpacing: '0.01em',
                          textAlign: 'center',
                          px: 2,
                          textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                          '&::after': {
                            content: '"|"',
                            animation: 'blink 1s step-end infinite',
                            ml: 0.5,
                            color: '#facc15'
                          },
                          '@keyframes blink': {
                            'from, to': { opacity: 1 },
                            '50%': { opacity: 0 }
                          }
                        }}
                      >
                        {currentText}
                      </Typography>
                    </Box>

                    <Box sx={{ height: 40 }} />
                  </Box>
                )}
              </Box>

              <Box sx={{
                position: 'absolute',
                bottom: 0,
                width: '100%',
                height: 80,
                display: 'flex',
                alignItems: 'center',
                px: 3,
                opacity: phase === 3 ? 1 : 0,
                visibility: phase === 3 ? 'visible' : 'hidden',
                transition: 'all 700ms ease-in-out',
                transform: `translateY(${phase === 3 ? '0' : '20px'})`
              }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 52, height: 52, borderRadius: '50%', bgcolor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Avatar src={CherryBotImg} sx={{ width: 48, height: 48, bgcolor: 'transparent' }} />
                  </Box>
                  <Box>
                    <Typography variant="subtitle1" sx={{ color: 'white', fontWeight: 700, lineHeight: 1.2 }}>Cherry</Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>Active Now</Typography>
                  </Box>
                </Stack>
              </Box>
            </Box>
          </Box>

          <Box
            sx={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              bgcolor: 'white',
              overflow: 'hidden',
              marginTop: phase >= 2 ? (phase === 2 ? '-34px' : '0px') : '0px',
              borderTopLeftRadius: phase >= 2 ? 32 : 0,
              borderTopRightRadius: phase >= 2 ? 32 : 0,
              transition: 'all 700ms ease-in-out',
              position: 'relative',
              zIndex: 5,
              visibility: phase >= 2 ? 'visible' : 'hidden',
              opacity: phase >= 2 ? 1 : 0,
            }}
          >
            <Typography variant="caption" sx={{ textAlign: 'center', mt: 3, mb: 1.5, color: '#9ca3af', fontWeight: 400, fontSize: '0.75rem' }}>
              Today, {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Typography>

            <Box ref={scrollRef} sx={{ flex: 1, overflowY: 'auto', px: 2.5, pb: 2, '&::-webkit-scrollbar': { width: '4px' }, '&::-webkit-scrollbar-thumb': { bgcolor: '#f3f4f6', borderRadius: '4px' } }}>
              <Stack spacing={1}>
                {items.map((item) => {
                  if (item.type === 'quickReplies') return <QuickReplies key={item.id} options={item.options} onSelect={handleQuickReply} />;
                  if (item.type === 'categories') return <CategoryList key={item.id} categories={item.categories} onSelect={handleCategory} />;
                  return <ChatMessage key={item.id} content={item.content} isBot={item.isBot} />;
                })}
              </Stack>
            </Box>
            <ChatInput onSend={handleSend} />
          </Box>
        </Paper>
      )}

      {/* Toggle Button (Chat Icon / Minimize Chevron) */}
      <IconButton
        className="fab-toggle"
        onMouseDown={handleMouseDown}
        onClick={handleToggle}
        sx={{
          width: fabSize,
          height: fabSize,
          background: 'linear-gradient(135deg, #4d45b3ff, #192646ff)',
          color: 'white',
          boxShadow: '0 8px 32px rgba(79, 70, 229, 0.4)',
          transition: 'all 0.2s',
          cursor: isDragging ? 'grabbing' : 'grab',
          '&:active': { cursor: 'grabbing' },
          '&:hover': { transform: 'scale(1.05)' },
        }}
      >
        {isOpen ? <ChevronDown size={32} className="fab-toggle" /> : <ChatIcon size={32} className="fab-toggle" />}
      </IconButton>
    </Box>
  );
};

export default FloatingChat;
