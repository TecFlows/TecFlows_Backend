import { useState } from 'react';
import { User, Bell, Lock, Users, Key } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';

interface SettingsPageProps {
  onNavigate?: (view: string) => void;
}

export default function SettingsView({ onNavigate }: SettingsPageProps) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('profile');

  const handleSaveProfile = () => {
    showToast('success', 'Profile Updated', 'Your profile settings have been saved successfully');
  };

  const handleChangeAvatar = () => {
    showToast('info', 'Avatar Upload', 'File picker would open for avatar selection');
  };

  const handleAddMember = () => {
    showToast('info', 'Add Member', 'Team member invitation form would open');
  };

  const handleRemoveMember = (memberName: string) => {
    showToast('success', 'Member Removed', `${memberName} has been removed from the team`);
  };

  const handleUpdatePassword = () => {
    showToast('success', 'Password Updated', 'Your password has been changed successfully');
  };

  const handleEnable2FA = () => {
    showToast('info', '2FA Setup', 'Two-factor authentication setup has been initiated');
  };

  const handleGenerateToken = () => {
    showToast('success', 'Token Generated', 'New API token has been created and copied to clipboard');
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'security', label: 'Security', icon: Lock },
  ];

  const teamMembers = [
    { id: '1', name: 'John Doe', email: 'john@tecflows.com', role: 'Admin', avatar: '👨' },
    { id: '2', name: 'Sarah Smith', email: 'sarah@tecflows.com', role: 'Manager', avatar: '👩' },
    { id: '3', name: 'Mike Johnson', email: 'mike@tecflows.com', role: 'Member', avatar: '👨' },
    { id: '4', name: 'Emily Davis', email: 'emily@tecflows.com', role: 'Member', avatar: '👩' },
  ];

  return (
    <div className="space-y-6 sm:px-4 md:px-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-sm sm:text-base text-muted-foreground mt-1">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6">
        {/* Tabs */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-2xl p-3 sm:p-4 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10 flex flex-wrap lg:flex-col gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 lg:flex-none w-full flex items-center gap-2 sm:gap-3 px-3 py-2 sm:px-4 sm:py-3 rounded-lg text-sm sm:text-base transition-all ${
                    activeTab === tab.id
                      ? 'text-background font-semibold'
                      : 'text-muted-foreground hover:bg-border hover:text-foreground'
                  }`}
                  style={activeTab === tab.id ? { backgroundColor: '#A6FF00' } : {}}
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="lg:col-span-3">
          <div className="bg-card rounded-2xl p-4 sm:p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10 space-y-6">

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-foreground">Profile Settings</h3>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-3xl">
                    👤
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={handleChangeAvatar}
                      className="bg-primary text-background py-2 px-4 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                    >
                      Change Avatar
                    </button>
                    <p className="text-xs text-muted-foreground">JPG, PNG or GIF, max 2MB</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Full Name</label>
                    <input
                      type="text"
                      defaultValue={user?.user_metadata?.full_name || user?.email?.split('@')[0] || ''}
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2"
                      style={{ '--tw-ring-color': '#A6FF00' } as any}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Email Address</label>
                    <input
                      type="email"
                      value={user?.email || ''}
                      disabled
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Department</label>
                    <select
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2"
                      style={{ '--tw-ring-color': '#A6FF00' } as any}
                    >
                      <option>General</option>
                      <option>IT</option>
                      <option>Operations</option>
                      <option>Sales</option>
                      <option>HR</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-2">Role</label>
                    <input
                      type="text"
                      defaultValue="Administrator"
                      disabled
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-muted cursor-not-allowed"
                    />
                  </div>
                </div>

                <button
                  onClick={handleSaveProfile}
                  className="bg-primary text-background py-2 px-6 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                >
                  Save Changes
                </button>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-foreground">Notification Preferences</h3>
                <div className="space-y-3">
                  {[
                    { id: 'email', label: 'Email Notifications', description: 'Receive updates via email' },
                    { id: 'push', label: 'Push Notifications', description: 'Receive in-app notifications' },
                    { id: 'bottleneck', label: 'Bottleneck Alerts', description: 'Get notified when bottlenecks are detected' },
                    { id: 'weekly', label: 'Weekly Reports', description: 'Receive weekly summary reports' },
                    { id: 'ai', label: 'AI Recommendations', description: 'Get notified of new AI suggestions' },
                  ].map((setting) => (
                    <label key={setting.id} className="flex flex-col sm:flex-row sm:items-center gap-2 p-3 bg-background border border-border rounded-lg cursor-pointer hover:border-primary/30 transition-all">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 rounded border-border bg-background focus:ring-2 focus:ring-primary accent-primary"
                        style={{ accentColor: '#A6FF00' } as any}
                      />
                      <div>
                        <div className="font-medium text-foreground">{setting.label}</div>
                        <div className="text-xs text-muted-foreground">{setting.description}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Team Tab */}
            {activeTab === 'team' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-foreground">Team Management</h3>
                  <button
                    onClick={handleAddMember}
                    className="bg-primary text-background py-2 px-4 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                  >
                    Add Member
                  </button>
                </div>

                <div className="space-y-2">
                  {teamMembers.map((member) => (
                    <div
                      key={member.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 bg-background border border-border rounded-lg hover:border-primary/30 transition-all gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-2xl">{member.avatar}</div>
                        <div>
                          <div className="font-medium text-foreground">{member.name}</div>
                          <div className="text-xs sm:text-sm text-muted-foreground">{member.email}</div>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
                        <select
                          defaultValue={member.role}
                          className="bg-background border border-border rounded-lg px-3 py-1 text-sm text-foreground focus:outline-none focus:ring-2"
                          style={{ '--tw-ring-color': '#A6FF00' } as any}
                        >
                          <option>Admin</option>
                          <option>Manager</option>
                          <option>Member</option>
                        </select>
                        <button 
                          onClick={() => handleRemoveMember(member.name)}
                          className="text-red-400 hover:text-red-300 text-sm"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-foreground">Security Settings</h3>

                <div className="space-y-4">
                  {/* Change Password */}
                  <div className="bg-background border border-border rounded-lg p-3 sm:p-4 space-y-3">
                    <div>
                      <h4 className="font-medium text-foreground">Change Password</h4>
                      <p className="text-xs sm:text-sm text-muted-foreground">Update your password regularly</p>
                    </div>
                    <input
                      type="password"
                      placeholder="Current password"
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2"
                      style={{ '--tw-ring-color': '#A6FF00' } as any}
                    />
                    <input
                      type="password"
                      placeholder="New password"
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2"
                      style={{ '--tw-ring-color': '#A6FF00' } as any}
                    />
                    <input
                      type="password"
                      placeholder="Confirm new password"
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2"
                      style={{ '--tw-ring-color': '#A6FF00' } as any}
                    />
                    <button
                      onClick={handleUpdatePassword}
                      className="bg-primary text-background py-2 px-4 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                    >
                      Update Password
                    </button>
                  </div>

                  {/* 2FA */}
                  <div className="bg-background border border-border rounded-lg p-3 sm:p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                    <div>
                      <h4 className="font-medium text-foreground">Two-Factor Authentication</h4>
                      <p className="text-xs sm:text-sm text-muted-foreground">Add an extra layer of security</p>
                    </div>
                    <button 
                      onClick={handleEnable2FA}
                      className="py-2 px-4 rounded-lg text-sm font-semibold bg-card border border-border text-foreground hover:border-primary transition-all"
                    >
                      Enable 2FA
                    </button>
                  </div>

                  {/* API Tokens */}
                  <div className="bg-background border border-border rounded-lg p-3 sm:p-4">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-2">
                      <div>
                        <h4 className="font-medium text-foreground">API Tokens</h4>
                        <p className="text-xs sm:text-sm text-muted-foreground">Manage API access tokens</p>
                      </div>
                      <button
                        onClick={handleGenerateToken}
                        className="bg-primary text-background py-2 px-4 rounded-lg text-sm font-semibold transition-all hover:opacity-90 flex items-center gap-2"
                      >
                        <Key className="h-4 w-4" />
                        Generate Token
                      </button>
                    </div>
                    <div className="text-xs text-muted-foreground bg-card rounded p-2 font-mono">
                      No active tokens
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
