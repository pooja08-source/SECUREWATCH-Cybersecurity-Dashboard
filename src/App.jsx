
import { useState } from "react";
import securityLogs from "./data/securityLogs";
import { detectSecurityThreats } from "./utils/detection";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("Overview");

  const alerts = detectSecurityThreats();

  const failedLogins = securityLogs.filter(
    (log) => log.event === "LOGIN_FAILED"
  ).length;

  const suspiciousIPs = new Set(
    alerts.map((alert) => alert.ip).filter(Boolean)
  ).size;

  const criticalAlerts = alerts.filter(
    (alert) => alert.severity === "Critical"
  ).length;

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <h2>SECUREWATCH</h2>
        </div>

        <p className="menu-label">MAIN MENU</p>

        <nav>
          {["Overview", "Security Logs", "Alerts"].map((tab) => (
            <button
              key={tab}
              className={`nav-item ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === "Overview" && "◈"}
              {tab === "Security Logs" && "▤"}
              {tab === "Alerts" && "⚠"}
              <span>{tab}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <span className="status-dot"></span>
          Monitoring Active
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h3>Security Monitoring</h3>
            <p>Threat detection and event monitoring</p>
          </div>

          <div className="system-status">
            <span className="status-dot"></span>
            SYSTEM ONLINE
          </div>
        </header>

        {activeTab === "Overview" && (
          <>
            <section className="welcome-section">
              <div>
                <p className="eyebrow">SECURITY OVERVIEW</p>
                <h1>Welcome to SecureWatch</h1>
                <p>
                  Monitor security events and identify suspicious
                  activities in your environment.
                </p>
              </div>
              <div className="shield-icon">🛡️</div>
            </section>

            <section className="stats-grid">
              <StatCard title="Total Events" value={securityLogs.length} icon="▤" color="blue" />
              <StatCard title="Failed Logins" value={failedLogins} icon="↗" color="orange" />
              <StatCard title="Suspicious IPs" value={suspiciousIPs} icon="⌖" color="purple" />
              <StatCard title="Critical Alerts" value={criticalAlerts} icon="⚠" color="red" />
            </section>

            <section className="content-panel">
              <div className="section-heading">
                <div>
                  <h2>Recent Security Events</h2>
                  <p>Latest recorded activities</p>
                </div>
                <button
                  className="view-button"
                  onClick={() => setActiveTab("Security Logs")}
                >
                  View All
                </button>
              </div>

              <EventTable logs={securityLogs.slice(0, 5)} />
            </section>

            <section className="content-panel">
              <div className="section-heading">
                <div>
                  <h2>Security Alerts</h2>
                  <p>Detected suspicious activities</p>
                </div>
                <button
                  className="view-button"
                  onClick={() => setActiveTab("Alerts")}
                >
                  View Alerts
                </button>
              </div>

              <AlertList alerts={alerts.slice(0, 3)} />
            </section>
          </>
        )}

        {activeTab === "Security Logs" && (
          <section className="content-panel page-panel">
            <div className="section-heading">
              <div>
                <h2>Security Logs</h2>
                <p>Search and filter recorded security events</p>
              </div>
            </div>
            <EventTable logs={securityLogs} />
          </section>
        )}

        {activeTab === "Alerts" && (
          <section className="content-panel page-panel">
            <div className="section-heading">
              <div>
                <h2>Security Alerts</h2>
                <p>Review suspicious activities detected by the system</p>
              </div>
            </div>
            <AlertList alerts={alerts} />
          </section>
        )}

        <footer className="footer">
          SECUREWATCH © 2026 · Sample Security Monitoring Environment
        </footer>
      </main>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <div>
        <p>{title}</p>
        <h2>{value}</h2>
      </div>
    </div>
  );
}

function EventTable({ logs }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  const filteredLogs = logs.filter((log) => {
    const username = (log.username || "").toLowerCase();
    const ip = log.ip || "";
    const event = log.event || "";

    const matchesSearch =
      username.includes(search.toLowerCase()) || ip.includes(search);

    const matchesFilter =
      filter === "ALL" ||
      (filter === "FAILED" && event === "LOGIN_FAILED") ||
      (filter === "SUCCESS" && event === "LOGIN_SUCCESS") ||
      (filter === "UNUSUAL" &&
        ["UNUSUAL_ACCESS", "SENSITIVE_ACCESS"].includes(event));

    return matchesSearch && matchesFilter;
  });

  return (
    <>
      <div className="log-controls">
        <input
          id="security-search"
          name="securitySearch"
          type="text"
          placeholder="Search username or IP address..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          id="event-filter"
          name="eventFilter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="ALL">All Events</option>
          <option value="FAILED">Failed Logins</option>
          <option value="SUCCESS">Successful Logins</option>
          <option value="UNUSUAL">Unusual Access</option>
        </select>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>TIME</th>
              <th>USER</th>
              <th>SOURCE IP</th>
              <th>EVENT</th>
              <th>STATUS</th>
            </tr>
          </thead>

          <tbody>
            {filteredLogs.length > 0 ? (
              filteredLogs.map((log) => (
                <tr key={log.id}>
                  <td>
                    {log.time
                      ? new Date(log.time).toLocaleTimeString()
                      : "-"}
                  </td>
                  <td>{log.username || "-"}</td>
                  <td>{log.ip || "-"}</td>
                  <td>{(log.event || "").replaceAll("_", " ")}</td>
                  <td>
                    <span
                      className={`status-badge ${(log.status || "").toLowerCase()}`}
                    >
                      {log.status || "-"}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No matching security events found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

function AlertList({ alerts }) {
  if (!alerts || alerts.length === 0) {
    return <p>No security alerts detected.</p>;
  }

  return (
    <div className="alerts-list">
      {alerts.map((alert, index) => (
        <div className="alert-card" key={alert.id || index}>
          <div className="alert-symbol">⚠</div>

          <div className="alert-details">
            <h3>{alert.title || "Suspicious Activity Detected"}</h3>
            <p>
              {alert.description ||
                alert.message ||
                "A suspicious activity was identified."}
            </p>
            {alert.ip && <small>Source IP: {alert.ip}</small>}
          </div>

          <span
            className={`severity-badge ${(alert.severity || "Medium").toLowerCase()}`}
          >
            {alert.severity || "Medium"}
          </span>
        </div>
      ))}
    </div>
  );
}

export default App;
