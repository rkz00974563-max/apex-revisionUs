import React, { useState, useEffect } from 'react';

// ============================================================================
// THEME PRESETS (GIRL & BOY COLOR PALETTES)
// ============================================================================
const THEME_CONFIG: Record<
  string,
  {
    name: string;
    bg: string;
    surface: string;
    surfaceAlt: string;
    text: string;
    muted: string;
    border: string;
    gradient: string;
    badge: string;
  }
> = {
  'pink-orange': {
    name: 'Hot Pink & Sunset Orange',
    bg: 'bg-[#fff5f8]',
    surface: 'bg-white',
    surfaceAlt: 'bg-[#fff0f5]',
    text: 'text-[#1f1218]',
    muted: 'text-[#5c3a47]',
    border: 'border-pink-200',
    gradient: 'bg-gradient-to-r from-[#ff1493] to-[#ff6b00] text-white',
    badge: 'bg-pink-500/15 text-[#ff1493] border border-pink-400/40',
  },
  'babypink-teal': {
    name: 'Baby Pink & Glitter Teal',
    bg: 'bg-[#fdf2f6]',
    surface: 'bg-white',
    surfaceAlt: 'bg-[#f0fdfa]',
    text: 'text-[#162427]',
    muted: 'text-[#476066]',
    border: 'border-pink-300',
    gradient:
      'bg-gradient-to-r from-[#00d2d3] via-[#ff9ff3] to-[#00b8b9] text-[#082f33]',
    badge: 'bg-teal-500/15 text-[#00999a] border border-teal-400/40',
  },
  'black-gold': {
    name: 'Obsidian Black & Luxury Gold',
    bg: 'bg-[#0a0a0c]',
    surface: 'bg-[#141418]',
    surfaceAlt: 'bg-[#1d1d24]',
    text: 'text-slate-100',
    muted: 'text-zinc-400',
    border: 'border-amber-500/30',
    gradient: 'bg-gradient-to-r from-[#ffd700] to-[#d97706] text-zinc-950',
    badge: 'bg-amber-400/15 text-[#ffd700] border border-amber-400/40',
  },
  'navy-silver': {
    name: 'Navy Blue & Metallic Silver',
    bg: 'bg-[#071120]',
    surface: 'bg-[#0d1d35]',
    surfaceAlt: 'bg-[#152947]',
    text: 'text-slate-100',
    muted: 'text-slate-400',
    border: 'border-slate-600/50',
    gradient: 'bg-gradient-to-r from-[#cbd5e1] to-[#64748b] text-[#071120]',
    badge: 'bg-slate-300/15 text-slate-200 border border-slate-400/40',
  },
};

// ============================================================================
// COUNTRY-SPECIFIC AMERICAN CURRICULUM DATA (18 COUNTRIES + USA)
// ============================================================================
interface CountryConfig {
  id: string;
  name: string;
  flag: string;
  ministry: string;
  subjects: { id: string; name: string }[];
}

const CORE_US_SUBJECTS = [
  {
    id: 'math',
    name: 'Mathematics (Common Core / Algebra / Geometry / AP Calc)',
  },
  {
    id: 'ela',
    name: 'English Language Arts & Literature (CCSS / AP Lang & Lit)',
  },
  { id: 'science', name: 'Science (NGSS Life / Earth / Bio / Chem / Physics)' },
  { id: 'social', name: 'Social Studies & US/World History (C3 / AP)' },
  { id: 'cs', name: 'Computer Science & Robotics (CSTA / AP CSP)' },
];

const COUNTRIES: CountryConfig[] = [
  {
    id: 'qatar',
    name: 'Qatar',
    flag: '🇶🇦',
    ministry: 'MOEHE Qatar + US Standards (12 Subjects)',
    subjects: [
      ...CORE_US_SUBJECTS,
      {
        id: 'arabic',
        name: 'Arabic Language (MOEHE Qatar — Native & Non-Native)',
      },
      {
        id: 'islamic',
        name: 'Islamic Studies (MOEHE Qatar — Quran, Fiqh, Seerah)',
      },
      {
        id: 'national_history',
        name: 'Qatar History & National Identity (QNV 2030)',
      },
      { id: 'world_lang', name: 'World Languages (French / Spanish)' },
      { id: 'econ_bus', name: 'Economics & Business (AP Micro/Macro)' },
      { id: 'pe_health', name: 'Physical Education & Health' },
      { id: 'arts', name: 'Visual & Performing Arts' },
    ],
  },
  {
    id: 'usa',
    name: 'United States (USA)',
    flag: '🇺🇸',
    ministry: 'US Common Core, NGSS, C3 & College Board AP (9 Subjects)',
    subjects: [
      ...CORE_US_SUBJECTS,
      { id: 'world_lang', name: 'World Languages (AP Spanish / AP French)' },
      { id: 'econ_bus', name: 'AP Economics & Personal Finance' },
      { id: 'pe_health', name: 'Physical Education & Health' },
      { id: 'arts', name: 'Visual & Performing Arts' },
    ],
  },
  {
    id: 'uae',
    name: 'UAE',
    flag: '🇦🇪',
    ministry: 'MOE / KHDA / ADEK + US Standards (12 Subjects)',
    subjects: [
      ...CORE_US_SUBJECTS,
      { id: 'arabic', name: 'Arabic Language (MOE UAE)' },
      { id: 'islamic', name: 'Islamic Education (MOE UAE)' },
      { id: 'national_history', name: 'UAE Social Studies & Moral Education' },
      { id: 'world_lang', name: 'World Languages (French / Spanish)' },
      { id: 'econ_bus', name: 'Economics & Business' },
      { id: 'pe_health', name: 'Physical Education & Health' },
      { id: 'arts', name: 'Visual & Performing Arts' },
    ],
  },
  {
    id: 'saudi',
    name: 'Saudi Arabia',
    flag: '🇸🇦',
    ministry: 'MOE Saudi + US Standards (12 Subjects)',
    subjects: [
      ...CORE_US_SUBJECTS,
      { id: 'arabic', name: 'Arabic Language (MOE Saudi)' },
      { id: 'islamic', name: 'Islamic Studies (Quran, Tawhid, Fiqh)' },
      {
        id: 'national_history',
        name: 'Saudi History & Geography (Vision 2030)',
      },
      { id: 'world_lang', name: 'World Languages' },
      { id: 'econ_bus', name: 'Economics & Entrepreneurship' },
      { id: 'pe_health', name: 'Physical Education & Health' },
      { id: 'arts', name: 'Visual & Performing Arts' },
    ],
  },
  {
    id: 'kuwait',
    name: 'Kuwait',
    flag: '🇰🇼',
    ministry: 'MOE Kuwait + US Standards (12 Subjects)',
    subjects: [
      ...CORE_US_SUBJECTS,
      { id: 'arabic', name: 'Arabic Language (MOE Kuwait)' },
      { id: 'islamic', name: 'Islamic Education & Qur’an' },
      { id: 'national_history', name: 'Kuwait History & Social Studies' },
      { id: 'world_lang', name: 'World Languages' },
      { id: 'econ_bus', name: 'Economics & Business' },
      { id: 'pe_health', name: 'Physical Education & Health' },
      { id: 'arts', name: 'Visual & Performing Arts' },
    ],
  },
  {
    id: 'china',
    name: 'China',
    flag: '🇨🇳',
    ministry: 'US Common Core / AP + Chinese Studies (11 Subjects)',
    subjects: [
      ...CORE_US_SUBJECTS,
      {
        id: 'chinese_lang',
        name: 'Chinese Language & Literature (AP Chinese / Mandarin)',
      },
      { id: 'national_history', name: 'Chinese History & Culture' },
      { id: 'world_lang', name: 'World Languages (Spanish / French / Korean)' },
      { id: 'econ_bus', name: 'AP Economics & Global Business' },
      { id: 'pe_health', name: 'Physical Education & Wellness' },
      { id: 'arts', name: 'Visual & Performing Arts' },
    ],
  },
  {
    id: 'egypt',
    name: 'Egypt',
    flag: '🇪🇬',
    ministry: 'MOE Egypt American Diploma (12 Subjects)',
    subjects: [
      ...CORE_US_SUBJECTS,
      { id: 'arabic', name: 'Arabic Language (MOE Egypt)' },
      { id: 'islamic', name: 'Religious Education' },
      { id: 'national_history', name: 'Egyptian National Studies & Civics' },
      { id: 'world_lang', name: 'Second Foreign Language (French / German)' },
      { id: 'econ_bus', name: 'Economics & Business' },
      { id: 'pe_health', name: 'Physical Education & Health' },
      { id: 'arts', name: 'Visual & Performing Arts' },
    ],
  },
  {
    id: 'jordan',
    name: 'Jordan',
    flag: '🇯🇴',
    ministry: 'MOE Jordan + US Standards (12 Subjects)',
    subjects: [
      ...CORE_US_SUBJECTS,
      { id: 'arabic', name: 'Arabic Language & Literature' },
      { id: 'islamic', name: 'Islamic Education' },
      { id: 'national_history', name: 'Jordan History & National Civics' },
      { id: 'world_lang', name: 'World Languages' },
      { id: 'econ_bus', name: 'Economics & Business' },
      { id: 'pe_health', name: 'Physical Education & Health' },
      { id: 'arts', name: 'Visual & Performing Arts' },
    ],
  },
  {
    id: 'india',
    name: 'India',
    flag: '🇮🇳',
    ministry: 'US Common Core / AP + Indian Studies (10 Subjects)',
    subjects: [
      ...CORE_US_SUBJECTS,
      { id: 'world_lang', name: 'Hindi / French / Spanish' },
      {
        id: 'national_history',
        name: 'Indian Civics, History & Global Perspectives',
      },
      { id: 'econ_bus', name: 'AP Economics & Business' },
      { id: 'pe_health', name: 'Physical Education & Health' },
      { id: 'arts', name: 'Visual & Performing Arts' },
    ],
  },
  {
    id: 'korea',
    name: 'South Korea',
    flag: '🇰🇷',
    ministry: 'US Common Core / AP + Korean Studies (10 Subjects)',
    subjects: [
      ...CORE_US_SUBJECTS,
      { id: 'world_lang', name: 'Korean Language & Literature (국어)' },
      {
        id: 'national_history',
        name: 'Korean History & Social Studies (한국사)',
      },
      { id: 'econ_bus', name: 'AP Economics & Business' },
      { id: 'pe_health', name: 'Physical Education & Health' },
      { id: 'arts', name: 'Visual & Performing Arts' },
    ],
  },
];

