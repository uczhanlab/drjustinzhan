/* =====================================================================
   JUSTIN ZHAN — CONTENT FILE
   Edit ONLY this file to update any content on the site.
   Layout and styling live in the HTML pages and js/main.js.

   ---------------------------------------------------------------------
   QUICK HOW-TO
   ---------------------------------------------------------------------
   ADD A NEWS ITEM  →  copy one block inside `news`, paste at the TOP
     { date: "2026-10-12", tag: "Award", title: "...", body: "...", link: "" },

   ADD A PUBLICATION  →  copy one block inside `publications`
     { year: 2026, title: "...", authors: "...", venue: "...", link: "https://doi.org/...", type: "Journal" },

   ADD A PATENT  →  copy one block inside `patents`
     { number: "US XX,XXX,XXX", title: "...", inventors: "...", issued: "2026", link: "" },

   ADD A COURSE  →  copy one entry inside `teaching`
     { term: "Current", code: "CS 6000", title: "...", level: "Graduate", description: "..." },

   ADD OR CHANGE A LINK  →  replace "#TODO" with the real URL
     scholar: { label: "Google Scholar", url: "https://scholar.google.com/citations?user=XXXX" },

   RULES
     - Comma after every entry except the last one in a list.
     - Text inside double quotes. Use \" for a quote inside text.
     - Save → browser auto-refreshes with Live Server.
   ===================================================================== */

