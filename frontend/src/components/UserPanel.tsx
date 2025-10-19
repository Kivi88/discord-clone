import { Settings, Mic, Headphones, LogOut, Moon, Sun } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '../store/themeStore';
import toast from 'react-hot-toast';

export default function UserPanel() {
  const { user, logout } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Çıkış yapıldı');
    } catch (error) {
      toast.error('Çıkış yapılırken hata oluştu');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ONLINE':
        return 'bg-status-online';
      case 'IDLE':
        return 'bg-status-idle';
      case 'DND':
        return 'bg-status-dnd';
      default:
        return 'bg-status-offline';
    }
  };

  const getInitials = (username: string) => {
    return username.substring(0, 2).toUpperCase();
  };

  return (
    <div className="absolute bottom-0 left-[72px] w-60 h-14 bg-dark-surface border-t border-dark-border flex items-center justify-between px-2">
      {/* User Info */}
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <div className="relative">
          {user?.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={user.username}
              className="w-8 h-8 rounded-full"
            />
          ) : (
            <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-white text-xs font-semibold">
              {user && getInitials(user.username)}
            </div>
          )}
          <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-dark-surface ${getStatusColor(user?.status || 'OFFLINE')}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-text-primary truncate">
            {user?.username}
          </div>
          <div className="text-xs text-text-secondary">
            #{user?.discriminator}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-1">
        <button
          className="w-8 h-8 rounded hover:bg-dark-hover smooth-transition flex items-center justify-center text-text-secondary hover:text-text-primary"
          title="Mikrofon"
        >
          <Mic className="w-4 h-4" />
        </button>
        <button
          className="w-8 h-8 rounded hover:bg-dark-hover smooth-transition flex items-center justify-center text-text-secondary hover:text-text-primary"
          title="Kulaklık"
        >
          <Headphones className="w-4 h-4" />
        </button>
        <button
          onClick={toggleTheme}
          className="w-8 h-8 rounded hover:bg-dark-hover smooth-transition flex items-center justify-center text-text-secondary hover:text-text-primary"
          title={theme === 'dark' ? 'Aydınlık Tema' : 'Karanlık Tema'}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
        <button
          className="w-8 h-8 rounded hover:bg-dark-hover smooth-transition flex items-center justify-center text-text-secondary hover:text-text-primary"
          title="Ayarlar"
        >
          <Settings className="w-4 h-4" />
        </button>
        <button
          onClick={handleLogout}
          className="w-8 h-8 rounded hover:bg-error smooth-transition flex items-center justify-center text-text-secondary hover:text-white"
          title="Çıkış Yap"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
