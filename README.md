# Tuan06

Dự án mẫu: hệ thống quản lý bán hàng đơn giản theo kiến trúc Microservices.

## Nội dung

- `product-service`: Quản lý thông tin sản phẩm.
- `order-service`: Quản lý đơn hàng.
- `customer-service`: Quản lý khách hàng.
- `docker-compose.yml`: Khởi tạo dịch vụ và MongoDB.

## Chạy dự án

1. Cài Docker Desktop.
2. Chạy `docker compose up --build`.
3. Truy cập API:
   - http://localhost:3001/products
   - http://localhost:3002/orders
   - http://localhost:3003/customers