window.SITE_DATA = {

  // -------------------------------------------------------------------
  // PERSON
  // -------------------------------------------------------------------
  person: {
    name: "Justin Zhan",
    title: "Professor and Head of Computer Science",
    department: "Department of Computer Science",
    college: "College of Engineering and Applied Science",
    university: "University of Cincinnati",
    office: "Digital Futures 1, Room 520C · 3080 Exploration Avenue · Cincinnati, OH 45221",
    email: "justin.zhan@uc.edu",
    phone: "(513) 556-7616",
    headshot: "justin-zhan.svg",
    bio: [
      "Justin Zhan is the Fred A. &amp; Juliet Esselborn Geier Chair Professor in the Department of Computer Science and leads the <a class=\"text-uc-red hover:underline font-medium\" href=\"https://cincysi.si/research.html\">CincySI (Super Intelligence)&nbsp;Lab</a> at the University of Cincinnati. His research spans data science, artificial intelligence, biomedical informatics, information assurance, blockchain technologies, and social computing.",
      "A longstanding focus of his work is how organizations can analyze data jointly while keeping individual records confidential. His research on large networks examines how communities form and what patterns of social connections can reveal about a person’s identity.",
      "In biomedical informatics, Zhan and his collaborators have modeled how cells communicate and evaluated graph neural networks for identifying potential biomarkers of glioblastoma. His recent work on AI agents examines when an agent should verify a tool’s output before acting on it.",
      "NSF, NIH, and the Department of Defense have supported Zhan’s research. He was a Faculty Fellow at the Air Force Research Laboratory and a Faculty Research Fellow in Bioinformatics at the FDA’s National Center for Toxicological Research.",
      "An Arkansas Research Alliance Academy Scholar and UC Research Rainmaker, Zhan received the 2017 College Distinguished Researcher Award at <a href=\"https://www.unlv.edu/news/accomplishments/dr-justin-zhan-department-computer-science\" class=\"text-uc-red hover:underline font-medium\">UNLV</a> and the 2018 U.S. Army Mentorship Award for mentoring high school students through REAP.",
      "He has chaired the steering committees of IEEE SocialCom, IEEE PASSAT, and IEEE BioMedCom and served as editor-in-chief of the <em>International Journal of Privacy, Security and Integrity</em> and the <em>International Journal of Social Computing and Cyber-Physical Systems</em>."
  ]
  },

  // -------------------------------------------------------------------
  // IMPACT STATS
  // -------------------------------------------------------------------
  stats: [
    { value: "250+", label: "Peer-reviewed publications" },
    { value: "65+",  label: "Funded research projects" },
    { value: "30+",  label: "Keynote & invited talks" },
    { value: "30",   label: "Journals with editorial roles" }
  ],

  // -------------------------------------------------------------------
  // LINKS: footer icons
  // -------------------------------------------------------------------
  links: {
    scholar:  { label: "Google Scholar", url: "https://scholar.google.com/citations?user=3klqaJMAAAAJ&hl=en" },
    orcid:    { label: "ORCID",          url: "https://orcid.org/0000-0001-5458-8282" },
    linkedin: { label: "LinkedIn",       url: "https://www.linkedin.com/in/justin-zhan-366981256" },
    cincysi:  { label: "CincySI Lab",    url: "https://cincysi.si" }
  },

  // -------------------------------------------------------------------
  // NAVIGATION
  // -------------------------------------------------------------------
  nav: [
    { label: "Home",         href: "index.html" },
    { label: "Publications", href: "publications.html" },
    { label: "Teaching",     href: "teaching.html" },
    { label: "Grants",       href: "grants.html" }
  ],

  // -------------------------------------------------------------------
  // NEWS & ANNOUNCEMENTS (newest first)
  // -------------------------------------------------------------------
  news: [
    {
      date: "2026-11-20",
      tag: "Publication",
      title: "Graph neural networks for glioblastoma biomarker discovery",
      body: "Samarth Khandelwal, Justin Zhan, and Nicholas Jarvis compared graph neural networks for identifying potential biomarkers in glioblastoma.",
      link: "https://doi.org/10.3389/fbinf.2026.1998586"
    },
    {
      date: "2024-07-15",
      tag: "Grant",
      title: "Experiential learning in artificial intelligence",
      body: "Zhan leads a $1 million NSF project to expand opportunities for students to learn AI through hands-on experience.",
      link: "https://www.nsf.gov/awardsearch/showAward?AWD_ID=2346609"
    },
    {
      date: "2023-10-01",
      tag: "Grant",
      title: "Southwest Ohio Scholars",
      body: "This $2.46 million NSF S-STEM project focuses on academic belonging for computer science students and their families.",
      link: "https://www.nsf.gov/awardsearch/showAward?AWD_ID=2322109"
    },
    {
      date: "2022-08-16",
      tag: "Service",
      title: "Department of Computer Science leadership",
      body: "Zhan became head of the newly established Department of Computer Science at the University of Cincinnati.",
      link: "https://www.uc.edu/news/articles/2022/07/uc-announces-new-head-of-department-of-computer-science.html"
    }
  ],

  // -------------------------------------------------------------------
  // SELECTED PUBLICATIONS
  // -------------------------------------------------------------------
  publications: [
    {
      year: 2026,
      title: "Benchmarking Relational Graph Convolutional Networks for Glioblastoma Biomarker Discovery via ceRNA and Copy Number Variation Analysis",
      authors: "Khandelwal S., Zhan J., Jarvis N.",
      venue: "Frontiers in Bioinformatics, 6:1998586",
      link: "https://doi.org/10.3389/fbinf.2026.1998586",
      type: "Journal"
    },
    {
      year: 2026,
      title: "Verify What Matters: Budgeted Verification for Tool-Using Agents under Counterfactual Downstream Harm",
      authors: "Tang Y., Zhan J.",
      venue: "Transactions on Machine Learning Research",
      link: "",
      type: "Journal"
    },
    {
      year: 2026,
      title: "Distribution-enhanced knowledge distillation",
      authors: "Kinateder C., Anjum U., Zhan J.",
      venue: "Neurocomputing, 685:133605",
      link: "https://doi.org/10.1016/j.neucom.2026.133605",
      type: "Journal"
    },
    {
      year: 2026,
      title: "Privacy-Preserving Heterogeneous Multi-LLM Federated Inference for Cognitive Diagnosis",
      authors: "Boyapati Y.M., Yu C., Jiang T., Zhan J.",
      venue: "Findings of the Association for Computational Linguistics: EMNLP 2026, 27913–27928",
      link: "https://aclanthology.org/2026.findings-emnlp.1318/",
      type: "Conference"
    },
    {
      year: 2022,
      title: "Classification of Twitter Vaping Discourse Using BERTweet: Comparative Deep Learning Study",
      authors: "Baker W., Colditz J.B., Dobbs P.D., Mai H., Visweswaran S., Zhan J., Primack B.A.",
      venue: "JMIR Medical Informatics, 10(7):e33678",
      link: "https://medinform.jmir.org/2022/7/e33678",
      type: "Journal"
    },
    {
      year: 2021,
      title: "Modeling Cell Communication with Time-Dependent Signaling Hypergraphs",
      authors: "Schwob M., Zhan J., Dempsey A.",
      venue: "IEEE/ACM Transactions on Computational Biology and Bioinformatics, 18(3):1151–1163",
      link: "https://doi.org/10.1109/TCBB.2019.2937033",
      type: "Journal"
    },
    {
      year: 2021,
      title: "MitoCellPhe Reveals Mitochondrial Morphologies in Single Fibroblasts and Clustered Stem Cells",
      authors: "Bakare A., Meshrkey F., Lowe B., Molder C., Rao R., Zhan J., Iyer S.",
      venue: "American Journal of Physiology Cell Physiology, 321:C735–C748",
      link: "https://doi.org/10.1152/ajpcell.00231.2021",
      type: "Journal"
    },
    {
      year: 2019,
      title: "An Evolutionary Approach to Compact DAG Neural Network Optimization",
      authors: "Chiu C., Zhan J.",
      venue: "IEEE Access, vol. 7",
      link: "",
      type: "Journal"
    },
    {
      year: 2017,
      title: "Towards A Framework for Community Detection in Large Networks using Game-Theoretic Modeling",
      authors: "Chopade P., Zhan J.",
      venue: "IEEE Transactions on Big Data, 3(3)",
      link: "",
      type: "Journal"
    }
  ],

  // -------------------------------------------------------------------
  // PATENTS
  // -------------------------------------------------------------------
  patents: [
    {
      number: "US XX,XXX,XXX",
      title: "Patent title placeholder — add real patent information here",
      inventors: "Zhan J., et al.",
      issued: "20XX",
      link: ""
    }
  ],

  // -------------------------------------------------------------------
  // TEACHING
  // -------------------------------------------------------------------
  teaching: [
    { term: "Current", code: "CS 5001", title: "Senior Design I", level: "Undergraduate",
      description: "Students work with a faculty adviser to define a design problem, identify requirements, and plan a computing project." },
    { term: "Current", code: "CS 5002", title: "Senior Design II", level: "Undergraduate",
      description: "Students complete the detailed design and implement the project they proposed in Senior Design I." },
    { term: "Current", code: "CS 7001", title: "Computer Science Seminar I", level: "Graduate",
      description: "Faculty, visiting researchers, and graduate students present work in progress and introduce the skills needed to conduct research." },
    { term: "Current", code: "CS 7002", title: "Computer Science Seminar II", level: "Graduate",
      description: "The second seminar focuses on ongoing research projects presented by faculty and visiting scholars." },
    { term: "Current", code: "CS 7063", title: "Advanced Machine Learning", level: "Graduate",
      description: "Students examine how kernel methods, regularization, and sample size affect learning, with applications to ranking and clustering." },
    { term: "Current", code: "CS 7064", title: "Trustworthy Machine Learning", level: "Graduate",
      description: "Students examine how to assess a model’s reliability, fairness, and robustness when it encounters unfamiliar data." },
    { term: "Past", title: "Artificial Intelligence", level: "Graduate",
      description: "The course explores how intelligent systems search for solutions, represent knowledge, and reason under uncertainty." },
    { term: "Past", title: "Information Security and Privacy", level: "Graduate",
      description: "Students examine how to protect sensitive information and limit what others can infer from shared data." },
    { term: "Past", title: "Blockchain Technologies", level: "Graduate",
      description: "The course examines how distributed ledgers record transactions and how participants agree on a shared history." },
    { term: "Past", title: "Foundational Programming", level: "Undergraduate",
      description: "Students learn to break problems into steps, write programs using loops and functions, and find errors in their code." }
  ],

  // -------------------------------------------------------------------
  // GRANTS & FUNDED PROJECTS
  // -------------------------------------------------------------------
  grants: [
    {
      title: "Establishing an Experiential Learning Pathway in Artificial Intelligence",
      agency: "National Science Foundation",
      amount: "$1,000,000",
      period: "07/2024 – 06/2027",
      role: "PI"
    },
    {
      title: "Redefining Academic Belonging for Computer Science Students and Families",
      agency: "National Science Foundation",
      amount: "$2,462,801",
      period: "10/2023 – 09/2029",
      role: "PI"
    },
    {
      title: "The Water-Energy Nexus Open Knowledge Network",
      agency: "National Science Foundation",
      amount: "$1,472,016",
      period: "10/2023 – 09/2026",
      role: "Co-PI"
    },
    {
      title: "Automated Mental Health to Predict Inward and Outward Destructive Behaviors along with Mental Health Role",
      agency: "Department of Defense",
      amount: "$1,999,998",
      period: "04/2023 – 03/2027",
      role: "Co-PI"
    },
    {
      title: "Using AI and Natural Language Processing for Mental Health Children's Data Analysis",
      agency: "Cincinnati Children's Hospital Medical Center",
      amount: "$88,000",
      period: "10/2023 – 09/2025",
      role: "PI"
    },
    {
      title: "Develop a Biomedical Knowledge Graph of Nature's Language",
      agency: "National Institutes of Health / CCHMC",
      amount: "$346,148",
      period: "07/2024 – 06/2029",
      role: "UC PI"
    },
    {
      title: "Non-invasive Automated Wound Analysis via Deep Learning Neural Networks",
      agency: "National Institutes of Health",
      amount: "$1,600,000",
      period: "09/2021 – 08/2026",
      role: "Co-I"
    },
    {
      title: "Arkansas Integrative Metabolic Research Center",
      agency: "National Institutes of Health",
      amount: "$11,182,832",
      period: "04/2021 – 03/2026",
      role: "PI, Data Science Core"
    },
    {
      title: "A Novel Machine Learning Approach for Multimodal Sensing and Multilevel Fusion Data Analytics",
      agency: "Department of Defense",
      amount: "$1,250,000",
      period: "09/2020 – 01/2024",
      role: "PI"
    },
    {
      title: "Cloud-based Artificial Intelligence Learning Modules for Biomedical Research",
      agency: "National Institutes of Health",
      amount: "$140,135",
      period: "05/2022 – 04/2023",
      role: "UA PI"
    },
    {
      title: "A Novel Artificial Intelligence Approach for Maternal Health and Lifestyle during Pregnancy and Newborn Brain Development",
      agency: "National Institutes of Health",
      amount: "$129,285",
      period: "10/2020 – 09/2022",
      role: "UA PI"
    },
    {
      title: "A Novel Artificial Intelligence Approach for Newborn Brain Development",
      agency: "Arkansas Research Alliance",
      amount: "$75,000",
      period: "02/2021 – 12/2022",
      role: "UA PI"
    },
    {
      title: "Using AI and Natural Language Processing for Mental Health Children's Data Analysis",
      agency: "Cincinnati Children's Hospital Medical Center",
      amount: "$86,531",
      period: "10/2023 – 09/2024",
      role: "PI"
    }
  ],

  // -------------------------------------------------------------------
  // AWARDS & HONORS
  // -------------------------------------------------------------------
  awards: [
    { year: "2021", title: "FDA Faculty Research Fellow in Bioinformatics", body: "U.S. Food and Drug Administration's National Center for Toxicological Research" },
    { year: "2020", title: "Air Force Research Laboratory Faculty Fellow",  body: "Air Force Research Laboratory" },
    { year: "2020", title: "FDA Faculty Research Fellow in Bioinformatics", body: "U.S. Food and Drug Administration's National Center for Toxicological Research" },
    { year: "2019", title: "Arkansas Research Alliance Scholar",             body: "Arkansas Research Alliance" },
    { year: "2019", title: "Faculty Fellow",                                 body: "Air Force Research Laboratory" },
    { year: "2018", title: "United States Army Mentorship Award",           body: "Research & Engineering Apprenticeship Program" },
    { year: "2018", title: "Faculty Fellow",                                 body: "Air Force Research Laboratory" },
    { year: "2017", title: "Congressional Recognition Award",               body: "US Congresswoman Jacky Rosen, Third District, Nevada" }
  ]
};
