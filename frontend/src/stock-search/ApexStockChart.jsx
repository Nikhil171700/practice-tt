
import React, { useMemo } from 'react';
import ApexCharts from 'apexcharts';
import ApexStock from 'react-apexstock';
import './apexstock.css'

function ApexStockChart({ data = [], company }) {

  // Convert our API data into ApexStock format
  const candles = useMemo(() => {
    return data
      .map((item) => {
        const date = item.Date ?? item.date;

        return {
          x: String(date ?? '').slice(0, 10),
          y: [
            Number(item.Open ?? item.open),
            Number(item.High ?? item.high),
            Number(item.Low ?? item.low),
            Number(item.Close ?? item.close)
          ],
          v: Number(item.Volume ?? item.volume ?? 0)
        };
      })
      .filter((item) =>
        /^\d{4}-\d{2}-\d{2}$/.test(item.x) &&
        item.y.every(Number.isFinite)
      )
      .sort((a, b) => a.x.localeCompare(b.x));
  }, [data]);

  // Chart configuration
  const options = useMemo(() => ({
    chart: {
      height: 600
    },
    theme: {
      mode: 'dark'
    }
  }), []);

  // Chart series
  const series = useMemo(() => [
    {
      name: company?.name || 'Stock Price',
      data: candles
    }
  ], [candles, company]);

  if (!candles.length) {
    return <p>No historical chart data available.</p>;
  }

 return (
  <div className="apex-stock-wrapper">
    <div className="apex-stock-header">
      <div>
        <h3>{company?.name || 'Stock'} – Advanced Chart</h3>
        <p>Candlestick price movement and market volume</p>
      </div>
      <span className="apex-stock-badge">APEXSTOCK</span>
    </div>

    <div className="apex-stock-chart">
      <ApexStock
        options={options}
        series={series}
        apexCharts={ApexCharts}
        style={{ width: '100%' }}
      />
    </div>
  </div>
);
}

export default ApexStockChart;
