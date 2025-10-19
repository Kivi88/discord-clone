import { Hash, Volume2, Plus, ChevronDown, Settings } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

export default function ChannelList() {
  const navigate = useNavigate();
  const { serverId, channelId } = useParams();

  // Mock data
  const serverName = 'Genel Sunucu';
  const textChannels = [
    { id: 'general', name: 'genel', type: 'TEXT' },
    { id: 'random', name: 'random', type: 'TEXT' },
    { id: 'memes', name: 'memes', type: 'TEXT' },
  ];
  const voiceChannels = [
    { id: 'voice1', name: 'Genel Ses', type: 'VOICE' },
    { id: 'voice2', name: 'Oyun Odası', type: 'VOICE' },
  ];

  return (
    <div className="w-60 bg-dark-surface flex flex-col border-r border-dark-border">
      {/* Server Header */}
      <div className="h-12 px-4 flex items-center justify-between border-b border-dark-border hover:bg-dark-hover smooth-transition cursor-pointer">
        <h2 className="font-semibold text-text-primary">{serverName}</h2>
        <ChevronDown className="w-5 h-5 text-text-secondary" />
      </div>

      {/* Channels */}
      <div className="flex-1 overflow-y-auto p-2">
        {/* Text Channels */}
        <div className="mb-4">
          <div className="flex items-center justify-between px-2 py-1 mb-1">
            <div className="flex items-center gap-1 text-xs font-semibold text-text-secondary uppercase">
              <ChevronDown className="w-3 h-3" />
              Metin Kanalları
            </div>
            <button className="text-text-secondary hover:text-text-primary smooth-transition">
              <Plus className="w-4 h-4" />
            </button>
          </div>
          {textChannels.map((channel) => (
            <button
              key={channel.id}
              onClick={() => navigate(`/channels/${serverId || '1'}/${channel.id}`)}
              className={`w-full flex items-center gap-2 px-2 py-1.5 rounded hover:bg-dark-hover smooth-transition ${
                channelId === channel.id ? 'bg-dark-hover text-text-primary' : 'text-text-secondary'
              }`}
            >
              <Hash className="w-5 h-5" />
              <span className="text-sm">{channel.name}</span>
            </button>
          ))}
        </div>

        {/* Voice Channels */}
        <div>
          <div className="flex items-center justify-between px-2 py-1 mb-1">
            <div className="flex items-center gap-1 text-xs font-semibold text-text-secondary uppercase">
              <ChevronDown className="w-3 h-3" />
              Ses Kanalları
            </div>
            <button className="text-text-secondary hover:text-text-primary smooth-transition">
              <Plus className="w-4 h-4" />
            </button>
          </div>
          {voiceChannels.map((channel) => (
            <button
              key={channel.id}
              className="w-full flex items-center gap-2 px-2 py-1.5 rounded hover:bg-dark-hover smooth-transition text-text-secondary"
            >
              <Volume2 className="w-5 h-5" />
              <span className="text-sm">{channel.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
