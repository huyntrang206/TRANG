import {
  AppstoreOutlined,
  InfoCircleOutlined,
  LoginOutlined,
} from '@ant-design/icons';
import { Badge, Button, Input, Space } from 'antd';

// 全局初始化数据配置
export async function getInitialState(): Promise<{ name: string }> {
  return { name: '@umijs/max' };
}

export const layout = () => {
  return {
    logo: 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg',
    title: 'QStack',
    layout: 'top',
    contentWidth: 'Fixed',
    fixedHeader: true,
    navTheme: 'light',
    colorPrimary: '#5488c7', // Viblo style blue
    token: {
      header: {
        heightLayoutHeader: 64, // Tăng height navbar
      },
      bgLayout: '#ffffff', // Background trang màu trắng
      pageContainer: {
        colorBgPageContainer: '#ffffff',
      },
    },
    menu: {
      locale: false,
    },
    rightContentRender: () => (
      <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
        <Input.Search
          placeholder="Tìm kiếm trên QStack..."
          style={{ width: 360, marginRight: 24 }}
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
              style={{ width: 20, height: 15 }}
            />
            <span style={{ fontWeight: 600, color: '#666', fontSize: 13 }}>
              VI
            </span>
          </Space>
          <Badge count="new" size="small" offset={[-5, 5]} color="#f5222d">
            <Button
              type="text"
              icon={
                <AppstoreOutlined style={{ fontSize: 18, color: '#888' }} />
              }
            />
          </Badge>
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
  };
};
