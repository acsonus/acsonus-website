import React, { useMemo } from 'react';
import { 
  Chart, 
  ChartCanvas, 
  CandlestickSeries, 
  LineSeries,
  XAxis,
  YAxis,
  CrossHairCursor,
  MouseCoordinateX,
  MouseCoordinateY,
  HoverTooltip,
  discontinuousTimeScaleProviderBuilder 
} from 'react-financial-charts';
import { format } from 'd3-format';
import { timeFormat } from 'd3-time-format';

interface ChartData {
  date: Date;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

interface Indicator {
  id: string;
  name: string;
  enabled: boolean;
  params: { [key: string]: number };
  color?: string;
  data?: any;
}

interface HeikenAshiChartProps {
  data: ChartData[];
  indicators: Indicator[];
  width?: number;
  height?: number;
}

export const HeikenAshiChart: React.FC<HeikenAshiChartProps> = ({
  data,
  indicators,
  width = 800,
  height = 400,
}) => {
  const { chartData, xScale, xAccessor, displayXAccessor } = useMemo(() => {
    if (!data || data.length === 0) {
      return { chartData: [], xScale: null, xAccessor: null, displayXAccessor: null };
    }

    // Merge indicator data into chart data
    let enrichedData = data.map((d, i) => {
      const enriched: any = { ...d };
      
      // Add indicator values to each data point
      indicators.filter(ind => ind.enabled && ind.data).forEach(indicator => {
        if (indicator.data.type === 'line' && indicator.data.values) {
          enriched[`indicator_${indicator.id}`] = indicator.data.values[i];
        } else if (indicator.data.type === 'bands') {
          enriched[`bb_top_${indicator.id}`] = indicator.data.upper[i];
          enriched[`bb_middle_${indicator.id}`] = indicator.data.middle[i];
          enriched[`bb_bottom_${indicator.id}`] = indicator.data.lower[i];
        }
      });
      
      return enriched;
    });

    const ScaleProvider = discontinuousTimeScaleProviderBuilder().inputDateAccessor(
      (d: ChartData) => d.date
    );
    const { data: scaledData, xScale: scale, xAccessor: accessor, displayXAccessor: displayAccessor } = ScaleProvider(enrichedData);

    return {
      chartData: scaledData,
      xScale: scale,
      xAccessor: accessor,
      displayXAccessor: displayAccessor,
    };
  }, [data, indicators]);

  if (!chartData || chartData.length === 0 || !xScale || !xAccessor || !displayXAccessor) {
    return (
      <div style={{ 
        width: '100%', 
        height: height, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '8px',
        color: 'white'
      }}>
        <p>No chart data available</p>
      </div>
    );
  }

  const margin = { left: 50, right: 50, top: 10, bottom: 30 };
  const gridHeight = height - margin.top - margin.bottom;

  const yExtents = (d: ChartData) => [d.high, d.low];
  const priceFormat = format('.2f');
  const timeDisplayFormat = timeFormat('%Y-%m-%d %H:%M');
  const dateTimeFormat = timeFormat('%H:%M');

  // Calculate indicator lines
  const enabledIndicators = indicators.filter(ind => ind.enabled && ind.data);

  return (
    <div style={{ 
      width: '100%', 
      height: '100%',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '8px',
      padding: '10px',
      overflow: 'hidden'
    }}>
      <ChartCanvas
        height={height}
        ratio={1}
        width={width}
        margin={margin}
        data={chartData}
        displayXAccessor={displayXAccessor}
        seriesName="HeikenAshi"
        xScale={xScale}
        xAccessor={xAccessor}
        xExtents={[xAccessor(chartData[Math.max(0, chartData.length - 50)]), xAccessor(chartData[chartData.length - 1])]}
      >
        <Chart id={1} height={gridHeight} yExtents={yExtents}>
          <XAxis
            showGridLines
            gridLinesStrokeStyle="rgba(255,255,255,0.2)"
            strokeStyle="rgba(255,255,255,0.5)"
            fontFamily="Arial"
            fontSize={12}
            tickLabelFill="rgba(255,255,255,0.9)"
          />
          <YAxis
            showGridLines
            gridLinesStrokeStyle="rgba(255,255,255,0.2)"
            strokeStyle="rgba(255,255,255,0.5)"
            tickFormat={priceFormat}
            fontFamily="Arial"
            fontSize={12}
            tickLabelFill="rgba(255,255,255,0.9)"
          />
          
          <CandlestickSeries
            fill={(d: ChartData) => (d.close > d.open ? '#26a69a' : '#ef5350')}
            stroke={(d: ChartData) => (d.close > d.open ? '#26a69a' : '#ef5350')}
            wickStroke={(d: ChartData) => (d.close > d.open ? '#26a69a' : '#ef5350')}
            width={5}
          />

          {/* Render indicator lines */}
          {enabledIndicators.map((indicator, idx) => {
            const defaultColors = ['#FFA500', '#00CED1', '#FF69B4', '#32CD32', '#FFD700'];
            const color = indicator.color || defaultColors[idx % defaultColors.length];

            if (indicator.data && indicator.data.type === 'line' && indicator.data.values) {
              return (
                <LineSeries
                  key={indicator.id}
                  yAccessor={(d: any) => d[`indicator_${indicator.id}`]}
                  strokeStyle={color}
                  strokeWidth={2}
                />
              );
            }

            if (indicator.data && indicator.data.type === 'bands') {
              return (
                <React.Fragment key={indicator.id}>
                  <LineSeries
                    yAccessor={(d: any) => d[`bb_top_${indicator.id}`]}
                    strokeStyle={color}
                    strokeWidth={1.5}
                    strokeDasharray="Dash"
                  />
                  <LineSeries
                    yAccessor={(d: any) => d[`bb_middle_${indicator.id}`]}
                    strokeStyle={color}
                    strokeWidth={2}
                  />
                  <LineSeries
                    yAccessor={(d: any) => d[`bb_bottom_${indicator.id}`]}
                    strokeStyle={color}
                    strokeWidth={1.5}
                    strokeDasharray="Dash"
                  />
                </React.Fragment>
              );
            }

            return null;
          })}
          
          <CrossHairCursor 
            strokeStyle="rgba(255, 255, 255, 0.8)"
            strokeDasharray="Solid"
          />
          
          <MouseCoordinateX
            at="bottom"
            orient="bottom"
            displayFormat={dateTimeFormat}
            rectWidth={60}
            fill="rgba(0, 0, 0, 0.7)"
            textFill="rgba(255, 255, 255, 0.9)"
          />
          
          <MouseCoordinateY
            at="right"
            orient="right"
            displayFormat={priceFormat}
            rectWidth={60}
            fill="rgba(0, 0, 0, 0.7)"
            textFill="rgba(255, 255, 255, 0.9)"
          />
          
          <HoverTooltip
            yAccessor={(d: ChartData) => d.close}
            tooltip={{
              content: (data: any) => {
                if (!data || !data.currentItem) return { x: '', y: [] };
                
                const currentItem = data.currentItem;
                const yData: { label: string; value?: string; stroke?: string }[] = [
                  { 
                    label: 'Time', 
                    value: timeDisplayFormat(currentItem.date),
                    stroke: '#ffffff'
                  },
                  { 
                    label: 'Open', 
                    value: `$${currentItem.open.toFixed(2)}`,
                    stroke: '#FFA500'
                  },
                  { 
                    label: 'High', 
                    value: `$${currentItem.high.toFixed(2)}`,
                    stroke: '#32CD32'
                  },
                  { 
                    label: 'Low', 
                    value: `$${currentItem.low.toFixed(2)}`,
                    stroke: '#FF6347'
                  },
                  { 
                    label: 'Close', 
                    value: `$${currentItem.close.toFixed(2)}`,
                    stroke: currentItem.close > currentItem.open ? '#26a69a' : '#ef5350'
                  }
                ];
                
                // Add indicator values
                enabledIndicators.forEach((indicator) => {
                  if (indicator.data && indicator.data.type === 'line') {
                    const value = currentItem[`indicator_${indicator.id}`];
                    if (value !== undefined && !isNaN(value)) {
                      yData.push({
                        label: indicator.name,
                        value: value.toFixed(2),
                        stroke: '#00CED1'
                      });
                    }
                  }
                });
                
                return {
                  x: timeDisplayFormat(currentItem.date),
                  y: yData
                };
              }
            }}
            fontSize={12}
          />
        </Chart>
      </ChartCanvas>
    </div>
  );
};

export default HeikenAshiChart;
