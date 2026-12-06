const workspace = document.getElementById('workspace');
const toast = document.getElementById('status-toast');
let activeMod = 'overview';

const MODULES = {
  overview: `
    <div class="kpi-grid">
      <div class="glass-card"><div class="kpi-label">Portfolio Value</div><div class="kpi-val">$128,450</div><div class="kpi-up">▲ +14.2% This Month</div></div>
      <div class="glass-card"><div class="kpi-label">24h Profit</div><div class="kpi-val">+$3,842</div><div class="kpi-up">▲ +3.08% Today</div></div>
      <div class="glass-card"><div class="kpi-label">Win Rate</div><div class="kpi-val">78.4%</div><div class="kpi-up">⚡ 24 Active Signals</div></div>
    </div>
    <div class="bento-2">
      <div class="glass-card">
        <div style="display:flex;justify-content:space-between;margin-bottom:10px;"><b>Portfolio Growth</b><span class="kpi-up">LIVE 1W</span></div>
        <svg viewBox="0 0 400 130" width="100%" height="130">
          <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.45"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/></linearGradient></defs>
          <path d="M0,105 C60,95 90,60 150,72 C210,84 250,30 310,38 C350,42 375,16 400,12 L400,130 L0,130 Z" fill="url(#g)"/>
          <path d="M0,105 C60,95 90,60 150,72 C210,84 250,30 310,38 C350,42 375,16 400,12" fill="none" stroke="#38bdf8" stroke-width="3.5"/>
        </svg>
      </div>
      <div class="glass-card" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div class="kpi-label">Quick Buy Asset</div>
          <div class="kpi-val" style="font-size:20px;">NVDA • $142.60</div>
          <p style="font-size:12px;color:#94a3b8;margin-top:6px;">Instant Market Execution • 0% Fee</p>
        </div>
        <button class="action-btn" onclick="notify('✓ Bought 10 NVDA Shares!')">Buy $1,426 Now</button>
      </div>
    </div>
  `,
  markets: `
    <div class="kpi-grid">
      <div class="glass-card"><div class="kpi-label">NVIDIA (NVDA)</div><div class="kpi-val">$142.60</div><div class="kpi-up">▲ +4.82%</div></div>
      <div class="glass-card"><div class="kpi-label">Bitcoin (BTC)</div><div class="kpi-val">$94,280</div><div class="kpi-up">▲ +6.15%</div></div>
      <div class="glass-card"><div class="kpi-label">Apple (AAPL)</div><div class="kpi-val">$243.10</div><div class="kpi-up">▲ +1.94%</div></div>
    </div>
    <div class="glass-card"><b>Live Market Watchlist</b><p style="color:#94a3b8;font-size:13px;margin-top:8px;">Click any asset in Episode 2 to open live WebSocket order feeds.</p></div>
  `,
  trade: `
    <div class="bento-2">
      <div class="glass-card">
        <b>Instant Order Ticket</b>
        <p style="color:#94a3b8;font-size:13px;margin:10px 0;">Asset: <b>BTC/USD</b> • Market Order</p>
        <button class="action-btn" onclick="notify('✓ Limit Order Placed at $94,280!')">Confirm Buy Order</button>
      </div>
      <div class="glass-card">
        <b>Live Order Book</b>
        <div style="margin-top:10px;font-size:13px;color:#4ade80;">BID: $94,275 — 1.84 BTC</div>
        <div style="margin-top:6px;font-size:13px;color:#f87171;">ASK: $94,290 — 0.92 BTC</div>
      </div>
    </div>
  `,
  portfolio: `
    <div class="glass-card">
      <b>Asset Allocation</b>
      <div style="display:flex;height:14px;border-radius:999px;overflow:hidden;margin:14px 0;">
        <div style="width:45%;background:#38bdf8;"></div>
        <div style="width:35%;background:#22c55e;"></div>
        <div style="width:20%;background:#c084fc;"></div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:13px;color:#cbd5e1;">
        <span>🔵 Tech Stocks 45%</span><span>🟢 Crypto 35%</span><span>🟣 Cash Reserve 20%</span>
      </div>
    </div>
  `,
  alerts: `
    <div class="glass-card" style="display:flex;justify-content:space-between;align-items:center;">
      <div><b>BTC Breakout Alert (&gt; $95,000)</b><div class="kpi-label">Instant push + webhook alert</div></div>
      <button class="toggle-switch on" onclick="this.classList.toggle('on'); notify('✓ Alert Preference Updated')"></button>
    </div>
    <div class="glass-card" style="display:flex;justify-content:space-between;align-items:center;">
      <div><b>Auto Stop-Loss Protection</b><div class="kpi-label">Protect portfolio at -5% drawdown</div></div>
      <button class="toggle-switch on" onclick="this.classList.toggle('on'); notify('✓ Stop-Loss Toggled')"></button>
    </div>
  `
};

function notify(msg) {
  toast.textContent = msg;
}

function switchMod(mod) {
  activeMod = mod;
  workspace.innerHTML = MODULES[mod];
  document.querySelectorAll('[data-mod]').forEach(el => {
    el.classList.toggle('active', el.dataset.mod === mod);
  });
  notify(`✓ Loaded ${mod.toUpperCase()} Module`);
}

document.querySelectorAll('[data-mod]').forEach(btn => {
  btn.addEventListener('click', () => switchMod(btn.dataset.mod));
});

switchMod('overview');
