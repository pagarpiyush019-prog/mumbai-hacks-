import React, { useState } from 'react';
import Icon from '../../components/AppIcon';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [showAvatarModal, setShowAvatarModal] = useState(false);

  // Mock user data
  const [userData, setUserData] = useState({
    name: 'Arjun Sharma',
    email: 'arjun.sharma@email.com',
    phone: '+91 98765 43210',
    role: 'Student',
    avatar: null,
    joinDate: 'October 2025',
    location: 'Mumbai, India',
    bio: 'Computer Science student passionate about personal finance and investing.',
    linkedAccounts: {
      bank: 2,
      upi: 3,
      cards: 2
    },
    preferences: {
      currency: 'INR',
      language: 'English',
      notifications: true,
      biometric: true,
      darkMode: false,
      weeklyReport: true,
      budgetAlerts: true,
      investmentUpdates: true
    },
    goals: {
      monthlyTarget: 15000,
      achieved: 12500,
      streak: 8
    }
  });

  // Financial summary
  const financialSummary = {
    totalSavings: 245000,
    totalInvestments: 85420,
    monthlyIncome: 35000,
    monthlyExpenses: 22500,
    creditScore: 742,
    netWorth: 330420
  };

  // Achievement badges
  const achievements = [
    { id: 1, name: 'First Budget', icon: 'Target', earned: true, date: 'Oct 2025' },
    { id: 2, name: 'Savings Starter', icon: 'PiggyBank', earned: true, date: 'Oct 2025' },
    { id: 3, name: 'Investment Pro', icon: 'TrendingUp', earned: true, date: 'Nov 2025' },
    { id: 4, name: '30 Day Streak', icon: 'Flame', earned: false, progress: 80 },
    { id: 5, name: 'Goal Crusher', icon: 'Trophy', earned: false, progress: 60 },
    { id: 6, name: 'Budget Master', icon: 'Crown', earned: false, progress: 40 }
  ];

  // Recent activity
  const recentActivity = [
    { id: 1, action: 'Updated monthly budget', time: '2 hours ago', icon: 'Edit' },
    { id: 2, action: 'Added SIP investment', time: '1 day ago', icon: 'Plus' },
    { id: 3, action: 'Linked HDFC account', time: '3 days ago', icon: 'Link' },
    { id: 4, action: 'Achieved savings goal', time: '5 days ago', icon: 'Trophy' },
    { id: 5, action: 'Enabled AI insights', time: '1 week ago', icon: 'Sparkles' }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'User' },
    { id: 'security', label: 'Security', icon: 'Shield' },
    { id: 'preferences', label: 'Preferences', icon: 'Settings' },
    { id: 'activity', label: 'Activity', icon: 'Clock' }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="space-y-4">
        
      {/* Profile Header Card */}
      <div className="bg-card rounded-lg border border-border shadow-sm overflow-hidden">
        {/* Cover gradient */}
        <div className="h-24 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 relative">
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-card to-transparent" />
        </div>
        
        <div className="px-4 pb-4 -mt-12 relative">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            {/* Avatar and Info */}
            <div className="flex items-end gap-4">
              <button 
                onClick={() => setShowAvatarModal(true)}
                className="relative group"
              >
                <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold border-4 border-card shadow-lg">
                  {userData.avatar ? (
                    <img src={userData.avatar} alt="Avatar" className="w-full h-full rounded-xl object-cover" />
                  ) : (
                    userData.name.split(' ').map(n => n[0]).join('')
                  )}
                </div>
                <div className="absolute inset-0 rounded-xl bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Icon name="Camera" size={20} className="text-white" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 border-2 border-card flex items-center justify-center">
                  <Icon name="Check" size={12} className="text-white" />
                </div>
              </button>
              
              <div className="pb-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-bold text-foreground">{userData.name}</h1>
                  <span className="px-2 py-0.5 text-[10px] font-medium bg-indigo-100 text-indigo-700 rounded-full flex items-center gap-1">
                    <Icon name="GraduationCap" size={10} />
                    {userData.role}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                  <Icon name="MapPin" size={12} />
                  {userData.location}
                  <span className="text-muted-foreground/50">•</span>
                  <Icon name="Calendar" size={12} />
                  Member since {userData.joinDate}
                </p>
              </div>
            </div>
            
            {/* Quick Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-foreground bg-muted rounded-lg hover:bg-muted/80 transition-colors"
              >
                <Icon name="Edit2" size={12} />
                Edit Profile
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-primary rounded-lg hover:bg-primary/90 transition-colors">
                <Icon name="Share2" size={12} />
                Share
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-card rounded-lg border border-border p-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
              <Icon name="Wallet" size={14} className="text-emerald-600" />
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Net Worth</p>
              <p className="text-sm font-bold text-foreground">{formatCurrency(financialSummary.netWorth)}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-card rounded-lg border border-border p-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
              <Icon name="TrendingUp" size={14} className="text-blue-600" />
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Investments</p>
              <p className="text-sm font-bold text-foreground">{formatCurrency(financialSummary.totalInvestments)}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-card rounded-lg border border-border p-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center">
              <Icon name="Flame" size={14} className="text-violet-600" />
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Streak</p>
              <p className="text-sm font-bold text-foreground">{userData.goals.streak} days</p>
            </div>
          </div>
        </div>
        
        <div className="bg-card rounded-lg border border-border p-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
              <Icon name="Star" size={14} className="text-amber-600" />
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Credit Score</p>
              <p className="text-sm font-bold text-emerald-600">{financialSummary.creditScore}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-card rounded-lg border border-border p-1 flex gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-muted'
            }`}
          >
            <Icon name={tab.icon} size={14} />
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Personal Info */}
          <div className="lg:col-span-2 space-y-4">
            {/* Bio Card */}
            <div className="bg-card rounded-lg border border-border p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">About</h3>
                <button className="text-muted-foreground hover:text-foreground">
                  <Icon name="Edit2" size={12} />
                </button>
              </div>
              <p className="text-sm text-foreground">{userData.bio}</p>
            </div>

            {/* Contact Info */}
            <div className="bg-card rounded-lg border border-border p-4">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                    <Icon name="Mail" size={14} className="text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-foreground">Email</p>
                    <p className="text-sm text-foreground">{userData.email}</p>
                  </div>
                  <span className="ml-auto px-2 py-0.5 text-[10px] font-medium bg-emerald-100 text-emerald-700 rounded-full">Verified</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                    <Icon name="Phone" size={14} className="text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-foreground">Phone</p>
                    <p className="text-sm text-foreground">{userData.phone}</p>
                  </div>
                  <span className="ml-auto px-2 py-0.5 text-[10px] font-medium bg-emerald-100 text-emerald-700 rounded-full">Verified</span>
                </div>
              </div>
            </div>

            {/* Linked Accounts */}
            <div className="bg-card rounded-lg border border-border p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Linked Accounts</h3>
                <button className="text-xs text-primary hover:text-primary/80 font-medium flex items-center gap-1">
                  <Icon name="Plus" size={12} />
                  Add Account
                </button>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 bg-blue-50 rounded-lg text-center">
                  <div className="w-8 h-8 mx-auto rounded-lg bg-blue-100 flex items-center justify-center mb-2">
                    <Icon name="Building" size={14} className="text-blue-600" />
                  </div>
                  <p className="text-lg font-bold text-foreground">{userData.linkedAccounts.bank}</p>
                  <p className="text-[10px] text-muted-foreground">Bank Accounts</p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg text-center">
                  <div className="w-8 h-8 mx-auto rounded-lg bg-purple-100 flex items-center justify-center mb-2">
                    <Icon name="Smartphone" size={14} className="text-purple-600" />
                  </div>
                  <p className="text-lg font-bold text-foreground">{userData.linkedAccounts.upi}</p>
                  <p className="text-[10px] text-muted-foreground">UPI Apps</p>
                </div>
                <div className="p-3 bg-amber-50 rounded-lg text-center">
                  <div className="w-8 h-8 mx-auto rounded-lg bg-amber-100 flex items-center justify-center mb-2">
                    <Icon name="CreditCard" size={14} className="text-amber-600" />
                  </div>
                  <p className="text-lg font-bold text-foreground">{userData.linkedAccounts.cards}</p>
                  <p className="text-[10px] text-muted-foreground">Cards</p>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-card rounded-lg border border-border p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Achievements</h3>
                <span className="text-xs text-muted-foreground">{achievements.filter(a => a.earned).length}/{achievements.length} earned</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {achievements.map((badge) => (
                  <div 
                    key={badge.id}
                    className={`relative p-3 rounded-lg text-center transition-all ${
                      badge.earned 
                        ? 'bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200' 
                        : 'bg-muted border border-border opacity-60'
                    }`}
                  >
                    <div className={`w-10 h-10 mx-auto rounded-lg flex items-center justify-center mb-1 ${
                      badge.earned 
                        ? 'bg-gradient-to-br from-amber-400 to-orange-500' 
                        : 'bg-muted'
                    }`}>
                      <Icon name={badge.icon} size={18} className={badge.earned ? 'text-white' : 'text-muted-foreground'} />
                    </div>
                    <p className="text-[10px] font-medium text-foreground truncate">{badge.name}</p>
                    {badge.earned ? (
                      <p className="text-[9px] text-muted-foreground">{badge.date}</p>
                    ) : (
                      <div className="mt-1 h-1 bg-border rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${badge.progress}%` }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Monthly Goal Progress */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg p-4 text-white">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider opacity-80">Monthly Savings Goal</h3>
                <Icon name="Target" size={16} />
              </div>
              <div className="mb-2">
                <span className="text-2xl font-bold">{formatCurrency(userData.goals.achieved)}</span>
                <span className="text-sm opacity-70"> / {formatCurrency(userData.goals.monthlyTarget)}</span>
              </div>
              <div className="h-2 bg-white/20 rounded-full overflow-hidden mb-2">
                <div 
                  className="h-full bg-white rounded-full transition-all"
                  style={{ width: `${(userData.goals.achieved / userData.goals.monthlyTarget) * 100}%` }}
                />
              </div>
              <p className="text-xs opacity-80">
                {Math.round((userData.goals.achieved / userData.goals.monthlyTarget) * 100)}% complete • {formatCurrency(userData.goals.monthlyTarget - userData.goals.achieved)} to go
              </p>
            </div>

            {/* Recent Activity */}
            <div className="bg-card rounded-lg border border-border p-4">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Recent Activity</h3>
              <div className="space-y-3">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-2">
                    <div className="w-6 h-6 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon name={activity.icon} size={12} className="text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-xs text-foreground">{activity.action}</p>
                      <p className="text-[10px] text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-card rounded-lg border border-border p-4">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-foreground bg-muted rounded-lg hover:bg-muted/80 transition-colors">
                  <Icon name="Download" size={14} />
                  Export Data
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-foreground bg-muted rounded-lg hover:bg-muted/80 transition-colors">
                  <Icon name="FileText" size={14} />
                  Download Statement
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-error bg-red-50 rounded-lg hover:bg-red-100 transition-colors">
                  <Icon name="Trash2" size={14} />
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'security' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Password & Authentication */}
          <div className="bg-card rounded-lg border border-border p-4">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Password & Authentication</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                    <Icon name="Key" size={14} className="text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Password</p>
                    <p className="text-[10px] text-muted-foreground">Last changed 30 days ago</p>
                  </div>
                </div>
                <button className="text-xs text-primary font-medium">Change</button>
              </div>
              
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                    <Icon name="Smartphone" size={14} className="text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Two-Factor Authentication</p>
                    <p className="text-[10px] text-emerald-600">Enabled via SMS</p>
                  </div>
                </div>
                <button className="text-xs text-muted-foreground font-medium">Manage</button>
              </div>
              
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center">
                    <Icon name="Fingerprint" size={14} className="text-violet-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Biometric Login</p>
                    <p className="text-[10px] text-muted-foreground">Face ID / Fingerprint</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-9 h-5 bg-muted peer-focus:ring-2 peer-focus:ring-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Active Sessions */}
          <div className="bg-card rounded-lg border border-border p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Active Sessions</h3>
              <button className="text-xs text-error font-medium">Sign out all</button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg border border-emerald-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                    <Icon name="Monitor" size={14} className="text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-foreground">Windows • Chrome</p>
                    <p className="text-[10px] text-muted-foreground">Mumbai, India • Current session</p>
                  </div>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                    <Icon name="Smartphone" size={14} className="text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-foreground">iPhone • Safari</p>
                    <p className="text-[10px] text-muted-foreground">Mumbai, India • 2 hours ago</p>
                  </div>
                </div>
                <button className="text-[10px] text-error font-medium">Revoke</button>
              </div>
            </div>
          </div>

          {/* Privacy Settings */}
          <div className="lg:col-span-2 bg-card rounded-lg border border-border p-4">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Privacy & Data</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <Icon name="Eye" size={16} className="text-muted-foreground" />
                  <span className="text-sm text-foreground">Profile Visibility</span>
                </div>
                <select className="text-xs bg-card border border-border rounded-lg px-2 py-1">
                  <option>Private</option>
                  <option>Friends Only</option>
                  <option>Public</option>
                </select>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <Icon name="BarChart2" size={16} className="text-muted-foreground" />
                  <span className="text-sm text-foreground">Analytics Sharing</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-9 h-5 bg-border peer-focus:ring-2 peer-focus:ring-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'preferences' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* General Preferences */}
          <div className="bg-card rounded-lg border border-border p-4">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">General</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                    <Icon name="DollarSign" size={14} className="text-muted-foreground" />
                  </div>
                  <span className="text-sm text-foreground">Currency</span>
                </div>
                <select className="text-xs bg-muted border border-border rounded-lg px-3 py-2">
                  <option>INR (₹)</option>
                  <option>USD ($)</option>
                  <option>EUR (€)</option>
                </select>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                    <Icon name="Globe" size={14} className="text-muted-foreground" />
                  </div>
                  <span className="text-sm text-foreground">Language</span>
                </div>
                <select className="text-xs bg-muted border border-border rounded-lg px-3 py-2">
                  <option>English</option>
                  <option>Hindi</option>
                  <option>Marathi</option>
                </select>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                    <Icon name="Moon" size={14} className="text-muted-foreground" />
                  </div>
                  <span className="text-sm text-foreground">Dark Mode</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-9 h-5 bg-border peer-focus:ring-2 peer-focus:ring-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="bg-card rounded-lg border border-border p-4">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Notifications</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                    <Icon name="Bell" size={14} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground">Push Notifications</p>
                    <p className="text-[10px] text-muted-foreground">Receive alerts on your device</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-9 h-5 bg-border peer-focus:ring-2 peer-focus:ring-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
                    <Icon name="AlertTriangle" size={14} className="text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground">Budget Alerts</p>
                    <p className="text-[10px] text-muted-foreground">When nearing budget limits</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-9 h-5 bg-border peer-focus:ring-2 peer-focus:ring-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                    <Icon name="TrendingUp" size={14} className="text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground">Investment Updates</p>
                    <p className="text-[10px] text-muted-foreground">Market & portfolio changes</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-9 h-5 bg-border peer-focus:ring-2 peer-focus:ring-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center">
                    <Icon name="FileText" size={14} className="text-violet-600" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground">Weekly Report</p>
                    <p className="text-[10px] text-muted-foreground">Financial summary every Sunday</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-9 h-5 bg-border peer-focus:ring-2 peer-focus:ring-primary/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'activity' && (
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Activity Log</h3>
            <div className="flex items-center gap-2">
              <select className="text-xs bg-muted border border-border rounded-lg px-2 py-1">
                <option>All Activities</option>
                <option>Transactions</option>
                <option>Settings</option>
                <option>Security</option>
              </select>
              <button className="text-muted-foreground hover:text-foreground">
                <Icon name="Download" size={14} />
              </button>
            </div>
          </div>
          
          <div className="space-y-1">
            {[
              { action: 'Logged in from Chrome on Windows', time: 'Today, 2:30 PM', type: 'security', icon: 'LogIn' },
              { action: 'Updated monthly budget for Entertainment', time: 'Today, 11:45 AM', type: 'budget', icon: 'Edit' },
              { action: 'Added ₹5,000 SIP to HDFC Mid-Cap Fund', time: 'Yesterday, 4:20 PM', type: 'investment', icon: 'Plus' },
              { action: 'Enabled two-factor authentication', time: 'Nov 25, 2025', type: 'security', icon: 'Shield' },
              { action: 'Linked HDFC Bank account', time: 'Nov 24, 2025', type: 'account', icon: 'Link' },
              { action: 'Completed KYC verification', time: 'Nov 23, 2025', type: 'verification', icon: 'CheckCircle' },
              { action: 'Created first budget category', time: 'Nov 20, 2025', type: 'budget', icon: 'Target' },
              { action: 'Account created', time: 'Oct 15, 2025', type: 'account', icon: 'UserPlus' },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3 py-3 border-b border-border last:border-0 hover:bg-muted rounded-lg px-2 -mx-2 transition-colors">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  item.type === 'security' ? 'bg-red-100' :
                  item.type === 'budget' ? 'bg-violet-100' :
                  item.type === 'investment' ? 'bg-emerald-100' :
                  item.type === 'verification' ? 'bg-blue-100' : 'bg-muted'
                }`}>
                  <Icon name={item.icon} size={14} className={
                    item.type === 'security' ? 'text-red-600' :
                    item.type === 'budget' ? 'text-violet-600' :
                    item.type === 'investment' ? 'text-emerald-600' :
                    item.type === 'verification' ? 'text-blue-600' : 'text-muted-foreground'
                  } />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground truncate">{item.action}</p>
                  <p className="text-[10px] text-muted-foreground">{item.time}</p>
                </div>
                <button className="text-muted-foreground hover:text-foreground">
                  <Icon name="MoreHorizontal" size={14} />
                </button>
              </div>
            ))}
          </div>
          
          <div className="mt-4 text-center">
            <button className="text-xs text-primary font-medium hover:text-primary/80">
              Load More Activity
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default Profile;

