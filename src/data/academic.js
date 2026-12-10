// Content for the Applied AI portfolio sections: bio, academic work samples,
// and the education & acknowledgements documents.
//
// To publish a document (diploma, transcript, letter, certificate scan),
// drop the PDF into /public/docs/ and set its `file` to "docs/<name>.pdf".
// Entries whose `file` is null show "Available on request" instead of a link.

export const profile = {
  // Optional headshot: put a square image in /public/media/ and set e.g. "media/david.webp".
  photo: null,
  bio: [
    "I'm a software engineer based in Toronto and a postgraduate student in the Applied A.I. Solutions Development program at George Brown Polytechnic. For more than four years I have designed, built and shipped production mobile applications: eleven are live on the App Store and Google Play, and one has passed 50,000 installs.",
    "At George Brown I'm bringing that engineering discipline to machine learning: preparing and validating real-world data with pandas, training and tuning models with scikit-learn, checking results with proper validation and confidence intervals, and explaining what the numbers mean to people who have to act on them. My postgraduate training in cybersecurity at The University of Texas at Austin shapes how I treat authentication, user data and privacy in everything I build.",
  ],
  goal:
    "To join an AI or data team as a co-op developer, building machine learning solutions that hold up in production and handle people's data responsibly.",
  facts: [
    { icon: "ph-graduation-cap", label: "Program", value: "Applied A.I. Solutions Development, George Brown Polytechnic" },
    { icon: "ph-calendar-blank", label: "Studies", value: "Sept 2026 – Aug 2027 · Fall 2026 GPA 3.70" },
    { icon: "ph-map-pin", label: "Location", value: "Toronto, ON" },
    { icon: "ph-briefcase", label: "Seeking", value: "AI / machine learning co-op" },
  ],
};

// Academic work samples, strongest first. Every figure comes from a saved
// notebook output or report in David's coursework folder.
export const projects = [
  {
    slug: "churn",
    title: "Bank customer churn prediction",
    course: "AASD 4001 Math for ML · Term project",
    date: "Sept – Oct 2026",
    team: "Five-person group project; my part: the Random Forest model",
    summary:
      "Predict which of 10,000 bank customers will leave, so a retention team can reach them first. Only 20% of customers churn, so accuracy alone hides how many leavers a model misses.",
    did: [
      "Stratified 80/20 split with scaling fit on training data only, then a 5-fold cross-validated baseline",
      "Tuned a Random Forest with GridSearchCV over 108 combinations (540 fits), scored on F1, ROC-AUC and accuracy",
      "Explained the model with Gini and permutation feature importance; Age was the strongest signal",
      "Used 1,000 bootstrap resamples to show the improvement was real, not luck",
    ],
    metrics: [
      { value: "46% → 63%", label: "Churn recall" },
      { value: "0.86", label: "ROC-AUC" },
      { value: "+66", label: "Churners caught (of 407)" },
    ],
    tags: ["Python", "scikit-learn", "Random Forest", "GridSearchCV", "pandas"],
    repo: null,
  },
  {
    slug: "broadband",
    title: "Broadband coverage KPI pipeline",
    course: "AASD 4019 Data Mgmt & Visualization · Group project",
    date: "Fall 2026",
    team: "Group project (Group 4)",
    summary:
      "Turn 899,163 rows of national broadband coverage data into a yearly KPI table for an operational report and an executive scorecard.",
    did: [
      "Built a pandas pipeline that matches each speed-tier row to its area total and weights by dwellings before dividing",
      "Tracked rural vs urban and First Nations reserve coverage gaps from 2016 to 2025",
      "Logged data quality before and after cleaning (100% valid rows after cleaning)",
      "Collected 51,136 rows of Ookla open speed-test data for the Greater Toronto Area as a second source",
    ],
    metrics: [
      { value: "899K", label: "Rows processed" },
      { value: "84.6% → 97.3%", label: "50/10 Mbps coverage, 2016–2025" },
      { value: "57 → 13 pts", label: "Rural–urban gap" },
    ],
    tags: ["Python", "pandas", "KPI design", "Data quality", "Open data"],
    repo: null,
  },
  {
    slug: "health",
    title: "Health-risk classification",
    course: "AASD 4000 Machine Learning I",
    date: "Fall 2026",
    team: "Individual assignment",
    summary:
      "Classify self-reported good vs poor health from 100,000 CDC Behavioral Risk Factor Surveillance System survey records with 313 features.",
    did: [
      "Imputed missing values with statistics fit on the training split only, then a 70/30 stratified split",
      "Tuned a Random Forest with RandomizedSearchCV across six hyperparameters and compared it with a decision tree",
      "Found the model caught only 28% of poor-health cases and recommended threshold changes or class balancing",
    ],
    metrics: [
      { value: "0.87", label: "Test ROC-AUC" },
      { value: "< 0.01", label: "Train–test gap" },
      { value: "100K", label: "Survey records" },
    ],
    tags: ["scikit-learn", "RandomizedSearchCV", "Imbalanced data", "Model evaluation"],
    repo: null,
  },
  {
    slug: "scraper",
    title: "Review scraper to clean CSV",
    course: "AASD 4000 Machine Learning I",
    date: "Fall 2026",
    team: "Individual assignment",
    summary:
      "A command-line Python tool that collects restaurant reviews for analysis: give it a Yelp URL and it pages through the reviews and writes a clean dataset.",
    did: [
      "Built with requests and BeautifulSoup, with cloudscraper and Selenium fallbacks for pages that block simple requests",
      "Exports restaurant, reviewer, rating and review text to CSV, ready for text analysis",
    ],
    metrics: [
      { value: "100", label: "Reviews collected (10 pages)" },
      { value: "CLI", label: "Reusable tool" },
    ],
    tags: ["Python", "BeautifulSoup", "Selenium", "Data collection"],
    repo: null,
  },
];

