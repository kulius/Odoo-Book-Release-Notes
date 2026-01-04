# Odoo 19 OWL 框架教學

## 📖 什麼是 OWL？

OWL (Odoo Web Library) 是 Odoo 的前端框架，類似於 Vue.js 或 React。它使用：
- **組件化架構**：將 UI 分解為可重用的組件
- **響應式狀態管理**：自動更新 UI
- **QWeb 模板**：Odoo 的模板語言
- **Hooks**：管理組件生命週期和狀態

## 🎯 核心概念

### 1. Component (組件)

組件是 OWL 的基本單位，每個組件包含：
- JavaScript 類別（邏輯）
- QWeb 模板（UI）
- CSS 樣式（外觀）

#### 基本組件結構

```javascript
/** @odoo-module **/

import { Component } from "@odoo/owl";

export class MyComponent extends Component {
    static template = "my_module.MyTemplate";
    
    setup() {
        // 初始化邏輯
    }
}
```

### 2. Template (模板)

使用 QWeb XML 語法定義 UI：

```xml
<t t-name="my_module.MyTemplate">
    <div class="my-component">
        <h1>Hello World</h1>
    </div>
</t>
```

### 3. Hooks (鉤子)

管理組件的生命週期和狀態：

#### useState - 響應式狀態

```javascript
import { useState } from "@odoo/owl";

setup() {
    this.state = useState({
        count: 0,
        name: 'John',
    });
}

incrementCount() {
    this.state.count++;  // UI 會自動更新
}
```

在模板中使用：

```xml
<div>
    <p>Count: <t t-esc="state.count"/></p>
    <button t-on-click="incrementCount">+1</button>
</div>
```

#### onWillStart - 組件啟動前

適合用於載入數據：

```javascript
import { onWillStart } from "@odoo/owl";

setup() {
    this.data = null;
    
    onWillStart(async () => {
        // 在組件渲染前執行
        this.data = await this.fetchData();
    });
}
```

#### onMounted - 組件掛載後

適合用於 DOM 操作：

```javascript
import { onMounted } from "@odoo/owl";

setup() {
    onMounted(() => {
        // 組件已經在 DOM 中
        this.initChart();
        console.log(this.el);  // 可以存取 DOM 元素
    });
}
```

#### 其他 Hooks

```javascript
import { 
    onWillStart,     // 啟動前
    onMounted,       // 掛載後
    onWillUnmount,   // 卸載前
    onWillPatch,     // 更新前
    onPatched,       // 更新後
    onWillDestroy,   // 銷毀前
} from "@odoo/owl";
```

### 4. Services (服務)

Odoo 提供的全域服務：

#### ORM 服務 - 與後端通信

```javascript
import { useService } from "@web/core/utils/hooks";

setup() {
    this.orm = useService("orm");
}

async loadData() {
    // 搜尋記錄
    const records = await this.orm.search(
        "sale.order",                    // 模型
        [['state', '=', 'sale']],       // domain
        { limit: 10 }                    // 選項
    );
    
    // 讀取欄位
    const data = await this.orm.searchRead(
        "sale.order",
        [['state', '=', 'sale']],
        ['name', 'amount_total']
    );
    
    // 呼叫模型方法
    const result = await this.orm.call(
        "sale.order",
        "my_custom_method",
        [arg1, arg2]
    );
}
```

#### 其他常用服務

```javascript
// 通知服務
this.notification = useService("notification");
this.notification.add("操作成功！", { type: "success" });

// 對話框服務
this.dialog = useService("dialog");

// 動作服務
this.action = useService("action");
```

## 🎨 QWeb 模板語法

### 輸出變數

```xml
<!-- 轉義 HTML（安全） -->
<span t-esc="value"/>

<!-- 原始輸出（不安全） -->
<span t-out="value"/>

<!-- 欄位輸出（自動格式化） -->
<field name="amount" t-att-value="state.amount"/>
```

### 條件判斷

```xml
<!-- if -->
<div t-if="state.isVisible">顯示內容</div>

<!-- if-elif-else -->
<div t-if="state.status == 'draft'">草稿</div>
<div t-elif="state.status == 'done'">完成</div>
<div t-else="">其他</div>
```

### 迴圈

```xml
<!-- foreach -->
<div t-foreach="state.items" t-as="item" t-key="item.id">
    <span t-esc="item.name"/>
</div>

<!-- 迴圈變數 -->
<div t-foreach="state.items" t-as="item" t-key="item.id">
    索引: <t t-esc="item_index"/>
    第一個: <t t-esc="item_first"/>
    最後一個: <t t-esc="item_last"/>
</div>
```

### 事件處理

```xml
<!-- 點擊事件 -->
<button t-on-click="handleClick">點擊我</button>

<!-- 帶參數 -->
<button t-on-click="() => this.handleClick(item.id)">刪除</button>

<!-- 其他事件 -->
<input t-on-input="handleInput" t-on-focus="handleFocus"/>
```

### 屬性綁定

```xml
<!-- 動態 class -->
<div t-att-class="{'active': state.isActive, 'disabled': state.isDisabled}">
    內容
</div>

<!-- 動態屬性 -->
<img t-att-src="state.imageUrl" t-att-alt="state.imageAlt"/>

<!-- 樣式綁定 -->
<div t-att-style="'color: ' + state.color">文字</div>
```

