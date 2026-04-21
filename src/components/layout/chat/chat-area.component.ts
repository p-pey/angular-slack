import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Message {
  id: number;
  user: string;
  avatar: string;
  avatarColor: string;
  time: string;
  text: string;
  reactions?: { emoji: string; count: number }[];
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat-area.component.html',
})
export class ChatAreaComponent {
  messageText = '';

  messages: Message[] = [
    {
      id: 1,
      user: 'Sarah Chen',
      avatar: 'S',
      avatarColor: '#007a5a',
      time: '9:42 AM',
      text: 'Good morning team! Just a reminder that we have our sprint planning meeting at 10 AM today.',
    },
    {
      id: 2,
      user: 'Mike Rodriguez',
      avatar: 'M',
      avatarColor: '#1264a3',
      time: '9:45 AM',
      text: 'Thanks for the reminder! I\'ll have the design mockups ready to share.',
      reactions: [
        { emoji: '👍', count: 3 },
        { emoji: '🎨', count: 1 },
      ],
    },
    {
      id: 3,
      user: 'Emily Watson',
      avatar: 'E',
      avatarColor: '#e8912d',
      time: '9:48 AM',
      text: 'Perfect timing! I just finished the API documentation. Will share the link in the meeting.',
    },
    {
      id: 4,
      user: 'David Kim',
      avatar: 'D',
      avatarColor: '#611f69',
      time: '9:52 AM',
      text: 'Looking forward to it. I have some questions about the authentication flow we discussed last week.',
      reactions: [{ emoji: '🤔', count: 2 }],
    },
  ];

  sendMessage() {
    if (!this.messageText.trim()) return;

    this.messages.push({
      id: this.messages.length + 1,
      user: 'You',
      avatar: 'Y',
      avatarColor: '#007a5a',
      time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      text: this.messageText,
    });

    this.messageText = '';
  }

  onEnter(event: Event) {
    const keyboardEvent = event as KeyboardEvent
    if (keyboardEvent.key === 'Enter' && !keyboardEvent.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }
}
