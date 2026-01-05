import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

export default function BarChart() {
    const chartRef = useRef(null);
    const chartInstanceRef = useRef(null);

    useEffect(() => {
        if (!chartRef.current) return;

        // Initialize chart
        chartInstanceRef.current = echarts.init(chartRef.current);

        const option = {
            tooltip: {
                trigger: 'axis',
                axisPointer: { type: 'shadow' }
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                axisLine: { show: false },
                axisTick: { show: false },
                axisLabel: { color: 'rgba(28, 28, 28, 0.4)' }
            },
            yAxis: {
                type: 'value',
                splitLine: { show: false },
                axisLabel: { show: false } // Hide Y axis labels for cleaner look like design
            },
            series: [
                {
                    type: 'bar',
                    data: [18, 24, 20, 26, 15, 22],
                    barWidth: 20,
                    itemStyle: {
                        color: 'rgba(168, 197, 218, 1)',
                        borderRadius: [4, 4, 0, 0]
                    },
                    showBackground: true,
                    backgroundStyle: {
                        color: 'rgba(229, 236, 246, 0.5)',
                        borderRadius: [4, 4, 0, 0]
                    },
                    // Micro-interaction: Hover state
                    emphasis: {
                        itemStyle: {
                            color: 'rgba(168, 197, 218, 0.8)'
                        }
                    }
                }
            ]
        };

        chartInstanceRef.current.setOption(option);

        // Make Chart Responsive
        const handleResize = () => {
            chartInstanceRef.current?.resize();
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            chartInstanceRef.current?.dispose();
        };
    }, []);

    return (
        <div 
            ref={chartRef} 
            className="w-full h-[300px]"
        />
    );
}