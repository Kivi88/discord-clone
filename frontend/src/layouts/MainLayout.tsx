import { ReactNode } from 'react';
import ServerList from '../components/ServerList';
import ChannelList from '../components/ChannelList';
import UserPanel from '../components/UserPanel';

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-dark-bg">
      {/* Server List - Left sidebar */}
      <ServerList />

      {/* Channel List */}
      <ChannelList />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {children}
      </div>

      {/* User Panel - Bottom left */}
      <UserPanel />
    </div>
  );
}
