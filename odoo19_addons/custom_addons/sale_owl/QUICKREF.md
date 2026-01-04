# 🚀 Sale OWL Dashboard - 快速參考

## 一分鐘了解這個模組

### 這是什麼？
一個使用 **Odoo 19 OWL 框架** 和 **Chart.js** 的教學模組，展示如何建立現代化的銷售儀表板。

### 為什麼重要？
- ✅ 學習 Odoo 19 最新的前端技術
- ✅ 了解如何整合第三方 JavaScript 庫
- ✅ 掌握前後端數據交互
- ✅ 建立專業的數據視覺化

---

## 📦 5 分鐘快速開始

### 1️⃣ 安裝模組 (2 分鐘)
```
1. 開啟 Odoo
2. 設定 → 啟用開發者模式
3. 應用程式 → 更新應用程式列表
4. 搜尋 "Sale OWL"
5. 點擊安裝
```

### 2️⃣ 建立測試數據 (1 分鐘)
```
1. 進入 銷售 → 訂單
2. 點擊 動作 → 建立示範數據
3. 系統會自動建立 10 筆測試訂單
```

### 3️⃣ 查看儀表板 (2 分鐘)
```
1. 主選單 → Sale OWL → 儀表板
2. 瀏覽三個統計卡片
3. 查看三種不同的圖表
4. 嘗試切換圖表類型
5. 點擊刷新數據按鈕
```

---

## 💻 核心檔案快速導覽

| 檔案 | 用途 | 行數 |
|-----|------|-----|
| `models/sale_owl_dashboard.py` | 後端數據邏輯 | ~120 |
| `static/src/components/sale_owl_dashboard.js` | OWL 組件 | ~350 |
| `static/src/components/sale_owl_dashboard.xml` | QWeb 模板 | ~200 |
| `views/sale_owl_views.xml` | 視圖定義 | ~80 |
| `static/lib/Chart.js` | 圖表庫 | - |

---

## 🎯 學習重點速查

### OWL 組件基礎
```javascript
export class MyComponent extends Component {
    static template = "my.Template";
    
    setup() {
        this.state = useState({...});
        onWillStart(async () => {...});
        onMounted(() => {...});
    }
}
```

### 後端通信
```javascript
// 前端
const data = await this.orm.call(
    "model.name",
    "method_name",
    []
);

// 後端
@api.model
def method_name(self):
    return {...}
```

### Chart.js 圖表
```javascript
new Chart(ctx, {
    type: 'bar',  // 或 'line', 'doughnut'
    data: {...},
    options: {...}
});
```

---

## 📊 功能一覽

### 統計卡片
- 📦 總訂單數
- 💰 總銷售金額
- ⏰ 待確認報價單

### 圖表展示
- 📊 柱狀圖：最近訂單金額（可切換為折線圖）
- 🍩 圓餅圖：訂單狀態分布
- 📈 折線圖：月度銷售趨勢

### 互動功能
- 🔄 刷新數據按鈕
- 🎨 圖表類型切換
- 📱 響應式設計

---

## 📚 文件導讀

| 文件 | 適合對象 | 閱讀時間 |
|-----|---------|---------|
| `INSTALL.md` | 初學者 | 5 分鐘 |
| `OWL_TUTORIAL.md` | 想深入學習 OWL | 15 分鐘 |
| `README.md` | 需要完整參考 | 10 分鐘 |
| `SUMMARY.md` | 了解整體架構 | 8 分鐘 |

---

## 🔧 常用命令

### Python 控制台建立測試數據
```python
# 在 Odoo shell 中執行
self.env['sale.order'].create_demo_data_for_owl_dashboard()
```

### 重新載入前端資源
```
瀏覽器按 Ctrl + F5 (強制重新整理)
```

### 查看 JavaScript 錯誤
```
按 F12 打開開發者工具 → Console 標籤
```

---

## 🎓 學習路徑

### 第 1 天：基礎
- [ ] 安裝模組
- [ ] 查看儀表板
- [ ] 閱讀 `INSTALL.md`

### 第 2 天：OWL
- [ ] 閱讀 `OWL_TUTORIAL.md`
- [ ] 研究 `sale_owl_dashboard.js`
- [ ] 理解組件生命週期

### 第 3 天：整合
- [ ] 研究 `sale_owl_dashboard.py`
- [ ] 理解前後端通信
- [ ] 修改圖表樣式

### 第 4 天：實踐
- [ ] 添加新的統計卡片
- [ ] 建立新的圖表
- [ ] 實作過濾功能

---

## 💡 快速技巧

### 修改圖表顏色
```javascript
// 在 sale_owl_dashboard.js 中找到
backgroundColor: 'rgba(75, 192, 192, 0.2)',
borderColor: 'rgba(75, 192, 192, 1)',
// 修改 RGB 值即可
```

### 調整統計數字
```python
# 在 sale_owl_dashboard.py 中修改
@api.model
def get_dashboard_stats(self):
    # 修改查詢邏輯
```

### 改變圖表數量限制
```python
# 在 get_sales_data() 中
orders = self.env['sale.order'].search([...], limit=10)
# 修改 limit 參數
```

---

## 🐛 疑難排解速查

| 問題 | 解決方案 |
|-----|---------|
| 圖表不顯示 | 檢查瀏覽器控制台，確認 Chart.js 已載入 |
| 沒有數據 | 使用「建立示範數據」功能 |
| 無法安裝 | 確認已安裝 `sale_management` 模組 |
| JavaScript 錯誤 | 按 Ctrl+F5 清除快取並重新載入 |

---

## 📞 需要幫助？

1. **查看文件**：優先閱讀相關文件
2. **查看註解**：程式碼中有詳細註解
3. **控制台除錯**：使用瀏覽器開發者工具
4. **參考官方文檔**：Odoo 和 Chart.js 官方文檔

---

## 🎯 下一步

- [ ] 完成基礎學習
- [ ] 嘗試修改程式碼
- [ ] 建立自己的儀表板
- [ ] 探索更多 OWL 功能

---

## ⚡ 關鍵概念

| 概念 | 說明 |
|-----|------|
| **OWL** | Odoo 的前端框架，類似 Vue/React |
| **Component** | 可重用的 UI 組件 |
| **Hooks** | 管理生命週期和狀態的函數 |
| **QWeb** | Odoo 的模板語言 |
| **ORM** | 與後端通信的服務 |
| **Chart.js** | JavaScript 圖表庫 |

---

## 📊 統計資訊

- **總行數**：~1000+ 行
- **JavaScript 行數**：~350 行
- **Python 行數**：~150 行
- **文件行數**：~500 行
- **開發時間**：完整的教學專案
- **支援版本**：Odoo 19.0

---

**🎉 開始你的 Odoo OWL 學習之旅！**

*最後更新：2025-12-06*

