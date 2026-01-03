import React, { useState } from 'react';
import { Save, Smartphone, Check, CreditCard, Crown, Shield } from 'lucide-react';
import { AdConfig } from '../types';

const Monetization: React.FC = () => {
  const [adConfig, setAdConfig] = useState<AdConfig>({
    enabled: true,
    adMobAppId: 'ca-app-pub-xxxxxxxxxxxxxxxx~yyyyyyyyyy',
    bannerUnitId: 'ca-app-pub-xxxxxxxxxxxxxxxx/zzzzzzzzzz',
    interstitialUnitId: 'ca-app-pub-xxxxxxxxxxxxxxxx/wwwwwwwwww',
    rewardedUnitId: 'ca-app-pub-xxxxxxxxxxxxxxxx/vvvvvvvvvv',
    interstitialInterval: 300
  });

  const [saved, setSaved] = useState(false);

  // Mock Plans Data
  const [plans, setPlans] = useState([
    { id: '1', name: 'Premium Monthly', price: 4.99, currency: 'USD', active: true, features: ['No Ads', 'Faster Servers', 'Unlimited Bandwidth'] },
    { id: '2', name: 'Premium Yearly', price: 49.99, currency: 'USD', active: true, features: ['No Ads', 'Faster Servers', 'Unlimited Bandwidth', '2 Months Free'] },
    { id: '3', name: 'VIP Access', price: 9.99, currency: 'USD', active: false, features: ['Dedicated IP', 'Priority Support'] }
  ]);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleChange = (key: keyof AdConfig, value: any) => {
    setAdConfig({ ...adConfig, [key]: value });
  };

  const togglePlan = (id: string) => {
      setPlans(plans.map(p => p.id === id ? { ...p, active: !p.active } : p));
  };

  return (
    <div className="space-y-6">
       <div>
          <h2 className="text-2xl font-bold text-slate-800">Monetization</h2>
          <p className="text-slate-500">Manage Ads and Subscription Plans.</p>
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AdMob Settings */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                    <Smartphone size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-800">Google AdMob Config</h3>
            </div>
            
            <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                    <div>
                        <h4 className="font-medium text-slate-900">Enable Ads</h4>
                        <p className="text-xs text-slate-500">Toggle all ads in the application</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked={adConfig.enabled} onChange={(e) => handleChange('enabled', e.target.checked)} className="sr-only peer" />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">App ID</label>
                    <input 
                        type="text" 
                        value={adConfig.adMobAppId} 
                        onChange={(e) => handleChange('adMobAppId', e.target.value)}
                        className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-mono text-sm" 
                    />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Banner Unit ID</label>
                    <input 
                        type="text" 
                        value={adConfig.bannerUnitId} 
                        onChange={(e) => handleChange('bannerUnitId', e.target.value)}
                        className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-mono text-sm" 
                    />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Interstitial Unit ID</label>
                    <input 
                        type="text" 
                        value={adConfig.interstitialUnitId} 
                        onChange={(e) => handleChange('interstitialUnitId', e.target.value)}
                        className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-mono text-sm" 
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Interstitial Interval (seconds)</label>
                    <input 
                        type="number" 
                        value={adConfig.interstitialInterval} 
                        onChange={(e) => handleChange('interstitialInterval', parseInt(e.target.value))}
                        className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                    />
                </div>

                <button 
                    onClick={handleSave} 
                    className={`w-full py-2.5 rounded-lg font-medium flex items-center justify-center gap-2 transition-all ${
                        saved ? 'bg-green-600 text-white' : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                >
                    {saved ? <><Check size={18} /> Saved!</> : <><Save size={18} /> Save Ad Config</>}
                </button>
            </div>
        </div>

        {/* Subscription / Stripe UI (Mocked) */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
             <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                    <CreditCard size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-800">Subscription Plans</h3>
            </div>
            
            <div className="p-4 bg-purple-50 border border-purple-100 rounded-lg mb-6">
                <div className="flex items-start gap-3">
                    <Shield className="text-purple-600 mt-1" size={20} />
                    <div>
                        <h4 className="text-sm font-bold text-purple-900">Stripe Integration</h4>
                        <p className="text-xs text-purple-700 mt-1">
                            Payment gateway integration is currently disabled. API keys have been cleared from configuration. 
                            Plans below are for display purposes only.
                        </p>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                {plans.map(plan => (
                    <div key={plan.id} className="border border-slate-200 rounded-xl p-4 flex flex-col gap-3">
                        <div className="flex justify-between items-start">
                            <div className="flex items-center gap-2">
                                <div className="p-1.5 bg-yellow-100 text-yellow-600 rounded-md">
                                    <Crown size={16} />
                                </div>
                                <span className="font-bold text-slate-800">{plan.name}</span>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" checked={plan.active} onChange={() => togglePlan(plan.id)} className="sr-only peer" />
                                <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-600"></div>
                            </label>
                        </div>
                        <div className="flex items-baseline gap-1">
                            <span className="text-2xl font-bold text-slate-900">${plan.price}</span>
                            <span className="text-xs text-slate-500">{plan.currency}</span>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-1">
                            {plan.features.map((f, i) => (
                                <span key={i} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded-full">{f}</span>
                            ))}
                        </div>
                    </div>
                ))}
                
                <button className="w-full py-2 border-2 border-dashed border-slate-300 rounded-lg text-slate-400 font-medium hover:border-slate-400 hover:text-slate-600 transition-colors">
                    + Add New Plan
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Monetization;