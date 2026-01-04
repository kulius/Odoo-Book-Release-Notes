# -*- coding: utf-8 -*-

from odoo import models, api


class SaleOrder(models.Model):
    _inherit = 'sale.order'

    @api.model
    def create_demo_data_for_owl_dashboard(self):
        """
        建立示範數據以測試 OWL Dashboard
        這個方法可以在 Python 控制台或透過按鈕執行
        """
        Partner = self.env['res.partner']
        Product = self.env['product.product']
        
        # 確保有合作夥伴
        partners = Partner.search([('customer_rank', '>', 0)], limit=5)
        if not partners:
            # 建立示範合作夥伴
            partners = Partner.create([
                {'name': f'客戶 {i}', 'email': f'customer{i}@example.com'}
                for i in range(1, 6)
            ])
        
        # 確保有產品
        products = Product.search([('sale_ok', '=', True)], limit=3)
        if not products:
            # 建立示範產品
            products = Product.create([
                {'name': f'產品 {i}', 'list_price': 100 * i, 'type': 'consu'}
                for i in range(1, 4)
            ])
        
        # 建立示範銷售訂單
        orders_created = 0
        
        for i in range(1, 11):
            try:
                order = self.create({
                    'partner_id': partners[i % len(partners)].id,
                    'date_order': self.env.cr.now(),
                    'order_line': [
                        (0, 0, {
                            'product_id': products[j % len(products)].id,
                            'product_uom_qty': j + 1,
                            'price_unit': products[j % len(products)].list_price,
                        })
                        for j in range(2)
                    ]
                })
                
                # 確認一些訂單
                if i % 3 == 0:
                    order.action_confirm()
                
                orders_created += 1
                
            except Exception as e:
                print(f"建立訂單 {i} 時發生錯誤: {e}")
                continue
        
        return {
            'type': 'ir.actions.client',
            'tag': 'display_notification',
            'params': {
                'title': '成功',
                'message': f'已建立 {orders_created} 筆示範銷售訂單！',
                'type': 'success',
                'sticky': False,
            }
        }

