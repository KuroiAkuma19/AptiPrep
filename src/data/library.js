import { T, topicIndex } from './bank.js'

const ARITHMETIC_TOPICS = T.filter(t => t.c === 'Arithmetic Aptitude').map(t => t.n)
const TECH_ALL = T.filter(t => t.c === 'Technical').map(t => t.n)

export const LIBRARY_SECTIONS = [
  {
    id: 'general-aptitude',
    title: 'General Aptitude',
    icon: '📊',
    desc: 'Quantitative arithmetic, data interpretation, and timed aptitude assessments.',
    items: [
      {
        id: 'arithmetic-aptitude',
        label: 'Arithmetic Aptitude',
        kind: 'group',
        desc: '30+ quantitative topics from Percentages & Profit/Loss to P&C and Probability.',
        topics: ARITHMETIC_TOPICS,
        keywords: ['quant', 'maths', 'trains', 'work', 'profit', 'percentage', 'interest', 'ratio', 'probability']
      },
      {
        id: 'data-interpretation',
        label: 'Data Interpretation',
        kind: 'topic',
        topic: 'Data Interpretation',
        desc: 'Tables, bar/pie charts, revenue margins, and multi-step caselets.',
        keywords: ['di', 'charts', 'tables', 'pie', 'bar', 'graphs']
      },
      {
        id: 'online-aptitude-test',
        label: 'Online Aptitude Test',
        kind: 'mock',
        title: 'Online Aptitude Test',
        topics: [...ARITHMETIC_TOPICS, 'Data Interpretation'],
        desc: 'Timed exam-level mock test across all arithmetic & DI topics.',
        keywords: ['test', 'mock', 'aptitude exam']
      },
      {
        id: 'di-test',
        label: 'Data Interpretation Test',
        kind: 'mock',
        title: 'Data Interpretation Test',
        topics: ['Data Interpretation'],
        desc: 'Timed DI-only mock test with tabular & chart problems.',
        keywords: ['di test', 'charts mock']
      }
    ]
  },
  {
    id: 'verbal-reasoning',
    title: 'Verbal and Reasoning',
    icon: '✅',
    desc: 'English grammar, comprehension, logical deductions, and spatial reasoning.',
    items: [
      {
        id: 'verbal-ability',
        label: 'Verbal Ability',
        kind: 'topic',
        topic: 'Verbal Ability',
        desc: 'Synonyms, antonyms, spotting errors, para-jumbles, and reading comprehension.',
        keywords: ['english', 'grammar', 'comprehension', 'vocabulary', 'idioms']
      },
      {
        id: 'logical-reasoning',
        label: 'Logical Reasoning',
        kind: 'group',
        desc: 'Series, odd man out, seating arrangements, syllogisms, and data sufficiency.',
        topics: ['Logical Reasoning', 'Reasoning & Series', 'Odd Man Out'],
        keywords: ['syllogism', 'seating', 'series', 'puzzle', 'deduction']
      },
      {
        id: 'verbal-reasoning-topic',
        label: 'Verbal Reasoning',
        kind: 'topic',
        topic: 'Verbal Reasoning',
        desc: 'Venn diagrams, word sequences, blood relations, and eligibility logic.',
        keywords: ['venn', 'blood relation', 'coding', 'sequence']
      },
      {
        id: 'non-verbal-reasoning',
        label: 'Non Verbal Reasoning',
        kind: 'topic',
        topic: 'Non Verbal Reasoning',
        desc: 'Cubes & dice, mirror/water images, paper folding, and figure series.',
        keywords: ['cube', 'dice', 'mirror', 'pattern', 'spatial']
      }
    ]
  },
  {
    id: 'current-affairs-gk',
    title: 'Current Affairs & GK',
    icon: '🌍',
    desc: 'Technology, space, Indian polity, general science, and world/sports awareness.',
    items: [
      {
        id: 'current-affairs',
        label: 'Current Affairs',
        kind: 'topic',
        topic: 'Current Affairs',
        desc: 'Tech, digital infrastructure, space missions, and global policy updates.',
        keywords: ['news', 'isro', 'upi', 'ai', 'economy']
      },
      {
        id: 'basic-gk',
        label: 'Basic General Knowledge',
        kind: 'topic',
        topic: 'Basic General Knowledge',
        desc: 'Polity, constitution, history, geography, and national institutions.',
        keywords: ['history', 'geography', 'polity', 'constitution', 'india']
      },
      {
        id: 'general-science',
        label: 'General Science',
        kind: 'topic',
        topic: 'General Science',
        desc: 'Core physics, chemistry, biology, and everyday science principles.',
        keywords: ['physics', 'chemistry', 'biology', 'units']
      },
      {
        id: 'world-sports-gk',
        label: 'World & Sports GK',
        kind: 'topic',
        topic: 'World & Sports GK',
        desc: 'International organizations, capitals, currencies, and major sports.',
        keywords: ['olympics', 'capitals', 'currencies', 'sports', 'un']
      }
    ]
  },
  {
    id: 'interview',
    title: 'Interview',
    icon: '🤝',
    desc: 'Company placement papers, GD strategy, HR behavioral rounds, and tech interviews.',
    items: [
      {
        id: 'placement-papers',
        label: 'Placement Papers',
        kind: 'topic',
        topic: 'Placement Papers',
        desc: 'TCS NQT, Infosys, Accenture, Wipro, Capgemini & product OA questions.',
        keywords: ['tcs', 'infosys', 'accenture', 'wipro', 'capgemini', 'cognizant', 'oa']
      },
      {
        id: 'group-discussion',
        label: 'Group Discussion',
        kind: 'topic',
        topic: 'Group Discussion',
        desc: 'Frameworks, etiquette, case-based GDs, and summarizing techniques.',
        keywords: ['gd', 'communication', 'pestle']
      },
      {
        id: 'hr-interview',
        label: 'HR Interview',
        kind: 'topic',
        topic: 'HR Interview',
        desc: 'STAR stories, strengths & weaknesses, behavioral and situational Qs.',
        keywords: ['behavioral', 'star', 'hr', 'resume']
      },
      {
        id: 'technical-interview',
        label: 'Technical Interview',
        kind: 'topic',
        topic: 'Technical Interview',
        desc: 'Algorithm trade-offs, DB scaling, caching, Git, and project defense.',
        keywords: ['system design', 'coding interview', 'architecture']
      }
    ]
  },
  {
    id: 'engineering',
    title: 'Engineering',
    icon: '⚙',
    desc: 'Core engineering MCQs across CSE/IT, ECE/EEE, Mechanical, Civil, and Chemical.',
    items: [
      {
        id: 'cse-it-core',
        label: 'CSE, IT & Core CS',
        kind: 'group',
        desc: 'Computer architecture, TOC, compilers, DSA, OS, DBMS, and Networks.',
        topics: ['CSE & IT Core', 'Data Structures & Algorithms', 'Operating Systems', 'DBMS & SQL', 'Computer Networks'],
        keywords: ['cse', 'computer science', 'architecture', 'toc', 'compiler', 'gate']
      },
      {
        id: 'ece-eee',
        label: 'ECE & EEE Engineering',
        kind: 'topic',
        topic: 'ECE & EEE',
        desc: 'Signals & systems, 8085 microprocessors, AC circuits, and op-amps.',
        keywords: ['ece', 'eee', 'signals', 'microprocessor', 'rlc']
      },
      {
        id: 'mechanical-eng',
        label: 'Mechanical Engineering',
        kind: 'topic',
        topic: 'Mechanical Engineering',
        desc: 'Thermodynamics, fluid mechanics, Carnot cycles, and strength of materials.',
        keywords: ['mech', 'thermodynamics', 'fluid', 'beam']
      },
      {
        id: 'civil-eng',
        label: 'Civil Engineering',
        kind: 'topic',
        topic: 'Civil Engineering',
        desc: 'Surveying, concrete tech, RCC, soil mechanics, and hydraulics.',
        keywords: ['civil', 'concrete', 'surveying', 'soil']
      },
      {
        id: 'chemical-eng',
        label: 'Chemical Engineering',
        kind: 'topic',
        topic: 'Chemical Engineering',
        desc: 'Mass transfer, heat conduction, reactors (CSTR/PFR), and distillation.',
        keywords: ['chemical', 'reactor', 'distillation', 'mass transfer']
      }
    ]
  },
  {
    id: 'programming',
    title: 'Programming',
    icon: '{ }',
    desc: 'Language mastery and code-output tracing in C, C++, Java, C#, Python & JS.',
    items: [
      {
        id: 'c-programming',
        label: 'C Programming',
        kind: 'topic',
        topic: 'C Programming',
        desc: 'Pointers, arrays, static variables, recursion, bitwise operators, and sizeof.',
        keywords: ['c', 'pointers', 'malloc', 'recursion']
      },
      {
        id: 'cpp-programming',
        label: 'C++ Programming',
        kind: 'topic',
        topic: 'C++ Programming',
        desc: 'STL containers, smart pointers, RAII, lambdas, and OOP in C++.',
        keywords: ['cpp', 'c++', 'stl', 'unique_ptr', 'vector']
      },
      {
        id: 'java-programming',
        label: 'Java Programming',
        kind: 'group',
        desc: 'Core Java, Collections, JVM caching, and Object-Oriented design.',
        topics: ['Java Programming', 'OOP Concepts'],
        keywords: ['java', 'jvm', 'hashmap', 'oop', 'collections']
      },
      {
        id: 'csharp-dotnet',
        label: 'C# Programming',
        kind: 'topic',
        topic: 'C# & .NET',
        desc: 'CLR, LINQ deferred execution, async/await, and structs vs classes.',
        keywords: ['csharp', 'c#', 'dotnet', 'linq']
      },
      {
        id: 'python-js-web',
        label: 'Python & JavaScript',
        kind: 'topic',
        topic: 'Web, JS & Python',
        desc: 'Event loop microtasks, closures, Python slicing, mutability & React.',
        keywords: ['python', 'javascript', 'js', 'react', 'async']
      }
    ]
  },
  {
    id: 'online-tests',
    title: 'Online Tests',
    icon: '📋',
    desc: 'Full-length timed mock assessments drawn exclusively from the Mock Test bank.',
    items: [
      {
        id: 'test-aptitude',
        label: 'Aptitude Test',
        kind: 'mock',
        title: 'Online Aptitude Mock',
        topics: ARITHMETIC_TOPICS,
        desc: 'Timed exam across all arithmetic aptitude chapters.',
        keywords: ['aptitude mock', 'quant test']
      },
      {
        id: 'test-verbal',
        label: 'Verbal Ability Test',
        kind: 'mock',
        title: 'Verbal Ability Mock',
        topics: ['Verbal Ability'],
        desc: 'Timed passages, para-jumbles, error spotting, and vocabulary.',
        keywords: ['english test', 'verbal mock']
      },
      {
        id: 'test-reasoning',
        label: 'Logical Reasoning Test',
        kind: 'mock',
        title: 'Logical Reasoning Mock',
        topics: ['Logical Reasoning', 'Reasoning & Series', 'Odd Man Out', 'Verbal Reasoning', 'Non Verbal Reasoning'],
        desc: 'Timed puzzles, series, syllogisms, and visual reasoning.',
        keywords: ['reasoning test', 'reasoning mock']
      },
      {
        id: 'test-c',
        label: 'C Programming Test',
        kind: 'mock',
        title: 'C Programming Mock',
        topics: ['C Programming'],
        desc: 'Timed C pointer, recursion, and bitwise code-trace test.',
        keywords: ['c test', 'c mock']
      },
      {
        id: 'test-tech-cs',
        label: 'Technical CS Mock',
        kind: 'mock',
        title: 'Mixed Technical CS Mock',
        topics: TECH_ALL,
        desc: 'Timed mock across DSA, C/C++/Java, DBMS, OS, CN, and Web/Python.',
        keywords: ['technical mock', 'cs mock', 'coding mock']
      },
      {
        id: 'test-full-placement',
        label: 'Full Placement Mock',
        kind: 'mock',
        title: 'Full Placement Mock',
        topics: [...ARITHMETIC_TOPICS, 'Data Interpretation', 'Logical Reasoning', 'Verbal Ability', 'Placement Papers', ...TECH_ALL],
        desc: 'All-in-one timed placement exam (Aptitude + Reasoning + Verbal + CS).',
        keywords: ['full mock', 'placement test', 'company mock']
      }
    ]
  },
  {
    id: 'technical-mcqs',
    title: 'Technical MCQs',
    icon: '💻',
    desc: 'Core computer science and electronics objective questions for technical rounds.',
    items: [
      {
        id: 'networking-mcqs',
        label: 'Networking Questions',
        kind: 'topic',
        topic: 'Computer Networks',
        desc: 'OSI model, IPv4 subnetting, TCP congestion control, and protocols.',
        keywords: ['cn', 'tcp', 'ip', 'subnet', 'osi', 'dns']
      },
      {
        id: 'database-mcqs',
        label: 'Database Questions',
        kind: 'topic',
        topic: 'DBMS & SQL',
        desc: 'SQL joins & aggregation, candidate keys, BCNF, ACID, and B+ trees.',
        keywords: ['dbms', 'sql', 'normalization', 'acid', 'join']
      },
      {
        id: 'basic-electronics',
        label: 'Basic Electronics',
        kind: 'topic',
        topic: 'Basic Electronics',
        desc: 'Diodes, Zener regulators, BJT gain, MOSFETs, and rectifiers.',
        keywords: ['diode', 'bjt', 'mosfet', 'zener', 'electronics']
      },
      {
        id: 'digital-electronics',
        label: 'Digital Electronics',
        kind: 'topic',
        topic: 'Number Systems & Logic',
        desc: 'Binary/hex/2s complement, Boolean simplification, Gray code, flip-flops.',
        keywords: ['digital', 'gates', 'boolean', 'binary', 'flip-flop']
      },
      {
        id: 'os-dsa-mcqs',
        label: 'OS & Data Structures',
        kind: 'group',
        desc: 'CPU scheduling, virtual memory, trees, heaps, graphs, and complexity.',
        topics: ['Operating Systems', 'Data Structures & Algorithms'],
        keywords: ['os', 'dsa', 'paging', 'tree', 'graph', 'heap']
      }
    ]
  },
  {
    id: 'technical-short',
    title: 'Technical Short Answers',
    icon: '📝',
    desc: 'Interview-style conceptual questions across QA, C, SQL, Networking, and Systems.',
    items: [
      {
        id: 'software-testing',
        label: 'Software Testing',
        kind: 'topic',
        topic: 'Software Testing',
        desc: 'BVA, regression, verification vs validation, and coverage.',
        keywords: ['qa', 'testing', 'unit test', 'regression']
      },
      {
        id: 'c-basics-short',
        label: 'The C Language Basics',
        kind: 'topic',
        topic: 'C Programming',
        desc: 'Pointers, storage classes, undefined behavior, and memory layout.',
        keywords: ['c basics', 'pointer', 'sizeof']
      },
      {
        id: 'sql-server-short',
        label: 'SQL & RDBMS Concepts',
        kind: 'topic',
        topic: 'DBMS & SQL',
        desc: 'Indexes, NULL handling in aggregates, window functions, and isolation.',
        keywords: ['sql server', 'rdbms', 'window function']
      },
      {
        id: 'networking-short',
        label: 'Networking Concepts',
        kind: 'topic',
        topic: 'Computer Networks',
        desc: '3-way handshake, Keep-Alive, ARP, UDP vs TCP, and BDP.',
        keywords: ['handshake', 'http', 'arp']
      },
      {
        id: 'system-oop-short',
        label: 'System Design & OOP',
        kind: 'group',
        desc: 'CAP theorem, caching, consistent hashing, SOLID, and OOP traps.',
        topics: ['System & OOP Concepts', 'OOP Concepts'],
        keywords: ['cap', 'cache', 'solid', 'rest', 'oop']
      }
    ]
  },
  {
    id: 'medical-science',
    title: 'Medical Science',
    icon: '🧬',
    desc: 'Life sciences & bio-engineering MCQs for competitive and biotech exams.',
    items: [
      {
        id: 'microbiology',
        label: 'Microbiology',
        kind: 'topic',
        topic: 'Microbiology',
        desc: 'Gram staining, autoclaving, bacterial growth curves, and virology.',
        keywords: ['bacteria', 'gram', 'autoclave', 'virus']
      },
      {
        id: 'biochemistry',
        label: 'Biochemistry',
        kind: 'topic',
        topic: 'Biochemistry',
        desc: 'Proteins, DNA pairing, glycolysis, and enzyme kinetics.',
        keywords: ['enzyme', 'atp', 'dna', 'amino acid']
      },
      {
        id: 'biotechnology',
        label: 'Biotechnology',
        kind: 'topic',
        topic: 'Biotechnology',
        desc: 'PCR, CRISPR-Cas9, ELISA, cloning vectors, and electrophoresis.',
        keywords: ['pcr', 'crispr', 'elisa', 'cloning']
      },
      {
        id: 'biochemical-eng',
        label: 'Biochemical Engineering',
        kind: 'topic',
        topic: 'Biochemical Engineering',
        desc: 'Monod kinetics, bioreactor kLa, chemostats, and chromatography.',
        keywords: ['fermenter', 'monod', 'bioreactor']
      }
    ]
  },
  {
    id: 'puzzles',
    title: 'Puzzles',
    icon: '🧩',
    desc: 'Brain teasers, number & letter matrices, logical riddles, clocks, and Sudoku.',
    items: [
      {
        id: 'sudoku',
        label: 'Sudoku & Grid Logic',
        kind: 'topic',
        topic: 'Sudoku & Grid Logic',
        desc: 'Latin squares, killer-cage deductions, and row/box constraints.',
        keywords: ['sudoku', 'latin square', 'grid']
      },
      {
        id: 'number-puzzles',
        label: 'Number Puzzles',
        kind: 'topic',
        topic: 'Number Puzzles',
        desc: 'Missing number grids, magic squares, and cryptarithmetic.',
        keywords: ['number grid', 'magic square', 'missing number']
      },
      {
        id: 'missing-letters',
        label: 'Missing Letters Puzzles',
        kind: 'topic',
        topic: 'Missing Letters Puzzles',
        desc: 'Alphabet matrices and progressive letter-grid patterns.',
        keywords: ['alphabet', 'letter grid']
      },
      {
        id: 'logical-puzzles',
        label: 'Logical Puzzles',
        kind: 'topic',
        topic: 'Logical Puzzles',
        desc: 'Coin weighing, bridge crossing, bulbs/switches, knights & knaves.',
        keywords: ['riddle', 'coins', 'knights', 'switches']
      },
      {
        id: 'clock-puzzles',
        label: 'Clock Puzzles',
        kind: 'topic',
        topic: 'Clock Puzzles',
        desc: 'Coinciding hands, mirror clock time, and faulty clock calculations.',
        keywords: ['clock', 'mirror time', 'angle']
      }
    ]
  }
]

