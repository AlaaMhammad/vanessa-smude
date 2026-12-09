import { User } from '../App';
import { UserCircle, HelpCircle, FileText, Shield, LogOut, Trash2, ChevronLeft } from 'lucide-react';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onAccountInfo: () => void;
  onSettings: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onDeleteAccount: () => void;
}

export function Profile({ user, onLogout, onAccountInfo, onSettings, onHelp, onPrivacy, onTerms, onDeleteAccount }: ProfileProps) {
  return (
    <div className="p-6 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      {/* Profile Header */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-4 mb-6">
          <img 
            src={user.photoURL} 
            alt={user.name}
            className="w-20 h-20 rounded-full border border-gray-200"
          />
          <div className="flex-1">
            <h2 className="text-xl text-gray-900 mb-1">{user.name}</h2>
            <p className="text-sm text-gray-600 mb-2">{user.email}</p>
            <span className="inline-block text-xs bg-pink-50 text-pink-700 px-3 py-1 rounded-full border border-pink-200">
              عضو نشط
            </span>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
            <p className="text-2xl text-gray-900 mb-1">250</p>
            <p className="text-xs text-gray-600">نقاط الولاء</p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
            <p className="text-2xl text-gray-900 mb-1">12</p>
            <p className="text-xs text-gray-600">جلسة مكتملة</p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 text-center">
            <p className="text-2xl text-gray-900 mb-1">6</p>
            <p className="text-xs text-gray-600">أشهر</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="space-y-3">
        <button 
          onClick={onAccountInfo}
          className="w-full bg-white border border-gray-100 rounded-xl p-4 flex items-center justify-between hover:border-gray-200 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-pink-50 rounded-lg flex items-center justify-center">
              <UserCircle className="w-5 h-5 text-pink-600" />
            </div>
            <span className="text-gray-900">معلومات الحساب</span>
          </div>
          <ChevronLeft className="w-5 h-5 text-gray-400" />
        </button>

        <button 
          onClick={onSettings}
          className="w-full bg-white border border-gray-100 rounded-xl p-4 flex items-center justify-between hover:border-gray-200 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-gray-900">الإعدادات</span>
          </div>
          <ChevronLeft className="w-5 h-5 text-gray-400" />
        </button>

        <button 
          onClick={onHelp}
          className="w-full bg-white border border-gray-100 rounded-xl p-4 flex items-center justify-between hover:border-gray-200 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-gray-900">المساعدة</span>
          </div>
          <ChevronLeft className="w-5 h-5 text-gray-400" />
        </button>

        <button 
          onClick={onPrivacy}
          className="w-full bg-white border border-gray-100 rounded-xl p-4 flex items-center justify-between hover:border-gray-200 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-gray-600" />
            </div>
            <span className="text-gray-900">سياسة الخصوصية</span>
          </div>
          <ChevronLeft className="w-5 h-5 text-gray-400" />
        </button>

        <button 
          onClick={onTerms}
          className="w-full bg-white border border-gray-100 rounded-xl p-4 flex items-center justify-between hover:border-gray-200 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-gray-600" />
            </div>
            <span className="text-gray-900">شروط الاستخدام</span>
          </div>
          <ChevronLeft className="w-5 h-5 text-gray-400" />
        </button>

        {/* Logout */}
        <button 
          onClick={onLogout}
          className="w-full bg-white border border-gray-100 rounded-xl p-4 flex items-center justify-between hover:border-gray-200 transition-colors mt-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
              <LogOut className="w-5 h-5 text-red-600" />
            </div>
            <span className="text-red-600">تسجيل الخروج</span>
          </div>
          <ChevronLeft className="w-5 h-5 text-red-400" />
        </button>

        {/* Delete Account */}
        <button 
          onClick={onDeleteAccount}
          className="w-full bg-red-50 border border-red-200 rounded-xl p-4 flex items-center justify-between hover:bg-red-100 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <Trash2 className="w-5 h-5 text-red-600" />
            </div>
            <span className="text-red-600">حذف الحساب</span>
          </div>
          <ChevronLeft className="w-5 h-5 text-red-400" />
        </button>
      </div>

      {/* Footer */}
      <div className="text-center mt-8">
        <p className="text-sm text-gray-500">© 2024 Vanessa Smude</p>
        <p className="text-xs text-gray-400 mt-1">الإصدار 1.0.0</p>
      </div>
    </div>
  );
}