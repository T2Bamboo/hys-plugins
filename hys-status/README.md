# Hys Status

Plugin mẫu cho [Hys](https://github.com/T2Bamboo/hys). Chọn **Extensions → status.show** để hiện thông báo “Plugin đang hoạt động”.

## Cài đặt

```sh
hys plugin add T2Bamboo/hys-plugins --name hys-status
hys plugin list
```

Bạn cũng có thể vào **Extensions → Manage Plugins & Themes…**, nhập repo `T2Bamboo/hys-plugins` và ID `hys-status`, chọn **Preview** rồi **Install**.

## Gán phím tắt

Mở tệp do `hys config path` trả về và thêm `status.show` vào mục `keymaps`. Ví dụ trên macOS

```json
{
  "keymaps": {
    "status.show": "command+shift+i"
  }
}
```

## Phát triển

[Manifest](../plugin.json) khai báo `"kind": "script"`, API v1 và điểm vào [dist/index.cjs](dist/index.cjs). Hys gọi `activate(hys)` khi nạp plugin. Hàm này đăng ký lệnh rồi trả về hàm hủy để Hys gọi khi tắt hoặc nạp lại.

```sh
hys plugin update T2Bamboo/hys-plugins --name hys-status
hys plugin disable T2Bamboo/hys-plugins --name hys-status
hys plugin enable T2Bamboo/hys-plugins --name hys-status
hys plugin remove T2Bamboo/hys-plugins --name hys-status
```
