# My To-Do App

A personal task management application built as my Ironhack Vue.js final project.

## About the Project

My To-Do App allows users to create and manage their personal tasks. Users can register, log in, and organize tasks into To-Do and Completed sections.

## Features

- User registration and login
- Email confirmation through Supabase
- User logout
- Add new tasks
- Edit existing tasks
- Mark tasks as completed
- Move completed tasks back to To-Do
- Delete tasks
- Separate To-Do and Completed sections
- Personal task data stored in Supabase

## Technologies Used

- Vue 3
- Vite
- Vue Router
- Pinia
- Pinia Persist
- Supabase
- JavaScript
- CSS

## Installation

1. Clone this repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root and add your Supabase credentials:

   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

## Database

The application uses Supabase to manage user authentication and store personal tasks.

Each task belongs to an authenticated user.

## Author

Ironhack Web Development Student

## Project

Ironhack Vue.js Final Project – 2026