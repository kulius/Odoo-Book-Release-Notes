# -*- coding: utf-8 -*-

from odoo import models, fields, api
from odoo.http import request


class SaleOwlDashboard(models.Model):
    _name = "sale.owl.dashboard"
    _description = "Sale OWL Dashboard"

    name = fields.Char(string="Dashboard Name", required=True, default="Sales Dashboard")
    active = fields.Boolean(string="Active", default=True)

    @api.model
    def get_sales_data(self):
        """
        取得銷售訂單數據用於圖表顯示
        返回格式: {
            'labels': [...],  # 訂單名稱或日期
            'datasets': [{
                'label': '銷售金額',
                'data': [...],  # 金額數據
            }]
        }
        """
        # 取得最近 10 筆已確認的銷售訂單
        orders = self.env['sale.order'].search([
            ('state', 'in', ['sale', 'done'])
        ], limit=10, order='date_order desc')

        labels = []
        amounts = []
        
        for order in orders:
            # 使用訂單名稱作為標籤
            labels.append(order.name)
            amounts.append(order.amount_total)

        return {
            'labels': labels,
            'datasets': [{
                'label': '銷售金額',
                'data': amounts,
                'backgroundColor': 'rgba(75, 192, 192, 0.2)',
                'borderColor': 'rgba(75, 192, 192, 1)',
                'borderWidth': 2,
            }]
        }

    @api.model
    def get_sales_by_state(self):
        """
        按狀態統計銷售訂單數量
        """
        result = []
        states = [
            ('draft', '報價單'),
            ('sent', '已發送'),
            ('sale', '銷售訂單'),
            ('done', '已完成'),
            ('cancel', '已取消'),
        ]
        
        for state_code, state_name in states:
            count = self.env['sale.order'].search_count([('state', '=', state_code)])
            if count > 0:
                result.append({
                    'state': state_name,
                    'count': count,
                })
        
        return result

    @api.model
    def get_monthly_sales(self):
        """
        取得月度銷售統計
        """
        query = """
            SELECT 
                TO_CHAR(date_order, 'YYYY-MM') as month,
                COUNT(*) as order_count,
                SUM(amount_total) as total_amount
            FROM sale_order
            WHERE state IN ('sale', 'done')
                AND date_order >= CURRENT_DATE - INTERVAL '12 months'
            GROUP BY TO_CHAR(date_order, 'YYYY-MM')
            ORDER BY month DESC
            LIMIT 12
        """
        
        self.env.cr.execute(query)
        results = self.env.cr.dictfetchall()
        
        labels = [r['month'] for r in reversed(results)]
        amounts = [float(r['total_amount'] or 0) for r in reversed(results)]
        counts = [r['order_count'] for r in reversed(results)]
        
        return {
            'labels': labels,
            'amounts': amounts,
            'counts': counts,
        }

    @api.model
    def get_dashboard_stats(self):
        """
        取得儀表板統計數據
        """
        total_orders = self.env['sale.order'].search_count([('state', 'in', ['sale', 'done'])])
        total_amount = sum(self.env['sale.order'].search([
            ('state', 'in', ['sale', 'done'])
        ]).mapped('amount_total'))
        
        draft_orders = self.env['sale.order'].search_count([('state', '=', 'draft')])
        
        return {
            'total_orders': total_orders,
            'total_amount': total_amount,
            'draft_orders': draft_orders,
        }

