# QStack

Dự án QStack được xây dựng bằng **UmiJS Max** (`@umijs/max`). Dưới đây là hướng dẫn chi tiết để cài đặt và chạy dự án trên môi trường local.

## Yêu cầu môi trường

- **Node.js**: Phiên bản 18.x trở lên (khuyến nghị).
- **Trình quản lý gói**: Dự án này sử dụng `pnpm`. Hãy chắc chắn rằng bạn đã cài đặt `pnpm` (nếu chưa, bạn có thể cài đặt bằng lệnh `npm install -g pnpm`).

## Hướng dẫn cài đặt

1. **Clone dự án về máy** :

   ```bash
   git clone https://github.com/nguyenhung253/QStack.git
   cd QStack
   ```

2. **Cài đặt các thư viện (dependencies)**:

   Tại thư mục gốc của dự án, chạy lệnh sau:

   ```bash
   pnpm install
   ```

3. **Cấu hình biến môi trường**:

   Tạo file `.env` từ file `.env.example` bằng lệnh:

   ```bash
   cp .env.example .env
   ```

   _(Lưu ý cập nhật lại các giá trị cấu hình bên trong file `.env` nếu cần thiết đối với môi trường máy của bạn)_.

## Chạy dự án (Development)

Để khởi động server ở chế độ phát triển (development), bạn chạy lệnh sau:

```bash
pnpm run dev
# hoặc
npm run dev
```

Sau khi server khởi động thành công, trình duyệt sẽ tự động mở hoặc bạn có thể truy cập dự án qua địa chỉ: [http://localhost:8000](http://localhost:8000).

## Build dự án (Production)

Để build ứng dụng chuẩn bị cho việc deploy lên môi trường production:

```bash
pnpm run build
# hoặc
npm run build
```

Quá trình build sẽ tạo ra thư mục `dist` chứa các file tĩnh (HTML, CSS, JS) đã được tối ưu hoá.

## Các lệnh (Scripts) khác

- `pnpm run format`: Format lại code cho chuẩn bằng Prettier.
- `pnpm run setup`: Sinh ra các file type và cấu hình tạm của umi vào thư mục `.umi` (Thường được tự động chạy sau khi `install`).
"# TRANG"  
