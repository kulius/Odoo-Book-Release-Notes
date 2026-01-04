/** @odoo-module **/

import { Component, onWillStart, onMounted, useState } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { useService } from "@web/core/utils/hooks";

/**
 * Sale OWL Dashboard 組件
 * 這是一個教學用的 OWL 組件，展示如何：
 * 1. 使用 Odoo 19 的 OWL 框架
 * 2. 整合 Chart.js 圖表庫
 * 3. 從後端獲取數據並顯示
 */
export class SaleOwlDashboard extends Component {
    static template = "sale_owl.Dashboard";

    setup() {
        // 使用 Odoo 的 ORM 服務來與後端通信
        this.orm = useService("orm");
        
        // 使用 useState 來管理組件狀態
        this.state = useState({
            stats: {
                total_orders: 0,
                total_amount: 0,
                draft_orders: 0,
            },
            chartType: 'bar', // 預設圖表類型
            loading: true,
        });

        // Chart.js 實例
        this.salesChart = null;
        this.monthlyChart = null;
        this.stateChart = null;

        // 在組件啟動前載入數據
        onWillStart(async () => {
            await this.loadDashboardData();
        });

        // 在組件掛載後初始化圖表
        onMounted(() => {
            this.initializeCharts();
        });
    }

    /**
     * 載入儀表板數據
     */
    async loadDashboardData() {
        try {
            // 從後端獲取統計數據
            const stats = await this.orm.call(
                "sale.owl.dashboard",
                "get_dashboard_stats",
                []
            );
            this.state.stats = stats;
            this.state.loading = false;
        } catch (error) {
            console.error("載入數據失敗:", error);
            this.state.loading = false;
        }
    }

    /**
     * 初始化所有圖表
     */
    async initializeCharts() {
        // 確保 Chart.js 已載入
        if (typeof Chart === 'undefined') {
            console.error('Chart.js 尚未載入');
            return;
        }

        // 初始化銷售訂單圖表
        await this.initSalesChart();
        
        // 初始化月度銷售圖表
        await this.initMonthlyChart();
        
        // 初始化狀態統計圖表
        await this.initStateChart();
    }

    /**
     * 初始化銷售訂單圖表
     */
    async initSalesChart() {
        try {
            const data = await this.orm.call(
                "sale.owl.dashboard",
                "get_sales_data",
                []
            );

            const ctx = this.el.querySelector('#salesChart');
            if (!ctx) return;

            // 如果圖表已存在，先銷毀
            if (this.salesChart) {
                this.salesChart.destroy();
            }

            this.salesChart = new Chart(ctx, {
                type: this.state.chartType,
                data: {
                    labels: data.labels,
                    datasets: data.datasets,
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        title: {
                            display: true,
                            text: '最近 10 筆銷售訂單金額',
                            font: {
                                size: 16
                            }
                        },
                        legend: {
                            display: true,
                            position: 'top',
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            title: {
                                display: true,
                                text: '金額'
                            }
                        }
                    }
                }
            });
        } catch (error) {
            console.error("初始化銷售圖表失敗:", error);
        }
    }

    /**
     * 初始化月度銷售圖表
     */
    async initMonthlyChart() {
        try {
            const data = await this.orm.call(
                "sale.owl.dashboard",
                "get_monthly_sales",
                []
            );

            const ctx = this.el.querySelector('#monthlyChart');
            if (!ctx) return;

            if (this.monthlyChart) {
                this.monthlyChart.destroy();
            }

            this.monthlyChart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: data.labels,
                    datasets: [{
                        label: '月度銷售金額',
                        data: data.amounts,
                        borderColor: 'rgb(54, 162, 235)',
                        backgroundColor: 'rgba(54, 162, 235, 0.2)',
                        borderWidth: 2,
                        tension: 0.4,
                        fill: true,
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        title: {
                            display: true,
                            text: '近 12 個月銷售趨勢',
                            font: {
                                size: 16
                            }
                        },
                        legend: {
                            display: true,
                            position: 'top',
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            title: {
                                display: true,
                                text: '金額'
                            }
                        }
                    }
                }
            });
        } catch (error) {
            console.error("初始化月度圖表失敗:", error);
        }
    }

    /**
     * 初始化狀態統計圖表
     */
    async initStateChart() {
        try {
            const data = await this.orm.call(
                "sale.owl.dashboard",
                "get_sales_by_state",
                []
            );

            const ctx = this.el.querySelector('#stateChart');
            if (!ctx) return;

            if (this.stateChart) {
                this.stateChart.destroy();
            }

            const labels = data.map(item => item.state);
            const counts = data.map(item => item.count);

            this.stateChart = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: labels,
                    datasets: [{
                        label: '訂單數量',
                        data: counts,
                        backgroundColor: [
                            'rgba(255, 99, 132, 0.7)',
                            'rgba(54, 162, 235, 0.7)',
                            'rgba(75, 192, 192, 0.7)',
                            'rgba(153, 102, 255, 0.7)',
                            'rgba(255, 159, 64, 0.7)',
                        ],
                        borderColor: [
                            'rgba(255, 99, 132, 1)',
                            'rgba(54, 162, 235, 1)',
                            'rgba(75, 192, 192, 1)',
                            'rgba(153, 102, 255, 1)',
                            'rgba(255, 159, 64, 1)',
                        ],
                        borderWidth: 1,
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        title: {
                            display: true,
                            text: '訂單狀態分布',
                            font: {
                                size: 16
                            }
                        },
                        legend: {
                            display: true,
                            position: 'right',
                        }
                    }
                }
            });
        } catch (error) {
            console.error("初始化狀態圖表失敗:", error);
        }
    }

    /**
     * 切換圖表類型
     */
    async changeChartType(type) {
        this.state.chartType = type;
        await this.initSalesChart();
    }

    /**
     * 刷新所有數據
     */
    async refreshData() {
        this.state.loading = true;
        await this.loadDashboardData();
        await this.initializeCharts();
    }

    /**
     * 格式化金額顯示
     */
    formatCurrency(amount) {
        return new Intl.NumberFormat('zh-TW', {
            style: 'currency',
            currency: 'TWD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(amount);
    }
}

// 將組件註冊到 Odoo 的 action registry
registry.category("actions").add("sale_owl.dashboard", SaleOwlDashboard);

