export const PROJECTS_DATA = [
  { id:1, name:"Summer Travel Guide", category:"Travel", icon:"✈️", status:"active", lead:"Ahmed Ali", team:8, progress:72, budget:"45,000", deadline:"Jul 30 2026", priority:"high", tags:["Beaches","Itineraries","Local Food"], description:"A seasonal guide for planning relaxing coastal trips and hidden scenic routes.", tasks:{ total:18, done:13 } },
  { id:2, name:"Home Garden Plan", category:"Lifestyle", icon:"🌱", status:"done", lead:"Sara Mohamed", team:5, progress:100, budget:"28,000", deadline:"Jun 1 2026", priority:"medium", tags:["Plants","Landscaping","Flowers"], description:"Design a vibrant backyard garden with easy-care plants and seasonal blooms.", tasks:{ total:24, done:24 } },
  { id:3, name:"Culinary Workshop", category:"Food", icon:"🍳", status:"late", lead:"Mohamed Hassan", team:6, progress:41, budget:"62,000", deadline:"Jun 15 2026", priority:"high", tags:["Recipes","Techniques","Tasting"], description:"Hands-on cooking classes that focus on comfort food and global flavors.", tasks:{ total:32, done:13 } },
  { id:4, name:"Photo Exhibit", category:"Art", icon:"📷", status:"active", lead:"Nour Ibrahim", team:4, progress:58, budget:"18,000", deadline:"Jul 20 2026", priority:"medium", tags:["Portraits","Gallery","Events"], description:"A curated showcase of landscape and portrait photography for the community.", tasks:{ total:15, done:9 } },
  { id:5, name:"Wellness Retreat", category:"Health", icon:"🧘", status:"paused", lead:"Khaled Omar", team:7, progress:23, budget:"85,000", deadline:"Aug 1 2026", priority:"high", tags:["Yoga","Meditation","Spa"], description:"A weekend retreat focused on relaxation, movement, and mindful nutrition.", tasks:{ total:28, done:7 } },
  { id:6, name:"Book Club Series", category:"Culture", icon:"📚", status:"active", lead:"Rania Tarek", team:3, progress:85, budget:"22,000", deadline:"Jul 10 2026", priority:"low", tags:["Fiction","Discussion","Events"], description:"Organize monthly book discussions with author spotlights and reading lists.", tasks:{ total:12, done:10 } },
  { id:7, name:"Craft Market", category:"Community", icon:"🛍️", status:"active", lead:"Dina Samir", team:4, progress:63, budget:"31,000", deadline:"Aug 15 2026", priority:"medium", tags:["Handmade","Local","Workshops"], description:"Support local artisans with a weekend market for crafts, food, and music.", tasks:{ total:20, done:13 } },
  { id:8, name:"Fitness Challenge", category:"Sports", icon:"🏃", status:"late", lead:"Omar Youssef", team:5, progress:34, budget:"40,000", deadline:"Jun 25 2026", priority:"high", tags:["Training","Goals","Community"], description:"A community fitness campaign that encourages daily movement and healthy habits.", tasks:{ total:22, done:8 } },
];

export const STATUS_META = {
  active: { label:"Active", color:"#1D5FA6", bg:"#EBF4FF" },
  done:   { label:"Completed", color:"#1A7A45", bg:"#EAFAF1" },
  late:   { label:"Overdue", color:"#B91C1C", bg:"#FEF0F0" },
  paused: { label:"Paused", color:"#B45309", bg:"#FEF9EC" },
};

export const PRIORITY_META = {
  high:   { label:"High",   color:"#B91C1C", bg:"#FEF0F0" },
  medium: { label:"Medium", color:"#B45309", bg:"#FEF9EC" },
  low:    { label:"Low",    color:"#1A7A45", bg:"#EAFAF1" },
};
