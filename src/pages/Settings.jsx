import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Save, RotateCcw, Settings as SettingsIcon, Bell, Palette, Sliders } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';
import { useTheme } from '../context/ThemeContext';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('general');
  const [hasChanges, setHasChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Settings state
  const [settings, setSettings] = useState({
    autoSync: true,
    syncInterval: '1min',
    dataRetention: 30,
    archiveData: true,
    emergencyAlerts: true,
    congestionAlerts: true,
    systemUpdates: true,
    emailNotifications: true,
    soundEffects: true,
    showTrafficDots: true,
    showLabels: true,
    compactMode: false,
    manualOverrideTimeout: 60,
    adaptiveAlgorithm: 'standard'
  });

  const tabs = [
    { id: 'general', label: 'General', icon: SettingsIcon },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'advanced', label: 'Advanced', icon: Sliders }
  ];

  const handleChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSaving(false);
    setHasChanges(false);
    toast.success('Settings saved successfully!');
  };

  const handleReset = () => {
    if (window.confirm('Reset all settings to defaults?')) {
      setSettings({
        autoSync: true,
        syncInterval: '1min',
        dataRetention: 30,
        archiveData: true,
        emergencyAlerts: true,
        congestionAlerts: true,
        systemUpdates: true,
        emailNotifications: true,
        soundEffects: true,
        showTrafficDots: true,
        showLabels: true,
        compactMode: false,
        manualOverrideTimeout: 60,
        adaptiveAlgorithm: 'standard'
      });
      setHasChanges(false);
      toast.success('Settings reset to defaults');
    }
  };

  const Toggle = ({ checked, onChange }) => (
    <button
      onClick={() => onChange(!checked)}
      className={`relative w-14 h-7 rounded-full transition-colors ${
        checked ? 'bg-primary' : 'bg-text-secondary/30'
      }`}
    >
      <motion.div
        animate={{ x: checked ? 28 : 4 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-lg"
      />
    </button>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <Toaster position="top-right" />

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gradient mb-2">System Settings</h1>
        <p className="text-text-secondary">Configure your traffic management system</p>
      </div>

      {/* Tabs */}
      <div className="glass rounded-xl p-2 flex space-x-2 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-primary text-white shadow-lg'
                : 'text-text-secondary hover:bg-card/30'
            }`}
          >
            <tab.icon className="w-5 h-5" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {/* General Tab */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              {/* System Info */}
              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">System Information</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { label: 'Version', value: '1.0.0' },
                    { label: 'Last Update', value: 'Nov 3, 2024' },
                    { label: 'Total Intersections', value: '24' },
                    { label: 'Uptime', value: '45 days, 3 hours' },
                    { label: 'Status', value: 'Online', color: 'text-secondary' },
                    { label: 'Storage', value: '2.3 GB / 10 GB' }
                  ].map((item, i) => (
                    <div key={i} className="glass-light rounded-lg p-3">
                      <p className="text-xs text-text-secondary mb-1">{item.label}</p>
                      <p className={`text-sm font-semibold ${item.color || 'text-text-primary'}`}>
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Auto-Sync */}
              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Auto-Sync Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-text-primary">Enable Auto-Sync</p>
                      <p className="text-sm text-text-secondary">Automatically sync data</p>
                    </div>
                    <Toggle checked={settings.autoSync} onChange={(v) => handleChange('autoSync', v)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">Sync Interval</label>
                    <select
                      value={settings.syncInterval}
                      onChange={(e) => handleChange('syncInterval', e.target.value)}
                      className="w-full px-4 py-2 bg-card/50 border border-text-secondary/20 rounded-lg text-text-primary focus:outline-none focus:border-primary/50"
                    >
                      <option value="30s">30 seconds</option>
                      <option value="1min">1 minute</option>
                      <option value="5min">5 minutes</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Data Retention */}
              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Data Retention</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">Keep Data For</label>
                    <select
                      value={settings.dataRetention}
                      onChange={(e) => handleChange('dataRetention', parseInt(e.target.value))}
                      className="w-full px-4 py-2 bg-card/50 border border-text-secondary/20 rounded-lg text-text-primary focus:outline-none focus:border-primary/50"
                    >
                      <option value={7}>7 days</option>
                      <option value={30}>30 days</option>
                      <option value={90}>90 days</option>
                      <option value={365}>365 days</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-text-primary">Archive Old Data</p>
                      <p className="text-sm text-text-secondary">Move old data to archive</p>
                    </div>
                    <Toggle checked={settings.archiveData} onChange={(v) => handleChange('archiveData', v)} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Alert Preferences</h3>
                <div className="space-y-4">
                  {[
                    { key: 'emergencyAlerts', label: 'Emergency Alerts', desc: 'Critical emergency notifications (always on)', disabled: true },
                    { key: 'congestionAlerts', label: 'Traffic Congestion Alerts', desc: 'Notify when congestion detected' },
                    { key: 'systemUpdates', label: 'System Updates', desc: 'Software and system notifications' }
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-text-primary">{item.label}</p>
                        <p className="text-sm text-text-secondary">{item.desc}</p>
                      </div>
                      <Toggle
                        checked={settings[item.key]}
                        onChange={(v) => !item.disabled && handleChange(item.key, v)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Notification Methods</h3>
                <div className="space-y-4">
                  {[
                    { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive alerts via email' },
                    { key: 'soundEffects', label: 'Sound Effects', desc: 'Play sounds for notifications' }
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-text-primary">{item.label}</p>
                        <p className="text-sm text-text-secondary">{item.desc}</p>
                      </div>
                      <Toggle checked={settings[item.key]} onChange={(v) => handleChange(item.key, v)} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Appearance Tab */}
          {activeTab === 'appearance' && (
            <div className="space-y-6">
              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Theme Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-text-primary">Dark Mode</p>
                      <p className="text-sm text-text-secondary">Toggle dark/light theme</p>
                    </div>
                    <Toggle checked={theme === 'dark'} onChange={toggleTheme} />
                  </div>
                </div>
              </div>

              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Map Settings</h3>
                <div className="space-y-4">
                  {[
                    { key: 'showTrafficDots', label: 'Show Traffic Dots', desc: 'Display animated vehicle dots' },
                    { key: 'showLabels', label: 'Show Labels', desc: 'Display intersection labels' }
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-text-primary">{item.label}</p>
                        <p className="text-sm text-text-secondary">{item.desc}</p>
                      </div>
                      <Toggle checked={settings[item.key]} onChange={(v) => handleChange(item.key, v)} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Dashboard Layout</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-text-primary">Compact Mode</p>
                    <p className="text-sm text-text-secondary">Reduce spacing and padding</p>
                  </div>
                  <Toggle checked={settings.compactMode} onChange={(v) => handleChange('compactMode', v)} />
                </div>
              </div>
            </div>
          )}

          {/* Advanced Tab */}
          {activeTab === 'advanced' && (
            <div className="space-y-6">
              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Signal Control</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">
                      Manual Override Timeout (seconds)
                    </label>
                    <input
                      type="number"
                      min="30"
                      max="300"
                      value={settings.manualOverrideTimeout}
                      onChange={(e) => handleChange('manualOverrideTimeout', parseInt(e.target.value))}
                      className="w-full px-4 py-2 bg-card/50 border border-text-secondary/20 rounded-lg text-text-primary focus:outline-none focus:border-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">Adaptive Algorithm</label>
                    <select
                      value={settings.adaptiveAlgorithm}
                      onChange={(e) => handleChange('adaptiveAlgorithm', e.target.value)}
                      className="w-full px-4 py-2 bg-card/50 border border-text-secondary/20 rounded-lg text-text-primary focus:outline-none focus:border-primary/50"
                    >
                      <option value="standard">Standard</option>
                      <option value="aggressive">Aggressive</option>
                      <option value="conservative">Conservative</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="glass rounded-xl p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Data Management</h3>
                <div className="space-y-3">
                  <button className="w-full px-4 py-3 bg-primary/20 hover:bg-primary/30 text-primary rounded-lg font-medium transition-colors">
                    Export Data (CSV)
                  </button>
                  <button className="w-full px-4 py-3 bg-accent/20 hover:bg-accent/30 text-accent rounded-lg font-medium transition-colors">
                    Clear Cache
                  </button>
                  <button
                    onClick={handleReset}
                    className="w-full px-4 py-3 bg-error/20 hover:bg-error/30 text-error rounded-lg font-medium transition-colors"
                  >
                    Reset All Settings
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Sticky Save Button */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-6 right-6 flex items-center space-x-3 z-40"
      >
        {hasChanges && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={() => {
              setHasChanges(false);
              toast.info('Changes discarded');
            }}
            className="px-6 py-3 bg-card/90 backdrop-blur-sm border border-text-secondary/20 text-text-primary rounded-lg font-medium hover:bg-card transition-colors"
          >
            Discard
          </motion.button>
        )}
        <motion.button
          animate={{
            boxShadow: hasChanges
              ? ['0 0 20px rgba(40,167,69,0.3)', '0 0 40px rgba(40,167,69,0.6)', '0 0 20px rgba(40,167,69,0.3)']
              : 'none'
          }}
          transition={{ duration: 2, repeat: Infinity }}
          onClick={handleSave}
          disabled={!hasChanges || isSaving}
          className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all ${
            hasChanges
              ? 'bg-secondary hover:bg-secondary/80 text-white'
              : 'bg-card/50 text-text-secondary cursor-not-allowed'
          }`}
        >
          {isSaving ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <RotateCcw className="w-5 h-5" />
              </motion.div>
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              <span>Save Changes</span>
            </>
          )}
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default Settings;
