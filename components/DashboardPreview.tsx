"use client";

import {
  Home,
  DollarSign,
  MessageSquare,
  Users,
  BarChart2,
  Bell,
} from "lucide-react";

const metrics = [
  { label: "Active Grants", value: "12", delta: "+3 this month", good: true },
  { label: "Funds Tracked", value: "$247K", delta: "↑ 18% vs Q1", good: true },
  { label: "Team Alignment", value: "94%", delta: "↑ 12 pts", good: true },
  { label: "Open Deadlines", value: "3", delta: "Due this week", good: false },
];

const grants = [
  { name: "Community Health Fund", pct: 78, status: "on-track" },
  { name: "State Education Grant", pct: 45, status: "at-risk" },
  { name: "Federal HUD Award", pct: 91, status: "on-track" },
  { name: "Private Foundation Q2", pct: 32, status: "early" },
];

const activity = [
  { text: "Q1 Impact report filed", type: "success", time: "2h ago" },
  { text: "Grant deadline extended", type: "info", time: "Yesterday" },
  { text: "New opportunity flagged", type: "warning", time: "Yesterday" },
  { text: "Board update sent", type: "success", time: "2d ago" },
];

const navItems = [
  { Icon: Home, label: "Dashboard", active: true },
  { Icon: DollarSign, label: "Funding", active: false },
  { Icon: MessageSquare, label: "Comms", active: false },
  { Icon: Users, label: "Team", active: false },
  { Icon: BarChart2, label: "Impact", active: false },
];

const grantBarColor = (status: string) => {
  if (status === "on-track") return "#4CBB17";
  if (status === "at-risk") return "#FF8210";
  return "#21D7E8";
};

const activityDotColor = (type: string) => {
  if (type === "success") return "#4CBB17";
  if (type === "warning") return "#FF8210";
  return "#21D7E8";
};

