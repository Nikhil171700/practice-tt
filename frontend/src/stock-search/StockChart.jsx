
import React, { useEffect, useRef, useState } from 'react';

import {
  createChart,
  CandlestickSeries,
  LineSeries,
  HistogramSeries,
  ColorType
} from 'lightweight-charts';

function StockChart({ data }) {
  const chartContainerRef = useRef(null);

  const chartRef = useRef(null);
  const seriesRef = useRef({});

  const [showEMA, setShowEMA] = useState(false);
  const [showSMA, setShowSMA] = useState(false);
  const [showClose, setShowClose] = useState(false);
  const [showVolume, setShowVolume] = useState(true);

  // Create chart only when historical data changes
  useEffect(() => {
    if (!chartContainerRef.current || !data?.length) return;

    const container = chartContainerRef.current;

    // Prepare stock records
    const records = data
      .map(item => {
        const rawDate = item.Date ?? item.date;

        const date = String(rawDate ?? '').slice(0, 10);

        return {
          date,
          open: Number(item.Open ?? item.open),
          high: Number(item.High ?? item.high),
          low: Number(item.Low ?? item.low),
          close: Number(item.Close ?? item.close),
          volume: Number(item.Volume ?? item.volume ?? 0),
          ema: Number(item.EMA_12 ?? item.ema_12),
          sma: Number(item.SMA_20 ?? item.sma_20)
        };
      })
      .filter(item =>
        /^\d{4}-\d{2}-\d{2}$/.test(item.date) &&
        [
          item.open,
          item.high,
          item.low,
          item.close
        ].every(Number.isFinite)
      )
      .sort((a, b) => a.date.localeCompare(b.date));

    // Remove duplicate dates
    const uniqueRecords = Array.from(
      new Map(records.map(item => [item.date, item])).values()
    );

    if (!uniqueRecords.length) return;

    const chart = createChart(container, {
      width: container.clientWidth,
      height: 500,

      layout: {
        background: {
          type: ColorType.Solid,
          color: '#111827'
        },
        textColor: '#cbd5e1',
        fontSize: 12,
        fontFamily: 'Arial'
      },

      grid: {
        vertLines: { color: '#263449' },
        horzLines: { color: '#263449' }
      },

      crosshair: {
        mode: 0,
        vertLine: {
          color: '#94a3b8',
          width: 1,
          style: 2,
          labelBackgroundColor: '#334155'
        },
        horzLine: {
          color: '#94a3b8',
          width: 1,
          style: 2,
          labelBackgroundColor: '#334155'
        }
      },

      rightPriceScale: {
        borderColor: '#475569',
        scaleMargins: {
          top: 0.08,
          bottom: 0.08
        }
      },

      timeScale: {
        borderColor: '#475569',
        timeVisible: false,
        secondsVisible: false,
        rightOffset: 5,
        barSpacing: 10,
        minBarSpacing: 4,
        fixLeftEdge: false,
        lockVisibleTimeRangeOnResize: true,

        tickMarkFormatter: (time) => {
          let year;
          let month;
          let day;

          // Lightweight Charts BusinessDay format
          if (typeof time === 'object') {
            year = time.year;
            month = time.month;
            day = time.day;
          }

          // Unix timestamp format
          else if (typeof time === 'number') {
            const date = new Date(time * 1000);

            year = date.getUTCFullYear();
            month = date.getUTCMonth() + 1;
            day = date.getUTCDate();
          }

          // String date format
          else if (typeof time === 'string') {
            const parts = time.split('-');

            year = Number(parts[0]);
            month = Number(parts[1]);
            day = Number(parts[2]);
          }

          if (!year || !month || !day) return '';

          const date = new Date(
            Date.UTC(year, month - 1, day)
          );

          return date.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            timeZone: 'UTC'
          });
        }
      },

      handleScroll: {
        mouseWheel: true,
        pressedMouseMove: true,
        horzTouchDrag: true
      },

      handleScale: {
        mouseWheel: true,
        pinch: true,
        axisPressedMouseMove: true
      }
    });

    chartRef.current = chart;

    // Candlestick series
    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: '#22c55e',
      downColor: '#ef4444',
      borderUpColor: '#22c55e',
      borderDownColor: '#ef4444',
      wickUpColor: '#22c55e',
      wickDownColor: '#ef4444',
      priceLineVisible: false,
      lastValueVisible: false
    });

    candleSeries.setData(
      uniqueRecords.map(item => ({
        time: item.date,
        open: item.open,
        high: item.high,
        low: item.low,
        close: item.close
      }))
    );

    // Closing price line
    const closeSeries = chart.addSeries(LineSeries, {
      color: '#38bdf8',
      lineWidth: 2,
      title: 'Closing Price',
      visible: false,
      priceLineVisible: false,
      lastValueVisible: false
    });

    closeSeries.setData(
      uniqueRecords.map(item => ({
        time: item.date,
        value: item.close
      }))
    );

    // EMA 12
    const emaSeries = chart.addSeries(LineSeries, {
      color: '#c084fc',
      lineWidth: 2,
      title: 'EMA 12',
      visible: false,
      priceLineVisible: false,
      lastValueVisible: false
    });

    emaSeries.setData(
      uniqueRecords
        .filter(item => Number.isFinite(item.ema))
        .map(item => ({
          time: item.date,
          value: item.ema
        }))
    );

    // SMA 20
    const smaSeries = chart.addSeries(LineSeries, {
      color: '#fbbf24',
      lineWidth: 2,
      title: 'SMA 20',
      visible: false,
      priceLineVisible: false,
      lastValueVisible: false
    });

    smaSeries.setData(
      uniqueRecords
        .filter(item => Number.isFinite(item.sma))
        .map(item => ({
          time: item.date,
          value: item.sma
        }))
    );

    // Separate volume pane
    chart.addPane();

    const volumeSeries = chart.addSeries(
      HistogramSeries,
      {
        priceFormat: { type: 'volume' },
        priceScaleId: '',
        title: 'Trading Volume',
        lastValueVisible: false,
        priceLineVisible: false
      },
      1
    );

    volumeSeries.setData(
      uniqueRecords
        .filter(item => Number.isFinite(item.volume))
        .map(item => ({
          time: item.date,
          value: item.volume,
          color: item.close >= item.open
            ? 'rgba(34, 197, 94, 0.65)'
            : 'rgba(239, 68, 68, 0.65)'
        }))
    );

    const panes = chart.panes();

    if (panes.length > 1) {
      panes[1].setHeight(105);
    }

    // Save series references for indicator toggles
    seriesRef.current = {
      emaSeries,
      smaSeries,
      closeSeries,
      volumeSeries
    };
