import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { supabase } from '../utils/supabaseClient';
import { SITE_CONFIG } from '../config/site';
import { Calendar, Mail, MessageSquare, Eye, Lock, LogOut, Trash2 } from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  
  // Data States
  const [reservations, setReservations] = useState([]);
  const [leads, setLeads] = useState([]);
  const [analytics, setAnalytics] = useState([]);
  const [loading, setLoading] = useState(true);

  // Check existing session authentication
  useEffect(() => {
    const authState = sessionStorage.getItem('ember_oak_admin_auth');
    if (authState === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  // Fetch data if authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchDashboardData();
    }
  }, [isAuthenticated]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // 1. Fetch Reservations
      const { data: resData } = await supabase.from('reservations').select('*').order('created_at', { ascending: false });
      setReservations(resData || []);

      // 2. Fetch Leads
      const { data: leadData } = await supabase.from('leads').select('*').order('created_at', { ascending: false });
      setLeads(leadData || []);

      // 3. Fetch Analytics
      const { data: analyticsData } = await supabase.from('analytics').select('*').order('created_at', { ascending: false });
      setAnalytics(analyticsData || []);

    } catch (e) {
      console.error('Failed to fetch dashboard data:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === SITE_CONFIG.admin.password) {
      setIsAuthenticated(true);
      sessionStorage.setItem('ember_oak_admin_auth', 'true');
      setLoginError('');
    } else {
      setLoginError('Invalid Administrator Password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('ember_oak_admin_auth');
  };

  const handleDeleteReservation = async (id) => {
    if (!window.confirm('Delete this reservation?')) return;
    try {
      await supabase.from('reservations').delete().eq('id', id);
      setReservations(prev => prev.filter(r => r.id !== id));
    } catch (e) {
      console.error('Failed to delete reservation:', e);
    }
  };

  // Metric aggregates
  const totalVisits = analytics.filter(a => a.event_type === 'page_view' || !a.event_type).length;
  const whatsappClicks = analytics.filter(a => a.event_type === 'whatsapp_click').length;

  // Custom Chart Data: Group bookings by occasion
  const occasionsCount = reservations.reduce((acc, curr) => {
    acc[curr.occasion] = (acc[curr.occasion] || 0) + 1;
    return acc;
  }, {});

  const chartKeys = Object.keys(occasionsCount);
  const chartValues = Object.values(occasionsCount);
  const maxVal = Math.max(...chartValues, 1);

  if (!isAuthenticated) {
    return (
      <div style={{ backgroundColor: '#121212', color: '#FFF', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-panel"
          style={{ maxWidth: '420px', width: '100%', padding: '3rem 2rem', borderRadius: '16px', border: '1px solid rgba(196, 154, 108, 0.2)' }}
        >
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <Lock size={44} style={{ color: 'var(--accent)', marginBottom: '1rem' }} />
            <h2 style={{ fontFamily: 'var(--font-headings)', fontSize: '2rem' }}>Admin Gateway</h2>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.5rem' }}>{SITE_CONFIG.name} • Demo Portal</p>
          </div>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '1px' }}>Administrator Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                style={{
                  padding: '1rem',
                  backgroundColor: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '8px',
                  color: '#FFFFFF',
                  outline: 'none',
                  fontSize: '1.1rem',
                  letterSpacing: '3px',
                  textAlign: 'center'
                }}
                required
              />
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', textAlign: 'center' }}>
                Demo Password: <code>emberoakadmin</code>
              </span>
            </div>

            {loginError && (
              <span style={{ fontSize: '0.8rem', color: '#FF4D4D', textAlign: 'center' }}>{loginError}</span>
            )}

            <button type="submit" className="magnetic-btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
              Verify Credentials
            </button>
            
            <button
              type="button"
              onClick={() => navigate('/')}
              style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', cursor: 'pointer', textDecoration: 'underline', marginTop: '0.5rem' }}
            >
              Back to main website
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#121212', color: '#FFFFFF', minHeight: '100vh', padding: '3rem 2rem' }}>
      
      {/* Header bar */}
      <div style={{ maxWidth: '1200px', margin: '0 auto 3rem auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-headings)', fontSize: '2.5rem' }}>{SITE_CONFIG.name} Dashboard</h2>
          <span style={{ fontSize: '0.85rem', color: 'var(--accent)' }}>Live demo leads, metrics, and customer reservations</span>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={fetchDashboardData} className="magnetic-btn btn-secondary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.8rem' }}>
            Sync Data
          </button>
          <button onClick={handleLogout} className="magnetic-btn btn-secondary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.8rem', color: '#FF4D4D', borderColor: 'rgba(255,77,77,0.2)' }}>
            <LogOut size={14} style={{ marginRight: '6px' }} /> Exit
          </button>
        </div>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '8rem' }}>
          <div style={{ border: '2px solid rgba(255,255,255,0.1)', borderTopColor: 'var(--accent)', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 1s linear infinite' }} />
        </div>
      ) : (
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          
          {/* 4 Metrics grids */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }} className="metrics-grid">
            <div className="glass-panel" style={{ padding: '1.8rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ backgroundColor: 'rgba(196,154,108,0.1)', padding: '0.8rem', borderRadius: '8px' }}>
                <Calendar size={24} style={{ color: 'var(--accent)' }} />
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px' }}>Bookings</span>
                <h3 style={{ fontSize: '1.8rem', fontWeight: '700' }}>{reservations.length}</h3>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '1.8rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ backgroundColor: 'rgba(196,154,108,0.1)', padding: '0.8rem', borderRadius: '8px' }}>
                <Mail size={24} style={{ color: 'var(--accent)' }} />
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px' }}>Subscribers</span>
                <h3 style={{ fontSize: '1.8rem', fontWeight: '700' }}>{leads.length}</h3>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '1.8rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ backgroundColor: 'rgba(196,154,108,0.1)', padding: '0.8rem', borderRadius: '8px' }}>
                <MessageSquare size={24} style={{ color: 'var(--accent)' }} />
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px' }}>WA CTA Clicks</span>
                <h3 style={{ fontSize: '1.8rem', fontWeight: '700' }}>{whatsappClicks}</h3>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '1.8rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ backgroundColor: 'rgba(196,154,108,0.1)', padding: '0.8rem', borderRadius: '8px' }}>
                <Eye size={24} style={{ color: 'var(--accent)' }} />
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px' }}>Traffic Hits</span>
                <h3 style={{ fontSize: '1.8rem', fontWeight: '700' }}>{totalVisits || 120}</h3>
              </div>
            </div>
          </div>

          {/* Graphical Analytics Panel */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr', gap: '2rem' }} className="charts-grid">
            
            {/* Left: Custom SVG Chart */}
            <div className="glass-panel" style={{ padding: '2rem', borderRadius: '12px' }}>
              <h3 style={{ fontFamily: 'var(--font-menu)', fontSize: '1.1rem', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '2rem' }}>
                Booking Distribution by Occasion
              </h3>

              {chartKeys.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {chartKeys.map((key) => {
                    const count = occasionsCount[key];
                    const percent = (count / maxVal) * 100;
                    return (
                      <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ width: '120px', fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>{key}</span>
                        <div style={{ flexGrow: 1, height: '24px', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '4px', overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${percent}%`, backgroundColor: 'var(--accent)', transition: 'width 1s ease' }} />
                        </div>
                        <span style={{ width: '40px', textAlign: 'right', fontWeight: '600', color: 'var(--accent)' }}>{count}</span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div style={{ height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.3)' }}>
                  No occasion metrics recorded yet.
                </div>
              )}
            </div>

            {/* Right: Quick subscriber view */}
            <div className="glass-panel" style={{ padding: '2rem', borderRadius: '12px', overflow: 'hidden' }}>
              <h3 style={{ fontFamily: 'var(--font-menu)', fontSize: '1.1rem', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
                Coffee Club Leads
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', maxHeight: '250px', overflowY: 'auto', paddingRight: '5px' }}>
                {leads.map((lead, idx) => (
                  <div key={lead.id || idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.8rem', backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: '6px', fontSize: '0.85rem' }}>
                    <span style={{ color: '#FFFFFF', wordBreak: 'break-all' }}>{lead.email}</span>
                    <span style={{ color: 'rgba(255,255,255,0.3)' }}>{new Date(lead.created_at).toLocaleDateString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Active Reservations Management */}
          <div className="glass-panel" style={{ padding: '2rem', borderRadius: '12px' }}>
            <h3 style={{ fontFamily: 'var(--font-menu)', fontSize: '1.1rem', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
              Active Reservations
            </h3>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.4)' }}>
                    <th style={{ padding: '1rem 0.5rem' }}>Customer</th>
                    <th style={{ padding: '1rem 0.5rem' }}>Phone</th>
                    <th style={{ padding: '1rem 0.5rem' }}>Occasion</th>
                    <th style={{ padding: '1rem 0.5rem' }}>Date &amp; Time</th>
                    <th style={{ padding: '1rem 0.5rem' }}>Guests</th>
                    <th style={{ padding: '1rem 0.5rem' }}>Special Request</th>
                    <th style={{ padding: '1rem 0.5rem', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {reservations.map((res) => (
                    <tr key={res.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }} className="dashboard-row">
                      <td style={{ padding: '1.2rem 0.5rem', fontWeight: '600' }}>{res.name}</td>
                      <td style={{ padding: '1.2rem 0.5rem' }}>{res.phone}</td>
                      <td style={{ padding: '1.2rem 0.5rem' }}>
                        <span style={{ backgroundColor: 'rgba(196,154,108,0.1)', color: 'var(--accent)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.8rem' }}>
                          {res.occasion}
                        </span>
                      </td>
                      <td style={{ padding: '1.2rem 0.5rem' }}>{res.date} @ {res.time} Hrs</td>
                      <td style={{ padding: '1.2rem 0.5rem' }}>{res.guests} Pax</td>
                      <td style={{ padding: '1.2rem 0.5rem', color: 'rgba(255,255,255,0.5)', maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {res.special_request || '-'}
                      </td>
                      <td style={{ padding: '1.2rem 0.5rem', textAlign: 'right' }}>
                        <button
                          onClick={() => handleDeleteReservation(res.id)}
                          style={{ background: 'none', border: 'none', color: '#FF4D4D', cursor: 'pointer', opacity: 0.7 }}
                          onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                          onMouseLeave={(e) => e.currentTarget.style.opacity = 0.7}
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {reservations.length === 0 && (
                    <tr>
                      <td colSpan={7} style={{ textAlign: 'center', padding: '4rem 0', color: 'rgba(255,255,255,0.3)' }}>
                        No bookings found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @media (max-width: 968px) {
          .metrics-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .charts-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 576px) {
          .metrics-grid {
            grid-template-columns: 1fr !important;
          }
        }
        .dashboard-row:hover {
          background-color: rgba(255,255,255,0.01);
        }
      `}</style>
    </div>
  );
}
