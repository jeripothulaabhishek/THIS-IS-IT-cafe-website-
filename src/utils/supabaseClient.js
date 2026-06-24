import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Fallback Mock Client if Supabase is not configured
class LocalStorageMockSupabase {
  constructor() {
    this.storageKeys = {
      reservations: 'this_is_it_reservations',
      leads: 'this_is_it_newsletter_leads',
      contacts: 'this_is_it_contacts',
      analytics: 'this_is_it_analytics',
    };
    
    // Initialize LocalStorage with mock/empty arrays if they don't exist
    Object.values(this.storageKeys).forEach(key => {
      if (!localStorage.getItem(key)) {
        localStorage.setItem(key, JSON.stringify([]));
      }
    });

    // Populate initial dummy data for a rich admin dashboard experience if empty
    this.seedInitialData();
  }

  seedInitialData() {
    const reservationsKey = this.storageKeys.reservations;
    const reservations = JSON.parse(localStorage.getItem(reservationsKey) || '[]');
    if (reservations.length === 0) {
      const dummyReservations = [
        { id: '1', name: 'Aarav Mehta', phone: '+91 98765 43210', guests: 2, date: '2026-06-25', time: '19:00', occasion: 'Coffee Date', special_request: 'Window seat if possible', created_at: new Date(Date.now() - 3600000 * 2).toISOString() },
        { id: '2', name: 'Ananya Roy', phone: '+91 87654 32109', guests: 4, date: '2026-06-26', time: '18:30', occasion: 'Birthday', special_request: 'Quiet corner, bringing a cake', created_at: new Date(Date.now() - 3600000 * 12).toISOString() },
        { id: '3', name: 'Rohan Sharma', phone: '+91 76543 21098', guests: 3, date: '2026-06-25', time: '15:00', occasion: 'Work Session', special_request: 'Need high-speed WiFi near power sockets', created_at: new Date(Date.now() - 3600000 * 24).toISOString() },
        { id: '4', name: 'Kavya Reddy', phone: '+91 91234 56789', guests: 6, date: '2026-06-27', time: '11:00', occasion: 'Brunch', special_request: 'Outdoor garden seating area preferred', created_at: new Date(Date.now() - 3600000 * 48).toISOString() }
      ];
      localStorage.setItem(reservationsKey, JSON.stringify(dummyReservations));
    }

    const leadsKey = this.storageKeys.leads;
    const leads = JSON.parse(localStorage.getItem(leadsKey) || '[]');
    if (leads.length === 0) {
      const dummyLeads = [
        { id: '1', email: 'priya@gmail.com', created_at: new Date(Date.now() - 3600000 * 4).toISOString() },
        { id: '2', email: 'rahul.s@outlook.com', created_at: new Date(Date.now() - 3600000 * 16).toISOString() },
        { id: '3', email: 'siddharth@yahoo.com', created_at: new Date(Date.now() - 3600000 * 30).toISOString() }
      ];
      localStorage.setItem(leadsKey, JSON.stringify(dummyLeads));
    }

    const contactsKey = this.storageKeys.contacts;
    const contacts = JSON.parse(localStorage.getItem(contactsKey) || '[]');
    if (contacts.length === 0) {
      const dummyContacts = [
        { id: '1', name: 'Vikram Singh', email: 'vikram@yahoo.com', message: 'Do you offer catering for private parties of 30+ guests?', created_at: new Date(Date.now() - 3600000 * 6).toISOString() }
      ];
      localStorage.setItem(contactsKey, JSON.stringify(dummyContacts));
    }

    const analyticsKey = this.storageKeys.analytics;
    const analytics = JSON.parse(localStorage.getItem(analyticsKey) || '[]');
    if (analytics.length === 0) {
      const dummyAnalytics = [
        { id: '1', event_type: 'page_view', path: '/', created_at: new Date(Date.now() - 3600000 * 1).toISOString() },
        { id: '2', event_type: 'whatsapp_click', destination: 'reservation', created_at: new Date(Date.now() - 3600000 * 3).toISOString() },
        { id: '3', event_type: 'page_view', path: '/best-korean-food-hyderabad', created_at: new Date(Date.now() - 3600000 * 5).toISOString() }
      ];
      localStorage.setItem(analyticsKey, JSON.stringify(dummyAnalytics));
    }
  }

