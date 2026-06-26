import React from 'react';
import { useGameStore } from './store/gameStore';
import GameClientLayout from './components/GameClientLayout';
import LandingView from './views/LandingView';
import DashboardView from './views/DashboardView';
import RoadmapView from './views/RoadmapView';
import PlaygroundView from './views/PlaygroundView';
import ShopView from './views/ShopView';
import CommunityView from './views/CommunityView';
import ProfileView from './views/ProfileView';

function App() {
  const { activeTab } = useGameStore();

  // Route/view rendering switch
  const renderView = () => {
    switch (activeTab) {
      case 'landing':
        return <LandingView />;
      case 'dashboard':
        return <DashboardView />;
      case 'roadmap':
        return <RoadmapView />;
      case 'playground':
        return <PlaygroundView />;
      case 'shop':
        return <ShopView />;
      case 'community':
        return <CommunityView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <LandingView />;
    }
  };

  return (
    <GameClientLayout>
      {renderView()}
    </GameClientLayout>
  );
}

export default App;
