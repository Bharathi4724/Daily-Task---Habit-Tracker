# Daily Task & Habit Tracker

A clean, beginner-friendly full-stack task management application built with React, Tailwind CSS, and Supabase.

![Daily Task Tracker](https://via.placeholder.com/800x400?text=Daily+Task+Tracker)

## Features

- **User Authentication**: Sign up, login, and logout using Supabase Auth
- **Task Management**: Create, edit, and delete tasks
- **Completion Tracking**: Mark tasks as completed with visual feedback
- **Date Selection**: View tasks for any date (defaults to today)
- **Progress Summary**: See completion stats (e.g., "3/7 done")
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS v4
- **Backend/Database**: Supabase (PostgreSQL)
- **Routing**: React Router v6
- **Authentication**: Supabase Auth

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ProtectedRoute.jsx
│   ├── TaskForm.jsx
│   ├── TaskItem.jsx
│   └── TaskList.jsx
├── context/             # React context providers
│   └── AuthContext.jsx
├── lib/                 # Utility libraries
│   └── supabase.js
├── pages/               # Page components
│   ├── Dashboard.jsx
│   ├── Login.jsx
│   └── Signup.jsx
├── App.jsx              # Root component with routing
├── main.jsx             # Entry point
└── index.css            # Global styles (Tailwind)
```

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Navigate to the project directory
cd "Daily Task & Habit Tracker"

# Install dependencies
npm install
```

### 2. Set Up Supabase

1. Go to [Supabase](https://supabase.com) and create a new project
2. Once your project is ready, go to **Settings > API** to find your:
   - Project URL
   - Anon/Public API Key

3. Create the `tasks` table in Supabase:
   - Go to **SQL Editor** in your Supabase dashboard
   - Run the following SQL:

```sql
-- Create the tasks table
CREATE TABLE tasks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  date DATE DEFAULT CURRENT_DATE NOT NULL,
  is_completed BOOLEAN DEFAULT FALSE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- Create policy: Users can only see their own tasks
CREATE POLICY "Users can view own tasks"
  ON tasks FOR SELECT
  USING (auth.uid() = user_id);

-- Create policy: Users can insert their own tasks
CREATE POLICY "Users can insert own tasks"
  ON tasks FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Create policy: Users can update their own tasks
CREATE POLICY "Users can update own tasks"
  ON tasks FOR UPDATE
  USING (auth.uid() = user_id);

-- Create policy: Users can delete their own tasks
CREATE POLICY "Users can delete own tasks"
  ON tasks FOR DELETE
  USING (auth.uid() = user_id);

-- Create index for faster queries by user and date
CREATE INDEX tasks_user_date_idx ON tasks(user_id, date);
```

### 3. Configure Environment Variables

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Edit `.env` and add your Supabase credentials:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Usage

1. **Sign Up**: Create a new account with your email and password
2. **Verify Email**: Check your email for a confirmation link (if email confirmation is enabled)
3. **Login**: Sign in with your credentials
4. **Add Tasks**: Use the form to create new tasks for any date
5. **Manage Tasks**: 
   - Click the checkbox to mark tasks complete
   - Click the edit icon to modify a task
   - Click the delete icon to remove a task
6. **Change Date**: Use the date picker to view tasks for different days

## Future Improvements

Here are some ideas to extend this project:

1. **Categories/Tags**: Add categories or tags to organize tasks (work, personal, health, etc.)

2. **Weekly/Monthly View**: Add calendar views to see tasks across multiple days

3. **Recurring Tasks**: Support for daily, weekly, or monthly recurring tasks/habits

4. **Statistics Dashboard**: Charts showing completion rates over time, streaks, and productivity trends

5. **Dark Mode**: Add a theme toggle for light/dark mode

6. **Notifications**: Browser notifications for task reminders

7. **Drag & Drop**: Reorder tasks by priority with drag and drop

8. **Export Data**: Export tasks to CSV or PDF

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## License

MIT License - feel free to use this project for learning or as a starting point for your own apps!

---

Built with ❤️ as a learning project for full-stack development with React and Supabase.
