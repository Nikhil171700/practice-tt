// // import { useState } from "react";
// // import "./SupervisorResearch.css";

// // const API_BASE_URL =
// //   import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

// // const AGENTS = [
// //   {
// //     key: "fundamental",
// //     title: "Fundamental Analysis",
// //     description: "Company financials and business performance",
// //   },
// //   {
// //     key: "technical",
// //     title: "Technical Analysis",
// //     description: "Price trends and technical indicators",
// //   },
// //   {
// //     key: "news",
// //     title: "News & Sentiment",
// //     description: "Recent news and market sentiment",
// //   },
// //   {
// //     key: "risk",
// //     title: "Risk Analysis",
// //     description: "Potential risks and risk assessment",
// //   },
// // ];

// // function formatLabel(value) {
// //   return String(value)
// //     .replaceAll("_", " ")
// //     .replace(/\b\w/g, (letter) => letter.toUpperCase());
// // }

// // function isEmpty(value) {
// //   return (
// //     value === null ||
// //     value === undefined ||
// //     value === "" ||
// //     (Array.isArray(value) && value.length === 0)
// //   );
// // }

// // function readable(value) {
// //   if (isEmpty(value)) return "Not available";
// //   if (typeof value === "string") return value;
// //   return JSON.stringify(value, null, 2);
// // }

// // // Displays nested objects and arrays as readable sections.
// // function ReadableData({ value, depth = 0 }) {
// //   if (isEmpty(value)) {
// //     return <p className="supervisor-no-data">Not available</p>;
// //   }

// //   if (typeof value === "boolean") {
// //     return <span>{value ? "Yes" : "No"}</span>;
// //   }

// //   if (typeof value !== "object") {
// //     return <span>{String(value)}</span>;
// //   }

// //   if (Array.isArray(value)) {
// //     if (value.length === 0) {
// //       return <p className="supervisor-no-data">No items available.</p>;
// //     }

// //     const visibleItems = value.slice(0, 5);

// //     return (
// //       <div className="supervisor-readable-list">
// //         {visibleItems.map((item, index) => (
// //           <div className="supervisor-readable-item" key={index}>
// //             {typeof item === "object" && item !== null ? (
// //               <ReadableData value={item} depth={depth + 1} />
// //             ) : (
// //               <p>{String(item)}</p>
// //             )}
// //           </div>
// //         ))}

// //         {value.length > 5 && (
// //           <p className="supervisor-no-data">
// //             {value.length - 5} more items available in the complete report.
// //           </p>
// //         )}
// //       </div>
// //     );
// //   }

// //   const entries = Object.entries(value).filter(
// //     ([, item]) => item !== null && item !== undefined && item !== "",
// //   );

// //   if (entries.length === 0) {
// //     return <p className="supervisor-no-data">No details available.</p>;
// //   }

// //   return (
// //     <div
// //       className={`supervisor-readable-data ${
// //         depth > 0 ? "supervisor-readable-nested" : ""
// //       }`}
// //     >
// //       {entries.map(([key, item]) => (
// //         <div className="supervisor-readable-field" key={key}>
// //           <strong>{formatLabel(key)}</strong>

// //           <div>
// //             {typeof item === "object" ? (
// //               <ReadableData value={item} depth={depth + 1} />
// //             ) : (
// //               <span>
// //                 {typeof item === "boolean"
// //                   ? item
// //                     ? "Yes"
// //                     : "No"
// //                   : String(item)}
// //               </span>
// //             )}
// //           </div>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // }

// // function StatusPill({ status }) {
// //   const normalized = String(status || "not_started").toLowerCase();
// //   const label = normalized.replaceAll("_", " ");

// //   return (
// //     <span className={`supervisor-status status-${normalized}`}>{label}</span>
// //   );
// // }

// // function AgentCard({ agent, result, status, error, attempts }) {
// //   const [expanded, setExpanded] = useState(false);

// //   return (
// //     <article className="supervisor-agent-card">
// //       <div className="supervisor-agent-heading">
// //         <div>
// //           <h3>{agent.title}</h3>
// //           <p>{agent.description}</p>
// //         </div>

// //         <StatusPill status={status} />
// //       </div>

// //       {error && <p className="supervisor-agent-error">{error}</p>}

// //       <div className="supervisor-agent-footer">
// //         <span>Attempts: {attempts ?? "—"}</span>

// //         <button
// //           type="button"
// //           className="supervisor-text-button"
// //           onClick={() => setExpanded((value) => !value)}
// //           disabled={result === null || result === undefined}
// //         >
// //           {expanded ? "Hide details" : "View details"}
// //         </button>
// //       </div>

// //       {expanded && (
// //         <div className="supervisor-agent-details">
// //           <ReadableData value={result} />
// //         </div>
// //       )}
// //     </article>
// //   );
// // }

// // function TechnicalSignals({ signals }) {
// //   if (!signals || Object.keys(signals).length === 0) {
// //     return <p className="supervisor-no-data">Technical signals unavailable.</p>;
// //   }

// //   return (
// //     <div className="supervisor-signals-grid">
// //       {Object.entries(signals).map(([key, signal]) => {
// //         const value =
// //           typeof signal === "object" && signal !== null ? signal.value : signal;

// //         const direction =
// //           typeof signal === "object" && signal !== null ? signal.direction : "";

// //         return (
// //           <div className="supervisor-signal-card" key={key}>
// //             <span>{formatLabel(key)}</span>
// //             <strong>{readable(value)}</strong>
// //             {direction && (
// //               <small className={`signal-${String(direction).toLowerCase()}`}>
// //                 {formatLabel(direction)}
// //               </small>
// //             )}
// //           </div>
// //         );
// //       })}
// //     </div>
// //   );
// // }

// // function OutputValidation({ validation }) {
// //   if (!validation || Object.keys(validation).length === 0) {
// //     return (
// //       <p className="supervisor-no-data">Validation information unavailable.</p>
// //     );
// //   }

// //   return (
// //     <div className="supervisor-validation-list">
// //       {Object.entries(validation).map(([agent, details]) => {
// //         const valid =
// //           typeof details === "object" && details !== null
// //             ? details.valid
// //             : Boolean(details);

