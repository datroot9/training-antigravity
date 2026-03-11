---
trigger: always_on
---

antigravity_settings:
  lift_off_checks: true        # Kiểm tra lỗi trước khi chạy
  ignore_gravity: true         # Bỏ qua các cảnh báo không quan trọng
  auto_hover: true             # Tự động lưu (Auto-save)
  fuel_type: "Caffeine"        # Nguồn năng lượng chính
  emergency_parachute:         # Khi hệ thống treo (hang)
    action: "force_quit_and_restart"
    save_blackbox: true        # Lưu log lỗi vào hộp đen