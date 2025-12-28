'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { User, Shield, Bell, Bot, SlidersHorizontal, Lock, Eye } from 'lucide-react';

export default function SettingsPage() {
    const [notifications, setNotifications] = useState({
        email: true,
        push: false,
        sms: false,
    });
    const [security, setSecurity] = useState({
        twoFactor: true,
    });
    const [ai, setAi] = useState({
        assistant: true,
    });
    const [accessibility, setAccessibility] = useState({
        highContrast: false,
        largeFont: false,
    });

    return (
        <div className="container mx-auto animate-fade-in-up">
            <h1 className="text-3xl font-bold tracking-tight mb-8">Settings</h1>

            <div className="grid gap-8">
                {/* Account Settings */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <User className="h-6 w-6" />
                            <CardTitle>Account</CardTitle>
                        </div>
                        <CardDescription>Manage your account and language preferences.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-6">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="language">Language</Label>
                            <Select defaultValue="en">
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Select language" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="en">English</SelectItem>
                                    <SelectItem value="es">Español</SelectItem>
                                    <SelectItem value="fr">Français</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                </Card>

                {/* Security Settings */}
                <Card>
                    <CardHeader>
                         <div className="flex items-center gap-3">
                            <Shield className="h-6 w-6" />
                            <CardTitle>Security</CardTitle>
                        </div>
                        <CardDescription>Enhance your account's security.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <Label htmlFor="two-factor">Two-Factor Authentication</Label>
                                <p className="text-sm text-muted-foreground">Require a code for login</p>
                            </div>
                            <Switch
                                id="two-factor"
                                checked={security.twoFactor}
                                onCheckedChange={(checked) => setSecurity({ ...security, twoFactor: checked })}
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <Label>Password</Label>
                            <Button variant="outline">Change Password</Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Notification Settings */}
                <Card>
                    <CardHeader>
                         <div className="flex items-center gap-3">
                            <Bell className="h-6 w-6" />
                            <CardTitle>Notifications</CardTitle>
                        </div>
                        <CardDescription>Choose how you want to be notified.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-6">
                        <div className="flex items-center justify-between">
                             <div>
                                <Label htmlFor="email-notifications">Email Notifications</Label>
                                <p className="text-sm text-muted-foreground">For critical alerts and updates</p>
                            </div>
                            <Switch
                                id="email-notifications"
                                checked={notifications.email}
                                onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked })}
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <Label htmlFor="push-notifications">Push Notifications</Label>
                                <p className="text-sm text-muted-foreground">For real-time updates on mobile</p>
                            </div>
                            <Switch
                                id="push-notifications"
                                checked={notifications.push}
                                onCheckedChange={(checked) => setNotifications({ ...notifications, push: checked })}
                            />
                        </div>
                        <div className="flex items-center justify-between">
                           <div>
                                <Label htmlFor="sms-notifications">SMS Notifications</Label>
                                <p className="text-sm text-muted-foreground">For urgent security alerts</p>
                            </div>
                            <Switch
                                id="sms-notifications"
                                checked={notifications.sms}
                                onCheckedChange={(checked) => setNotifications({ ...notifications, sms: checked })}
                            />
                        </div>
                    </CardContent>
                </Card>

                 {/* AI Assistant Settings */}
                <Card>
                    <CardHeader>
                         <div className="flex items-center gap-3">
                            <Bot className="h-6 w-6" />
                            <CardTitle>AI Assistant</CardTitle>
                        </div>
                        <CardDescription>Customize your AI Credit Coach experience.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-6">
                        <div className="flex items-center justify-between">
                             <div>
                                <Label htmlFor="ai-assistant-toggle">Enable AI Credit Coach</Label>
                                <p className="text-sm text-muted-foreground">Get personalized tips and answers</p>
                            </div>
                            <Switch
                                id="ai-assistant-toggle"
                                checked={ai.assistant}
                                onCheckedChange={(checked) => setAi({ ...ai, assistant: checked })}
                            />
                        </div>
                    </CardContent>
                </Card>

                 {/* Credit Preferences */}
                <Card>
                    <CardHeader>
                         <div className="flex items-center gap-3">
                            <SlidersHorizontal className="h-6 w-6" />
                            <CardTitle>Credit Preferences</CardTitle>
                        </div>
                        <CardDescription>Manage how your credit information is handled.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-6">
                        <div className="flex items-center justify-between">
                             <Label htmlFor="score-update">Credit Score Update Frequency</Label>
                            <Select defaultValue="monthly">
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Frequency" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="daily">Daily</SelectItem>
                                    <SelectItem value="weekly">Weekly</SelectItem>
                                    <SelectItem value="monthly">Monthly</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                </Card>
                
                {/* Privacy & Data */}
                <Card>
                    <CardHeader>
                         <div className="flex items-center gap-3">
                            <Lock className="h-6 w-6" />
                            <CardTitle>Privacy & Data</CardTitle>
                        </div>
                        <CardDescription>Control your personal data.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4 sm:grid-cols-2">
                        <Button variant="outline">Download Your Data</Button>
                        <Button variant="destructive">Delete Your Account</Button>
                    </CardContent>
                </Card>
                
                 {/* Accessibility */}
                <Card>
                    <CardHeader>
                         <div className="flex items-center gap-3">
                            <Eye className="h-6 w-6" />
                            <CardTitle>Accessibility</CardTitle>
                        </div>
                        <CardDescription>Make the app easier to use.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <Label htmlFor="high-contrast">High Contrast Mode</Label>
                                <p className="text-sm text-muted-foreground">Improves visibility for some users</p>
                            </div>
                            <Switch
                                id="high-contrast"
                                checked={accessibility.highContrast}
                                onCheckedChange={(checked) => setAccessibility({ ...accessibility, highContrast: checked })}
                            />
                        </div>
                         <div className="flex items-center justify-between">
                            <div>
                                <Label htmlFor="large-font">Larger Font Size</Label>
                                <p className="text-sm text-muted-foreground">Increases text size for readability</p>
                            </div>
                            <Switch
                                id="large-font"
                                checked={accessibility.largeFont}
                                onCheckedChange={(checked) => setAccessibility({ ...accessibility, largeFont: checked })}
                            />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