// //         const reason =
// //           typeof details === "object" && details !== null ? details.reason : "";

// //         return (
// //           <div className="supervisor-validation-item" key={agent}>
// //             <div>
// //               <strong>{formatLabel(agent)}</strong>
// //               {reason && <p>{reason}</p>}
// //             </div>

// //             <StatusPill status={valid ? "completed" : "failed"} />
// //           </div>
// //         );
// //       })}
// //     </div>
// //   );
// // }

// // export default function SupervisorResearch({ company, onBack }) {
// //   const [period, setPeriod] = useState("1y");
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");
// //   const [research, setResearch] = useState(null);

// //   const marketText = [company?.exchange, company?.region, company?.market]
// //     .filter(Boolean)
// //     .join(" ");

// //   const market = /india|nse|bse|bombay/i.test(marketText) ? "india" : "us";

// //   const runResearch = async (event) => {
// //     event.preventDefault();

// //     setLoading(true);
// //     setError("");
// //     setResearch(null);

// //     const payload = {
// //       company_name: company?.name || company?.company_name || "",
// //       symbol: company?.symbol || company?.yahooTicker || "",
// //       market,
// //       period,
// //     };

// //     if (!payload.company_name || !payload.symbol) {
// //       setError("Company name and stock symbol are required.");
// //       setLoading(false);
// //       return;
// //     }

// //     try {
// //       const response = await fetch(`${API_BASE_URL}/api/research`, {
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //         },
// //         body: JSON.stringify(payload),
// //       });

// //       const data = await response.json().catch(() => ({}));

// //       if (!response.ok) {
// //         const detail =
// //           typeof data.detail === "string"
// //             ? data.detail
// //             : readable(data.detail || data.message);

// //         throw new Error(
// //           detail || `Research request failed (${response.status}).`,
// //         );
// //       }

// //       if (!data.success || !data.research) {
// //         throw new Error(
// //           data.message || "The Supervisor did not return a research report.",
// //         );
// //       }

// //       setResearch(data.research);
// //     } catch (err) {
// //       setError(err.message || "Unable to connect to the research API.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const agentResults = research?.agent_results || {};
// //   const agentStatuses = research?.agent_status || {};
// //   const agentErrors = research?.errors || {};
// //   const attempts = research?.agent_attempts || {};

// //   const visibleErrors = Object.entries(agentErrors).filter(
// //     ([, message]) => message && String(message).trim() !== "",
// //   );

// //   const conflicts = research?.cross_agent_conflicts || [];

// //   return (
// //     <main className="supervisor-page">
// //       <button type="button" className="supervisor-back-button" onClick={onBack}>
// //         ← Back to company
// //       </button>

// //       <header className="supervisor-hero">
// //         <div className="supervisor-eyebrow">MULTI-AGENT ORCHESTRATION</div>

// //         <h1>AI Stock Research Supervisor</h1>

// //         <p>
// //           Run Fundamental, Technical, News and Risk agents together and review
// //           their consolidated research.
// //         </p>
// //       </header>

// //       <section className="supervisor-company-panel">
// //         <div>
// //           <span className="supervisor-label">Selected company</span>
// //           <h2>{company?.name || "Selected company"}</h2>

// //           <p>
// //             {company?.symbol} <span>·</span> {market.toUpperCase()} market
// //           </p>
// //         </div>

// //         <form className="supervisor-run-form" onSubmit={runResearch}>
// //           <label htmlFor="supervisor-period">Analysis period</label>

// //           <select
// //             id="supervisor-period"
// //             value={period}
// //             onChange={(event) => setPeriod(event.target.value)}
// //             disabled={loading}
// //           >
// //             <option value="1mo">1 Month</option>
// //             <option value="3mo">3 Months</option>
// //             <option value="6mo">6 Months</option>
// //             <option value="1y">1 Year</option>
// //             <option value="2y">2 Years</option>
// //             <option value="5y">5 Years</option>
// //           </select>

// //           <button type="submit" disabled={loading}>
// //             {loading
// //               ? "Running agents..."
// //               : research
// //                 ? "Run again"
// //                 : "Run full research"}
// //           </button>
// //         </form>
// //       </section>

// //       {error && (
// //         <div className="supervisor-error-banner" role="alert">
// //           {error}
// //         </div>
// //       )}

// //       {loading && (
// //         <section className="supervisor-loading" aria-live="polite">
// //           <div className="supervisor-spinner" />
// //           <div>
// //             <strong>Supervisor is coordinating the agents</strong>
// //             <p>
// //               Collecting and combining research. This may take a little time.
// //             </p>
// //           </div>
// //         </section>
// //       )}

// //       {!research && !loading && !error && (
// //         <section className="supervisor-empty">
// //           <div className="supervisor-empty-icon">✦</div>
// //           <h2>Ready to start research</h2>
// //           <p>
// //             Select an analysis period and run the Supervisor to receive one
// //             consolidated report.
// //           </p>
// //         </section>
// //       )}

// //       {research && (
// //         <>
// //           <section className="supervisor-summary">
// //             <div>
// //               <span className="supervisor-label">Overall execution</span>

// //               <h2>
// //                 {research.overall_status === "completed"
// //                   ? "Research completed"
// //                   : "Partial research report"}
// //               </h2>

// //               <p>
// //                 {research.completed_agents?.length ?? 0} agents completed
// //                 {research.failed_agents?.length
// //                   ? ` · ${research.failed_agents.length} failed`
// //                   : ""}
// //               </p>
// //             </div>

// //             <StatusPill status={research.overall_status} />
// //           </section>

// //           <section className="supervisor-section">
// //             <div className="supervisor-section-title">
// //               <div>
// //                 <span className="supervisor-label">AGENT BREAKDOWN</span>
// //                 <h2>Specialized agent results</h2>
// //               </div>
// //             </div>

