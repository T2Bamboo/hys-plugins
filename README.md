# Hys Plugins

Kho plugin của 2noScript cho Hys Terminal. Xem [plugin.json](plugin.json) để biết phiên bản, loại và tệp đầu vào của từng gói.

| ID | Loại | Chức năng |
| --- | --- | --- |
| [hys-status](hys-status/) | `script` | Thêm lệnh `status.show` vào menu Extensions |
| [hys-midnight](hys-midnight/) | `theme` | Nền xám than và con trỏ vàng |

## Cài đặt

```sh
hys plugin list 2noScript/hys-plugins
hys plugin add 2noScript/hys-plugins --name hys-status
hys plugin add 2noScript/hys-plugins --name hys-midnight
hys theme use 2noScript/hys-plugins --name hys-midnight
```

Trong ứng dụng, mở **Extensions → Manage Plugins & Themes…**. Nhập `2noScript/hys-plugins` và ID gói, chọn **Preview** rồi **Install**. Chọn thêm **Use** cho theme.

## Cập nhật từng gói

```sh
hys plugin update 2noScript/hys-plugins --name hys-status
hys plugin remove 2noScript/hys-plugins --name hys-status
```

## Thêm plugin vào repo

1. Tạo thư mục có tên trùng `items[].id`, dùng chữ thường ASCII, số và dấu gạch ngang. Giữ ID ổn định khi thay tên hiển thị.
2. Với `script`, xuất `activate(hys)` trong `<id>/dist/index.cjs` và gộp thư viện vào tệp đó. Với `theme`, đặt màu trong `<id>/theme.json`.
3. Khai báo `id`, `name`, `description`, `kind`, `version` và `entry` trong `items` của [plugin.json](plugin.json). Đường dẫn tính từ gốc repo.
4. Tăng phiên bản gói khi thay đổi nội dung. Commit cả manifest và tệp đầu vào, sau đó thử `hys preview 2noScript/hys-plugins --name <id>` trên commit vừa đẩy.
