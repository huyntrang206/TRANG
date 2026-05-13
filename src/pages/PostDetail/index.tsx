import {
  BookOutlined,
  CaretDownOutlined,
  CaretUpOutlined,
  EyeOutlined,
  FacebookFilled,
  FontSizeOutlined,
  MessageOutlined,
  TwitterSquareFilled,
} from '@ant-design/icons';
import { useParams } from '@umijs/max';
import {
  Anchor,
  Avatar,
  Button,
  Col,
  Divider,
  Row,
  Space,
  Typography,
} from 'antd';
import React from 'react';
import styles from './index.less';

const { Title, Text, Paragraph } = Typography;

const PostDetail: React.FC = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { id } = useParams();

  return (
    <div className={styles.container}>
      <Row gutter={[32, 0]}>
        {/* Left Column: Floating Action Bar */}
        <Col xs={0} md={2} className={styles.leftCol}>
          <div className={styles.floatingBar}>
            <Avatar
              size={48}
              src="https://i.pravatar.cc/150?u=hoang"
              style={{ marginBottom: 16 }}
            />

            <div className={styles.actionItem}>
              <CaretUpOutlined className={styles.iconBtn} />
              <div className={styles.voteCount}>0</div>
              <CaretDownOutlined className={styles.iconBtn} />
            </div>

            <div className={styles.actionItem}>
              <div className={styles.iconCircle}>
                <BookOutlined />
              </div>
            </div>

            <div className={styles.actionItem}>
              <div className={styles.iconCircle}>
                <FontSizeOutlined />
              </div>
            </div>

            <div className={styles.actionItem}>
              <div className={styles.iconCircle}>
                <FacebookFilled style={{ color: '#1877f2' }} />
              </div>
            </div>

            <div className={styles.actionItem}>
              <div className={styles.iconCircle}>
                <TwitterSquareFilled style={{ color: '#1da1f2' }} />
              </div>
            </div>

            <div className={styles.actionItem}>
              <div className={styles.iconCircle}>
                <div className={styles.moreDots}>•••</div>
              </div>
            </div>
          </div>
        </Col>

        {/* Center Column: Main Content */}
        <Col xs={24} md={16} className={styles.centerCol}>
          <div className={styles.postHeader}>
            <Row align="middle" justify="space-between">
              <Col>
                <Space align="center" size="middle">
                  <Avatar size={48} src="https://i.pravatar.cc/150?u=hoang" />
                  <div>
                    <Space align="baseline">
                      <Text strong className={styles.authorName}>
                        Nguyễn Huy Hoàng
                      </Text>
                      <Text type="secondary" className={styles.authorHandle}>
                        @hhoang
                      </Text>
                      <Button size="small" className={styles.followBtn}>
                        Theo dõi
                      </Button>
                    </Space>
                    <div className={styles.authorStats}>
                      <Space size="middle">
                        <span>
                          <span className={styles.star}>★</span> 6.5K
                        </span>
                        <span>
                          <span className={styles.followers}>👥</span> 92
                        </span>
                        <span>
                          <span className={styles.posts}>✏️</span> 454
                        </span>
                      </Space>
                    </div>
                  </div>
                </Space>
              </Col>
              <Col style={{ textAlign: 'right' }}>
                <Text type="secondary" className={styles.publishMeta}>
                  Đã đăng vào khoảng 6 giờ trước - 9 phút đọc
                </Text>
                <div className={styles.postStats}>
                  <Space size="large">
                    <span>
                      <EyeOutlined /> 23
                    </span>
                    <span>
                      <MessageOutlined /> 1
                    </span>
                    <span>
                      <BookOutlined /> 1
                    </span>
                  </Space>
                </div>
              </Col>
            </Row>
          </div>

          <Title level={1} className={styles.postTitle}>
            Ám ảnh &quot;502 Bad Gateway&quot;: Giải phẫu PHP-FPM và nghệ thuật
            tối ưu Server chịu tải cao
          </Title>

          <div className={styles.postContent}>
            <Paragraph>Chào anh em cộng đồng QStack!</Paragraph>
            <Paragraph>
              Khi mới học code Laravel, chúng ta thường gõ{' '}
              <Text code>php artisan serve</Text>, thấy web chạy ầm ầm và tự
              nhủ: &quot;Dễ ợt!&quot;.
            </Paragraph>
            <Paragraph>
              Nhưng khi đưa ứng dụng lên Production (chạy thực tế), bạn không
              thể dùng lệnh đó mãi được. Đó là lúc chúng ta làm quen với mô hình
              Nginx đứng trước và PHP-FPM đứng sau xử lý code. Mọi thứ tưởng
              chừng êm đềm cho đến một ngày đẹp trời, app của bạn có chương
              trình Sale, traffic tăng vọt và đùng... &quot;502 Bad
              Gateway&quot; hiện ra trắng xóa màn hình. Bạn toát mồ hôi hột
              restart lại service, nó sống lại được vài phút rồi lại chết tiếp.
            </Paragraph>
            <Title level={2} id="section-1">
              1. Cỗ máy thời gian: Tại sao chúng ta cần PHP-FPM?
            </Title>
            <Paragraph>
              Để hiểu tận gốc rễ, hãy lùi lại một chút về thời kỳ đồ đá của Web.
              Ngày xưa, khi Web chủ yếu là các trang HTML tĩnh, Web Server (như
              Apache) chỉ việc đọc file và trả về cho Client.
            </Paragraph>
            <Paragraph>
              Khi PHP ra đời để tạo web động, Apache cần một cách để giao tiếp
              với script PHP. Ban đầu người ta dùng CGI (Common Gateway
              Interface). Cách hoạt động của CGI cực kỳ &quot;cục súc&quot;: Với
              mỗi request tới, nó tạo ra một process mới hoàn toàn, load cấu
              hình PHP, chạy script, trả kết quả rồi hủy process đó đi.
            </Paragraph>

            <Title level={2} id="section-2">
              2. Mô hình Nginx và PHP-FPM: Lễ tân và Nhà bếp
            </Title>
            <Paragraph>
              Hãy tưởng tượng Server của bạn như một nhà hàng:
            </Paragraph>
            <ul>
              <li>
                <strong>Nginx</strong> là anh chàng Lễ tân kiêm chạy bàn. Rất
                nhanh nhẹn, có thể nhận hàng ngàn order cùng lúc, phục vụ luôn
                các món nước giải khát đóng chai (Static files như ảnh, css,
                js).
              </li>
              <li>
                <strong>PHP-FPM</strong> là khu vực Nhà bếp. Đây là nơi chế biến
                các món ăn phức tạp (thực thi code PHP, query database).
              </li>
            </ul>

            <Title level={2} id="section-3">
              3. Nghệ thuật config PHP-FPM: Đừng để mặc định!
            </Title>
            <Paragraph>
              Vấn đề lớn nhất khiến server sập là do cấu hình mặc định của
              PHP-FPM thường được thiết lập rất an toàn và nhỏ gọn, không phù
              hợp cho môi trường Production thực tế.
            </Paragraph>

            <Title level={2} id="section-4">
              4. Tuyệt chiêu &quot;Xương máu&quot; bảo vệ Server
            </Title>
            <Paragraph>
              Sử dụng các công cụ cache như Redis hoặc Memcached để giảm tải cho
              DB. Giới hạn timeout chặt chẽ để process không bị treo vĩnh viễn.
            </Paragraph>

            <Title level={2} id="section-5">
              5. Lời kết
            </Title>
            <Paragraph>
              Tối ưu Server là một nghệ thuật và người quản trị hệ thống là một
              nghệ sĩ. Chúc các bạn may mắn trong đợt tải cao sắp tới!
            </Paragraph>
          </div>
        </Col>

        {/* Right Column: Table of Contents */}
        <Col xs={0} md={6} className={styles.rightCol}>
          <div className={styles.tocWrapper}>
            <Text type="secondary" className={styles.tocTitle}>
              MỤC LỤC
            </Text>
            <Divider className={styles.tocDivider} />
            <Anchor
              affix={false}
              items={[
                {
                  key: '1',
                  href: '#section-1',
                  title: '1. Cỗ máy thời gian: Tại sao chúng ta cần PHP-FPM?',
                },
                {
                  key: '2',
                  href: '#section-2',
                  title: '2. Mô hình Nginx và PHP-FPM: Lễ tân và Nhà bếp',
                },
                {
                  key: '3',
                  href: '#section-3',
                  title: '3. Nghệ thuật config PHP-FPM: Đừng để mặc định!',
                },
                {
                  key: '4',
                  href: '#section-4',
                  title: '4. Tuyệt chiêu "Xương máu" bảo vệ Server',
                },
                { key: '5', href: '#section-5', title: '5. Lời kết' },
              ]}
            />
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default PostDetail;