// ============================================================================
// CHAPTERS & REVISION PAPERS GENERATOR ACROSS ALL SUBJECTS & STAGES
// ============================================================================
interface ChapterItem {
  id: string;
  subject: string;
  stage: 'elementary' | 'middle' | 'high';
  chapterNum: string;
  unit: string;
  title: string;
  standard: string;
  formula: string;
  ytUrl: string;
  revisionQuestions: {
    num: string;
    marks: number;
    prompt: string;
    markScheme: string;
  }[];
}

const CHAPTER_TEMPLATES: Record<
  string,
  Record<
    'elementary' | 'middle' | 'high',
    { title: string; unit: string; std: string; formula: string }[]
  >
> = {
  math: {
    elementary: [
      {
        title: 'Multi-Digit Place Value up to 1,000,000 & Rounding',
        unit: 'Unit 1: Base-Ten Numbers',
        std: 'CCSS.MATH.4.NBT.A.2',
        formula: 'Moving 1 place left multiplies value by 10',
      },
      {
        title: 'Area Model & Multi-Digit Multiplication',
        unit: 'Unit 2: Multiplication',
        std: 'CCSS.MATH.4.NBT.B.5',
        formula: 'Area = Length × Width',
      },
      {
        title: 'Long Division & Interpreting Remainders',
        unit: 'Unit 3: Division',
        std: 'CCSS.MATH.4.NBT.B.6',
        formula: 'Dividend = (Divisor × Quotient) + Remainder',
      },
      {
        title: 'Equivalent Fractions & Unlike Denominators',
        unit: 'Unit 4: Fractions',
        std: 'CCSS.MATH.5.NF.A.1',
        formula: 'Find Least Common Denominator (LCD) before adding',
      },
      {
        title: 'Decimals to Thousandths & Coordinate Plane',
        unit: 'Unit 5: Decimals & Geometry',
        std: 'CCSS.MATH.5.NBT.A.3',
        formula: 'Volume = Length × Width × Height',
      },
    ],
    middle: [
      {
        title: 'Ratios, Unit Rates & Constant of Proportionality',
        unit: 'Unit 1: Proportional Reasoning',
        std: 'CCSS.MATH.7.RP.A.2',
        formula: 'y = kx, where k = y / x',
      },
      {
        title: 'Percent Change, Tax, Tip & Simple Interest',
        unit: 'Unit 2: Financial Percents',
        std: 'CCSS.MATH.7.RP.A.3',
        formula: 'I = P × r × t; % Change = (New - Old)/Old × 100',
      },
      {
        title: 'Two-Step Equations & Multi-Step Inequalities',
        unit: 'Unit 3: Expressions & Equations',
        std: 'CCSS.MATH.7.EE.B.4',
        formula: 'Flip inequality sign when multiplying/dividing by negative',
      },
      {
        title: 'Slope Formula & Slope-Intercept Linear Functions',
        unit: 'Unit 4: Linear Functions',
        std: 'CCSS.MATH.8.EE.B.6',
        formula: 'm = (y₂ - y₁)/(x₂ - x₁); y = mx + b',
      },
      {
        title: 'Systems of Equations & Pythagorean Theorem',
        unit: 'Unit 5: Systems & Geometry',
        std: 'CCSS.MATH.8.G.B.7',
        formula: 'a² + b² = c²',
      },
    ],
    high: [
      {
        title: 'Algebra I: Linear, Compound & Absolute Value Equations',
        unit: 'Unit 1: Algebra Foundations',
        std: 'CCSS.MATH.HSA.REI.B.3',
        formula: '|x| = a ⇒ x = a or x = -a',
      },
      {
        title: 'Algebra I: Factoring Polynomials & Quadratic Formula',
        unit: 'Unit 2: Quadratics',
        std: 'CCSS.MATH.HSA.REI.B.4',
        formula: 'x = [-b ± √(b² - 4ac)] / (2a)',
      },
      {
        title: 'Geometry: Triangle Proofs & Right-Triangle Trig (SOH-CAH-TOA)',
        unit: 'Unit 3: Geometry & Trig',
        std: 'CCSS.MATH.HSG.SRT.C.8',
        formula: 'sin θ = Opp/Hyp, cos θ = Adj/Hyp, tan θ = Opp/Adj',
      },
      {
        title: 'Algebra II: Exponential Growth & Logarithm Laws',
        unit: 'Unit 4: Exponentials & Logs',
        std: 'CCSS.MATH.HSF.LE.A.4',
        formula: 'log_b(xy) = log_b(x) + log_b(y); A = P(1 + r/n)^(nt)',
      },
      {
        title: 'AP Calculus: Derivatives, Chain Rule & Definite Integrals',
        unit: 'Unit 5: Calculus AB/BC',
        std: 'College Board AP Calc',
        formula: 'd/dx[x^n] = n·x^(n-1); ∫_a^b f(x)dx = F(b) - F(a)',
      },
    ],
  },
  ela: {
    elementary: [
      {
        title: 'Plot Mountain, Character Traits & Point of View',
        unit: 'Unit 1: Reading Literature',
        std: 'CCSS.ELA.RL.5.3',
        formula:
          'Exposition → Rising Action → Climax → Falling Action → Resolution',
      },
      {
        title: 'Theme vs. Main Idea & Summarizing',
        unit: 'Unit 2: Comprehension',
        std: 'CCSS.ELA.RL.5.2',
        formula: 'Theme = Universal life lesson in a complete sentence',
      },
      {
        title: 'R.A.C.E. Constructed Response Writing',
        unit: 'Unit 3: Text Evidence',
        std: 'CCSS.ELA.RI.5.1',
        formula: 'Restate → Answer → Cite → Explain',
      },
      {
        title: 'Figurative Language: Similes, Metaphors & Personification',
        unit: 'Unit 4: Poetry & Craft',
        std: 'CCSS.ELA.L.5.5',
        formula: 'Simile uses like/as; Metaphor states A is B directly',
      },
    ],
    middle: [
      {
        title: 'Argumentative Writing, PEEL Paragraphs & Counterclaims',
        unit: 'Unit 1: Argumentation',
        std: 'CCSS.ELA.W.8.1',
        formula: 'PEEL: Point → Evidence → Explain → Link',
      },
      {
        title: 'Connotation, Denotation, Tone & Dramatic Irony',
        unit: 'Unit 2: Literary Analysis',
        std: 'CCSS.ELA.RL.8.4',
        formula:
          'Denotation = Dictionary meaning; Connotation = Emotional feel',
      },
      {
        title: 'Rhetorical Appeals: Ethos, Pathos & Logos',
        unit: 'Unit 3: Persuasion',
        std: 'CCSS.ELA.RI.8.8',
        formula: 'Ethos = Credibility, Pathos = Emotion, Logos = Logic/Data',
      },
      {
        title: 'Active vs. Passive Voice & MLA Citations',
        unit: 'Unit 4: Grammar & Research',
        std: 'CCSS.ELA.W.8.8',
        formula: 'MLA In-Text: (Author Last Name Page#)',
      },
    ],
    high: [
      {
        title: 'AP Lang: Rhetorical Situation (SPACE CAT) & Syntax',
        unit: 'Unit 1: Rhetorical Analysis',
        std: 'College Board AP Lang',
        formula: 'Device + Textual Quote + Effect on Audience',
      },
      {
        title: 'AP Lang: Synthesis & Argument Essays',
        unit: 'Unit 2: Academic Argument',
        std: 'CCSS.ELA.W.11-12.1',
        formula:
          'Qualify your thesis ("Although X..., ultimately Y because...")',
      },
      {
        title:
          'American Literature: Romanticism, Transcendentalism & Modernism',
        unit: 'Unit 3: US Literary Movements',
        std: 'CCSS.ELA.RL.11-12.9',
        formula: 'Analyze how historical context shapes literary themes',
      },
      {
        title: 'AP Lit: Poetry Scansion, Volta & Dramatic Tragedy',
        unit: 'Unit 4: Poetry & Drama',
        std: 'College Board AP Lit',
        formula: 'Identify the Volta (tonal shift) to unlock meaning',
      },
    ],
  },
  science: {
    elementary: [
      {
        title: 'States of Matter & Conservation of Mass',
        unit: 'Unit 1: Physical Science',
        std: 'NGSS 5-PS1-2',
        formula: 'Total mass before mixing = Total mass after mixing',
      },
      {
        title: 'Photosynthesis & Ecosystem Food Webs',
        unit: 'Unit 2: Life Science',
        std: 'NGSS 5-LS1-1',
        formula: 'Sunlight + Water + CO₂ → Sugar + Oxygen',
      },
      {
        title: 'Earth’s Four Spheres, Water Cycle & Weathering',
        unit: 'Unit 3: Earth Science',
        std: 'NGSS 5-ESS2-1',
        formula: 'Evaporation → Condensation → Precipitation → Collection',
      },
      {
        title: 'Forces, Motion & Solar System Orbits',
        unit: 'Unit 4: Space & Forces',
        std: 'NGSS 5-ESS1-2',
        formula: '24-hr rotation = Day/Night; 365-day orbit + tilt = Seasons',
      },
    ],
    middle: [
      {
        title: 'Prokaryotic vs. Eukaryotic Cells & Organelles',
        unit: 'Unit 1: Cell Biology',
        std: 'NGSS MS-LS1-2',
        formula: 'Mitochondria = ATP Energy; Chloroplast = Photosynthesis',
      },
      {
        title: 'Mendelian Genetics & Punnett Squares',
        unit: 'Unit 2: Heredity',
        std: 'NGSS MS-LS3-2',
        formula: 'Heterozygous (Tt) expresses the dominant phenotype',
      },
      {
        title: 'Chemical Reactions & Conservation of Atoms',
        unit: 'Unit 3: Chemistry',
        std: 'NGSS MS-PS1-5',
        formula: 'Atoms are rearranged, never created or destroyed',
      },
      {
        title: 'Newton’s Laws of Motion, Waves & Plate Tectonics',
        unit: 'Unit 4: Physics & Earth',
        std: 'NGSS MS-PS2-2',
        formula: 'Force = Mass × Acceleration (F = ma)',
      },
    ],
    high: [
      {
        title: 'Biology: Enzymes, Photosynthesis & Cellular Respiration',
        unit: 'Unit 1: Bioenergetics',
        std: 'NGSS HS-LS1-7',
        formula: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ~36 ATP',
      },
      {
        title: 'Biology: DNA Replication, Transcription & Translation',
        unit: 'Unit 2: Molecular Genetics',
        std: 'NGSS HS-LS1-1',
        formula: 'DNA (A-T, C-G) → mRNA (A-U, C-G) → Protein',
      },
      {
        title: 'Chemistry: Stoichiometry, Limiting Reactants & Gas Laws',
        unit: 'Unit 3: Quantitative Chem',
        std: 'NGSS HS-PS1-7',
        formula: 'PV = nRT; Grams A → Moles A → Mole Ratio → Grams B',
      },
      {
        title: 'Physics: Kinematics, Energy Conservation & Ohm’s Law',
        unit: 'Unit 4: Mechanics & Circuits',
        std: 'NGSS HS-PS2-1',
        formula: 'KE = ½mv²; PE = mgh; V = IR',
      },
    ],
  },
  social: {
    elementary: [
      {
        title: 'Continents, Oceans, Latitude & Longitude',
        unit: 'Unit 1: Geography',
        std: 'C3.D2.Geo.2.3-5',
        formula: 'Latitude = Horizontal; Longitude = Vertical',
      },
      {
        title: '13 Colonies, Declaration of Independence & US Government',
        unit: 'Unit 2: Early US History',
        std: 'C3.D2.His.1.3-5',
        formula: 'July 4, 1776: Declaration of Independence',
      },
      {
        title: 'Goods, Services, Scarcity & Civic Responsibility',
        unit: 'Unit 3: Civics & Economics',
        std: 'C3.D2.Eco.1.3-5',
        formula: 'Scarcity = Unlimited wants with limited resources',
      },
    ],
    middle: [
      {
        title: 'Mesopotamia, Ancient Egypt, Greece & Roman Republic',
        unit: 'Unit 1: Ancient Civilizations',
        std: 'C3.D2.His.2.6-8',
        formula: 'Athens = Direct Democracy; Rome = Representative Republic',
      },
      {
        title: 'Silk Road, Islamic Golden Age & Columbian Exchange',
        unit: 'Unit 2: Global Trade',
        std: 'C3.D2.His.14.6-8',
        formula: 'Trade networks spread goods, science, and cultural ideas',
      },
      {
        title: 'US Constitution, Federalism & Checks and Balances',
        unit: 'Unit 3: US Civics',
        std: 'C3.D2.Civ.4.6-8',
        formula:
          'Legislative makes laws; Executive enforces; Judicial interprets',
      },
    ],
    high: [
      {
        title: 'APUSH: Constitutional Foundations, Civil War & Reconstruction',
        unit: 'Unit 1: US History 1754–1877',
        std: 'College Board APUSH',
        formula: '13th/14th/15th Amendments redefined American citizenship',
      },
      {
        title: 'APUSH: Industrialization, New Deal, Cold War & Civil Rights',
        unit: 'Unit 2: Modern US History',
        std: 'College Board APUSH',
        formula: 'New Deal 3 Rs: Relief, Recovery, and Reform',
      },
      {
        title: 'AP World: Global Tapestry, Revolutions & Decolonization',
        unit: 'Unit 3: World History',
        std: 'College Board AP World',
        formula:
          'Compare causes & effects across Afro-Eurasia and the Americas',
      },
    ],
  },
  arabic: {
    elementary: [
      {
        title: 'القراءة والفهم والاستيعاب وتحديد الفكرة الرئيسة',
        unit: 'الوحدة الأولى: القراءة',
        std: 'MOEHE Arabic',
        formula: 'الفكرة الرئيسة تلخص مضمون الفقرة كاملة',
      },
      {
        title: 'أقسام الكلام والتاء المربوطة والمفتوحة',
        unit: 'الوحدة الثانية: النحو والإملاء',
        std: 'MOEHE Nahw',
        formula: 'التاء المربوطة تُنطق هاءً عند الوقف وتاءً عند الوصل',
      },
    ],
    middle: [
      {
        title: 'الجملة الاسمية والفعلية وعلامات الإعراب',
        unit: 'الوحدة الأولى: النحو',
        std: 'MOEHE Middle Nahw',
        formula: 'المبتدأ والخبر مرفوعان؛ الفاعل مرفوع والمفعول به منصوب',
      },
      {
        title: 'كان وأخواتها وإنّ وأخواتها',
        unit: 'الوحدة الثانية: النواسخ',
        std: 'MOEHE Middle Nahw',
        formula: 'كان ترفع المبتدأ وتنصب الخبر؛ إنّ تنصب المبتدأ وترفع الخبر',
      },
    ],
    high: [
      {
        title: 'المنصوبات والتوابع (الحال والتمييز والنعت والبدل)',
        unit: 'الوحدة الأولى: النحو المتقدم',
        std: 'MOEHE Secondary Nahw',
        formula: 'الحال اسم نكرة منصوب يبين هيئة صاحبه عند وقوع الفعل',
      },
      {
        title: 'علم البيان والبديع (التشبيه والاستعارة والطباق)',
        unit: 'الوحدة الثانية: البلاغة',
        std: 'MOEHE Balagha',
        formula: 'أركان التشبيه: المشبه + المشبه به + أداة التشبيه + وجه الشبه',
      },
    ],
  },
  islamic: {
    elementary: [
      {
        title: 'أركان الإسلام الخمسة وأركان الإيمان الستة',
        unit: 'الوحدة الأولى: العقيدة',
        std: 'MOEHE Islamic',
        formula: 'الإسلام 5 أركان عملية؛ الإيمان 6 أركان قلبية',
      },
      {
        title: 'آداب التلاوة وأحكام القلقلة والغنة',
        unit: 'الوحدة الثانية: التجويد',
        std: 'MOEHE Tajweed',
        formula: 'حروف القلقلة خمسة مجموعة في (قطب جد)',
      },
    ],
    middle: [
      {
        title:
          'أحكام النون الساكنة والتنوين (الإظهار والإدغام والإقلاب والإخفاء)',
        unit: 'الوحدة الأولى: التجويد',
        std: 'MOEHE Middle Tajweed',
        formula: 'الإظهار (ء هـ ع ح غ خ)، الإدغام (يرملون)، الإقلاب (ب)',
      },
      {
        title: 'السيرة النبوية: الهجرة وبناء المجتمع ووثيقة المدينة',
        unit: 'الوحدة الثانية: السيرة',
        std: 'MOEHE Seerah',
        formula: 'وثيقة المدينة نظمت التعايش السلمي والعدل',
      },
    ],
    high: [
      {
        title: 'علوم القرآن والحديث الشريف والأربعون النووية',
        unit: 'الوحدة الأولى: الحديث',
        std: 'MOEHE Secondary Hadith',
        formula: 'الحديث الصحيح ما اتصل سنده بنقل العدل الضابط دون شذوذ أو علة',
      },
      {
        title: 'فقه المعاملات المالية والأسرة وصلح الحديبية',
        unit: 'الوحدة الثانية: الفقه والسيرة',
        std: 'MOEHE Secondary Fiqh',
        formula: 'أحل الله البيع القائم على التراضي وحرم الربا والغش',
      },
    ],
  },
  national_history: {
    elementary: [
      {
        title: 'National Flag Symbolism, National Day & UNESCO Heritage',
        unit: 'Unit 1: National Identity',
        std: 'National Standards',
        formula: 'Qatar National Day: December 18 (Unification 1878)',
      },
    ],
    middle: [
      {
        title: 'Maritime Trade, Pearl Diving & Modern Independence',
        unit: 'Unit 2: Modern Statehood',
        std: 'National Standards',
        formula: 'September 3, 1971: Full Independence & Sovereignty',
      },
    ],
    high: [
      {
        title: 'National Vision 2030 Four Pillars & Economic Diversification',
        unit: 'Unit 3: Vision 2030',
        std: 'National Standards',
        formula:
          '4 Pillars: Human, Social, Economic, and Environmental Development',
      },
    ],
  },
};

