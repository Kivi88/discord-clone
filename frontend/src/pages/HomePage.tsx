import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ChatArea from '../components/ChatArea';
import { socketService } from '../services/socketService';

export default function HomePage() {
  const { serverId, channelId } = useParams();

  useEffect(() => {
    // Connect to WebSocket
    socketService.connect();

    return () => {
      socketService.disconnect();
    };
  }, []);

  useEffect(() => {
    if (serverId) {
      socketService.joinServer(serverId);
    }
  }, [serverId]);

  useEffect(() => {
    if (channelId) {
      socketService.joinChannel(channelId);
    }
  }, [channelId]);

  return (
    <div className="flex-1 flex flex-col">
      {channelId ? (
        <ChatArea channelId={channelId} />
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">💬</div>
            <h2 className="text-2xl font-bold gradient-text mb-2">Hoş Geldiniz!</h2>
            <p className="text-text-secondary">Sohbete başlamak için bir kanal seçin</p>
          </div>
        </div>
      )}
    </div>
  );
}
