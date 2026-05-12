import mongoose from 'mongoose';

mongoose.connect('mongodb://127.0.0.1:27017/smart-task-manager').then(async () => {
  const db = mongoose.connection.db;
  const user = await db.collection('users').findOne({});
  
  if (!user) {
    console.log('NO USER FOUND. Please register an account first!');
    process.exit(0);
  }

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextWeek = new Date(today);
  nextWeek.setDate(nextWeek.getDate() + 7);

  const tasksData = [
    { title: 'Morning Gym Session', description: 'Complete 45 minutes of weightlifting and cardio', priority: 'high', category: 'health', status: 'todo', deadline: today },
    { title: 'Client Presentation', description: 'Finalize slides for the Q3 marketing review', priority: 'high', category: 'work', status: 'inprogress', deadline: tomorrow },
    { title: 'Read Book Chapter', description: 'Read chapter 5 of Atomic Habits', priority: 'low', category: 'personal', status: 'todo', deadline: today },
    { title: 'Pay Electricity Bill', description: 'Pay the utility bill via online portal', priority: 'high', category: 'finance', status: 'todo', deadline: today },
    { title: 'Weekly Team Sync', description: 'Discuss project blockers and weekly goals', priority: 'medium', category: 'work', status: 'completed', deadline: today },
    { title: 'Buy Birthday Gift', description: 'Get a present for Sarah\'s birthday party this weekend', priority: 'medium', category: 'personal', status: 'todo', deadline: tomorrow },
    { title: 'Doctor Appointment', description: 'Annual checkup at City Hospital', priority: 'high', category: 'health', status: 'todo', deadline: nextWeek },
    { title: 'Code Review', description: 'Review pull requests for the frontend repository', priority: 'medium', category: 'work', status: 'inprogress', deadline: today },
    { title: 'Organize Desk', description: 'Clean up workspace and sort out old documents', priority: 'low', category: 'personal', status: 'todo', deadline: tomorrow },
    { title: 'Update Resume', description: 'Add recent project achievements to LinkedIn and PDF resume', priority: 'medium', category: 'career', status: 'todo', deadline: nextWeek },
    { title: 'Meal Prep', description: 'Cook lunches for Monday through Wednesday', priority: 'high', category: 'health', status: 'todo', deadline: today },
    { title: 'Respond to Emails', description: 'Clear out inbox and reply to pending client queries', priority: 'medium', category: 'work', status: 'todo', deadline: today },
    { title: 'Call Parents', description: 'Weekly catch-up call with family', priority: 'high', category: 'personal', status: 'todo', deadline: today },
    { title: 'Research New Framework', description: 'Look into Next.js 14 features for the upcoming project', priority: 'medium', category: 'education', status: 'inprogress', deadline: nextWeek },
    { title: 'Car Wash', description: 'Take the car for interior and exterior cleaning', priority: 'low', category: 'errands', status: 'completed', deadline: today },
    { title: 'Plan Weekend Trip', description: 'Lookup hotels and flights for the getaway', priority: 'medium', category: 'personal', status: 'todo', deadline: nextWeek },
    { title: 'Fix Bug #402', description: 'Resolve the CSS alignment issue on the mobile navbar', priority: 'high', category: 'work', status: 'todo', deadline: today },
    { title: 'Meditate', description: '15 minutes of mindfulness practice', priority: 'low', category: 'health', status: 'todo', deadline: today },
    { title: 'Backup Hard Drive', description: 'Copy all important project files to the external SSD', priority: 'high', category: 'tech', status: 'todo', deadline: tomorrow },
    { title: 'Renew Subscription', description: 'Update payment method for the cloud hosting plan', priority: 'medium', category: 'finance', status: 'todo', deadline: today }
  ];

  const tasksToInsert = tasksData.map(task => ({
    ...task,
    user: user._id
  }));

  await db.collection('tasks').insertMany(tasksToInsert);
  console.log('20 tasks inserted successfully!');
  process.exit(0);
});
