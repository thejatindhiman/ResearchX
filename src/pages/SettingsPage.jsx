import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, User, Bell, Palette, Brain, Download, Shield, LogOut } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const SettingsPage = () => {
    const [settings, setSettings] = useState({
        notifications: true,
        aiSuggestions: true,
        autoSave: true,
        darkMode: true,
    });

    const toggleSetting = (key) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const settingsSections = [
        {
            title: "Profile",
            icon: User,
            items: [
                { type: 'input', label: 'Full Name', value: 'Dr. Sarah Jenkins', placeholder: 'Enter your name' },
                { type: 'input', label: 'Email', value: 'sarah.jenkins@university.edu', placeholder: 'Enter your email' },
                { type: 'input', label: 'Organization', value: 'MIT Research Lab', placeholder: 'Enter organization' },
            ]
        },
        {
            title: "Preferences",
            icon: Palette,
            items: [
                { type: 'toggle', label: 'Dark Mode', description: 'Use dark theme across the app', key: 'darkMode' },
                { type: 'toggle', label: 'Notifications', description: 'Receive updates about your research', key: 'notifications' },
                { type: 'toggle', label: 'Auto-save', description: 'Automatically save your work', key: 'autoSave' },
            ]
        },
        {
            title: "AI Assistant",
            icon: Brain,
            items: [
                { type: 'toggle', label: 'AI Suggestions', description: 'Get intelligent recommendations', key: 'aiSuggestions' },
                { type: 'select', label: 'Response Style', options: ['Concise', 'Detailed', 'Academic'], value: 'Detailed' },
                { type: 'select', label: 'Language', options: ['English', 'Spanish', 'French', 'German'], value: 'English' },
            ]
        },
    ];

    return (
        <div className="min-h-screen pt-16 pb-20">
            {/* Header */}
            <div className="border-b border-white/5 bg-background-card/50 backdrop-blur-xl">
                <div className="max-w-5xl mx-auto px-6 py-6">
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Settings className="text-primary" size={32} />
                        Settings
                    </h1>
                    <p className="text-sm text-text-secondary mt-2">
                        Manage your account and preferences
                    </p>
                </div>
            </div>

            {/* Settings Content */}
            <div className="max-w-5xl mx-auto px-6 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar Navigation */}
                    <div className="lg:col-span-1">
                        <Card className="p-4 sticky top-24">
                            <nav className="space-y-1">
                                {settingsSections.map((section, idx) => (
                                    <button
                                        key={idx}
                                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-text-secondary hover:text-white hover:bg-white/5 transition-all"
                                    >
                                        <section.icon size={18} />
                                        {section.title}
                                    </button>
                                ))}
                                <div className="pt-4 border-t border-white/10">
                                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-text-secondary hover:text-white hover:bg-white/5 transition-all">
                                        <Shield size={18} />
                                        Privacy
                                    </button>
                                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all">
                                        <LogOut size={18} />
                                        Sign Out
                                    </button>
                                </div>
                            </nav>
                        </Card>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3 space-y-8">
                        {settingsSections.map((section, sectionIdx) => (
                            <motion.div
                                key={sectionIdx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: sectionIdx * 0.1 }}
                            >
                                <Card className="p-6">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                                            <section.icon size={20} className="text-primary" />
                                        </div>
                                        <h2 className="text-xl font-semibold text-white">{section.title}</h2>
                                    </div>

                                    <div className="space-y-6">
                                        {section.items.map((item, itemIdx) => (
                                            <div key={itemIdx}>
                                                {item.type === 'input' && (
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-300 mb-2">
                                                            {item.label}
                                                        </label>
                                                        <Input
                                                            defaultValue={item.value}
                                                            placeholder={item.placeholder}
                                                        />
                                                    </div>
                                                )}

                                                {item.type === 'toggle' && (
                                                    <div className="flex items-center justify-between py-3">
                                                        <div>
                                                            <div className="text-sm font-medium text-white">{item.label}</div>
                                                            <div className="text-xs text-text-secondary mt-1">{item.description}</div>
                                                        </div>
                                                        <button
                                                            onClick={() => toggleSetting(item.key)}
                                                            className={`relative w-12 h-6 rounded-full transition-all ${settings[item.key] ? 'bg-primary' : 'bg-white/10'
                                                                }`}
                                                        >
                                                            <div
                                                                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${settings[item.key] ? 'translate-x-6' : 'translate-x-0'
                                                                    }`}
                                                            />
                                                        </button>
                                                    </div>
                                                )}

                                                {item.type === 'select' && (
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-300 mb-2">
                                                            {item.label}
                                                        </label>
                                                        <select className="w-full h-10 rounded-full border border-white/10 bg-white/5 px-4 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-primary transition-all">
                                                            {item.options.map((option, optIdx) => (
                                                                <option key={optIdx} value={option} className="bg-background-card">
                                                                    {option}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>

                                    {sectionIdx === 0 && (
                                        <div className="mt-6 pt-6 border-t border-white/10">
                                            <Button className="px-6">Save Changes</Button>
                                        </div>
                                    )}
                                </Card>
                            </motion.div>
                        ))}

                        {/* Data Management */}
                        <Card className="p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                                    <Download size={20} className="text-blue-400" />
                                </div>
                                <h2 className="text-xl font-semibold text-white">Data Management</h2>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between py-3 border-b border-white/5">
                                    <div>
                                        <div className="text-sm font-medium text-white">Export Your Data</div>
                                        <div className="text-xs text-text-secondary mt-1">Download all your notes and research</div>
                                    </div>
                                    <Button className="px-4 py-2 text-xs !bg-white/5 hover:!bg-white/10">
                                        <Download size={14} className="mr-2" />
                                        Export
                                    </Button>
                                </div>

                                <div className="flex items-center justify-between py-3 border-b border-white/5">
                                    <div>
                                        <div className="text-sm font-medium text-white">Storage Used</div>
                                        <div className="text-xs text-text-secondary mt-1">2.4 GB of 10 GB</div>
                                    </div>
                                    <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
                                        <div className="h-full w-[24%] bg-gradient-to-r from-primary to-primary-accent rounded-full" />
                                    </div>
                                </div>

                                <div className="flex items-center justify-between py-3">
                                    <div>
                                        <div className="text-sm font-medium text-red-400">Delete Account</div>
                                        <div className="text-xs text-text-secondary mt-1">Permanently delete your account and data</div>
                                    </div>
                                    <Button className="px-4 py-2 text-xs !bg-red-500/10 hover:!bg-red-500/20 !border-red-500/20 text-red-400">
                                        Delete
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
