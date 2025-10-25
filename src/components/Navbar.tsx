import { useState } from 'react';
import { Search, Bell, User, LogOut, Clock, AlertTriangle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const { signOut, user } = useAuth();

  const notifications = [
    { id: 1, title: 'API Response Delay', message: 'External API calls taking 3x longer', time: '5 min ago', type: 'warning' },
    { id: 2, title: 'Workflow Completed', message: 'Data processing workflow finished', time: '10 min ago', type: 'success' },
    // { id: 3, title: 'New AI Recommendation', message: 'Optimize parallel processing available', time: '15 min ago', type: 'info' }
  ];

  const handleSignOut = async () => {
    await signOut();
    setShowDropdown(false);
  };

  return (
    <nav className="h-20 bg-background border-b border-border px-6 flex items-center justify-between">
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search workflows, tasks, analytics..."
            className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 transition-all"
            style={{ '--tw-ring-color': '#A6FF00' } as any}
          />
        </div>
      </div>

      <div className="flex items-center gap-4 ml-6">
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg hover:bg-border transition-colors"
          >
            <Bell className="h-5 w-5 text-muted-foreground" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-primary"></span>
          </button>
          
          {showNotifications && (
            <div className="fixed right-4 top-20 w-80 bg-card border border-border rounded-lg shadow-xl overflow-hidden z-[9999]">
              <div className="p-4 border-b border-border">
                <h3 className="font-semibold text-foreground">Notifications</h3>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {notifications.map((notif) => (
                  <div key={notif.id} className="p-4 border-b border-border hover:bg-background transition-colors">
                    <div className="flex items-start gap-3">
                      <div className={`p-1 rounded-full ${
                        notif.type === 'warning' ? 'bg-orange-500/20' :
                        notif.type === 'success' ? 'bg-green-500/20' : 'bg-blue-500/20'
                      }`}>
                        {notif.type === 'warning' ? <AlertTriangle className="h-4 w-4 text-orange-400" /> :
                         notif.type === 'success' ? <Bell className="h-4 w-4 text-green-400" /> :
                         <Bell className="h-4 w-4 text-blue-400" />}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground text-sm">{notif.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{notif.message}</p>
                        <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {notif.time}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {/* <div className="p-3 border-t border-border">
                <button className="text-sm text-primary hover:underline">View all notifications</button>
              </div> */}
            </div>
          )}
        </div>

        <div className="relative border-l border-border">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-border transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <User className="h-4 w-4 text-background" />
            </div>
            <div className="text-left hidden md:block">
              <p className="text-sm font-medium text-foreground">{user?.user_metadata?.full_name || user?.email?.split('@')[0] || ''}</p>
              <p className="text-xs text-muted-foreground">Administrator</p>
            </div>
          </button>

          {showDropdown && (
            <div className="fixed right-4 top-20 w-48 bg-card border border-border rounded-lg shadow-xl overflow-hidden z-[9999]">
              <div className="p-3 border-b border-border">
                <p className="text-sm font-medium text-foreground truncate">{user?.email}</p>
                <p className="text-xs text-muted-foreground">Administrator</p>
              </div>
              <button
                onClick={handleSignOut}
                className="w-full px-4 py-3 text-left text-sm text-muted-foreground hover:bg-border transition-colors flex items-center gap-2"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
