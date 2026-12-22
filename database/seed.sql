-- CareerGuide TN Sample Course Data (Tamil Nadu 12th Groups)
-- Admin user is created via backend/seed_admin.py using secure password hashing.

USE careerguide_tn;

INSERT IGNORE INTO courses
  (name, code, category, degree_type, duration, eligible_groups, interests, avg_salary, career_opportunities, top_tn_colleges, description)
VALUES
  (
    'B.E. Computer Science and Engineering', 'BE-CSE', 'Engineering', 'Undergraduate', '4 Years',
    'Bio-Maths,Computer Science-Maths', 'Technology & Software,AI & Data Science,Research & Innovation',
    '₹5 - 18 LPA',
    'Software Engineer, Full-Stack Developer, AI/ML Engineer, Cloud Architect, Systems Engineer',
    'CEG Anna University, MIT Chennai, PSG Tech Coimbatore, NIT Trichy, SSN Chennai',
    'Covers algorithms, software engineering, databases, AI, and distributed systems with strong placement pathways via TNEA counselling.'
  ),
  (
    'B.Tech. Artificial Intelligence and Data Science', 'BT-AIDS', 'Engineering', 'Undergraduate', '4 Years',
    'Bio-Maths,Computer Science-Maths', 'AI & Data Science,Technology & Software,Research & Innovation',
    '₹6 - 20 LPA',
    'Data Scientist, ML Engineer, Business Intelligence Analyst, NLP Engineer, Data Engineer',
    'PSG Tech, SSN College of Engineering, CIT Coimbatore, Amrita Coimbatore, Kumaraguru College',
    'Specialized program blending machine learning, statistics, big data platforms, and real-world analytics projects.'
  ),
  (
    'B.E. Electronics and Communication Engineering', 'BE-ECE', 'Engineering', 'Undergraduate', '4 Years',
    'Bio-Maths,Computer Science-Maths', 'Core Engineering,Technology & Software,Research & Innovation',
    '₹4 - 12 LPA',
    'Embedded Engineer, VLSI Designer, Telecom Specialist, IoT Developer, Software Developer',
    'CEG Anna University, MIT Chennai, NIT Trichy, PSG Tech, Thiagarajar College of Engineering',
    'Focuses on digital electronics, communication networks, embedded systems, and chip design powering modern hardware.'
  ),
  (
    'B.E. Mechanical Engineering', 'BE-MECH', 'Engineering', 'Undergraduate', '4 Years',
    'Bio-Maths,Computer Science-Maths,Vocational', 'Core Engineering,Design & Architecture,Management & Business',
    '₹3.5 - 10 LPA',
    'Design Engineer, Automotive Engineer, CAD/CAM Specialist, Robotics Engineer, Manufacturing Lead',
    'CEG Anna University, PSG Tech, NIT Trichy, CIT Coimbatore, GCT Coimbatore',
    'Core engineering discipline covering thermodynamics, automotive systems, robotics, and industrial manufacturing.'
  ),
  (
    'B.E. Civil Engineering', 'BE-CIVIL', 'Engineering', 'Undergraduate', '4 Years',
    'Bio-Maths,Computer Science-Maths,Vocational', 'Core Engineering,Design & Architecture,Government & Civil Services',
    '₹3 - 8 LPA',
    'Structural Engineer, Urban Planner, Construction Manager, PWD/TNPSC Engineer, Site Engineer',
    'CEG Anna University, NIT Trichy, GCT Coimbatore, Thiagarajar College of Engineering',
    'Teaches structural design, surveying, geotechnics, and sustainable infrastructure for public and private sectors.'
  ),
  (
    'B.E. Biomedical Engineering', 'BE-BME', 'Engineering', 'Undergraduate', '4 Years',
    'Bio-Maths', 'Healthcare & Medicine,Core Engineering,Research & Innovation',
    '₹3.5 - 9 LPA',
    'Biomedical Engineer, Medical Device Designer, Clinical Engineer, Imaging Specialist',
    'CEG Anna University, PSG Tech, SSN Chennai, Rajalakshmi Engineering College',
    'Bridges biology and engineering to build diagnostic equipment, prosthetics, and healthcare technologies.'
  ),
  (
    'MBBS (Bachelor of Medicine and Surgery)', 'MED-MBBS', 'Medicine', 'Undergraduate', '5.5 Years',
    'Bio-Maths,Pure Science', 'Healthcare & Medicine,Research & Innovation,Social Service & Education',
    '₹6 - 18 LPA',
    'Medical Doctor, Surgeon, Specialist Physician, Hospital Consultant, Medical Researcher',
    'Madras Medical College, Stanley Medical College, CMC Vellore, Madurai Medical College, Kilpauk Medical College',
    'Premier clinical medical degree preparing licensed physicians via NEET UG and Tamil Nadu state medical counselling.'
  ),
  (
    'BDS (Bachelor of Dental Surgery)', 'MED-BDS', 'Medicine', 'Undergraduate', '5 Years',
    'Bio-Maths,Pure Science', 'Healthcare & Medicine,Research & Innovation',
    '₹3.5 - 10 LPA',
    'Dental Surgeon, Orthodontist, Oral Pathologist, Clinic Owner, Public Health Dentist',
    'Tamil Nadu Government Dental College, Saveetha Dental College, Sri Ramachandra Dental College',
    'Comprehensive training in dental science, oral surgery, and patient care admitted through NEET UG.'
  ),
  (
    'B.Pharm (Bachelor of Pharmacy)', 'PHARM-BPH', 'Healthcare', 'Undergraduate', '4 Years',
    'Bio-Maths,Pure Science', 'Healthcare & Medicine,Research & Innovation,Management & Business',
    '₹3 - 8 LPA',
    'Pharmacist, Drug Inspector, Clinical Research Associate, QA/QC Analyst, Medical Representative',
    'Madras Medical College, JSS College of Pharmacy Ooty, Sri Ramachandra University',
    'Focuses on pharmacology, drug formulation, clinical trials, and regulatory pharmacy careers.'
  ),
  (
    'B.Sc. Nursing', 'HLTH-NURS', 'Healthcare', 'Undergraduate', '4 Years',
    'Bio-Maths,Pure Science', 'Healthcare & Medicine,Social Service & Education',
    '₹3 - 7 LPA',
    'Registered Nurse, ICU Specialist, Nursing Superintendent, Community Health Officer, International Nurse',
    'Madras Medical College, CMC Vellore, Sri Ramachandra College of Nursing, PSG College of Nursing',
    'Clinical and compassionate healthcare training with strong demand in Tamil Nadu and abroad.'
  ),
  (
    'B.Sc. Biotechnology', 'SCI-BT', 'Science', 'Undergraduate', '3 Years',
    'Bio-Maths,Pure Science', 'Research & Innovation,Healthcare & Medicine,Environment & Agriculture',
    '₹3 - 8 LPA',
    'Biotech Analyst, Geneticist, Microbiologist, R&D Executive, Bioinformatics Specialist',
    'Loyola College, Madras Christian College, PSG College of Arts & Science, Bharathiar University',
    'Explores genetics, molecular biology, and industrial bioprocesses for pharma, research, and agritech.'
  ),
  (
    'B.Sc. Agriculture', 'AGR-BSC', 'Agriculture', 'Undergraduate', '4 Years',
    'Bio-Maths,Pure Science', 'Environment & Agriculture,Research & Innovation,Government & Civil Services',
    '₹3.5 - 8 LPA',
    'Agricultural Officer, Agronomist, Soil Scientist, Agri-Business Manager, Banking Agri-Officer',
    'TNAU Coimbatore, Agricultural College Madurai, Killikulam, Adhiparasakthi Agricultural College',
    'Hands-on crop science, soil health, sustainable farming, and agri-tech degree via TNAU counselling.'
  ),
  (
    'B.Sc. Computer Science', 'SCI-CS', 'Science', 'Undergraduate', '3 Years',
    'Bio-Maths,Computer Science-Maths', 'Technology & Software,AI & Data Science',
    '₹3 - 9 LPA',
    'Software Developer, Web Developer, QA Tester, System Administrator, Junior Data Analyst',
    'Loyola College, Madras Christian College, Stella Maris, PSG CAS, St. Joseph''s Trichy',
    'Strong foundation in programming, operating systems, web development, and databases with easy entry to MCA/IT.'
  ),
  (
    'BCA (Bachelor of Computer Applications)', 'CA-BCA', 'Computer Applications', 'Undergraduate', '3 Years',
    'Bio-Maths,Computer Science-Maths,Commerce-Computer,Commerce-Accountancy,Vocational', 'Technology & Software,Design & Architecture,Management & Business',
    '₹3 - 8 LPA',
    'Frontend Developer, Mobile App Developer, UI/UX Developer, IT Support Analyst, Full-Stack Trainee',
    'Loyola College, Madras Christian College, SRM, VIT, PSG College of Arts & Science',
    'Industry-oriented application development program welcoming both maths and commerce students.'
  ),
  (
    'B.Arch (Bachelor of Architecture)', 'ARCH-B', 'Design & Architecture', 'Undergraduate', '5 Years',
    'Bio-Maths,Computer Science-Maths', 'Design & Architecture,Core Engineering',
    '₹4 - 12 LPA',
    'Architect, Urban Designer, Landscape Architect, Interior Architect, Sustainable Design Consultant',
    'SAP Anna University, NIT Trichy, Thiagarajar College of Engineering, SRM School of Architecture',
    'Combines architectural engineering, aesthetics, CAD studio work, and urban planning via NATA/JEE.'
  ),
  (
    'B.Des (Bachelor of Design)', 'DES-BD', 'Design & Architecture', 'Undergraduate', '4 Years',
    'Bio-Maths,Computer Science-Maths,Commerce-Accountancy,Commerce-Computer,Arts & Humanities,Vocational', 'Design & Architecture,Media & Communication,Technology & Software',
    '₹4 - 14 LPA',
    'UI/UX Designer, Product Designer, Graphic Designer, Fashion Designer, Game Artist',
    'NIFT Chennai, IIT Madras (DoD), Anna University, UID, Srishti',
    'Creative studio program covering user experience, visual storytelling, fashion, and industrial product design.'
  ),
  (
    'B.Com (General)', 'COM-GEN', 'Commerce', 'Undergraduate', '3 Years',
    'Commerce-Accountancy,Commerce-Computer,Bio-Maths,Computer Science-Maths', 'Finance & Accounting,Management & Business,Law & Governance',
    '₹3 - 8 LPA',
    'Accountant, Tax Consultant, Auditor, Financial Analyst, Banking Officer, CA/CMA Aspirant',
    'Loyola College, Madras Christian College, Stella Maris, Vivekananda College, PSG CAS',
    'Classic commerce degree ideal for banking, corporate finance, taxation, CA, CS, and CMA tracks.'
  ),
  (
    'B.Com Accounting and Finance', 'COM-AF', 'Commerce', 'Undergraduate', '3 Years',
    'Commerce-Accountancy,Commerce-Computer', 'Finance & Accounting,Management & Business',
    '₹3.5 - 10 LPA',
    'Chartered Accountant Track, Investment Analyst, Corporate Controller, Audit Associate',
    'Loyola College, MOP Vaishnav, Stella Maris, DG Vaishnav, PSG College of Arts & Science',
    'Specialized curriculum aligned with IFRS, corporate taxation, financial markets, and audit practice.'
  ),
  (
    'BBA (Bachelor of Business Administration)', 'MGT-BBA', 'Management', 'Undergraduate', '3 Years',
    'Commerce-Accountancy,Commerce-Computer,Bio-Maths,Computer Science-Maths,Arts & Humanities,Vocational', 'Management & Business,Finance & Accounting,Media & Communication',
    '₹3 - 9 LPA',
    'Business Analyst, Marketing Executive, HR Coordinator, Operations Manager, Entrepreneur',
    'Loyola College, Madras Christian College, LIBA Pathway Colleges, PSG CAS, SSN School of Management',
    'Builds leadership, marketing, HR, and entrepreneurial skills as a strong springboard for MBA.'
  ),
  (
    'B.Com Computer Applications', 'COM-CA', 'Commerce', 'Undergraduate', '3 Years',
    'Commerce-Computer,Commerce-Accountancy,Computer Science-Maths', 'Finance & Accounting,Technology & Software,Management & Business',
    '₹3 - 8 LPA',
    'ERP Consultant, Tally/Accounting Software Specialist, Business Analyst, FinTech Associate',
    'PSG College of Arts & Science, Loyola College, Bishop Heber Trichy, St. Joseph''s Trichy',
    'Blends accounting fundamentals with programming, database management, and enterprise software tools.'
  ),
  (
    'B.A. B.L. / B.B.A. LL.B. (Integrated Law)', 'LAW-LLB', 'Law', 'Undergraduate', '5 Years',
    'Arts & Humanities,Commerce-Accountancy,Commerce-Computer,Bio-Maths,Computer Science-Maths,Pure Science', 'Law & Governance,Government & Civil Services,Social Service & Education',
    '₹4 - 14 LPA',
    'Advocate, Corporate Lawyer, Legal Advisor, Judicial Services Aspirant, Policy Analyst',
    'Tamil Nadu Dr. Ambedkar Law University, School of Excellence in Law Chennai, Government Law Colleges',
    'Integrated law degree covering constitutional, corporate, criminal, and cyber law with moot court training.'
  ),
  (
    'B.A. Economics', 'ART-ECO', 'Arts & Humanities', 'Undergraduate', '3 Years',
    'Arts & Humanities,Commerce-Accountancy,Commerce-Computer,Bio-Maths,Computer Science-Maths', 'Finance & Accounting,Government & Civil Services,Research & Innovation',
    '₹3.5 - 10 LPA',
    'Economist, Policy Researcher, UPSC/TNPSC Civil Servant, Banking Analyst, Data Economist',
    'Presidency College Chennai, Loyola College, Madras Christian College, Stella Maris, Ethiraj College',
    'Quantitative and policy-focused program suited for economic research, finance, and civil service exams.'
  ),
  (
    'B.A. Journalism and Mass Communication', 'ART-JMC', 'Media', 'Undergraduate', '3 Years',
    'Arts & Humanities,Commerce-Accountancy,Commerce-Computer,Pure Science,Vocational,Bio-Maths,Computer Science-Maths', 'Media & Communication,Design & Architecture,Social Service & Education',
    '₹3 - 8 LPA',
    'Journalist, Content Strategist, Digital Marketer, Broadcast Producer, PR Specialist',
    'MOP Vaishnav College, Loyola College, Madras Christian College, Ethiraj College',
    'Covers reporting, digital media, filmmaking, advertising, and public relations with studio practice.'
  ),
  (
    'B.Sc. Visual Communication', 'MED-VIS', 'Media', 'Undergraduate', '3 Years',
    'Arts & Humanities,Commerce-Accountancy,Commerce-Computer,Bio-Maths,Computer Science-Maths,Pure Science,Vocational', 'Media & Communication,Design & Architecture,Technology & Software',
    '₹3 - 9 LPA',
    'Graphic Designer, Cinematographer, Video Editor, Animator, Creative Director',
    'Loyola College, Madras Christian College, SRM, MOP Vaishnav, PSG CAS',
    'Creative multimedia degree covering photography, animation, graphic design, and film production.'
  );