  from(table) {
    const key = this.storageKeys[table];
    if (!key) throw new Error(`Table ${table} not recognized in LocalStorageMockSupabase`);

    return {
      select: (columns = '*') => {
        return {
          order: (column, { ascending = true } = {}) => {
            return {
              then: (onfulfilled) => {
                const data = JSON.parse(localStorage.getItem(key) || '[]');
                const sorted = [...data].sort((a, b) => {
                  if (a[column] < b[column]) return ascending ? -1 : 1;
                  if (a[column] > b[column]) return ascending ? 1 : -1;
                  return 0;
                });
                onfulfilled({ data: sorted, error: null });
                return Promise.resolve({ data: sorted, error: null });
              }
            };
          },
          then: (onfulfilled) => {
            const data = JSON.parse(localStorage.getItem(key) || '[]');
            onfulfilled({ data, error: null });
            return Promise.resolve({ data, error: null });
          }
        };
      },
      insert: (records) => {
        return {
          select: () => {
            return {
              single: () => {
                return {
                  then: (onfulfilled) => {
                    const data = JSON.parse(localStorage.getItem(key) || '[]');
                    const toInsert = Array.isArray(records) ? records : [records];
                    const timestamped = toInsert.map(record => ({
                      id: Math.random().toString(36).substr(2, 9),
                      created_at: new Date().toISOString(),
                      ...record
                    }));
                    const updated = [...data, ...timestamped];
                    localStorage.setItem(key, JSON.stringify(updated));
                    onfulfilled({ data: timestamped[0], error: null });
                    return Promise.resolve({ data: timestamped[0], error: null });
                  }
                };
              },
              then: (onfulfilled) => {
                const data = JSON.parse(localStorage.getItem(key) || '[]');
                const toInsert = Array.isArray(records) ? records : [records];
                const timestamped = toInsert.map(record => ({
                  id: Math.random().toString(36).substr(2, 9),
                  created_at: new Date().toISOString(),
                  ...record
                }));
                const updated = [...data, ...timestamped];
                localStorage.setItem(key, JSON.stringify(updated));
                onfulfilled({ data: timestamped, error: null });
                return Promise.resolve({ data: timestamped, error: null });
              }
            };
          },
          then: (onfulfilled) => {
            const data = JSON.parse(localStorage.getItem(key) || '[]');
            const toInsert = Array.isArray(records) ? records : [records];
            const timestamped = toInsert.map(record => ({
              id: Math.random().toString(36).substr(2, 9),
              created_at: new Date().toISOString(),
              ...record
            }));
            const updated = [...data, ...timestamped];
            localStorage.setItem(key, JSON.stringify(updated));
            onfulfilled({ data: timestamped, error: null });
            return Promise.resolve({ data: timestamped, error: null });
          }
        };
      },
      delete: () => {
        return {
          eq: (column, value) => {
            return {
              then: (onfulfilled) => {
                const data = JSON.parse(localStorage.getItem(key) || '[]');
                const filtered = data.filter(item => item[column] !== value);
                localStorage.setItem(key, JSON.stringify(filtered));
                onfulfilled({ data: filtered, error: null });
                return Promise.resolve({ data: filtered, error: null });
              }
            };
          }
        };
      }
    };
  }
}

// Log state to reassure developers and clients
let supabase;
const isHttpUrl = (url) => {
  return typeof url === 'string' && (url.startsWith('http://') || url.startsWith('https://'));
};

if (supabaseUrl && supabaseAnonKey && isHttpUrl(supabaseUrl)) {
  console.log('⚡ This Is It Cafe: Connected to Live Supabase');
  supabase = createClient(supabaseUrl, supabaseAnonKey);
} else {
  console.warn('⚠️ This Is It Cafe: Supabase credentials missing or invalid. Falling back to LocalStorage Client Mode.');
  supabase = new LocalStorageMockSupabase();
}

export { supabase };
