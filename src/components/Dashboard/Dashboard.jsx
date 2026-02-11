import React, { useState, useEffect } from 'react';

// --- UTILS ---
const randomRange = (min, max) => Math.random() * (max - min) + min;
const formatBytes = (bytes) => (bytes / 1024 / 1024 / 1024).toFixed(2) + ' GB';

// --- WIDGETS ---

const ClockWidget = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="plugin-widget clock-widget">
            <div className="widget-label">SYS_TIME</div>
            <div className="time-row">
                <span className="time-big">{time.toLocaleTimeString([], { hour12: false })}</span>
                <span className="date-small">{time.toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' }).toUpperCase()}</span>
            </div>
        </div>
    );
};

const TempWidget = () => {
    const [temps, setTemps] = useState({ pkg: 45, cores: [42, 44, 41, 43], hdd: 35 });

    useEffect(() => {
        const interval = setInterval(() => {
            setTemps({
                pkg: Math.round(randomRange(40, 65)),
                cores: Array(4).fill(0).map(() => Math.round(randomRange(38, 60))),
                hdd: Math.round(randomRange(30, 40))
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="plugin-widget temp-widget">
            <div className="widget-label">THERMAL_SENSORS</div>
            <div className="data-row">
                <span>CPU_PKG (coretemp)</span>
                <span className={temps.pkg > 60 ? 'alert-text' : ''}>{temps.pkg}°C</span>
            </div>
            <div className="data-row">
                <span>CORES_AVG</span>
                <span>{Math.round(temps.cores.reduce((a, b) => a + b, 0) / 4)}°C</span>
            </div>
            <div className="cores-grid">
                {temps.cores.map((t, i) => (
                    <div key={i} className="core-item">C{i}:{t}°</div>
                ))}
            </div>
            <div className="data-row">
                <span>SSD/HDD (smartctl)</span>
                <span>{temps.hdd}°C</span>
            </div>
        </div>
    );
};

const SystemLoadWidget = () => {
    const [stats, setStats] = useState({
        loadAvg: [0.45, 0.30, 0.15],
        cpuUsage: { user: 12, sys: 4, idle: 84 },
        ram: { used: 8.4, total: 32 },
        swap: 0,
        diskIO: { r: 0, w: 0 },
        diskUsage: 45
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setStats({
                loadAvg: [randomRange(0.1, 1.5).toFixed(2), randomRange(0.1, 1.0).toFixed(2), randomRange(0.1, 0.5).toFixed(2)],
                cpuUsage: { user: Math.round(randomRange(5, 30)), sys: Math.round(randomRange(1, 10)), idle: 0 }, // idle calc below
                ram: { used: randomRange(8, 16), total: 32 },
                swap: Math.round(randomRange(0, 5)),
                diskIO: { r: Math.round(randomRange(0, 500)), w: Math.round(randomRange(0, 200)) },
                diskUsage: 45 // Static for now
            });
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const idle = 100 - stats.cpuUsage.user - stats.cpuUsage.sys;

    return (
        <div className="plugin-widget load-widget">
            <div className="widget-label">SYSTEM_LOAD</div>

            <div className="section-title">CPU AVERAGE (/proc/loadavg)</div>
            <div className="data-row mono">
                <span>1m: {stats.loadAvg[0]}</span>
                <span>5m: {stats.loadAvg[1]}</span>
                <span>15m: {stats.loadAvg[2]}</span>
            </div>

            <div className="section-title">CPU USAGE %</div>
            <div className="bar-group">
                <div className="bar-label">USR <span style={{ width: `${stats.cpuUsage.user}%` }} className="bar-fill"></span></div>
                <div className="bar-label">SYS <span style={{ width: `${stats.cpuUsage.sys}%` }} className="bar-fill"></span></div>
                <div className="bar-label">IDL <span style={{ width: `${idle}%` }} className="bar-fill-dim"></span></div>
            </div>

            <div className="dual-col">
                <div>
                    <div className="section-title">MEMORY (/proc/meminfo)</div>
                    <div className="data-row-sm">RAM: {stats.ram.used.toFixed(1)} / {stats.ram.total} GB</div>
                    <div className="data-row-sm">SWAP: {stats.swap}%</div>
                </div>
                <div>
                    <div className="section-title">I/O (/proc/diskstats)</div>
                    <div className="data-row-sm">READ: {stats.diskIO.r}/s</div>
                    <div className="data-row-sm">WRITE: {stats.diskIO.w}/s</div>
                </div>
            </div>

            <div className="data-row" style={{ marginTop: 'auto' }}>
                <span>ROOT_FS (/)</span>
                <span>{stats.diskUsage}% USED</span>
            </div>
        </div>
    );
};

const NetworkWidget = () => {
    const [net, setNet] = useState({ rx: 0, tx: 0 });

    useEffect(() => {
        const interval = setInterval(() => {
            setNet({
                rx: Math.round(randomRange(100, 5000)), // KB/s
                tx: Math.round(randomRange(50, 2000))
            });
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="plugin-widget network-widget">
            <div className="widget-label">NET_TRAFFIC (/proc/net/dev)</div>
            <div className="net-row">
                <span className="net-label">RX (DOWN)</span>
                <span className="net-val">{net.rx} KB/s</span>
                <div className="net-activity" style={{ opacity: net.rx > 1000 ? 1 : 0.3 }}></div>
            </div>
            <div className="net-row">
                <span className="net-label">TX (UP)</span>
                <span className="net-val">{net.tx} KB/s</span>
                <div className="net-activity" style={{ opacity: net.tx > 1000 ? 1 : 0.3 }}></div>
            </div>
        </div>
    );
};

const CryptoWidget = () => {
    const [coins, setCoins] = useState([
        { symbol: 'BTC', price: 98450, change: 2.4, history: [40, 50, 60, 40, 70, 80, 60, 90] },
        { symbol: 'ETH', price: 2850, change: -1.2, history: [70, 60, 50, 60, 40, 30, 50, 40] },
        { symbol: 'SOL', price: 145, change: 5.6, history: [20, 30, 40, 50, 60, 80, 90, 100] },
    ]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCoins(prev => prev.map(c => {
                const change = (Math.random() - 0.5) * 50;
                const newPrice = c.symbol === 'BTC' ? c.price + change * 10 : c.price + change;
                const newHist = [...c.history.slice(1), Math.random() * 100];
                return { ...c, price: newPrice, history: newHist };
            }));
        }, 1000); // Live updates
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="plugin-widget crypto-widget">
            <div className="widget-label">CRYPTO_TICKER</div>
            {coins.map(c => (
                <div key={c.symbol} className="crypto-row">
                    <span className="c-sym">{c.symbol}</span>
                    <span className="c-price">${c.price.toFixed(2)}</span>
                    {/* Simple Sparkline */}
                    <div className="sparkline">
                        {c.history.map((h, i) => (
                            <div key={i} style={{ height: `${h}%`, width: '4px', background: 'var(--term-green)' }}></div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

const DailyTasksWidget = () => {
    const [tasks, setTasks] = useState([
        { id: 1, text: "Check Server Backups", done: false },
        { id: 2, text: "Update Security Patches", done: true },
        { id: 3, text: "Review Error Logs", done: false },
        { id: 4, text: "Optimize Database", done: false },
        { id: 5, text: "Sync Huginn Nodes", done: false },
    ]);

    const toggle = (id) => setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));

    return (
        <div className="plugin-widget tasks-widget">
            <div className="widget-label">DAILY_TASKS</div>
            <div className="tasks-list">
                {tasks.map(t => (
                    <div key={t.id} className={`task-item ${t.done ? 'done' : ''}`} onClick={() => toggle(t.id)}>
                        <div className="checkbox">[{t.done ? 'X' : ' '}]</div>
                        <div className="task-text">{t.text}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- MAIN DASHBOARD ---

const Dashboard = () => {
    return (
        <div className="dashboard-grid">
            <header className="grid-header">
                <h2>HUGINN OPERATING SYSTEM</h2>
                <div className="header-status">STATUS: ONLINE / MONITORING: ACTIVE</div>
            </header>

            <div className="grid-content">
                {/* Left Column: Temp, Net, Load */}
                <div className="col-left">
                    <TempWidget />
                    <NetworkWidget />
                    <SystemLoadWidget />
                </div>

                {/* Middle Column: Clock, Crypto */}
                <div className="col-mid">
                    <ClockWidget />
                    <CryptoWidget />
                </div>

                {/* Right Column: Tasks (Full height) */}
                <div className="col-right">
                    <DailyTasksWidget />
                </div>
            </div>

            <style>{`
                .dashboard-grid {
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                    width: 100%;
                }

                .grid-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    border-bottom: 2px solid var(--term-green);
                    padding-bottom: 10px;
                    margin-bottom: 15px;
                    flex-shrink: 0;
                }

                .grid-content {
                    display: grid;
                    /* 3 columns: Left, Middle, Right (narrower) */
                    grid-template-columns: 1fr 1fr 0.8fr; 
                    gap: 15px;
                    flex: 1;
                    min-height: 0;
                    overflow: hidden;
                    /* Fix for top labels clipping */
                    padding-top: 15px; 
                }

                /* Column Wrappers to handle stacking */
                .col-left, .col-mid, .col-right {
                    display: flex;
                    flex-direction: column;
                    gap: 15px;
                    min-height: 0;
                }

                .plugin-widget {
                    border: 1px solid var(--term-green-glow);
                    background: rgba(0, 20, 0, 0.2);
                    padding: 10px;
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    min-height: 0;
                    overflow: visible; /* labels show */
                }

                .widget-label {
                    position: absolute;
                    top: -11px;
                    left: 10px;
                    background: #000;
                    padding: 0 5px;
                    font-size: 0.8em;
                    color: var(--term-green);
                    border: 1px solid var(--term-green-glow);
                    z-index: 10;
                }

                /* --- WIDGET SIZING --- */
                
                /* Left Column: Distribute space */
                .temp-widget { flex: 0 0 auto; }
                .network-widget { flex: 0 0 auto; }
                .load-widget { flex: 1; } /* Consumes remaining space */

                /* Middle Column */
                .clock-widget { flex: 0 0 auto; }
                .crypto-widget { flex: 1; } /* Consumes remaining space */
                
                /* Right Column */
                .tasks-widget { flex: 1; height: 100%; }

                /* --- COMPONENTS --- */

                .time-row { display: flex; flex-direction: column; align-items: center; }
                .time-big { font-size: 3.5rem; line-height: 1; text-shadow: 0 0 15px var(--term-green); }
                .date-small { font-size: 1rem; opacity: 0.8; letter-spacing: 2px; }

                .data-row { display: flex; justify-content: space-between; border-bottom: 1px dashed #33ff0040; margin-bottom: 5px; padding-bottom: 2px;}
                .alert-text { color: #ff3300; text-shadow: 0 0 5px red; animation: blink 1s infinite; }
                
                .cores-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; margin-bottom: 10px; font-size: 0.9em; }
                .core-item { background: #002200; padding: 2px 5px; text-align: center; }

                .section-title { font-size: 0.8em; opacity: 0.7; margin-top: 5px; text-decoration: underline; }
                .bar-group { display: flex; flex-direction: column; gap: 4px; margin: 5px 0; }
                .bar-label { display: flex; align-items: center; gap: 5px; font-size: 0.9em; }
                .bar-fill { height: 8px; background: var(--term-green); display: block; }
                .bar-fill-dim { height: 8px; background: var(--term-green); opacity: 0.3; display: block; }
                
                .dual-col { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
                .data-row-sm { font-size: 0.9em; margin-bottom: 2px; }

                .net-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; font-size: 1.2em; }
                .net-activity { width: 10px; height: 10px; background: var(--term-green); border-radius: 50%; box-shadow: 0 0 10px var(--term-green); transition: opacity 0.2s; }

                .crypto-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; border-bottom: 1px dotted #33ff0040; padding-bottom: 4px; }
                .sparkline { display: flex; align-items: flex-end; gap: 2px; height: 20px; }

                .tasks-list { display: flex; flex-direction: column; gap: 5px; overflow-y: auto; flex: 1; }
                .task-item { display: flex; gap: 10px; padding: 10px; background: #001100; cursor: pointer; transition: background 0.2s; }
                .task-item:active { background: var(--term-green); color: #000; }
                .task-item.done { opacity: 0.5; text-decoration: line-through; }
                .checkbox { font-family: monospace; font-weight: bold; }
            `}</style>
        </div>
    );
};

export default Dashboard;
