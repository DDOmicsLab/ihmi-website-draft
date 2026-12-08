/* =========================================================
   IHMI — single source of truth for numbers, communities and people.
   Edit here; every page that shows these values updates automatically.
   ========================================================= */
window.IHMI = {
  asOf: "December 2026",

  // Home page "IHMI in numbers" — effort and resource counts only, no findings.
  stats: [
    { num: 4080, label: "Healthy adults sampled", note: "Ages 18–55, screened against strict health criteria" },
    { num: 17, label: "Communities", note: "Endogamous and tribal groups, three generations of continuity" },
    { num: 11, label: "States", note: "43 districts · 321 villages and urban areas" },
    { num: 7, label: "Biogeographic zones", note: "of India's 10 zones covered" },
    { num: 3, label: "Microbial kingdoms", note: "Bacteria, fungi and micro-eukaryotes" },
    { num: 10125, label: "Amplicon libraries", note: "16S, ITS and 18S · 1.62 trillion bases" },
    { num: 658, label: "Shotgun metagenomes", note: "6.45 trillion high-quality bases" },
    { num: 350, suffix: "+", label: "Gut bacterial isolates", note: "Anaerobically cultured and banked" },
    { num: 900, suffix: "+", label: "Data points per person", note: "Diet, lifestyle, anthropometry, demography" },
    { num: 680, label: "Ayurvedic Prakriti assessments", note: "By trained Ayurvedic physicians" },
    { num: 61, label: "GenomeIndia overlap", note: "Participants with genome + microbiome + diet data" },
    { num: 7, label: "Partner institutions", note: "Led by BRIC–NCCS, Pune, with data at IBDC" }
  ],

  // Short strip under the home hero
  heroStats: [
    { num: 4080, label: "participants" },
    { num: 17, label: "communities" },
    { num: 3, label: "microbial kingdoms" },
    { num: 7, label: "institutions" }
  ],

  zones: [
    { name: "North", color: "#c8772b", lead: "AIIMS, New Delhi",
      communities: [
        { name: "Jat", state: "Haryana" },
        { name: "Kanyakubja Brahmin", state: "Uttar Pradesh" },
        { name: "Chamar", state: "Uttar Pradesh / Bihar" },
        { name: "Ladakhi", state: "Ladakh", tribal: true }
      ] },
    { name: "East & North-East", color: "#2f7d43", lead: "BRIC–IBSD, Imphal",
      communities: [
        { name: "Rarhi Brahmin", state: "West Bengal" },
        { name: "Kayastha", state: "West Bengal" },
        { name: "Munda", state: "Jharkhand", tribal: true },
        { name: "Khasi", state: "Meghalaya", tribal: true },
        { name: "Meitei", state: "Manipur", tribal: true }
      ] },
    { name: "West", color: "#1f3c73", lead: "KEMHRC · SPPU · NCCS, Pune",
      communities: [
        { name: "Maratha", state: "Maharashtra" },
        { name: "Deshastha Brahmin", state: "Maharashtra" },
        { name: "Bhil", state: "Maharashtra", tribal: true }
      ] },
    { name: "South", color: "#8a5a9e", lead: "SRMIMS, Chennai · TDU, Bengaluru",
      communities: [
        { name: "Vokkaliga", state: "Karnataka" },
        { name: "Adi Karnataka", state: "Karnataka" },
        { name: "Kallar", state: "Tamil Nadu" },
        { name: "Banjara", state: "Telangana", tribal: true },
        { name: "Jawadu", state: "Telangana / Andhra Pradesh", tribal: true }
      ] }
  ],

  institutes: [
    { id: "nccs", name: "BRIC–National Centre for Cell Science", short: "NCCS", city: "Pune", logo: "assets/img/logos/nccs.png", url: "https://www.nccs.res.in/",
      role: "Nodal institute: study design, central training, DNA extraction, sequencing, culturomics, data curation, analysis and DNA biobank." },
    { id: "aiims", name: "All India Institute of Medical Sciences", short: "AIIMS", city: "New Delhi", logo: "assets/img/logos/aiims.png", url: "https://www.aiims.edu/",
      role: "North-zone recruitment, community medicine and gastroenterology expertise, stool biobank." },
    { id: "ibsd", name: "BRIC–Institute of Bioresources and Sustainable Development", short: "IBSD", city: "Imphal", logo: "assets/img/logos/ibsd.png", url: "https://ibsd.gov.in/",
      role: "North-East recruitment and community engagement." },
    { id: "kemhrc", name: "KEM Hospital Research Centre (Vadu Rural Health Program)", short: "KEMHRC", city: "Pune", logo: "assets/img/logos/kemhrc.png", url: "https://www.kemhrcvadu.org/",
      role: "West-zone recruitment, field operations and data collection tools." },
    { id: "sppu", name: "Savitribai Phule Pune University", short: "SPPU", city: "Pune", logo: "assets/img/logos/sppu.png", url: "http://www.unipune.ac.in/",
      role: "Anthropology: community selection and ethnography. Health Sciences: Ayurvedic Prakriti assessment." },
    { id: "tdu", name: "The University of Trans-Disciplinary Health Sciences and Technology", short: "TDU", city: "Bengaluru", logo: "assets/img/logos/tdu.png", url: "https://www.tdu.edu.in/",
      role: "Ayurvedic Prakriti assessment and traditional food knowledge." },
    { id: "srm", name: "SRM Institutes for Medical Science", short: "SRMIMS", city: "Chennai", logo: "assets/img/logos/srm.png", url: "https://medical.srmist.edu.in/",
      role: "South-zone recruitment, gastroenterology expertise, stool biobank." },
    { id: "ibdc", name: "Indian Biological Data Centre, RCB", short: "IBDC", city: "Faridabad", logo: "", url: "https://ibdc.dbtindia.gov.in/",
      role: "Long-term, controlled-access archive of all IHMI sequence data." }
  ],

  // Investigators, grouped by institute id. 
  investigators: [
    { inst: "nccs", name: "Dr Dhiraj Dhotre", title: "Scientist, BRIC–NCCS, Pune", photo: "assets/img/team/dhiraj-dhotre.jpg",
      bio: "Bioinformatician working on the human microbiome through genomics, metabolomics and culturomics.",
      role: "Principal Investigator; leads sequencing, data integration and analysis.",
      scholar: "https://scholar.google.com/citations?user=wURU1tQAAAAJ" },
    { inst: "nccs", name: "Dr Yogesh Shouche", title: "SKAN Research Trust, Bengaluru (formerly NCCS)", photo: "assets/img/team/yogesh-shouche.jpg",
      bio: "Three decades of work on microbial diversity and the Indian human microbiome; founder of the National Centre for Microbial Resource.",
      role: "Conceived the initiative and served as founding Principal Investigator.",
      scholar: "https://scholar.google.co.in/citations?user=jiwvEg4AAAAJ" },
    { inst: "aiims", name: "Prof. Govind K. Makharia", title: "Gastroenterology and Human Nutrition, AIIMS, New Delhi", photo: "assets/img/team/govind-makharia.jpg",
      bio: "Gastroenterologist known for work on coeliac disease and gut health in South Asia.",
      role: "Site Principal Investigator, North zone.",
      scholar: "https://scholar.google.co.in/citations?user=n1GYjQQAAAAJ" },
    { inst: "aiims", name: "Prof. Vineet Ahuja", title: "Gastroenterology, AIIMS, New Delhi", photo: "assets/img/team/vineet-ahuja.jpg",
      bio: "Clinician-scientist in inflammatory bowel disease and gastrointestinal health.",
      role: "Co-investigator: clinical oversight of recruitment.",
      scholar: "https://scholar.google.co.in/citations?user=IxwcDicAAAAJ" },
    { inst: "aiims", name: "Prof. Anand Krishnan", title: "Centre for Community Medicine, AIIMS, New Delhi", photo: "assets/img/team/anand-krishnan.jpg",
      bio: "Public-health researcher working on non-communicable diseases and community-based studies.",
      role: "Co-investigator: community sampling framework.",
      scholar: "https://scholar.google.com/citations?user=D3K9etAAAAAJ" },
    { inst: "aiims", name: "Dr Ritvik Amarchand", title: "AIIMS, New Delhi", photo: "",
      bio: "Profile to be added.",
      role: "Co-investigator, North zone (to be confirmed)." },
    { inst: "ibsd", name: "Dr Sarangthem Indira Devi", title: "Scientist, BRIC–IBSD, Imphal", photo: "assets/img/team/indira-devi.jpg",
      bio: "Microbiologist studying bacterial and fungal diversity of North-East India's unique ecological niches.",
      role: "Site Principal Investigator, North-East.",
      scholar: "https://scholar.google.com/citations?user=EkoKSK8AAAAJ" },
    { inst: "kemhrc", name: "Dr Sanjay Juvekar", title: "Vadu Rural Health Program, KEMHRC, Pune", photo: "assets/img/team/sanjay-juvekar.jpg",
      bio: "Population-health scientist who built one of India's longest-running health and demographic surveillance sites.",
      role: "Site Principal Investigator, West zone.",
      scholar: "https://scholar.google.com/citations?user=CfAIfJ8AAAAJ" },
    { inst: "kemhrc", name: "Dr Dhiraj Agarwal", title: "Senior Public Health Scientist, KEMHRC, Pune", photo: "assets/img/team/dhiraj-agarwal.jpg",
      bio: "Health scientist with experience in field studies, respiratory health and research mentoring.",
      role: "Co-investigator: field operations and data curation.",
      scholar: "https://scholar.google.co.in/citations?user=BYhrS54AAAAJ" },
    { inst: "sppu", name: "Dr Shantanu Ozarkar", title: "Department of Anthropology, SPPU, Pune", photo: "assets/img/team/shantanu-ozarkar.jpg",
      bio: "Biological anthropologist working on human variation in South Asia.",
      role: "Co-investigator: community selection and anthropological assessment.",
      scholar: "https://scholar.google.co.in/citations?user=-AAW5GMAAAAJ" },
    { inst: "sppu", name: "Dr Girish Tillu", title: "Department of Health Sciences, SPPU, Pune", photo: "",
      bio: "Ayurveda physician-scientist bridging traditional knowledge and biomedical research.",
      role: "Co-investigator: Ayurvedic Prakriti assessment.",
      scholar: "https://scholar.google.co.in/citations?user=HBmR6mcAAAAJ" },
    { inst: "tdu", name: "Dr Subrahmanya Kumar Kukkupuni", title: "TDU, Bengaluru", photo: "assets/img/team/subrahmanya-kumar.jpg",
      bio: "Works on Ayurvedic concepts of food and nutrition and on medicinal-plant science.",
      role: "Co-investigator: Prakriti assessment and traditional diets.",
      scholar: "https://scholar.google.com/citations?user=NNGdC9IAAAAJ" },
    { inst: "srm", name: "Dr B. S. Ramakrishna", title: "Gastroenterology, SRM Institutes for Medical Science, Chennai", photo: "assets/img/team/bs-ramakrishna.jpg",
      bio: "Gastroenterologist and former head of Gastrointestinal Sciences at CMC Vellore, with long-standing work on gut microbes.",
      role: "Site Principal Investigator, South zone.",
      scholar: "https://scholar.google.com/citations?user=b9A0vHkAAAAJ" }
  ],

  // Consortium working groups (from the consortium author list)
  groups: [
    { name: "Conceptualisation and project writing", members: "Abhijit Kulkarni, Dhiraj Dhotre, Sanjay Juvekar, Shantanu Ozarkar, Shreyas Kumbhare, Vilas Sinkar, Yogesh Shouche" },
    { name: "Ayurvedic Prakriti assessment", members: "Sanket V. Sharma, Sumit Salunke, Venkatesh Shankar" },
    { name: "Anthropological assessment", members: "Akanksha Choudhari, Chaitali Choudhari, Gauri Bhide, John P. Mechenro, L. Mohindro Singh, Mahima Gulbani, Ng. Ngashangva, Simmy Frankenstein, Vivek Pakhare, Y. Randhir Babu Singh" },
    { name: "Sampling", members: "Aditi Deshpande, Akanksha Choudhari, Ashwini Hagir, Chaitali Choudhari, Gauri Bhide, John P. Mechenro, L. Mohindro Singh, Mahima Gulbani, Mitali Inamdar, Mohak Gujare, Ng. Ngashangva, Omkar Godse, Sanket V. Sharma, Shubham Gurav, Simmy Frankenstein, Sumit Salunke, Swapnil Bodkhe, Venkatesh Shankar, Vivek Pakhare, Y. Randhir Babu Singh" },
    { name: "Microbial isolation", members: "Ashwini Hagir, Mitali Inamdar, Namrata Jiya" },
    { name: "NGS sequencing", members: "Abhishek Gupta, Aditi Deshpande, Arinjay Gire, Ashwini Hagir, Mitali Inamdar, Mohak Gujare, Namrata Jiya, Shivang Bhanushali, Shubham Gurav, Swapnil Bodkhe" },
    { name: "Data curation", members: "Aditi Deshpande, Arinjay Gire, Chaitali Choudhari, Dhiraj Agarwal, Dhiraj Dhotre, Himangi Lubree, Mitali Inamdar, Prajakta Pakhale, Shantanu Ozarkar, Sonam Malik, Sukanya Dange, Varun Shah" },
    { name: "Data analysis", members: "Abhishek Gupta, Dattatray Mongad, Dhiraj Dhotre, Mitali Inamdar" },
    { name: "Biobanking", members: "Aditi Deshpande, Arinjay Gire, John P. Mechenro, Mitali Inamdar, Varun Shah" }
  ]
};
