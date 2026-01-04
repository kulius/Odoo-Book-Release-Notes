# Odoo 19 版本更新清單

本文件整理 Odoo 19 相較於舊版本（Odoo 18/17/16）的開發差異與新特性。

## 一、核心數量統計比較

| 項目 | Odoo 19 | Odoo 18 | Odoo 17 | Odoo 16 |
|------|---------|---------|---------|---------|
| OWL 元件數 | 3,225 | 2,566 | 2,083 | 1,569 |
| QWeb 模板數 | 4,334 | 3,791 | 3,301 | 2,998 |
| Actions 數 | 1,163 | 1,141 | 1,074 | 1,016 |
| Reports 數 | 82 | 81 | 78 | 67 |
| Mail/Messaging Models | 106 | 96 | 90 | 71 |

---

## 二、Python 模型開發差異

### 2.1 新的約束語法 (Odoo 19 新增)

**Odoo 19 新語法：**
```python
from odoo import fields, models

class EstatePropertyTag(models.Model):
    _name = "estate.property.tag"

    # Odoo 19 新的約束定義方式
    _unique_name = models.Constraint(
        'UNIQUE(name)',
        'A property tag name must be unique.',
    )

    _check_price = models.Constraint(
        'CHECK(expected_price > 0)',
        'The expected price must be strictly positive.',
    )

    name = fields.Char(required=True)
```

**Odoo 18/17/16 舊語法：**
```python
from odoo import fields, models

class EstatePropertyTag(models.Model):
    _name = "estate.property.tag"

    # 舊版約束定義方式
    _sql_constraints = [
        ('unique_name', 'UNIQUE(name)', 'A property tag name must be unique.'),
        ('check_price', 'CHECK(expected_price > 0)', 'The expected price must be strictly positive.'),
    ]

    name = fields.Char(required=True)
```

### 2.2 Command API (Odoo 17+ 推薦用法)

```python
from odoo.fields import Command

# 建立發票明細
invoice_line_ids = [
    Command.create({
        'name': 'Commission (6%)',
        'quantity': 1.0,
        'price_unit': selling_price * 0.06
    }),
    Command.create({
        'name': 'Administrative fees',
        'quantity': 1.0,
        'price_unit': 100.0
    })
]

# Command API 方法一覽
Command.create(values)      # (0, 0, values) - 建立新記錄
Command.update(id, values)  # (1, id, values) - 更新記錄
Command.delete(id)          # (2, id, 0) - 刪除記錄
Command.unlink(id)          # (3, id, 0) - 移除關聯（不刪除記錄）
Command.link(id)            # (4, id, 0) - 建立關聯
Command.clear()             # (5, 0, 0) - 清除所有關聯
Command.set(ids)            # (6, 0, ids) - 設定關聯列表
```

---

## 三、視圖開發差異

### 3.1 簡化的視圖條件語法 (Odoo 19 新增)

**Odoo 19 新語法（Python 風格表達式）：**
```xml
<!-- 欄位可見性 -->
<field name="garden_area" invisible="not garden"/>
<field name="garden_orientation" invisible="not garden"/>

<!-- 欄位唯讀 -->
<field name="offer_ids" readonly="state in ['offer_accepted', 'sold', 'cancelled']"/>

<!-- 按鈕可見性 -->
<button name="action_set_sold" type="object" string="Set as Sold"
        invisible="state in ['sold', 'cancelled']"/>
<button name="action_accept_offer" type="object" string="Accept"
        invisible="status != False"/>
```

**Odoo 18/17/16 舊語法（attrs 字典）：**
```xml
<!-- 欄位可見性 -->
<field name="garden_area" attrs="{'invisible': [('garden', '=', False)]}"/>
<field name="garden_orientation" attrs="{'invisible': [('garden', '=', False)]}"/>

<!-- 欄位唯讀 -->
<field name="offer_ids" attrs="{'readonly': [('state', 'in', ['offer_accepted', 'sold', 'cancelled'])]}"/>

<!-- 按鈕可見性 -->
<button name="action_set_sold" type="object" string="Set as Sold"
        attrs="{'invisible': [('state', 'in', ['sold', 'cancelled'])]}"/>
<button name="action_accept_offer" type="object" string="Accept"
        attrs="{'invisible': [('status', '!=', False)]}"/>
```

