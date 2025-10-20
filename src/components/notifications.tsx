"use client";

import { useState, useEffect } from 'react';
import { Bell, X } from 'lucide-react'; // Example icon import
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge"; // Use Badge for unread count
import { ScrollArea } from "@/components/ui/scroll-area"; // Use ScrollArea for long lists
import { Button } from "@/components/ui/button";
import { websocketManager } from '@/lib/websocket/websocketManager';

// Assume your notification type looks something like this
type Notification = {
    id: string | number;
    message: string;
    read: boolean;
    timestamp: string; // ISO date string or similar
};



export default function NotificationBell() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [open, setOpen] = useState(false);

    const unreadCount = notifications.filter(n => !n.read).length;

    useEffect(() => {
        const handleNewNotification = (newNotification: any) => {
            const notificationItem: Notification = {
                id: Date.now(),
                message: newNotification.message || newNotification.data,
                read: false,
                timestamp: new Date().toISOString(),
            };

            setNotifications(prev => [notificationItem, ...prev]);
        };

        const unsubscribe = websocketManager.subscribe(handleNewNotification);

        return unsubscribe
    }, []);

    const handleOpenChange = (newOpenState: boolean) => {
        setOpen(newOpenState);

        // When the popover is closing (going from true to false), mark all as read
        if (!newOpenState) {
            setNotifications(prev =>
                prev.map(n => ({ ...n, read: true }))
            );
            // OPTIONAL: Inform the backend to mark them as read here if needed
        }
    };

    const timeAgo = (isoDate: string) => {
        const seconds = Math.floor((new Date().getTime() - new Date(isoDate).getTime()) / 1000);
        let interval = seconds / 31536000;
        if (interval > 1) return Math.floor(interval) + " years ago";
        interval = seconds / 2592000;
        if (interval > 1) return Math.floor(interval) + " months ago";
        interval = seconds / 86400;
        if (interval > 1) return Math.floor(interval) + " days ago";
        interval = seconds / 3600;
        if (interval > 1) return Math.floor(interval) + " hours ago";
        interval = seconds / 60;
        if (interval > 1) return Math.floor(interval) + " minutes ago";
        return Math.floor(seconds) + " seconds ago";
    };

    return (
        <Popover open={open} onOpenChange={handleOpenChange}>
            <PopoverTrigger asChild>
                {/* The Button is the Bell Icon */}
                <Button
                    variant="ghost"
                    size="icon"
                    className="relative rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                    <Bell className="h-5 w-5 text-gray-600 dark:text-gray-400" />

                    {/* Unread Indicator - only render if unreadCount > 0 */}
                    {unreadCount > 0 && (
                        // START OF MODIFIED SPAN
                        <span
                            className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-600 text-white text-xs font-bold flex items-center justify-center border-2 border-white dark:border-gray-950"
                        >
                            {/* Show '9+' if the count is 10 or more, otherwise show the count */}
                            {unreadCount > 9 ? '9+' : unreadCount}
                            <span className="sr-only">{unreadCount} unread notifications</span>
                        </span>
                        // END OF MODIFIED SPAN
                    )}
                </Button>
            </PopoverTrigger>

            <PopoverContent className="w-80 p-0" align="end">
                <div className="flex justify-between items-center p-3 border-b">
                    <h4 className="font-medium text-lg">Notifications</h4>
                    <Badge variant="secondary">{unreadCount} Unread</Badge>
                </div>

                {/* ScrollArea is a good Shadcn component for long content */}
                <ScrollArea className="h-96">
                    {notifications.length === 0 ? (
                        <p className="text-center text-sm text-gray-500 p-8">
                            You're all caught up! 🎉
                        </p>
                    ) : (
                        <div>
                            {notifications.map((n) => (
                                <div
                                    key={n.id}
                                    className={`p-3 border-b last:border-b-0 transition-colors ${!n.read ? 'bg-blue-50/50 dark:bg-blue-950/20' : 'hover:bg-gray-50 dark:hover:bg-gray-900'
                                        }`}
                                >
                                    <p className={`text-sm ${!n.read ? 'font-medium' : 'text-gray-700 dark:text-gray-300'}`}>
                                        {n.message}
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1">
                                        {timeAgo(n.timestamp)}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </ScrollArea>

                <div className="p-2 border-t">
                    <Button variant="link" className="w-full h-8 text-xs text-blue-600">
                        View All Notifications
                    </Button>
                </div>
            </PopoverContent>
        </Popover>
    );
}