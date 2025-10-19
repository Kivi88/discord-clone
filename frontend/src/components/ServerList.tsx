import { Plus, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ServerList() {
  const navigate = useNavigate();

  // Mock data - will be replaced with real data
  const servers = [
    { id: '1', name: 'Genel', icon: '🏠' },
    { id: '2', name: 'Oyun', icon: '🎮' },
    { id: '3', name: 'Müzik', icon: '🎵' },
  ];

  return (
    <div className="w-[72px] bg-dark-bg flex flex-col items-center py-3 gap-2 border-r border-dark-border">
      {/* Home Button */}
      <button
        onClick={() => navigate('/')}
        className="w-12 h-12 rounded-full bg-dark-surface hover:bg-accent-teal hover:rounded-2xl smooth-transition flex items-center justify-center text-text-primary hover:text-white group"
        title="Ana Sayfa"
      >
        <Home className="w-6 h-6" />
      </button>

      <div className="w-8 h-0.5 bg-dark-border rounded-full my-1" />

      {/* Server Icons */}
      {servers.map((server) => (
        <button
          key={server.id}
          onClick={() => navigate(`/channels/${server.id}/general`)}
          className="w-12 h-12 rounded-full bg-dark-surface hover:bg-accent-purple hover:rounded-2xl smooth-transition flex items-center justify-center text-2xl group relative"
          title={server.name}
        >
          {server.icon}
          <div className="absolute left-0 w-1 h-0 group-hover:h-5 bg-accent-teal rounded-r-full smooth-transition -translate-x-3" />
        </button>
      ))}

      {/* Add Server Button */}
      <button
        className="w-12 h-12 rounded-full bg-dark-surface hover:bg-success hover:rounded-2xl smooth-transition flex items-center justify-center text-success hover:text-white group"
        title="Sunucu Ekle"
      >
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}
