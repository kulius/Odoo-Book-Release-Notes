# -*- coding: utf-8 -*-
{
    'name': 'Sale OWL Dashboard',
    'version': '1.0',
    'category': 'Sales/Teaching',
    'summary': '使用 OWL 和 Chart.js 的銷售數據儀表板教學模組',
    'description': """
        Sale OWL Dashboard
        ===================
        這是一個教學用的模組，展示如何：
        - 使用 Odoo 19 的 OWL 框架
        - 整合 Chart.js 圖表庫
        - 顯示 sale.order 的銷售數據
        
        功能特色：
        - 簡單易懂的 OWL 組件範例
        - Chart.js 圖表展示
        - 銷售訂單數據分析
    """,
    'author': 'Your Company',
    'website': 'https://www.yourcompany.com',
    'license': 'LGPL-3',
    'depends': ['base', 'web', 'sale_management'],
    'data': [
        'security/ir.model.access.csv',
        'views/sale_owl_views.xml',
        'views/sale_owl_menus.xml',
    ],
    'assets': {
        'web.assets_backend': [
            # Chart.js 庫
            'sale_owl/static/lib/Chart.js',
            # CSS 樣式
            'sale_owl/static/src/css/sale_owl_dashboard.css',
            # OWL 組件
            'sale_owl/static/src/components/**/*.js',
            'sale_owl/static/src/components/**/*.xml',
        ],
    },
    'installable': True,
    'application': True,
    'auto_install': False,
}

