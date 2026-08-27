import React, { useState } from 'react';
import { Lock, User, Key, CheckCircle2, AlertCircle, LogOut, ShieldCheck, Info, X } from 'lucide-react';
import { UserAuth, AppLanguage } from '../types';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  auth: UserAuth;
  onLogin: (username: string, pass: string) => Promise<boolean> | boolean;
  onLogout: () => void;
  lang: AppLanguage;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  auth,
  onLogin,
  onLogout,
  lang
}) => {
  const isZh = lang === 'zh';
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setLoading(true);

    try {
      const success = await onLogin(username, password);
      if (success) {
        setSuccessMsg(isZh ? '🎉 管理员登录成功！已解锁全部手记编辑与维护权限。' : '🎉 Admin login successful! Edit & manage permissions granted.');
        setTimeout(() => {
          setSuccessMsg('');
          onClose();
        }, 800);
      } else {
        setErrorMsg(isZh ? '账号或密码错误（默认初始账号与密码均为 admin）' : 'Invalid credentials (default: admin / admin)');
      }
    } catch (err) {
      setErrorMsg(isZh ? '登录请求失败，请检查网络或重试' : 'Login failed, please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl overflow-hidden animate-scaleUp text-zinc-900 dark:text-zinc-100">
        
        {/* Modal Header */}
        <div className="p-5 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/70 dark:bg-zinc-850/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 flex items-center justify-center shadow-xs">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                {isZh ? '工坊管理员鉴权' : 'Admin Authentication'}
              </h3>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {isZh ? '仅管理员具备手记新增、在线编辑与删除权限' : 'Only admin has write/edit/delete permissions'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-5">
          
          {auth.isAdmin ? (
            /* Logged In State */
            <div className="space-y-4 text-center py-2">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-200 dark:border-emerald-800">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div>
                <h4 className="text-base font-bold text-zinc-900 dark:text-white">
                  {isZh ? '当前已登录管理员身份' : 'Logged in as Administrator'}
                </h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 font-mono">
                  User: {auth.username} · Role: {auth.role.toUpperCase()}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-600 dark:text-zinc-300 text-left space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold text-zinc-800 dark:text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>{isZh ? '已启用的管理特权：' : 'Enabled Admin Privileges:'}</span>
                </div>
                <ul className="list-disc list-inside text-[11px] text-zinc-500 dark:text-zinc-400 space-y-0.5 pl-1">
                  <li>{isZh ? '撰写并发布全新技术手记' : 'Write & publish new technical articles'}</li>
                  <li>{isZh ? '在手记弹窗内直接修改 Markdown 正文与三维价值' : 'Directly edit article markdown content & triad values'}</li>
                  <li>{isZh ? '删除过时条目与维护全站知识库' : 'Delete outdated entries & maintain knowledge base'}</li>
                </ul>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-xs font-semibold transition-colors cursor-pointer"
                >
                  {isZh ? '返回工坊浏览' : 'Back to Workshop'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onLogout();
                    onClose();
                  }}
                  className="py-2.5 px-4 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/80 border border-rose-200 dark:border-rose-800 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{isZh ? '退出登录' : 'Sign Out'}</span>
                </button>
              </div>
            </div>
          ) : (
            /* Login Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Informative Notice */}
              <div className="p-3 rounded-2xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50 flex items-start gap-2.5 text-xs text-blue-900 dark:text-blue-200">
                <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <div className="space-y-0.5 leading-relaxed text-[11px]">
                  <div>
                    {isZh 
                      ? '本站暂不开放普通访客注册，仅保留管理员维护通道。' 
                      : 'Public registration is disabled. Administrator login only.'}
                  </div>
                  <div className="font-mono text-[10px] text-blue-700 dark:text-blue-300">
                    {isZh ? '默认初始账号：admin | 默认密码：admin' : 'Default credentials: admin / admin'}
                  </div>
                </div>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 flex items-center gap-2 text-xs text-rose-700 dark:text-rose-300 animate-shake">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {successMsg && (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    {isZh ? '管理员账号 (Username)' : 'Username'}
                  </label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="admin"
                      required
                      className="w-full pl-8 pr-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    {isZh ? '管理密码 (Password)' : 'Password'}
                  </label>
                  <div className="relative">
                    <Key className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="•••••"
                      required
                      className="w-full pl-8 pr-3 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  {isZh ? '取消' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 transition-all shadow-xs disabled:opacity-50 cursor-pointer"
                >
                  {loading ? (isZh ? '验证中...' : 'Verifying...') : (isZh ? '立即登录' : 'Sign In')}
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
