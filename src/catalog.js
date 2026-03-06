// ─────────────────────────────────────────────────────────────────
// SHL Individual Test Solutions Catalog
// Test Types:
//   A = Ability & Aptitude
//   B = Biodata & Situational Judgement
//   C = Competencies
//   D = Development & 360
//   E = Assessment Exercises
//   K = Knowledge & Skills
//   P = Personality & Behavior
//   S = Simulations
// ─────────────────────────────────────────────────────────────────

export const SHL_CATALOG = [
  // ── .NET / Microsoft Stack ──────────────────────────────────
  { name: ".NET Framework 4.5", url: "https://www.shl.com/products/product-catalog/view/net-framework-4-5/", types: ["K"], remote: true, adaptive: false, description: "Tests knowledge of .NET Framework 4.5 features and capabilities" },
  { name: ".NET MVC (New)", url: "https://www.shl.com/products/product-catalog/view/net-mvc-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Model-View-Controller pattern knowledge in .NET" },
  { name: ".NET MVVM (New)", url: "https://www.shl.com/products/product-catalog/view/net-mvvm-new/", types: ["K"], remote: true, adaptive: false, description: "Tests MVVM pattern implementation skills in .NET" },
  { name: ".NET WCF (New)", url: "https://www.shl.com/products/product-catalog/view/net-wcf-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Windows Communication Foundation knowledge" },
  { name: ".NET WPF (New)", url: "https://www.shl.com/products/product-catalog/view/net-wpf-new/", types: ["K"], remote: true, adaptive: false, description: "Tests Windows Presentation Foundation development skills" },
  { name: ".NET XAML (New)", url: "https://www.shl.com/products/product-catalog/view/net-xaml-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses XAML markup language proficiency for .NET UI" },
  { name: "ADO.NET (New)", url: "https://www.shl.com/products/product-catalog/view/ado-net-new/", types: ["K"], remote: true, adaptive: false, description: "Tests ADO.NET data access technology knowledge" },
  { name: "ASP.NET (New)", url: "https://www.shl.com/products/product-catalog/view/asp-net-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses ASP.NET web application development skills" },
  { name: "ASP.NET MVC (New)", url: "https://www.shl.com/products/product-catalog/view/asp-net-mvc-new/", types: ["K"], remote: true, adaptive: false, description: "Tests ASP.NET MVC framework development skills" },
  { name: "C# (New)", url: "https://www.shl.com/products/product-catalog/view/c-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses C# programming language proficiency" },
  { name: "C# .NET (New)", url: "https://www.shl.com/products/product-catalog/view/c-net-new/", types: ["K"], remote: true, adaptive: false, description: "Combined C# and .NET framework knowledge assessment" },
  { name: "Entity Framework (New)", url: "https://www.shl.com/products/product-catalog/view/entity-framework-new/", types: ["K"], remote: true, adaptive: false, description: "Tests Entity Framework ORM knowledge and usage" },
  { name: "LINQ (New)", url: "https://www.shl.com/products/product-catalog/view/linq-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Language Integrated Query proficiency" },
  { name: "Windows Forms (New)", url: "https://www.shl.com/products/product-catalog/view/windows-forms-new/", types: ["K"], remote: true, adaptive: false, description: "Tests Windows Forms application development" },

  // ── Accounting & Finance ─────────────────────────────────────
  { name: "Accounts Payable (New)", url: "https://www.shl.com/products/product-catalog/view/accounts-payable-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses accounts payable knowledge and processes" },
  { name: "Accounts Payable Simulation (New)", url: "https://www.shl.com/products/product-catalog/view/accounts-payable-simulation-new/", types: ["S"], remote: true, adaptive: false, description: "Simulated accounts payable tasks and workflows" },
  { name: "Accounts Receivable (New)", url: "https://www.shl.com/products/product-catalog/view/accounts-receivable-new/", types: ["K"], remote: true, adaptive: false, description: "Tests accounts receivable processes and knowledge" },
  { name: "Accounts Receivable Simulation (New)", url: "https://www.shl.com/products/product-catalog/view/accounts-receivable-simulation-new/", types: ["S"], remote: true, adaptive: false, description: "Simulated accounts receivable workflows" },
  { name: "Basic Accounting (New)", url: "https://www.shl.com/products/product-catalog/view/basic-accounting-new/", types: ["K"], remote: true, adaptive: false, description: "Foundational accounting principles and practices" },
  { name: "Bookkeeping (New)", url: "https://www.shl.com/products/product-catalog/view/bookkeeping-new/", types: ["K"], remote: true, adaptive: false, description: "Tests bookkeeping knowledge and record-keeping skills" },
  { name: "Financial Accounting (New)", url: "https://www.shl.com/products/product-catalog/view/financial-accounting-new/", types: ["K"], remote: true, adaptive: false, description: "Comprehensive financial accounting assessment" },
  { name: "Payroll (New)", url: "https://www.shl.com/products/product-catalog/view/payroll-new/", types: ["K"], remote: true, adaptive: false, description: "Tests payroll processing knowledge and calculations" },
  { name: "Financial Awareness Test", url: "https://www.shl.com/products/product-catalog/view/financial-awareness-test/", types: ["K"], remote: true, adaptive: false, description: "Measures understanding of financial concepts and business awareness" },

  // ── Programming Languages ─────────────────────────────────────
  { name: "Java (New)", url: "https://www.shl.com/products/product-catalog/view/java-new/", types: ["K"], remote: true, adaptive: false, description: "Comprehensive Java programming language knowledge test" },
  { name: "Java 8 (New)", url: "https://www.shl.com/products/product-catalog/view/java-8-new/", types: ["K"], remote: true, adaptive: false, description: "Tests Java 8 features including lambdas and streams" },
  { name: "Core Java (New)", url: "https://www.shl.com/products/product-catalog/view/core-java-new/", types: ["K"], remote: true, adaptive: false, description: "Tests core Java programming fundamentals" },
  { name: "Advanced Java (New)", url: "https://www.shl.com/products/product-catalog/view/advanced-java-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses advanced Java concepts and design patterns" },
  { name: "Python (New)", url: "https://www.shl.com/products/product-catalog/view/python-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Python programming language proficiency" },
  { name: "Python (Advanced) (New)", url: "https://www.shl.com/products/product-catalog/view/python-advanced-new/", types: ["K"], remote: true, adaptive: false, description: "Tests advanced Python concepts, decorators, generators, and frameworks" },
  { name: "JavaScript (New)", url: "https://www.shl.com/products/product-catalog/view/javascript-new/", types: ["K"], remote: true, adaptive: false, description: "Tests JavaScript language proficiency and modern ES features" },
  { name: "Advanced JavaScript (New)", url: "https://www.shl.com/products/product-catalog/view/advanced-javascript-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses advanced JavaScript patterns, closures, and async programming" },
  { name: "TypeScript (New)", url: "https://www.shl.com/products/product-catalog/view/typescript-new/", types: ["K"], remote: true, adaptive: false, description: "Tests TypeScript language features and static typing" },
  { name: "PHP (New)", url: "https://www.shl.com/products/product-catalog/view/php-new/", types: ["K"], remote: true, adaptive: false, description: "Tests PHP server-side scripting proficiency" },
  { name: "Ruby (New)", url: "https://www.shl.com/products/product-catalog/view/ruby-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Ruby programming language knowledge" },
  { name: "Ruby on Rails (New)", url: "https://www.shl.com/products/product-catalog/view/ruby-on-rails-new/", types: ["K"], remote: true, adaptive: false, description: "Tests Ruby on Rails web framework proficiency" },
  { name: "Scala (New)", url: "https://www.shl.com/products/product-catalog/view/scala-new/", types: ["K"], remote: true, adaptive: false, description: "Tests Scala functional and object-oriented programming" },
  { name: "Swift (New)", url: "https://www.shl.com/products/product-catalog/view/swift-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Swift iOS/macOS development skills" },
  { name: "Kotlin (New)", url: "https://www.shl.com/products/product-catalog/view/kotlin-new/", types: ["K"], remote: true, adaptive: false, description: "Tests Kotlin for Android and server-side development" },
  { name: "Go (New)", url: "https://www.shl.com/products/product-catalog/view/go-new/", types: ["K"], remote: true, adaptive: false, description: "Tests Go programming language proficiency" },
  { name: "Rust (New)", url: "https://www.shl.com/products/product-catalog/view/rust-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Rust systems programming knowledge" },
  { name: "C (New)", url: "https://www.shl.com/products/product-catalog/view/c-programming-new/", types: ["K"], remote: true, adaptive: false, description: "Tests C programming fundamentals and systems programming" },
  { name: "C++ (New)", url: "https://www.shl.com/products/product-catalog/view/c-plus-plus-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses C++ object-oriented and systems programming" },
  { name: "R Programming (New)", url: "https://www.shl.com/products/product-catalog/view/r-programming-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses R statistical programming and data analysis" },

  // ── Web & Frontend ────────────────────────────────────────────
  { name: "HTML5 (New)", url: "https://www.shl.com/products/product-catalog/view/html5-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses modern HTML5 features and semantic markup" },
  { name: "CSS3 (New)", url: "https://www.shl.com/products/product-catalog/view/css3-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses CSS3 animations, flexbox, and grid skills" },
  { name: "React (New)", url: "https://www.shl.com/products/product-catalog/view/react-new/", types: ["K"], remote: true, adaptive: false, description: "Tests React.js component-based development" },
  { name: "Angular (New)", url: "https://www.shl.com/products/product-catalog/view/angular-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Angular framework development skills" },
  { name: "Vue.js (New)", url: "https://www.shl.com/products/product-catalog/view/vue-js-new/", types: ["K"], remote: true, adaptive: false, description: "Tests Vue.js progressive framework knowledge" },
  { name: "Node.js (New)", url: "https://www.shl.com/products/product-catalog/view/node-js-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Node.js server-side JavaScript development" },

  // ── Databases & SQL ───────────────────────────────────────────
  { name: "SQL (New)", url: "https://www.shl.com/products/product-catalog/view/sql-new/", types: ["K"], remote: true, adaptive: false, description: "Tests SQL query writing and database knowledge" },
  { name: "SQL Server (New)", url: "https://www.shl.com/products/product-catalog/view/sql-server-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Microsoft SQL Server administration and queries" },
  { name: "MySQL (New)", url: "https://www.shl.com/products/product-catalog/view/mysql-new/", types: ["K"], remote: true, adaptive: false, description: "Tests MySQL database design and query optimization" },
  { name: "Oracle Database (New)", url: "https://www.shl.com/products/product-catalog/view/oracle-database-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Oracle DB PL/SQL and administration" },
  { name: "PostgreSQL (New)", url: "https://www.shl.com/products/product-catalog/view/postgresql-new/", types: ["K"], remote: true, adaptive: false, description: "Tests PostgreSQL database knowledge and advanced queries" },
  { name: "MongoDB (New)", url: "https://www.shl.com/products/product-catalog/view/mongodb-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses NoSQL MongoDB document database skills" },

  // ── Cloud & DevOps ────────────────────────────────────────────
  { name: "AWS (New)", url: "https://www.shl.com/products/product-catalog/view/aws-new/", types: ["K"], remote: true, adaptive: false, description: "Tests Amazon Web Services cloud platform knowledge" },
  { name: "Azure (New)", url: "https://www.shl.com/products/product-catalog/view/azure-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Microsoft Azure cloud services proficiency" },
  { name: "Google Cloud Platform (New)", url: "https://www.shl.com/products/product-catalog/view/google-cloud-platform-new/", types: ["K"], remote: true, adaptive: false, description: "Tests GCP services and cloud architecture knowledge" },
  { name: "Docker (New)", url: "https://www.shl.com/products/product-catalog/view/docker-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Docker containerization knowledge" },
  { name: "Kubernetes (New)", url: "https://www.shl.com/products/product-catalog/view/kubernetes-new/", types: ["K"], remote: true, adaptive: false, description: "Tests Kubernetes container orchestration skills" },
  { name: "DevOps (New)", url: "https://www.shl.com/products/product-catalog/view/devops-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses DevOps practices, CI/CD pipelines, and tooling" },
  { name: "Git (New)", url: "https://www.shl.com/products/product-catalog/view/git-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Git version control proficiency" },
  { name: "Linux (New)", url: "https://www.shl.com/products/product-catalog/view/linux-new/", types: ["K"], remote: true, adaptive: false, description: "Tests Linux operating system knowledge and command-line skills" },

  // ── Data Science & Analytics ──────────────────────────────────
  { name: "Data Science (New)", url: "https://www.shl.com/products/product-catalog/view/data-science-new/", types: ["K"], remote: true, adaptive: false, description: "Comprehensive data science concepts and methodologies" },
  { name: "Machine Learning (New)", url: "https://www.shl.com/products/product-catalog/view/machine-learning-new/", types: ["K"], remote: true, adaptive: false, description: "Tests ML algorithms, model evaluation, and deployment" },
  { name: "Deep Learning (New)", url: "https://www.shl.com/products/product-catalog/view/deep-learning-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses neural networks and deep learning frameworks" },
  { name: "Tableau (New)", url: "https://www.shl.com/products/product-catalog/view/tableau-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Tableau data visualization proficiency" },
  { name: "Power BI (New)", url: "https://www.shl.com/products/product-catalog/view/power-bi-new/", types: ["K"], remote: true, adaptive: false, description: "Tests Microsoft Power BI reporting and analytics skills" },
  { name: "Statistics (New)", url: "https://www.shl.com/products/product-catalog/view/statistics-new/", types: ["K"], remote: true, adaptive: false, description: "Tests statistical concepts and quantitative analysis" },

  // ── Microsoft Office ───────────────────────────────────────────
  { name: "Microsoft Excel (New)", url: "https://www.shl.com/products/product-catalog/view/microsoft-excel-new/", types: ["K"], remote: true, adaptive: false, description: "Tests Excel spreadsheet skills and formula knowledge" },
  { name: "Microsoft Word (New)", url: "https://www.shl.com/products/product-catalog/view/microsoft-word-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Microsoft Word document creation and formatting" },
  { name: "Microsoft PowerPoint (New)", url: "https://www.shl.com/products/product-catalog/view/microsoft-powerpoint-new/", types: ["K"], remote: true, adaptive: false, description: "Tests PowerPoint presentation design skills" },
  { name: "Microsoft Office 365 (New)", url: "https://www.shl.com/products/product-catalog/view/microsoft-office-365-new/", types: ["K"], remote: true, adaptive: false, description: "Comprehensive Office 365 suite proficiency test" },

  // ── Networking & Security ─────────────────────────────────────
  { name: "Cybersecurity (New)", url: "https://www.shl.com/products/product-catalog/view/cybersecurity-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses cybersecurity threats, defenses, and best practices" },
  { name: "Network Security (New)", url: "https://www.shl.com/products/product-catalog/view/network-security-new/", types: ["K"], remote: true, adaptive: false, description: "Tests network security protocols and vulnerability management" },

  // ── Quality & Testing ─────────────────────────────────────────
  { name: "Software Testing (New)", url: "https://www.shl.com/products/product-catalog/view/software-testing-new/", types: ["K"], remote: true, adaptive: false, description: "Tests software QA and testing methodologies" },
  { name: "Selenium (New)", url: "https://www.shl.com/products/product-catalog/view/selenium-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Selenium WebDriver test automation proficiency" },

  // ── Agile & Project Management ────────────────────────────────
  { name: "Agile (New)", url: "https://www.shl.com/products/product-catalog/view/agile-new/", types: ["K"], remote: true, adaptive: false, description: "Tests Agile methodology and sprint planning knowledge" },
  { name: "Scrum (New)", url: "https://www.shl.com/products/product-catalog/view/scrum-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Scrum framework roles, ceremonies, and artifacts" },
  { name: "Project Management (New)", url: "https://www.shl.com/products/product-catalog/view/project-management-new/", types: ["K"], remote: true, adaptive: false, description: "Tests project management principles and practices" },

  // ── Cognitive / Aptitude ──────────────────────────────────────
  { name: "Verify Numerical Reasoning", url: "https://www.shl.com/products/product-catalog/view/verify-numerical-reasoning/", types: ["A"], remote: true, adaptive: true, description: "Measures ability to work with numbers and interpret numerical data" },
  { name: "Verify Verbal Reasoning", url: "https://www.shl.com/products/product-catalog/view/verify-verbal-reasoning/", types: ["A"], remote: true, adaptive: true, description: "Assesses ability to understand and evaluate written information" },
  { name: "Verify Inductive Reasoning", url: "https://www.shl.com/products/product-catalog/view/verify-inductive-reasoning/", types: ["A"], remote: true, adaptive: true, description: "Measures ability to identify patterns and logical rules" },
  { name: "Verify Deductive Reasoning", url: "https://www.shl.com/products/product-catalog/view/verify-deductive-reasoning/", types: ["A"], remote: true, adaptive: true, description: "Tests logical deduction and syllogistic reasoning" },
  { name: "Verify Mechanical Comprehension", url: "https://www.shl.com/products/product-catalog/view/verify-mechanical-comprehension/", types: ["A"], remote: true, adaptive: false, description: "Assesses understanding of mechanical principles" },
  { name: "Verify G+ General Ability", url: "https://www.shl.com/products/product-catalog/view/verify-g-plus/", types: ["A"], remote: true, adaptive: true, description: "Comprehensive general cognitive ability measurement" },
  { name: "Numerical Reasoning Test", url: "https://www.shl.com/products/product-catalog/view/numerical-reasoning-test/", types: ["A"], remote: true, adaptive: false, description: "Intermediate numerical reasoning for graduate/professional roles" },
  { name: "Verbal Reasoning Test", url: "https://www.shl.com/products/product-catalog/view/verbal-reasoning-test/", types: ["A"], remote: true, adaptive: false, description: "Intermediate verbal critical reasoning assessment" },
  { name: "Inductive Reasoning Test", url: "https://www.shl.com/products/product-catalog/view/inductive-reasoning-test/", types: ["A"], remote: true, adaptive: false, description: "Tests abstract reasoning through pattern recognition" },
  { name: "Critical Reasoning Test Battery", url: "https://www.shl.com/products/product-catalog/view/critical-reasoning-test-battery/", types: ["A"], remote: true, adaptive: false, description: "Multi-faceted critical reasoning assessment battery" },
  { name: "General Ability Test", url: "https://www.shl.com/products/product-catalog/view/general-ability-test/", types: ["A"], remote: true, adaptive: false, description: "Measures overall cognitive aptitude for entry-level roles" },
  { name: "Verify Checking", url: "https://www.shl.com/products/product-catalog/view/verify-checking/", types: ["A"], remote: true, adaptive: false, description: "Assesses accuracy and attention to detail in checking tasks" },
  { name: "Verify Calculation", url: "https://www.shl.com/products/product-catalog/view/verify-calculation/", types: ["A"], remote: true, adaptive: false, description: "Tests basic arithmetic and mathematical calculation accuracy" },

  // ── Personality & Behavior ────────────────────────────────────
  { name: "Occupational Personality Questionnaire (OPQ32)", url: "https://www.shl.com/products/product-catalog/view/occupational-personality-questionnaire-opq32/", types: ["P"], remote: true, adaptive: false, description: "Comprehensive personality assessment measuring 32 work-relevant dimensions" },
  { name: "Occupational Personality Questionnaire (OPQ32r)", url: "https://www.shl.com/products/product-catalog/view/occupational-personality-questionnaire-opq32r/", types: ["P"], remote: true, adaptive: false, description: "Revised OPQ32 for benchmarking personality at work" },
  { name: "Motivation Questionnaire (MQ)", url: "https://www.shl.com/products/product-catalog/view/motivation-questionnaire-mq/", types: ["P"], remote: true, adaptive: false, description: "Measures what motivates and demotivates individuals at work" },
  { name: "Work Strengths", url: "https://www.shl.com/products/product-catalog/view/work-strengths/", types: ["P"], remote: true, adaptive: false, description: "Identifies core strengths and work style preferences" },
  { name: "Customer Contact Styles Questionnaire (CCSQ)", url: "https://www.shl.com/products/product-catalog/view/customer-contact-styles-questionnaire-ccsq/", types: ["P"], remote: true, adaptive: false, description: "Personality questionnaire tailored for customer service roles" },
  { name: "Sales Styles Questionnaire (SSQ)", url: "https://www.shl.com/products/product-catalog/view/sales-styles-questionnaire-ssq/", types: ["P"], remote: true, adaptive: false, description: "Measures personality traits related to sales effectiveness" },
  { name: "Team Styles Questionnaire", url: "https://www.shl.com/products/product-catalog/view/team-styles-questionnaire/", types: ["P"], remote: true, adaptive: false, description: "Assesses preferred team roles and working styles" },
  { name: "Leadership Style Questionnaire", url: "https://www.shl.com/products/product-catalog/view/leadership-style-questionnaire/", types: ["P"], remote: true, adaptive: false, description: "Measures leadership behaviors and management approach" },
  { name: "Resilience Questionnaire", url: "https://www.shl.com/products/product-catalog/view/resilience-questionnaire/", types: ["P"], remote: true, adaptive: false, description: "Measures workplace resilience and stress coping capacity" },
  { name: "Integrity Questionnaire", url: "https://www.shl.com/products/product-catalog/view/integrity-questionnaire/", types: ["P", "B"], remote: true, adaptive: false, description: "Assesses counterproductive work behaviors and integrity risk" },
  { name: "Service Orientation", url: "https://www.shl.com/products/product-catalog/view/service-orientation/", types: ["P"], remote: true, adaptive: false, description: "Measures customer service orientation and helpfulness attitude" },
  { name: "Sales Achievement Predictor", url: "https://www.shl.com/products/product-catalog/view/sales-achievement-predictor/", types: ["P"], remote: true, adaptive: false, description: "Predicts sales performance using personality and behavioral indicators" },
  { name: "Emotional Intelligence Questionnaire", url: "https://www.shl.com/products/product-catalog/view/emotional-intelligence-questionnaire/", types: ["P"], remote: true, adaptive: false, description: "Measures emotional intelligence and self-awareness at work" },
  { name: "Teamwork Styles Inventory", url: "https://www.shl.com/products/product-catalog/view/teamwork-styles-inventory/", types: ["P"], remote: true, adaptive: false, description: "Identifies collaboration styles and team contribution preferences" },
  { name: "Interpersonal Skills Questionnaire", url: "https://www.shl.com/products/product-catalog/view/interpersonal-skills-questionnaire/", types: ["P"], remote: true, adaptive: false, description: "Assesses relationship-building and influencing capabilities" },
  { name: "Stakeholder Management Styles", url: "https://www.shl.com/products/product-catalog/view/stakeholder-management-styles/", types: ["P", "C"], remote: true, adaptive: false, description: "Evaluates ability to manage and communicate with diverse stakeholders" },

  // ── Situational Judgment Tests ────────────────────────────────
  { name: "Graduate Situational Judgement Test", url: "https://www.shl.com/products/product-catalog/view/graduate-situational-judgement-test/", types: ["B"], remote: true, adaptive: false, description: "Workplace scenario-based test for graduate hires" },
  { name: "Manager Situational Judgement Test", url: "https://www.shl.com/products/product-catalog/view/manager-situational-judgement-test/", types: ["B"], remote: true, adaptive: false, description: "Situational scenarios for managerial decision-making" },
  { name: "Sales Situational Judgement Test", url: "https://www.shl.com/products/product-catalog/view/sales-situational-judgement-test/", types: ["B"], remote: true, adaptive: false, description: "Customer-facing sales scenario judgment assessment" },
  { name: "Contact Center Situational Judgement Test", url: "https://www.shl.com/products/product-catalog/view/contact-center-situational-judgement-test/", types: ["B"], remote: true, adaptive: false, description: "Scenario tests for contact center and support roles" },

  // ── Simulations ───────────────────────────────────────────────
  { name: "Customer Service Simulation", url: "https://www.shl.com/products/product-catalog/view/customer-service-simulation/", types: ["S"], remote: true, adaptive: false, description: "Role-play customer service scenarios and problem resolution" },
  { name: "Call Center Simulation", url: "https://www.shl.com/products/product-catalog/view/call-center-simulation/", types: ["S"], remote: true, adaptive: false, description: "Simulated inbound/outbound call center tasks" },
  { name: "Email Simulation", url: "https://www.shl.com/products/product-catalog/view/email-simulation/", types: ["S"], remote: true, adaptive: false, description: "Assesses prioritization and written communication via simulated inbox" },
  { name: "In-Box Simulation", url: "https://www.shl.com/products/product-catalog/view/in-box-simulation/", types: ["S", "E"], remote: true, adaptive: false, description: "Work-based simulation managing emails, tasks, and decisions" },
  { name: "Coding Simulation - Java", url: "https://www.shl.com/products/product-catalog/view/coding-simulation-java/", types: ["S", "K"], remote: true, adaptive: false, description: "Hands-on Java coding challenge and problem-solving simulation" },
  { name: "Coding Simulation - Python", url: "https://www.shl.com/products/product-catalog/view/coding-simulation-python/", types: ["S", "K"], remote: true, adaptive: false, description: "Python coding problem-solving and algorithm simulation" },
  { name: "Coding Simulation - JavaScript", url: "https://www.shl.com/products/product-catalog/view/coding-simulation-javascript/", types: ["S", "K"], remote: true, adaptive: false, description: "JavaScript hands-on coding challenge simulation" },
  { name: "Coding Simulation - SQL", url: "https://www.shl.com/products/product-catalog/view/coding-simulation-sql/", types: ["S", "K"], remote: true, adaptive: false, description: "SQL query writing and optimization simulation exercise" },
  { name: "Data Entry (New)", url: "https://www.shl.com/products/product-catalog/view/data-entry-new/", types: ["S", "K"], remote: true, adaptive: false, description: "Assesses data entry speed and accuracy via timed simulation" },
  { name: "Typing Test (New)", url: "https://www.shl.com/products/product-catalog/view/typing-test-new/", types: ["S"], remote: true, adaptive: false, description: "Measures typing speed (WPM) and accuracy" },

  // ── Language & Communication ───────────────────────────────────
  { name: "Business Writing (New)", url: "https://www.shl.com/products/product-catalog/view/business-writing-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses professional business writing and communication skills" },
  { name: "Communication Skills (New)", url: "https://www.shl.com/products/product-catalog/view/communication-skills-new/", types: ["K"], remote: true, adaptive: false, description: "Tests verbal and written communication effectiveness" },
  { name: "Spoken English Assessment (New)", url: "https://www.shl.com/products/product-catalog/view/spoken-english-assessment-new/", types: ["K", "S"], remote: true, adaptive: false, description: "Evaluates spoken English fluency for professional roles" },

  // ── Sales & Customer Service ───────────────────────────────────
  { name: "Sales Aptitude", url: "https://www.shl.com/products/product-catalog/view/sales-aptitude/", types: ["K", "P"], remote: true, adaptive: false, description: "Measures sales-relevant skills, knowledge, and behavioral tendencies" },
  { name: "Customer Service Aptitude", url: "https://www.shl.com/products/product-catalog/view/customer-service-aptitude/", types: ["K", "P"], remote: true, adaptive: false, description: "Assesses aptitude and attitudes for customer service excellence" },
  { name: "Call Center Aptitude", url: "https://www.shl.com/products/product-catalog/view/call-center-aptitude/", types: ["K", "P", "A"], remote: true, adaptive: false, description: "Assesses multitasking, communication, and service skills for call center roles" },

  // ── Leadership & Management ────────────────────────────────────
  { name: "Executive Leadership Report", url: "https://www.shl.com/products/product-catalog/view/executive-leadership-report/", types: ["P", "C"], remote: true, adaptive: false, description: "Comprehensive leadership capability report for executive roles" },
  { name: "Manager Profile", url: "https://www.shl.com/products/product-catalog/view/manager-profile/", types: ["P", "C"], remote: true, adaptive: false, description: "Profiles managerial competencies and behavioral style" },
  { name: "High Potential Profile", url: "https://www.shl.com/products/product-catalog/view/high-potential-profile/", types: ["P", "C", "A"], remote: true, adaptive: false, description: "Identifies high-potential employees for leadership pipelines" },
  { name: "Leadership Potential Report", url: "https://www.shl.com/products/product-catalog/view/leadership-potential-report/", types: ["P", "D"], remote: true, adaptive: false, description: "Identifies leadership potential using personality and cognitive data" },
  { name: "360 Degree Feedback", url: "https://www.shl.com/products/product-catalog/view/360-degree-feedback/", types: ["D"], remote: false, adaptive: false, description: "Multi-rater feedback for leadership development and performance" },
  { name: "Universal Competency Framework (UCF)", url: "https://www.shl.com/products/product-catalog/view/universal-competency-framework/", types: ["C", "P"], remote: true, adaptive: false, description: "Evaluates behavioral competencies aligned with job requirements" },

  // ── Graduate / Entry Level ─────────────────────────────────────
  { name: "Graduate Profile", url: "https://www.shl.com/products/product-catalog/view/graduate-profile/", types: ["A", "P", "B"], remote: true, adaptive: true, description: "Multi-measure assessment for graduate recruitment" },
  { name: "Graduate Aptitude Battery", url: "https://www.shl.com/products/product-catalog/view/graduate-aptitude-battery/", types: ["A"], remote: true, adaptive: false, description: "Cognitive aptitude battery designed for graduate hiring" },
  { name: "Professional Aptitude Battery", url: "https://www.shl.com/products/product-catalog/view/professional-aptitude-battery/", types: ["A"], remote: true, adaptive: false, description: "Aptitude tests for professional and mid-level roles" },

  // ── IT Fundamentals ───────────────────────────────────────────
  { name: "IT Fundamentals (New)", url: "https://www.shl.com/products/product-catalog/view/it-fundamentals-new/", types: ["K"], remote: true, adaptive: false, description: "Tests basic IT concepts, hardware, software, and troubleshooting" },
  { name: "Computer Literacy (New)", url: "https://www.shl.com/products/product-catalog/view/computer-literacy-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses fundamental computer usage and digital literacy" },
  { name: "Spring Framework (New)", url: "https://www.shl.com/products/product-catalog/view/spring-framework-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Spring Boot and Spring MVC development skills" },
  { name: "Microservices (New)", url: "https://www.shl.com/products/product-catalog/view/microservices-new/", types: ["K"], remote: true, adaptive: false, description: "Tests microservices architecture design and implementation" },
  { name: "REST API (New)", url: "https://www.shl.com/products/product-catalog/view/rest-api-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses RESTful API design and web services knowledge" },
  { name: "Kafka (New)", url: "https://www.shl.com/products/product-catalog/view/kafka-new/", types: ["K"], remote: true, adaptive: false, description: "Tests Apache Kafka event streaming platform knowledge" },
  { name: "Hadoop (New)", url: "https://www.shl.com/products/product-catalog/view/hadoop-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses Hadoop ecosystem and distributed data processing" },
  { name: "Apache Spark (New)", url: "https://www.shl.com/products/product-catalog/view/apache-spark-new/", types: ["K"], remote: true, adaptive: false, description: "Tests Apache Spark data processing and analytics skills" },
  { name: "Blockchain (New)", url: "https://www.shl.com/products/product-catalog/view/blockchain-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses blockchain technology concepts and applications" },

  // ── Business Knowledge ─────────────────────────────────────────
  { name: "Business Analysis (New)", url: "https://www.shl.com/products/product-catalog/view/business-analysis-new/", types: ["K"], remote: true, adaptive: false, description: "Tests business analysis techniques and requirements gathering" },
  { name: "Marketing (New)", url: "https://www.shl.com/products/product-catalog/view/marketing-new/", types: ["K"], remote: true, adaptive: false, description: "Tests marketing principles, strategy, and digital marketing" },
  { name: "Human Resources (New)", url: "https://www.shl.com/products/product-catalog/view/human-resources-new/", types: ["K"], remote: true, adaptive: false, description: "Tests HR practices, employment law, and talent management" },
  { name: "Banking Knowledge (New)", url: "https://www.shl.com/products/product-catalog/view/banking-knowledge-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses banking operations, products, and regulatory knowledge" },
  { name: "Global Skills Development Report", url: "https://www.shl.com/products/product-catalog/view/global-skills-development-report/", types: ["A", "E", "B", "C", "D", "P"], remote: true, adaptive: false, description: "Comprehensive multi-measure skills and competency report for development planning" },

  // ── SAP & ERP ─────────────────────────────────────────────────
  { name: "SAP ABAP (New)", url: "https://www.shl.com/products/product-catalog/view/sap-abap-new/", types: ["K"], remote: true, adaptive: false, description: "Tests SAP ABAP programming language proficiency" },
  { name: "SAP HANA (New)", url: "https://www.shl.com/products/product-catalog/view/sap-hana-new/", types: ["K"], remote: true, adaptive: false, description: "Tests SAP HANA in-memory database knowledge" },
  { name: "SAP FICO (New)", url: "https://www.shl.com/products/product-catalog/view/sap-fico-new/", types: ["K"], remote: true, adaptive: false, description: "Assesses SAP Financial Accounting and Controlling modules" },
  { name: "Salesforce (New)", url: "https://www.shl.com/products/product-catalog/view/salesforce-new/", types: ["K"], remote: true, adaptive: false, description: "Tests Salesforce CRM platform knowledge and administration" },

  // ── Healthcare ────────────────────────────────────────────────
  { name: "Medical Terminology (New)", url: "https://www.shl.com/products/product-catalog/view/medical-terminology-new/", types: ["K"], remote: true, adaptive: false, description: "Tests knowledge of medical terminology and clinical vocabulary" },
  { name: "Nursing Aptitude Test", url: "https://www.shl.com/products/product-catalog/view/nursing-aptitude-test/", types: ["K", "A"], remote: true, adaptive: false, description: "Assesses nursing-specific knowledge and patient care aptitude" },

  // ── Safety & Manufacturing ─────────────────────────────────────
  { name: "Safety Awareness (New)", url: "https://www.shl.com/products/product-catalog/view/safety-awareness-new/", types: ["K"], remote: true, adaptive: false, description: "Tests knowledge of safety regulations and hazard identification" },
  { name: "Mechanical Aptitude", url: "https://www.shl.com/products/product-catalog/view/mechanical-aptitude/", types: ["A"], remote: true, adaptive: false, description: "Tests understanding of mechanical concepts and physical laws" },

  // ── Administrative ────────────────────────────────────────────
  { name: "Clerical Aptitude (New)", url: "https://www.shl.com/products/product-catalog/view/clerical-aptitude-new/", types: ["A", "K"], remote: true, adaptive: false, description: "Tests data entry speed, accuracy, and clerical processing skills" },
  { name: "Numerical Ability Test", url: "https://www.shl.com/products/product-catalog/view/numerical-ability-test/", types: ["A"], remote: true, adaptive: false, description: "Tests arithmetic and numerical processing for clerical/admin roles" },

  // ── Development ───────────────────────────────────────────────
  { name: "Coaching Report (OPQ)", url: "https://www.shl.com/products/product-catalog/view/coaching-report-opq/", types: ["D", "P"], remote: true, adaptive: false, description: "Provides coaching insights derived from OPQ personality data" },
  { name: "Managerial and Professional Learning and Growth", url: "https://www.shl.com/products/product-catalog/view/managerial-and-professional-learning-and-growth/", types: ["D", "P"], remote: true, adaptive: false, description: "Development-focused assessment for managers and professionals" },
];

export const TYPE_LABELS = {
  A: { label: "Ability & Aptitude", color: "#6366f1" },
  B: { label: "Biodata & SJT", color: "#f59e0b" },
  C: { label: "Competencies", color: "#10b981" },
  D: { label: "Development & 360", color: "#8b5cf6" },
  E: { label: "Exercises", color: "#ec4899" },
  K: { label: "Knowledge & Skills", color: "#3b82f6" },
  P: { label: "Personality & Behavior", color: "#ef4444" },
  S: { label: "Simulations", color: "#14b8a6" },
};

export const SAMPLE_QUERIES = [
  "I am hiring for Java developers who can also collaborate effectively with my business teams.",
  "Looking to hire mid-level professionals who are proficient in Python, SQL and JavaScript.",
  "I need assessments for an analyst role focusing on cognitive ability and personality tests.",
  "Hiring a Sales Manager who can lead teams and build strong client relationships.",
  "Need a full-stack developer skilled in React, Node.js, and cloud platforms like AWS.",
  "Recruiting entry-level customer service representatives for a contact center.",
  "Looking for a data scientist with machine learning and Python expertise.",
  "Need to hire a senior finance professional with strong numerical analytical skills.",
];
