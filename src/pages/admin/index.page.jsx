/* eslint-disable react/no-array-index-key */
/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable no-nested-ternary */
import { ADMIN_SECRET_KEY, createSessionCookieHeader, createSessionToken, isRequestAuthorized } from '@src/lib/adminAuth';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import CustomHead from '@src/components/dom/CustomHead';
import Link from 'next/link';
import clsx from 'clsx';
import { getAnalyticsSummary } from '@src/lib/analyticsDb';
import { gsap } from 'gsap';
import styles from './admin.module.scss';

export async function getServerSideProps(context) {
  const { req, res, query } = context;

  const directKey = query.key || query.unlock;
  if (directKey && String(directKey).trim() === ADMIN_SECRET_KEY) {
    const token = createSessionToken('ducngvan');
    const cookieHeader = createSessionCookieHeader(token, 30);
    res.setHeader('Set-Cookie', cookieHeader);
    return {
      redirect: {
        destination: '/admin',
        permanent: false,
      },
    };
  }

  if (!isRequestAuthorized(req)) {
    return {
      notFound: true,
    };
  }

  const initialAnalytics = await getAnalyticsSummary();
  return {
    props: {
      initialAnalytics: JSON.parse(JSON.stringify(initialAnalytics)),
    },
  };
}

const CHANNEL_META = {
  direct: { label: 'Direct', color: '#10b981' },
  zalo: { label: 'Zalo', color: '#3b82f6' },
  linkedin: { label: 'LinkedIn', color: '#0284c7' },
  github: { label: 'GitHub', color: '#94a3b8' },
  facebook: { label: 'Facebook', color: '#6366f1' },
  instagram: { label: 'Instagram', color: '#ec4899' },
  other: { label: 'Other', color: '#64748b' },
};

const QUICK_PRESETS = [
  { label: 'CV PDF Link', platform: 'direct', campaign: 'cv_pdf_header' },
  { label: 'LinkedIn Profile', platform: 'linkedin', campaign: 'linkedin_bio' },
  { label: 'Zalo HR Message', platform: 'zalo', campaign: 'hr_outreach' },
  { label: 'GitHub README', platform: 'github', campaign: 'github_profile' },
  { label: 'Facebook Bio', platform: 'facebook', campaign: 'social_bio' },
];

