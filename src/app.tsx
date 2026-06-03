import {
  AppstoreOutlined,
  BellOutlined,
  InfoCircleOutlined,
  LoginOutlined,
} from '@ant-design/icons';
import { history } from '@umijs/max';
import { Badge, Button, Dropdown, Input, Space } from 'antd';
import React from 'react';

export async function getInitialState(): Promise<{ name: string }> {
  return { name: '@umijs/max' };
}

export const layout = () => {
  const notificationItems = [
    {
      key: '1',
      label: (
        <div style={{ padding: 10 }}>
          <div style={{ fontWeight: 600, marginBlockEnd: 6 }}>3 thông báo mới</div>
          <div style={{ color: '#595959', fontSize: 13 }}>
            Xem nhanh trạng thái bài viết và bình luận.
          </div>
        </div>
      ),
    },
    {
      key: '2',
      label: 'Bài viết mới đã được duyệt',
    },
    {
      key: '3',
      label: 'Có 12 người theo dõi bạn',
    },
  ];

  const layoutConfig = {
    logo: 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg',
    title: 'QStack',
    layout: 'top',
    ['contentWidth']: 'Fluid',
    contentStyle: { padding: 0, margin: 0 },
    fixedHeader: true,
    navTheme: 'light',
    colorPrimary: '#5488c7',
    token: {
      header: {
        heightLayoutHeader: 64,
      },
      bgLayout: '#ffffff',
      pageContainer: {
        colorBgPageContainer: '#ffffff',
      },
    },
    menu: {
      locale: false,
    },
    menuItemRender: (menuItemProps: any, defaultDom: React.ReactNode) => {
      const currentPath = history.location.pathname;
      const isActive =
        currentPath === menuItemProps.path ||
        (menuItemProps.path === '/home' && currentPath === '/');

      return (
        <span
          onClick={() => {
            if (menuItemProps.path) {
              history.push(menuItemProps.path);
            }
          }}
          style={{
            fontWeight: isActive ? 600 : 400,
            color: isActive ? '#5488c7' : 'inherit',
            cursor: 'pointer',
          }}
        >
          {defaultDom}
        </span>
      );
    },
    rightContentRender: () => (
      <div style={{ display: 'flex', alignItems: 'center', blockSize: '100%' }}>
        <Input.Search
          placeholder="Tìm kiếm trên QStack..."
          style={{ inlineSize: 360, insetInlineEnd: 24 }}
          enterButton={true}
          size="large"
        />
        <Space size="middle" align="center">
          <Button
            type="text"
            icon={
              <InfoCircleOutlined style={{ fontSize: 16, color: '#888' }} />
            }
          />
          <Space size="small" style={{ cursor: 'pointer' }}>
            <img
              src="https://flagcdn.com/w20/vn.png"
              alt="VN"
              style={{ inlineSize: 20, blockSize: 15 }}
            />
            <span style={{ fontWeight: 600, color: '#666', fontSize: 13 }}>
              VI
            </span>
          </Space>
          <Dropdown menu={{ items: notificationItems }} trigger={['click']} placement="bottomRight">
            <Badge count={3} size="small" offset={[-5, 5]} color="#f5222d">
              <Button
                type="text"
                icon={<BellOutlined style={{ fontSize: 18, color: '#888' }} />}
              />
            </Badge>
          </Dropdown>
          <Button
            type="text"
            icon={<LoginOutlined />}
            style={{ color: '#5488c7', fontWeight: 500 }}
          >
            Đăng nhập/Đăng ký
          </Button>
        </Space>
      </div>
    ),
    childrenRender: (children: React.ReactNode) => {
      return (
        <>
          <div style={{ inlineSize: '100%', background: '#09081e' }}>
            <img
              src="/banner-mayfest.png"
              alt="Mayfest Banner"
              style={{ display: 'block', inlineSize: '100%', objectFit: 'cover' }}
            />
          </div>
          {children}
        </>
      );
    },
  };
  return layoutConfig;
};
