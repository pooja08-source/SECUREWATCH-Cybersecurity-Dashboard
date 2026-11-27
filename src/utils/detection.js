
import securityLogs from "../data/securityLogs";

export function detectSecurityThreats() {
  const alerts = [];

  const ipGroups = {};

  securityLogs.forEach((log) => {
    if (!ipGroups[log.ip]) {
      ipGroups[log.ip] = [];
    }

    ipGroups[log.ip].push(log);
  });

  Object.entries(ipGroups).forEach(([ip, logs]) => {
    const failedAttempts = logs.filter(
      (log) => log.event === "LOGIN_FAILED"
    );

    const successfulAttempts = logs.filter(
      (log) => log.event === "LOGIN_SUCCESS"
    );

    const unusualAttempts = logs.filter(
      (log) => log.event === "UNUSUAL_ACCESS"
    );

    // Rule 1: Brute force detection
    if (failedAttempts.length >= 5) {
      alerts.push({
        id: `brute-${ip}`,
        title: "Brute Force Attempt",
        description: `${failedAttempts.length} failed login attempts detected.`,
        ip,
        severity: "High",
      });
    }

    // Rule 2: Suspicious IP detection
    if (["192.0.2.45", "203.0.113.15"].includes(ip)) {
      alerts.push({
        id: `ip-${ip}`,
        title: "Suspicious IP Activity",
        description: "Activity detected from a flagged sample IP address.",
        ip,
        severity: "High",
      });
    }

    // Rule 3: Unusual access detection
    unusualAttempts.forEach((log) => {
      alerts.push({
        id: `unusual-${log.id}`,
        title: "Unusual Access Detected",
        description: "An unusual access event was recorded.",
        ip,
        severity: "Medium",
      });
    });

    // Rule 4: Possible account compromise
    if (
      failedAttempts.length >= 3 &&
      successfulAttempts.length > 0
    ) {
      alerts.push({
        id: `compromise-${ip}`,
        title: "Possible Account Compromise",
        description:
          "Multiple failed logins followed by a successful login from the same IP.",
        ip,
        severity: "Critical",
      });
    }
  });

  return alerts;
}
