import ReactECharts from 'echarts-for-react';
import { X, ShoppingCart, TrendingUp, Package } from 'lucide-react';
import type { ProvinceDetail } from '../types';
import { formatCurrency } from '../utils/helpers';

interface Props {
  data: ProvinceDetail;
  onClose: () => void;
}

export default function ProvinceDetailModal({ data, onClose }: Props) {
  const categoryOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: 'rgba(17,24,39,0.95)',
      borderColor: '#374151',
      textStyle: { color: '#e5e7eb' },
    },
    grid: { left: 70, right: 40, top: 10, bottom: 10 },
    xAxis: {
      type: 'value',
      axisLine: { show: false },
      splitLine: { lineStyle: { color: '#1f2937' } },
      axisLabel: { color: '#9ca3af', fontSize: 10, formatter: (v: number) => (v >= 10000 ? (v / 10000) + '万' : v) },
    },
    yAxis: {
      type: 'category',
      data: data.categories.map((d) => d.name).reverse(),
      axisLine: { lineStyle: { color: '#374151' } },
      axisLabel: { color: '#e5e7eb', fontSize: 10 },
      axisTick: { show: false },
    },
    series: [
      {
        type: 'bar',
        data: data.categories.map((d) => ({
          value: d.value,
          itemStyle: { color: d.color, borderRadius: [0, 4, 4, 0] },
        })).reverse(),
        barWidth: 12,
        label: {
          show: true,
          position: 'right',
          color: '#9ca3af',
          fontSize: 9,
          formatter: (p: any) => (p.value >= 10000 ? (p.value / 10000).toFixed(1) + '万' : p.value),
        },
      },
    ],
  };

  const statusColors = ['#f59e0b', '#3b82f6', '#8b5cf6', '#10b981'];
  const statusOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(17,24,39,0.95)',
      borderColor: '#374151',
      textStyle: { color: '#e5e7eb' },
      formatter: '{b}: {c} ({d}%)',
    },
    legend: {
      orient: 'vertical',
      right: 5,
      top: 'center',
      textStyle: { color: '#9ca3af', fontSize: 10 },
      itemWidth: 10,
      itemHeight: 10,
    },
    series: [
      {
        name: '订单分布',
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['30%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 6,
          borderColor: '#111827',
          borderWidth: 2,
        },
        label: { show: false },
        emphasis: {
          label: {
            show: true,
            fontSize: 12,
            fontWeight: 'bold',
            color: '#e5e7eb',
          },
        },
        labelLine: { show: false },
        data: data.orderStatus.map((d, i) => ({
          ...d,
          itemStyle: { color: statusColors[i % statusColors.length] },
        })),
      },
    ],
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-dashboard-bg border border-gray-700 rounded-2xl w-[90%] max-w-6xl max-h-[85vh] flex flex-col shadow-2xl">
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
              <TrendingUp className="text-accent" size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-100">{data.name} - 销售详情</h2>
              <div className="flex items-center gap-4 text-xs text-gray-400 mt-0.5">
                <span>销售额: <span className="text-accent font-medium">{formatCurrency(data.totalSales)}</span></span>
                <span>订单数: <span className="text-blue-400 font-medium">{data.totalOrders.toLocaleString()}</span></span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-800 transition-colors text-gray-400 hover:text-gray-200"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
            <div className="bg-panel-bg rounded-xl p-4 border border-gray-800">
              <h3 className="text-sm font-semibold text-gray-200 mb-3 flex items-center gap-1.5">
                <TrendingUp size={14} className="text-accent" />
                品类销售排行
              </h3>
              <div className="h-48">
                <ReactECharts option={categoryOption} style={{ height: '100%', width: '100%' }} />
              </div>
            </div>

            <div className="bg-panel-bg rounded-xl p-4 border border-gray-800">
              <h3 className="text-sm font-semibold text-gray-200 mb-3 flex items-center gap-1.5">
                <Package size={14} className="text-accent" />
                订单状态分布
              </h3>
              <div className="h-48">
                <ReactECharts option={statusOption} style={{ height: '100%', width: '100%' }} />
              </div>
            </div>
          </div>

          <div className="bg-panel-bg rounded-xl p-4 border border-gray-800">
            <h3 className="text-sm font-semibold text-gray-200 mb-3 flex items-center gap-1.5">
              <ShoppingCart size={14} className="text-accent" />
              最新成交记录
            </h3>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {data.latestOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between text-xs py-2 px-3 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-gray-400 shrink-0 w-14">{order.user}</span>
                    <span className="text-gray-300 truncate">购买了 {order.product}</span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 ml-2">
                    <span className="text-accent font-medium w-20 text-right">¥{order.amount.toLocaleString()}</span>
                    <span className="text-gray-500 w-16 text-right">{order.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-3 border-t border-gray-700 text-center">
          <p className="text-xs text-gray-500">点击地图其他省份切换，或点击 X 关闭返回全国视图</p>
        </div>
      </div>
    </div>
  );
}
