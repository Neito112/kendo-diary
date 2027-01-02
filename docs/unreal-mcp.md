# Unreal MCP plugin

- Plugin: IvanMurzak/Unreal-MCP v0.42.0, Apache-2.0, UE 5.5-5.9.
- Cài: tải `unreal-mcp-plugin-source-0.42.0.zip` từ GitHub Releases của IvanMurzak/Unreal-MCP, giải nén vào `Plugins/` (ra `Plugins/UnrealMCP/`), plugin đã bật trong `KendoDiary.uproject`. Thư mục Plugins bị .gitignore chặn nên không đẩy lên kho.
- Bridge `unreal-mcp-bridge` do plugin tự khởi động cạnh editor, cần Unreal Engine 5.9 cài trên máy mới nối MCP được.
- Kiểm 2/1/2027: home/hexa chưa thấy Unreal Engine cài (registry Epic trống, không .uproject trên máy), bridge linux chạy `--help` in Usage đúng.