export const credentials = {
  diplomas: [
    { title: "Post Graduate Program in Cyber Security", issuer: "The University of Texas at Austin, McCombs School of Business", date: "Jan 2024", file: "docs/David_Adeshina_PG_Cybersecurity_UT_Austin.pdf", verify: "https://vrfy.digital/ezljxrxw" },
    { title: "Bachelor of Science, Information Technology, First Class Honours", issuer: "Middlesex University, London, UK", date: "Sept 2022", file: "docs/David_Adeshina_BSc_IT_Middlesex.pdf" },
    { title: "Advanced Diploma in Software Engineering, with Distinction", issuer: "Aptech Computer Education, Lagos, Nigeria", date: "June 2021", file: "docs/David_Adeshina_Aptech_Advanced_Diploma.pdf" },
  ],
  certificates: [
    {
      title: "Flutter & Dart: The Complete Guide (42.5 hours)",
      issuer: "Udemy · Aug 2022",
      id: "UC-668ce235-eb4f-4bcb-b508-bb78d06200c4",
      verify: "https://ude.my/UC-668ce235-eb4f-4bcb-b508-bb78d06200c4",
      file: "docs/David_Adeshina_Udemy_Flutter_Dart.pdf",
    },
    {
      title: "Foundations of Cybersecurity",
      issuer: "Google, via Coursera · Nov 2023",
      id: "3QBCP5W3J2JG",
      verify: "https://coursera.org/verify/3QBCP5W3J2JG",
      file: "docs/David_Adeshina_Coursera_Foundations_of_Cybersecurity.pdf",
    },
  ],
  transcripts: [
    { title: "Unofficial transcript, Applied A.I. Solutions Development", issuer: "George Brown Polytechnic · Ontario College Graduate Certificate · Fall 2026 GPA 3.70", file: "docs/David_Adeshina_GBC_Unofficial_Transcript_Fall2026.pdf" },
  ],
  awards: [
    { title: "First Class Honours, BSc Information Technology", sub: "Middlesex University · Sept 2022", file: "docs/David_Adeshina_BSc_IT_Middlesex.pdf" },
    { title: "Distinction, Advanced Diploma in Software Engineering", sub: "Aptech Computer Education · June 2021", file: "docs/David_Adeshina_Aptech_Advanced_Diploma.pdf" },
  ],
  letters: [],
};
