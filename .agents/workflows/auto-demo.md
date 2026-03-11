---
description: Một workflow tự động chạy 100% từ đầu tới cuối nhờ tính năng "turbo", không cần hỏi lại sự cho phép.
---

// turbo-all

Dưới đây là các bước hệ thống sẽ tự động thực thi khi bạn chạy workflow này:

1. **Hiển thị thông điệp khởi động**
```pwsh
Write-Host "🚀 Đang khởi động Auto-Workflow bằng 1 lệnh duy nhất..." -ForegroundColor Cyan
```

2. **Tạo ra một file nhanh để chứng minh**
```pwsh
New-Item -ItemType File -Force -Path ".\turbo_demo.txt" -Value "Phép màu Antigravity: Workflow này được chạy tự động 100% từ A-Z mà không bị ngắt quãng!"
```

3. **In nội dung file ra Terminal để kiểm chứng**
```pwsh
Get-Content ".\turbo_demo.txt"
```
