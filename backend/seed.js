import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Task from './models/Task.js';
import User from './models/User.js';

dotenv.config();

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Find the first user to attach tasks to
    const user = await User.findOne();
    if (!user) {
      console.log('No user found in the database. Registration is required first.');
      process.exit(1);
    }

    const tasks = [
      { user: user._id, title: 'Complete Quarterly Report', description: 'Compile financial data for Q3 and create presentation slides.', priority: 'High', status: 'Pending', category: 'Work', deadline: new Date(Date.now() + 86400000 * 2) },
      { user: user._id, title: 'Grocery Shopping', description: 'Milk, eggs, bread, vegetables, and some snacks for the week.', priority: 'Medium', status: 'Pending', category: 'Personal', deadline: new Date(Date.now() + 86400000) },
      { user: user._id, title: 'Fix Header Alignment', description: 'The navigation bar is off by 2px on mobile screens. Needs CSS adjustment.', priority: 'High', status: 'In Progress', category: 'Work', deadline: new Date(Date.now() + 86400000 * 1) },
      { user: user._id, title: 'Pay Electricity Bill', description: 'Log into utility portal and clear the outstanding balance.', priority: 'High', status: 'Pending', category: 'Finance', deadline: new Date(Date.now() + 86400000 * 3) },
      { user: user._id, title: 'Read React Docs', description: 'Read up on the new React Server Components and Hooks.', priority: 'Low', status: 'Completed', category: 'Education', deadline: new Date(Date.now() - 86400000 * 2) },
      { user: user._id, title: 'Gym Workout', description: 'Leg day today. Squats, lunges, and calf raises.', priority: 'Medium', status: 'In Progress', category: 'Health', deadline: new Date(Date.now()) }
    ];

    await Task.insertMany(tasks);
    console.log('Dummy tasks added successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
})();