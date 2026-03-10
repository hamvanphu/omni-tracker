import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { ShieldAlert, LogOut, Settings, LayoutDashboard, Plus, Car, CreditCard, Smartphone, HardDrive, Trash2, Bell, Menu } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { api } from './api';
import { format, differenceInDays } from 'date-fns';
import { AuthProvider, useAuth } from './AuthContext';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';
import SettingsPage from './SettingsPage';

/* ─────────────────────── Protected Route ─────────────────────── */
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen bg-[#0f172a] flex items-center justify-center text-slate-400">Đang tải...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

/* ─────────────────────── Create Asset Modal ─────────────────────── */
function CreateAssetForm({ onClose, onCreated }: { onClose: () => void; onCreated: () => void }) {
  const [category, setCategory] = useState('VEHICLE');
  const [name, setName] = useState('');
  const [rootExpiryDate, setRootExpiryDate] = useState('');
  const [reminderDays, setReminderDays] = useState('7');
  const [licensePlate, setLicensePlate] = useState('');
  const [currentOdometer, setOdometer] = useState('');
  const [billingCycle, setBillingCycle] = useState('MONTHLY');
  const [cost, setCost] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [carrier, setCarrier] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      let details = {};
      if (category === 'VEHICLE') details = { licensePlate, currentOdometer };
      else if (category === 'SUBSCRIPTION') details = { billingCycle, cost };
      else if (category === 'SIM') details = { phoneNumber, carrier };
      await api.post('/assets', { name, category, rootExpiryDate, reminderDays, details });
      onCreated();
    } catch (e: any) {
      alert('Error: ' + (e.response?.data?.details || e.message));
    } finally {
      setSaving(false);
    }
  };

  const inputCls = 'w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all';

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div className="glass max-w-lg w-full rounded-2xl p-6 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-2xl font-bold mb-6 text-white">Thêm Tài sản Mới</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Loại Tài sản</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputCls}>
              <option value="VEHICLE">🚗 Xe cộ</option>
              <option value="SUBSCRIPTION">📱 Gói đăng ký</option>
              <option value="SIM">📶 SIM / Data</option>
              <option value="OTHER">📁 Khác</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Tên / Định danh</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} className={inputCls} placeholder="VD: Honda Civic, Netflix" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Ngày hết hạn</label>
              <input required type="date" value={rootExpiryDate} onChange={(e) => setRootExpiryDate(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Nhắc trước (ngày)</label>
              <input type="number" value={reminderDays} onChange={(e) => setReminderDays(e.target.value)} className={inputCls} />
            </div>
          </div>
          <div className="pt-4 border-t border-slate-700 space-y-4">
            {category === 'VEHICLE' && (<>
              <div><label className="block text-sm font-medium text-slate-300 mb-1">Biển số</label>
              <input value={licensePlate} onChange={(e) => setLicensePlate(e.target.value)} className={inputCls} placeholder="29A-123.45" /></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1">Số ODO (km)</label>
              <input type="number" value={currentOdometer} onChange={(e) => setOdometer(e.target.value)} className={inputCls} placeholder="50000" /></div>
            </>)}
            {category === 'SUBSCRIPTION' && (<>
              <div><label className="block text-sm font-medium text-slate-300 mb-1">Chu kỳ</label>
              <select value={billingCycle} onChange={(e) => setBillingCycle(e.target.value)} className={inputCls}>
                <option value="MONTHLY">Hàng tháng</option><option value="YEARLY">Hàng năm</option>
              </select></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1">Chi phí</label>
              <input type="number" step="0.01" value={cost} onChange={(e) => setCost(e.target.value)} className={inputCls} placeholder="11.99" /></div>
            </>)}
            {category === 'SIM' && (<>
              <div><label className="block text-sm font-medium text-slate-300 mb-1">Số điện thoại</label>
              <input value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className={inputCls} placeholder="+84 987 654 321" /></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-1">Nhà mạng</label>
              <input value={carrier} onChange={(e) => setCarrier(e.target.value)} className={inputCls} placeholder="Viettel" /></div>
            </>)}
          </div>
          <div className="flex gap-3 justify-end mt-6">
            <button type="button" onClick={onClose} className="px-5 py-2.5 text-slate-300 hover:text-white font-medium transition-colors">Hủy</button>
            <button type="submit" disabled={saving} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-lg font-medium shadow-lg shadow-blue-500/20 transition-all">
              {saving ? 'Đang lưu...' : 'Lưu Tài sản'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ─────────────────────── Dashboard ─────────────────────── */
function Dashboard() {
  const [assets, setAssets] = useState<any[]>([]);
  const [reminders, setReminders] = useState<any[]>([]);
  const [showCreateAsset, setShowCreateAsset] = useState(false);

  const fetchData = async () => {
    try {
      const [assRes, remRes] = await Promise.all([api.get('/assets'), api.get('/reminders/due')]);
      setAssets(assRes.data);
      setReminders(remRes.data);
    } catch (e) { console.error(e); }
  };

  useEffect(() => { fetchData(); }, []);

  const dismissReminder = async (id: string) => { await api.post(`/reminders/${id}/dismiss`); fetchData(); };
  const snoozeReminder = async (id: string) => { await api.post(`/reminders/${id}/snooze`, { snoozeDays: 7 }); fetchData(); };
  const deleteAsset = async (id: string) => {
    if (!confirm('Bạn có chắc chắn muốn xóa tài sản này?')) return;
    await api.delete(`/assets/${id}`);
    fetchData();
  };

  const catLabel: Record<string, string> = { VEHICLE: 'Xe cộ', SUBSCRIPTION: 'Gói đăng ký', SIM: 'SIM / Data', OTHER: 'Khác' };
  const statusLabel: Record<string, string> = { ACTIVE: 'Hoạt động', EXPIRING: 'Sắp hết', EXPIRED: 'Đã hết hạn' };

  return (
    <div className="p-4 sm:p-8 pb-32 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Bảng điều khiển</h1>
        <button onClick={() => setShowCreateAsset(true)} className="flex items-center px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium shadow-lg shadow-blue-500/20 transition-all w-full sm:w-auto justify-center">
          <Plus className="w-5 h-5 mr-2" />Thêm Tài sản
        </button>
      </div>

      {reminders.length > 0 && (
        <div className="mb-10">
          <h2 className="text-lg font-semibold text-slate-400 mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5 text-red-500 animate-pulse" />CẦN XỬ LÝ NGAY ({reminders.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {reminders.map((rem) => {
              const days = differenceInDays(new Date(rem.asset.rootExpiryDate), new Date());
              const isCritical = days <= 3;
              return (
                <div key={rem.id} className={`glass p-5 rounded-xl flex items-start gap-4 border-l-4 ${isCritical ? 'border-red-500 bg-red-500/5' : 'border-amber-500 bg-amber-500/5'}`}>
                  <div className={`p-3 rounded-xl shrink-0 ${isCritical ? 'bg-red-500/20 text-red-500' : 'bg-amber-500/20 text-amber-500'}`}>
                    <ShieldAlert className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white truncate">[{catLabel[rem.asset.category] || rem.asset.category}] {rem.asset.name}</h3>
                    <p className="text-sm text-slate-400 mt-1">{days < 0 ? `Đã hết hạn ${Math.abs(days)} ngày trước!` : days === 0 ? 'Hết hạn HÔM NAY!' : `Còn ${days} ngày!`}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button onClick={() => snoozeReminder(rem.id)} className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-medium transition-colors">Nhắc lại (7 ngày)</button>
                      <button onClick={() => dismissReminder(rem.id)} className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg border border-slate-700 text-sm font-medium transition-colors">Bỏ qua</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div>
        <h2 className="text-lg font-semibold text-slate-400 mb-4">TÀI SẢN CỦA BẠN ({assets.length})</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {assets.map((asset) => (
            <div key={asset.id} className="glass p-5 rounded-xl flex flex-col hover:border-slate-600 transition-colors group relative">
              <button onClick={() => deleteAsset(asset.id)} className="absolute top-3 right-3 p-1.5 text-slate-600 hover:text-red-400 hover:bg-red-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all" title="Xóa">
                <Trash2 className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-blue-400 border border-slate-700 shrink-0">
                  {asset.category === 'VEHICLE' && <Car className="w-5 h-5" />}
                  {asset.category === 'SUBSCRIPTION' && <CreditCard className="w-5 h-5" />}
                  {asset.category === 'SIM' && <Smartphone className="w-5 h-5" />}
                  {asset.category === 'OTHER' && <HardDrive className="w-5 h-5" />}
                </div>
                <div className="min-w-0"><h3 className="font-medium text-slate-200 truncate">{asset.name}</h3><p className="text-xs text-slate-500 font-medium">{catLabel[asset.category] || asset.category}</p></div>
              </div>
              <div className="mt-auto space-y-2 text-sm text-slate-400">
                <div className="flex justify-between border-t border-slate-800 pt-3"><span>Trạng thái:</span>
                  <span className={`font-medium ${asset.status === 'ACTIVE' ? 'text-emerald-400' : asset.status === 'EXPIRED' ? 'text-red-400' : 'text-amber-400'}`}>{statusLabel[asset.status] || asset.status}</span>
                </div>
                <div className="flex justify-between"><span>Hết hạn:</span><span className="text-slate-300">{asset.rootExpiryDate ? format(new Date(asset.rootExpiryDate), 'dd/MM/yyyy') : 'N/A'}</span></div>
              </div>
            </div>
          ))}
          {assets.length === 0 && (
            <div className="col-span-full p-12 text-center border-2 border-dashed border-slate-800 rounded-2xl">
              <p className="text-slate-500 font-medium">Chưa có tài sản nào.</p>
              <button onClick={() => setShowCreateAsset(true)} className="mt-4 text-blue-400 hover:text-blue-300 font-medium">Thêm tài sản đầu tiên</button>
            </div>
          )}
        </div>
      </div>
      {showCreateAsset && <CreateAssetForm onClose={() => setShowCreateAsset(false)} onCreated={() => { setShowCreateAsset(false); fetchData(); }} />}
    </div>
  );
}

/* ─────────────────────── Layout ─────────────────────── */
function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex w-full bg-[#0f172a] text-slate-50 selection:bg-blue-500/30">
      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}
      <aside className={`fixed lg:sticky top-0 h-screen w-64 border-r border-slate-800/60 bg-slate-900/95 backdrop-blur-xl flex flex-col z-40 transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="h-16 flex items-center px-6 border-b border-slate-800/60">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mr-3 shadow-lg shadow-blue-500/20">
            <LayoutDashboard className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">OmniTracker</span>
        </div>

        {/* User info */}
        {user && (
          <div className="px-4 py-4 border-b border-slate-800/60">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center text-sm font-bold text-white">
                {(user.name || user.email || '?')[0].toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-200 truncate">{user.name || 'User'}</p>
                <p className="text-xs text-slate-500 truncate">{user.email}</p>
              </div>
            </div>
          </div>
        )}

        <nav className="flex-1 px-4 py-4 space-y-1">
          <Link to="/" onClick={() => setSidebarOpen(false)} className="flex items-center px-4 py-3 bg-blue-500/10 text-blue-400 rounded-xl font-medium border border-blue-500/20 transition-all">
            <LayoutDashboard className="w-5 h-5 mr-3" />Bảng điều khiển
          </Link>
          <Link to="/settings" onClick={() => setSidebarOpen(false)} className="flex items-center px-4 py-3 text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 rounded-xl font-medium transition-all">
            <Settings className="w-5 h-5 mr-3" />Cài đặt
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-800/60">
          <button onClick={logout} className="flex items-center w-full px-4 py-3 text-slate-400 hover:text-red-400 hover:bg-slate-800/50 rounded-xl font-medium transition-all group">
            <LogOut className="w-5 h-5 mr-3 group-hover:text-red-400 transition-colors" />Đăng xuất
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="lg:hidden h-14 flex items-center px-4 border-b border-slate-800/60 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-20">
          <button onClick={() => setSidebarOpen(true)} className="p-2 text-slate-400 hover:text-white"><Menu className="w-6 h-6" /></button>
          <span className="ml-3 font-bold text-lg">OmniTracker</span>
        </header>
        <main className="flex-1 overflow-auto bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#0f172a] to-[#0f172a]">
          {children}
        </main>
      </div>
    </div>
  );
}

/* ─────────────────────── App ─────────────────────── */
function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={
            <ProtectedRoute>
              <Layout>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/settings" element={<SettingsPage />} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