console.log("Total Indian stock records:", uniqueRecords.length);
console.log("First record:", uniqueRecords[0]);
console.log("Last record:", uniqueRecords[uniqueRecords.length - 1]);
    chart.timeScale().fitContent();

    // Responsive resizing
    const resizeObserver = new ResizeObserver(entries => {
      if (entries.length && chartRef.current) {
        chartRef.current.applyOptions({
          width: entries[0].contentRect.width
        });
      }
    });

    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      chart.remove();

      chartRef.current = null;
      seriesRef.current = {};
    };

  }, [data]);

  // Toggle indicators without recreating the chart
  useEffect(() => {
    const {
      emaSeries,
      smaSeries,
      closeSeries,
      volumeSeries
    } = seriesRef.current;

    if (emaSeries) {
      emaSeries.applyOptions({ visible: showEMA });
    }

    if (smaSeries) {
      smaSeries.applyOptions({ visible: showSMA });
    }

    if (closeSeries) {
      closeSeries.applyOptions({ visible: showClose });
    }

    if (volumeSeries) {
      volumeSeries.applyOptions({ visible: showVolume });
    }

  }, [showEMA, showSMA, showClose, showVolume]);

  return (
    <div className="stock-chart-card">

      <div className="stock-chart-heading">
        <div>
          <h3>Stock Price Analysis</h3>
          <p>
            Interactive candlestick chart with technical indicators
          </p>
        </div>
      </div>

      <div className="stock-chart-layout">

        <div
          ref={chartContainerRef}
          className="combined-stock-chart"
        />

        <div className="chart-indicator-panel">

          <h4>Indicators</h4>

          <button
            type="button"
            className={`indicator-button ${showEMA ? 'active ema-active' : ''}`}
            onClick={() => setShowEMA(value => !value)}
          >
            <span className="indicator-dot ema-dot" />
            EMA 12
            <span>{showEMA ? 'ON' : 'OFF'}</span>
          </button>

          <button
            type="button"
            className={`indicator-button ${showSMA ? 'active sma-active' : ''}`}
            onClick={() => setShowSMA(value => !value)}
          >
            <span className="indicator-dot sma-dot" />
            SMA 20
            <span>{showSMA ? 'ON' : 'OFF'}</span>
          </button>

          <button
            type="button"
            className={`indicator-button ${showClose ? 'active close-active' : ''}`}
            onClick={() => setShowClose(value => !value)}
          >
            <span className="indicator-dot close-dot" />
            Close Line
            <span>{showClose ? 'ON' : 'OFF'}</span>
          </button>

          <button
            type="button"
            className={`indicator-button ${showVolume ? 'active volume-active' : ''}`}
            onClick={() => setShowVolume(value => !value)}
          >
            <span className="indicator-dot volume-dot" />
            Volume
            <span>{showVolume ? 'ON' : 'OFF'}</span>
          </button>

          <div className="indicator-note">
            Click an indicator to show or hide it.
          </div>

        </div>

      </div>

      <div className="chart-legend">
        <span><i className="legend-green" /> Bullish</span>
        <span><i className="legend-red" /> Bearish</span>
        {showEMA && <span><i className="legend-purple" /> EMA 12</span>}
        {showSMA && <span><i className="legend-orange" /> SMA 20</span>}
        {showClose && <span><i className="legend-blue" /> Closing Price</span>}
      </div>

    </div>
  );
}

export default StockChart;
