# Sale OWL Dashboard - Odoo 19 教學模組

這是一個專為教學設計的 Odoo 19 模組，展示如何使用 OWL (Odoo Web Library) 框架和 Chart.js 建立互動式銷售儀表板。

## 📚 學習目標

本模組幫助你學習：

1. **Odoo 19 OWL 框架基礎**
   - Component 組件的建立和使用
   - OWL Hooks（useState, onWillStart, onMounted）
   - QWeb 模板語法

2. **前後端整合**
   - 使用 ORM 服務與 Python 模型通信
   - RPC 調用後端方法
   - 數據的異步載入和處理

3. **第三方庫整合**
   - 在 Odoo 中載入 Chart.js
   - 建立多種圖表類型（柱狀圖、折線圖、圓餅圖）
   - 響應式圖表設計

4. **現代 UI 設計**
   - Bootstrap 5 樣式應用
   - 卡片式佈局
   - 響應式設計

## 🎯 功能特色

- **統計卡片**：顯示總訂單數、總銷售金額、待確認報價單
- **銷售訂單圖表**：展示最近 10 筆訂單的金額，支援柱狀圖和折線圖切換
- **訂單狀態分布**：使用圓餅圖顯示不同狀態的訂單分布
- **月度銷售趨勢**：折線圖展示近 12 個月的銷售趨勢
- **即時數據刷新**：點擊按鈕即可刷新所有數據和圖表

## 📋 依賴模組

- `base`
- `web`
- `sale_management`

## 🚀 安裝步驟

1. 將 `sale_owl` 資料夾複製到 Odoo 的 `addons` 目錄
2. 更新應用程式列表
3. 在應用程式中搜尋 "Sale OWL Dashboard"
4. 點擊安裝

## 📖 使用方式

安裝後，在主選單會出現 "Sale OWL" 選項：

1. 點擊 **Sale OWL > 儀表板** 查看銷售數據視覺化
2. 點擊 **刷新數據** 按鈕更新圖表
3. 點擊圖表類型按鈕（柱狀圖/折線圖）切換顯示方式

## 🏗️ 模組結構

```
sale_owl/
├── __init__.py
├── __manifest__.py
├── models/
│   ├── __init__.py
│   └── sale_owl_dashboard.py      # 後端模型和數據方法
├── views/
│   ├── sale_owl_views.xml         # 視圖定義
│   └── sale_owl_menus.xml         # 選單定義
├── security/
│   └── ir.model.access.csv        # 權限設定
├── static/
│   ├── description/
│   │   └── icon.png               # 模組圖標
│   ├── lib/
│   │   └── Chart.js               # Chart.js 庫
│   └── src/
│       ├── components/
│       │   ├── sale_owl_dashboard.js   # OWL 組件 JavaScript
│       │   └── sale_owl_dashboard.xml  # OWL 組件模板
│       └── css/
│           └── sale_owl_dashboard.css  # 自訂樣式
```

## 💻 核心代碼解析

### Python 模型 (sale_owl_dashboard.py)

```python
@api.model
def get_sales_data(self):
    """取得銷售數據供圖表使用"""
    orders = self.env['sale.order'].search([
        ('state', 'in', ['sale', 'done'])
    ], limit=10, order='date_order desc')
    
    return {
        'labels': [order.name for order in orders],
        'datasets': [{
            'label': '銷售金額',
            'data': [order.amount_total for order in orders],
        }]
    }
```

### OWL 組件 (sale_owl_dashboard.js)

```javascript
export class SaleOwlDashboard extends Component {
    static template = "sale_owl.Dashboard";

    setup() {
        this.orm = useService("orm");
        this.state = useState({
            stats: {},
            loading: true,
        });

        onWillStart(async () => {
            await this.loadDashboardData();
        });

        onMounted(() => {
            this.initializeCharts();
        });
    }
}
```

### QWeb 模板 (sale_owl_dashboard.xml)

```xml
<t t-name="sale_owl.Dashboard">
    <div class="o_sale_owl_dashboard">
        <!-- 統計卡片 -->
        <div class="card">
            <h3><t t-esc="state.stats.total_orders"/></h3>
        </div>
        <!-- 圖表 -->
        <canvas id="salesChart"/>
    </div>
</t>
```

## 🎓 教學重點

### 1. OWL 組件生命週期

- `setup()`: 初始化組件，設定服務和狀態
- `onWillStart()`: 組件渲染前執行，適合載入數據
- `onMounted()`: 組件掛載後執行，適合初始化 DOM 相關操作

### 2. 狀態管理

使用 `useState` 創建響應式狀態：

```javascript
this.state = useState({
    loading: true,
    chartType: 'bar',
});
```

### 3. 與後端通信

使用 ORM 服務調用 Python 模型方法：

```javascript
const data = await this.orm.call(
    "sale.owl.dashboard",  // 模型名稱
    "get_sales_data",       // 方法名稱
    []                      // 參數
);
```

### 4. Chart.js 整合

```javascript
new Chart(ctx, {
    type: 'bar',
    data: { labels: [...], datasets: [...] },
    options: { responsive: true }
});
```

## 🔧 自訂擴展

你可以輕鬆擴展這個模組：

1. **新增圖表類型**：在 `initializeCharts()` 中添加新圖表
2. **新增數據源**：在 Python 模型中添加新方法
3. **自訂樣式**：修改 CSS 檔案
4. **新增過濾條件**：在前端添加日期範圍選擇器

## 📊 圖表類型範例

### 柱狀圖（Bar Chart）
```javascript
type: 'bar'
```

### 折線圖（Line Chart）
```javascript
type: 'line'
```

### 圓餅圖（Doughnut Chart）
```javascript
type: 'doughnut'
```

## 🐛 常見問題

**Q: 圖表不顯示？**  
A: 確認 Chart.js 已正確載入，檢查瀏覽器控制台錯誤訊息。

**Q: 沒有數據顯示？**  
A: 確認系統中有已確認的銷售訂單（state 為 'sale' 或 'done'）。

**Q: 如何修改圖表顏色？**  
A: 在 JavaScript 檔案中修改 `backgroundColor` 和 `borderColor` 屬性。

## 📝 版本資訊

- **版本**: 1.0
- **Odoo 版本**: 19.0
- **Chart.js 版本**: 4.4.0
- **授權**: LGPL-3

## 👨‍💻 開發者

這是一個開源教學專案，歡迎貢獻和改進！

## 🔗 參考資源

- [Odoo OWL 官方文檔](https://github.com/odoo/owl)
- [Chart.js 官方文檔](https://www.chartjs.org/)
- [Odoo 開發者文檔](https://www.odoo.com/documentation/19.0/)

## 📄 授權

本專案採用 LGPL-3 授權。

