import {
  BookOutlined,
  CodeOutlined,
  CommentOutlined,
  FacebookOutlined,
  FileTextOutlined,
  GithubOutlined,
  GlobalOutlined,
  RedditOutlined,
  TeamOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import { Col, Row, Space, Typography } from 'antd';
import styles from './index.less';

const { Link } = Typography;

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <Row gutter={[48, 32]}>
          {/* Tài nguyên */}
          <Col xs={24} sm={12} md={6}>
            <div className={styles.footerSection}>
              <h3 className={styles.footerTitle}>TÀI NGUYÊN</h3>
              <ul className={styles.footerList}>
                <li>
                  <Link href="/posts" className={styles.footerLink}>
                    Bài viết
                  </Link>
                </li>
                <li>
                  <Link href="/questions" className={styles.footerLink}>
                    Câu hỏi
                  </Link>
                </li>
                <li>
                  <Link href="/videos" className={styles.footerLink}>
                    Videos
                  </Link>
                </li>
                <li>
                  <Link href="/discussions" className={styles.footerLink}>
                    Thảo luận
                  </Link>
                </li>
                <li>
                  <Link href="/community" className={styles.footerLink}>
                    Cộng cụ
                  </Link>
                </li>
                <li>
                  <Link href="/events" className={styles.footerLink}>
                    Trang thái hệ thống
                  </Link>
                </li>
              </ul>
            </div>
          </Col>

          {/* Cột 2 - Tài nguyên tiếp */}
          <Col xs={24} sm={12} md={6}>
            <div className={styles.footerSection}>
              <h3 className={styles.footerTitle} style={{ opacity: 0 }}>
                .
              </h3>
              <ul className={styles.footerList}>
                <li>
                  <Link href="/series" className={styles.footerLink}>
                    Tổ chức
                  </Link>
                </li>
                <li>
                  <Link href="/tags" className={styles.footerLink}>
                    Tags
                  </Link>
                </li>
                <li>
                  <Link href="/authors" className={styles.footerLink}>
                    Tác giả
                  </Link>
                </li>
                <li>
                  <Link href="/trending" className={styles.footerLink}>
                    Đề xuất hệ thống
                  </Link>
                </li>
                <li>
                  <Link href="/ml" className={styles.footerLink}>
                    Machine Learning
                  </Link>
                </li>
              </ul>
            </div>
          </Col>

          {/* Dịch vụ */}
          <Col xs={24} sm={12} md={6}>
            <div className={styles.footerSection}>
              <h3 className={styles.footerTitle}>DỊCH VỤ</h3>
              <ul className={styles.footerList}>
                <li>
                  <Link href="https://qstack.vn" className={styles.footerLink}>
                    <GlobalOutlined className={styles.footerIcon} /> QStack
                  </Link>
                </li>
                <li>
                  <Link href="/code" className={styles.footerLink}>
                    <CodeOutlined className={styles.footerIcon} /> QStack Code
                  </Link>
                </li>
                <li>
                  <Link href="/ctf" className={styles.footerLink}>
                    <TrophyOutlined className={styles.footerIcon} /> QStack CTF
                  </Link>
                </li>
                <li>
                  <Link href="/cv" className={styles.footerLink}>
                    <FileTextOutlined className={styles.footerIcon} /> QStack CV
                  </Link>
                </li>
                <li>
                  <Link href="/learning" className={styles.footerLink}>
                    <BookOutlined className={styles.footerIcon} /> QStack
                    Learning
                  </Link>
                </li>
                <li>
                  <Link href="/partner" className={styles.footerLink}>
                    <TeamOutlined className={styles.footerIcon} /> QStack
                    Partner
                  </Link>
                </li>
                <li>
                  <Link href="/battle" className={styles.footerLink}>
                    <TrophyOutlined className={styles.footerIcon} /> QStack
                    Battle
                  </Link>
                </li>
                <li>
                  <Link href="/interview" className={styles.footerLink}>
                    <CommentOutlined className={styles.footerIcon} /> QStack
                    Interview
                  </Link>
                </li>
              </ul>
            </div>
          </Col>

          {/* Ứng dụng di động */}
          <Col xs={24} sm={12} md={6}>
            <div className={styles.footerSection}>
              <h3 className={styles.footerTitle}>ỨNG DỤNG DI ĐỘNG</h3>
              <Space direction="vertical" size={12}>
                <a
                  href="https://play.google.com/store"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.appButton}
                >
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                    alt="Get it on Google Play"
                    className={styles.appBadge}
                  />
                </a>
                <a
                  href="https://apps.apple.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.appButton}
                >
                  <img
                    src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                    alt="Download on the App Store"
                    className={styles.appBadge}
                  />
                </a>
              </Space>

              <div className={styles.qrCode}>
                <img
                  src="/qr-code.png"
                  alt="QStack QR Code"
                  className={styles.qrImage}
                />
              </div>

              <div style={{ marginTop: 24 }}>
                <h4
                  className={styles.footerTitle}
                  style={{ fontSize: 13, marginBottom: 12 }}
                >
                  LIÊN KẾT
                </h4>
                <Space size={16}>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                  >
                    <FacebookOutlined style={{ fontSize: 20 }} />
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                  >
                    <GithubOutlined style={{ fontSize: 20 }} />
                  </a>
                  <a
                    href="https://reddit.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                  >
                    <RedditOutlined style={{ fontSize: 20 }} />
                  </a>
                  <a
                    href="https://discord.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                  >
                    <GlobalOutlined style={{ fontSize: 20 }} />
                  </a>
                </Space>
              </div>
            </div>
          </Col>
        </Row>

        {/* Bottom bar */}
        <div className={styles.footerBottom}>
          <div className={styles.copyright}>
            © 2026 <strong>QStack</strong>. All rights reserved.
          </div>
          <Space size={24} className={styles.footerLinks}>
            <Link href="/about" className={styles.bottomLink}>
              Về chúng tôi
            </Link>
            <Link href="/privacy" className={styles.bottomLink}>
              Phản hồi
            </Link>
            <Link href="/help" className={styles.bottomLink}>
              Giúp đỡ
            </Link>
            <Link href="/faq" className={styles.bottomLink}>
              FAQs
            </Link>
            <Link href="/rss" className={styles.bottomLink}>
              RSS
            </Link>
            <Link href="/terms" className={styles.bottomLink}>
              Điều khoản
            </Link>
            <a
              href="https://www.dmca.com/Protection/Status.aspx"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.dmcaBadge}
            >
              <img
                src="https://images.dmca.com/Badges/dmca_protected_sml_120m.png?ID=your-id"
                alt="DMCA.com Protection Status"
                style={{ height: 24 }}
              />
            </a>
          </Space>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
