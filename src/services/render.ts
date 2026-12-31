// SPDX-License-Identifier: AGPL-3.0-or-later

import {
  accessRisks,
  payload,
  remediationPosture,
  reviewLane,
  summary,
  verification
} from "./entraAccessReviewControlPlaneService.js";

function layout(title: string, active: string, body: string) {
  const nav = [
    { href: "/", label: "Overview" },
    { href: "/review-lane", label: "Review Lane" },
    { href: "/access-risks", label: "Access Risks" },
    { href: "/remediation-posture", label: "Remediation Posture" },
    { href: "/verification", label: "Verification" },
    { href: "/docs", label: "Docs" }
  ];

  return `<!DOCTYPE html>
<html lang="en" data-skin="bert-dark">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title} · Kinetic Gain</title>
    <meta name="description" content="Operator control plane for Microsoft Entra access reviews, privileged-role decisions, stale approvals, and identity-governance remediation posture." />
    <link rel="canonical" href="https://entra.kineticgain.com${active === "/" ? "/" : `${active}/`}" />
    <meta name="theme-color" content="#0B0C10" />
    <link rel="icon" href="/favicon.svg" />
    <link rel="stylesheet" href="/kg-theme-tokens.css" />
    <script type="application/ld+json">{"@context":"https://schema.org","@type":"SoftwareApplication","name":"Entra Access Review","description":"Operator control plane for Microsoft Entra access reviews, privileged-role decisions, stale approvals, and identity-governance remediation posture.","applicationCategory":"BusinessApplication","operatingSystem":"Web","url":"https://entra.kineticgain.com/","publisher":{"@type":"Organization","name":"Kinetic Gain LLC","url":"https://kineticgain.com/"},"isPartOf":{"@type":"WebSite","name":"Kinetic Gain","url":"https://kineticgain.com/"}}</script>
    <style>
      :root{
        /* bert-dark operator skin; --bert (accent) swapped green->cyan; state colors preserved */
        --bg:#0B0C10; --panel:#1F2833; --panel2:#161D26;
        --line:rgba(102,252,241,.18); --line2:rgba(102,252,241,.10);
        --text:#C5C6C7; --muted:rgba(197,198,199,.72); --muted2:rgba(197,198,199,.55);
        --bert:#66FCF1; --bert2:#45A29E;
        --warn:#ffcc66; --bad:#ff5c7a; --good:#37ff8b; --plum:#b88cff;
        --shadow: 0 18px 60px rgba(0,0,0,.55);
        --radius: 18px;
        --mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
        --sans: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji";
      }
      *{box-sizing:border-box}
      html,body{height:100%}
      body{
        margin:0; font-family:var(--sans); color:var(--text);
        background:
          radial-gradient(1200px 600px at 20% -10%, rgba(102,252,241,.18), transparent 60%),
          radial-gradient(900px 520px at 90% 0%, rgba(25,199,255,.16), transparent 55%),
          radial-gradient(1000px 600px at 50% 110%, rgba(102,252,241,.10), transparent 60%),
          linear-gradient(180deg, #080A0E 0%, #0B0C10 35%, #080A0E 100%);
        overflow-x:hidden;
      }
      .grid-bg{
        position:fixed; inset:0; pointer-events:none; opacity:.12; z-index:-1;
        background-image:
          linear-gradient(to right, rgba(102,252,241,.14) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(102,252,241,.10) 1px, transparent 1px);
        background-size: 46px 46px;
        mask-image: radial-gradient(900px 600px at 40% 10%, #000 60%, transparent 100%);
      }
      .wrap{max-width:1280px; margin:0 auto; padding:24px 22px 80px}
      .topbar{
        display:flex; justify-content:space-between; align-items:flex-start; gap:14px;
        border-bottom:1px solid var(--line2); padding-bottom:14px; margin-bottom:22px;
        font-family:var(--mono); font-size:11px; letter-spacing:.16em; color:var(--muted);
        text-transform:uppercase;
      }
      .topbar .left{color:var(--bert)}
      .topbar .right{text-align:right; color:var(--muted)}
      .topbar .right div{margin-bottom:4px}
      .herorow{display:grid; grid-template-columns: 1.5fr .9fr; gap:18px}
      @media (max-width:1000px){.herorow{grid-template-columns:1fr}}
      .hero{
        background: linear-gradient(180deg, rgba(31,40,51,.95), rgba(22,29,38,.92));
        border:1px solid var(--line); border-radius:22px; padding:28px 28px 24px;
        box-shadow: var(--shadow); position:relative; overflow:hidden;
        border-top:2px solid var(--bert2);
      }
      .hero h1{ font-size:64px; line-height:.95; margin:0 0 18px; letter-spacing:-.5px; font-weight:800; }
      @media (max-width:700px){.hero h1{font-size:42px}}
      .hero p{color:var(--muted); font-size:15px; line-height:1.55; max-width:680px; margin:0 0 18px}
      .chiprow{display:flex; flex-wrap:wrap; gap:8px}
      .meta-chip{
        font-family:var(--mono); font-size:11px; color:var(--muted);
        padding:7px 12px; border-radius:999px; border:1px solid var(--line);
        background:rgba(16,21,28,.4);
      }
      .navrow{display:flex; flex-wrap:wrap; gap:10px; margin-top:18px}
      .navchip{
        font-family:var(--mono); font-size:12px; color:var(--muted);
        padding:10px 14px; border-radius:999px; border:1px solid var(--line);
        background:rgba(16,21,28,.4); text-decoration:none;
      }
      .navchip.active{color:#071017;background:linear-gradient(135deg,var(--bert),var(--bert2));font-weight:700}
      .side{display:flex; flex-direction:column; gap:14px}
      .bluf{
        border:1px solid var(--warn); border-left:4px solid var(--warn);
        background: linear-gradient(180deg, rgba(255,204,102,.06), rgba(31,40,51,.92));
        border-radius:14px; padding:16px 18px;
      }
      .bluf .lbl, .corr .lbl{font-family:var(--mono); font-size:10px; letter-spacing:.18em; text-transform:uppercase}
      .bluf .lbl{color:var(--warn)} .corr .lbl{color:var(--bert)}
      .bluf p, .corr p{color:var(--muted); font-size:13.5px; line-height:1.55; margin:6px 0 0}
      .corr{
        border:1px solid var(--bert); border-left:4px solid var(--bert);
        background: linear-gradient(180deg, rgba(102,252,241,.06), rgba(31,40,51,.92));
        border-radius:14px; padding:16px 18px;
      }
      .section{margin-top:34px}
      .sh{
        display:flex; justify-content:space-between; align-items:baseline; gap:14px;
        padding-bottom:10px; border-bottom:1px solid var(--line2); margin-bottom:14px;
      }
      .sh h2{margin:0; font-size:24px; font-weight:600; letter-spacing:-.2px}
      .sh .note{font-family:var(--mono); font-size:11px; color:var(--muted2); letter-spacing:.16em; text-transform:uppercase}
      .kpis{display:grid; grid-template-columns: repeat(5, 1fr); gap:12px}
      @media (max-width:1100px){.kpis{grid-template-columns: repeat(2, 1fr)}}
      @media (max-width:640px){.kpis{grid-template-columns: 1fr}}
      .kpi{
        border:1px solid var(--line); border-radius:14px; padding:14px 14px 12px;
        background: linear-gradient(180deg, rgba(31,40,51,.85), rgba(22,29,38,.65));
        position:relative; overflow:hidden;
      }
      .kpi .v{font-family:var(--mono); font-size:26px; font-weight:600; letter-spacing:-.5px}
      .kpi .lbl{font-family:var(--mono); font-size:10px; letter-spacing:.18em; text-transform:uppercase; color:var(--muted); margin-top:6px}
      .kpi .h{font-size:12px; color:var(--muted); line-height:1.45; margin-top:8px}
      .green .v{color:var(--good)} .amber .v{color:var(--warn)} .cyan .v{color:var(--bert2)} .red .v{color:var(--bad)} .plum .v{color:var(--plum)}
      .stack{display:grid; grid-template-columns: repeat(3,1fr); gap:12px}
      @media (max-width:1100px){.stack{grid-template-columns: repeat(2,1fr)}}
      @media (max-width:640px){.stack{grid-template-columns: 1fr}}
      .src{
        border:1px solid var(--line); border-radius:16px; padding:16px;
        background: linear-gradient(180deg, rgba(31,40,51,.85), rgba(22,29,38,.65));
      }
      .src .src-name{font-family:var(--mono); font-size:11px; color:var(--bert); letter-spacing:.2em; text-transform:uppercase}
      .src .src-tit{margin:8px 0 6px; font-size:17px; font-weight:600}
      .src p{margin:0; font-size:13px; color:var(--muted); line-height:1.55}
      .ttbl{
        width:100%; border-collapse:separate; border-spacing:0;
        border:1px solid var(--line); border-radius:14px; overflow:hidden;
      }
      .ttbl th, .ttbl td{padding:13px 14px; text-align:left; font-size:13.5px; vertical-align:top}
      .ttbl thead th{
        font-family:var(--mono); font-size:11px; letter-spacing:.16em; text-transform:uppercase;
        color:var(--muted2); border-bottom:1px solid var(--line); background:rgba(31,40,51,.5);
      }
      .ttbl tbody tr:hover{background:rgba(102,252,241,.03)}
      .ttbl td, .ttbl td *{color:var(--muted)}
      .ttbl b{color:var(--text)}
      /* stack table cells on narrow screens: no sideways page scroll */
      @media (max-width:1100px){.ttbl, .ttbl tbody, .ttbl tr, .ttbl td{display:block; width:100%} .ttbl thead{position:absolute; left:-10000px} .ttbl td{overflow-wrap:anywhere; padding:6px 14px} .ttbl tr{padding:8px 0; border-bottom:1px solid var(--line2)}}
      .st{font-family:var(--mono); font-size:10px; padding:4px 9px; border-radius:6px; letter-spacing:.1em; text-transform:uppercase; border:1px solid currentColor; display:inline-block}
      .st.red{color:var(--bad)} .st.yellow{color:var(--warn)} .st.green{color:var(--good)} .st.info{color:var(--bert2)}
      .board{display:grid; grid-template-columns: repeat(3,1fr); gap:14px}
      @media (max-width:1000px){.board{grid-template-columns: 1fr}}
      .pcard{
        border:1px solid var(--line); border-radius:16px; padding:18px 20px;
        background: linear-gradient(180deg, rgba(31,40,51,.85), rgba(22,29,38,.65));
        display:flex; flex-direction:column;
      }
      .pcard .ptop{display:flex; justify-content:space-between; align-items:center; margin-bottom:8px}
      .pcard .pnum{font-family:var(--mono); font-size:22px; font-weight:600; color:var(--bert)}
      .pcard .ppri{font-family:var(--mono); font-size:10px; padding:5px 10px; border-radius:999px; border:1px solid var(--line); color:var(--bert); letter-spacing:.14em; background:rgba(102,252,241,.06)}
      .pcard h3{margin:6px 0 8px; font-size:19px; font-weight:600}
      .pcard .pdesc{font-size:13.5px; color:var(--muted); line-height:1.55; margin:0 0 14px}
      .pcard ul.check{list-style:none; padding:0; margin:0 0 14px}
      .pcard ul.check li{display:grid; grid-template-columns: 18px 1fr; gap:10px; padding:6px 0; font-size:13.5px; color:var(--muted); line-height:1.45}
      .pcard ul.check li:before{content:""; width:14px; height:14px; border:1px solid var(--line); border-radius:3px; background:rgba(16,21,28,.4); margin-top:3px;}
      .footer{
        margin-top:30px; padding-top:14px; border-top:1px dashed var(--line2);
        display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap;
        font-family:var(--mono); font-size:11px; color:var(--muted2); letter-spacing:.08em;
      }
      a{color:inherit}
      code{font-family:var(--mono); font-size:12px; color:var(--bert2); background:rgba(25,199,255,.08); padding:1px 6px; border-radius:5px; border:1px solid rgba(25,199,255,.18);}
      .kg-attest{display:inline-flex;align-items:center;gap:7px}
      /* fallbacks match the bert-dark skin this page actually sets, so a
         404 on kg-theme-tokens.css degrades to the right palette, not the
         retired warm-ink one. */
      .kg-attest .dot{width:8px;height:8px;border-radius:50%;background:var(--kg-text-faint,#8C98A2)}
      .kg-attest[data-state="ok"] .dot{background:var(--kg-ok,#45A29E)}
      .kg-attest[data-state="stale"] .dot{background:var(--kg-warn,#E0A43A)}
      .kg-attest[data-state="fail"] .dot{background:var(--kg-danger,#F2495C)}
    </style>
  </head>
  <body>
    <div class="grid-bg"></div>
    <main class="wrap">
      <div class="topbar">
        <div class="left">Kinetic Gain · Cloud Identity Control Plane</div>
        <div class="right">
          <div>tenant posture · synthetic review exports</div>
          <div>microsoft entra · access reviews · privileged roles</div>
        </div>
      </div>
      <div class="herorow">
        <section class="hero">
          <div class="chiprow">
            <span class="meta-chip">Azure / Microsoft 365 / Entra</span>
            <span class="meta-chip">Synthetic Microsoft Graph review packets</span>
          </div>
          <h1>Entra access reviews, privileged decisions, and remediation posture that stay governable.</h1>
          <p>This operator surface turns raw Microsoft Graph access-review exports into a readable control plane for Entra governance teams: overdue closeouts, self-reviews, auto-approvals, stale application gaps, and the remediation packet needed before the next audit window closes.</p>
          <div class="navrow">
            ${nav.map((link) => `<a class="navchip${active === link.href ? " active" : ""}" href="${link.href}">${link.label}</a>`).join("")}
          </div>
        </section>
        <aside class="side">
          <div class="bluf">
            <div class="lbl">Who it is for</div>
            <p><strong>Enterprise identity governance for Entra, Microsoft 365, and platform-security teams.</strong><br />Audit-safe review visibility, operator-friendly remediation, and privileged-role controls without tenant-secret exposure.</p>
          </div>
          <div class="corr">
            <div class="lbl">Proof Layer</div>
            <p><strong>Offline analyzer + CLI + dashboard surface.</strong><br />The repository includes a reusable analyzer that reads Microsoft Graph review exports and turns them into review posture and findings.</p>
          </div>
          <div class="corr">
            <div class="lbl">Next step</div>
            <p><a href="https://kineticgain.com/contact/">Contact Kinetic Gain</a> · <a href="https://github.com/mizcausevic-dev/entra-access-review-control-plane">Source on GitHub</a></p>
          </div>
        </aside>
      </div>
      ${body}
      <footer class="footer">
        <div class="kg-attest" data-kg-attest data-state=""><span class="dot"></span><span class="kg-attest-label">deploy record: checking</span></div>
        <div>entra-access-review-control-plane · synthetic sample data only · <a href="https://kineticgain.com">kineticgain.com</a></div>
        <div>routes: / · /review-lane · /access-risks · /remediation-posture · /verification · /docs</div>
      </footer>
    </main>
    <script src="/kg-shell.js?v=2" defer></script>
  </body>
</html>`;
}

