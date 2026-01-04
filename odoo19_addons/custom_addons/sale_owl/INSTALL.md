# Sale OWL Dashboard - 快速開始

## 🎯 模組簡介

這是一個 Odoo 19 教學模組，展示如何使用 **OWL 框架** 和 **Chart.js** 建立現代化的銷售儀表板。

## ✨ 主要特色

- ✅ 使用 Odoo 19 最新的 OWL 寫法
- ✅ 整合 Chart.js 4.4.0 圖表庫
- ✅ 展示多種圖表類型（柱狀圖、折線圖、圓餅圖）
- ✅ 響應式設計，支援各種螢幕尺寸
- ✅ 完整的中文註解和說明
- ✅ 適合初學者學習的程式碼結構

## 📦 安裝步驟

### 1. 複製模組

模組已經在 `custom_addons/sale_owl` 目錄中。

### 2. 重啟 Odoo

```bash
# 停止 Odoo 服務
# 重新啟動 Odoo，確保載入新模組
python odoo-bin -c odoo.conf
```

### 3. 更新應用程式列表

1. 登入 Odoo
2. 進入 **設定 > 一般設定**
3. 點擊 **啟用開發者模式**
4. 進入 **應用程式**
5. 點擊 **更新應用程式列表**

### 4. 安裝模組

1. 在應用程式列表中搜尋 "Sale OWL"
2. 找到 "Sale OWL Dashboard"
3. 點擊 **安裝**

## 🚀 使用方式

### 查看儀表板

安裝完成後：

1. 在主選單找到 **Sale OWL**
2. 點擊 **儀表板**
3. 即可看到銷售數據視覺化

### 功能說明

#### 統計卡片
- **總訂單數**：已確認和完成的訂單總數
- **總銷售金額**：所有銷售訂單的總金額
- **待確認報價單**：草稿狀態的報價單數量

#### 圖表功能
1. **最近銷售訂單**：顯示最近 10 筆訂單的金額
   - 可切換柱狀圖/折線圖
   - 點擊按鈕即可切換顯示方式

2. **訂單狀態分布**：圓餅圖顯示各狀態的訂單數量

3. **月度銷售趨勢**：折線圖顯示近 12 個月的銷售金額

#### 刷新數據
點擊右上角的 **刷新數據** 按鈕，即可更新所有統計數據和圖表。

## 📚 學習重點

### OWL 組件結構

```javascript
export class SaleOwlDashboard extends Component {
    setup() {
        // 1. 使用服務
        this.orm = useService("orm");
        
        // 2. 定義狀態
        this.state = useState({ ... });
        
        // 3. 生命週期 Hook
        onWillStart(async () => { ... });
        onMounted(() => { ... });
    }
}
```

### 後端數據方法

```python
@api.model
def get_sales_data(self):
    """提供前端使用的數據"""
    orders = self.env['sale.order'].search([...])
    return { 'labels': [...], 'datasets': [...] }
```

### 前後端通信

```javascript
const data = await this.orm.call(
    "sale.owl.dashboard",  // 模型
    "get_sales_data",       // 方法
    []                      // 參數
);
```

## 🎓 教學價值

這個模組展示了：

1. **OWL 框架基礎**
   - Component 定義
   - Hooks 使用（useState, onWillStart, onMounted）
   - QWeb 模板語法

2. **前後端整合**
   - ORM 服務的使用
   - 異步數據載入
   - 狀態管理

3. **第三方庫整合**
   - Chart.js 的載入和使用
   - 多種圖表類型
   - 響應式圖表

4. **現代 UI 設計**
   - Bootstrap 5 卡片佈局
   - 響應式設計
   - 圖標和顏色使用

## 🔧 自訂擴展建議

### 新增過濾器

在前端添加日期範圍選擇：

```javascript
<field name="date_from" widget="date"/>
<field name="date_to" widget="date"/>
```

### 新增圖表

在 `initializeCharts()` 中添加：

```javascript
async initNewChart() {
    const data = await this.orm.call(...);
    new Chart(ctx, { ... });
}
```

### 修改數據來源

在 Python 模型中添加新方法：

```python
@api.model
def get_custom_data(self):
    # 自訂數據邏輯
    return { ... }
```

## 📁 檔案結構

```
sale_owl/
├── models/sale_owl_dashboard.py     # 後端邏輯
├── static/src/components/
│   ├── sale_owl_dashboard.js        # OWL 組件
│   └── sale_owl_dashboard.xml       # QWeb 模板
├── views/
│   ├── sale_owl_views.xml           # 視圖定義
│   └── sale_owl_menus.xml           # 選單定義
└── security/ir.model.access.csv     # 權限
```

## ⚙️ 技術細節

- **Odoo 版本**：19.0
- **OWL 版本**：Odoo 19 內建
- **Chart.js 版本**：4.4.0
- **前端框架**：OWL (類似 Vue/React)
- **UI 框架**：Bootstrap 5

## 🐛 疑難排解

### 問題：圖表不顯示

**解決方案**：
1. 檢查瀏覽器控制台是否有錯誤
2. 確認 Chart.js 已正確載入
3. 檢查是否有銷售訂單數據

### 問題：沒有數據

**解決方案**：
1. 建立一些銷售訂單
2. 確認訂單狀態為 "sale" 或 "done"
3. 點擊刷新數據按鈕

### 問題：模組無法安裝

**解決方案**：
1. 確認依賴模組已安裝（sale_management）
2. 檢查 Odoo 日誌錯誤訊息
3. 確認檔案權限正確

## 📞 需要幫助？

- 查看詳細的 `README.md`
- 檢查程式碼中的註解
- 參考 Odoo 官方文檔

## 🎉 開始探索

現在你已經準備好開始學習 Odoo 19 的 OWL 框架了！

打開儀表板，查看程式碼，開始你的 Odoo 開發之旅！

