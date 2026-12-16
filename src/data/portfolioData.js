export const personalInfo = {
  name: "Mohit Kumar",
  title: "Python Backend Developer & Machine Learning Engineer",
  location: "Lucknow, India",
  email: "mohitkumar989419@gmail.com",
  phone: "+91 8171493071",
  github: "https://github.com/mahit8171",
  linkedin: "https://linkedin.com/in/mohitkumr",
  leetcode: "https://leetcode.com/Mohti_shakya",
  resumeUrl: "./Mohit_Kumar_Resume.pdf",
  profileImage: "./profile.png",
  headline: "Building Scalable Backend Systems & Intelligent AI Solutions.",
  shortBio: "I am a Computer Science undergraduate passionate about Python backend development, RESTful APIs, Machine Learning, and MLOps. I enjoy building scalable applications, designing robust backend architectures, and integrating intelligent ML solutions into real-world products.",
  aboutDetailed: [
    "I am an engineer focused on the intersection of scalable backend architectures and intelligent systems. Specializing in Python, FastAPI, and robust database systems, I craft clean, maintainable microservices and RESTful APIs engineered for high-throughput and enterprise reliability.",
    "On the machine learning and MLOps front, I build end-to-end predictive pipelines—automating data ingestion, feature engineering, model training, and production deployment using Docker, MLflow, DVC, and AWS. I emphasize strict engineering standards, reproducible experiments, and well-documented API contracts."
  ]
};

export const skillsData = {
  "Backend Development": {
    description: "Core specialty: Designing high-performance RESTful APIs, ORM layer mapping, authentication, and architectural design patterns.",
    skills: ["FastAPI", "Flask", "REST APIs", "SQLAlchemy", "Pydantic"]
  },
  "Machine Learning": {
    description: "Statistical modeling, supervised learning, gradient boosting, and deep learning neural architectures.",
    skills: ["PyTorch", "Scikit-Learn", "XGBoost", "Random Forest", "SVM", "Decision Trees", "Linear Regression"]
  },
  "Data Science": {
    description: "Exploratory data analysis, numerical computing, distributed dataframes, and statistical visualization.",
    skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn"]
  },
  "DevOps & Tools": {
    description: "Automated containerization, artifact storage, experiment tracking, and data versioning workflows.",
    skills: ["Docker", "AWS", "Git", "GitHub", "MLflow", "DVC", "Alembic", "Postman"]
  },
  "Databases": {
    description: "Relational modeling, document stores, indexing, transactions, and migration management.",
    skills: ["PostgreSQL", "SQLite", "MongoDB", "SQL"]
  },
  "Programming": {
    description: "Strong algorithmic foundations, object-oriented principles, and memory management.",
    skills: ["Python", "Java", "C"]
  },
  "Frontend": {
    description: "Modern component-driven web interfaces, state management, and responsive styling.",
    skills: ["React.js", "HTML", "CSS", "JavaScript"]
  }
};