function severityClass(value: string) {
  if (value === "high" || value === "red") {
    return "red";
  }
  if (value === "medium" || value === "yellow") {
    return "yellow";
  }
  if (value === "green") {
    return "green";
  }
  return "info";
}

export function renderOverview() {
  const metrics = summary();
  return layout(
    "Entra Access Review Control Plane",
    "/",
    `<section class="section">
        <div class="sh"><h2>Operator Snapshot</h2><div class="note">microsoft graph access-review lens</div></div>
        <div class="kpis">
          <div class="kpi cyan"><div class="v">${metrics.reviewInstances}</div><div class="lbl">review instances</div><div class="h">Synthetic review windows with ownership and closeout posture.</div></div>
          <div class="kpi amber"><div class="v">${metrics.pendingDecisions}</div><div class="lbl">pending decisions</div><div class="h">Open decisions still waiting on a real reviewer or notification path.</div></div>
          <div class="kpi red"><div class="v">${metrics.highFindings}</div><div class="lbl">high findings</div><div class="h">Privileged auto-approvals, self-reviews, or overdue closeouts.</div></div>
          <div class="kpi plum"><div class="v">${metrics.staleApplications}</div><div class="lbl">stale application gaps</div><div class="h">Reviewed decisions still lacking applied evidence beyond threshold.</div></div>
          <div class="kpi green"><div class="v">${metrics.privilegedAssignments}</div><div class="lbl">privileged assignments</div><div class="h">Privileged review rows surfaced for fast operator scanning.</div></div>
        </div>
      </section>
      <section class="section">
        <div class="sh"><h2>Why operators care</h2><div class="note">review posture · audit packet · privileged roles</div></div>
        <div class="stack">
          <div class="src"><div class="src-name">privileged access</div><div class="src-tit">Catch unsafe closeout patterns</div><p>${metrics.recommendation}</p></div>
          <div class="src"><div class="src-name">review evidence</div><div class="src-tit">Turn exports into operator evidence</div><p>Every review lane stays tied to close date, owner, privileged exposure, and the next concrete remediation move.</p></div>
        </div>
      </section>`
  );
}