export function DashboardPreview() {
  return (
    <div className="product-frame select-none" aria-hidden="true">
      {/* Browser chrome */}
      <div
        style={{
          background: "#ECEEF2",
          padding: "10px 16px",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", gap: 5 }}>
          <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#FF5F57" }} />
          <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#FEBC2E" }} />
          <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#28C840" }} />
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              maxWidth: 160,
              margin: "0 auto",
              background: "#fff",
              borderRadius: 6,
              padding: "3px 10px",
              fontSize: 10,
              color: "#888",
              textAlign: "center",
              border: "1px solid #D8D8D8",
            }}
          >
            app.bemointel.ai
          </div>
        </div>
        <div style={{ width: 60 }} />
      </div>

      {/* App shell */}
      <div style={{ display: "flex", background: "#F8FAFE", height: 390 }}>
        {/* Icon sidebar */}
        <div
          style={{
            width: 50,
            background: "#01143A",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "12px 0",
            gap: 4,
            flexShrink: 0,
          }}
        >
          {/* Mini logo chip */}
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: 8,
              background: "#05347E",
              border: "1px solid rgba(255,255,255,0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 12,
              fontSize: 11,
              fontWeight: 900,
              color: "#fff",
            }}
          >
            B
          </div>
          {navItems.map(({ Icon, label, active }) => (
            <div
              key={label}
              title={label}
              style={{
                width: 34,
                height: 34,
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: active ? "#05347E" : "transparent",
                color: active ? "#fff" : "#5C87D1",
              }}
            >
              <Icon size={14} />
            </div>
          ))}
        </div>

        {/* Label sidebar */}
        <div
          style={{
            width: 128,
            background: "#021F4E",
            padding: "14px 0",
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: "0.10em",
              textTransform: "uppercase",
              color: "#5C87D1",
              padding: "0 12px",
              marginBottom: 12,
            }}
          >
            Workspace
          </div>
          {navItems.map(({ Icon, label, active }) => (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "7px 10px",
                margin: "0 6px 2px",
                borderRadius: 8,
                background: active ? "#05347E" : "transparent",
                color: active ? "#fff" : "#7EA3E0",
                fontSize: 11,
                fontWeight: 500,
                cursor: "default",
              }}
            >
              <Icon size={12} />
              {label}
            </div>
          ))}
        </div>

        {/* Main content */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Top bar */}
          <div
            style={{
              background: "#fff",
              borderBottom: "1px solid #E9F0FA",
              padding: "8px 14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexShrink: 0,
            }}
          >
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#01143A", letterSpacing: "-0.02em" }}>
                Mission Control
              </div>
              <div style={{ fontSize: 10, color: "#5C87D1" }}>Mon, April 14, 2026</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span
                className="badge-green"
                style={{ fontSize: 10 }}
              >
                ● On Track
              </span>
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  background: "#E9F0FA",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Bell size={11} color="#05347E" />
              </div>
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #05347E, #FF8210)",
                  color: "#fff",
                  fontSize: 9,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                SJ
              </div>
            </div>
          </div>

          {/* Scrollable body */}
          <div
            style={{
              flex: 1,
              overflow: "hidden",
              padding: 12,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            {/* Metric cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, flexShrink: 0 }}>
              {metrics.map((m) => (
                <div
                  key={m.label}
                  style={{
                    background: "#fff",
                    borderRadius: 10,
                    border: "1px solid #E9F0FA",
                    padding: 10,
                    boxShadow: "0 1px 3px rgba(1,20,58,0.05)",
                  }}
                >
                  <div style={{ fontSize: 9, color: "#5C87D1", fontWeight: 500, marginBottom: 4, lineHeight: 1 }}>
                    {m.label}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 900, color: "#01143A", lineHeight: 1, marginBottom: 4, letterSpacing: "-0.03em" }}>
                    {m.value}
                  </div>
                  <div style={{ fontSize: 9, fontWeight: 500, color: m.good ? "#378F10" : "#DB6B09" }}>
                    {m.delta}
                  </div>
                </div>
              ))}
            </div>

            {/* Lower panels */}
            <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 8, flex: 1, minHeight: 0 }}>
              {/* Grant Pipeline */}
              <div
                style={{
                  background: "#fff",
                  borderRadius: 10,
                  border: "1px solid #E9F0FA",
                  padding: 12,
                  boxShadow: "0 1px 3px rgba(1,20,58,0.05)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 10,
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#01143A" }}>Grant Pipeline</div>
                  <div style={{ fontSize: 9, color: "#5C87D1", fontWeight: 500 }}>Q2 2026</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                  {grants.map((g) => (
                    <div key={g.name} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ fontSize: 9, color: "#03265F", fontWeight: 500, width: 110, flexShrink: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {g.name}
                      </div>
                      <div style={{ flex: 1, height: 5, background: "#E9F0FA", borderRadius: 99, overflow: "hidden" }}>
                        <div
                          style={{
                            height: "100%",
                            width: `${g.pct}%`,
                            background: grantBarColor(g.status),
                            borderRadius: 99,
                          }}
                        />
                      </div>
                      <div style={{ fontSize: 9, color: "#5C87D1", fontWeight: 500, width: 26, textAlign: "right", flexShrink: 0 }}>
                        {g.pct}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div
                style={{
                  background: "#fff",
                  borderRadius: 10,
                  border: "1px solid #E9F0FA",
                  padding: 12,
                  boxShadow: "0 1px 3px rgba(1,20,58,0.05)",
                  overflow: "hidden",
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 700, color: "#01143A", marginBottom: 10 }}>
                  Recent Activity
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                  {activity.map((a) => (
                    <div key={a.text} style={{ display: "flex", gap: 7, alignItems: "flex-start" }}>
                      <div
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: activityDotColor(a.type),
                          marginTop: 3,
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <div style={{ fontSize: 9, color: "#03265F", fontWeight: 500, lineHeight: 1.3 }}>{a.text}</div>
                        <div style={{ fontSize: 9, color: "#7EA3E0", marginTop: 1 }}>{a.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
