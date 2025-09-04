
import { Project, Skill, Education, Experience, Certification } from './types';

export const PERSONAL_INFO = {
  name: "Kandregula Anusha",
  title: "Civil Engineering Student | Data Analytics Enthusiast",
  email: "kandregulaa.ug22.ce@nitp.ac.in",
  linkedin: "https://linkedin.com/in/anusha-kandregula",
  github: "https://github.com/KandregulaAnusha",
  bio: "A motivated and detail-oriented Civil Engineering undergraduate at the National Institute of Technology, Patna, with a fervent passion for data analytics and machine learning. My coursework and hands-on projects have equipped me with a strong foundation in SQL, Python, PowerBI, and various ML algorithms. I am adept at transforming complex datasets into actionable insights and enjoy tackling challenges that bridge the gap between engineering and data science. I am actively seeking opportunities to apply my analytical skills to solve real-world problems and contribute to innovative projects."
};

export const TECHNICAL_SKILLS: Skill[] = [
  { name: 'MS Excel', icon: 'fas fa-file-excel' },
  { name: 'SQL', icon: 'fas fa-database' },
  { name: 'Python', icon: 'fab fa-python' },
  { name: 'PowerBI', icon: 'fas fa-chart-bar' },
  { name: 'Machine Learning', icon: 'fas fa-brain' },
  { name: 'Langchain', icon: 'fas fa-link' },
  { name: 'AutoCAD', icon: 'fas fa-drafting-compass' },
  { name: 'Revit', icon: 'fas fa-cube' },
];

export const SOFT_SKILLS: Skill[] = [
  { name: 'Communication', icon: 'fas fa-comments' },
  { name: 'Team Work', icon: 'fas fa-users' },
  { name: 'Leadership', icon: 'fas fa-user-tie' },
  { name: 'Time Management', icon: 'fas fa-clock' },
  { name: 'Adaptability', icon: 'fas fa-cogs' },
  { name: 'Public Speaking', icon: 'fas fa-microphone' },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Retail Sales Analysis',
    category: 'Excel',
    description: 'An Excel-based project to enhance sales insights using Pivot Tables and data visualization.',
    detailedDescription: 'Developed an Excel-based sales enhancement project by creating calculated columns and building Pivot Tables. This allowed for summarizing sales by different categories and visualizing data with charts for trend analysis, leading to actionable insights and strategic decisions.',
    technologies: ['MS Excel', 'Pivot Tables', 'Data Visualization'],
    imageUrl: 'https://picsum.photos/seed/project1/400/300',
    githubUrl: '#',
  },
  {
    id: 2,
    title: 'Customer Churn Analysis',
    category: 'SQL & PowerBI',
    description: 'Performed churn analysis using SQL and developed interactive Power BI dashboards.',
    detailedDescription: 'Performed comprehensive churn analysis using SQL, including joins to extract and integrate customer and transaction data from multiple tables. Developed interactive Power BI dashboards using DAX to calculate KPIs, track churn trends, and segment customer behavior. Identified key behavioral and demographic factors that drive churn to support data-driven retention strategies.',
    technologies: ['SQL', 'PowerBI', 'DAX'],
    imageUrl: 'https://picsum.photos/seed/project2/400/300',
    githubUrl: '#',
  },
  {
    id: 3,
    title: 'Banking Customer Data Analysis',
    category: 'Python',
    description: 'Applied univariate and bivariate analysis to find patterns in financial holdings.',
    detailedDescription: 'Utilized Python libraries such as Pandas, NumPy, Matplotlib, and Seaborn to apply univariate and bivariate analysis to banking data. Generated histograms to visualize distributions and a correlation heatmap to identify patterns and relationships in financial holdings.',
    technologies: ['Python', 'Pandas', 'Numpy', 'Matplotlib', 'Seaborn'],
    imageUrl: 'https://picsum.photos/seed/project3/400/300',
    githubUrl: '#',
  },
  {
    id: 4,
    title: 'Customer Lifetime Value Prediction',
    category: 'Machine Learning',
    description: 'Developed a regression-based CLV prediction model using ML algorithms.',
    detailedDescription: 'Developed a regression-based Customer Lifetime Value (CLV) prediction model using engineered RFM (Recency, Frequency, Monetary) features. Trained and evaluated multiple models including Linear Regression, Random Forest, and XGBoost regressors. Achieved high predictive accuracy using metrics like MAE, RMSE, and R² to inform and improve customer retention strategies.',
    technologies: ['Python', 'Scikit-learn', 'XGBoost', 'Random Forest', 'Linear Regression'],
    imageUrl: 'https://picsum.photos/seed/project4/400/300',
    githubUrl: '#',
  },
];

export const EDUCATION_DATA: Education[] = [
    { degree: 'Civil Engineering', institution: 'National Institute of Technology, Patna', score: '8.8 CGPA', year: '2022-2026' },
    { degree: 'Intermediate', institution: 'Tirumala Junior College, Andhra Pradesh', score: '97 Percentage', year: '2020-2022' },
    { degree: 'Secondary School', institution: 'Sri Chaitanya Techno School, Andhra Pradesh', score: '96 Percentage', year: '2020' },
];

export const EXPERIENCE_DATA: Experience[] = [
    { title: 'GenAI Data Analytics', company: 'Tata', date: 'May 2025', description: 'Analyzed customer data and identified key business trends then Utilized GenAI for risk profiling, delinquency prediction, and to design a data-driven collections strategy and business report.' },
    { title: 'Investment Banking Virtual Experience', company: 'Bank of America', date: 'July 2025', description: 'Gained practical experience in financial statement analysis, SWOT analysis, financial modeling and valuation, and effective communication of strategic alternatives.' },
    { title: 'Sponsored Content Branding & Design', company: 'Forage', date: 'Aug 2025', description: 'Practiced end-to-end content creation, from brand strategy and design to digital marketing, community building, and strengthening brand loyalty.' },
];

export const CERTIFICATIONS_DATA: Certification[] = [
    { name: 'Core Employability Skills', issuer: 'Foundation of future Excellence(FFE)', year: '2023' },
    { name: 'Specialization in Data Analytics', issuer: 'Certified Training', year: '2024' },
    { name: 'Python for Data Analysis: Pandas and Numpy', issuer: 'Online Course', year: '2025' },
    { name: 'Outstanding Mentee Award', issuer: 'FFE', year: '2025' },
];
