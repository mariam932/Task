export const PROJECTS_DATA = [
  { id:1, name:"Mobile App", category:"Development", icon:"📱", status:"active", lead:"Ahmed Ali", team:8, progress:72, budget:"45,000", deadline:"Jul 30 2026", priority:"high", tags:["React Native","API","UI/UX"], description:"Full-featured client app with an integrated admin dashboard.", tasks:{ total:18, done:13 } },
  { id:2, name:"Website Redesign", category:"Design", icon:"🎨", status:"done", lead:"Sara Mohamed", team:5, progress:100, budget:"28,000", deadline:"Jun 1 2026", priority:"medium", tags:["Figma","HTML","CSS"], description:"Full UI overhaul with improved user experience.", tasks:{ total:24, done:24 } },
  { id:3, name:"Inventory System", category:"Engineering", icon:"📦", status:"late", lead:"Mohamed Hassan", team:6, progress:41, budget:"62,000", deadline:"Jun 15 2026", priority:"high", tags:["Python","SQL","Docker"], description:"End-to-end inventory tracking and supplier management.", tasks:{ total:32, done:13 } },
  { id:4, name:"Marketing Campaign", category:"Marketing", icon:"📣", status:"active", lead:"Nour Ibrahim", team:4, progress:58, budget:"18,000", deadline:"Jul 20 2026", priority:"medium", tags:["Social Media","SEO","Analytics"], description:"Multi-channel marketing across digital platforms.", tasks:{ total:15, done:9 } },
  { id:5, name:"Payment Gateway", category:"Development", icon:"💳", status:"paused", lead:"Khaled Omar", team:7, progress:23, budget:"85,000", deadline:"Aug 1 2026", priority:"high", tags:["Node.js","Security","PCI"], description:"Multi-gateway payment integration with enterprise-grade security.", tasks:{ total:28, done:7 } },
  { id:6, name:"Sales Analytics", category:"Analytics", icon:"📊", status:"active", lead:"Rania Tarek", team:3, progress:85, budget:"22,000", deadline:"Jul 10 2026", priority:"low", tags:["Python","Power BI","Excel"], description:"Interactive dashboards for monthly sales performance.", tasks:{ total:12, done:10 } },
  { id:7, name:"HR Portal", category:"HR", icon:"👥", status:"active", lead:"Dina Samir", team:4, progress:63, budget:"31,000", deadline:"Aug 15 2026", priority:"medium", tags:["React","Node","Postgres"], description:"Self-service HR portal for leave, payroll and onboarding.", tasks:{ total:20, done:13 } },
  { id:8, name:"API Integration", category:"Development", icon:"⚡", status:"late", lead:"Omar Youssef", team:5, progress:34, budget:"40,000", deadline:"Jun 25 2026", priority:"high", tags:["REST","GraphQL","Docs"], description:"Third-party API integration layer with full documentation.", tasks:{ total:22, done:8 } },
];

export const STATUS_META = {
  active: { label:"Active", color:"#1D5FA6", bg:"#EBF4FF" },
  done:   { label:"Done",   color:"#1A7A45", bg:"#EAFAF1" },
  late:   { label:"Late",   color:"#B91C1C", bg:"#FEF0F0" },
  paused: { label:"Paused", color:"#B45309", bg:"#FEF9EC" },
};

export const PRIORITY_META = {
  high:   { label:"High",   color:"#B91C1C", bg:"#FEF0F0" },
  medium: { label:"Medium", color:"#B45309", bg:"#FEF9EC" },
  low:    { label:"Low",    color:"#1A7A45", bg:"#EAFAF1" },
};
