# Odoo x AI 客製化：為企業量身打造的 ERP 引擎

<p align="center">
  <strong>企業成長的數位心臟，重塑企業經營韌性的系統開發實務</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Odoo-19.0-875A7B?style=for-the-badge&logo=odoo&logoColor=white" alt="Odoo 19"/>
  <img src="https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python"/>
  <img src="https://img.shields.io/badge/PostgreSQL-12+-336791?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL"/>
  <img src="https://img.shields.io/badge/License-LGPL--3-blue?style=for-the-badge" alt="License"/>
</p>

---

## 📖 關於本書

本書是一本專注於 **Odoo 19 核心開發**的實戰指南，結合 **AI 輔助開發**（Cursor、Claude）的現代開發流程，帶領讀者從零開始打造完整的企業級應用系統。

### ✨ 本書特色

- 🎯 **完整實戰專案**：以房地產管理系統（Real Estate）貫穿全書，從基礎到進階完整實作
- 🤖 **AI 輔助開發**：整合 Cursor IDE 與 AI 工具，提升開發效率
- 📚 **版本對照**：提供 Odoo 19 與舊版本的差異對照，方便升級遷移
- ☁️ **雲端部署**：涵蓋 GCP 雲端部署與自動化流程

### 👥 作者

- **蘇勃任（蘇sir）**
- **吳彥寬（丫寬）**

---

## 📁 專案結構

```
Odoo-Book-Release-Notes/
├── odoo19_addons/
│   ├── book_addons/          # 書籍章節範例程式碼
│   │   ├── 3.1/              # 第 3.1 節
│   │   ├── 3.2/              # 第 3.2 節
│   │   ├── ...
│   │   └── 3.16/             # 第 3.16 節
│   └── custom_addons/        # 完整模組範例
│       ├── estate/           # 房地產核心模組
│       ├── estate_account/   # 房地產會計整合
│       ├── sale_owl/         # OWL 儀表板範例
│       └── ...
├── ODOO19版本更新清單.md      # Odoo 19 版本差異對照
├── CLAUDE.md                  # AI 開發輔助說明
└── README.md
```

---

## 🏠 房地產管理系統（Real Estate）

本書以房地產管理系統作為主要實戰專案，涵蓋以下功能模組：

### 核心模型

| 模型 | 說明 |
|------|------|
| `estate.property` | 房地產物業（含狀態機：新建 → 已收到報價 → 已接受報價 → 已售出/已取消）|
| `estate.property.type` | 物業類型分類 |
| `estate.property.tag` | 物業標籤（多對多關聯）|
| `estate.property.offer` | 報價管理（含有效期計算）|

### 主要功能

- ✅ 物業 CRUD 管理
- ✅ 報價系統（含驗證：新報價需高於現有報價）
- ✅ 自動計算（最佳報價、總面積）
- ✅ 狀態流程控制
- ✅ PDF 報表輸出
- ✅ 權限管理（Agent / Manager）
- ✅ 會計整合（自動產生發票）

---

## 🆕 Odoo 19 新特性

本專案展示 Odoo 19 的最新開發特性：

### 新的約束語法

```python
# Odoo 19 新語法
_unique_name = models.Constraint(
    'UNIQUE(name)',
    'A property tag name must be unique.',
)

# 取代舊版的 _sql_constraints
```

### 簡化的視圖條件

```xml
<!-- Odoo 19 新語法 -->
<field name="garden_area" invisible="not garden"/>
<field name="offer_ids" readonly="state in ['sold', 'cancelled']"/>

<!-- 取代舊版的 attrs="{}" 語法 -->
```

### Command API

```python
from odoo.fields import Command

invoice_line_ids = [
    Command.create({'name': 'Commission', 'price_unit': 100.0}),
]
```

> 📄 完整差異請參考 [ODOO19版本更新清單.md](./ODOO19版本更新清單.md)

---

## 📚 章節對照

| 章節 | 主題 | 資料夾 |
|------|------|--------|
| 3.1 | 模組結構初始化 | `book_addons/3.1/` |
| 3.2 | Manifest 檔案 | `book_addons/3.2/` |
| 3.3 | 模型與欄位定義 | `book_addons/3.3/` |
| 3.4 | 安全性設定 | `book_addons/3.4/` |
| 3.5 | 基本視圖（Form/List）| `book_addons/3.5/` |
| 3.6 | 搜尋視圖與篩選器 | `book_addons/3.6/` |
| 3.7 | 關聯欄位（Many2one/One2many/Many2many）| `book_addons/3.7/` |
| 3.8 | 計算欄位與 Onchange | `book_addons/3.8/` |
| 3.9 | 動作與按鈕 | `book_addons/3.9/` |
| 3.10 | 約束條件（SQL/Python）| `book_addons/3.10/` |
| 3.11 | 視圖進階（Kanban/Calendar）| `book_addons/3.11/` |
| 3.12 | 模型繼承 | `book_addons/3.12/` |
| 3.13 | 跨模組整合 | `book_addons/3.13/` |
| 3.14 | 進階視圖設定 | `book_addons/3.14/` |
| 3.15 | QWeb 報表 | `book_addons/3.15/` |
| 3.16 | 權限與群組 | `book_addons/3.16/` |

---

## 🚀 快速開始

### 環境需求

- Python 3.10+
- PostgreSQL 12+
- Odoo 19

### 安裝步驟

1. **複製專案**
   ```bash
   git clone https://github.com/your-repo/Odoo-Book-Release-Notes.git
   ```

2. **設定 addons 路徑**

   在 `odoo.conf` 中加入：
   ```ini
   addons_path = /path/to/Odoo-Book-Release-Notes/odoo19_addons/custom_addons
   ```

3. **啟動 Odoo**
   ```bash
   python odoo-bin -c odoo.conf
   ```

4. **安裝模組**
   - 進入 Odoo 後台
   - 啟用開發者模式
   - 更新應用程式列表
   - 搜尋並安裝「Real Estate」模組

---

## 🤖 AI 輔助開發

本專案支援 AI 輔助開發，提供 `CLAUDE.md` 檔案讓 AI 工具（如 Claude Code、Cursor）快速理解專案架構。

### 推薦工具

- **Cursor IDE**：內建 AI 程式碼補全
- **Claude Code**：智慧程式碼生成與重構
- **GitHub Copilot**：程式碼建議

---

## 📋 相關資源

- [Odoo 19 官方文件](https://www.odoo.com/documentation/19.0/)
- [Odoo OWL 框架](https://github.com/odoo/owl)
- [Odoo 開發者社群](https://www.odoo.com/forum/help-1)

---

## 📄 授權

本專案程式碼採用 **LGPL-3** 授權。

書籍內容版權所有 © 2025 蘇勃任、吳彥寬

---

## 🙏 致謝

感謝所有對本書提供建議與回饋的讀者，以及 Odoo 官方與社群的支持。

---

<p align="center">
  <strong>如果這個專案對您有幫助，請給我們一個 ⭐ Star！</strong>
</p>
