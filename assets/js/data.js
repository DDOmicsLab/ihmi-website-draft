/* =========================================================
   IHMI — single source of truth for numbers, communities and people.
   Edit here; every page that shows these values updates automatically.
   Items marked
   documents and need a decision before the site goes live.
   ========================================================= */
window.IHMI = {
  asOf: "December 2026",

  // Home page "IHMI in numbers" — effort and resource counts only, no findings.
  stats: [
    { num: 3219, label: "Healthy adults", note: "Ages 18–55, stringently screened for health" },
    { num: 4028, label: "Stool samples", note: "Collected at two timepoints" },
    { num: 17, label: "Communities", note: "7 tribal and 10 non-tribal endogamous groups" },
    { num: 11, label: "States", note: "43 districts · 321 villages and urban areas" },
    { num: 7, label: "Biogeographic zones", note: "of India's 10 zones covered" },
    { num: 3, label: "Microbial kingdoms", note: "Bacteria, fungi and micro-eukaryotes" },
    { num: 10125, label: "Amplicon libraries", note: "16S, ITS and 18S · 1.62 trillion bases" },
    { num: 658, label: "Shotgun metagenomes", note: "6.45 trillion high-quality bases" },
    { num: 350, suffix: "+", label: "Gut bacterial isolates", note: "Anaerobically cultured and banked" },
    { num: 900, suffix: "+", label: "Data points per person", note: "Diet, lifestyle, anthropometry, demography" },
    { num: 680, label: "Ayurvedic Prakriti assessments", note: "By trained Ayurvedic physicians" },
    { num: 61, label: "GenomeIndia overlap", note: "Participants with genome + microbiome + diet data" }
  ],

  // Short strip under the home hero
  heroStats: [
    { num: 3219, label: "participants" },
    { num: 4028, label: "samples over two timepoints" },
    { num: 17, label: "communities" },
    { num: 3, label: "microbial kingdoms" }
  ],

  // Communities are shown by code only (region · Tr tribal / Nt non-tribal · number). Never add community names.
  zones: [
    { name: "North", color: "#c8772b", lead: "AIIMS, New Delhi",
      communities: [
        { code: "NoTrE04", tribal: true },
        { code: "NoNtE05", tribal: false },
        { code: "NoNtE06", tribal: false },
        { code: "NoNtE07", tribal: false }
      ] },
    { name: "East & North-East", color: "#2f7d43", lead: "BRIC–IBSD, Imphal",
      communities: [
        { code: "EaTrE08", tribal: true },
        { code: "EaTrE09", tribal: true },
        { code: "EaTrE10", tribal: true },
        { code: "EaNtE11", tribal: false },
        { code: "EaNtE12", tribal: false }
      ] },
    { name: "West", color: "#1f3c73", lead: "KEMHRC · SPPU · NCCS, Pune",
      communities: [
        { code: "WeTrE01", tribal: true },
        { code: "WeNtE02", tribal: false },
        { code: "WeNtE03", tribal: false }
      ] },
    { name: "South", color: "#8a5a9e", lead: "SRMIMS, Chennai · TDU, Bengaluru",
      communities: [
        { code: "SoTrE13", tribal: true },
        { code: "SoTrE14", tribal: true },
        { code: "SoNtE15", tribal: false },
        { code: "SoNtE16", tribal: false },
        { code: "SoNtE17", tribal: false }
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
    { inst: "nccs", name: "Dr Dhiraj Dhotre", short: "Principal Investigator", title: "Scientist, BRIC–NCCS, Pune", photo: "people/dhiraj-dhotre.webp",
      bio: "Bioinformatician working on the human microbiome through genomics, metabolomics and culturomics.",
      role: "Principal Investigator; leads sequencing, data integration and analysis.",
      scholar: "https://scholar.google.com/citations?user=wURU1tQAAAAJ" },
    { inst: "nccs", name: "Dr Yogesh Shouche", short: "Founding Principal Investigator", title: "SKAN Research Trust, Bengaluru (formerly NCCS)", photo: "people/yogesh-shouche.webp",
      bio: "Three decades of work on microbial diversity and the Indian human microbiome; founder of the National Centre for Microbial Resource.",
      role: "Conceived the initiative and served as founding Principal Investigator.",
      scholar: "https://scholar.google.co.in/citations?user=jiwvEg4AAAAJ" },
    { inst: "aiims", name: "Prof. Govind K. Makharia", short: "Site PI, North zone", title: "Gastroenterology and Human Nutrition, AIIMS, New Delhi", photo: "people/govind-k-makharia.webp",
      bio: "Gastroenterologist known for work on coeliac disease and gut health in South Asia.",
      role: "Site Principal Investigator, North zone.",
      scholar: "https://scholar.google.co.in/citations?user=n1GYjQQAAAAJ" },
    { inst: "aiims", name: "Prof. Vineet Ahuja", short: "Co-investigator", title: "Gastroenterology, AIIMS, New Delhi", photo: "people/vineet-ahuja.webp",
      bio: "Clinician-scientist in inflammatory bowel disease and gastrointestinal health.",
      role: "Co-investigator: clinical oversight of recruitment.",
      scholar: "https://scholar.google.co.in/citations?user=IxwcDicAAAAJ" },
    { inst: "aiims", name: "Prof. Anand Krishnan", short: "Co-investigator", title: "Centre for Community Medicine, AIIMS, New Delhi", photo: "people/anand-krishnan.webp",
      bio: "Public-health researcher working on non-communicable diseases and community-based studies.",
      role: "Co-investigator: community sampling framework.",
      scholar: "https://scholar.google.com/citations?user=D3K9etAAAAAJ" },
    { inst: "ibsd", name: "Dr Sarangthem Indira Devi", short: "Site PI, North-East", title: "Scientist, BRIC–IBSD, Imphal", photo: "people/sarangthem-indira-devi.webp",
      bio: "Microbiologist studying bacterial and fungal diversity of North-East India's unique ecological niches.",
      role: "Site Principal Investigator, North-East.",
      scholar: "https://scholar.google.com/citations?user=EkoKSK8AAAAJ" },
    { inst: "kemhrc", name: "Dr Sanjay Juvekar", short: "Site PI, West zone", title: "Vadu Rural Health Program, KEMHRC, Pune", photo: "people/sanjay-juvekar.webp",
      bio: "Population-health scientist who built one of India's longest-running health and demographic surveillance sites.",
      role: "Site Principal Investigator, West zone.",
      scholar: "https://scholar.google.com/citations?user=CfAIfJ8AAAAJ" },
    { inst: "kemhrc", name: "Dr Dhiraj Agarwal", short: "Co-investigator", title: "Senior Public Health Scientist, KEMHRC, Pune", photo: "people/dhiraj-agarwal.webp",
      bio: "Health scientist with experience in field studies, respiratory health and research mentoring.",
      role: "Co-investigator: field operations and data curation.",
      scholar: "https://scholar.google.co.in/citations?user=BYhrS54AAAAJ" },
    { inst: "sppu", name: "Dr Shantanu Ozarkar", short: "Co-investigator", title: "Department of Anthropology, SPPU, Pune", photo: "people/shantanu-ozarkar.webp",
      bio: "Biological anthropologist working on human variation in South Asia.",
      role: "Co-investigator: community selection and anthropological assessment.",
      scholar: "https://scholar.google.co.in/citations?user=-AAW5GMAAAAJ" },
    { inst: "sppu", name: "Dr Girish Tillu", short: "Co-investigator", title: "Department of Health Sciences, SPPU, Pune", photo: "people/girish-tillu.webp",
      bio: "Ayurveda physician-scientist bridging traditional knowledge and biomedical research.",
      role: "Co-investigator: Ayurvedic Prakriti assessment.",
      scholar: "https://scholar.google.co.in/citations?user=HBmR6mcAAAAJ" },
    { inst: "tdu", name: "Dr Subrahmanya Kumar Kukkupuni", short: "Co-investigator", title: "TDU, Bengaluru", photo: "people/subrahmanya-kumar-kukkupuni.webp",
      bio: "Works on Ayurvedic concepts of food and nutrition and on medicinal-plant science.",
      role: "Co-investigator: Prakriti assessment and traditional diets.",
      scholar: "https://scholar.google.com/citations?user=NNGdC9IAAAAJ" },
    { inst: "srm", name: "Dr John P. Mechenro", short: "Site co-ordinator, South zone", title: "SRM Institutes for Medical Science, Chennai", photo: "",
      bio: "Co-ordinated South-zone recruitment for IHMI at SRMIMS.",
      role: "Site co-ordinator, South zone." },
    { inst: "srm", name: "Dr B. S. Ramakrishna", short: "Site PI, South zone", title: "Gastroenterology, SRM Institutes for Medical Science, Chennai", photo: "people/b-s-ramakrishna.webp",
      bio: "Gastroenterologist and former head of Gastrointestinal Sciences at CMC Vellore, with long-standing work on gut microbes.",
      role: "Site Principal Investigator, South zone.",
      scholar: "https://scholar.google.com/citations?user=b9A0vHkAAAAJ" }
  ],

  // Consortium working groups (from the consortium author list)
  groups: [
    { name: "Project coordination and administration", members: "Anand Krishnan, B. S. Ramakrishna, Dhiraj Agarwal, Dhiraj Dhotre, Girish Tillu, Govind K. Makharia, John P. Mechenro, Mahima Gulbani, Omkar Godse, Sanjay Juvekar, Sarangthem Indira Devi, Shantanu Ozarkar, Shaunak Kulkarni†, Simmy Frankenstein, Subrahmanya Kumar Kukkupuni, Swapnil Bodkhe, Varun Shah, Vineet Ahuja, Yogesh Shouche" },
    { name: "Conceptualisation and project writing", members: "Abhijit Kulkarni, Dhiraj Dhotre, Sanjay Juvekar, Shantanu Ozarkar, Shreyas Kumbhare, Shrikant Bhute, Swapnil Bodkhe, Vilas Sinkar, Yogesh Shouche" },
    { name: "Ayurvedic Prakriti assessment", members: "Sanket V. Sharma, Sumit Salunke, Swapnil Bodkhe, Venkatesh Shankar" },
    { name: "Anthropological assessment", members: "Akanksha Choudhari, Chaitali Choudhari, Gauri Bhide, John P. Mechenro, L. Mohindro Singh, Mahima Gulbani, Ng. Ngashangva, Simmy Frankenstein, Swapnil Bodkhe, Vivek Pakhare, Y. Randhir Babu Singh" },
    { name: "Sampling", members: "Aditi Deshpande, Akanksha Choudhari, Ashwini Hagir, Chaitali Choudhari, Gauri Bhide, Ibohal Lai, John P. Mechenro, L. Mohindro Singh, Mahima Gulbani, Mitali Inamdar, Mohak Gujare, Ng. Ngashangva, Omkar Godse, Sanket V. Sharma, Shubham Gurav, Simmy Frankenstein, Sumit Salunke, Swapnil Bodkhe, Venkatesh Shankar, Vivek Pakhare, Y. Randhir Babu Singh" },
    { name: "Microbial isolation", members: "Ashwini Hagir, Mitali Inamdar, Namrata Jiya, Swapnil Bodkhe" },
    { name: "NGS sequencing", members: "Abhishek Gupta, Aditi Deshpande, Arinjay Gire, Ashwini Hagir, Mitali Inamdar, Mohak Gujare, Namrata Jiya, Shivang Bhanushali, Shubham Gurav, Swapnil Bodkhe" },
    { name: "Data curation", members: "Aditi Deshpande, Arinjay Gire, Chaitali Choudhari, Dhiraj Agarwal, Dhiraj Dhotre, Himangi Lubree, Mitali Inamdar, Prajakta Pakhale, Shantanu Ozarkar, Sonam Malik, Sukanya Dange, Swapnil Bodkhe, Varun Shah" },
    { name: "Data analysis", members: "Abhishek Gupta, Dattatray Mongad, Dhiraj Dhotre, Mitali Inamdar, Swapnil Bodkhe" },
    { name: "Biobanking", members: "Aditi Deshpande, Arinjay Gire, John P. Mechenro, Mitali Inamdar, Swapnil Bodkhe, Varun Shah" }
  ]
};
