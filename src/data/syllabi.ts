export interface SyllabusUnit {
  unit: string;
  title: string;
  topics: string[];
}

// REPLACE WITH FINAL SYLLABUS CONTENT
export const SYLLABI: Record<string, SyllabusUnit[]> = {
  'early-literacy': [
    { unit: 'Unit 1', title: 'Getting Started', topics: ['Letter recognition A–Z', 'Beginning consonant sounds', 'Short vowel sounds', 'Name writing & print awareness'] },
    { unit: 'Unit 2', title: 'Building Skills', topics: ['Sight words (pre-primer & primer)', 'Blending CVC words', 'Simple sentence reading', 'Handwriting & letter formation'] },
    { unit: 'Unit 3', title: 'Practice & Mastery', topics: ['Guided reading levels A–D', 'Story retelling & comprehension', 'Rhyming & word families', 'Listening & speaking confidence'] },
  ],
  'elementary-math': [
    { unit: 'Unit 1', title: 'Getting Started', topics: ['Counting to 100', 'Number recognition & writing', 'More / less & comparing', 'Patterns & sorting'] },
    { unit: 'Unit 2', title: 'Building Skills', topics: ['Addition within 20', 'Subtraction within 20', 'Place value (tens & ones)', 'Skip counting'] },
    { unit: 'Unit 3', title: 'Practice & Mastery', topics: ['Fractions as parts of a whole', 'Money & time basics', 'Word problems', 'Math games & fluency'] },
  ],
  'elementary-science': [
    { unit: 'Unit 1', title: 'Getting Started', topics: ['Living vs non-living things', 'Our five senses', 'Day, night & seasons', 'Safety in science'] },
    { unit: 'Unit 2', title: 'Building Skills', topics: ['Life cycles (plant & animal)', 'The water cycle', 'Solids, liquids & gases', 'Pushes & pulls'] },
    { unit: 'Unit 3', title: 'Practice & Mastery', topics: ['The solar system basics', 'Simple experiments & recording', 'Habitats & food chains', 'Science fair project'] },
  ],
  'elementary-social-studies': [
    { unit: 'Unit 1', title: 'Getting Started', topics: ['Myself & my family', 'Rules at home & school', 'Community helpers', 'Needs & wants'] },
    { unit: 'Unit 2', title: 'Building Skills', topics: ['Maps & globes basics', 'My neighborhood', 'World cultures & celebrations', 'Goods & services'] },
    { unit: 'Unit 3', title: 'Practice & Mastery', topics: ['Famous leaders & landmarks', 'Citizenship & helping others', 'Country symbols & holidays', 'Project: my community'] },
  ],
  'elementary-coding': [
    { unit: 'Unit 1', title: 'Getting Started', topics: ['What is a computer?', 'Sequencing & following steps', 'Patterns & loops', 'Directions & grid movement'] },
    { unit: 'Unit 2', title: 'Building Skills', topics: ['If/then conditional thinking', 'Block coding with Scratch Jr', 'Debugging simple programs', 'Events & triggers'] },
    { unit: 'Unit 3', title: 'Practice & Mastery', topics: ['Creating a simple story', 'Building a mini game', 'Pixel art & digital drawing', 'Sharing & presenting projects'] },
  ],
  'pre-algebra': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Integers & absolute value', 'Factors & multiples', 'Fraction operations', 'Decimal operations'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Ratios, proportions & percentages', 'Variables & expressions', 'One- & two-step equations', 'Order of operations & exponents'] },
    { unit: 'Unit 3', title: 'Applications & Review', topics: ['Coordinate graphing', 'Inequalities on a number line', 'Word problems & reasoning', 'Cumulative review'] },
  ],
  'middle-school-science': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Scientific method & lab safety', 'Measurement & data', 'States of matter', 'Cells: structure & function'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Forces & motion', 'Energy & heat', 'Atomic structure & periodic table', 'Human body systems'] },
    { unit: 'Unit 3', title: 'Applications & Review', topics: ['Ecosystems & environment', 'Earth & space science', 'Lab investigations', 'Cumulative review'] },
  ],
  'middle-school-english': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Parts of speech', 'Sentence structure & types', 'Punctuation & capitalization', 'Reading strategies'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Comprehension of fiction & non-fiction', 'Paragraph writing', 'Vocabulary in context', 'Figurative language'] },
    { unit: 'Unit 3', title: 'Applications & Review', topics: ['Narrative & creative writing', 'Analytical response writing', 'Speaking & presentation', 'Portfolio review'] },
  ],
  'middle-school-social-studies': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['World geography & map skills', 'Reading timelines', 'Types of maps', 'Culture & society basics'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Ancient Egypt', 'Ancient Greece', 'Ancient Rome', 'Introduction to government'] },
    { unit: 'Unit 3', title: 'Applications & Review', topics: ['World religions', 'Civic rights & responsibilities', 'Research & presentation', 'Cumulative project'] },
  ],
  'middle-school-cs': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Computational thinking', 'Algorithms & flowcharts', 'Binary & data', 'Inputs & outputs'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Block coding with Scratch', 'Loops & conditionals', 'Events & variables', 'Debugging techniques'] },
    { unit: 'Unit 3', title: 'Applications & Review', topics: ['Building a game', 'Animation project', 'Intro to text-based coding', 'Project showcase'] },
  ],
  'algebra-1': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Variables & expressions', 'Solving linear equations', 'Solving inequalities', 'Literal equations'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Graphing linear functions', 'Slope & rate of change', 'Systems of equations', 'Systems of inequalities'] },
    { unit: 'Unit 3', title: 'Advanced Topics & Exam Prep', topics: ['Polynomials & factoring', 'Quadratic equations', 'Exponents & rational expressions', 'Exam review'] },
  ],
  'geometry': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Points, lines, planes & angles', 'Segment & angle relationships', 'Logic & proof basics', 'Parallel lines'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Triangle congruence (SSS, SAS, ASA)', 'Similarity & proportions', 'Triangle inequalities', 'Polygons'] },
    { unit: 'Unit 3', title: 'Advanced Topics & Exam Prep', topics: ['Circles & arc measures', 'Coordinate geometry & transformations', 'Area, surface area & volume', 'Trig ratios & exam prep'] },
  ],
  'algebra-2': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Function families & transformations', 'Polynomial operations', 'Factoring techniques', 'Rational expressions'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Exponential & logarithmic functions', 'Radical equations', 'Sequences & series', 'Probability & statistics'] },
    { unit: 'Unit 3', title: 'Advanced Topics & Exam Prep', topics: ['Trigonometric functions & identities', 'Conic sections', 'Modeling & regression', 'Exam review'] },
  ],
  'pre-calculus': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Function analysis & transformations', 'Polynomial & rational functions', 'Exponential & log models', 'Composition & inverses'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Trigonometric functions & graphs', 'Trig identities & equations', 'Polar coordinates', 'Vectors & parametric equations'] },
    { unit: 'Unit 3', title: 'Advanced Topics & Exam Prep', topics: ['Sequences, series & sigma notation', 'Introduction to limits & continuity', 'Conic sections', 'AP readiness review'] },
  ],
  'calculus-ab': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Limits & continuity', 'Limit laws & squeeze theorem', 'Infinite limits & asymptotes', 'The derivative concept'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Derivative rules', 'Implicit differentiation', 'Related rates', 'Optimization'] },
    { unit: 'Unit 3', title: 'Advanced Topics & Exam Prep', topics: ['Riemann sums & integrals', 'Fundamental Theorem of Calculus', 'Applications of integrals', 'AP FRQ practice'] },
  ],
  'calculus-bc': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Advanced limits & L\'Hôpital\'s rule', 'Derivatives review', 'Parametric & vector derivatives', 'Implicit & inverse derivatives'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Advanced integration techniques', 'Differential equations & slope fields', 'Improper integrals', 'Infinite series'] },
    { unit: 'Unit 3', title: 'Advanced Topics & Exam Prep', topics: ['Taylor & Maclaurin series', 'Radius & interval of convergence', 'AP BC mock exams', 'FRQ strategies'] },
  ],
  'hs-physics': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Kinematics in 1D & 2D', 'Vectors', 'Newton\'s laws of motion', 'Friction & forces'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Work, energy & power', 'Momentum & collisions', 'Circular motion & gravitation', 'Electrostatics'] },
    { unit: 'Unit 3', title: 'Advanced Topics & Exam Prep', topics: ['Circuits & magnetism', 'Waves, optics & sound', 'Modern physics', 'AP / A-Level lab review'] },
  ],
  'hs-chemistry': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Atomic structure', 'Electron configuration', 'Periodic trends', 'Chemical bonding'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Molecular geometry & polarity', 'Stoichiometry & the mole', 'Gas laws', 'Thermochemistry'] },
    { unit: 'Unit 3', title: 'Advanced Topics & Exam Prep', topics: ['Reaction rates & kinetics', 'Acids, bases & equilibrium', 'Organic fundamentals', 'AP / IB lab review'] },
  ],
  'hs-biology': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Cell structure & organelles', 'Cell transport', 'Cellular respiration', 'Photosynthesis'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Cell cycle & mitosis', 'Genetics & heredity', 'DNA & protein synthesis', 'Evolution & natural selection'] },
    { unit: 'Unit 3', title: 'Advanced Topics & Exam Prep', topics: ['Human anatomy & physiology', 'Ecology & biodiversity', 'Biotechnology & ethics', 'AP / IB lab review'] },
  ],
  'hs-english': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Close reading strategies', 'Thesis & essay structure', 'Grammar & mechanics', 'Vocabulary building'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Analyzing fiction & drama', 'Rhetorical devices & persuasion', 'Argumentative writing', 'Research & citation'] },
    { unit: 'Unit 3', title: 'Advanced Topics & Exam Prep', topics: ['Poetry & prosody analysis', 'Comparative literature', 'College application essays', 'Exam & portfolio review'] },
  ],
  'sat-prep': [
    { unit: 'Unit 1', title: 'Diagnostic & Fundamentals', topics: ['Full diagnostic test', 'Score analysis & goal setting', 'Test structure & timing', 'Core grammar rules'] },
    { unit: 'Unit 2', title: 'Section Strategies & Drills', topics: ['Evidence-based reading strategies', 'Writing & language drills', 'Heart of Algebra', 'Problem Solving & Data Analysis'] },
    { unit: 'Unit 3', title: 'Mock Tests & Review', topics: ['Passport to Advanced Math', 'Time management tactics', 'Full-length mock tests', 'Mistake review & final strategy'] },
  ],
  'act-prep': [
    { unit: 'Unit 1', title: 'Diagnostic & Fundamentals', topics: ['Full diagnostic test', 'Score analysis & target setting', 'Test format & pacing', 'English grammar & rhetoric rules'] },
    { unit: 'Unit 2', title: 'Section Strategies & Drills', topics: ['Math: algebra through trigonometry', 'Reading comprehension & pacing', 'Science reasoning & data analysis', 'Optional essay strategies'] },
    { unit: 'Unit 3', title: 'Mock Tests & Review', topics: ['Timed section practice', 'Score plateau strategies', 'Full mock tests', 'Final review & test-day plan'] },
  ],
  'jee-mains': [
    { unit: 'Unit 1', title: 'Diagnostic & Fundamentals', topics: ['Diagnostic test & analysis', 'NCERT concept review', 'Mechanics fundamentals', 'Atomic structure basics'] },
    { unit: 'Unit 2', title: 'Section Strategies & Drills', topics: ['Physics: electricity & modern physics', 'Chemistry: physical & organic', 'Math: algebra & calculus', 'Speed-solving techniques'] },
    { unit: 'Unit 3', title: 'Mock Tests & Review', topics: ['Coordinate geometry & calculus drills', 'JEE pattern mock tests', 'Previous year papers', 'Weakness review & final strategy'] },
  ],
  'jee-advanced': [
    { unit: 'Unit 1', title: 'Diagnostic & Fundamentals', topics: ['Advanced diagnostic test', 'Strength & weakness mapping', 'Advanced mechanics', 'Organic reaction mechanisms'] },
    { unit: 'Unit 2', title: 'Section Strategies & Drills', topics: ['Electromagnetism & modern physics', 'Inorganic chemistry deep dive', 'Advanced calculus & algebra', 'Multi-concept linked problems'] },
    { unit: 'Unit 3', title: 'Mock Tests & Review', topics: ['Previous-year JEE Advanced papers', 'Time-pressure mock tests', 'Stress management & strategy', 'Final review'] },
  ],
  'mathematics': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Arithmetic & number sense', 'Pre-algebra essentials', 'Algebra fundamentals', 'Geometry basics'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Functions & graphing', 'Trigonometry', 'Calculus fundamentals', 'Statistics & probability'] },
    { unit: 'Unit 3', title: 'Applications & Advanced Topics', topics: ['Differential equations', 'Competition math enrichment', 'Real-world modeling', 'Exam preparation'] },
  ],
  'physics': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Kinematics & Newtonian dynamics', 'Vectors & motion', 'Energy & momentum', 'Circular motion & gravity'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Electrostatics & circuits', 'Magnetism & induction', 'Thermodynamics', 'Waves & optics'] },
    { unit: 'Unit 3', title: 'Applications & Advanced Topics', topics: ['Modern & quantum physics', 'Lab-based investigations', 'Problem-solving masterclass', 'Exam preparation'] },
  ],
  'chemistry': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Atomic theory & periodic trends', 'Chemical bonding', 'The mole & stoichiometry', 'Gas laws'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Thermochemistry & kinetics', 'Equilibrium & acids / bases', 'Electrochemistry', 'Organic reaction mechanisms'] },
    { unit: 'Unit 3', title: 'Applications & Advanced Topics', topics: ['Analytical chemistry', 'Inorganic chemistry', 'Lab techniques', 'Exam preparation'] },
  ],
  'biology': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Cell & molecular biology', 'Cellular processes', 'Genetics & heredity', 'Evolution basics'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Human anatomy & physiology', 'Ecology & ecosystems', 'Biotechnology', 'Scientific method & inquiry'] },
    { unit: 'Unit 3', title: 'Applications & Advanced Topics', topics: ['Bioethics & current research', 'Lab & field techniques', 'Research projects', 'Exam preparation'] },
  ],
  'english-literature': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Close reading & analysis', 'Essay structure', 'Grammar & style', 'Vocabulary building'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Poetry & prosody', 'Fiction & drama analysis', 'Rhetoric & argumentation', 'Research & citation'] },
    { unit: 'Unit 3', title: 'Applications & Advanced Topics', topics: ['Comparative & world literature', 'Creative writing workshops', 'Exam preparation', 'Portfolio development'] },
  ],
  'computer-science': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Programming in Python', 'Variables & control flow', 'Functions & scope', 'Data basics'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Data structures (lists, trees, graphs)', 'Algorithms & complexity', 'Object-oriented design', 'Web dev with HTML, CSS & React'] },
    { unit: 'Unit 3', title: 'Applications & Advanced Topics', topics: ['Project: build a web app', 'AP CS exam preparation', 'Interview problem-solving', 'Portfolio review'] },
  ],
  'social-studies-history': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Ancient & medieval world history', 'Reading primary sources', 'Timelines & chronology', 'Geography basics'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Modern history & revolutions', 'Government & political systems', 'Economics & trade', 'Historiography'] },
    { unit: 'Unit 3', title: 'Applications & Advanced Topics', topics: ['Research & essay writing', 'Source analysis & critique', 'Current events & geopolitics', 'Exam preparation'] },
  ],
  'foreign-languages': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Pronunciation & conversation basics', 'Greetings & introductions', 'Core vocabulary', 'Present-tense grammar'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Reading comprehension', 'Grammar & sentence structure', 'Listening & media comprehension', 'Writing & composition'] },
    { unit: 'Unit 3', title: 'Applications & Advanced Topics', topics: ['Cultural texts & media', 'Exam preparation (IB / AP / DELF / DELE)', 'Conversation fluency practice', 'Portfolio review'] },
  ],
  'art-design': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Drawing fundamentals', 'Color theory & composition', 'Mixed media exploration', 'Art history overview'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Digital design with Figma', 'Painting techniques', 'Critique & reflection', 'Portfolio development'] },
    { unit: 'Unit 3', title: 'Applications & Advanced Topics', topics: ['AP Art & Design portfolio prep', 'Digital illustration', 'Personal style & voice', 'Exhibition & presentation'] },
  ],
  'geography': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Physical geography & landforms', 'Climate & weather', 'Map skills', 'Human geography basics'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Population & migration', 'Environmental & resource geography', 'GIS basics', 'Geopolitics & globalization'] },
    { unit: 'Unit 3', title: 'Applications & Advanced Topics', topics: ['Fieldwork & data analysis', 'Case studies', 'Current environmental issues', 'Exam preparation'] },
  ],
  'economics-business': [
    { unit: 'Unit 1', title: 'Foundations', topics: ['Scarcity & economic systems', 'Supply & demand', 'GDP & growth', 'Basic accounting concepts'] },
    { unit: 'Unit 2', title: 'Core Concepts', topics: ['Microeconomics & market structures', 'Macroeconomics & fiscal policy', 'International trade', 'Business organization & strategy'] },
    { unit: 'Unit 3', title: 'Applications & Advanced Topics', topics: ['Marketing & operations', 'AP / IB Economics prep', 'Case studies', 'Exam preparation'] },
  ],
};

export function getSyllabus(slug: string): SyllabusUnit[] {
  return SYLLABI[slug] ?? [];
}
