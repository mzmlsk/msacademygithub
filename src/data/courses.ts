export interface Course {
  slug: string;
  name: string;
  description: string;
  tag: string;
  longDescription: string;
  overview: string;
  topics: string[];
}

export interface CourseGroup {
  id: string;
  label: string;
  blurb: string;
  courses: Course[];
}

export const COURSE_GROUPS: CourseGroup[] = [
  {
    id: 'grade-k-5',
    label: 'Kindergarten–Grade 5',
    blurb: 'Joyful, foundational learning that sparks curiosity in our youngest learners.',
    courses: [
      {
        slug: 'early-literacy', name: 'Early Literacy & Phonics', description: 'Letter sounds, sight words, and guided reading for confident readers.',
        tag: 'K–5 · English',
        longDescription: 'Early Literacy builds the phonics foundation and reading fluency every child needs. Through guided reading, sight-word practice, and playful storytelling, young learners develop the confidence to read independently and love books.', overview: 'Early Literacy & Phonics is designed for kindergarten and early elementary students who are just beginning their reading journey. The course covers letter-sound correspondence, phonemic awareness, sight-word recognition, and guided reading at levels A through D. Through playful, multi-sensory activities, children build the decoding skills and confidence needed to read independently. By the end, students can blend sounds into words, retell simple stories, and approach books with enthusiasm.',
        topics: ['Phonics and letter-sound recognition', 'Sight words and vocabulary building', 'Guided reading and comprehension', 'Sentence formation and early writing', 'Storytelling and listening skills'],
      },
      {
        slug: 'elementary-math', name: 'Elementary Math', description: 'Number sense, addition, and place value through hands-on learning.',
        tag: 'K–5 · Mathematics',
        longDescription: 'Elementary Math develops strong number sense and fluency with the four operations. Using visual models, manipulatives, and real-world problems, students build confidence and a positive relationship with math from the very start.', overview: 'Elementary Math is built for students in kindergarten through grade 5 who are developing foundational number sense and fluency with the four operations. The course covers counting, place value, addition and subtraction within 20, early multiplication and division, fractions as parts of a whole, and measurement. Using visual models, manipulatives, and real-world word problems, students develop both procedural fluency and conceptual understanding. This foundation is critical for success in pre-algebra and beyond.',
        topics: ['Counting, cardinality, and place value', 'Addition and subtraction fluency', 'Multiplication and division concepts', 'Fractions as parts of a whole', 'Measurement, time, and money', 'Word problems and reasoning'],
      },
      {
        slug: 'elementary-science', name: 'Elementary Science', description: 'Hands-on exploration of the natural world and simple experiments.',
        tag: 'K–5 · Science',
        longDescription: 'Elementary Science nurtures curiosity through hands-on exploration of the natural world. Students observe, question, and experiment while building the core vocabulary and habits of a young scientist.', overview: 'Elementary Science is designed for curious learners in kindergarten through grade 5 who are beginning to explore the natural world. The course introduces living things and life cycles, weather and seasons, properties of matter, forces and motion, and the solar system through hands-on experiments and observation. Students learn to ask questions, record data, and think like young scientists. It lays the groundwork for inquiry-based science in middle school.',
        topics: ['Living things and life cycles', 'Weather, seasons, and the water cycle', 'Properties of matter and simple experiments', 'Forces and motion in everyday life', 'The solar system and space', 'Observation, recording, and questioning'],
      },
      {
        slug: 'elementary-social-studies', name: 'Elementary Social Studies', description: 'Communities, geography, and cultures around the world.',
        tag: 'K–5 · Social Studies',
        longDescription: 'Elementary Social Studies introduces children to their community, country, and the wider world. Students explore maps, cultures, and basic civics while developing empathy and global awareness.', overview: 'Elementary Social Studies is designed for kindergarten through grade 5 students who are learning about their community and the wider world. The course covers families and communities, maps and geography, world cultures and celebrations, basic economics, and citizenship. Through stories, projects, and discussion, children develop empathy, global awareness, and a sense of civic responsibility. It builds the context young learners need to understand history and society at higher levels.',
        topics: ['My community and neighborhoods', 'Maps, globes, and basic geography', 'World cultures and celebrations', 'Needs, wants, and basic economics', 'Citizenship and helping others', 'Famous leaders and landmarks'],
      },
      {
        slug: 'elementary-coding', name: 'Beginner Coding & Logic', description: 'Screen-free coding games and early computational thinking.',
        tag: 'K–5 · Computer Science',
        longDescription: 'Beginner Coding introduces computational thinking through screen-free activities, puzzles, and age-appropriate block coding. Young learners develop problem-solving skills and logical reasoning while having fun.', overview: 'Beginner Coding & Logic is designed for kindergarten through grade 5 students who are new to computational thinking. The course uses screen-free activities, puzzles, and block-based coding in Scratch Jr to teach sequencing, patterns, loops, and conditional (if/then) thinking. Young learners develop problem-solving skills and logical reasoning while creating simple stories and games. No reading or typing proficiency is required, making it accessible to early learners.',
        topics: ['Sequencing and following steps', 'Patterns, loops, and repetition', 'Conditional thinking with if/then', 'Block-based coding with Scratch Jr', 'Debugging simple programs', 'Creating simple stories and games'],
      },
    ],
  },
  {
    id: 'grade-6-8',
    label: 'Grade 6–8',
    blurb: 'Foundational skills that set students up for high-school success.',
    courses: [
      {
        slug: 'pre-algebra', name: 'Pre-Algebra', description: 'Build core number sense and early algebraic thinking.',
        tag: 'Grade 6–8 · Mathematics',
        longDescription: 'Pre-Algebra lays the groundwork for all future math courses by strengthening number sense and introducing algebraic reasoning. Students learn to translate word problems into equations and build confidence with abstract thinking.', overview: 'Pre-Algebra is designed for students in grades 6 through 8 who are transitioning from arithmetic to algebraic reasoning. The course covers integers, factors and multiples, fraction and decimal operations, ratios and percentages, variables and expressions, and one- and two-step equations. Students learn to translate word problems into mathematical statements and build confidence with abstract thinking. It is the essential bridge to Algebra 1 and all higher-level math.',
        topics: ['Operations with integers & fractions', 'Ratios, proportions, and percentages', 'Variables and one-step equations', 'Introduction to coordinate graphing', 'Order of operations and exponents'],
      },
      {
        slug: 'middle-school-science', name: 'Middle School Science', description: 'Integrated physics, chemistry, and biology essentials.',
        tag: 'Grade 6–8 · Science',
        longDescription: 'An integrated science course that introduces students to the core ideas across physics, chemistry, and biology. Hands-on experiments and inquiry-based learning keep curiosity alive while building lab skills.', overview: 'Middle School Science is an integrated course for students in grades 6 through 8 covering the core ideas across physics, chemistry, and biology. Topics include the scientific method, forces and motion, energy, cells and organ systems, atomic structure, and ecosystems. Hands-on experiments and inquiry-based learning keep curiosity alive while building lab skills and data literacy. It prepares students for the rigour of high-school biology, chemistry, and physics.',
        topics: ['The scientific method and lab safety', 'Forces, motion, and energy basics', 'Cells, tissues, and organ systems', 'Atomic structure and the periodic table', 'Ecosystems and the environment'],
      },
      {
        slug: 'middle-school-english', name: 'Middle School English', description: 'Reading comprehension, grammar, and creative writing.',
        tag: 'Grade 6–8 · English',
        longDescription: 'This course strengthens reading comprehension and written expression through diverse texts and structured writing assignments. Students develop grammar fluency and learn to craft compelling narratives.', overview: 'Middle School English is designed for students in grades 6 through 8 who are strengthening their reading and writing skills. The course covers reading comprehension strategies, grammar and sentence structure, creative and narrative writing, analysis of fiction and non-fiction, and vocabulary building. Students learn to craft structured paragraphs and short analytical responses. It builds the communication foundation needed for high-school English and beyond.',
        topics: ['Reading comprehension strategies', 'Grammar, punctuation, and sentence structure', 'Creative and narrative writing', 'Analyzing fiction and non-fiction texts', 'Vocabulary building and spelling'],
      },
      {
        slug: 'middle-school-social-studies', name: 'Social Studies', description: 'World geography, civics, and ancient civilizations.',
        tag: 'Grade 6–8 · Social Studies',
        longDescription: 'Students explore world geography, ancient civilizations, and the foundations of civic life. The course builds map skills, historical thinking, and an understanding of global cultures.', overview: 'Middle School Social Studies is designed for students in grades 6 through 8 who are exploring world geography, ancient civilizations, and civic life. The course covers map skills, ancient Egypt, Greece, and Rome, introduction to government, cultural diversity, and research skills. Students develop historical thinking and source-analysis abilities through projects and presentations. It prepares them for high-school history and government courses.',
        topics: ['World geography and map skills', 'Ancient civilizations: Egypt, Greece, Rome', 'Introduction to government and civics', 'Cultural diversity and global awareness', 'Research and presentation skills'],
      },
      {
        slug: 'middle-school-cs', name: 'Intro to Computer Science', description: 'Block-based coding and problem-solving fundamentals.',
        tag: 'Grade 6–8 · Computer Science',
        longDescription: 'A beginner-friendly introduction to computational thinking using block-based coding platforms. Students build interactive projects while learning the logic that underpins all programming.', overview: 'Intro to Computer Science is a beginner-friendly course for students in grades 6 through 8 who are new to programming. Using block-based coding in Scratch, students learn computational thinking, algorithms, loops, conditionals, events, and debugging. They build interactive games and animations while developing the logical reasoning that underpins all programming. It is the ideal starting point before transitioning to text-based languages like Python.',
        topics: ['Computational thinking and algorithms', 'Block-based coding with Scratch', 'Loops, conditionals, and events', 'Debugging and problem-solving', 'Building simple games and animations'],
      },
    ],
  },
  {
    id: 'grade-9-12',
    label: 'Grade 9–12',
    blurb: 'Rigorous high-school courses aligned to IB, AP, and A-Level curricula.',
    courses: [
      {
        slug: 'algebra-1', name: 'Algebra 1', description: 'Equations, inequalities, and linear functions.',
        tag: 'Grade 9–12 · Mathematics',
        longDescription: 'Algebra 1 introduces students to formal algebraic reasoning, from solving equations to graphing linear functions. The course builds the foundation for all higher-level math and is aligned to AP, IB, and A-Level expectations.', overview: 'Algebra 1 is a foundational high-school math course for students in grades 9 through 12, aligned to AP, IB, and A-Level expectations. The course covers solving linear equations and inequalities, graphing linear functions, systems of equations, polynomials and factoring, quadratic equations, and rational expressions. Students develop the algebraic fluency that every subsequent math and science course depends on. It is the single most important prerequisite for Geometry, Algebra 2, and Pre-Calculus.',
        topics: ['Solving linear equations and inequalities', 'Graphing and analyzing linear functions', 'Systems of equations', 'Polynomials and factoring', 'Quadratic equations', 'Exponents and rational expressions'],
      },
      {
        slug: 'geometry', name: 'Geometry', description: 'Proofs, constructions, and coordinate geometry.',
        tag: 'Grade 9–12 · Mathematics',
        longDescription: 'Geometry develops logical reasoning through formal proofs and spatial thinking. Students explore the properties of shapes, transformations, and the relationship between algebra and geometry.', overview: 'Geometry is designed for high-school students in grades 9 through 12 who are developing logical reasoning and spatial thinking. The course covers points, lines, and angles, triangle congruence and similarity proofs, circles, coordinate geometry, transformations, area and volume, and an introduction to trigonometric ratios. Students learn to construct formal proofs and justify their reasoning. It is required for most standard and advanced diploma pathways.',
        topics: ['Points, lines, planes, and angles', 'Triangle congruence and similarity proofs', 'Circles and their properties', 'Coordinate geometry and transformations', 'Area, surface area, and volume', 'Introduction to trigonometric ratios'],
      },
      {
        slug: 'algebra-2', name: 'Algebra 2', description: 'Polynomials, exponentials, and trigonometric functions.',
        tag: 'Grade 9–12 · Mathematics',
        longDescription: 'Algebra 2 extends algebraic fluency to polynomial, exponential, logarithmic, and trigonometric functions. Students gain the skills needed for pre-calculus and standardized test success.', overview: 'Algebra 2 is an advanced high-school math course for students in grades 9 through 12 who have completed Algebra 1. The course extends algebraic fluency to polynomial, exponential, logarithmic, and trigonometric functions, along with sequences, series, and basic probability. Students gain the skills needed for Pre-Calculus and for the math sections of the SAT and ACT. It is a prerequisite for most college-level math and science coursework.',
        topics: ['Polynomial operations and theorems', 'Exponential and logarithmic functions', 'Rational and radical expressions', 'Trigonometric functions and identities', 'Sequences and series', 'Probability and statistics basics'],
      },
      {
        slug: 'pre-calculus', name: 'Pre-Calculus', description: 'Functions, sequences, and limits preparation.',
        tag: 'Grade 9–12 · Mathematics',
        longDescription: 'Pre-Calculus bridges Algebra 2 and Calculus by deepening function analysis and introducing limits. Students develop the conceptual maturity required for AP Calculus AB or BC.', overview: 'Pre-Calculus is designed for advanced high-school students in grades 10 through 12 who are preparing for AP Calculus AB or BC. The course deepens function analysis, covers trigonometry and polar coordinates, vectors and parametric equations, sequences and series, and introduces limits and continuity. Students develop the conceptual maturity and graphing fluency required for calculus. It is the final stepping stone before college-level calculus.',
        topics: ['Advanced function analysis and transformations', 'Trigonometry and polar coordinates', 'Vectors and parametric equations', 'Sequences, series, and sigma notation', 'Introduction to limits and continuity', 'Conic sections'],
      },
      {
        slug: 'calculus-ab', name: 'Calculus AB', description: 'Derivatives, integrals, and AP exam preparation.',
        tag: 'Grade 9–12 · Mathematics',
        longDescription: 'AP Calculus AB covers differential and integral calculus with a focus on conceptual understanding and real-world applications. The course is structured around the AP exam framework.', overview: 'AP Calculus AB is a college-level course for advanced high-school students covering differential and integral calculus. The course covers limits and continuity, derivative rules and applications, related rates and optimization, Riemann sums, the Fundamental Theorem of Calculus, and applications of integrals. The structure follows the AP exam framework, with regular free-response practice. Students who pass the AP exam can earn college credit at most universities.',
        topics: ['Limits and continuity', 'Derivative rules and applications', 'Related rates and optimization', 'Riemann sums and definite integrals', 'The Fundamental Theorem of Calculus', 'AP exam free-response strategies'],
      },
      {
        slug: 'calculus-bc', name: 'Calculus BC', description: 'Advanced integration, series, and parametric equations.',
        tag: 'Grade 9–12 · Mathematics',
        longDescription: 'AP Calculus BC extends AB content with advanced integration techniques, infinite series, and parametric functions. It is designed for students aiming for top scores and college credit.', overview: 'AP Calculus BC is an intensive college-level course for the most advanced high-school math students. It extends AB content with advanced integration techniques, differential equations, infinite series, Taylor and Maclaurin series, and parametric, vector, and polar calculus. The course is structured around the AP BC exam, with timed mock tests and FRQ strategies. It is designed for students aiming for top scores and maximum college credit.',
        topics: ['Advanced integration techniques', 'Differential equations and slope fields', 'Infinite series and convergence tests', 'Taylor and Maclaurin series', 'Parametric, vector, and polar calculus', 'AP BC exam preparation'],
      },
      {
        slug: 'hs-physics', name: 'High School Physics', description: 'Mechanics, electricity, and modern physics.',
        tag: 'Grade 9–12 · Physics',
        longDescription: 'A comprehensive physics course covering classical mechanics through modern physics, aligned to AP and A-Level standards. Students combine mathematical rigor with experimental investigation.', overview: 'High School Physics is a comprehensive course for students in grades 9 through 12, aligned to AP and A-Level standards. The course covers kinematics and Newtonian mechanics, work and energy, momentum, electricity and magnetism, waves and optics, and modern physics. Students combine mathematical rigour with experimental investigation through lab work. It prepares students for the AP Physics exams and for university-level engineering and science.',
        topics: ['Kinematics and Newtonian mechanics', 'Work, energy, and power', 'Momentum and collisions', 'Electricity and magnetism', 'Waves, optics, and sound', 'Modern physics: quantum and nuclear'],
      },
      {
        slug: 'hs-chemistry', name: 'High School Chemistry', description: 'Atomic structure, bonding, and reaction kinetics.',
        tag: 'Grade 9–12 · Chemistry',
        longDescription: 'High School Chemistry builds molecular-level understanding of matter, from atomic structure to reaction dynamics. Lab work reinforces theoretical concepts across AP and IB curricula.', overview: 'High School Chemistry is designed for students in grades 9 through 12 who are building molecular-level understanding of matter. The course covers atomic structure, electron configuration, chemical bonding, stoichiometry, gas laws, thermochemistry, kinetics, equilibrium, and organic fundamentals. Lab work reinforces theoretical concepts across AP and IB curricula. It is essential for students pursuing medicine, engineering, or the physical sciences.',
        topics: ['Atomic structure and electron configuration', 'Chemical bonding and molecular geometry', 'Stoichiometry and the mole concept', 'Thermodynamics and reaction rates', 'Acids, bases, and equilibrium', 'Organic chemistry fundamentals'],
      },
      {
        slug: 'hs-biology', name: 'High School Biology', description: 'Cell biology, genetics, and human physiology.',
        tag: 'Grade 9–12 · Biology',
        longDescription: 'Biology at the high-school level explores life from molecular to ecosystem scales. The course emphasizes scientific inquiry and is aligned to AP Biology and IB standards.', overview: 'High School Biology is designed for students in grades 9 through 12 who are exploring life from molecular to ecosystem scales. The course covers cell structure and processes, genetics and heredity, evolution, human anatomy and physiology, ecology, and biotechnology. Scientific inquiry and lab investigation are emphasized throughout, aligned to AP Biology and IB standards. It is a core requirement for most science diploma tracks and for pre-medical pathways.',
        topics: ['Cell structure and cellular processes', 'Genetics and heredity', 'Evolution and natural selection', 'Human anatomy and physiology', 'Ecology and biodiversity', 'Biotechnology and ethics'],
      },
      {
        slug: 'hs-english', name: 'High School English', description: 'Literary analysis, essay writing, and rhetoric.',
        tag: 'Grade 9–12 · English',
        longDescription: 'High School English develops critical reading and analytical writing across classic and contemporary texts. Students master argumentation, rhetoric, and the academic essay.', overview: 'High School English is designed for students in grades 9 through 12 who are developing critical reading and analytical writing skills. The course covers close reading of classic and contemporary texts, argumentative and analytical essays, rhetorical devices, research and citation, poetry and drama analysis, and college application writing. Students master the academic writing conventions expected at university level. It prepares students for AP English Literature and Language exams.',
        topics: ['Close reading and literary analysis', 'Argumentative and analytical essays', 'Rhetorical devices and persuasion', 'Research skills and citation', 'Poetry and drama analysis', 'College application writing'],
      },
    ],
  },
  {
    id: 'test-prep',
    label: 'Test Prep',
    blurb: 'Targeted prep for SAT, ACT, and competitive engineering exams.',
    courses: [
      {
        slug: 'sat-prep', name: 'SAT Prep', description: 'Evidence-based reading, writing, and math strategies.',
        tag: 'Test Prep · SAT',
        longDescription: 'SAT Prep equips students with the strategies and content mastery needed for every section of the digital SAT. Targeted practice builds speed, accuracy, and test-day confidence.', overview: 'SAT Prep is designed for high-school students in grades 10 through 12 who are preparing for the digital SAT. The course covers evidence-based reading strategies, writing and language conventions, Heart of Algebra, Problem Solving and Data Analysis, and Passport to Advanced Math. Students take a full diagnostic test, followed by targeted section drills and multiple full-length mock tests. The focus is on building speed, accuracy, and test-day confidence.',
        topics: ['Evidence-based reading strategies', 'Writing, language, and grammar rules', 'Heart of Algebra and Problem Solving', 'Passport to Advanced Math', 'Time management and test-day tactics', 'Full-length mock tests and review'],
      },
      {
        slug: 'act-prep', name: 'ACT Prep', description: 'English, math, reading, and science reasoning drills.',
        tag: 'Test Prep · ACT',
        longDescription: 'ACT Prep covers all four multiple-choice sections plus the optional writing test. Students learn pacing strategies and subject-specific techniques to maximize their composite score.', overview: 'ACT Prep is designed for high-school students in grades 10 through 12 who are preparing for the ACT. The course covers all four multiple-choice sections — English, Math, Reading, and Science — plus the optional Writing test. Students learn pacing strategies, subject-specific techniques, and score-plateau-breaking tactics through timed practice and full mock tests. The goal is to maximize the composite score through targeted, data-driven practice.',
        topics: ['English: grammar and rhetoric', 'Math: algebra through trigonometry', 'Reading: comprehension and pacing', 'Science: data analysis and reasoning', 'Optional essay writing strategies', 'Timed practice and score analysis'],
      },
      {
        slug: 'jee-mains', name: 'JEE Mains', description: 'Physics, chemistry, and math for the NTA JEE exam.',
        tag: 'Test Prep · JEE Mains',
        longDescription: 'JEE Mains preparation covers the full NTA syllabus across physics, chemistry, and mathematics. The focus is on conceptual clarity, numerical speed, and exam-pattern mastery.', overview: 'JEE Mains Prep is designed for students in grades 11 and 12 who are targeting the NTA JEE Main engineering entrance exam. The course covers the full syllabus across physics, chemistry, and mathematics, with a focus on conceptual clarity, numerical speed, and NCERT-focused building. Students work through JEE-pattern mock tests and previous-year papers. It is the essential first step toward NIT, IIIT, and JEE Advanced qualification.',
        topics: ['Mechanics, electricity, and modern physics', 'Physical, organic, and inorganic chemistry', 'Algebra, calculus, and coordinate geometry', 'NCERT-focused concept building', 'Speed-solving and time management', 'JEE Main pattern mock tests'],
      },
      {
        slug: 'jee-advanced', name: 'JEE Advanced', description: 'Advanced problem-solving for IIT admissions.',
        tag: 'Test Prep · JEE Advanced',
        longDescription: 'JEE Advanced is the gateway to the IITs and demands deep conceptual insight and multi-step problem-solving. This course targets the hardest problems across all three subjects.', overview: 'JEE Advanced Prep is designed for the most ambitious engineering aspirants who have qualified JEE Mains and are targeting IIT admission. The course covers advanced mechanics and electromagnetism, organic reaction mechanisms, inorganic chemistry deep dives, and advanced calculus and algebra. Students tackle multi-concept linked problems and previous-year JEE Advanced papers under time pressure. It demands deep conceptual insight and rigorous, exam-grade practice.',
        topics: ['Advanced mechanics and electromagnetism', 'Organic reaction mechanisms and inorganic chemistry', 'Advanced calculus and algebra', 'Multi-concept linked problems', 'Previous-year paper analysis', 'Stress management and exam strategy'],
      },
    ],
  },
  {
    id: 'by-subject',
    label: 'By Subject',
    blurb: 'Explore tutoring across every major academic discipline.',
    courses: [
      {
        slug: 'mathematics', name: 'Mathematics', description: 'From arithmetic to multivariable calculus.',
        tag: 'By Subject · Mathematics',
        longDescription: 'Comprehensive mathematics tutoring spanning elementary arithmetic through multivariable calculus. Sessions are tailored to each student\u2019s curriculum and pace.', overview: 'Mathematics tutoring is available for students of all grade levels, from elementary arithmetic through multivariable calculus. Sessions are tailored to each student\'s curriculum — whether CBSE, ICSE, IB, AP, or A-Level — and their individual pace. Tutors cover algebra, geometry, trigonometry, calculus, statistics, and competition math enrichment as needed. The flexible, one-on-one format means every lesson targets the student\'s specific gaps and goals.',
        topics: ['Arithmetic and number theory', 'Algebra and functions', 'Geometry and trigonometry', 'Calculus and differential equations', 'Statistics and probability', 'Competition math enrichment'],
      },
      {
        slug: 'physics', name: 'Physics', description: 'Classical mechanics through quantum theory.',
        tag: 'By Subject · Physics',
        longDescription: 'Physics tutoring from introductory mechanics to advanced quantum theory. Students develop strong problem-solving skills and deep conceptual intuition.', overview: 'Physics tutoring is available for students from middle-school introductory mechanics through advanced AP and university-level quantum theory. Sessions are tailored to the student\'s curriculum and focus on building strong problem-solving skills and deep conceptual intuition. Tutors cover kinematics, electromagnetism, thermodynamics, waves and optics, and modern physics. The one-on-one format allows detailed work through derivations, lab analysis, and exam preparation.',
        topics: ['Classical mechanics and Newtonian dynamics', 'Electromagnetism and circuits', 'Thermodynamics and statistical mechanics', 'Waves, optics, and modern physics', 'Quantum mechanics fundamentals', 'Experimental and lab-based physics'],
      },
      {
        slug: 'chemistry', name: 'Chemistry', description: 'Organic, inorganic, and physical chemistry.',
        tag: 'By Subject · Chemistry',
        longDescription: 'Chemistry tutoring across organic, inorganic, and physical chemistry. Lessons build molecular intuition and quantitative lab skills for any curriculum.', overview: 'Chemistry tutoring is available for students from middle-school fundamentals through advanced AP, IB, and A-Level chemistry. Sessions cover atomic theory, bonding, stoichiometry, thermodynamics, kinetics, equilibrium, electrochemistry, and organic reaction mechanisms. Tutors build molecular intuition and quantitative lab skills tailored to each student\'s curriculum. The one-on-one format is ideal for working through complex problem sets and lab reports.',
        topics: ['Atomic theory and periodic trends', 'Chemical bonding and molecular structure', 'Organic reaction mechanisms', 'Thermodynamics and chemical kinetics', 'Equilibrium and electrochemistry', 'Analytical chemistry techniques'],
      },
      {
        slug: 'biology', name: 'Biology', description: 'Molecular biology, ecology, and anatomy.',
        tag: 'By Subject · Biology',
        longDescription: 'Biology tutoring from cellular processes to ecosystem dynamics. Students gain a deep understanding of living systems and the scientific method.', overview: 'Biology tutoring is available for students from middle-school life science through AP Biology and IB Biology. Sessions cover cell and molecular biology, genetics, evolution, human anatomy and physiology, ecology, and biotechnology. Tutors emphasize scientific inquiry and help students master the vocabulary and concepts needed for exams. The one-on-one format allows detailed exploration of lab work, research projects, and bioethics discussions.',
        topics: ['Cell and molecular biology', 'Genetics and genomics', 'Human anatomy and physiology', 'Evolution and biodiversity', 'Ecology and environmental science', 'Biotechnology and bioethics'],
      },
      {
        slug: 'english-literature', name: 'English & Literature', description: 'Critical reading, poetry, and academic writing.',
        tag: 'By Subject · English',
        longDescription: 'English and Literature tutoring develops critical reading, analytical writing, and appreciation of literary craft across genres and time periods.', overview: 'English and Literature tutoring is available for students from middle school through AP and IB English. Sessions develop critical reading, analytical writing, and an appreciation of literary craft across genres and time periods. Tutors cover close reading, essay structure, poetry and prosody, comparative literature, rhetoric, and creative writing. The one-on-one format provides detailed feedback on essays and helps students build a writing portfolio.',
        topics: ['Close reading and textual analysis', 'Essay structure and academic writing', 'Poetry and prosody', 'World and comparative literature', 'Rhetoric and argumentation', 'Creative writing workshops'],
      },
      {
        slug: 'computer-science', name: 'Computer Science', description: 'Algorithms, data structures, and web development.',
        tag: 'By Subject · Computer Science',
        longDescription: 'Computer Science tutoring covers programming fundamentals through advanced algorithms and web development. Students build real projects while mastering theory.', overview: 'Computer Science tutoring is available for students from middle-school block coding through AP Computer Science and university-level algorithms. Sessions cover programming in Python and JavaScript, data structures, algorithms and complexity, web development, and object-oriented design. Students build real projects while mastering theory, with support for interview problem-solving. The one-on-one format allows personalized project guidance and exam preparation.',
        topics: ['Programming in Python and JavaScript', 'Data structures: arrays, lists, trees, graphs', 'Algorithms and complexity analysis', 'Web development with HTML, CSS, and React', 'Object-oriented design principles', 'AP Computer Science preparation'],
      },
      {
        slug: 'social-studies-history', name: 'Social Studies / History', description: 'World history, government, and economics.',
        tag: 'By Subject · Social Studies',
        longDescription: 'Social Studies and History tutoring spans ancient civilizations to modern geopolitics. Students develop historical reasoning and source-analysis skills.', overview: 'Social Studies and History tutoring is available for students from middle school through AP and IB History. Sessions span ancient civilizations, modern history and revolutions, government and political systems, economics, and historiography. Tutors develop historical reasoning, source-analysis skills, and research and essay-writing abilities. The one-on-one format is ideal for working through DBQs, research papers, and exam preparation.',
        topics: ['Ancient and medieval world history', 'Modern history and revolutions', 'Government and political systems', 'Economics and trade', 'Historiography and source analysis', 'Research and essay writing'],
      },
      {
        slug: 'foreign-languages', name: 'Foreign Languages', description: 'Spanish, French, Mandarin, and more.',
        tag: 'By Subject · Foreign Languages',
        longDescription: 'Foreign language tutoring builds speaking, listening, reading, and writing proficiency. Lessons are immersive and tailored to each student\u2019s target language and level.', overview: 'Foreign Language tutoring is available for students learning Spanish, French, Mandarin, and other major languages, from beginner through AP and IB level. Sessions build speaking, listening, reading, and writing proficiency through immersive, conversation-focused lessons. Tutors cover grammar, vocabulary, cultural texts, and media comprehension tailored to the student\'s target language. The one-on-one format is ideal for building fluency and preparing for exams like DELF, DELE, or AP.',
        topics: ['Conversation and pronunciation', 'Grammar and sentence structure', 'Reading comprehension and cultural texts', 'Writing and composition', 'Listening and media comprehension', 'Exam preparation (IB, AP, DELF, DELE)'],
      },
      {
        slug: 'art-design', name: 'Art & Design', description: 'Studio art, digital design, and art history.',
        tag: 'By Subject · Art & Design',
        longDescription: 'Art and Design tutoring nurtures creative expression across traditional studio media and digital tools. Students build portfolios for AP, IB, or art-school admissions.', overview: 'Art and Design tutoring is available for students from middle school through AP Art & Design and art-school portfolio preparation. Sessions cover drawing, painting, and mixed media, digital design with Figma and Adobe, art history, color theory, and portfolio development. Tutors provide critique and help students develop a personal style and voice. The one-on-one format is ideal for building a competitive AP or admissions portfolio.',
        topics: ['Drawing, painting, and mixed media', 'Digital design with Adobe and Figma', 'Art history and critical analysis', 'Portfolio development and critique', 'Color theory and composition', 'AP Art & Design portfolio prep'],
      },
      {
        slug: 'geography', name: 'Geography', description: 'Physical and human geography fundamentals.',
        tag: 'By Subject · Geography',
        longDescription: 'Geography tutoring covers physical processes, human-environment interactions, and spatial analysis. Students build map skills and global awareness.', overview: 'Geography tutoring is available for students from middle school through AP and IB Geography. Sessions cover physical geography and landforms, climate, human geography, population studies, GIS basics, geopolitics, and globalization. Tutors build map skills, data analysis abilities, and global awareness through case studies and fieldwork. The one-on-one format allows focused preparation for exams and research projects.',
        topics: ['Physical geography: landforms and climate', 'Human geography and population studies', 'Map skills and GIS basics', 'Environmental and resource geography', 'Geopolitics and globalization', 'Fieldwork and data analysis'],
      },
      {
        slug: 'economics-business', name: 'Economics & Business', description: 'Microeconomics, macroeconomics, and business studies.',
        tag: 'By Subject · Economics',
        longDescription: 'Economics and Business tutoring spans microeconomic theory to corporate strategy. Students learn to analyze markets and make data-driven decisions.', overview: 'Economics and Business tutoring is available for students from high school through AP, IB, and A-Level Economics and Business Studies. Sessions cover microeconomics, macroeconomics, international trade, business organization and strategy, marketing, and operations. Tutors help students analyze markets and make data-driven decisions through case studies and problem sets. The one-on-one format is ideal for exam preparation and real-world application.',
        topics: ['Microeconomics: supply, demand, and markets', 'Macroeconomics: GDP, inflation, and fiscal policy', 'International trade and finance', 'Business organization and strategy', 'Marketing and operations management', 'AP and IB Economics preparation'],
      },
    ],
  },
];

export const ALL_COURSES: Course[] = COURSE_GROUPS.flatMap((g) => g.courses);

export function getCourseBySlug(slug: string): Course | undefined {
  return ALL_COURSES.find((c) => c.slug === slug);
}