// //             <div className="supervisor-agent-grid">
// //               {AGENTS.map((agent) => (
// //                 <AgentCard
// //                   key={agent.key}
// //                   agent={agent}
// //                   result={agentResults[agent.key]}
// //                   status={agentStatuses[agent.key]}
// //                   error={agentErrors[agent.key]}
// //                   attempts={attempts[agent.key]}
// //                 />
// //               ))}
// //             </div>
// //           </section>

// //           <section className="supervisor-section">
// //             <span className="supervisor-label">SUPERVISOR OUTPUT</span>
// //             <h2>Consolidated findings</h2>

// //             <div className="supervisor-findings-grid">
// //               <div className="supervisor-finding-card">
// //                 <h3>Completed agents</h3>
// //                 <p>
// //                   {research.completed_agents?.length
// //                     ? research.completed_agents.map(formatLabel).join(", ")
// //                     : "None"}
// //                 </p>
// //               </div>

// //               <div className="supervisor-finding-card">
// //                 <h3>Failed agents</h3>
// //                 <p>
// //                   {research.failed_agents?.length
// //                     ? research.failed_agents.map(formatLabel).join(", ")
// //                     : "None"}
// //                 </p>
// //               </div>

// //               <div className="supervisor-finding-card">
// //                 <h3>News sentiment</h3>
// //                 <p className="supervisor-sentiment">
// //                   {readable(research.news_sentiment)}
// //                 </p>
// //               </div>
// //             </div>
// //           </section>

// //           <section className="supervisor-section">
// //             <h2>Technical signals</h2>
// //             <TechnicalSignals signals={research.technical_signals} />
// //           </section>

// //           <section className="supervisor-section">
// //             <h2>Cross-agent observations</h2>

// //             {Array.isArray(conflicts) && conflicts.length === 0 ? (
// //               <p className="supervisor-no-data">
// //                 No cross-agent conflicts identified.
// //               </p>
// //             ) : (
// //               <ReadableData value={conflicts} />
// //             )}
// //           </section>

// //           {research.output_validation && (
// //             <section className="supervisor-section">
// //               <h2>Output validation</h2>
// //               <OutputValidation validation={research.output_validation} />
// //             </section>
// //           )}

// //           {visibleErrors.length > 0 && (
// //             <section className="supervisor-section">
// //               <h2>Agent errors</h2>

// //               <div className="supervisor-error-list">
// //                 {visibleErrors.map(([agent, message]) => (
// //                   <div key={agent}>
// //                     <strong>{formatLabel(agent)}</strong>
// //                     <p>{message}</p>
// //                   </div>
// //                 ))}
// //               </div>
// //             </section>
// //           )}

// //           <details className="supervisor-raw-report">
// //             <summary>View complete consolidated response</summary>

// //             <pre className="supervisor-json-output">{readable(research)}</pre>
// //           </details>

// //           <p className="supervisor-disclaimer">
// //             This report is for research and educational purposes only. It is not
// //             personalized investment advice or a recommendation to buy or sell.
// //           </p>
// //         </>
// //       )}

// //     </main>
// //   );
// // }

// import { useState } from "react";
// import "./SupervisorResearch.css";

// const API_BASE_URL =
//   import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

// const AGENTS = [
//   {
//     key: "fundamental",
//     title: "Fundamental Analysis",
//     description: "Financial statements, company performance and valuation",
//   },
//   {
//     key: "technical",
//     title: "Technical Analysis",
//     description: "Historical prices, indicators and market trends",
//   },
//   {
//     key: "news",
//     title: "News & Sentiment",
//     description: "News events, sentiment and possible market impact",
//   },
//   {
//     key: "risk",
//     title: "Risk Analysis",
//     description: "Volatility, drawdown and financial risks",
//   },
// ];

// function formatLabel(value) {
//   return String(value)
//     .replaceAll("_", " ")
//     .replace(/\b\w/g, (letter) => letter.toUpperCase());
// }

// function isEmpty(value) {
//   return (
//     value === null ||
//     value === undefined ||
//     value === ""
//   );
// }

// function formatValue(value) {
//   if (isEmpty(value)) return "Not available";

//   if (typeof value === "boolean") {
//     return value ? "Yes" : "No";
//   }

//   if (typeof value === "number") {
//     return Number.isFinite(value)
//       ? value.toLocaleString("en-IN", {
//           maximumFractionDigits: 4,
//         })
//       : "Not available";
//   }

//   if (typeof value === "string") return value;

//   return JSON.stringify(value);
// }

// function StatusPill({ status }) {
//   const normalized = String(status || "not_started")
//     .toLowerCase()
//     .replaceAll(" ", "_");

//   return (
//     <span className={`supervisor-status status-${normalized}`}>
//       {formatLabel(normalized)}
//     </span>
//   );
// }

// // Displays arrays of objects as tables.
// function DataTable({ data }) {
//   const [showAll, setShowAll] = useState(false);

//   const columns = [
//     ...new Set(data.flatMap((item) => Object.keys(item))),
//   ];

//   const displayedData = showAll ? data : data.slice(0, 10);

//   return (
//     <div className="supervisor-data-table-wrapper">
//       <table className="supervisor-data-table">
//         <thead>
//           <tr>
//             {columns.map((column) => (
//               <th key={column}>{formatLabel(column)}</th>
//             ))}
//           </tr>
//         </thead>

