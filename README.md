# 🎯 Lock-In - Focus & Task Manager

A powerful web-based productivity app that helps you stay focused and manage your tasks effectively. Lock-In combines a Pomodoro-style focus timer with comprehensive task management and intelligent reminders.

## Features

### 🔥 Focus Timer
- **Pomodoro Timer**: Stay focused with customizable work sessions
- **Preset Durations**: Quick access to 25, 45, and 60-minute focus sessions
- **Session Tracking**: Keep track of completed focus sessions per day
- **Visual Focus Mode**: Immersive interface changes when focus mode is active
- **Completion Notifications**: Get notified when your focus session is complete

### ✅ Task Management
- **Multiple Task Categories**:
  - Self-Assigned tasks for personal goals
  - Work tasks for professional responsibilities
- **Task Operations**:
  - Add new tasks with ease
  - Mark tasks as complete/incomplete
  - Delete tasks when no longer needed
- **Smart Filtering**: View all tasks or filter by category (Self-Assigned, Work, Scheduled)
- **Task Status**: Visual indicators for completed tasks

### ⏰ Reminder System
- **Schedule Tasks**: Add date and time to any task
- **Browser Notifications**: Get notified when tasks are due
- **Upcoming View**: See your next 5 upcoming scheduled tasks at a glance
- **Smart Time Display**:
  - Shows time remaining (e.g., "In 30 min", "In 2 hours")
  - Highlights overdue tasks
  - Warns about upcoming tasks
- **Auto-Reminders**: Automatic notifications 5 minutes before scheduled time

### 💾 Data Persistence
- **Local Storage**: All your data is saved locally in your browser
- **No Account Required**: Use the app instantly without sign-up
- **Privacy First**: Your data never leaves your device

## How to Use

### Getting Started

1. **Open the App**: Simply open `index.html` in your web browser
2. **Enable Notifications**: Click "Allow" when prompted to enable browser notifications

### Using the Focus Timer

1. Click **"Start Focus"** to begin a 25-minute focus session
2. Use the preset buttons (25/45/60 min) to change the duration
3. Click **"Pause"** to temporarily stop the timer
4. Click **"Reset"** to reset the timer to the default duration
5. When the timer completes, you'll receive a notification and your session count increases

### Managing Tasks

#### Adding a Task
1. Enter your task title in the input field
2. Select the category (Self-Assigned or Work)
3. (Optional) Set a date and time for the task
4. Click **"Add Task"** or press Enter

#### Working with Tasks
- **Complete a Task**: Click the checkbox next to the task
- **Delete a Task**: Click the "Delete" button on the task
- **Filter Tasks**: Use the filter buttons to view specific categories

### Setting Up Reminders

1. When adding a task, click the date/time picker
2. Select when you want to be reminded
3. The task will appear in the "Upcoming Reminders" section
4. You'll receive a notification 5 minutes before the scheduled time

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup and modern web standards
- **CSS3**: Responsive design with CSS Grid and Flexbox
- **Vanilla JavaScript**: No frameworks, pure JS for lightweight performance
- **Web APIs**:
  - LocalStorage API for data persistence
  - Notification API for reminders
  - setInterval/setTimeout for timer functionality

### Browser Compatibility
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

**Note**: Notification API requires HTTPS in production or localhost for development.

### File Structure
```
lock-in/
├── index.html      # Main HTML structure
├── styles.css      # All styling and animations
├── app.js          # Application logic and functionality
└── README.md       # Documentation
```

## Features Deep Dive

### Focus Mode
When you start a focus session, the app enters "Focus Mode":
- Background color changes to a deeper, more focused theme
- Timer display gets a subtle pulsing animation
- Focus section gets a highlighted border
- Helps create a visual boundary between work and break time

### Task Scheduling Intelligence
- Tasks show time until due: "In 30 min", "In 2 hours", "In 3 days"
- Overdue tasks are highlighted in red
- Upcoming tasks (within 24 hours) are highlighted in orange
- Automatic sorting by due date in the reminders section

### Responsive Design
The app works great on:
- Desktop computers
- Tablets
- Mobile phones

The layout automatically adapts to different screen sizes.

## Tips for Maximum Productivity

1. **Use the Focus Timer**: Work in focused 25-minute blocks (Pomodoro technique)
2. **Schedule Everything**: Add times to your tasks to stay on track
3. **Categorize Wisely**: Use Self-Assigned for personal growth, Work for professional tasks
4. **Enable Notifications**: Don't miss important reminders
5. **Track Your Progress**: Watch your daily focus session count grow
6. **Review Regularly**: Check the "Upcoming Reminders" section to plan your day

## Privacy & Data

- **100% Local**: All data is stored in your browser's localStorage
- **No Tracking**: No analytics, no tracking, no data collection
- **No Account**: No login required, no personal information needed
- **Full Control**: Your data stays on your device

## Future Enhancements (Planned)

- Dark/Light theme toggle
- Task priorities and tags
- Statistics and productivity insights
- Export/import tasks
- Recurring tasks
- Break timer after focus sessions
- Sound alerts
- Task notes and descriptions

## Troubleshooting

### Notifications Not Working
1. Make sure you clicked "Allow" when prompted
2. Check your browser settings for notification permissions
3. On mobile, ensure the browser can show notifications

### Timer Not Starting
- Try refreshing the page
- Check browser console for errors
- Make sure JavaScript is enabled

### Data Lost
- Data is stored in localStorage
- Clearing browser data will delete tasks
- Don't use incognito/private mode if you want to save data

## License

This project is open source and available for personal and commercial use.

## Support

For issues, questions, or suggestions, please create an issue in the project repository.

---

**Made with ❤️ for productivity enthusiasts**

Start locking in and achieving your goals today! 🚀
