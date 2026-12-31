# Hys Midnight

Theme tối cho [Hys](https://github.com/2noScript/hys) với nền xám than, chữ sáng và con trỏ vàng.

## Cài đặt và áp dụng

```sh
hys plugin add 2noScript/hys-plugins --name hys-midnight
hys theme use 2noScript/hys-plugins --name hys-midnight
```

Bạn cũng có thể vào **Extensions → Manage Plugins & Themes…**, nhập repo `2noScript/hys-plugins` và ID `hys-midnight`, chọn **Preview**, **Install** rồi **Use**.

## Tùy chỉnh

[Manifest](../plugin.json) khai báo `kind: theme` và trỏ đến [theme.json](theme.json). Hys tự điền các màu ANSI còn thiếu từ bảng màu mặc định. Thiết lập màu trong `settings` và profile của người dùng được ưu tiên.

| Thành phần | Mã màu |
| --- | --- |
| Nền | `#252525` |
| Chữ | `#c7c7c7` |
| Con trỏ | `#fad000` |
| Vùng chọn | `#45455e` |
| Đường viền | `#383838` |

## Cập nhật hoặc gỡ

```sh
hys plugin update 2noScript/hys-plugins --name hys-midnight
hys theme use default
hys plugin remove 2noScript/hys-plugins --name hys-midnight
```
