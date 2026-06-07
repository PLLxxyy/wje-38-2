import { useRef, useEffect } from 'react';
import ReactECharts from 'echarts-for-react';
import type { ProvinceData } from '../types';

interface Props {
  data: ProvinceData[];
  selectedProvince?: string | null;
  onSelect?: (name: string | null, value: number) => void;
}

export default function ChinaMap({ data, selectedProvince, onSelect }: Props) {
  const chartRef = useRef<ReactECharts>(null);

  useEffect(() => {
    const chart = chartRef.current?.getEchartsInstance();
    if (!chart) return;

    const handleZrClick = (e: any) => {
      if (!e.target && selectedProvince && onSelect) {
        onSelect(null, 0);
      }
    };

    const zr = chart.getZr();
    zr.on('click', handleZrClick);

    return () => {
      zr.off('click', handleZrClick);
    };
  }, [selectedProvince, onSelect]);

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(17,24,39,0.95)',
      borderColor: '#374151',
      textStyle: { color: '#e5e7eb' },
      formatter: (p: any) => `${p.name}<br/>销售额: ¥${(p.value || 0).toLocaleString()}`,
    },
    visualMap: {
      min: 0,
      max: 500000,
      left: 'left',
      bottom: 'bottom',
      text: ['高', '低'],
      textStyle: { color: '#9ca3af' },
      inRange: {
        color: ['#1e3a5f', '#1e6091', '#2a9d8f', '#e9c46a', '#f4a261', '#e76f51'],
      },
      calculable: true,
    },
    series: [
      {
        name: '销售额',
        type: 'map',
        map: 'china',
        roam: false,
        emphasis: {
          label: { show: true, color: '#fff' },
          itemStyle: { areaColor: '#f59e0b' },
        },
        itemStyle: {
          areaColor: '#1f2937',
          borderColor: '#374151',
        },
        select: {
          itemStyle: { areaColor: '#f59e0b' },
          label: { color: '#fff' },
        },
        selectedMode: false,
        data: data.map((d) => ({
          name: d.name,
          value: d.value,
          selected: d.name === selectedProvince,
        })),
      },
    ],
  };

  const onChartClick = (params: any) => {
    if (onSelect && params?.name) {
      if (params.name === selectedProvince) {
        onSelect(null, 0);
      } else {
        onSelect(params.name, params.value || 0);
      }
    }
  };

  return (
    <div className="bg-panel-bg rounded-xl p-4 h-full flex flex-col border border-gray-800">
      <h3 className="text-sm font-semibold text-gray-200 mb-2">全国销售热力图</h3>
      <div className="flex-1 min-h-0">
        <ReactECharts
          ref={chartRef}
          option={option}
          style={{ height: '100%', width: '100%' }}
          onEvents={{ click: onChartClick }}
        />
      </div>
    </div>
  );
}
