# Hys Midnight

Theme tối cho [Hys](https://github.com/T2Bamboo/hys) với nền xám than, chữ sáng và con trỏ vàng.

## Cài đặt và áp dụng

```sh
hys plugin add T2Bamboo/hys-plugins --name hys-midnight
hys theme use T2Bamboo/hys-plugins --name hys-midnight
```

Bạn cũng có thể vào **Extensions → Manage Plugins & Themes…**, nhập repo `T2Bamboo/hys-plugins` và ID `hys-midnight`, chọn **Preview**, **Install** rồi **Use**.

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
hys plugin update T2Bamboo/hys-plugins --name hys-midnight
hys theme use default
hys plugin remove T2Bamboo/hys-plugins --name hys-midnight
```