export default function AdminDashboard({ initialAnalytics }) {
  const [data, setData] = useState(initialAnalytics);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [adminTheme, setAdminTheme] = useState('light');
  const workspaceRef = useRef(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark') setAdminTheme('dark');
    }
  }, []);

  useEffect(() => {
    if (!workspaceRef.current) return;
    gsap.fromTo(workspaceRef.current.children, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out', stagger: 0.05 });
  }, [activeTab]);

  // Link Builder State
  const [baseDomain, setBaseDomain] = useState('https://ngvanduc.id.vn');
  const [genPlatform, setGenPlatform] = useState('linkedin');
  const [genCampaign, setGenCampaign] = useState('internship_2026');
  const [copySuccess, setCopySuccess] = useState(false);

  // Sessions & CV Logs Filter State
  const [logSearch, setLogSearch] = useState('');
  const [logFilterChannel, setLogFilterChannel] = useState('all');
  const [logFilterCvOnly, setLogFilterCvOnly] = useState(false);

  // Safe 2-step Clear Data Confirmation
  const [confirmWipe, setConfirmWipe] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch('/api/admin/analytics');
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (e) {
      // silent
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  const handleLockAndStealth = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
    } catch (e) {
      // ignore
    }
    window.location.href = '/admin';
  };

  const handleClearData = async () => {
    if (!confirmWipe) {
      setConfirmWipe(true);
      return;
    }
    setIsClearing(true);
    try {
      const res = await fetch('/api/admin/clear', { method: 'POST' });
      if (res.ok) {
        await handleRefresh();
        setConfirmWipe(false);
      }
    } catch (err) {
      // silent
    } finally {
      setIsClearing(false);
    }
  };

  const sourcesList = useMemo(
    () =>
      Object.entries(data?.sources || {})
        .map(([source, stats]) => ({
          source,
          label: CHANNEL_META[source]?.label || source,
          color: CHANNEL_META[source]?.color || '#64748b',
          ...stats,
          conversionRate: stats.count > 0 ? ((stats.cvDownloads / stats.count) * 100).toFixed(1) : '0.0',
        }))
        .sort((a, b) => b.count - a.count),
    [data],
  );

  const topSource = useMemo(() => {
    const top = sourcesList.find((s) => s.count > 0);
    return top ? top.label : 'Direct';
  }, [sourcesList]);

  const generatedAffiliateUrl = useMemo(() => {
    const cleanBase = baseDomain.replace(/\/+$/, '');
    const params = new URLSearchParams();
    if (genPlatform) params.set('ref', genPlatform);
    if (genCampaign.trim()) params.set('utm_campaign', genCampaign.trim());
    const qs = params.toString();
    return qs ? `${cleanBase}/?${qs}` : cleanBase;
  }, [baseDomain, genPlatform, genCampaign]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(generatedAffiliateUrl);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (e) {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  const filteredLogs = useMemo(() => {
    let list = data?.recentActivity || [];
    if (logFilterChannel !== 'all') {
      list = list.filter((item) => item.source === logFilterChannel);
    }
    if (logFilterCvOnly) {
      list = list.filter((item) => item.hasDownloadedCv);
    }
    if (logSearch.trim()) {
      const q = logSearch.toLowerCase();
      list = list.filter(
        (item) =>
          (item.source || '').toLowerCase().includes(q) ||
          (item.device || '').toLowerCase().includes(q) ||
          (item.browser || '').toLowerCase().includes(q) ||
          (item.os || '').toLowerCase().includes(q) ||
          (item.pagesVisited || []).some((p) => p.toLowerCase().includes(q)),
      );
    }
    return list;
  }, [data, logFilterChannel, logFilterCvOnly, logSearch]);

  const dailyTrends = data?.dailyTrends || [];
  const maxTrendVisits = Math.max(4, ...dailyTrends.map((d) => d.visits || 0));

  const updatedTimeLabel = useMemo(() => {
    if (!data?.updatedAt) return 'Live';
    try {
      return new Date(data.updatedAt).toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
    } catch {
      return 'Live';
    }
  }, [data?.updatedAt]);

  return (
    <>
      <CustomHead title="Admin Console · Nguyen Van Duc" description="Private analytics, campaign attribution, and CV conversion console." noindex />

      <div className={clsx(styles.adminShell, adminTheme === 'light' && styles.lightTheme)}>
        {/* Sticky Top Command Header */}
        <header className={styles.commandBar}>
          <div className={styles.commandInner}>
            <div className={styles.brandGroup}>
              <div className={styles.brandMark}>
                <span className={styles.liveDot} />
                <span className={styles.brandTitle}>DUCNGVAN // ADMIN</span>
              </div>
              <span className={styles.stealthStatus}>404 CLOAKED · SYNCED {updatedTimeLabel}</span>
            </div>

            {/* Clean 4-Tab Segmented Switcher */}
            <nav className={styles.segmentedNav} aria-label="Admin sections">
              <button type="button" className={clsx(styles.segBtn, activeTab === 'overview' && styles.segActive)} onClick={() => setActiveTab('overview')}>
                Overview
              </button>
              <button type="button" className={clsx(styles.segBtn, activeTab === 'channels' && styles.segActive)} onClick={() => setActiveTab('channels')}>
                Links & Channels
              </button>
              <button type="button" className={clsx(styles.segBtn, activeTab === 'sessions' && styles.segActive)} onClick={() => setActiveTab('sessions')}>
                Sessions & CV
                <span className={styles.segCount}>{data?.recentActivity?.length || 0}</span>
              </button>
              <button type="button" className={clsx(styles.segBtn, activeTab === 'security' && styles.segActive)} onClick={() => setActiveTab('security')}>
                System & Security
              </button>
            </nav>

            {/* Right Quick Controls */}
            <div className={styles.headerControls}>
              <Link href="/" className={styles.ghostBtn}>
                Portfolio ↗
              </Link>
              <button type="button" className={styles.ghostBtn} onClick={() => setAdminTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))} title="Toggle console theme">
                {adminTheme === 'dark' ? 'Light UI' : 'Dark UI'}
              </button>
              <button type="button" className={styles.refreshBtn} onClick={handleRefresh} disabled={isRefreshing}>
                {isRefreshing ? 'Syncing...' : 'Refresh'}
              </button>
              <button type="button" className={styles.lockBtn} onClick={handleLockAndStealth} title="Destroy session cookie and return /admin to 404 Not Found">
                Lock (404)
              </button>
            </div>
          </div>
        </header>

        {/* Scrollable Workspace Content */}
        <main ref={workspaceRef} className={styles.workspace}>
          {/* ================= VIEW 1: OVERVIEW ================= */}
          {activeTab === 'overview' && (
            <div className={styles.viewStack}>
              <div className={styles.sectionHeading}>
                <div>
                  <h1>Executive Traffic & CV Conversion Overview</h1>
                  <p>Theo dõi lưu lượng thực tế từ nhà tuyển dụng, nguồn giới thiệu (LinkedIn, Zalo, GitHub) và tỷ lệ tải CV.</p>
                </div>
              </div>

              {/* Compact 4-Column KPI Strip */}
              <div className={styles.kpiRow}>
                <div className={styles.kpiCard}>
                  <span className={styles.kpiLabel}>TOTAL SESSIONS</span>
                  <div className={styles.kpiNumber}>{data?.summary?.totalVisits || 0}</div>
                  <span className={styles.kpiSub}>Tổng phiên truy cập</span>
                </div>

                <div className={styles.kpiCard}>
                  <span className={styles.kpiLabel}>UNIQUE VISITORS</span>
                  <div className={styles.kpiNumber}>{data?.summary?.uniqueVisitors || 0}</div>
                  <span className={styles.kpiSub}>Thiết bị riêng biệt</span>
                </div>

                <div className={clsx(styles.kpiCard, styles.kpiHighlight)}>
                  <span className={styles.kpiLabel}>CV DOWNLOADS</span>
                  <div className={styles.kpiNumberRow}>
                    <span className={styles.kpiNumber}>{data?.summary?.cvDownloads || 0}</span>
                    <span className={styles.convPill}>{data?.summary?.conversionRate || '0.0'}% CVR</span>
                  </div>
                  <span className={styles.kpiSub}>Lượt tải NguyenVanDuc_CV.pdf</span>
                </div>

                <div className={styles.kpiCard}>
                  <span className={styles.kpiLabel}>TOP CHANNEL</span>
                  <div className={styles.kpiNumber}>{topSource}</div>
                  <span className={styles.kpiSub}>Nguồn dẫn đầu lưu lượng</span>
                </div>
              </div>

              {/* Row 1: 7-Day Trend + Channel Attribution */}
              <div className={styles.twoCol}>
                <section className={styles.cardPanel}>
                  <div className={styles.panelHeader}>
                    <div>
                      <span className={styles.panelEyebrow}>7-DAY TIMELINE</span>
                      <h2>Lưu Lượng & Tải CV 7 Ngày Qua</h2>
                    </div>
                    <div className={styles.legendInline}>
                      <span>
                        <i style={{ background: '#ff6a3d' }} /> Visits
                      </span>
                      <span>
                        <i style={{ background: '#10b981' }} /> CV Downloads
                      </span>
                    </div>
                  </div>

                  <div className={styles.chartBox}>
                    <svg viewBox="0 0 540 185" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="adminAreaFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#ff6a3d" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#ff6a3d" stopOpacity="0" />
                        </linearGradient>
                      </defs>

                      {[28, 76, 124].map((yLine) => (
                        <line key={yLine} x1="24" y1={yLine} x2="516" y2={yLine} stroke="currentColor" strokeOpacity="0.08" strokeDasharray="3 3" />
                      ))}

                      {dailyTrends.length > 0 &&
                        (() => {
                          const pts = dailyTrends.map((d, idx) => {
                            const x = 36 + idx * (468 / Math.max(1, dailyTrends.length - 1));
                            const y = 142 - ((d.visits || 0) / maxTrendVisits) * 108;
                            const cvY = 142 - ((d.cvDownloads || 0) / maxTrendVisits) * 108;
                            return { ...d, x, y, cvY };
                          });

                          const linePath = pts.reduce((acc, p, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`, '');
                          const areaPath = `${linePath} L ${pts[pts.length - 1].x} 142 L ${pts[0].x} 142 Z`;
                          const cvPath = pts.reduce((acc, p, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${p.x} ${p.cvY}`, '');

                          return (
                            <>
                              <path d={areaPath} fill="url(#adminAreaFill)" />
                              <path d={linePath} fill="none" stroke="#ff6a3d" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                              <path d={cvPath} fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="4 3" />
                              {pts.map((p, idx) => (
                                <g key={idx}>
                                  <circle cx={p.x} cy={p.y} r="4" fill="#ff6a3d" />
                                  {p.visits > 0 && (
                                    <text x={p.x} y={p.y - 9} fontSize="10" fontWeight="700" fill="currentColor" textAnchor="middle">
                                      {p.visits}
                                    </text>
                                  )}
                                  <text x={p.x} y="168" fontSize="10" fill="currentColor" opacity="0.55" textAnchor="middle">
                                    {p.label}
                                  </text>
                                </g>
                              ))}
                            </>
                          );
                        })()}
                    </svg>
                  </div>
                </section>

                <section className={styles.cardPanel}>
                  <div className={styles.panelHeader}>
                    <div>
                      <span className={styles.panelEyebrow}>ACQUISITION CHANNELS</span>
                      <h2>Phân Bổ Nguồn Truy Cập</h2>
                    </div>
                    <button type="button" className={styles.textAction} onClick={() => setActiveTab('channels')}>
                      Tạo link tracking →
                    </button>
                  </div>

                  <div className={styles.barsStack}>
                    {sourcesList.map((item) => {
                      const total = Math.max(1, data?.summary?.totalVisits || 1);
                      const pct = Math.round((item.count / total) * 100);
                      return (
                        <div key={item.source} className={styles.metricBar}>
                          <div className={styles.metricBarTop}>
                            <span className={styles.channelLabel}>
                              <i style={{ backgroundColor: item.color }} />
                              {item.label}
                            </span>
                            <span className={styles.metricNums}>
                              <strong>{item.count}</strong> ({pct}%) · {item.cvDownloads} CV
                            </span>
                          </div>
                          <div className={styles.track}>
                            <div
                              className={styles.fill}
                              style={{
                                width: `${pct}%`,
                                backgroundColor: item.color,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>

              {/* Row 2: Top Pages + Device Split + Recent Sessions */}
              <div className={styles.threeCol}>
                <section className={styles.cardPanel}>
                  <div className={styles.panelHeader}>
                    <div>
                      <span className={styles.panelEyebrow}>PAGE DENSITY</span>
                      <h2>Trang Xem Nhiều Nhất</h2>
                    </div>
                  </div>
                  <div className={styles.barsStack}>
                    {(data?.pages || []).slice(0, 6).map((p) => {
                      const maxP = Math.max(1, ...(data?.pages || []).map((x) => x.count));
                      const pct = Math.round((p.count / maxP) * 100);
                      return (
                        <div key={p.path} className={styles.metricBar}>
                          <div className={styles.metricBarTop}>
                            <span className={styles.monoText}>{p.path === '/' ? '/ (Home)' : p.path}</span>
                            <span className={styles.metricNums}>{p.count} views</span>
                          </div>
                          <div className={styles.track}>
                            <div
                              className={styles.fill}
                              style={{
                                width: `${pct}%`,
                                backgroundColor: '#ff6a3d',
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                    {(!data?.pages || data.pages.length === 0) && <div className={styles.emptyCompact}>Chưa có dữ liệu lượt xem trang.</div>}
                  </div>
                </section>

                <section className={styles.cardPanel}>
                  <div className={styles.panelHeader}>
                    <div>
                      <span className={styles.panelEyebrow}>SECTION HEATMAP & DEVICES</span>
                      <h2>Vùng Tương Tác & Thiết Bị</h2>
                    </div>
                  </div>

                  <div className={styles.deviceChips}>
                    {Object.entries(data?.devices || {}).map(([dev, cnt]) => (
                      <div key={dev} className={styles.devMini}>
                        <span className={styles.devKey}>{dev}</span>
                        <strong>{cnt}</strong>
                      </div>
                    ))}
                  </div>

                  <div className={styles.barsStack}>
                    {(data?.sections || []).slice(0, 5).map((sec) => {
                      const maxS = Math.max(1, ...(data?.sections || []).map((x) => x.count));
                      const pct = Math.round((sec.count / maxS) * 100);
                      return (
                        <div key={sec.section} className={styles.metricBar}>
                          <div className={styles.metricBarTop}>
                            <span className={styles.monoText}>{sec.section}</span>
                            <span className={styles.metricNums}>{sec.count}</span>
                          </div>
                          <div className={styles.track}>
                            <div
                              className={styles.fill}
                              style={{
                                width: `${pct}%`,
                                backgroundColor: '#10b981',
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                    {(!data?.sections || data.sections.length === 0) && <div className={styles.emptyCompact}>Chưa ghi nhận vùng dừng cuộn trang.</div>}
                  </div>
                </section>

                <section className={styles.cardPanel}>
                  <div className={styles.panelHeader}>
                    <div>
                      <span className={styles.panelEyebrow}>LIVE STREAM</span>
                      <h2>Phiên Gần Nhất</h2>
                    </div>
                    <button type="button" className={styles.textAction} onClick={() => setActiveTab('sessions')}>
                      Tất cả →
                    </button>
                  </div>

                  <div className={styles.miniFeed}>
                    {(data?.recentActivity || []).slice(0, 5).map((log) => (
                      <div key={log.id} className={styles.feedRow}>
                        <div>
                          <span className={styles.feedSource}>{CHANNEL_META[log.source]?.label || log.source}</span>
                          <span className={styles.feedDevice}>
                            {log.device} · {log.browser}
                          </span>
                        </div>
                        <div className={styles.feedRight}>
                          {log.hasDownloadedCv && <span className={styles.cvTag}>CV</span>}
                          <span className={styles.feedTime}>{new Date(log.timestamp).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                      </div>
                    ))}
                    {(!data?.recentActivity || data.recentActivity.length === 0) && <div className={styles.emptyCompact}>Chưa có phiên truy cập nào.</div>}
                  </div>
                </section>
              </div>
            </div>
          )}

          {/* ================= VIEW 2: LINKS & CHANNELS ================= */}
          {activeTab === 'channels' && (
            <div className={styles.viewStack}>
              <div className={styles.sectionHeading}>
                <div>
                  <h1>Campaign Link Builder & Attribution</h1>
                  <p>Tạo đường dẫn gắn thẻ nguồn (Zalo, LinkedIn, CV PDF, GitHub) chỉ với 1 cú nhấp để đo lường chính xác kênh nào mang lại nhà tuyển dụng.</p>
                </div>
              </div>

              <section className={styles.cardPanel}>
                <div className={styles.panelHeader}>
                  <div>
                    <span className={styles.panelEyebrow}>TRACKING URL GENERATOR</span>
                    <h2>Tạo Nhanh Link Chiến Dịch</h2>
                  </div>
                </div>

                {/* 1-Click Presets */}
                <div className={styles.presetRow}>
                  <span className={styles.presetHint}>Mẫu 1-Click:</span>
                  {QUICK_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      className={clsx(styles.presetChip, genPlatform === preset.platform && genCampaign === preset.campaign && styles.presetChipActive)}
                      onClick={() => {
                        setGenPlatform(preset.platform);
                        setGenCampaign(preset.campaign);
                      }}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <div className={styles.formGrid}>
                  <div className={styles.fieldGroup}>
                    <label htmlFor="admin-domain">Domain Gốc</label>
                    <select id="admin-domain" value={baseDomain} onChange={(e) => setBaseDomain(e.target.value)}>
                      <option value="https://ngvanduc.id.vn">https://ngvanduc.id.vn</option>
                      <option value="https://www.net-s.id.vn">https://www.net-s.id.vn</option>
                    </select>
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="admin-platform">Kênh Nguồn (ref)</label>
                    <select id="admin-platform" value={genPlatform} onChange={(e) => setGenPlatform(e.target.value)}>
                      <option value="linkedin">LinkedIn</option>
                      <option value="zalo">Zalo</option>
                      <option value="github">GitHub</option>
                      <option value="direct">Direct / CV PDF</option>
                      <option value="facebook">Facebook</option>
                      <option value="instagram">Instagram</option>
                    </select>
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="admin-campaign">Tên Chiến Dịch (utm_campaign)</label>
                    <input id="admin-campaign" type="text" value={genCampaign} onChange={(e) => setGenCampaign(e.target.value)} placeholder="vd: apply_fpt_intern" />
                  </div>
                </div>

                <div className={styles.outputBox}>
                  <code className={styles.urlText}>{generatedAffiliateUrl}</code>
                  <button type="button" className={styles.primaryBtn} onClick={handleCopyLink}>
                    {copySuccess ? 'Copied ✓' : 'Copy Tracking URL'}
                  </button>
                </div>
              </section>

              <section className={styles.cardPanel}>
                <div className={styles.panelHeader}>
                  <div>
                    <span className={styles.panelEyebrow}>CHANNEL PERFORMANCE TABLE</span>
                    <h2>Hiệu Quả Chuyển Đổi Theo Nguồn</h2>
                  </div>
                </div>

                <div className={styles.tableScrollWrap}>
                  <table className={styles.cleanTable}>
                    <thead>
                      <tr>
                        <th>Kênh Tiếp Cận</th>
                        <th>Số Phiên</th>
                        <th>Lượt Tải CV</th>
                        <th>Tỷ Lệ Chuyển Đổi</th>
                        <th>Đánh Giá Tín Hiệu</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sourcesList.map((item) => (
                        <tr key={item.source}>
                          <td>
                            <span className={styles.sourceCell}>
                              <i style={{ backgroundColor: item.color }} />
                              <strong>{item.label}</strong>
                            </span>
                          </td>
                          <td className={styles.numCell}>{item.count}</td>
                          <td className={styles.numCell}>{item.cvDownloads}</td>
                          <td>
                            <span className={styles.rateBadge}>{item.conversionRate}%</span>
                          </td>
                          <td>
                            {item.cvDownloads > 0 ? (
                              <span className={styles.statusHigh}>Chuyển đổi cao (Có tải CV)</span>
                            ) : item.count > 0 ? (
                              <span className={styles.statusMid}>Đã thu hút lượt xem</span>
                            ) : (
                              <span className={styles.statusIdle}>Chưa có lưu lượng</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* ================= VIEW 3: SESSIONS & CV LOGS ================= */}
          {activeTab === 'sessions' && (
            <div className={styles.viewStack}>
              <div className={styles.sectionHeading}>
                <div>
                  <h1>Visitor Sessions & CV Download Logs</h1>
                  <p>Tra cứu lịch sử phiên truy cập chi tiết, lộ trình các trang đã xem và lọc riêng những khách đã tải CV.</p>
                </div>
              </div>

              <section className={styles.cardPanel}>
                <div className={styles.filterToolbar}>
                  <input
                    type="search"
                    className={styles.searchInput}
                    placeholder="Tìm theo nguồn, thiết bị, trình duyệt, đường dẫn..."
                    value={logSearch}
                    onChange={(e) => setLogSearch(e.target.value)}
                  />

                  <div className={styles.pillFilters}>
                    {['all', 'linkedin', 'zalo', 'github', 'facebook', 'direct'].map((ch) => (
                      <button key={ch} type="button" className={clsx(styles.filterChip, logFilterChannel === ch && styles.filterChipActive)} onClick={() => setLogFilterChannel(ch)}>
                        {ch === 'all' ? 'All Channels' : CHANNEL_META[ch]?.label || ch}
                      </button>
                    ))}

                    <button type="button" className={clsx(styles.filterChip, logFilterCvOnly && styles.cvFilterActive)} onClick={() => setLogFilterCvOnly((v) => !v)}>
                      CV Downloaded Only
                    </button>
                  </div>
                </div>

                <div className={styles.tableScrollWrap}>
                  <table className={styles.cleanTable}>
                    <thead>
                      <tr>
                        <th>Thời Gian</th>
                        <th>Nguồn</th>
                        <th>Thiết Bị & OS</th>
                        <th>Trình Duyệt</th>
                        <th>Lộ Trình Xem Trang</th>
                        <th>Trạng Thái CV</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredLogs.map((log) => (
                        <tr key={log.id}>
                          <td className={styles.monoText}>{new Date(log.timestamp).toLocaleString('vi-VN')}</td>
                          <td>
                            <span className={styles.sourceCell}>
                              <i
                                style={{
                                  backgroundColor: CHANNEL_META[log.source]?.color || '#64748b',
                                }}
                              />
                              <strong>{CHANNEL_META[log.source]?.label || log.source}</strong>
                            </span>
                          </td>
                          <td>
                            {log.device} · {log.os}
                          </td>
                          <td>{log.browser}</td>
                          <td className={styles.pathCell}>{(log.pagesVisited || ['/']).join(' → ')}</td>
                          <td>{log.hasDownloadedCv ? <span className={styles.cvDownloadedBadge}>✓ Downloaded CV</span> : <span className={styles.statusIdle}>—</span>}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {filteredLogs.length === 0 && (
                    <div className={styles.emptyPanel}>
                      <strong>Không tìm thấy phiên truy cập phù hợp</strong>
                      <p>Thử bỏ chọn bộ lọc hoặc làm mới dữ liệu sau khi có lượt truy cập mới.</p>
                    </div>
                  )}
                </div>
              </section>
            </div>
          )}

          {/* ================= VIEW 4: SYSTEM & SECURITY ================= */}
          {activeTab === 'security' && (
            <div className={styles.viewStack}>
              <div className={styles.sectionHeading}>
                <div>
                  <h1>Security Architecture & Maintenance</h1>
                  <p>Quản lý cơ chế tàng hình 404 Cloaking, đồng bộ dữ liệu và làm sạch dữ liệu thử nghiệm.</p>
                </div>
              </div>

              <div className={styles.twoCol}>
                <section className={styles.cardPanel}>
                  <div className={styles.panelHeader}>
                    <div>
                      <span className={styles.panelEyebrow}>STEALTH PROTECTION</span>
                      <h2>Cơ Chế Bảo Vệ Hiện Hành</h2>
                    </div>
                  </div>

                  <div className={styles.securitySpecList}>
                    <div className={styles.specItem}>
                      <span className={styles.specKey}>404 CLOAKING GATE</span>
                      <p>
                        Mọi truy cập trái phép vào <code>/admin</code> đều trả về trang <code>404 Not Found</code> nguyên bản của Next.js — không lộ sự tồn tại của trang quản trị.
                      </p>
                    </div>
                    <div className={styles.specItem}>
                      <span className={styles.specKey}>HMAC-SHA256 SESSION</span>
                      <p>Phiên đăng nhập được ký mật mã học trong HTTP-Only Cookie (thời hạn 30 ngày), chống giả mạo phía client.</p>
                    </div>
                    <div className={styles.specItem}>
                      <span className={styles.specKey}>DUAL PERSISTENCE ENGINE</span>
                      <p>Đồng bộ song song lên Firebase Cloud Firestore kèm bộ lưu trữ JSON dự phòng nội bộ chống mất dữ liệu.</p>
                    </div>
                  </div>
                </section>

                <section className={styles.cardPanel}>
                  <div className={styles.panelHeader}>
                    <div>
                      <span className={styles.panelEyebrow}>ADMIN OPERATIONS</span>
                      <h2>Thao Tác Quản Trị An Toàn</h2>
                    </div>
                  </div>

                  <div className={styles.actionBlocks}>
                    <div className={styles.actionItem}>
                      <div>
                        <h3>Khóa Phiên & Bật Lại Tàng Hình 404</h3>
                        <p>
                          Xóa ngay cookie phiên quản trị trên trình duyệt này và đưa đường dẫn <code>/admin</code> về trạng thái 404.
                        </p>
                      </div>
                      <button type="button" className={styles.lockBtn} onClick={handleLockAndStealth}>
                        Lock & Return to 404
                      </button>
                    </div>

                    <div className={styles.actionItem}>
                      <div>
                        <h3>Xóa Dữ Liệu Thử Nghiệm (Reset Analytics)</h3>
                        <p>Đặt lại bộ đếm phiên cục bộ về 0 trước khi bắt đầu đợt gửi CV chính thức.</p>
                      </div>

                      <div className={styles.wipeActions}>
                        <button type="button" className={clsx(styles.dangerBtn, confirmWipe && styles.dangerConfirm)} onClick={handleClearData} disabled={isClearing}>
                          {isClearing ? 'Clearing...' : confirmWipe ? 'Confirm Wipe Now' : 'Wipe Test Data'}
                        </button>
                        {confirmWipe && (
                          <button type="button" className={styles.ghostBtn} onClick={() => setConfirmWipe(false)}>
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}