export function renderReviewLane() {
  return layout(
    "Entra Access Review Control Plane — Review Lane",
    "/review-lane",
    `<section class="section">
        <div class="sh"><h2>Review Lane</h2><div class="note">scope · owner · open decisions</div></div>
        <table class="ttbl">
          <thead>
            <tr>
              <th>Review</th>
              <th>Owner</th>
              <th>Status</th>
              <th>Open</th>
              <th>Privileged</th>
              <th>Next action</th>
            </tr>
          </thead>
          <tbody>
            ${reviewLane()
              .map(
                (lane) => `<tr>
                    <td><b>${lane.reviewName}</b><br />${lane.reviewScope}<br />${lane.cadence} cadence · closes ${lane.closeDate}</td>
                    <td>${lane.owner}</td>
                    <td><span class="st ${severityClass(lane.status === "Completed" || lane.status === "Auto-Reviewed" ? "green" : lane.status === "InProgress" ? "yellow" : "red")}">${lane.status}</span></td>
                    <td>${lane.openDecisions}</td>
                    <td>${lane.privilegedDecisions}</td>
                    <td>${lane.nextAction}<br /><span>${lane.note}</span></td>
                  </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </section>`
  );
}

export function renderAccessRisks() {
  return layout(
    "Entra Access Review Control Plane — Access Risks",
    "/access-risks",
    `<section class="section">
        <div class="sh"><h2>Access Risks</h2><div class="note">severity · principal · resource</div></div>
        <table class="ttbl">
          <thead>
            <tr>
              <th>Risk</th>
              <th>Owner</th>
              <th>Principal</th>
              <th>Resource</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            ${accessRisks()
              .map(
                (finding) => `<tr>
                    <td><span class="st ${severityClass(finding.severity)}">${finding.severity}</span><br /><b>${finding.code}</b></td>
                    <td>${finding.owner}</td>
                    <td>${finding.principal ?? "—"}</td>
                    <td>${finding.resource ?? "—"}</td>
                    <td>${finding.message}</td>
                  </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </section>`
  );
}

export function renderRemediationPosture() {
  return layout(
    "Entra Access Review Control Plane — Remediation Posture",
    "/remediation-posture",
    `<section class="section">
        <div class="sh"><h2>Remediation Posture</h2><div class="note">packet readiness · blocker · launch window</div></div>
        <div class="board">
          ${remediationPosture()
            .map(
              (packet) => `<article class="pcard">
                  <div class="ptop">
                    <div class="pnum">${packet.completenessScore}%</div>
                    <div class="ppri">${packet.owner}</div>
                  </div>
                  <h3>${packet.lane}</h3>
                  <p class="pdesc">${packet.decisionNote}</p>
                  <ul class="check">
                    <li>${packet.blocker}</li>
                    <li>${packet.launchWindowHours} hours to the next remediation checkpoint</li>
                    <li>Status: <span class="st ${severityClass(packet.status)}">${packet.status}</span></li>
                  </ul>
                  <div class="pfoot"><code>${packet.packetId}</code></div>
                </article>`
            )
            .join("")}
        </div>
      </section>`
  );
}

export function renderVerification() {
  return layout(
    "Entra Access Review Control Plane — Verification",
    "/verification",
    `<section class="section">
        <div class="sh"><h2>Verification</h2><div class="note">operator-safe claims only</div></div>
        <div class="stack">
          ${verification()
            .map(
              (item, index) => `<div class="src"><div class="src-name">verification ${index + 1}</div><div class="src-tit">${item}</div><p>This surface is built to stay honest about offline exports, synthetic data, and Microsoft admin review posture.</p></div>`
            )
            .join("")}
        </div>
      </section>`
  );
}

export function renderDocs() {
  return layout(
    "Entra Access Review Control Plane — Docs",
    "/docs",
    `<section class="section">
        <div class="sh"><h2>Docs</h2><div class="note">routes · cli · api</div></div>
        <div class="stack">
          <div class="src"><div class="src-name">routes</div><div class="src-tit">Public control surface</div><p><code>/</code>, <code>/review-lane</code>, <code>/access-risks</code>, <code>/remediation-posture</code>, <code>/verification</code>, <code>/docs</code></p></div>
          <div class="src"><div class="src-name">api</div><div class="src-tit">Structured payloads</div><p>Static JSON snapshots of the synthetic sample data: <a href="/api/dashboard/summary.json"><code>/api/dashboard/summary.json</code></a>, <a href="/api/review-lane.json"><code>/api/review-lane.json</code></a>, <a href="/api/access-risks.json"><code>/api/access-risks.json</code></a>, <a href="/api/remediation-posture.json"><code>/api/remediation-posture.json</code></a>, <a href="/api/verification.json"><code>/api/verification.json</code></a>, <a href="/api/sample.json"><code>/api/sample.json</code></a>.</p></div>
          <div class="src"><div class="src-name">cli</div><div class="src-tit">Offline Graph export analysis</div><p>The package is not on npm. Run it from the source: <code>git clone https://github.com/mizcausevic-dev/entra-access-review-control-plane.git</code>, then <code>cd entra-access-review-control-plane</code>, <code>npm ci</code>, <code>npm run build</code> and <code>node dist/cli.js fixtures/reviews.json --format summary</code>. It runs the same analyzer on a smaller sample export, so its counts differ from the dashboard.</p></div>
        </div>
      </section>`
  );
}

export function renderSample() {
  return JSON.stringify(payload(), null, 2);
}
