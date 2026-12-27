

// import React from 'react';
// import './HistoricalData.css';

// function HistoricalData({
//   company,
//   period,
//   onPeriodChange,
//   historicalData,
//   loading,
//   error,
//   financialData,
//   financialLoading,
//   financialError,
//   onBack,
//   onRiskAnalysis,
//   onTechnicalAnalysis,
//     onNewsAnalysis,
//     onFundamentalAnalysis,
// onSupervisorResearch
// }) {

//   // Format financial values
//   const formatValue = (value) => {

//     if (value === null || value === undefined || value === '') {
//       return 'N/A';
//     }

//     if (typeof value === 'number') {
//       return value.toLocaleString('en-IN', {
//         maximumFractionDigits: 2
//       });
//     }

//     return String(value);
//   };

//   // Display financial statements
//   const renderStatement = (title, statement) => {

//     if (!statement || !statement.success || !statement.data) {
//       return (
//         <div className="historical-table-section">
//           <h3>{title}</h3>
//           <p>
//             {statement?.message ||
//               'Financial information is unavailable.'}
//           </p>
//         </div>
//       );
//     }

//     const periods = [
//       ...new Set(
//         statement.data.flatMap((item) =>
//           Object.keys(item.values || {})
//         )
//       )
//     ];

//     return (
//       <div className="historical-table-section">

//         <h3>{title}</h3>

//         <p>Total metrics: {statement.total_metrics}</p>

//         {statement.data.length > 0 ? (

//           <div className="historical-table-wrapper">

//             <table>
//               <thead>
//                 <tr>
//                   <th>Financial Metric</th>

//                   {periods.map((period) => (
//                     <th key={period}>{period}</th>
//                   ))}
//                 </tr>
//               </thead>

//               <tbody>
//                 {statement.data.map((item, index) => (
//                   <tr key={index}>
//                     <td>{item.metric}</td>

//                     {periods.map((period) => (
//                       <td key={period}>
//                         {formatValue(item.values?.[period])}
//                       </td>
//                     ))}
//                   </tr>
//                 ))}
//               </tbody>
//             </table>

//           </div>

//         ) : (
//           <p>No financial metrics available.</p>
//         )}

//       </div>
//     );
//   };

//   const profile = financialData?.company_profile?.data;

//   const stockRecords = Array.isArray(historicalData)
//     ? historicalData
//     : [];

//   return (

//     <div className="historical-container">

//       {/* TOP ACTIONS */}

//       <div className="historical-top-actions">

//         <button className="back-button" onClick={onBack}>
//           ← Back to Search
//         </button>

//         <div className="historical-analysis-buttons">

//           <button
//             className="analyze-risk-button"
//             onClick={onRiskAnalysis}
//             disabled={!company?.symbol}
//           >
//             Analyze Risk →
//           </button>

//           <button
//             className="analyze-technical-button"
//             onClick={onTechnicalAnalysis}
//             disabled={!company?.yahooTicker}
//           >
//             Technical Analysis →
//           </button>
//           <button
//   className="analyze-news-button"
//   onClick={onNewsAnalysis}
//   disabled={!company?.symbol}
// >
//   News Analysis →
// </button>
// <button
//   className="analyze-fundamental-button"
//   onClick={onFundamentalAnalysis}
//   disabled={!company?.yahooTicker}
// >
//   Fundamental Analysis →
// </button>
// <button
//   className="analyze-supervisor-button"
//   onClick={onSupervisorResearch}
//   disabled={!company?.symbol}
// >
//   Supervisor Research →
// </button>

//         </div>

//       </div>

//       {/* COMPANY HEADER */}

//       <div className="historical-header">

//         <h2>{company?.name || 'Company'}</h2>

//         <p>
//           {company?.exchange || 'N/A'} ·{' '}
//           {company?.symbol || company?.yahooTicker || 'N/A'}
//         </p>

//       </div>

//       {/* PERIOD SELECTION */}

//       <div className="period-selection">