### 設定變數

```xml
<!-- 設定變數 -->
<t t-set="total" t-value="state.price * state.quantity"/>
<div>總計: <t t-esc="total"/></div>
```

## 📦 完整範例：計數器組件

### JavaScript (counter.js)

```javascript
/** @odoo-module **/

import { Component, useState } from "@odoo/owl";
import { registry } from "@web/core/registry";

export class Counter extends Component {
    static template = "my_module.Counter";
    
    setup() {
        // 初始化狀態
        this.state = useState({
            count: 0,
            history: [],
        });
    }
    
    increment() {
        this.state.count++;
        this.state.history.push({
            action: 'increment',
            value: this.state.count,
            time: new Date().toLocaleTimeString(),
        });
    }
    
    decrement() {
        this.state.count--;
        this.state.history.push({
            action: 'decrement',
            value: this.state.count,
            time: new Date().toLocaleTimeString(),
        });
    }
    
    reset() {
        this.state.count = 0;
        this.state.history = [];
    }
}

// 註冊為動作
registry.category("actions").add("my_module.counter", Counter);
```

### Template (counter.xml)

```xml
<templates>
    <t t-name="my_module.Counter">
        <div class="counter-component">
            <!-- 標題 -->
            <h2>計數器範例</h2>
            
            <!-- 顯示計數 -->
            <div class="count-display">
                <span class="count-value" t-esc="state.count"/>
            </div>
            
            <!-- 按鈕 -->
            <div class="button-group">
                <button class="btn btn-primary" t-on-click="increment">
                    <i class="fa fa-plus"/> +1
                </button>
                <button class="btn btn-danger" t-on-click="decrement">
                    <i class="fa fa-minus"/> -1
                </button>
                <button class="btn btn-secondary" t-on-click="reset">
                    <i class="fa fa-refresh"/> 重置
                </button>
            </div>
            
            <!-- 歷史記錄 -->
            <div class="history" t-if="state.history.length > 0">
                <h4>操作歷史</h4>
                <ul>
                    <li t-foreach="state.history" t-as="entry" t-key="entry_index">
                        <t t-esc="entry.time"/>: 
                        <t t-esc="entry.action"/> 
                        → <t t-esc="entry.value"/>
                    </li>
                </ul>
            </div>
        </div>
    </t>
</templates>
```

## 🔄 與後端整合範例

### Python 模型

```python
from odoo import models, api

class MyModel(models.Model):
    _name = "my.model"
    
    @api.model
    def get_dashboard_data(self):
        """提供給前端的數據"""
        data = self.search_read(
            [('active', '=', True)],
            ['name', 'value'],
            limit=10
        )
        return data
    
    def process_action(self):
        """處理動作"""
        self.ensure_one()
        # 處理邏輯
        return {
            'type': 'ir.actions.client',
            'tag': 'display_notification',
            'params': {
                'message': '處理完成！',
                'type': 'success',
            }
        }
```

### OWL 組件

```javascript
import { Component, onWillStart, useState } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";

export class Dashboard extends Component {
    static template = "my_module.Dashboard";
    
    setup() {
        this.orm = useService("orm");
        this.action = useService("action");
        
        this.state = useState({
            data: [],
            loading: true,
        });
        
        onWillStart(async () => {
            await this.loadData();
        });
    }
    
    async loadData() {
        this.state.loading = true;
        try {
            // 呼叫 Python 方法
            const data = await this.orm.call(
                "my.model",
                "get_dashboard_data",
                []
            );
            this.state.data = data;
        } finally {
            this.state.loading = false;
        }
    }
    
    async processRecord(recordId) {
        // 呼叫記錄方法
        const result = await this.orm.call(
            "my.model",
            "process_action",
            [recordId]
        );
        
        // 執行返回的動作
        if (result) {
            await this.action.doAction(result);
        }
        
        // 重新載入數據
        await this.loadData();
    }
}
```

## 🎓 學習路徑建議

1. **基礎階段**
   - ✅ 理解組件結構
   - ✅ 學習 QWeb 模板語法
   - ✅ 使用 useState 管理狀態

2. **進階階段**
   - ✅ 掌握生命週期 Hooks
   - ✅ 使用 ORM 服務
   - ✅ 整合第三方庫

3. **實戰階段**
   - ✅ 建立完整的儀表板
   - ✅ 處理複雜的用戶交互
   - ✅ 優化效能和用戶體驗

## 📚 參考資源

- [OWL GitHub](https://github.com/odoo/owl)
- [Odoo 官方文檔](https://www.odoo.com/documentation/19.0/)
- [本模組範例](./sale_owl_dashboard.js)

## 💡 最佳實踐

1. **組件拆分**：將大組件拆分為小組件
2. **狀態管理**：只在必要時使用 useState
3. **異步處理**：善用 async/await
4. **錯誤處理**：使用 try-catch 捕獲錯誤
5. **效能優化**：避免在迴圈中呼叫方法

## 🎉 開始實踐

查看 `sale_owl_dashboard.js` 和 `sale_owl_dashboard.xml` 來看實際應用！