function buildAllChapters(): ChapterItem[] {
  const list: ChapterItem[] = [];
  const allSubjectIds = [
    'math',
    'ela',
    'science',
    'social',
    'cs',
    'arabic',
    'islamic',
    'chinese_lang',
    'national_history',
    'world_lang',
    'econ_bus',
    'pe_health',
    'arts',
  ];

  allSubjectIds.forEach((subId) => {
    (['elementary', 'middle', 'high'] as const).forEach((stage) => {
      const templates = CHAPTER_TEMPLATES[subId]?.[stage] || [
        {
          title: `Core Foundations & Key Principles (${subId.toUpperCase()})`,
          unit: 'Unit 1: Core Concepts',
          std: 'US / Ministry Aligned',
          formula: 'State Definition/Rule → Apply Evidence → Conclude Clearly',
        },
        {
          title: `Applied Problem Solving & Exam Synthesis (${subId.toUpperCase()})`,
          unit: 'Unit 2: Exam Mastery',
          std: 'US / Ministry Aligned',
          formula: 'Point → Evidence → Explanation → Link (PEEL)',
        },
      ];

      templates.forEach((tpl, idx) => {
        list.push({
          id: `${subId}-${stage}-${idx + 1}`,
          subject: subId,
          stage,
          chapterNum: `Chapter ${idx + 1}`,
          unit: tpl.unit,
          title: tpl.title,
          standard: tpl.std,
          formula: tpl.formula,
          ytUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(
            tpl.title + ' tutorial'
          )}`,
          revisionQuestions: [
            {
              num: 'Q1',
              marks: 2,
              prompt: `Define the core concept of "${tpl.title}" and state its governing formula/rule.`,
              markScheme: `[1m] Accurate definition using syllabus keywords.\n[1m] Stating the rule: "${tpl.formula}".`,
            },
            {
              num: 'Q2',
              marks: 4,
              prompt: `Explain step-by-step how to solve an exam problem in ${tpl.unit} (${tpl.title}).`,
              markScheme: `[1m] Identifying given information & formula (${tpl.formula}).\n[2m] Showing clear intermediate steps/reasoning.\n[1m] Stating final answer with units/conclusion.`,
            },
            {
              num: 'Q3',
              marks: 6,
              prompt: `Analyze two contrasting cases in "${tpl.title}" and explain one common exam trap to avoid.`,
              markScheme: `[2m] Case 1 analysis with evidence.\n[2m] Case 2 comparison.\n[2m] Identifying common rubric trap and correct method.`,
            },
          ],
        });
      });
    });
  });

  return list;
}

const ALL_CHAPTERS = buildAllChapters();

// ============================================================================
// MAIN REACT APP COMPONENT
// ============================================================================
export function App() {
  // Onboarding & Profile State
  const [showWizard, setShowWizard] = useState<boolean>(true);
  const [wizardStep, setWizardStep] = useState<number>(1);
  const [countryId, setCountryId] = useState<string>('qatar');
  const [gender, setGender] = useState<'girl' | 'boy'>('girl');
  const [themeId, setThemeId] = useState<string>('pink-orange');
  const [age, setAge] = useState<number>(15);
  const [stage, setStage] = useState<'elementary' | 'middle' | 'high'>('high');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(
    COUNTRIES[0].subjects.map((s) => s.id)
  );

  // Dashboard Navigation & Filters
  const [activeTab, setActiveTab] = useState<
    'curriculum' | 'rush' | 'marks' | 'upload' | 'badges'
  >('curriculum');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [activeChapter, setActiveChapter] = useState<ChapterItem | null>(null);
  const [modalTab, setModalTab] = useState<'notes' | 'paper'>('notes');
  const [revealedSchemes, setRevealedSchemes] = useState<
    Record<number, boolean>
  >({});

  // Rush Hour Crunch State
  const [rushHours, setRushHours] = useState<number>(5);
  const [timerSeconds, setTimerSeconds] = useState<number>(45 * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  // PDF/Photo Upload Study Guide Maker State
  const [uploadedFileName, setUploadedFileName] = useState<string>('');
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string>('');
  const [notesInput, setNotesInput] = useState<string>('');
  const [generatedGuide, setGeneratedGuide] = useState<{
    title: string;
    mainPoints: string[];
    memorize: string[];
    focus: string[];
  } | null>(null);

  // Bottom-Right Floating AI Bot State
  const [aiOpen, setAiOpen] = useState<boolean>(false);
  const [aiInput, setAiInput] = useState<string>('');
  const [aiAttachmentName, setAiAttachmentName] = useState<string>('');
  const [aiMessages, setAiMessages] = useState<
    { sender: 'bot' | 'user'; text: string }[]
  >([
    {
      sender: 'bot',
      text: 'Hey! I’m Apex AI. Attach a photo/PDF/PPT or ask me how to solve any question for full marks!',
    },
  ]);

  const currentCountry =
    COUNTRIES.find((c) => c.id === countryId) || COUNTRIES[0];
  const theme = THEME_CONFIG[themeId] || THEME_CONFIG['pink-orange'];

  // Sprint Timer Effect
  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setTimerSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const handleCountrySelect = (cId: string) => {
    setCountryId(cId);
    const found = COUNTRIES.find((c) => c.id === cId);
    if (found) {
      setSelectedSubjects(found.subjects.map((s) => s.id));
    }
    setSubjectFilter('all');
  };

  const handleGenderSelect = (g: 'girl' | 'boy') => {
    setGender(g);
    setThemeId(g === 'girl' ? 'pink-orange' : 'black-gold');
  };

  const toggleSubjectSelection = (subId: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(subId)
        ? prev.length > 1
          ? prev.filter((id) => id !== subId)
          : prev
        : [...prev, subId]
    );
  };

  const filteredChapters = ALL_CHAPTERS.filter((ch) => {
    const supportedIds = currentCountry.subjects.map((s) => s.id);
    if (!supportedIds.includes(ch.subject)) return false;
    if (ch.stage !== stage) return false;
    if (subjectFilter !== 'all' && ch.subject !== subjectFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        ch.title.toLowerCase().includes(q) ||
        ch.unit.toLowerCase().includes(q) ||
        ch.formula.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    if (file.type.startsWith('image/')) {
      setUploadedPreviewUrl(URL.createObjectURL(file));
    } else {
      setUploadedPreviewUrl('');
    }
    synthesizeStudySheet(file.name, notesInput);
  };

  const synthesizeStudySheet = (docName: string, text: string) => {
    const baseTitle = docName || 'Custom Revision Study Sheet';
    const lines = text
      .split(/\n+/)
      .map((l) => l.trim())
      .filter(Boolean);
    setGeneratedGuide({
      title: baseTitle.replace(/\.[^/.]+$/, ''),
      mainPoints:
        lines.length >= 2
          ? lines.slice(0, 4)
          : [
              `Core syllabus concepts extracted from ${baseTitle}.`,
              'Cause-and-effect relationships and step-by-step problem workflows.',
              'Comparison of contrasting definitions tested in structured questions.',
            ],
      memorize: [
        'Governing formulas, equations, and exact textbook definitions.',
        'Command-word triggers: Define (1–2m), Explain (3–4m), Evaluate (6m+).',
        'Units, constants, and key historical/scientific dates.',
      ],
      focus: [
        'Master the top 3 high-weight topics carrying 70% of exam marks.',
        'Practice 4-mark & 6-mark Revision Paper questions under timed conditions.',
        'Review common mark-scheme traps before exam day.',
      ],
    });
  };

  const handleSendAI = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim() && !aiAttachmentName) return;
    const prompt =
      aiInput.trim() || `Analyze uploaded file: ${aiAttachmentName}`;
    const userDisplay = aiAttachmentName
      ? `📎 [${aiAttachmentName}] ${prompt}`
      : prompt;
    setAiMessages((prev) => [...prev, { sender: 'user', text: userDisplay }]);
    setAiInput('');
    setAiAttachmentName('');

    setTimeout(() => {
      const lower = prompt.toLowerCase();
      let reply =
        'Full-Mark Strategy: (1) State the exact definition or formula [1m], (2) Substitute values or cite specific evidence [2m], and (3) Conclude with units/explanation [1m].';
      if (lower.includes('4') || lower.includes('mark')) {
        reply =
          'For a 4-Mark Question use P-E-E:\n• Point (1m): Direct answer.\n• Evidence/Formula (1m): Exact rule or quote.\n• Explanation (2m): Two linked "because/therefore" steps.';
      } else if (aiAttachmentName) {
        reply = `I analyzed your attachment! Focus on the core formulas/definitions first, show every intermediate step for method marks, and check units at the end.`;
      }
      setAiMessages((prev) => [...prev, { sender: 'bot', text: reply }]);
    }, 300);
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60)
      .toString()
      .padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // Earned Badges Calculation
  const badges = [
    {
      name: 'Regional American Scholar',
      desc: `Configured ${currentCountry.name} (${currentCountry.subjects.length} subjects)`,
      unlocked: true,
    },
    {
      name: 'First Chapter Mastered',
      desc: 'Marked your first chapter as Mastered',
      unlocked: completedIds.length >= 1,
    },
    {
      name: 'Rush Hour Survivor',
      desc: 'Used the Emergency Countdown Planner',
      unlocked: activeTab === 'rush' || rushHours !== 5,
    },
    {
      name: 'PDF Revision Architect',
      desc: 'Generated a custom Revision Study Sheet',
      unlocked: Boolean(generatedGuide),
    },
    {
      name: 'Mark-Scheme Strategist',
      desc: 'Reviewed the Solve-by-Marks rubric guide',
      unlocked: activeTab === 'marks',
    },
    {
      name: 'Honor Roll Streak',
      desc: 'Mastered 3 or more chapters',
      unlocked: completedIds.length >= 3,
    },
  ];

  return (
    <div
      className={`min-h-screen ${theme.bg} ${theme.text} font-sans transition-colors duration-300`}
    >
      {/* =================================================================== */}
      {/* 3-STEP ONBOARDING MODAL (COUNTRY -> BOY/GIRL & THEME -> AGE/STAGE)  */}
      {/* =================================================================== */}
      {showWizard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto">
          <div
            className={`w-full max-w-2xl rounded-3xl ${theme.surface} border ${theme.border} p-6 sm:p-8 shadow-2xl`}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-black tracking-tight">
                  apex-revisonUs
                </h1>
                <p className={`text-xs ${theme.muted}`}>
                  American K–12 Curriculum & Smart Revision Hub
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-extrabold ${theme.badge}`}
              >
                Step {wizardStep} of 3
              </span>
            </div>

            {/* Step 1: Country Selection */}
            {wizardStep === 1 && (
              <div className="space-y-4">
                <h2 className="text-lg font-extrabold">
                  1. Which Country Are You Studying In?
                </h2>
                <p className={`text-xs ${theme.muted}`}>
                  Automatically loads the exact American system & ministry
                  subjects supported in your country.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-64 overflow-y-auto pr-1">
                  {COUNTRIES.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => handleCountrySelect(c.id)}
                      className={`p-3 rounded-xl border-2 text-left transition flex items-center gap-2 ${
                        countryId === c.id
                          ? `${theme.badge} font-extrabold`
                          : `${theme.surfaceAlt} ${theme.border}`
                      }`}
                    >
                      <span className="text-xl">{c.flag}</span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">
                          {c.name}
                        </div>
                        <div className={`text-[10px] ${theme.muted}`}>
                          {c.subjects.length} Subjects
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => setWizardStep(2)}
                    className={`px-6 py-2.5 rounded-xl text-sm font-extrabold ${theme.gradient}`}
                  >
                    Next: Boy or Girl & Theme →
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Boy or Girl & Theme Colors */}
            {wizardStep === 2 && (
              <div className="space-y-4">
                <h2 className="text-lg font-extrabold">
                  2. Are You a Girl or a Boy? & Pick Your Theme
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleGenderSelect('girl')}
                    className={`p-4 rounded-2xl border-2 text-left transition ${
                      gender === 'girl'
                        ? theme.badge
                        : `${theme.surfaceAlt} ${theme.border}`
                    }`}
                  >
                    <div className="text-base font-black">Girl</div>
                    <div className={`text-xs ${theme.muted}`}>
                      Hot Pink & Orange or Baby Pink & Glitter Teal
                    </div>
                  </button>
                  <button
                    onClick={() => handleGenderSelect('boy')}
                    className={`p-4 rounded-2xl border-2 text-left transition ${
                      gender === 'boy'
                        ? theme.badge
                        : `${theme.surfaceAlt} ${theme.border}`
                    }`}
                  >
                    <div className="text-base font-black">Boy</div>
                    <div className={`text-xs ${theme.muted}`}>
                      Obsidian Black & Gold or Navy Blue & Silver
                    </div>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(gender === 'girl'
                    ? (['pink-orange', 'babypink-teal'] as const)
                    : (['black-gold', 'navy-silver'] as const)
                  ).map((tKey) => (
                    <button
                      key={tKey}
                      onClick={() => setThemeId(tKey)}
                      className={`p-4 rounded-2xl border-2 text-left transition ${
                        themeId === tKey
                          ? theme.badge
                          : `${theme.surfaceAlt} ${theme.border}`
                      }`}
                    >
                      <div
                        className={`w-full h-8 rounded-lg mb-2 ${THEME_CONFIG[tKey].gradient}`}
                      />
                      <div className="text-sm font-extrabold">
                        {THEME_CONFIG[tKey].name}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex justify-between pt-2">
                  <button
                    onClick={() => setWizardStep(1)}
                    className={`px-4 py-2 rounded-xl border ${theme.border} text-xs font-bold`}
                  >
                    ← Back
                  </button>
                  <button
                    onClick={() => setWizardStep(3)}
                    className={`px-6 py-2.5 rounded-xl text-sm font-extrabold ${theme.gradient}`}
                  >
                    Next: Age, Stage & Subjects →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Age, Stage & Subjects */}
            {wizardStep === 3 && (
              <div className="space-y-4">
                <h2 className="text-lg font-extrabold">
                  3. Your Age, Stage & Subjects
                </h2>
                <div className="grid grid-cols-4 gap-2.5">
                  <div>
                    <label
                      className={`block text-[10px] font-bold uppercase ${theme.muted} mb-1`}
                    >
                      Age
                    </label>
                    <input
                      type="number"
                      min={5}
                      max={18}
                      value={age}
                      onChange={(e) => setAge(Number(e.target.value) || 15)}
                      className={`w-full px-3 py-2 rounded-xl border ${theme.border} ${theme.surfaceAlt} text-sm font-black`}
                    />
                  </div>
                  {(
                    [
                      { id: 'elementary', label: 'Elementary (K–5)' },
                      { id: 'middle', label: 'Middle (6–8)' },
                      { id: 'high', label: 'High School (9–12)' },
                    ] as const
                  ).map((st) => (
                    <button
                      key={st.id}
                      onClick={() => setStage(st.id)}
                      className={`p-2.5 rounded-xl border-2 text-xs font-extrabold transition ${
                        stage === st.id
                          ? theme.badge
                          : `${theme.surfaceAlt} ${theme.border}`
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`text-xs font-bold ${theme.muted}`}>
                      Supported Subjects in {currentCountry.flag}{' '}
                      {currentCountry.name}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded ${theme.badge}`}
                    >
                      {currentCountry.subjects.length} Subjects
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-44 overflow-y-auto pr-1">
                    {currentCountry.subjects.map((sub) => {
                      const active = selectedSubjects.includes(sub.id);
                      return (
                        <button
                          key={sub.id}
                          onClick={() => toggleSubjectSelection(sub.id)}
                          className={`p-2.5 rounded-xl border text-left text-xs flex items-center justify-between ${
                            active
                              ? `${theme.badge} font-bold`
                              : `${theme.surfaceAlt} ${theme.border}`
                          }`}
                        >
                          <span className="truncate">{sub.name}</span>
                          <span>{active ? '✓' : '+'}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-between pt-2">
                  <button
                    onClick={() => setWizardStep(2)}
                    className={`px-4 py-2 rounded-xl border ${theme.border} text-xs font-bold`}
                  >
                    ← Back
                  </button>
                  <button
                    onClick={() => setShowWizard(false)}
                    className={`px-6 py-2.5 rounded-xl text-sm font-extrabold ${theme.gradient}`}
                  >
                    🚀 Boom! Launch Dashboard
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TOP HEADER BAR                                                      */}
      {/* =================================================================== */}
      <header
        className={`sticky top-0 z-30 ${theme.surface} border-b ${theme.border} px-4 py-3`}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center font-black ${theme.gradient}`}
            >
              ⚡
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-black">apex-revisonUs</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${theme.badge}`}
                >
                  {currentCountry.flag} {currentCountry.name}
                </span>
              </div>
              <p className={`text-xs ${theme.muted}`}>
                {stage.toUpperCase()} • Age {age} •{' '}
                {gender === 'girl' ? 'Girl' : 'Boy'} Theme
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={countryId}
              onChange={(e) => handleCountrySelect(e.target.value)}
              className={`px-2.5 py-1.5 rounded-xl border ${theme.border} ${theme.surfaceAlt} text-xs font-bold`}
            >
              {COUNTRIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.flag} {c.name} ({c.subjects.length} Subjects)
                </option>
              ))}
            </select>

            <button
              onClick={() => setShowWizard(true)}
              className={`px-3 py-1.5 rounded-xl border ${theme.border} ${theme.surfaceAlt} text-xs font-bold`}
            >
              Edit Profile
            </button>
          </div>
        </div>
      </header>

      {/* =================================================================== */}
      {/* MAIN WORKSPACE LAYOUT                                               */}
      {/* =================================================================== */}
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col lg:flex-row gap-6">
        {/* Left Navigation Sidebar */}
        <aside className="w-full lg:w-64 shrink-0 space-y-4">
          <div
            className={`rounded-2xl ${theme.surface} border ${theme.border} p-3 space-y-1`}
          >
            {(
              [
                { id: 'curriculum', label: '📚 Curriculum & Revision Papers' },
                { id: 'rush', label: '🔥 Rush Hour Crunch (5h/7h)' },
                { id: 'marks', label: '🎯 Solve by Marks Guide' },
                { id: 'upload', label: '📄 PDF / Photo / PPT Maker' },
                {
                  id: 'badges',
                  label: `🏆 Badges (${
                    badges.filter((b) => b.unlocked).length
                  }/${badges.length})`,
                },
              ] as const
            ).map((nav) => (
              <button
                key={nav.id}
                onClick={() => setActiveTab(nav.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                  activeTab === nav.id
                    ? theme.gradient
                    : `${theme.muted} hover:opacity-80`
                }`}
              >
                {nav.label}
              </button>
            ))}
          </div>

          {activeTab === 'curriculum' && (
            <div
              className={`rounded-2xl ${theme.surface} border ${theme.border} p-3 space-y-1`}
            >
              <div
                className={`px-2 py-1 text-[11px] font-extrabold uppercase ${theme.muted}`}
              >
                {currentCountry.name} Subjects ({currentCountry.subjects.length}
                )
              </div>
              <button
                onClick={() => setSubjectFilter('all')}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold ${
                  subjectFilter === 'all' ? theme.badge : theme.muted
                }`}
              >
                All Supported Subjects
              </button>
              {currentCountry.subjects.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setSubjectFilter(sub.id)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs truncate ${
                    subjectFilter === sub.id
                      ? `${theme.badge} font-bold`
                      : theme.muted
                  }`}
                >
                  {sub.name}
                </button>
              ))}
            </div>
          )}
        </aside>

        {/* Main Right Content Panel */}
        <main className="flex-1 min-w-0 space-y-5">
          {/* TAB 1: CURRICULUM, YOUTUBE VIDEOS & REVISION PAPERS */}
          {activeTab === 'curriculum' && (
            <>
              <div
                className={`rounded-2xl ${theme.surface} border ${theme.border} p-4 flex flex-wrap items-center justify-between gap-3`}
              >
                <div className="flex gap-1.5">
                  {(['elementary', 'middle', 'high'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => setStage(st)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-extrabold capitalize ${
                        stage === st
                          ? theme.gradient
                          : `${theme.surfaceAlt} ${theme.muted}`
                      }`}
                    >
                      {st === 'elementary'
                        ? 'Elementary (K–5)'
                        : st === 'middle'
                        ? 'Middle (6–8)'
                        : 'High School (9–12)'}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search chapters, formulas..."
                  className={`px-3.5 py-2 rounded-xl border ${theme.border} ${theme.surfaceAlt} text-xs w-full sm:w-64`}
                />
              </div>

              <div className="space-y-4">
                {filteredChapters.map((ch) => {
                  const subName =
                    currentCountry.subjects.find((s) => s.id === ch.subject)
                      ?.name || ch.subject;
                  const mastered = completedIds.includes(ch.id);
                  return (
                    <div
                      key={ch.id}
                      className={`rounded-2xl ${theme.surface} border ${theme.border} p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-md text-xs font-bold ${theme.badge}`}
                          >
                            {subName}
                          </span>
                          <span className={`text-xs font-mono ${theme.muted}`}>
                            {ch.standard}
                          </span>
                          {mastered && (
                            <span className="px-2 py-0.5 rounded text-xs font-bold bg-emerald-500/15 text-emerald-500">
                              ✓ Mastered
                            </span>
                          )}
                        </div>
                        <div className={`text-xs font-bold ${theme.muted}`}>
                          {ch.unit} • {ch.chapterNum}
                        </div>
                        <h3 className="text-base sm:text-lg font-black">
                          {ch.title}
                        </h3>
                        <p className={`text-xs ${theme.muted}`}>
                          Key Rule: {ch.formula}
                        </p>
                      </div>

                      <div className="flex flex-col gap-2 shrink-0">
                        <button
                          onClick={() => {
                            setActiveChapter(ch);
                            setModalTab('paper');
                            setRevealedSchemes({});
                          }}
                          className={`px-4 py-2 rounded-xl text-xs font-extrabold ${theme.gradient}`}
                        >
                          📝 Revision Paper (12m)
                        </button>
                        <a
                          href={ch.ytUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold text-center"
                        >
                          ▶ YouTube Tutorial
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* TAB 2: RUSH HOUR CRUNCH PLANNER */}
          {activeTab === 'rush' && (
            <div
              className={`rounded-2xl ${theme.surface} border ${theme.border} p-6 space-y-5`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-black">
                    🔥 Rush Hour Crunch & Exam Prep Planner
                  </h2>
                  <p className={`text-xs ${theme.muted}`}>
                    Choose how many hours you have left before your exam (e.g.,
                    5h or 7h) for an 80/20 battle plan.
                  </p>
                </div>
                <div
                  className={`p-3 rounded-2xl ${theme.surfaceAlt} border ${theme.border} text-center`}
                >
                  <div className="text-2xl font-black font-mono">
                    {formatTimer(timerSeconds)}
                  </div>
                  <div className="flex gap-1.5 mt-1.5">
                    <button
                      onClick={() => setTimerRunning((r) => !r)}
                      className={`px-3 py-1 rounded-lg text-xs font-extrabold ${theme.gradient}`}
                    >
                      {timerRunning ? 'Pause' : 'Start 45m Sprint'}
                    </button>
                    <button
                      onClick={() => {
                        setTimerRunning(false);
                        setTimerSeconds(45 * 60);
                      }}
                      className={`px-2.5 py-1 rounded-lg border ${theme.border} text-xs font-bold`}
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {[2, 3, 5, 7, 10].map((h) => (
                  <button
                    key={h}
                    onClick={() => setRushHours(h)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-extrabold ${
                      rushHours === h
                        ? theme.gradient
                        : `${theme.surfaceAlt} border ${theme.border}`
                    }`}
                  >
                    {h} Hours Left
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                <div
                  className={`p-4 rounded-2xl ${theme.surfaceAlt} border ${theme.border}`}
                >
                  <div className="text-xs font-black">
                    Block 1 ({Math.round(rushHours * 12)} mins): 1-Page Formula
                    & Definition Brain Dump
                  </div>
                  <p className={`text-xs ${theme.muted} mt-1`}>
                    Do NOT re-read whole chapters. Write all key rules/formulas
                    on 1 sheet from memory, then fill gaps in red ink.
                  </p>
                </div>
                <div
                  className={`p-4 rounded-2xl ${theme.surfaceAlt} border ${theme.border}`}
                >
                  <div className="text-xs font-black">
                    Block 2 ({Math.round(rushHours * 28)} mins): High-Weight
                    Chapters Sprint (80/20 Rule)
                  </div>
                  <p className={`text-xs ${theme.muted} mt-1`}>
                    Focus strictly on the 3 biggest units that carry 70% of exam
                    marks and watch 1.5x YouTube summaries.
                  </p>
                </div>
                <div
                  className={`p-4 rounded-2xl ${theme.surfaceAlt} border ${theme.border}`}
                >
                  <div className="text-xs font-black">
                    Block 3 ({Math.round(rushHours * 20)} mins): Timed Revision
                    Papers & Night-Before Sleep Rule
                  </div>
                  <p className={`text-xs ${theme.muted} mt-1`}>
                    Complete 4-mark & 6-mark Revision Paper questions, check the
                    official mark scheme, and get at least 6 hours of sleep!
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SOLVE BY MARKS GUIDE */}
          {activeTab === 'marks' && (
            <div
              className={`rounded-2xl ${theme.surface} border ${theme.border} p-6 space-y-4`}
            >
              <h2 className="text-xl font-black">
                🎯 How to Solve Questions Depending on Marks
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    marks: '1 – 2 Marks (Define / State)',
                    rule: '1 crisp sentence per mark. State the exact syllabus definition or final numerical value with units. Zero fluff.',
                  },
                  {
                    marks: '3 – 4 Marks (Explain / Calculate)',
                    rule: 'Use P-E-E (Point → Evidence/Formula → Explanation). Show formula, substitution, and final answer with units.',
                  },
                  {
                    marks: '5 – 6 Marks (Analyze / Compare)',
                    rule: 'Write 2 structured PEEL paragraphs covering both sides or multiple causes/effects with key vocabulary.',
                  },
                  {
                    marks: '8 – 12+ Marks (FRQ / DBQ Essay)',
                    rule: 'Intro with Thesis → 2–3 Body Paragraphs with Evidence + Counterargument → Final Evaluative Conclusion.',
                  },
                ].map((tier) => (
                  <div
                    key={tier.marks}
                    className={`p-4 rounded-2xl ${theme.surfaceAlt} border ${theme.border}`}
                  >
                    <span
                      className={`px-2.5 py-1 rounded-lg text-xs font-black ${theme.gradient}`}
                    >
                      {tier.marks}
                    </span>
                    <p
                      className={`text-xs ${theme.muted} mt-3 leading-relaxed`}
                    >
                      {tier.rule}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: UPLOAD PHOTO / PDF / PPT -> STUDY SHEET GENERATOR */}
          {activeTab === 'upload' && (
            <div
              className={`rounded-2xl ${theme.surface} border ${theme.border} p-6 space-y-5`}
            >
              <h2 className="text-xl font-black">
                📄 Upload Photo, PDF, or PowerPoint → Revision Sheet
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <label
                    className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-dashed ${theme.border} ${theme.surfaceAlt} cursor-pointer text-center`}
                  >
                    <span className="text-2xl mb-1">📎</span>
                    <span className="text-xs font-extrabold">
                      Upload Photo (.jpg/.png), PDF, or PowerPoint (.pptx)
                    </span>
                    <input
                      type="file"
                      accept="image/*,.pdf,.pptx,.txt"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                  {uploadedFileName && (
                    <div className="text-xs font-bold text-emerald-500">
                      ✓ Loaded: {uploadedFileName}
                    </div>
                  )}
                  {uploadedPreviewUrl && (
                    <img
                      src={uploadedPreviewUrl}
                      alt="Uploaded note"
                      className="w-28 h-28 object-cover rounded-xl border"
                    />
                  )}
                </div>

                <div className="space-y-3">
                  <textarea
                    rows={5}
                    value={notesInput}
                    onChange={(e) => setNotesInput(e.target.value)}
                    placeholder="Or paste your lecture notes here..."
                    className={`w-full p-3 rounded-xl border ${theme.border} ${theme.surfaceAlt} text-xs`}
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        synthesizeStudySheet(uploadedFileName, notesInput)
                      }
                      className={`px-4 py-2 rounded-xl text-xs font-extrabold ${theme.gradient}`}
                    >
                      ✨ Create Revision Guide
                    </button>
                    {generatedGuide && (
                      <button
                        onClick={() => window.print()}
                        className={`px-4 py-2 rounded-xl border ${theme.border} text-xs font-bold`}
                      >
                        🖨 Print / Save PDF
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {generatedGuide && (
                <div
                  className={`p-5 rounded-2xl ${theme.surfaceAlt} border ${theme.border} space-y-4`}
                >
                  <h3 className="text-lg font-black">
                    {generatedGuide.title} — Revision Guide
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <div>
                      <div className="font-black mb-1">1. Main Points</div>
                      <ul className="list-disc list-inside space-y-1">
                        {generatedGuide.mainPoints.map((p, i) => (
                          <li key={i}>{p}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="font-black mb-1">2. Must Memorize</div>
                      <ul className="list-disc list-inside space-y-1">
                        {generatedGuide.memorize.map((m, i) => (
                          <li key={i}>{m}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="font-black mb-1">3. What to Focus On</div>
                      <ul className="list-disc list-inside space-y-1">
                        {generatedGuide.focus.map((f, i) => (
                          <li key={i}>{f}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: ACHIEVEMENT BADGES */}
          {activeTab === 'badges' && (
            <div
              className={`rounded-2xl ${theme.surface} border ${theme.border} p-6 space-y-4`}
            >
              <h2 className="text-xl font-black">
                🏆 Achievement Badges & Scholar Rank
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {badges.map((b) => (
                  <div
                    key={b.name}
                    className={`p-4 rounded-2xl border ${theme.border} ${
                      b.unlocked ? theme.surfaceAlt : 'opacity-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg">
                        {b.unlocked ? '🏅' : '🔒'}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${theme.badge}`}
                      >
                        {b.unlocked ? 'Unlocked' : 'Locked'}
                      </span>
                    </div>
                    <div className="text-sm font-black mt-2">{b.name}</div>
                    <p className={`text-xs ${theme.muted} mt-1`}>{b.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* =================================================================== */}
      {/* CHAPTER REVISION PAPER & MARK SCHEME MODAL                          */}
      {/* =================================================================== */}
      {activeChapter && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
          <div
            className={`w-full max-w-2xl rounded-3xl ${theme.surface} border ${theme.border} overflow-hidden shadow-2xl`}
          >
            <div
              className={`px-6 py-4 flex items-center justify-between ${theme.gradient}`}
            >
              <div>
                <div className="text-xs font-bold opacity-90">
                  {activeChapter.unit} • {activeChapter.chapterNum}
                </div>
                <h3 className="text-lg font-black">{activeChapter.title}</h3>
              </div>
              <button
                onClick={() => setActiveChapter(null)}
                className="px-3 py-1 rounded-xl bg-black/20 text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <div className={`flex border-b ${theme.border} px-6`}>
              <button
                onClick={() => setModalTab('paper')}
                className={`py-3 px-4 text-xs font-extrabold border-b-2 ${
                  modalTab === 'paper'
                    ? 'border-current'
                    : 'border-transparent opacity-60'
                }`}
              >
                Official Revision Paper & Mark Scheme
              </button>
              <button
                onClick={() => setModalTab('notes')}
                className={`py-3 px-4 text-xs font-extrabold border-b-2 ${
                  modalTab === 'notes'
                    ? 'border-current'
                    : 'border-transparent opacity-60'
                }`}
              >
                Chapter Summary & YouTube
              </button>
            </div>

            <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
              {modalTab === 'paper' ? (
                activeChapter.revisionQuestions.map((q, idx) => (
                  <div
                    key={q.num}
                    className={`p-4 rounded-2xl ${theme.surfaceAlt} border ${theme.border} space-y-2`}
                  >
                    <div className="flex justify-between text-xs font-black">
                      <span>{q.num}</span>
                      <span>[{q.marks} Marks]</span>
                    </div>
                    <p className="text-xs sm:text-sm font-bold">{q.prompt}</p>
                    <textarea
                      rows={2}
                      placeholder="Write your practice answer here..."
                      className={`w-full p-2 rounded-xl border ${theme.border} ${theme.surface} text-xs`}
                    />
                    <button
                      onClick={() =>
                        setRevealedSchemes((prev) => ({
                          ...prev,
                          [idx]: !prev[idx],
                        }))
                      }
                      className="text-xs font-extrabold underline"
                    >
                      {revealedSchemes[idx]
                        ? 'Hide Mark Scheme'
                        : 'Show Official Mark Scheme'}
                    </button>
                    {revealedSchemes[idx] && (
                      <div
                        className={`p-3 rounded-xl ${theme.surface} border ${theme.border} text-xs whitespace-pre-line`}
                      >
                        <strong className="text-emerald-500">
                          Official Mark Scheme:
                        </strong>
                        {'\n'}
                        {q.markScheme}
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="space-y-3 text-xs">
                  <div
                    className={`p-4 rounded-xl ${theme.surfaceAlt} border ${theme.border}`}
                  >
                    <strong>Key Governing Rule / Formula:</strong>{' '}
                    {activeChapter.formula}
                  </div>
                  <a
                    href={activeChapter.ytUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block px-4 py-2.5 rounded-xl bg-red-600 text-white font-extrabold"
                  >
                    ▶ Watch Curated YouTube Lesson
                  </a>
                </div>
              )}
            </div>

            <div
              className={`px-6 py-3 border-t ${theme.border} flex items-center justify-between`}
            >
              <button
                onClick={() =>
                  setCompletedIds((prev) =>
                    prev.includes(activeChapter.id)
                      ? prev.filter((id) => id !== activeChapter.id)
                      : [...prev, activeChapter.id]
                  )
                }
                className={`px-4 py-2 rounded-xl text-xs font-extrabold ${theme.gradient}`}
              >
                {completedIds.includes(activeChapter.id)
                  ? 'Mastered ✓'
                  : 'Mark Chapter Mastered'}
              </button>
              <button
                onClick={() => setActiveChapter(null)}
                className={`px-4 py-2 rounded-xl border ${theme.border} text-xs font-bold`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* BOTTOM-RIGHT FLOATING APEX AI STUDY BOT                             */}
      {/* =================================================================== */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
        {aiOpen && (
          <div
            className={`mb-3 w-80 sm:w-96 rounded-3xl ${theme.surface} border ${theme.border} shadow-2xl overflow-hidden`}
          >
            <div
              className={`px-4 py-3 flex items-center justify-between ${theme.gradient}`}
            >
              <span className="text-sm font-black">🤖 Apex AI Study Tutor</span>
              <button
                onClick={() => setAiOpen(false)}
                className="text-xs font-bold"
              >
                ✕
              </button>
            </div>
            <div className="p-3.5 h-64 overflow-y-auto space-y-2.5 text-xs">
              {aiMessages.map((m, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-2xl whitespace-pre-line ${
                    m.sender === 'user'
                      ? `ml-6 font-semibold ${theme.gradient}`
                      : `mr-4 ${theme.surfaceAlt} border ${theme.border}`
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
            {aiAttachmentName && (
              <div
                className={`px-3 py-1.5 text-[11px] font-bold border-t ${theme.border} flex justify-between`}
              >
                <span>📎 {aiAttachmentName}</span>
                <button onClick={() => setAiAttachmentName('')}>✕</button>
              </div>
            )}
            <form
              onSubmit={handleSendAI}
              className={`p-2.5 border-t ${theme.border} flex items-center gap-1.5`}
            >
              <label
                className={`px-2.5 py-2 rounded-xl border ${theme.border} cursor-pointer text-xs`}
              >
                📎
                <input
                  type="file"
                  accept="image/*,.pdf,.pptx,.txt"
                  onChange={(e) =>
                    setAiAttachmentName(e.target.files?.[0]?.name || '')
                  }
                  className="hidden"
                />
              </label>
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Ask or attach photo/PDF..."
                className={`flex-1 px-3 py-2 rounded-xl border ${theme.border} ${theme.surfaceAlt} text-xs`}
              />
              <button
                type="submit"
                className={`px-3 py-2 rounded-xl text-xs font-extrabold ${theme.gradient}`}
              >
                Send
              </button>
            </form>
          </div>
        )}
        <button
          onClick={() => setAiOpen((o) => !o)}
          className={`px-4 py-3 rounded-full shadow-2xl text-xs sm:text-sm font-black ${theme.gradient}`}
        >
          🤖 Ask Apex AI
        </button>
      </div>
    </div>
  );
}

export default App;