//         <label>Select Historical Period</label>

//         <select
//           value={period}
//           onChange={(e) => onPeriodChange(e.target.value)}
//         >
//           <option value="1mo">1 Month</option>
//           <option value="3mo">3 Months</option>
//           <option value="6mo">6 Months</option>
//           <option value="1y">1 Year</option>
//           <option value="2y">2 Years</option>
//           <option value="5y">5 Years</option>
//         </select>

//       </div>

//       {/* HISTORICAL STOCK DATA */}

//       {loading && (
//         <p>Loading historical stock data...</p>
//       )}

//       {error && (
//         <p className="historical-error">{error}</p>
//       )}

//       {!loading && !error && stockRecords.length > 0 && (

//         <div className="historical-table-section">

//           <h3>Historical OHLCV & Technical Indicators</h3>

//           <p>Total records: {stockRecords.length}</p>

//           <p>
//             Displaying latest {Math.min(stockRecords.length, 7)} records
//           </p>

//           <div className="historical-table-wrapper">

//             <table>
//               <thead>
//                 <tr>
//                   <th>Date</th>
//                   <th>Open</th>
//                   <th>High</th>
//                   <th>Low</th>
//                   <th>Close</th>
//                   <th>Volume</th>
//                   <th>SMA 20</th>
//                   <th>EMA 12</th>
//                   <th>RSI 14</th>
//                   <th>MACD</th>
//                 </tr>
//               </thead>

//               <tbody>
//                 {stockRecords
//                   .slice(-7)
//                   .reverse()
//                   .map((item, index) => (

//                     <tr key={item.Date || index}>
//                       <td>{item.Date}</td>

//                       <td>{formatValue(item.Open)}</td>
//                       <td>{formatValue(item.High)}</td>
//                       <td>{formatValue(item.Low)}</td>
//                       <td>{formatValue(item.Close)}</td>
//                       <td>{formatValue(item.Volume)}</td>

//                       <td>{formatValue(item.SMA_20)}</td>
//                       <td>{formatValue(item.EMA_12)}</td>
//                       <td>{formatValue(item.RSI_14)}</td>
//                       <td>{formatValue(item.MACD)}</td>
//                     </tr>

//                   ))}
//               </tbody>
//             </table>

//           </div>

//         </div>

//       )}

//       {!loading && !error && stockRecords.length === 0 && (
//         <p>No historical data available.</p>
//       )}

//       {/* COMPANY FINANCIAL INFORMATION */}

//       <div className="financial-information">

//         <h2>Company Financial Information</h2>

//         {financialLoading && (
//           <p>Loading company financial information...</p>
//         )}

//         {financialError && (
//           <p className="historical-error">
//             {financialError}
//           </p>
//         )}

//         {!financialLoading && !financialError && financialData && (

//           <>

//             {/* COMPANY PROFILE */}

//             <div className="historical-table-section">

//               <h3>Company Profile</h3>

//               {financialData.company_profile?.success && profile ? (

//                 <div className="historical-table-wrapper">

//                   <table>
//                     <tbody>
//                       {Object.entries(profile).map(([key, value]) => (

//                         <tr key={key}>
//                           <td>
//                             <strong>
//                               {key.replaceAll('_', ' ').toUpperCase()}
//                             </strong>
//                           </td>

//                           <td>{formatValue(value)}</td>
//                         </tr>

//                       ))}
//                     </tbody>
//                   </table>

//                 </div>

//               ) : (

//                 <p>
//                   {financialData.company_profile?.message ||
//                     'Company profile information is unavailable.'}
//                 </p>

//               )}

//             </div>

//             {/* INCOME STATEMENT */}

//             {renderStatement(
//               'Income Statement',
//               financialData.financial_statements?.income_statement
//             )}

//             {/* BALANCE SHEET */}

//             {renderStatement(
//               'Balance Sheet',
//               financialData.financial_statements?.balance_sheet
//             )}

//             {/* CASH FLOW STATEMENT */}