### 3.2 視圖條件語法對照表

| 功能 | Odoo 19 新語法 | Odoo 18/17/16 舊語法 |
|------|---------------|---------------------|
| 隱藏 | `invisible="not field"` | `attrs="{'invisible': [('field', '=', False)]}"` |
| 唯讀 | `readonly="state == 'done'"` | `attrs="{'readonly': [('state', '=', 'done')]}"` |
| 必填 | `required="type == 'required'"` | `attrs="{'required': [('type', '=', 'required')]}"` |
| 多條件 | `invisible="state in ['a', 'b']"` | `attrs="{'invisible': [('state', 'in', ['a', 'b'])]}"` |
| AND 條件 | `invisible="a and b"` | `attrs="{'invisible': ['&', ('a', '=', True), ('b', '=', True)]}"` |
| OR 條件 | `invisible="a or b"` | `attrs="{'invisible': ['|', ('a', '=', True), ('b', '=', True)]}"` |

---

## 四、JavaScript / OWL 框架差異

### 4.1 OWL 版本演進

| 版本 | OWL 版本 | 重大變更 |
|------|---------|---------|
| Odoo 15 | OWL 1.x | 初始 OWL 框架 |
| Odoo 16 | OWL 2.x | **重大升級**：生命週期函數更名 |
| Odoo 17 | OWL 2.x | 持續改進 |
| Odoo 18 | OWL 2.x | 持續改進 |
| Odoo 19 | OWL 2.x | 新增 HOOT 測試框架 |

### 4.2 生命週期函數變更 (Odoo 15 → 16+)

| OWL 1.x (Odoo 15) | OWL 2.x (Odoo 16+) |
|-------------------|-------------------|
| `willStart()` | `onWillStart()` |
| `mounted()` | `onMounted()` |
| `willPatch()` | `onWillPatch()` |
| `patched()` | `onPatched()` |
| `willUnmount()` | `onWillUnmount()` |
| N/A | `useEffect()` (新增) |
| N/A | `useAutofocus()` (新增) |
| N/A | `useExternalListener()` (新增) |

### 4.3 Odoo 19 OWL 元件範例

```javascript
/** @odoo-module **/
import { Component, useState, useRef } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";
import { registry } from "@web/core/registry";

export class MyComponent extends Component {
    static template = "my_module.MyComponent";
    static props = {
        name: { type: String, optional: true },
        record: Object,
    };

    setup() {
        // 狀態管理
        this.state = useState({
            count: 0,
            isLoading: false
        });

        // 服務整合
        this.notification = useService("notification");
        this.action = useService("action");
        this.orm = useService("orm");

        // DOM 參考
        this.inputRef = useRef("inputField");
    }

    async loadData() {
        this.state.isLoading = true;
        try {
            const result = await this.orm.read("res.partner", [1], ["name"]);
            this.state.data = result;
        } finally {
            this.state.isLoading = false;
        }
    }
}

registry.category("actions").add("my_action", MyComponent);
```

### 4.4 HOOT 測試框架 (Odoo 19 新增)

```javascript
import { describe, test, expect } from "@odoo/hoot";
import { makeMockEnv } from "@web/../tests/helpers/mock_env";

describe("MyComponent", () => {
    test("should initialize with correct state", async () => {
        const env = await makeMockEnv();
        const component = new MyComponent(null, { env });

        expect(component.state.count).toBe(0);
        expect(component.state.isLoading).toBe(false);
    });

    test("should increment counter", async () => {
        const env = await makeMockEnv();
        const component = new MyComponent(null, { env });

        component.increment();
        expect(component.state.count).toBe(1);
    });
});
```

---

## 五、測試框架差異

### 5.1 Python 測試 (無重大變更)

```python
from odoo.tests import TransactionCase, tagged

@tagged('at_install', '-post_install')
class TestMyModel(TransactionCase):

    def setUp(self):
        super().setUp()
        self.partner = self.env['res.partner'].create({
            'name': 'Test Partner',
        })

    def test_partner_creation(self):
        self.assertEqual(self.partner.name, 'Test Partner')
        self.assertTrue(self.partner.active)
```

