import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Channel {
  id: string;
  name: string;
  isPrivate?: boolean;
  unread?: boolean;
}

interface DirectMessage {
  id: string;
  name: string;
  avatar: string;
  avatarColor: string;
  online?: boolean;
  unreadCount?: number;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar-component.html',
})
export class SidebarComponent {
  channelsOpen = true;
  dmsOpen = true;
  selectedChannel = 'ch-general';

  navItems = [
    {
      id: 'threads',
      label: 'Threads',
      icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0
                       01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
             </svg>`,
    },
    {
      id: 'dms-nav',
      label: 'Direct Messages',
      badge: 3,
      icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
             </svg>`,
    },
    {
      id: 'activity',
      label: 'Activity',
      icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0
                       00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0
                       .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
             </svg>`,
    },
    {
      id: 'canvas',
      label: 'Canvases',
      icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0
                       01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
             </svg>`,
    },
    {
      id: 'apps',
      label: 'Apps',
      icon: `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10
                       0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2
                       2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0
                       012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/>
             </svg>`,
    },
  ];

  channels: Channel[] = [
    { id: 'ch-general', name: 'general', unread: true },
    { id: 'ch-random', name: 'random' },
    { id: 'ch-engineering', name: 'engineering', isPrivate: true },
    { id: 'ch-design', name: 'design' },
    { id: 'ch-marketing', name: 'marketing' },
  ];

  directMessages: DirectMessage[] = [
    { id: 'dm-1', name: 'Alice Johnson', avatar: 'A', avatarColor: '#007a5a', online: true },
    { id: 'dm-2', name: 'Bob Smith', avatar: 'B', avatarColor: '#1264a3', online: false, unreadCount: 2 },
    { id: 'dm-3', name: 'Carol Lee', avatar: 'C', avatarColor: '#e8912d', online: true },
    { id: 'dm-4', name: 'Dave Wilson', avatar: 'D', avatarColor: '#611f69', online: false },
  ];
}