// Resolve a list of topic names to valid indices in T
export function resolveTopicIndices(names = []) {
  return names.map(topicIndex).filter(i => i >= 0)
}

// Search across all sections, sub-parts, and individual topics
export function searchLibrary(rawQuery) {
  const q = (rawQuery || '').trim().toLowerCase()
  if (!q) return []
  const terms = q.split(/\s+/).filter(Boolean)
  const matches = (str, kws = []) => {
    const hay = (str + ' ' + kws.join(' ')).toLowerCase()
    return terms.every(t => hay.includes(t))
  }

  const results = []
  const seenKeys = new Set()

  // 1. Sub-parts from Library Sections
  for (const sec of LIBRARY_SECTIONS) {
    for (const item of sec.items) {
      if (matches(`${sec.title} ${item.label} ${item.desc}`, item.keywords)) {
        const key = 'item:' + item.id
        if (!seenKeys.has(key)) {
          seenKeys.add(key)
          results.push({
            type: 'subpart',
            key,
            label: item.label,
            section: sec.title,
            icon: sec.icon,
            desc: item.desc,
            sectionObj: sec,
            itemObj: item
          })
        }
      }
    }
  }

  // 2. Individual topics in T (all 70+ chapters!)
  T.forEach((t, idx) => {
    if (matches(`${t.n} ${t.c}`)) {
      const key = 'topic:' + idx
      if (!seenKeys.has(key)) {
        seenKeys.add(key)
        results.push({
          type: 'topic',
          key,
          label: t.n,
          section: t.c,
          icon: t.ic,
          desc: `${t.q.length + (t.g ? 20 : 0)}+ Practice · ${t.mq.length + (t.mg ? 20 : 0)}+ Mock Qs`,
          topicIdx: idx
        })
      }
    }
  })

  return results.slice(0, 24)
}