//         <tbody>
//           {displayedData.map((item, index) => (
//             <tr key={index}>
//               {columns.map((column) => (
//                 <td key={column}>
//                   {typeof item[column] === "object" &&
//                   item[column] !== null
//                     ? JSON.stringify(item[column])
//                     : formatValue(item[column])}
//                 </td>
//               ))}
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {data.length > 10 && (
//         <button
//           type="button"
//           className="supervisor-text-button"
//           onClick={() => setShowAll((previous) => !previous)}
//         >
//           {showAll
//             ? "Show fewer records"
//             : `Show all ${data.length} records`}
//         </button>
//       )}
//     </div>
//   );
// }

// // Generic readable renderer for agent output.
// function DataView({ value, depth = 0 }) {
//   if (isEmpty(value)) {
//     return <p className="supervisor-no-data">Not available</p>;
//   }

//   if (typeof value !== "object") {
//     return <span className="supervisor-data-value">{formatValue(value)}</span>;
//   }

//   if (Array.isArray(value)) {
//     if (value.length === 0) {
//       return <p className="supervisor-no-data">No records available.</p>;
//     }

//     const objectItems = value.filter(
//       (item) =>
//         item !== null &&
//         typeof item === "object" &&
//         !Array.isArray(item)
//     );

//     if (objectItems.length === value.length) {
//       return <DataTable data={value} />;
//     }

//     return (
//       <div className="supervisor-data-list">
//         {value.map((item, index) => (
//           <div className="supervisor-data-list-item" key={index}>
//             {typeof item === "object" && item !== null ? (
//               <DataView value={item} depth={depth + 1} />
//             ) : (
//               formatValue(item)
//             )}
//           </div>
//         ))}
//       </div>
//     );
//   }

//   const entries = Object.entries(value).filter(
//     ([, item]) => item !== null && item !== undefined && item !== ""
//   );

//   if (entries.length === 0) {
//     return <p className="supervisor-no-data">No details available.</p>;
//   }

//   return (
//     <div
//       className={`supervisor-data-grid ${
//         depth > 0 ? "supervisor-data-nested" : ""
//       }`}
//     >
//       {entries.map(([key, item]) => (
//         <div className="supervisor-data-field" key={key}>
//           <strong>{formatLabel(key)}</strong>

//           <div>
//             {typeof item === "object" && item !== null ? (
//               <DataView value={item} depth={depth + 1} />
//             ) : (
//               formatValue(item)
//             )}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// // Individual agent result.
// function AgentCard({
//   agent,
//   result,
//   status,
//   error,
//   attempts,
// }) {
//   const [expanded, setExpanded] = useState(false);

//   return (
//     <article className="supervisor-agent-card">
//       <div className="supervisor-agent-heading">
//         <div>
//           <h3>{agent.title}</h3>
//           <p>{agent.description}</p>
//         </div>

//         <StatusPill status={status} />
//       </div>

//       {error && (
//         <div className="supervisor-agent-error">
//           {error}
//         </div>
//       )}

//       <div className="supervisor-agent-footer">
//         <span>Execution attempts: {attempts ?? "—"}</span>

//         <button
//           type="button"
//           className="supervisor-text-button"
//           onClick={() => setExpanded((previous) => !previous)}
//           disabled={result === null || result === undefined}
//         >
//           {expanded ? "Hide results ↑" : "View results ↓"}
//         </button>
//       </div>

//       {expanded && (
//         <div className="supervisor-agent-details">
//           <DataView value={result} />
//         </div>
//       )}
//     </article>
//   );
// }

// // Technical indicator cards.
// function TechnicalSignals({ signals }) {
//   if (!signals || Object.keys(signals).length === 0) {
//     return (
//       <p className="supervisor-no-data">
//         Technical signals are unavailable.
//       </p>
//     );
//   }

//   return (
//     <div className="supervisor-signals-grid">
//       {Object.entries(signals).map(([key, signal]) => {
//         const value =
//           typeof signal === "object" && signal !== null
//             ? signal.value
//             : signal;

//         const direction =
//           typeof signal === "object" && signal !== null
//             ? signal.direction
//             : null;

//         return (
//           <div className="supervisor-signal-card" key={key}>
//             <span>{formatLabel(key)}</span>

//             <strong>{formatValue(value)}</strong>

//             {direction && (
//               <small>
//                 {formatLabel(direction)}
//               </small>
//             )}
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// // Output validation.
// function OutputValidation({ validation }) {
//   if (!validation || Object.keys(validation).length === 0) {
//     return (
//       <p className="supervisor-no-data">
//         Validation information unavailable.
//       </p>
//     );
//   }

//   return (
//     <div className="supervisor-validation-list">
//       {Object.entries(validation).map(([agent, details]) => {
//         const valid =
//           typeof details === "object" && details !== null
//             ? details.valid
//             : Boolean(details);

//         const reason =
//           typeof details === "object" && details !== null
//             ? details.reason
//             : "";

//         return (
//           <div className="supervisor-validation-item" key={agent}>
//             <div>
//               <strong>{formatLabel(agent)}</strong>
//               {reason && <p>{reason}</p>}
//             </div>

//             <StatusPill status={valid ? "completed" : "failed"} />
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// // Reusable report section.
// function ReportSection({ title, subtitle, children }) {
//   return (
//     <section className="supervisor-section">
//       <div className="supervisor-section-heading">
//         <div>
//           <h2>{title}</h2>
//           {subtitle && <p>{subtitle}</p>}
//         </div>
//       </div>

//       {children}
//     </section>
//   );
// }

// export default function SupervisorResearch({ company, onBack }) {
//   const [period, setPeriod] = useState("1y");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [research, setResearch] = useState(null);

//   const marketText = [
//     company?.exchange,
//     company?.region,
//     company?.market,
//   ]
//     .filter(Boolean)
//     .join(" ");

//   const market = /india|nse|bse|bombay/i.test(marketText)
//     ? "india"
//     : "us";

//   const runResearch = async (event) => {
//     event.preventDefault();

//     setLoading(true);
//     setError("");
//     setResearch(null);

//     const payload = {
//       company_name:
//         company?.name || company?.company_name || "",
//       symbol:
//         company?.symbol || company?.yahooTicker || "",
//       market,
//       period,
//     };

//     if (!payload.company_name || !payload.symbol) {
//       setError("Company name and stock symbol are required.");
//       setLoading(false);
//       return;
//     }

//     try {
//       const response = await fetch(
//         `${API_BASE_URL}/api/research`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(payload),
//         }
//       );

//       const data = await response.json().catch(() => ({}));

//       if (!response.ok) {
//         throw new Error(
//           typeof data.detail === "string"
//             ? data.detail
//             : JSON.stringify(data.detail || data.message) ||
//               `Research failed (${response.status}).`
//         );
//       }

//       if (!data.success || !data.research) {
//         throw new Error(
//           data.message ||
//             "The Supervisor did not return a research report."
//         );
//       }

//       setResearch(data.research);
//     } catch (err) {
//       setError(
//         err.message || "Unable to connect to the research API."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const agentResults = research?.agent_results || {};
//   const agentStatuses = research?.agent_status || {};
//   const agentErrors = research?.errors || {};
//   const attempts = research?.agent_attempts || {};

//   const completedAgents = research?.completed_agents || [];
//   const failedAgents = research?.failed_agents || [];

//   const conflicts = research?.cross_agent_conflicts || [];

//   const executionReport = research?.execution_report || {};

//   const executionStatus =
//     research?.agent_execution_status ||
//     executionReport.agent_execution_status;

//   const conflictAnalysis =
//     research?.conflict_analysis ||
//     executionReport.conflict_analysis;

//   const missingInformation =
//     research?.missing_information ||
//     executionReport.missing_information;

//   const visibleErrors = Object.entries(agentErrors).filter(
//     ([, message]) =>
//       message && String(message).trim() !== ""
//   );

//   return (
//     <main className="supervisor-page">

//       {/* Back navigation */}
//       <button
//         type="button"
//         className="supervisor-back-button"
//         onClick={onBack}
//       >
//         ← Back to company
//       </button>

//       {/* Page header */}
//       <header className="supervisor-hero">
//         <div className="supervisor-eyebrow">
//           MULTI-AGENT ORCHESTRATION
//         </div>

//         <h1>AI Stock Research Supervisor</h1>

//         <p>
//           A consolidated stock research report generated by four
//           specialized AI agents.
//         </p>
//       </header>

//       {/* Company and research controls */}
//       <section className="supervisor-company-panel">
//         <div>
//           <span className="supervisor-label">
//             SELECTED COMPANY
//           </span>

//           <h2>{company?.name || "Selected company"}</h2>

//           <p>
//             {company?.symbol || company?.yahooTicker}
//             {" · "}
//             {market.toUpperCase()} MARKET
//           </p>
//         </div>

//         <form
//           className="supervisor-run-form"
//           onSubmit={runResearch}
//         >
//           <label htmlFor="supervisor-period">
//             Analysis period
//           </label>

//           <select
//             id="supervisor-period"
//             value={period}
//             onChange={(event) => setPeriod(event.target.value)}
//             disabled={loading}
//           >
//             <option value="1mo">1 Month</option>
//             <option value="3mo">3 Months</option>
//             <option value="6mo">6 Months</option>
//             <option value="1y">1 Year</option>
//             <option value="2y">2 Years</option>
//             <option value="5y">5 Years</option>
//           </select>

//           <button type="submit" disabled={loading}>
//             {loading
//               ? "Running agents..."
//               : research
//                 ? "Run research again"
//                 : "Run full research"}
//           </button>
//         </form>
//       </section>

//       {/* Error */}
//       {error && (
//         <div className="supervisor-error-banner" role="alert">
//           {error}
//         </div>
//       )}

//       {/* Loading */}
//       {loading && (
//         <section className="supervisor-loading" aria-live="polite">
//           <div className="supervisor-spinner" />

//           <div>
//             <strong>
//               Supervisor is coordinating the agents
//             </strong>

//             <p>
//               Collecting, validating and combining research results.
//               Please wait.
//             </p>
//           </div>
//         </section>
//       )}

//       {/* Initial state */}
//       {!research && !loading && !error && (
//         <section className="supervisor-empty">
//           <h2>Ready to start research</h2>

//           <p>
//             Select an analysis period and run the Supervisor
//             to generate a consolidated report.
//           </p>
//         </section>
//       )}

//       {research && (
//         <>

//           {/* 1. Overall summary */}
//           <section className="supervisor-summary">
//             <div>
//               <span className="supervisor-label">
//                 RESEARCH EXECUTION SUMMARY
//               </span>

//               <h2>
//                 {research.overall_status === "completed"
//                   ? "Research completed"
//                   : "Research report generated"}
//               </h2>

//               <p>
//                 {completedAgents.length} of 4 agents completed
//                 {" · "}
//                 {failedAgents.length} failed
//               </p>
//             </div>

//             <StatusPill status={research.overall_status} />
//           </section>

//           <div className="supervisor-metrics-grid">

//             <div className="supervisor-metric-card">
//               <span>Total agents</span>
//               <strong>4</strong>
//             </div>

//             <div className="supervisor-metric-card">
//               <span>Completed</span>
//               <strong>{completedAgents.length}</strong>
//             </div>

//             <div className="supervisor-metric-card">
//               <span>Failed</span>
//               <strong>{failedAgents.length}</strong>
//             </div>

//             <div className="supervisor-metric-card">
//               <span>Conflicts detected</span>
//               <strong>
//                 {Array.isArray(conflicts) ? conflicts.length : 0}
//               </strong>
//             </div>

//           </div>

//           {/* 2. Four agent results */}
//           <ReportSection
//             title="Specialized agent results"
//             subtitle="Individual outputs from all four research agents."
//           >
//             <div className="supervisor-agent-grid">
//               {AGENTS.map((agent) => (
//                 <AgentCard
//                   key={agent.key}
//                   agent={agent}
//                   result={agentResults[agent.key]}
//                   status={agentStatuses[agent.key]}
//                   error={agentErrors[agent.key]}
//                   attempts={attempts[agent.key]}
//                 />
//               ))}
//             </div>
//           </ReportSection>

//           {/* 3. Technical signals */}
//           <ReportSection
//             title="Technical indicators"
//             subtitle="Signals calculated by the Technical Analysis Agent."
//           >
//             <TechnicalSignals
//               signals={research.technical_signals}
//             />
//           </ReportSection>

//           {/* 4. News sentiment */}
//           <ReportSection
//             title="News and market sentiment"
//             subtitle="News sentiment identified by the research agents."
//           >
//             <DataView value={research.news_sentiment} />
//           </ReportSection>

//           {/* 5. Cross-agent conflicts */}
//           <ReportSection
//             title="Cross-agent conflict detection"
//             subtitle="Observations and disagreements identified across agents."
//           >
//             <DataView value={conflicts} />
//           </ReportSection>

//           {/* 6. Member 3 conflict analysis */}
//           <ReportSection
//             title="Conflict analysis"
//             subtitle="Supervisor execution and conflict assessment."
//           >
//             <DataView value={conflictAnalysis} />
//           </ReportSection>

//           {/* 7. Missing information */}
//           <ReportSection
//             title="Missing information"
//             subtitle="Unavailable, incomplete or potentially outdated information."
//           >
//             <DataView value={missingInformation} />
//           </ReportSection>

//           {/* 8. Execution monitoring */}
//           <ReportSection
//             title="Agent execution monitoring"
//             subtitle="Execution status and retry information."
//           >
//             <DataView value={executionStatus} />
//           </ReportSection>

//           {/* 9. Validation */}
//           <ReportSection
//             title="Output validation"
//             subtitle="Validation results for each agent's output."
//           >
//             <OutputValidation
//               validation={research.output_validation}
//             />
//           </ReportSection>

//           {/* 10. Errors */}
//           {visibleErrors.length > 0 && (
//             <ReportSection title="Agent errors">
//               <div className="supervisor-error-list">
//                 {visibleErrors.map(([agent, message]) => (
//                   <div key={agent}>
//                     <strong>{formatLabel(agent)}</strong>
//                     <p>{message}</p>
//                   </div>
//                 ))}
//               </div>
//             </ReportSection>
//           )}

//           {/* 11. Full JSON */}
//           <details className="supervisor-raw-report">
//             <summary>
//               View complete consolidated response (JSON)
//             </summary>

//             <pre className="supervisor-json-output">
//               {JSON.stringify(research, null, 2)}
//             </pre>
//           </details>

//           {/* Disclaimer */}
//           <p className="supervisor-disclaimer">
//             This report is for research and educational purposes only.
//             It is not personalized investment advice or a recommendation
//             to buy or sell securities.
//           </p>

//         </>
//       )}
//     </main>
//   );
// }
import { useState } from "react";
import "./SupervisorResearch.css";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

const AGENTS = [
  {
    key: "fundamental",
    title: "Fundamental Analysis",
    description: "Financial strength and company performance",
    metrics: [
      ["Price", ["price", "current_price", "latest_price"]],
      ["Market Cap", ["market_cap", "marketcap"]],
      ["Revenue", ["revenue", "total_revenue"]],
      ["Net Income", ["net_income", "netincome"]],
      ["Operating Margin", ["operating_margin_pct", "operating_margin"]],
      ["Net Margin", ["net_margin_pct", "net_margin"]],
      ["Debt / Equity", ["debt_to_equity", "debt_equity"]],
      ["Current Ratio", ["current_ratio"]],
    ],
  },
  {
    key: "technical",
    title: "Technical Analysis",
    description: "Price trend and key technical indicators",
    metrics: [
      ["Trend", ["trend", "overall_trend", "market_trend"]],
      ["RSI", ["rsi", "rsi_14"]],
      ["MACD", ["macd"]],
      ["Moving Average", ["moving_average", "sma_20", "sma_50"]],
      ["Support", ["support", "support_level"]],
      ["Resistance", ["resistance", "resistance_level"]],
    ],
  },
  {
    key: "news",
    title: "News & Sentiment",
    description: "News tone and possible market impact",
    metrics: [
      ["Sentiment", ["overall_sentiment", "sentiment"]],
      ["Summary", ["summary", "overall_summary"]],
      ["Possible Impact", ["possible_impact", "market_impact"]],
      ["Key Events", ["key_events", "important_events"]],
      ["Uncertainties", ["uncertainties", "limitations"]],
    ],
  },
  {
    key: "risk",
    title: "Risk Analysis",
    description: "Volatility, drawdown and financial risks",
    metrics: [
      ["Risk Level", ["overall_risk", "risk_level", "overall_risk_level"]],
      ["Volatility", ["volatility", "historical_volatility"]],
      ["Maximum Drawdown", ["max_drawdown", "maximum_drawdown"]],
      ["Financial Risks", ["financial_risks", "financial_risk"]],
      ["Sector Risks", ["sector_risks", "sector_risk"]],
      ["Risk Summary", ["summary", "overall_summary", "conclusion"]],
    ],
  },
];

const normalizeKey = (key) =>
  String(key).toLowerCase().replace(/[^a-z0-9]/g, "");

function isUseful(value) {
  return value !== null && value !== undefined && value !== "";
}

function findValue(source, aliases, depth = 0) {
  if (!source || typeof source !== "object" || depth > 5) {
    return undefined;
  }

  const wanted = aliases.map(normalizeKey);

  for (const [key, value] of Object.entries(source)) {
    if (wanted.includes(normalizeKey(key)) && isUseful(value)) {
      return value;
    }
  }

  for (const value of Object.values(source)) {
    if (value && typeof value === "object") {
      const found = findValue(value, aliases, depth + 1);

      if (isUseful(found)) {
        return found;
      }
    }
  }

  return undefined;
}

function formatLabel(value) {
  return String(value)
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatValue(value) {
  if (!isUseful(value)) return "Not available";

  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  if (typeof value === "number") {
    return Number.isFinite(value)
      ? value.toLocaleString("en-IN", {
          maximumFractionDigits: 2,
        })
      : "Not available";
  }

  if (Array.isArray(value)) {
    return value
      .slice(0, 3)
      .map((item) =>
        typeof item === "object" && item !== null
          ? Object.values(item)
              .filter(isUseful)
              .slice(0, 2)
              .join(" · ")
          : String(item)
      )
      .join(" • ");
  }

  if (typeof value === "object") {
    return "Details available";
  }

  return String(value);
}

function StatusPill({ status }) {
  const normalized = String(status || "not_started")
    .toLowerCase()
    .replaceAll(" ", "_");

  return (
    <span className={`supervisor-status status-${normalized}`}>
      {formatLabel(normalized)}
    </span>
  );
}

function MetricGrid({ items }) {
  const available = items.filter((item) =>
    isUseful(item.value)
  );

  if (!available.length) {
    return (
      <p className="supervisor-muted">
        No key metrics were returned.
      </p>
    );
  }

  return (
    <div className="supervisor-agent-metrics">
      {available.map((item) => (
        <div
          className="supervisor-agent-metric"
          key={item.label}
        >
          <span>{item.label}</span>

          <strong
            title={
              typeof item.value === "string"
                ? item.value
                : undefined
            }
          >
            {formatValue(item.value)}
          </strong>
        </div>
      ))}
    </div>
  );
}

function AgentCard({
  agent,
  result,
  status,
  error,
  attempts,
}) {
  const [showDetails, setShowDetails] = useState(false);

  const metrics = agent.metrics.map(([label, aliases]) => ({
    label,
    value: findValue(result, aliases),
  }));

  return (
    <article className={`supervisor-agent-card agent-${agent.key}`}>
      <div className="supervisor-agent-heading">
        <div>
          <span className="supervisor-agent-kicker">
            RESEARCH AGENT
          </span>

          <h3>{agent.title}</h3>

          <p>{agent.description}</p>
        </div>

        <StatusPill status={status} />
      </div>

      {error && (
        <p className="supervisor-agent-error">
          {error}
        </p>
      )}

      <MetricGrid items={metrics} />

      <div className="supervisor-agent-footer">
        <span>Attempts: {attempts ?? "—"}</span>

        <button
          type="button"
          className="supervisor-text-button"
          disabled={!result}
          onClick={() =>
            setShowDetails((current) => !current)
          }
        >
          {showDetails
            ? "Hide full output"
            : "View full output"}
        </button>
      </div>

      {showDetails && (
        <pre className="supervisor-agent-raw">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </article>
  );
}

function TechnicalSignals({ signals }) {
  if (
    !signals ||
    typeof signals !== "object" ||
    !Object.keys(signals).length
  ) {
    return (
      <p className="supervisor-muted">
        Technical signals are unavailable.
      </p>
    );
  }

  const preferred = [
    "rsi",
    "macd",
    "sma_20",
    "sma_50",
    "ema_20",
    "trend",
    "support",
    "resistance",
  ];

  const entries = Object.entries(signals);

  const sorted = entries.sort(([a], [b]) => {
    const ai = preferred.indexOf(normalizeKey(a));
    const bi = preferred.indexOf(normalizeKey(b));

    return (
      (ai === -1 ? 99 : ai) -
      (bi === -1 ? 99 : bi)
    );
  });

  return (
    <div className="supervisor-signals-grid">
      {sorted.slice(0, 8).map(([key, signal]) => {
        const value =
          signal && typeof signal === "object"
            ? signal.value
            : signal;

        const direction =
          signal && typeof signal === "object"
            ? signal.direction
            : null;

        return (
          <div
            className="supervisor-signal-card"
            key={key}
          >
            <span>{formatLabel(key)}</span>

            <strong>{formatValue(value)}</strong>

            {direction && (
              <small>
                {formatLabel(direction)}
              </small>
            )}
          </div>
        );
      })}
    </div>
  );
}

function CompactList({ value, emptyText }) {
  if (!isUseful(value)) {
    return (
      <p className="supervisor-muted">
        {emptyText}
      </p>
    );
  }

  const items = Array.isArray(value)
    ? value
    : [value];

  if (!items.length) {
    return (
      <p className="supervisor-muted">
        {emptyText}
      </p>
    );
  }

  return (
    <ul className="supervisor-compact-list">
      {items.slice(0, 5).map((item, index) => (
        <li key={index}>
          {formatValue(item)}
        </li>
      ))}
    </ul>
  );
}

function ReportSection({
  title,
  subtitle,
  children,
  className = "",
}) {
  return (
    <section
      className={`supervisor-section ${className}`}
    >
      <div className="supervisor-section-heading">
        <div>
          <h2>{title}</h2>

          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>

      {children}
    </section>
  );
}

export default function SupervisorResearch({
  company,
  onBack,
}) {
  const [period, setPeriod] = useState("1y");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [research, setResearch] = useState(null);

  const marketText = [
    company?.exchange,
    company?.region,
    company?.market,
  ]
    .filter(Boolean)
    .join(" ");

  const market = /india|nse|bse|bombay/i.test(marketText)
    ? "india"
    : "us";

  const runResearch = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setResearch(null);

    const payload = {
      company_name:
        company?.name || company?.company_name || "",
      symbol:
        company?.symbol || company?.yahooTicker || "",
      market,
      period,
    };

    if (!payload.company_name || !payload.symbol) {
      setError(
        "Company name and stock symbol are required."
      );

      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/research`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : `Research failed (${response.status}).`
        );
      }

      if (!data.success || !data.research) {
        throw new Error(
          data.message ||
            "The Supervisor did not return a report."
        );
      }

      setResearch(data.research);
    } catch (err) {
      setError(
        err.message ||
          "Unable to connect to the research API."
      );
    } finally {
      setLoading(false);
    }
  };

  const agentResults = research?.agent_results || {};
  const agentStatuses = research?.agent_status || {};
  const agentErrors = research?.errors || {};
  const attempts = research?.agent_attempts || {};

  const completedAgents =
    research?.completed_agents || [];

  const failedAgents =
    research?.failed_agents || [];

  const conflicts =
    research?.cross_agent_conflicts || [];

  const missingInformation =
    research?.missing_information ??
    research?.execution_report?.missing_information;

  const news = research?.news_sentiment;

  const newsSummary = findValue(news, [
    "summary",
    "overall_summary",
  ]);

  const newsSentiment = findValue(news, [
    "overall_sentiment",
    "sentiment",
  ]);

  const riskResult = agentResults.risk || {};

  const riskSummary = findValue(riskResult, [
    "summary",
    "overall_summary",
    "conclusion",
  ]);

  const visibleErrors = Object.entries(agentErrors).filter(
    ([, message]) =>
      message && String(message).trim()
  );

  return (
    <main className="supervisor-page">
      <button
        type="button"
        className="supervisor-back-button"
        onClick={onBack}
      >
        <span aria-hidden="true">←</span>
        Back to company
      </button>

      <header className="supervisor-hero">
        <div className="supervisor-eyebrow">
          AI-POWERED EQUITY RESEARCH
        </div>

        <h1>Stock Research Overview</h1>

        <p>
          One concise view of findings from four
          specialized research agents.
        </p>
      </header>

      <section className="supervisor-company-panel">
        <div className="supervisor-company-info">
          <span className="supervisor-label">
            SELECTED COMPANY
          </span>

          <h2>
            {company?.name || "Selected company"}
          </h2>

          <p>
            {company?.symbol || company?.yahooTicker}
            {" · "}
            {market.toUpperCase()} MARKET
          </p>
        </div>

        <form
          className="supervisor-run-form"
          onSubmit={runResearch}
        >
          <div className="supervisor-period-control">
            <label htmlFor="supervisor-period">
              Analysis period
            </label>

            <select
              id="supervisor-period"
              value={period}
              onChange={(event) =>
                setPeriod(event.target.value)
              }
              disabled={loading}
            >
              <option value="1mo">1 Month</option>
              <option value="3mo">3 Months</option>
              <option value="6mo">6 Months</option>
              <option value="1y">1 Year</option>
              <option value="2y">2 Years</option>
              <option value="5y">5 Years</option>
            </select>
          </div>

          <button type="submit" disabled={loading}>
            {loading
              ? "Analyzing..."
              : research
                ? "Run again"
                : "Run research"}
          </button>
        </form>
      </section>

      {error && (
        <div
          className="supervisor-error-banner"
          role="alert"
        >
          {error}
        </div>
      )}

      {loading && (
        <section
          className="supervisor-loading"
          aria-live="polite"
        >
          <div className="supervisor-spinner" />

          <div>
            <strong>Research is in progress</strong>

            <p>
              The four agents are analyzing the selected
              company.
            </p>
          </div>
        </section>
      )}

      {!research && !loading && !error && (
        <section className="supervisor-empty">
          <div className="supervisor-empty-icon">
            ✦
          </div>

          <h2>Ready to analyze</h2>

          <p>
            Choose an analysis period and run research
            to view the consolidated findings.
          </p>
        </section>
      )}

      {research && (
        <>
          <section className="supervisor-summary">
            <div>
              <span className="supervisor-label">
                RESEARCH STATUS
              </span>

              <h2>
                {research.overall_status === "completed"
                  ? "Research completed"
                  : "Research partially completed"}
              </h2>

              <p>
                {completedAgents.length} of 4 agents
                completed
                {failedAgents.length
                  ? ` · ${failedAgents.length} failed`
                  : ""}
              </p>
            </div>

            <StatusPill
              status={research.overall_status}
            />
          </section>

          <div className="supervisor-metrics-grid">
            <div className="supervisor-metric-card metric-blue">
              <span>Agents completed</span>
              <strong>{completedAgents.length}</strong>
            </div>

            <div className="supervisor-metric-card metric-green">
              <span>Agents failed</span>
              <strong>{failedAgents.length}</strong>
            </div>

            <div className="supervisor-metric-card metric-orange">
              <span>Conflicts detected</span>
              <strong>
                {Array.isArray(conflicts)
                  ? conflicts.length
                  : 0}
              </strong>
            </div>
          </div>

          <ReportSection
            title="Agent findings"
            subtitle="Only key information is shown here. Open an agent's full output when needed."
          >
            <div className="supervisor-agent-grid">
              {AGENTS.map((agent) => (
                <AgentCard
                  key={agent.key}
                  agent={agent}
                  result={agentResults[agent.key]}
                  status={agentStatuses[agent.key]}
                  error={agentErrors[agent.key]}
                  attempts={attempts[agent.key]}
                />
              ))}
            </div>
          </ReportSection>

          <ReportSection
            title="Technical indicators"
            subtitle="A quick view of the main indicators returned by the Technical Agent."
          >
            <TechnicalSignals
              signals={research.technical_signals}
            />
          </ReportSection>

          <div className="supervisor-insight-grid">
            <ReportSection
              title="News sentiment"
              subtitle="Main news takeaway."
            >
              <div className="supervisor-insight-value">
                {isUseful(newsSentiment)
                  ? formatValue(newsSentiment)
                  : "Not available"}
              </div>

              <p className="supervisor-insight-text">
                {isUseful(newsSummary)
                  ? formatValue(newsSummary)
                  : "No news summary was returned."}
              </p>
            </ReportSection>

            <ReportSection
              title="Risk assessment"
              subtitle="Main conclusion from the Risk Agent."
            >
              <p className="supervisor-insight-text">
                {isUseful(riskSummary)
                  ? formatValue(riskSummary)
                  : "Open the Risk Analysis agent's full output for detailed findings."}
              </p>
            </ReportSection>
          </div>

          {Array.isArray(conflicts) &&
            conflicts.length > 0 && (
              <ReportSection
                title="Cross-agent conflicts"
                subtitle="Only disagreements identified between agent findings."
              >
                <CompactList
                  value={conflicts}
                  emptyText="No conflicts identified."
                />
              </ReportSection>
            )}

          {isUseful(missingInformation) && (
            <ReportSection
              title="Missing information"
              subtitle="Data gaps that may limit the analysis."
            >
              <CompactList
                value={missingInformation}
                emptyText="No missing information reported."
              />
            </ReportSection>
          )}

          {visibleErrors.length > 0 && (
            <ReportSection
              title="Agent errors"
              className="supervisor-error-section"
            >
              {visibleErrors.map(([agent, message]) => (
                <div
                  className="supervisor-error-item"
                  key={agent}
                >
                  <strong>{formatLabel(agent)}</strong>
                  <p>{message}</p>
                </div>
              ))}
            </ReportSection>
          )}

          <details className="supervisor-raw-report">
            <summary>
              Advanced: view complete research response
            </summary>

            <pre className="supervisor-json-output">
              {JSON.stringify(research, null, 2)}
            </pre>
          </details>

          <p className="supervisor-disclaimer">
            This report is for research and educational
            purposes only. It is not personalized
            investment advice or a recommendation to
            buy or sell securities.
          </p>
        </>
      )}
    </main>
  );
}