export const projectsData = [
  {
    id: "finsight-ai",
    title: "FinSight AI",
    tagline: "AI-Powered Stock Analysis & Prediction Platform",
    category: "Full-Stack & Machine Learning",
    featured: true,
    techStack: ["Python", "FastAPI", "React.js", "PostgreSQL", "SQLAlchemy", "Alembic", "Pydantic", "Docker"],
    highlights: [
      "Developed an enterprise-grade full-stack stock analysis platform with real-time financial metrics.",
      "Designed high-performance REST APIs for stock management, historical analysis, and CRUD operations.",
      "Integrated PostgreSQL using SQLAlchemy ORM for reliable relational queries and data integrity.",
      "Implemented seamless schema migrations and versioning using Alembic.",
      "Built interactive stock analytics dashboards and integrated AI-driven predictive modeling endpoints."
    ],
    github: "https://github.com/mahit8171" // Actual repository URL placeholder as per instructions
  },
  {
    id: "erp-system",
    title: "ERP – Student Management System",
    tagline: "Scalable Academic Resource Planning Backend",
    category: "Backend & Security",
    featured: true,
    techStack: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "Pydantic", "JWT", "RBAC"],
    highlights: [
      "Developed a robust RESTful ERP backend managing comprehensive institutional academic records.",
      "Engineered multi-tenant management for student, teacher, class, and curriculum modules.",
      "Implemented secure JWT authentication combined with Role-Based Access Control (RBAC).",
      "Leveraged FastAPI dependency injection for modular database sessions and authentication layers.",
      "Thoroughly validated and tested all API contracts and edge cases via interactive Swagger UI."
    ],
    github: "https://github.com/mahit8171"
  },
  {
    id: "vehicle-insurance-mlops",
    title: "Vehicle Insurance MLOps Pipeline",
    tagline: "End-to-End Automated ML Pipeline & Cloud Deployment",
    category: "Machine Learning & MLOps",
    featured: true,
    techStack: ["Python", "Scikit-Learn", "MongoDB", "AWS S3", "Docker", "GitHub Actions", "EC2"],
    highlights: [
      "Built an end-to-end vehicle insurance risk classification pipeline with modular component architecture.",
      "Automated complete lifecycle stages: data ingestion from MongoDB, feature engineering, training, and evaluation.",
      "Integrated AWS S3 buckets for versioned model artifacts and training dataset storage.",
      "Containerized application components via Docker and automated deployments on AWS EC2 instances.",
      "Implemented production-grade CI/CD automation using GitHub Actions for continuous testing and delivery."
    ],
    github: "https://github.com/mahit8171"
  },
  {
    id: "food-delivery-time",
    title: "Food Delivery Time Prediction",
    tagline: "Machine Learning Regression System with Experiment Tracking",
    category: "Machine Learning & APIs",
    featured: true,
    techStack: ["Python", "Pandas", "NumPy", "Scikit-Learn", "XGBoost", "FastAPI", "MLflow", "Docker", "AWS"],
    highlights: [
      "Engineered an accurate predictive system estimating real-time food delivery turnaround times.",
      "Performed rigorous exploratory data analysis (EDA), handling spatial features and temporal anomalies.",
      "Trained and tuned gradient boosted regressors (XGBoost) evaluated against strict RMSE and MAE thresholds.",
      "Constructed low-latency FastAPI prediction inference microservices containerized with Docker.",
      "Integrated MLflow for continuous experiment tracking, hyperparameter logging, and model registry."
    ],
    github: "https://github.com/mahit8171"
  },
  {
    id: "influencer-insights",
    title: "Influencer Insights",
    tagline: "AI-Powered YouTube Comment Analytics Platform & Extension",
    category: "NLP & Data Engineering",
    featured: false,
    techStack: ["Python", "Scikit-Learn", "NLTK", "spaCy", "Flask", "MLflow", "DVC", "Docker", "AWS", "JavaScript"],
    highlights: [
      "Developed an AI-powered Chrome extension providing real-time audience engagement analytics.",
      "Implemented NLP pipelines for polarity sentiment analysis, key phrase extraction, and comment summarization.",
      "Engineered automated spam filtering classifiers to detect bot comments and promotional noise.",
      "Utilized DVC (Data Version Control) for dataset tracking and MLflow for hyperparameter metric monitoring.",
      "Exposed lightweight Flask microservices deployed in Docker containers on AWS infrastructure."
    ],
    github: "https://github.com/mahit8171"
  },
  {
    id: "greennest",
    title: "GreenNest",
    tagline: "Modern Plant E-Commerce Web Platform",
    category: "Frontend & Architecture",
    featured: false,
    techStack: ["React.js", "HTML", "CSS", "JavaScript"],
    highlights: [
      "Engineered a responsive, high-performance plant e-commerce frontend with accessible UI patterns.",
      "Implemented intuitive multi-route navigation, catalog filtering, and shopping cart state with React.",
      "Authored a comprehensive Software Requirements Specification (SRS) detailing system architecture, UML workflows, and use cases.",
      "Crafted sleek micro-interactions and mobile-first responsive grid layouts."
    ],
    github: "https://github.com/mahit8171"
  }
];

export const educationData = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "University of Lucknow",
    period: "2024 – 2027",
    score: "CGPA: 8.00",
    status: "Current Undergraduate",
    details: "Focusing on Advanced Data Structures, Algorithms, Database Management Systems, Computer Networks, and Artificial Intelligence."
  },
  {
    degree: "Diploma in Electronics & Communication Engineering",
    institution: "Government Polytechnic Lucknow",
    period: "2020 – 2023",
    score: "Percentage: 74%",
    status: "Completed",
    details: "Foundational engineering training in digital electronics, microprocessors, signal processing, and low-level computational logic."
  },
  {
    degree: "Higher Secondary Education (12th)",
    institution: "RMF Saraswati Vidhya Mandir Inter College, Sirsaganj",
    period: "Completed",
    score: "Percentage: 77%",
    status: "Completed",
    details: "Physics, Chemistry, and Mathematics curriculum with emphasis on analytical problem solving."
  },
  {
    degree: "Secondary School Examination (10th)",
    institution: "Swami Vivekanand M A Inter College, Balipur",
    period: "Completed",
    score: "Percentage: 86%",
    status: "Completed",
    details: "Academic distinction with focus on core science and mathematics fundamentals."
  }
];

export const achievementsData = [
  {
    title: "Algorithmic Problem Solving",
    subtitle: "LeetCode Active Practice",
    description: "Regularly practice Data Structures and Algorithms on LeetCode, tackling challenges across arrays, trees, dynamic programming, and graph theory.",
    link: "https://leetcode.com/Mohti_shakya",
    linkText: "View LeetCode Profile",
    iconName: "Code2"
  },
  {
    title: "Analytical Thinking & Architecture",
    subtitle: "Systematic Engineering",
    description: "Strong problem-solving mindset with attention to time-space complexity optimization and clean code principles.",
    iconName: "Cpu"
  },
  {
    title: "Continuous Learning & Mastery",
    subtitle: "Modern Engineering Stack",
    description: "Actively learning and experimenting with advanced backend architectures, asynchronous API design patterns, and state-of-the-art MLOps workflows.",
    iconName: "Sparkles"
  }
];