//             {renderStatement(
//               'Cash Flow Statement',
//               financialData.financial_statements?.cash_flow_statement
//             )}

//           </>

//         )}

//         {!financialLoading && !financialError && !financialData && (
//           <p>Financial information is not available.</p>
//         )}

//       </div>

//     </div>
//   );
// }

// export default HistoricalData;

import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ReferenceLine
} from 'recharts';

import './HistoricalData.css';
import StockChart from './StockChart';

function HistoricalData({
  company,
  period,
  onPeriodChange,
  historicalData,
  loading,
  error,
  financialData,
  financialLoading,
  financialError,
  onBack,
  onRiskAnalysis,
  onTechnicalAnalysis,
  onNewsAnalysis,
  onFundamentalAnalysis,
  onSupervisorResearch
}) {

  // ==========================================
  // FORMAT VALUES
  // ==========================================

  const formatValue = (value) => {
    if (value === null || value === undefined || value === '') {
      return 'N/A';
    }

    if (typeof value === 'number') {
      return value.toLocaleString('en-IN', {
        maximumFractionDigits: 2
      });
    }

    return String(value);
  };

  const formatChartValue = (value) => {
    if (
      value === null ||
      value === undefined ||
      !Number.isFinite(Number(value))
    ) {
      return 'N/A';
    }

    return Number(value).toLocaleString('en-IN', {
      maximumFractionDigits: 2
    });
  };

  // ==========================================
  // HISTORICAL DATA
  // ==========================================

  const stockRecords = Array.isArray(historicalData)
    ? historicalData
    : [];

  const getNumber = (value) => {
    if (value === null || value === undefined || value === '') {
      return null;
    }

    const number = Number(value);
    return Number.isFinite(number) ? number : null;
  };

  const chartData = stockRecords.map((item) => ({
    date: item.Date
      ? String(item.Date).slice(0, 10)
      : '',

    close: getNumber(item.Close),
    open: getNumber(item.Open),
    high: getNumber(item.High),
    low: getNumber(item.Low),
    volume: getNumber(item.Volume),

    sma20: getNumber(item.SMA_20),
    ema12: getNumber(item.EMA_12),

    rsi: getNumber(item.RSI_14),

    macd: getNumber(item.MACD),

    macdSignal: getNumber(
      item.MACD_Signal ??
      item.MACD_SIGNAL ??
      item.MACD_signal
    ),

    macdHistogram: getNumber(
      item.MACD_Histogram ??
      item.MACD_HISTOGRAM ??
      item.MACD_Hist
    )
  }));

  // ==========================================
  // LATEST AVAILABLE STOCK PRICE
  // ==========================================

  const latestStockRecord = stockRecords.length > 0
    ? stockRecords[stockRecords.length - 1]
    : null;

  const latestPrice = getNumber(latestStockRecord?.Close);

  const currencySymbol = company?.currency === 'INR'
    ? '₹'
    : company?.currency === 'USD'
      ? '$'
      : (company?.currency || '');

  const formattedLatestPrice = latestPrice !== null
    ? `${currencySymbol}${latestPrice.toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })}`
    : 'N/A';

  const hasRsiData = chartData.some(
    (item) => item.rsi !== null
  );

  const hasMacdData = chartData.some(
    (item) => item.macd !== null
  );

  const hasMacdSignal = chartData.some(
    (item) => item.macdSignal !== null
  );

  const hasMacdHistogram = chartData.some(
    (item) => item.macdHistogram !== null
  );

  // ==========================================
  // FINANCIAL STATEMENTS
  // ==========================================

  const renderStatement = (title, statement) => {

    if (!statement || !statement.success || !statement.data) {
      return (
        <div className="historical-table-section">
          <h3>{title}</h3>
          <p>
            {statement?.message ||
              'Financial information is unavailable.'}
          </p>
        </div>
      );
    }

    const periods = [
      ...new Set(
        statement.data.flatMap((item) =>
          Object.keys(item.values || {})
        )
      )
    ];

    return (
      <div className="historical-table-section">
        <h3>{title}</h3>

        <p>Total metrics: {statement.total_metrics}</p>

        {statement.data.length > 0 ? (
          <div className="historical-table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Financial Metric</th>

                  {periods.map((period) => (
                    <th key={period}>{period}</th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {statement.data.map((item, index) => (
                  <tr key={index}>
                    <td>{item.metric}</td>

                    {periods.map((period) => (
                      <td key={period}>
                        {formatValue(item.values?.[period])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>No financial metrics available.</p>
        )}
      </div>
    );
  };

  const profile = financialData?.company_profile?.data;

  // ==========================================
  // CUSTOM CHART TOOLTIP
  // ==========================================

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload || !payload.length) {
      return null;
    }

    return (
      <div className="stock-chart-tooltip">
        <p className="tooltip-date">{label}</p>

        {payload.map((item, index) => (
          <p key={index}>
            <span
              className="tooltip-dot"
              style={{ backgroundColor: item.color }}
            />
            {item.name}: {formatChartValue(item.value)}
          </p>
        ))}
      </div>
    );
  };

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <div className="historical-container">

      {/* TOP ACTIONS */}

      <div className="historical-top-actions">

        <button className="back-button" onClick={onBack}>
          ← Back to Search
        </button>

        <div className="historical-analysis-buttons">

          <button
            className="analyze-risk-button"
            onClick={onRiskAnalysis}
            disabled={!company?.symbol}
          >
            Analyze Risk →
          </button>

          <button
            className="analyze-technical-button"
            onClick={onTechnicalAnalysis}
            disabled={!company?.yahooTicker}
          >
            Technical Analysis →
          </button>

          <button
            className="analyze-news-button"
            onClick={onNewsAnalysis}
            disabled={!company?.symbol}
          >
            News Analysis →
          </button>

          <button
            className="analyze-fundamental-button"
            onClick={onFundamentalAnalysis}
            disabled={!company?.yahooTicker}
          >
            Fundamental Analysis →
          </button>

          <button
            className="analyze-supervisor-button"
            onClick={onSupervisorResearch}
            disabled={!company?.symbol}
          >
            Supervisor Research →
          </button>

        </div>
      </div>

      {/* COMPANY HEADER + LATEST PRICE */}

      <div className="historical-header">

        <h2>{company?.name || 'Company'}</h2>

        <p>
          {company?.exchange || 'N/A'} ·{' '}
          {company?.symbol || company?.yahooTicker || 'N/A'}
        </p>

        <div className="current-price-section">

          <span className="current-price-label">
            Latest Available Price
          </span>

          <h2 className="current-stock-price">
            {loading ? 'Loading...' : formattedLatestPrice}
          </h2>

          {latestStockRecord?.Date && (
            <span className="current-price-date">
              Closing price · {String(latestStockRecord.Date).slice(0, 10)}
            </span>
          )}

        </div>

      </div>

      {/* PERIOD SELECTION */}

      <div className="period-selection">

        <label>Select Historical Period</label>

        <select
          value={period}
          onChange={(e) => onPeriodChange(e.target.value)}
        >
          <option value="1mo">1 Month</option>
          <option value="3mo">3 Months</option>
          <option value="6mo">6 Months</option>
          <option value="1y">1 Year</option>
          <option value="2y">2 Years</option>
          <option value="5y">5 Years</option>
        </select>

      </div>

      {/* HISTORICAL DATA LOADING */}

      {loading && (
        <p>Loading historical stock data...</p>
      )}

      {error && (
        <p className="historical-error">{error}</p>
      )}

      {/* ======================================
          INTERACTIVE CHARTS
      ====================================== */}

      {!loading && !error && stockRecords.length > 0 && (

        <section className="interactive-charts-section">

          <div className="charts-heading">

            <div>
              <h2>Interactive Stock Charts</h2>

              <p>
                Explore stock prices and technical indicators.
                Hover over the charts to view individual values.
              </p>
            </div>

            <span className="chart-period-label">
              {period.toUpperCase()}
            </span>

          </div>

          {/* LIGHTWEIGHT CANDLESTICK + VOLUME CHART */}

          <StockChart data={stockRecords} />

          {/* RSI CHART */}

          <div className="stock-chart-card">

            <div className="stock-chart-heading">
              <div>
                <h3>RSI Indicator (14)</h3>

                <p>
                  Relative Strength Index · Overbought and oversold levels
                </p>
              </div>
            </div>

            {hasRsiData ? (
              <div className="stock-chart-container">

                <ResponsiveContainer width="100%" height={280}>
                  <LineChart
                    data={chartData}
                    margin={{
                      top: 15,
                      right: 25,
                      left: 10,
                      bottom: 10
                    }}
                  >

                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#29364b"
                    />

                    <XAxis
                      dataKey="date"
                      stroke="#aab7ca"
                      tick={{ fontSize: 11 }}
                      minTickGap={30}
                    />

                    <YAxis
                      domain={[0, 100]}
                      ticks={[0, 30, 50, 70, 100]}
                      stroke="#aab7ca"
                    />

                    <Tooltip content={<CustomTooltip />} />

                    <Legend />

                    <ReferenceLine
                      y={70}
                      stroke="#ff6868"
                      strokeDasharray="5 5"
                      label={{
                        value: 'Overbought 70',
                        fill: '#ff8888',
                        position: 'insideTopRight'
                      }}
                    />

                    <ReferenceLine
                      y={30}
                      stroke="#28c995"
                      strokeDasharray="5 5"
                      label={{
                        value: 'Oversold 30',
                        fill: '#28c995',
                        position: 'insideBottomRight'
                      }}
                    />

                    <Line
                      type="monotone"
                      dataKey="rsi"
                      name="RSI 14"
                      stroke="#b58aff"
                      strokeWidth={2.5}
                      dot={false}
                      activeDot={{ r: 5 }}
                      connectNulls
                    />

                  </LineChart>
                </ResponsiveContainer>

              </div>
            ) : (
              <p className="chart-no-data">
                RSI data is unavailable for this period.
              </p>
            )}

          </div>

          {/* MACD CHART */}

          <div className="stock-chart-card">

            <div className="stock-chart-heading">
              <div>
                <h3>MACD Indicator</h3>

                <p>
                  Moving Average Convergence Divergence
                </p>
              </div>
            </div>

            {hasMacdData ? (
              <div className="stock-chart-container">

                <ResponsiveContainer width="100%" height={280}>
                  <LineChart
                    data={chartData}
                    margin={{
                      top: 15,
                      right: 25,
                      left: 10,
                      bottom: 10
                    }}
                  >

                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#29364b"
                    />

                    <XAxis
                      dataKey="date"
                      stroke="#aab7ca"
                      tick={{ fontSize: 11 }}
                      minTickGap={30}
                    />

                    <YAxis stroke="#aab7ca" />

                    <Tooltip content={<CustomTooltip />} />

                    <Legend />

                    <ReferenceLine
                      y={0}
                      stroke="#8b99ad"
                      strokeDasharray="4 4"
                    />

                    <Line
                      type="monotone"
                      dataKey="macd"
                      name="MACD"
                      stroke="#2693ff"
                      strokeWidth={2.5}
                      dot={false}
                      connectNulls
                    />

                    {hasMacdSignal && (
                      <Line
                        type="monotone"
                        dataKey="macdSignal"
                        name="Signal Line"
                        stroke="#f5a623"
                        strokeWidth={2}
                        dot={false}
                        connectNulls
                      />
                    )}

                  </LineChart>
                </ResponsiveContainer>

                {hasMacdHistogram && (
                  <ResponsiveContainer width="100%" height={180}>

                    <BarChart data={chartData}>

                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#29364b"
                      />

                      <XAxis
                        dataKey="date"
                        stroke="#aab7ca"
                        tick={{ fontSize: 11 }}
                        minTickGap={30}
                      />

                      <YAxis stroke="#aab7ca" />

                      <Tooltip content={<CustomTooltip />} />

                      <ReferenceLine y={0} stroke="#8b99ad" />

                      <Bar
                        dataKey="macdHistogram"
                        name="MACD Histogram"
                        fill="#2693ff"
                      />

                    </BarChart>

                  </ResponsiveContainer>
                )}

              </div>
            ) : (
              <p className="chart-no-data">
                MACD data is unavailable for this period.
              </p>
            )}

          </div>

        </section>
      )}

      {/* HISTORICAL STOCK DATA TABLE */}

      {!loading && !error && stockRecords.length > 0 && (

        <div className="historical-table-section">

          <h3>Historical OHLCV & Technical Indicators</h3>

          <p>Total records: {stockRecords.length}</p>

          <p>
            Displaying latest {Math.min(stockRecords.length, 7)} records
          </p>

          <div className="historical-table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>Date</th>
                  <th>Open</th>
                  <th>High</th>
                  <th>Low</th>
                  <th>Close</th>
                  <th>Volume</th>
                  <th>SMA 20</th>
                  <th>EMA 12</th>
                  <th>RSI 14</th>
                  <th>MACD</th>
                </tr>
              </thead>

              <tbody>
                {stockRecords
                  .slice(-7)
                  .reverse()
                  .map((item, index) => (

                    <tr key={item.Date || index}>
                      <td>{item.Date}</td>
                      <td>{formatValue(item.Open)}</td>
                      <td>{formatValue(item.High)}</td>
                      <td>{formatValue(item.Low)}</td>
                      <td>{formatValue(item.Close)}</td>
                      <td>{formatValue(item.Volume)}</td>
                      <td>{formatValue(item.SMA_20)}</td>
                      <td>{formatValue(item.EMA_12)}</td>
                      <td>{formatValue(item.RSI_14)}</td>
                      <td>{formatValue(item.MACD)}</td>
                    </tr>

                  ))}
              </tbody>

            </table>

          </div>

        </div>
      )}

      {!loading && !error && stockRecords.length === 0 && (
        <p>No historical data available.</p>
      )}

      {/* COMPANY FINANCIAL INFORMATION */}

      <div className="financial-information">

        <h2>Company Financial Information</h2>

        {financialLoading && (
          <p>Loading company financial information...</p>
        )}

        {financialError && (
          <p className="historical-error">
            {financialError}
          </p>
        )}

        {!financialLoading && !financialError && financialData && (

          <>

            {/* COMPANY PROFILE */}

            <div className="historical-table-section">

              <h3>Company Profile</h3>

              {financialData.company_profile?.success && profile ? (

                <div className="historical-table-wrapper">

                  <table>
                    <tbody>
                      {Object.entries(profile).map(([key, value]) => (

                        <tr key={key}>
                          <td>
                            <strong>
                              {key.replaceAll('_', ' ').toUpperCase()}
                            </strong>
                          </td>

                          <td>{formatValue(value)}</td>
                        </tr>

                      ))}
                    </tbody>
                  </table>
                </div>

              ) : (

                <p>
                  {financialData.company_profile?.message ||
                    'Company profile information is unavailable.'}
                </p>

              )}

            </div>

            {/* INCOME STATEMENT */}

            {renderStatement(
              'Income Statement',
              financialData.financial_statements?.income_statement
            )}

            {/* BALANCE SHEET */}

            {renderStatement(
              'Balance Sheet',
              financialData.financial_statements?.balance_sheet
            )}

            {/* CASH FLOW STATEMENT */}

            {renderStatement(
              'Cash Flow Statement',
              financialData.financial_statements?.cash_flow_statement
            )}

          </>

        )}

        {!financialLoading && !financialError && !financialData && (
          <p>Financial information is not available.</p>
        )}

      </div>

    </div>
  );
}

export default HistoricalData;