### 5.2 Tour 測試 (Odoo 19)

```javascript
// Odoo 19 Tour 定義
import { registry } from "@web/core/registry";

registry.category("web_tour.tours").add("my_module_tour", {
    test: true,
    steps: () => [
        {
            trigger: ".o_menu_apps",
            run: "click",
        },
        {
            trigger: ".o_app[data-menu-xmlid='my_module.menu_root']",
            run: "click",
        },
    ],
});
```

---

## 六、安全性設定差異

### 6.1 權限設定 (無重大變更)

**ir.model.access.csv 格式：**
```csv
id,name,model_id:id,group_id:id,perm_read,perm_write,perm_create,perm_unlink
access_estate_property,access_estate_property,model_estate_property,base.group_user,1,1,1,1
access_estate_property_type,access_estate_property_type,model_estate_property_type,base.group_user,1,1,1,1
```

**XML 群組定義：**
```xml
<record id="estate_group_user" model="res.groups">
    <field name="name">Agent</field>
    <field name="category_id" ref="base.module_category_real_estate"/>
</record>

<record id="estate_group_manager" model="res.groups">
    <field name="name">Manager</field>
    <field name="category_id" ref="base.module_category_real_estate"/>
    <field name="implied_ids" eval="[(4, ref('estate_group_user'))]"/>
</record>
```

---

## 七、報表開發 (無重大變更)

```xml
<!-- 報表定義 -->
<report
    id="report_estate_property"
    model="estate.property"
    string="Property Report"
    report_type="qweb-pdf"
    name="estate.report_property_template"
    file="estate.report_property_template"
/>

<!-- QWeb 模板 -->
<template id="report_property_template">
    <t t-call="web.html_container">
        <t t-foreach="docs" t-as="doc">
            <t t-call="web.external_layout">
                <div class="page">
                    <h2><t t-esc="doc.name"/></h2>
                    <p>Expected Price: <t t-esc="doc.expected_price"/></p>
                </div>
            </t>
        </t>
    </t>
</template>
```

---

## 八、遷移建議

### 從 Odoo 18 升級到 Odoo 19

1. **約束語法**：將 `_sql_constraints` 改為 `models.Constraint()`
2. **視圖條件**：將 `attrs="{}"` 改為直接屬性（`invisible`, `readonly`, `required`）
3. **測試框架**：可選擇性採用 HOOT 測試框架

### 從 Odoo 17 升級到 Odoo 19

同上，另外注意：
- 檢查所有使用 `attrs` 的視圖

### 從 Odoo 16 升級到 Odoo 19

同上，另外注意：
- OWL 元件已是 2.x，無需額外遷移

### 從 Odoo 15 升級到 Odoo 19

1. **OWL 1.x → 2.x**：
   - `willStart` → `onWillStart`
   - `mounted` → `onMounted`
   - 其他生命週期函數同理
2. **約束語法**：同上
3. **視圖條件**：同上

---

## 九、快速參考

### 常用 API 裝飾器

```python
@api.model              # 類別層級方法
@api.depends('field')   # 計算欄位依賴
@api.onchange('field')  # UI 變更處理
@api.constrains('field') # 驗證約束
@api.model_create_multi # 批次建立優化
@api.ondelete(at_uninstall=False) # 刪除時觸發
```

### 欄位類型

```python
fields.Char()           # 字串
fields.Text()           # 多行文字
fields.Integer()        # 整數
fields.Float()          # 浮點數
fields.Monetary()       # 貨幣
fields.Boolean()        # 布林值
fields.Date()           # 日期
fields.Datetime()       # 日期時間
fields.Selection()      # 下拉選單
fields.Many2one()       # 多對一
fields.One2many()       # 一對多
fields.Many2many()      # 多對多
fields.Binary()         # 二進位
fields.Image()          # 圖片
fields.Html()           # HTML
fields.Json()           # JSON
fields.Properties()     # 動態屬性
```

---

*最後更新：2025年1月*
