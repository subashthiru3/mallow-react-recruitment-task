import React, { useState } from 'react';
import UserManagement from './components/UserManagement';
import Authentication from './components/Authentication';
import ResourceManagement from './components/ResourceManagement';
import ApiTester from './components/ApiTester';
import { LogOut } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('users');

  const tabs = [
    { id: 'users', label: 'Users', icon: '👥' },
    { id: 'auth', label: 'Authentication', icon: '🔐' },
    { id: 'resources', label: 'Resources', icon: '📦' },
    { id: 'tester', label: 'API Tester', icon: '🧪' },
  ];

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'users':
        return <UserManagement />;
      case 'auth':
        return <Authentication />;
      case 'resources':
        return <ResourceManagement />;
      case 'tester':
        return <ApiTester />;
      default:
        return <UserManagement />;
    }
  };

  return (
    <div className="app-container">
      {/* Dark Header Bar */}
      <header className="app-header">
        <div className="header-left">
          <span className="header-dot"></span>
          <h1 className="app-title">Users List</h1>
        </div>
        <div className="header-right">
          <span className="user-name">Elon Musk</span>
          <button className="logout-button">
            <LogOut size={20} />
          </button>
        </div>
      </header>

      <div className="main-content">
        <nav className="sidebar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`sidebar-item ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="icon">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
        <main className="content-area">
          {renderActiveComponent()}
        </main>
      </div>
    </div>
  );
}

export default App;
