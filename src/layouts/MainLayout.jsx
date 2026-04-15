import React from 'react';
import { Outlet } from 'react-router-dom';
import { Layout, Menu } from 'antd';
import { Box, AppBar, Toolbar, Typography, Container } from '@mui/material';
import { HomeIcon, ChatIcon, SettingsIcon } from '../assets/icons';

const { Content, Sider } = Layout;

const MainLayout = () => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* MUI AppBar for the Header */}


      <Layout style={{ marginTop: '64px' }}>
        {/* Ant Design Sider for Navigation */}
        <Sider width={200} theme="light">
          <Menu
            mode="inline"
            defaultSelectedKeys={['1']}
            style={{ height: '100%' }}
            items={[
              // { key: '1', icon: <HomeIcon size={18} />, label: 'Home' },         
            ]}
          />
        </Sider>

        <Layout style={{ padding: '24px' }}>
          <Content>
            <Box component="main">
              <Container maxWidth="lg">
                <Outlet />
              </Container>
            </Box>
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
