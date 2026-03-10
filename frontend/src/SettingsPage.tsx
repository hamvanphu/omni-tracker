import React, { useState, useEffect } from 'react';
import { User, Shield, Bell, Save, CheckCircle } from 'lucide-react';
import { api } from './api';
import { useAuth } from './AuthContext';

type Tab = 'profile' | 'preferences' | 'security';

export default function SettingsPage() {
  const { user, refreshUser } = useAuth();
  const [tab, setTab] = useState<Tab>('profile');

  // Profile state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  // Preferences state
  const [defaultReminderDays, setDefaultReminderDays] = useState(7);
  const [notificationEnabled, setNotificationEnabled] = useState(true);

  // Password state
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const res = await api.get('/settings');
        setName(res.data.name || '');
        setEmail(res.data.email || '');
        setDefaultReminderDays(res.data.defaultReminderDays ?? 7);
        setNotificationEnabled(res.data.notificationEnabled ?? true);
      } catch (err) {
        console.error('Failed to load settings', err);
      }
    };
    loadSettings();
  }, []);

  const showMsg = (msg: string) => {
    setMessage(msg);
    setError('');
    setTimeout(() => setMessage(''), 3000);
  };
  const showErr = (msg: string) => {
    setError(msg);
    setMessage('');
  };

  const saveProfile = async () => {
    setSaving(true);
    try {
      await api.put('/settings/profile', { name, email });
      await refreshUser();
      showMsg('Đã cập nhật hồ sơ!');
    } catch (err: any) {
      showErr(err.response?.data?.error || 'Lỗi cập nhật hồ sơ');
    } finally {
      setSaving(false);
    }
  };

  const savePreferences = async () => {
    setSaving(true);
    try {
      await api.put('/settings/preferences', { defaultReminderDays, notificationEnabled });
      showMsg('Đã cập nhật cài đặt!');
    } catch (err: any) {
      showErr(err.response?.data?.error || 'Lỗi cập nhật cài đặt');
    } finally {
      setSaving(false);
    }
  };

  const changePassword = async () => {
    if (newPw !== confirmPw) {
      showErr('Mật khẩu xác nhận không khớp.');
      return;
    }
    if (newPw.length < 6) {
      showErr('Mật khẩu mới phải có ít nhất 6 ký tự.');
      return;
    }
    setSaving(true);
    try {
      await api.put('/settings/password', { currentPassword: currentPw, newPassword: newPw });
      setCurrentPw('');
      setNewPw('');
      setConfirmPw('');
      showMsg('Đã đổi mật khẩu thành công!');
    } catch (err: any) {
      showErr(err.response?.data?.error || 'Lỗi đổi mật khẩu');
    } finally {
      setSaving(false);
    }
  };

  const inputCls = 'w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all';
  const tabCls = (t: Tab) =>
    `flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
      tab === t ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
    }`;

  return (
    <div className="p-4 sm:p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-8">Cài đặt</h1>

      {/* Toast */}
      {message && (
        <div className="mb-6 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400 text-sm flex items-center gap-2">
          <CheckCircle className="w-4 h-4 shrink-0" />
          {message}
        </div>
      )}
      {error && (
        <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">{error}</div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 mb-8 flex-wrap">
        <button onClick={() => setTab('profile')} className={tabCls('profile')}>
          <User className="w-4 h-4" /> Hồ sơ
        </button>
        <button onClick={() => setTab('preferences')} className={tabCls('preferences')}>
          <Bell className="w-4 h-4" /> Cài đặt
        </button>
        <button onClick={() => setTab('security')} className={tabCls('security')}>
          <Shield className="w-4 h-4" /> Bảo mật
        </button>
      </div>

      <div className="glass rounded-2xl p-6 sm:p-8">
        {/* ─── Profile Tab ─── */}
        {tab === 'profile' && (
          <div className="space-y-5">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-blue-500/20">
                {(name || email || '?')[0].toUpperCase()}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">{name || 'Chưa đặt tên'}</h3>
                <p className="text-sm text-slate-400">{email}</p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Tên hiển thị</label>
              <input value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
            </div>
            <button onClick={saveProfile} disabled={saving} className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-lg font-medium shadow-lg shadow-blue-500/20 transition-all">
              <Save className="w-4 h-4" /> {saving ? 'Đang lưu...' : 'Lưu hồ sơ'}
            </button>
          </div>
        )}

        {/* ─── Preferences Tab ─── */}
        {tab === 'preferences' && (
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Số ngày nhắc nhở mặc định</label>
              <input type="number" min={1} max={90} value={defaultReminderDays} onChange={(e) => setDefaultReminderDays(Number(e.target.value))} className={inputCls} />
              <p className="text-xs text-slate-500 mt-1">Khi tạo tài sản mới, mặc định sẽ nhắc trước số ngày này.</p>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700">
              <div>
                <p className="font-medium text-slate-200">Bật thông báo</p>
                <p className="text-sm text-slate-400">Nhận cảnh báo khi tài sản sắp hết hạn</p>
              </div>
              <button
                onClick={() => setNotificationEnabled(!notificationEnabled)}
                className={`relative w-12 h-7 rounded-full transition-colors ${notificationEnabled ? 'bg-blue-600' : 'bg-slate-700'}`}
              >
                <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-transform ${notificationEnabled ? 'left-6' : 'left-1'}`} />
              </button>
            </div>
            <button onClick={savePreferences} disabled={saving} className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-lg font-medium shadow-lg shadow-blue-500/20 transition-all">
              <Save className="w-4 h-4" /> {saving ? 'Đang lưu...' : 'Lưu cài đặt'}
            </button>
          </div>
        )}

        {/* ─── Security Tab ─── */}
        {tab === 'security' && (
          <div className="space-y-5">
            <h3 className="text-lg font-semibold text-white">Đổi mật khẩu</h3>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Mật khẩu hiện tại</label>
              <input type="password" value={currentPw} onChange={(e) => setCurrentPw(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Mật khẩu mới</label>
              <input type="password" value={newPw} onChange={(e) => setNewPw(e.target.value)} className={inputCls} placeholder="Tối thiểu 6 ký tự" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Xác nhận mật khẩu mới</label>
              <input type="password" value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} className={inputCls} />
            </div>
            <button onClick={changePassword} disabled={saving} className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-lg font-medium shadow-lg shadow-blue-500/20 transition-all">
              <Shield className="w-4 h-4" /> {saving ? 'Đang đổi...' : 'Đổi mật khẩu'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
