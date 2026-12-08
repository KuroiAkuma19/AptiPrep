import { r, pk, shuf, mk, mkS } from './helpers.js'

// Each entry: { c, n, ic, q: [...], mq: [...], g?, mg?, sub? }
// q = Practice questions, mq = Mock-only questions (zero overlap!)

export const NEW_TOPICS = [
  // ================= VERBAL & REASONING EXTENSIONS =================
  {
    c: 'Reasoning',
    n: 'Verbal Reasoning',
    ic: '🗣',
    q: [
      [
        "Arrange in a meaningful logical sequence:\n1. Diagnosis  2. Doctor  3. Recovery  4. Medicine  5. Illness",
        ["5, 2, 1, 4, 3", "2, 5, 1, 4, 3", "5, 1, 2, 4, 3", "1, 2, 5, 4, 3"],
        0,
        "First comes Illness (5) → visit Doctor (2) → Diagnosis (1) → Medicine (4) → Recovery (3).",
        "Easy"
      ],
      [
        "Which Venn diagram relationship best represents: Engineers, Software Developers, Musicians?",
        [
          "Software Developers completely inside Engineers; Musicians partially overlapping both",
          "Three completely disjoint circles",
          "All three nested concentrically",
          "Musicians completely inside Software Developers"
        ],
        0,
        "Every software developer (in this set) is an engineer, while musicians can overlap with both.",
        "Medium"
      ],
      [
        "In a row of 40 students facing North, Riya is 12th from the left end and Aarav is 15th from the right end. How many students sit between Riya and Aarav?",
        ["13", "14", "12", "15"],
        0,
        "40 − (12 + 15) = 13 students between them.",
        "Medium"
      ],
      [
        "A is the brother of B. C is the father of A. D is the brother of E, and E is the daughter of B. Who is the uncle of D?",
        ["A", "C", "B", "E"],
        0,
        "D and E are children of B; A is B's brother ⇒ A is D's uncle.",
        "Medium"
      ],
      [
        "Arrange logically: 1. Key  2. Door  3. Lock  4. Room  5. Light Switch",
        ["1, 3, 2, 4, 5", "1, 2, 3, 4, 5", "3, 1, 2, 4, 5", "2, 1, 3, 4, 5"],
        0,
        "Use Key (1) → open Lock (3) → open Door (2) → enter Room (4) → turn on Light Switch (5).",
        "Easy"
      ],
      [
        "A shepherd had 17 sheep. All but 9 died. How many sheep are left alive?",
        ["9", "8", "17", "0"],
        0,
        "'All but 9 died' means 9 survived.",
        "Easy"
      ]
    ],
    mq: [
      [
        "In a survey of 120 students:\n• 65 play Cricket, 55 play Football, and 45 play Badminton.\n• 25 play both Cricket & Football, 20 play Football & Badminton, and 15 play Cricket & Badminton.\n• 10 play all three sports.\nHow many students play NONE of the three sports?",
        ["5", "10", "15", "0"],
        0,
        "Union = 65 + 55 + 45 − (25 + 20 + 15) + 10 = 165 − 60 + 10 = 115. None = 120 − 115 = 5.",
        "Hard"
      ],
      [
        "Eligibility criteria for a Senior Analyst role:\n(i) Graduate with ≥ 65% marks.\n(ii) At least 2 years of SQL experience.\n(iii) Age ≤ 28 years on 1 Jan 2026.\nException: If (ii) fails, refer to VP Analytics provided the candidate has ≥ 75% marks.\n\nNeha is 26 years old, scored 78% in B.Tech, and has 1 year of SQL experience. What decision applies?",
        [
          "Refer to VP Analytics",
          "Select directly",
          "Reject the candidate",
          "Data inadequate"
        ],
        0,
        "She satisfies (i) 78% ≥ 65% and (iii) 26 ≤ 28, fails (ii) 1 yr < 2 yrs, and meets exception (78% ≥ 75%) ⇒ Refer to VP Analytics.",
        "Hard"
      ],
      [
        "If 'WORK' is coded as 4-12-9-16 (reverse alphabet positions: Z=1, Y=2, ..., A=26), how is 'DONE' coded?",
        ["23-12-13-22", "22-12-13-23", "23-13-12-22", "4-15-14-5"],
        0,
        "Reverse rank = 27 − normal rank: D(27−4=23), O(27−15=12), N(27−14=13), E(27−5=22) ⇒ 23-12-13-22.",
        "Hard"
      ],
      [
        "At a conference, every attendee shook hands once with every other attendee. If 66 handshakes took place in total, how many people attended?",
        ["12", "11", "13", "10"],
        0,
        "n(n − 1)/2 = 66 ⇒ n(n − 1) = 132 = 12 × 11 ⇒ n = 12.",
        "Medium"
      ]
    ]
  },
  {
    c: 'Reasoning',
    n: 'Non Verbal Reasoning',
    ic: '🔷',
    q: [
      [
        "A standard 6-faced die is shown with 1 on top, 2 in front, and 3 on the right. If the sum of opposite faces is 7, which number is on the bottom face?",
        ["6", "5", "4", "2"],
        0,
        "Opposite to top (1) is 7 − 1 = 6.",
        "Easy"
      ],
      [
        "What is the mirror image of the capital word 'AMBULANCE' when held before a vertical mirror on the right?",
        [
          "Reversed letter order E-C-N-A-L-U-B-M-A with each asymmetric letter laterally inverted",
          "Same order A-M-B-U-L-A-N-C-E upside down",
          "Reversed order E-C-N-A-L-U-B-M-A with upright non-inverted letters",
          "Identical to AMBULANCE"
        ],
        0,
        "A vertical mirror reverses left-right order AND laterally flips asymmetric letters (B, L, N, C, E).",
        "Easy"
      ],
      [
        "A solid cube of side 4 cm is painted red on all six faces and then cut into smaller 1 cm cubes. How many small cubes have NO face painted at all?",
        ["8", "16", "24", "12"],
        0,
        "Unpainted inner cubes = (n − 2)³ = (4 − 2)³ = 8.",
        "Medium"
      ],
      [
        "In a water reflection (horizontal mirror below the figure), which capital letters look identical to themselves?",
        ["B, C, D, E, H, I, K, O, X", "A, M, T, U, V, W, Y", "F, G, J, L, N, P, Q", "R, S, Z"],
        0,
        "Letters with horizontal symmetry (top-bottom match) remain unchanged in water images: B, C, D, E, H, I, K, O, X.",
        "Medium"
      ],
      [
        "A square sheet of paper is folded in half vertically, then folded in half horizontally, and a circular hole is punched at the center of the folded quarter. When completely unfolded, how many holes appear?",
        ["4", "2", "1", "8"],
        0,
        "Two folds create 2 × 2 = 4 layers, producing 4 symmetric holes when unfolded.",
        "Easy"
      ]
    ],
    mq: [
      [
        "A 5×5×5 wooden cube is painted blue on all faces and sliced into 125 unit cubes. How many unit cubes have EXACTLY TWO faces painted blue?",
        ["36", "24", "48", "32"],
        0,
        "Edge-only cubes (excluding corners) = 12 × (n − 2) = 12 × (5 − 2) = 36.",
        "Hard"
      ],
      [
        "An unfolded cube net has faces in a '+' cross: top=A, center-row=[B, C, D, E] left-to-right, bottom=F (attached above/below C). Which face is opposite to B when folded into a cube?",
        ["D", "E", "A", "F"],
        0,
        "In a row of 4 faces [B, C, D, E], alternate faces are opposite: B is opposite D, and C is opposite E (A is opposite F).",
        "Hard"
      ],
      [
        "In a 4×4×4 painted cube cut into 64 unit cubes, how many unit cubes have EXACTLY ONE face painted?",
        ["24", "16", "32", "12"],
        0,
        "Center-of-face cubes = 6 × (n − 2)² = 6 × 2² = 24.",
        "Medium"
      ],
      [
        "A polygon sequence adds 1 side and rotates an internal arrow 45° clockwise at each step:\nStep 1: Triangle, arrow North (0°)\nStep 2: Square, arrow NE (45°)\nStep 3: Pentagon, arrow East (90°)\nWhat appears in Step 5?",
        [
          "Heptagon (7 sides), arrow South (180°)",
          "Hexagon (6 sides), arrow SE (135°)",
          "Heptagon (7 sides), arrow SW (225°)",
          "Octagon (8 sides), arrow South (180°)"
        ],
        0,
        "Step 4 = Hexagon + 135° (SE); Step 5 = Heptagon (7 sides) + 180° (South).",
        "Medium"
      ]
    ]
  },

  // ================= CURRENT AFFAIRS & GK =================
  {
    c: 'Current Affairs & GK',
    n: 'Current Affairs',
    ic: '📰',
    q: [
      [
        "Which Indian space mission achieved a soft landing near the Moon's south pole in August 2023?",
        ["Chandrayaan-3", "Chandrayaan-2", "Aditya-L1", "Gaganyaan-1"],
        0,
        "ISRO's Chandrayaan-3 lander Vikram touched down near the lunar south pole on 23 August 2023.",
        "Easy"
      ],
      [
        "What does 'UPI' stand for in India's digital payments ecosystem?",
        [
          "Unified Payments Interface",
          "Universal Payment Integration",
          "United Banking Interface",
          "Unified Processing Index"
        ],
        0,
        "UPI (Unified Payments Interface) is developed by NPCI for instant inter-bank payments.",
        "Easy"
      ],
      [
        "India's solar observation spacecraft positioned at the Sun-Earth L1 Lagrange point is called:",
        ["Aditya-L1", "Surya-L1", "Mangalyaan-2", "Astrosat-2"],
        0,
        "Aditya-L1 studies the solar corona and chromosphere from the L1 halo orbit.",
        "Easy"
      ],
      [
        "What is ONDC in India's digital commerce initiative?",
        [
          "Open Network for Digital Commerce",
          "Online National Data Center",
          "Open Network for Direct Credit",
          "Official National Delivery Corporation"
        ],
        0,
        "ONDC is an open protocol enabling interoperable e-commerce across platforms.",
        "Medium"
      ],
      [
        "Which EU legislative framework became the world's first comprehensive horizontal AI regulation?",
        ["EU AI Act", "GDPR-2", "Digital Markets Directive", "Schengen Tech Pact"],
        0,
        "The EU AI Act classifies AI systems by risk tiers and regulates high-risk deployments.",
        "Medium"
      ]
    ],
    mq: [
      [
        "Which Indian payment system was linked with Singapore's PayNow for instant cross-border P2P remittances?",
        ["UPI", "NEFT", "RTGS", "AEPS"],
        0,
        "The UPI–PayNow linkage allows real-time cross-border transfers between India and Singapore.",
        "Medium"
      ],
      [
        "In semiconductor policy, what does 'Fab' refer to in India's Semiconductor Mission?",
        [
          "Wafer fabrication plant manufacturing integrated circuits",
          "Software testing laboratory",
          "Fiber-optic submarine cable terminal",
          "Battery recycling facility"
        ],
        0,
        "A semiconductor fab manufactures silicon wafers and chips.",
        "Easy"
      ],
      [
        "Which organization publishes the Global Innovation Index (GII) annually?",
        ["WIPO", "WTO", "IMF", "UNESCO"],
        0,
        "The World Intellectual Property Organization (WIPO) publishes the Global Innovation Index.",
        "Medium"
      ],
      [
        "India's Central Bank Digital Currency (CBDC) pilot launched by the RBI is commonly known as:",
        ["e₹ (Digital Rupee)", "BharatCoin", "UPI-Crypto", "IndiCash"],
        0,
        "RBI launched wholesale and retail pilots of the Digital Rupee (e₹).",
        "Easy"
      ]
    ]
  },
  {
    c: 'Current Affairs & GK',
    n: 'Basic General Knowledge',
    ic: '📚',
    q: [
      [
        "Which Article of the Indian Constitution guarantees the Right to Equality before the Law?",
        ["Article 14", "Article 19", "Article 21", "Article 32"],
        0,
        "Article 14 guarantees equality before the law and equal protection of the laws.",
        "Medium"
      ],
      [
        "Which is the longest river flowing entirely within India?",
        ["Godavari", "Ganga", "Brahmaputra", "Indus"],
        0,
        "The Godavari (~1,465 km) is the longest river flowing wholly within India.",
        "Medium"
      ],
      [
        "Who chaired the Drafting Committee of the Constituent Assembly of India?",
        ["Dr. B. R. Ambedkar", "Dr. Rajendra Prasad", "Jawaharlal Nehru", "Sardar Vallabhbhai Patel"],
        0,
        "Dr. B. R. Ambedkar chaired the Drafting Committee; Dr. Rajendra Prasad was President of the Assembly.",
        "Easy"
      ],
      [
        "Which planet in our solar system has the highest surface temperature due to a runaway greenhouse effect?",
        ["Venus", "Mercury", "Mars", "Jupiter"],
        0,
        "Venus's dense CO₂ atmosphere traps heat, making it hotter (~465 °C) than Mercury.",
        "Easy"
      ]
    ],
    mq: [
      [
        "Which Constitutional Amendment lowered the voting age in India from 21 to 18 years?",
        ["61st Amendment (1988)", "42nd Amendment (1976)", "44th Amendment (1978)", "73rd Amendment (1992)"],
        0,
        "The 61st Constitutional Amendment Act reduced the voting age from 21 to 18.",
        "Hard"
      ],
      [
        "Which classical dance form originates from Kerala and uses elaborate painted facial makeup and headgears?",
        ["Kathakali", "Bharatanatyam", "Odissi", "Manipuri"],
        0,
        "Kathakali is a traditional story-play dance from Kerala.",
        "Easy"
      ],
      [
        "The Reserve Bank of India (RBI) was established in 1935 on the recommendation of which commission?",
        ["Hilton Young Commission", "Simon Commission", "Sarkaria Commission", "Mandal Commission"],
        0,
        "The Royal Commission on Indian Currency and Finance (Hilton Young Commission) recommended creating the RBI.",
        "Hard"
      ],
      [
        "Which strait separates India from Sri Lanka?",
        ["Palk Strait", "Strait of Malacca", "Bering Strait", "Strait of Hormuz"],
        0,
        "The Palk Strait connects the Bay of Bengal with Palk Bay between Tamil Nadu and Sri Lanka.",
        "Easy"
      ]
    ]
  },
  {
    c: 'Current Affairs & GK',
    n: 'General Science',
    ic: '🔬',
    q: [
      [
        "What is the SI unit of electrical resistance?",
        ["Ohm (Ω)", "Watt (W)", "Joule (J)", "Coulomb (C)"],
        0,
        "Electrical resistance is measured in Ohms (Ω = V/A).",
        "Easy"
      ],
      [
        "Which gas makes up approximately 78% of Earth's atmosphere?",
        ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon"],
        0,
        "Dry air is ~78% nitrogen, ~21% oxygen, and ~1% argon/trace gases.",
        "Easy"
      ],
      [
        "Which organelle is known as the powerhouse of a eukaryotic cell because it generates ATP?",
        ["Mitochondrion", "Ribosome", "Golgi apparatus", "Lysosome"],
        0,
        "Mitochondria carry out oxidative phosphorylation to produce ATP.",
        "Easy"
      ],
      [
        "Why does the sky appear blue during a clear day?",
        [
          "Rayleigh scattering scatters shorter blue wavelengths more than red wavelengths",
          "Ozone absorbs all red light",
          "Water vapor reflects the oceans",
          "Sunlight contains only blue photons"
        ],
        0,
        "Scattering intensity scales as 1/λ⁴, scattering shorter blue wavelengths strongly.",
        "Medium"
      ]
    ],
    mq: [
      [
        "A concave mirror forms a virtual, erect, and magnified image when the object is placed:",
        [
          "Between the pole (P) and the principal focus (F)",
          "Beyond the center of curvature (C)",
          "At the center of curvature (C)",
          "At infinity"
        ],
        0,
        "Inside the focal length (between P and F), a concave mirror acts as a magnifying makeup/shaving mirror.",
        "Medium"
      ],
      [
        "Which vitamin is fat-soluble and essential for normal blood clotting?",
        ["Vitamin K", "Vitamin C", "Vitamin B12", "Vitamin B1"],
        0,
        "Vitamin K is required for synthesizing clotting factors (prothrombin); A, D, E, K are fat-soluble.",
        "Medium"
      ],
      [
        "What is the pH of a neutral aqueous solution at 25 °C?",
        ["7", "0", "14", "5.5"],
        0,
        "At 25 °C, [H⁺] = 10⁻⁷ M gives pH = 7.",
        "Easy"
      ],
      [
        "Which metal is liquid at standard room temperature (~25 °C)?",
        ["Mercury", "Gallium", "Sodium", "Lead"],
        0,
        "Mercury melts at −38.8 °C and is liquid at room temperature (Gallium melts at 29.8 °C).",
        "Easy"
      ]
    ]
  },
  {
    c: 'Current Affairs & GK',
    n: 'World & Sports GK',
    ic: '🏅',
    q: [
      [
        "Where is the headquarters of the International Court of Justice (ICJ)?",
        ["The Hague, Netherlands", "Geneva, Switzerland", "New York, USA", "Vienna, Austria"],
        0,
        "The ICJ is seated at the Peace Palace in The Hague.",
        "Medium"
      ],
      [
        "Which Grand Slam tennis tournament is played on grass courts?",
        ["Wimbledon", "French Open (Roland Garros)", "US Open", "Australian Open"],
        0,
        "Wimbledon is played on grass; French Open on clay; US & Australian Opens on hard courts.",
        "Easy"
      ],
      [
        "What is the official currency of Japan?",
        ["Yen", "Won", "Yuan", "Ringgit"],
        0,
        "Japan uses the Yen (JPY); South Korea uses Won; China uses Yuan/Renminbi.",
        "Easy"
      ],
      [
        "How many rings are on the Olympic flag, representing the five inhabited continents?",
        ["5", "4", "6", "7"],
        0,
        "Five interlocking rings (blue, yellow, black, green, red) on a white background.",
        "Easy"
      ]
    ],
    mq: [
      [
        "The 'Thomas Cup' and 'Uber Cup' are prestigious international team championships in which sport?",
        ["Badminton", "Table Tennis", "Squash", "Hockey"],
        0,
        "Thomas Cup (men) and Uber Cup (women) are world team badminton tournaments.",
        "Medium"
      ],
      [
        "Which country is known as the 'Land of the Midnight Sun' due to regions north of the Arctic Circle?",
        ["Norway", "Switzerland", "New Zealand", "Chile"],
        0,
        "Northern Norway experiences continuous daylight during summer months.",
        "Easy"
      ],
      [
        "Which city hosted the 2024 Summer Olympic Games?",
        ["Paris", "Tokyo", "Los Angeles", "London"],
        0,
        "Paris hosted the 2024 Summer Olympics (Tokyo 2020/2021, LA 2028).",
        "Easy"
      ],
      [
        "Which international organization oversees global civil aviation standards (headquartered in Montreal)?",
        ["ICAO", "IMO", "WHO", "ITU"],
        0,
        "International Civil Aviation Organization (ICAO) sets global aviation standards.",
        "Medium"
      ]
    ]
  },

  // ================= INTERVIEW =================
  {
    c: 'Interview',
    n: 'Placement Papers',
    ic: '🏢',
    q: [
      [
        "[TCS NQT Pattern] A shopkeeper sells an article at ₹720 after allowing a 10% discount on the marked price and still earns 20% profit. What is the cost price?",
        ["₹600", "₹640", "₹580", "₹650"],
        0,
        "SP = ₹720 = 1.2 × CP ⇒ CP = 720 / 1.2 = ₹600.",
        "Medium"
      ],
      [
        "[Infosys Pattern] In a code language, 'SYSTEM' is written as 'SYSMET' and 'NEARER' as 'AENRER'. How is 'FRACTION' written?",
        ["CARFNOIT", "CARFTION", "FRACNOIT", "ARFCNOIT"],
        0,
        "Split word into two halves and reverse each half: FRAC → CARF, TION → NOIT ⇒ CARFNOIT.",
        "Hard"
      ],
      [
        "[Accenture Pattern] What is the output of this pseudocode?\nint a = 4, b = 6, c = 2;\nif ((a ^ b) > c) a = a + b;\nelse b = b - c;\nprint(a + b)",
        ["16", "10", "8", "12"],
        2,
        "4 ^ 6 = 0100 ^ 0110 = 0010 = 2. Since 2 > 2 is false, the else branch runs: b = 6 − 2 = 4, so a + b = 4 + 4 = 8.",
        "Hard"
      ],
      [
        "[Wipro Pattern] A car travels 1/3 of a distance at 20 km/h, 1/3 at 30 km/h, and 1/3 at 60 km/h. What is the average speed?",
        ["30 km/h", "36 km/h", "35 km/h", "40 km/h"],
        0,
        "3 / (1/20 + 1/30 + 1/60) = 3 / (6/60) = 30 km/h.",
        "Medium"
      ]
    ],
    mq: [
      [
        "[TCS Digital Pattern] How many 5-digit numbers divisible by 4 can be formed using the digits 1, 2, 3, 4, 5 without repetition?",
        ["24", "18", "36", "12"],
        0,
        "Last two digits must be divisible by 4: {12, 24, 32, 52} (4 choices). Remaining 3 digits arrange in 3! = 6 ways ⇒ 4 × 6 = 24.",
        "Hard"
      ],
      [
        "[Capgemini Pseudo-code] Trace the output:\nint f(int n) {\n  if (n <= 1) return 1;\n  if (n % 2 == 0) return f(n / 2);\n  return f(n - 1) + f(n - 2);\n}\nWhat does f(5) return?",
        ["3", "2", "5", "4"],
        0,
        "f(5) = f(4) + f(3). f(4)=f(2)=f(1)=1. f(3)=f(2)+f(1)=1+1=2. Total = 1 + 2 = 3.",
        "Hard"
      ],
      [
        "[Cognizant GenC Pattern] A sum of ₹12,000 invested at compound interest becomes ₹18,000 in 4 years. What will it become after 8 years at the same rate?",
        ["₹27,000", "₹24,000", "₹30,000", "₹25,500"],
        0,
        "Multiplier per 4 years = 18000/12000 = 1.5. After 8 years = 18000 × 1.5 = ₹27,000.",
        "Medium"
      ],
      [
        "[Product OA Pattern] Given an unsorted array of n distinct integers, what is the tightest worst-case time complexity to find the k-th smallest element using Quickselect with median-of-medians pivot?",
        ["O(n)", "O(n log n)", "O(n²)", "O(k log n)"],
        0,
        "Blum-Floyd-Pratt-Rivest-Tarjan median-of-medians guarantees worst-case linear O(n) selection.",
        "Hard"
      ]
    ]
  },
  {
    c: 'Interview',
    n: 'Group Discussion',
    ic: '💬',
    q: [
      [
        "In a Group Discussion (GD), what is the best way to enter if the group is talking simultaneously over each other?",
        [
          "Wait for a brief pause, build constructively on a previous speaker's valid point, and present a structured perspective",
          "Speak louder than everyone else until they stop",
          "Stay completely silent until the moderator calls your name",
          "Directly criticize the weakest speaker's idea"
        ],
        0,
        "Moderators evaluate active listening, composure, and value-adding synthesis over volume.",
        "Easy"
      ],
      [
        "Which framework helps structure points quickly during a 2-minute GD preparation window?",
        [
          "PESTLE (Political, Economic, Social, Technological, Legal, Environmental) or Pros/Cons/Way-Forward",
          "Repeating the prompt word for word",
          "Listing unrelated personal hobbies",
          "Memorizing dictionary definitions"
        ],
        0,
        "Multi-dimensional frameworks (PESTLE, stakeholder view) produce balanced, non-repetitive points.",
        "Easy"
      ],
      [
        "If an abstract GD topic is given (e.g., 'Blue vs Red'), what should the opener ideally do?",
        [
          "Define a concrete interpretation/lens (e.g., logic vs passion, stability vs disruption) so the group has direction",
          "Argue that the topic makes no sense",
          "Talk about their favorite color for 3 minutes",
          "Immediately ask everyone to vote"
        ],
        0,
        "Framing an abstract topic into meaningful real-world dimensions demonstrates leadership.",
        "Medium"
      ]
    ],
    mq: [
      [
        "When summarizing a Group Discussion at the end, what makes a strong conclusion?",
        [
          "Synthesizing the key consensus and major viewpoints raised by the group objectively without introducing brand-new arguments",
          "Claiming only your own opening point was right",
          "Introducing an unrelated controversial statistic",
          "Reading out each participant's name and score"
        ],
        0,
        "A good summary captures the group's collective synthesis neutrally and concisely.",
        "Medium"
      ],
      [
        "During a case-based GD, a teammate quotes a clearly incorrect statistic. How should you handle it?",
        [
          "Politely pivot with 'Adding a quick perspective/clarification...' without humiliating the speaker",
          "Publicly mock the teammate's math skills",
          "Repeat the wrong statistic as your own",
          "Stop participating for the rest of the GD"
        ],
        0,
        "Respectful correction preserves team dynamics and shows maturity.",
        "Medium"
      ],
      [
        "What primarily differentiates a high-scoring GD participant from someone who speaks the most minutes?",
        [
          "Quality of insight, active listening, bringing quiet members in, and keeping the group on track",
          "Longest continuous monologue",
          "Using the most complex jargon",
          "Interrupting others first"
        ],
        0,
        "Airtime without substance hurts scores; clarity, collaboration, and direction-setting stand out.",
        "Easy"
      ]
    ]
  },
  {
    c: 'Interview',
    n: 'HR Interview',
    ic: '🙋',
    q: [
      [
        "What does the 'STAR' method stand for when answering behavioral HR interview questions?",
        [
          "Situation, Task, Action, Result",
          "Strength, Talent, Attitude, Review",
          "Strategy, Team, Analysis, Report",
          "Skill, Training, Achievement, Role"
        ],
        0,
        "STAR structures behavioral stories around Situation, Task, Action, and measurable Result.",
        "Easy"
      ],
      [
        "When asked 'What is your biggest weakness?', what is the strongest approach?",
        [
          "Share a real, non-critical skill gap and explain concrete steps you are taking to improve it",
          "Claim 'I have no weaknesses at all'",
          "Disguise a boast like 'I work too hard and care too much'",
          "Mention a fatal flaw for the role (e.g., 'I hate meeting deadlines')"
        ],
        0,
        "Self-awareness paired with actionable improvement shows honesty and growth mindset.",
        "Easy"
      ],
      [
        "How should a fresher best answer 'Tell me about yourself' in an HR round?",
        [
          "A concise 60–90 second arc covering education/skills, key projects or internships, and why this role excites you",
          "Reciting your entire resume line by line from primary school",
          "Only sharing family background and hobbies",
          "Saying 'It's all on my resume'"
        ],
        0,
        "Present–Past–Future structure tailored to the role works best.",
        "Easy"
      ]
    ],
    mq: [
      [
        "If an interviewer asks 'Why should we NOT hire you?' or challenges a low semester grade, what is the best response?",
        [
          "Acknowledge the gap honestly without excuses, highlight what you learned, and point to recent consistent performance",
          "Blame the professor or grading system aggressively",
          "Refuse to answer the question",
          "Invent a medical excuse on the spot"
        ],
        0,
        "Ownership + upward trajectory demonstrates resilience and integrity.",
        "Medium"
      ],
      [
        "You have two competing offers or are asked 'Where do you see yourself in 5 years?'. What do interviewers look for?",
        [
          "Realistic alignment between your growth goals (deepening domain mastery, mentoring) and the company's career path",
          "Saying 'Running my own competing startup in 2 years'",
          "Saying 'I don't plan ahead at all'",
          "Asking how fast you can switch teams"
        ],
        0,
        "Companies look for realistic ambition aligned with growing inside the organization.",
        "Medium"
      ],
      [
        "At the end of an interview, the panel asks 'Do you have any questions for us?'. What should you do?",
        [
          "Ask thoughtful questions about team engineering practices, onboarding expectations, or current challenges",
          "Say 'No, nothing at all' immediately",
          "Ask 'Did I get selected?'",
          "Ask only about leave policy and cafeteria timings"
        ],
        0,
        "Thoughtful questions show genuine curiosity and preparation.",
        "Easy"
      ]
    ]
  },
  {
    c: 'Interview',
    n: 'Technical Interview',
    ic: '💻',
    q: [
      [
        "In a coding interview, before writing code for a problem, what should you do first?",
        [
          "Clarify constraints, edge cases, input sizes, and explain your brute-force vs optimal approach",
          "Immediately type code silently for 10 minutes",
          "Ask the interviewer to write the base case",
          "Guess the output format without checking"
        ],
        0,
        "Clarifying constraints and aligning on the algorithm first prevents wasted effort and shows structured thinking.",
        "Easy"
      ],
      [
        "Why might you choose a Hash Table over a Balanced BST (like std::map / TreeMap)?",
        [
          "Expected O(1) lookup/insert vs O(log n), when sorted key order or range queries are not needed",
          "Hash tables guarantee worst-case O(1) without collisions",
          "Hash tables always use less memory than arrays",
          "Balanced BSTs cannot store integer keys"
        ],
        0,
        "Hash tables trade ordering/range queries for O(1) average lookup.",
        "Medium"
      ],
      [
        "When explaining a project on your resume during a technical interview, what carries the most weight?",
        [
          "Architecture choices, trade-offs you made, bottlenecks you fixed, and your exact individual contribution",
          "Reading out the GitHub README word for word",
          "Listing every npm package installed",
          "Claiming there were zero bugs or trade-offs"
        ],
        0,
        "Interviewers probe ownership, trade-offs, and debugging depth.",
        "Easy"
      ]
    ],
    mq: [
      [
        "An API endpoint is experiencing high read latency because a complex SQL aggregation runs on every request. Which combination best scales reads?",
        [
          "Read-through caching (e.g., Redis) with sensible TTL/invalidation plus appropriate DB indexes or read replicas",
          "Switching from HTTPS to HTTP",
          "Removing all primary keys from the table",
          "Increasing client timeout to 5 minutes"
        ],
        0,
        "Caching hot aggregations, indexing query predicates, and offloading reads to replicas directly solve read bottlenecks.",
        "Hard"
      ],
      [
        "Why is `SELECT *` discouraged in production microservices?",
        [
          "It fetches unnecessary columns (extra network/disk I/O), breaks covering index optimizations, and can break callers on schema changes",
          "SQL databases forbid `SELECT *` inside transactions",
          "`SELECT *` locks the entire database forever",
          "`SELECT *` returns rows in random order unless sorted"
        ],
        0,
        "Selecting only required columns improves index-only scans, lowers payload size, and decouples schema evolution.",
        "Medium"
      ],
      [
        "In Git, when should you prefer `git revert` over `git reset --hard`?",
        [
          "When undoing a commit already pushed to a shared branch, because `revert` creates a safe new undo commit without rewriting shared history",
          "Only when deleting untracked local files",
          "When you want to permanently erase commits from `git log`",
          "They execute the exact same operation"
        ],
        0,
        "`git revert` preserves shared commit history; `reset --hard` rewrites branch history.",
        "Medium"
      ]
    ]
  },

  // ================= ENGINEERING =================
  {
    c: 'Engineering',
    n: 'CSE & IT Core',
    ic: '🖥',
    q: [
      [
        "In Computer Architecture, what is the purpose of a CPU write-back cache policy compared to write-through?",
        [
          "Writes update only the cache line initially and propagate to main memory when evicted, reducing memory traffic",
          "Every write bypasses the cache completely",
          "Data is never written to main memory",
          "Cache lines become read-only"
        ],
        0,
        "Write-back marks modified lines dirty and writes to RAM on eviction, saving bus bandwidth.",
        "Medium"
      ],
      [
        "Which formal language class is recognized by a Deterministic Finite Automaton (DFA)?",
        ["Regular languages", "Context-free languages", "Context-sensitive languages", "Recursively enumerable languages"],
        0,
        "DFAs and NFAs accept exactly the class of regular languages.",
        "Easy"
      ],
      [
        "In a 5-stage RISC pipeline (IF, ID, EX, MEM, WB), what hazard occurs when an instruction depends on the result of a previous instruction still in the pipeline?",
        ["Data hazard", "Structural hazard", "Control hazard", "Page fault"],
        0,
        "Read-after-write (RAW) dependency between consecutive instructions is a data hazard (mitigated by forwarding/stalling).",
        "Medium"
      ],
      [
        "Which phase of a compiler checks type compatibility and variable declarations?",
        ["Semantic analysis", "Lexical analysis", "Code optimization", "Assembly"],
        0,
        "Lexical = tokens; Syntax = parse tree; Semantic = type checking & scope rules.",
        "Easy"
      ]
    ],
    mq: [
      [
        "Which problem is decidable for Context-Free Grammars (CFGs) but undecidable for arbitrary Turing Machines?",
        [
          "Emptiness of the language L(G) = ∅",
          "Equivalence L(G₁) = L(G₂)",
          "Ambiguity of an arbitrary CFG",
          "Halting on arbitrary input"
        ],
        0,
        "Testing whether a CFG generates at least one string (emptiness) is decidable; CFG equivalence and ambiguity are undecidable.",
        "Hard"
      ],
      [
        "A direct-mapped cache has 64 lines and a block size of 16 bytes. If physical addresses are 32 bits, how many bits are in the Tag field?",
        ["22 bits", "20 bits", "24 bits", "18 bits"],
        0,
        "Block offset = log₂(16) = 4 bits; Index = log₂(64) = 6 bits; Tag = 32 − 6 − 4 = 22 bits.",
        "Hard"
      ],
      [
        "In Amdahl's Law, if 80% of a program can be parallelized infinitely fast and 20% is strictly sequential, what is the maximum theoretical speedup?",
        ["5×", "4×", "10×", "8×"],
        0,
        "Speedup_max = 1 / (1 − p) = 1 / 0.20 = 5×.",
        "Medium"
      ],
      [
        "What is the Cyclomatic Complexity V(G) of a control-flow graph with 10 nodes, 13 edges, and 1 connected component?",
        ["5", "4", "3", "6"],
        0,
        "V(G) = E − N + 2P = 13 − 10 + 2(1) = 5.",
        "Hard"
      ]
    ]
  },
  {
    c: 'Engineering',
    n: 'ECE & EEE',
    ic: '⚡',
    q: [
      [
        "According to the Nyquist-Shannon sampling theorem, to reconstruct a band-limited signal with maximum frequency f_max without aliasing, the sampling rate f_s must satisfy:",
        ["f_s ≥ 2 f_max", "f_s ≥ f_max", "f_s ≥ f_max / 2", "f_s ≥ 4 f_max"],
        0,
        "Sampling at least twice the highest frequency component avoids spectral overlap (aliasing).",
        "Easy"
      ],
      [
        "In an 8085 microprocessor, how wide are the address bus and data bus respectively?",
        ["16-bit address bus, 8-bit data bus", "8-bit address, 8-bit data", "16-bit address, 16-bit data", "20-bit address, 8-bit data"],
        0,
        "The 8085 addresses 2¹⁶ = 64 KB with a 16-bit address bus and processes 8-bit data.",
        "Easy"
      ],
      [
        "In a pure inductive AC circuit, what is the phase relationship between voltage and current?",
        [
          "Current lags voltage by 90°",
          "Current leads voltage by 90°",
          "They are in phase (0°)",
          "Current lags voltage by 180°"
        ],
        0,
        "In an inductor (ELI), voltage leads current by 90°; in a capacitor (ICE), current leads voltage by 90°.",
        "Medium"
      ],
      [
        "What is the equivalent resistance of two 12 Ω resistors connected in parallel?",
        ["6 Ω", "24 Ω", "12 Ω", "3 Ω"],
        0,
        "R_eq = (12 × 12) / (12 + 12) = 6 Ω.",
        "Easy"
      ]
    ],
    mq: [
      [
        "A series RLC circuit has R = 10 Ω, X_L = 40 Ω, and X_C = 40 Ω at resonance. What is the circuit impedance and power factor?",
        ["Z = 10 Ω, power factor = 1 (unity)", "Z = 80 Ω, power factor = 0", "Z = 50 Ω, power factor = 0.5", "Z = 10 Ω, power factor = 0"],
        0,
        "At resonance X_L = X_C so reactive parts cancel: Z = R = 10 Ω and pf = cos(0°) = 1.",
        "Medium"
      ],
      [
        "For an ideal operational amplifier (op-amp) in negative feedback, which two properties hold (virtual short)?",
        [
          "Input current into inverting/non-inverting pins is 0, and V+ ≈ V−",
          "Output impedance is infinite and gain is 1",
          "Input impedance is 0 and output current is 0",
          "Bandwidth is strictly 50 Hz"
        ],
        0,
        "Infinite input impedance draws zero current, and infinite open-loop gain drives differential input voltage to ~0.",
        "Hard"
      ],
      [
        "In a 3-phase balanced star (Y) connected load, how does line voltage V_L relate to phase voltage V_ph?",
        ["V_L = √3 V_ph", "V_L = V_ph", "V_L = 3 V_ph", "V_L = V_ph / √3"],
        0,
        "In a star connection, I_L = I_ph and V_L = √3 V_ph.",
        "Medium"
      ]
    ]
  },
  {
    c: 'Engineering',
    n: 'Mechanical Engineering',
    ic: '⚙',
    q: [
      [
        "Which law of thermodynamics states that entropy of an isolated system never decreases?",
        ["Second Law of Thermodynamics", "First Law", "Zeroth Law", "Third Law"],
        0,
        "The Second Law introduces entropy and directional irreversibility of natural processes.",
        "Easy"
      ],
      [
        "In fluid mechanics, Bernoulli's equation expresses conservation of which quantity along a streamline (inviscid, incompressible, steady flow)?",
        ["Mechanical energy (pressure + kinetic + potential)", "Linear momentum only", "Entropy", "Viscosity"],
        0,
        "P/ρg + v²/2g + z = constant represents energy conservation per unit weight.",
        "Medium"
      ],
      [
        "What is the ratio of lateral strain to longitudinal (axial) strain within the elastic limit called?",
        ["Poisson's ratio", "Young's modulus", "Bulk modulus", "Shear modulus"],
        0,
        "Poisson's ratio ν = −(lateral strain)/(axial strain).",
        "Easy"
      ]
    ],
    mq: [
      [
        "A Carnot engine operates between a source at 600 K and a sink at 300 K. What is its maximum possible thermal efficiency?",
        ["50%", "25%", "66.7%", "75%"],
        0,
        "η = 1 − T_sink/T_source = 1 − 300/600 = 0.5 = 50%.",
        "Medium"
      ],
      [
        "In pipe flow, flow is generally classified as laminar when the Reynolds number (Re) is:",
        ["Less than 2000", "Between 4000 and 10000", "Greater than 10000", "Exactly 1"],
        0,
        "For internal circular pipe flow, Re < 2000 is laminar and Re > 4000 is turbulent.",
        "Medium"
      ],
      [
        "For a simply supported beam of span L carrying a central point load W, what is the maximum bending moment?",
        ["WL / 4", "WL / 2", "WL / 8", "WL² / 8"],
        0,
        "Each reaction is W/2; bending moment at center = (W/2)(L/2) = WL/4.",
        "Hard"
      ]
    ]
  },
  {
    c: 'Engineering',
    n: 'Civil Engineering',
    ic: '🏗',
    q: [
      [
        "Which test is commonly used in civil engineering to measure the workability (consistency) of fresh concrete?",
        ["Slump cone test", "Los Angeles abrasion test", "Vicat needle test", "Schmidt hammer test"],
        0,
        "The slump test checks workability of fresh concrete; Vicat checks cement setting time.",
        "Easy"
      ],
      [
        "In surveying, what is the sum of interior angles of a closed traverse with n sides?",
        ["(2n − 4) × 90°", "(n + 2) × 180°", "n × 90°", "360° / n"],
        0,
        "Sum of interior angles of an n-gon = (n − 2) × 180° = (2n − 4) × 90°.",
        "Medium"
      ],
      [
        "Why is steel reinforcement placed in the tension zone of a reinforced concrete (RCC) beam?",
        [
          "Concrete is strong in compression but weak in tension, so steel carries tensile stresses",
          "Steel reduces the density of concrete",
          "Steel prevents water absorption",
          "Concrete cannot resist compressive loads"
        ],
        0,
        "RCC pairs concrete's compressive strength with steel's tensile ductility.",
        "Easy"
      ]
    ],
    mq: [
      [
        "In Portland cement, which Bogue's compound hydrates most rapidly and contributes mainly to early 7-day strength?",
        ["Tricalcium silicate (C₃S)", "Dicalcium silicate (C₂S)", "Tetracalcium aluminoferrite (C₄AF)", "Gypsum"],
        0,
        "C₃S provides early strength (first week); C₂S hydrates slowly and governs later strength.",
        "Hard"
      ],
      [
        "Darcy's law for laminar seepage flow through saturated soil states that discharge velocity v equals:",
        ["k · i (permeability × hydraulic gradient)", "k / i", "i / k", "k · i²"],
        0,
        "v = k × i, where k is hydraulic conductivity and i = Δh/L.",
        "Medium"
      ],
      [
        "What is the standard curing period at which ordinary concrete's characteristic compressive strength (f_ck) is specified?",
        ["28 days", "7 days", "14 days", "90 days"],
        0,
        "Concrete grade (e.g., M25) is defined by 28-day characteristic cube compressive strength.",
        "Easy"
      ]
    ]
  },
  {
    c: 'Engineering',
    n: 'Chemical Engineering',
    ic: '⚗',
    q: [
      [
        "Which dimensionless number compares convective mass transfer to diffusive mass transfer, analogous to the Nusselt number in heat transfer?",
        ["Sherwood number (Sh)", "Reynolds number (Re)", "Prandtl number (Pr)", "Mach number (Ma)"],
        0,
        "Sherwood (Sh) is the mass-transfer analog of Nusselt (Nu); Schmidt (Sc) is the analog of Prandtl (Pr).",
        "Medium"
      ],
      [
        "In heat transfer, Fourier's law of conduction states that heat flux is proportional to:",
        ["The negative temperature gradient (−dT/dx)", "Temperature squared", "Pressure difference", "Fluid viscosity"],
        0,
        "q = −k (dT/dx): heat flows down the temperature gradient.",
        "Easy"
      ],
      [
        "Which type of ideal reactor assumes uniform composition and temperature throughout its entire volume?",
        ["CSTR (Continuous Stirred-Tank Reactor)", "PFR (Plug Flow Reactor)", "Packed bed column", "Batch membrane"],
        0,
        "A CSTR assumes perfect mixing so outlet composition equals interior composition.",
        "Medium"
      ]
    ],
    mq: [
      [
        "In McCabe-Thiele binary distillation analysis, what assumption enables straight operating lines?",
        [
          "Constant molar overflow (equal molar heats of vaporization)",
          "Zero reflux ratio",
          "Isothermal column operation",
          "Infinite plate efficiency"
        ],
        0,
        "Constant molar overflow keeps liquid and vapor molar flowrates constant within each section.",
        "Hard"
      ],
      [
        "For an ideal gas undergoing a reversible isothermal expansion, what is the change in internal energy ΔU?",
        ["Zero", "Positive", "Negative", "Equal to PV"],
        0,
        "Internal energy U of an ideal gas depends only on temperature, so isothermal ΔT = 0 ⇒ ΔU = 0.",
        "Medium"
      ],
      [
        "For a first-order irreversible liquid-phase reaction A → B with rate constant k, how does half-life t_{1/2} depend on initial concentration C_{A0}?",
        ["Independent of C_{A0} (t_{1/2} = ln 2 / k)", "Proportional to C_{A0}", "Inversely proportional to C_{A0}", "Proportional to C_{A0}²"],
        0,
        "First-order half-life is constant: ln(2)/k.",
        "Medium"
      ]
    ]
  },

  // ================= PROGRAMMING =================
  {
    c: 'Technical',
    n: 'C++ Programming',
    ic: '➕',
    q: [
      [
        "What is the average time complexity of searching for a key in `std::unordered_map` vs `std::map`?",
        [
          "O(1) for unordered_map, O(log n) for map",
          "O(log n) for unordered_map, O(1) for map",
          "O(n) for both",
          "O(1) for both"
        ],
        0,
        "`unordered_map` uses a hash table (O(1) average); `map` uses a Red-Black tree (O(log n) worst-case).",
        "Medium"
      ],
      [
        "Which C++ smart pointer enforces exclusive single ownership and cannot be copied (only moved)?",
        ["std::unique_ptr", "std::shared_ptr", "std::weak_ptr", "raw pointer"],
        0,
        "`std::unique_ptr` models unique ownership; copy constructor is deleted, move is supported.",
        "Easy"
      ],
      [
        "What does RAII (Resource Acquisition Is Initialization) guarantee in C++?",
        [
          "Resources acquired in a constructor are automatically released when the object's destructor runs on scope exit",
          "Garbage collection runs every 10 ms",
          "All allocations occur on the stack only",
          "Pointers are automatically set to 0 before compile"
        ],
        0,
        "Tying resource lifetime to object scope prevents leaks even when exceptions are thrown.",
        "Medium"
      ],
      [
        "What is the key difference between a C++ reference (`int& r`) and a pointer (`int* p`)?",
        [
          "A reference must be initialized when declared and cannot be rebound to another object; a pointer can be null and reassigned",
          "References occupy 16 bytes while pointers occupy 4 bytes",
          "Pointers cannot point to arrays",
          "References cannot be passed to functions"
        ],
        0,
        "References act as non-null, non-rebindable aliases.",
        "Easy"
      ]
    ],
    mq: [
      [
        "What is the output of this C++ code?\nint x = 10;\nauto f = [x]() mutable { x += 5; return x; };\ncout << f() << ' ' << x;",
        ["15 10", "15 15", "10 10", "Compile error"],
        0,
        "Capture by value `[x]` copies `x`; `mutable` lets the lambda modify its internal copy (15), leaving outer `x` as 10.",
        "Hard"
      ],
      [
        "Why does `std::vector::push_back` run in amortized O(1) time even though reallocations copy all elements?",
        [
          "Capacity grows geometrically (typically 1.5× or 2×), so total copies across n insertions sum to O(n)",
          "Vectors never reallocate memory after creation",
          "Elements are stored in a linked list internally",
          "The OS remaps virtual pages without copying"
        ],
        0,
        "Geometric capacity doubling makes ∑(2^k) = O(n) total copies over n pushes ⇒ O(1) amortized.",
        "Hard"
      ],
      [
        "Which STL container adapter provides O(1) access to the maximum element and O(log n) insertion/removal?",
        ["std::priority_queue", "std::stack", "std::queue", "std::deque"],
        0,
        "`std::priority_queue` is backed by a max-heap by default.",
        "Medium"
      ],
      [
        "What problem does `std::weak_ptr` solve alongside `std::shared_ptr`?",
        [
          "Breaks reference cycles (cyclic graphs/parent-child links) so reference counts can reach zero",
          "Makes raw pointers thread-safe without mutexes",
          "Speeds up integer arithmetic",
          "Forces heap objects onto the stack"
        ],
        0,
        "`weak_ptr` observes a `shared_ptr` resource without incrementing the strong reference count.",
        "Medium"
      ]
    ]
  },
  {
    c: 'Technical',
    n: 'Java Programming',
    ic: '☕',
    q: [
      [
        "In Java, why is `String` immutable?",
        [
          "Enables String pool sharing, thread-safety, and safe caching of hashCode (e.g., HashMap keys)",
          "Because Java has no heap memory",
          "So strings can never be concatenated",
          "To prevent Garbage Collection from freeing strings"
        ],
        0,
        "Immutability allows string interning, safe sharing across threads, and constant hash codes.",
        "Medium"
      ],
      [
        "Which collection in `java.util` does NOT allow duplicate elements and maintains insertion order?",
        ["LinkedHashSet", "HashSet", "TreeSet", "ArrayList"],
        0,
        "`HashSet` is unordered; `TreeSet` is sorted; `LinkedHashSet` preserves insertion order.",
        "Medium"
      ],
      [
        "What is the difference between `Checked` and `Unchecked` exceptions in Java?",
        [
          "Checked exceptions (non-RuntimeException) must be caught or declared with `throws`; unchecked extend `RuntimeException`",
          "Unchecked exceptions cannot be caught with `try-catch`",
          "Checked exceptions only occur in native C code",
          "Error and RuntimeException are both checked"
        ],
        0,
        "Compiler enforces handling/declaring checked exceptions like `IOException`.",
        "Easy"
      ],
      [
        "Which Java keyword ensures that updates to a variable are immediately visible to all threads (preventing CPU register caching)?",
        ["volatile", "transient", "final", "native"],
        0,
        "`volatile` guarantees visibility/happens-before ordering across threads (though not compound atomicity like `x++`).",
        "Medium"
      ]
    ],
    mq: [
      [
        "What is the output of:\nInteger a = 127, b = 127;\nInteger c = 200, d = 200;\nSystem.out.println((a == b) + \" \" + (c == d));",
        ["true false", "true true", "false false", "false true"],
        0,
        "Java caches `Integer` autoboxing values in [−128, 127]. So `a == b` shares the cached instance (`true`), while `200` allocates distinct objects (`false`).",
        "Hard"
      ],
      [
        "In Java 8+, what happens in `HashMap` when a single bucket's chain length exceeds `TREEIFY_THRESHOLD` (8) and table capacity ≥ 64?",
        [
          "The linked list bucket converts into a balanced Red-Black tree, reducing worst-case lookup from O(n) to O(log n)",
          "The entire HashMap converts into an ArrayList",
          "New colliding keys are silently dropped",
          "A StackOverflowError is thrown"
        ],
        0,
        "Java 8 treeifies long buckets to mitigate hash-collision DoS worst-case.",
        "Hard"
      ],
      [
        "If two objects `a` and `b` satisfy `a.equals(b) == true`, what must hold for `hashCode()`?",
        [
          "`a.hashCode() == b.hashCode()` MUST be true (though unequal objects may share a hashCode)",
          "`a.hashCode() != b.hashCode()` must be true",
          "`hashCode()` is unrelated to `equals()`",
          "Only `String` implements `hashCode()`"
        ],
        0,
        "Violating the equals-hashCode contract breaks `HashMap` and `HashSet` lookups.",
        "Medium"
      ]
    ]
  },
  {
    c: 'Technical',
    n: 'C# & .NET',
    ic: '♯',
    q: [
      [
        "In C#, what is the core difference between a `struct` and a `class`?",
        [
          "`struct` is a value type (copied by value); `class` is a reference type (allocated on managed heap)",
          "`struct` supports multiple class inheritance",
          "`class` cannot have methods",
          "`struct` is always garbage-collected lazily"
        ],
        0,
        "Structs are value types; classes are reference types.",
        "Easy"
      ],
      [
        "What does `LINQ` stand for in .NET?",
        [
          "Language Integrated Query",
          "Linked Internal Query",
          "Linear Index Queue",
          "Local Interface Namespace"
        ],
        0,
        "LINQ integrates declarative query syntax (`Where`, `Select`, `GroupBy`) directly into C#.",
        "Easy"
      ],
      [
        "In C# `async`/`await`, what does `await` do when an awaited `Task` has not yet completed?",
        [
          "Suspends the async method without blocking the thread, returning control to the caller until the Task completes",
          "Blocks the OS thread in a spin-loop",
          "Kills the current process",
          "Converts the Task into a synchronous lock"
        ],
        0,
        "`await` yields the thread asynchronously, improving I/O scalability.",
        "Medium"
      ]
    ],
    mq: [
      [
        "In C# LINQ, what is 'deferred execution' for `var q = list.Where(x => x > 5);`?",
        [
          "The query is not evaluated when defined; it executes only when enumerated (e.g., `foreach`, `.ToList()`, `.Count()`)",
          "It runs on a background GPU thread",
          "It caches results permanently on disk",
          "It runs at compile time"
        ],
        0,
        "LINQ operators like `Where` and `Select` yield iterators evaluated lazily upon enumeration.",
        "Hard"
      ],
      [
        "What is 'boxing' in C# / .NET?",
        [
          "Converting a value type (e.g., `int`) to `object` or an interface type by wrapping it on the managed heap",
          "Compressing assemblies into a ZIP file",
          "Catching all exceptions in `Main`",
          "Encrypting connection strings"
        ],
        0,
        "Boxing allocates an object wrapper on the heap for a value type.",
        "Medium"
      ],
      [
        "Which keyword restricts a C# class so no other class can inherit from it?",
        ["sealed", "final", "const", "readonly"],
        0,
        "C# uses `sealed` (analogous to Java's `final` on classes).",
        "Easy"
      ]
    ]
  },

  // ================= TECHNICAL MCQS & SHORT ANSWERS =================
  {
    c: 'Technical',
    n: 'Basic Electronics',
    ic: '🔌',
    q: [
      [
        "What is the approximate forward barrier potential (cut-in voltage) of a Silicon PN-junction diode at room temperature?",
        ["0.7 V", "0.3 V", "1.5 V", "5.0 V"],
        0,
        "Silicon ≈ 0.7 V; Germanium ≈ 0.3 V.",
        "Easy"
      ],
      [
        "Which diode is specifically designed to operate stably in reverse breakdown as a voltage regulator?",
        ["Zener diode", "Tunnel diode", "Schottky diode", "Varactor diode"],
        0,
        "A Zener diode maintains nearly constant reverse voltage across breakdown.",
        "Easy"
      ],
      [
        "What are the three terminals of a Bipolar Junction Transistor (BJT)?",
        ["Emitter, Base, Collector", "Source, Gate, Drain", "Anode, Cathode, Gate", "Input, Ground, Output"],
        0,
        "BJT has Emitter, Base, Collector; FET/MOSFET has Source, Gate, Drain.",
        "Easy"
      ]
    ],
    mq: [
      [
        "In a common-emitter BJT amplifier with DC current gain β = 100 and base current I_B = 20 µA (active region), what is the collector current I_C?",
        ["2 mA", "200 µA", "20 mA", "0.2 mA"],
        0,
        "I_C = β × I_B = 100 × 20 µA = 2000 µA = 2 mA.",
        "Medium"
      ],
      [
        "What is the ripple frequency of a full-wave bridge rectifier fed with a 50 Hz AC mains supply?",
        ["100 Hz", "50 Hz", "25 Hz", "200 Hz"],
        0,
        "A full-wave rectifier inverts both half-cycles, doubling fundamental ripple frequency to 2 × 50 = 100 Hz.",
        "Medium"
      ],
      [
        "Why does a MOSFET require negligible steady-state DC gate current compared to a BJT base?",
        [
          "The gate is electrically insulated from the channel by a thin SiO₂ dielectric layer",
          "MOSFETs operate only on AC signals",
          "The gate is shorted directly to the source",
          "Silicon has zero resistance"
        ],
        0,
        "The oxide insulation makes MOSFET a voltage-controlled device with very high input impedance.",
        "Medium"
      ]
    ]
  },
  {
    c: 'Technical',
    n: 'Software Testing',
    ic: '🧪',
    q: [
      [
        "What is Regression Testing?",
        [
          "Re-running existing tests after a code change to ensure previously working features did not break",
          "Testing only the login screen manually",
          "Measuring server CPU usage under 10,000 users",
          "Testing software without any requirements"
        ],
        0,
        "Regression suites catch unintended side-effects introduced by bug fixes or new features.",
        "Easy"
      ],
      [
        "Which testing approach examines internal code paths, branches, and loops directly?",
        ["White-box testing", "Black-box testing", "Smoke testing", "User acceptance testing"],
        0,
        "White-box (structural) testing inspects source code; black-box tests external input/output specs.",
        "Easy"
      ],
      [
        "An input field accepts ages from 18 to 60 inclusive. Using Boundary Value Analysis (BVA), which test set checks the boundaries?",
        ["17, 18, 19, 59, 60, 61", "20, 30, 40, 50", "0, 100", "18, 60 only"],
        0,
        "BVA tests just below, at, and just above minimum and maximum edges (17,18,19 and 59,60,61).",
        "Medium"
      ]
    ],
    mq: [
      [
        "What is the difference between Verification and Validation in QA?",
        [
          "Verification: 'Are we building the product right?' (reviews/static checks); Validation: 'Are we building the right product?' (executing against user needs)",
          "Verification runs only after production deployment",
          "They are exact synonyms",
          "Validation checks syntax errors only"
        ],
        0,
        "Verification checks spec compliance (static); Validation checks real behavior (dynamic).",
        "Medium"
      ],
      [
        "In the Testing Pyramid, which test layer should have the largest volume of fast, isolated tests?",
        ["Unit tests", "End-to-End (UI) tests", "Manual exploratory tests", "Load tests"],
        0,
        "Unit tests are fast, deterministic, and cheap to maintain, forming the broad base of the pyramid.",
        "Easy"
      ],
      [
        "100% Statement Coverage in a function guarantees 100% Branch Coverage. True or False?",
        [
          "False — an `if` without an `else` can execute every statement when true while never testing the false branch",
          "True — executing every line always covers every branch",
          "True for C but false for Python",
          "Statement coverage is always stricter than branch coverage"
        ],
        0,
        "Branch coverage is strictly stronger than statement coverage.",
        "Hard"
      ]
    ]
  },
  {
    c: 'Technical',
    n: 'System & OOP Concepts',
    ic: '🏛',
    q: [
      [
        "According to the CAP theorem, during a network Partition (P), a distributed data store must choose between:",
        [
          "Consistency (C) and Availability (A)",
          "Caching and Indexing",
          "Authentication and Authorization",
          "Concurrency and Atomicity"
        ],
        0,
        "When a partition occurs, nodes either reject writes/reads to stay consistent (CP) or stay available with possible stale reads (AP).",
        "Medium"
      ],
      [
        "Which HTTP method is defined as idempotent, meaning repeating the exact same request produces the same server state?",
        ["PUT (and DELETE / GET)", "POST", "CONNECT", "PATCH (always)"],
        0,
        "GET, PUT, and DELETE are idempotent in REST semantics; repeated POST creates multiple resources.",
        "Medium"
      ],
      [
        "What is the primary role of a Load Balancer?",
        [
          "Distribute incoming client traffic across healthy backend instances and perform health checks",
          "Compile frontend React bundles",
          "Replace database foreign keys",
          "Store browser cookies permanently"
        ],
        0,
        "Load balancers prevent single-server overload and route around unhealthy nodes.",
        "Easy"
      ]
    ],
    mq: [
      [
        "In a Cache-Aside (Lazy Loading) pattern, what happens on a cache miss?",
        [
          "Application reads from the database, writes the fetched value into the cache, and returns it",
          "The request immediately fails with HTTP 404",
          "The database deletes the record",
          "The client clears localStorage"
        ],
        0,
        "Cache-aside loads data into cache on demand after a miss.",
        "Medium"
      ],
      [
        "Why does consistent hashing help distributed caches (e.g., Memcached/Redis clusters) when adding or removing a node?",
        [
          "Only ~K/N keys need to be remapped instead of reshuffling nearly all keys (`hash(k) % N`)",
          "It eliminates network latency completely",
          "It compresses values to 1 byte",
          "It converts NoSQL into SQL"
        ],
        0,
        "Consistent hashing places nodes and keys on a ring so node changes affect only adjacent key ranges.",
        "Hard"
      ],
      [
        "Which HTTP status code represents '401 Unauthorized' vs '403 Forbidden'?",
        [
          "401 means missing/invalid authentication; 403 means authenticated user lacks permission",
          "401 means server crash; 403 means success",
          "They are identical",
          "403 redirects to HTTPS"
        ],
        0,
        "401 = unauthenticated; 403 = authenticated but unauthorized for that resource.",
        "Medium"
      ]
    ]
  },

  // ================= MEDICAL SCIENCE =================
  {
    c: 'Medical Science',
    n: 'Microbiology',
    ic: '🦠',
    q: [
      [
        "In Gram staining, Gram-positive bacteria retain which dye and appear what color under the microscope?",
        ["Crystal violet (purple/violet)", "Safranin (pink/red)", "Methylene blue (green)", "India ink (black)"],
        0,
        "Thick peptidoglycan in Gram-positive cell walls traps the crystal violet-iodine complex.",
        "Medium"
      ],
      [
        "What standard temperature, pressure, and duration are used in a laboratory steam autoclave for sterilization?",
        ["121 °C at 15 psi for 15–20 minutes", "100 °C at 0 psi for 5 minutes", "60 °C for 30 minutes", "250 °C for 1 minute"],
        0,
        "121 °C pressurized steam (15 psi) destroys even heat-resistant bacterial endospores.",
        "Easy"
      ],
      [
        "Which virus uses reverse transcriptase to synthesize DNA from an RNA template?",
        ["Retrovirus (e.g., HIV)", "Adenovirus", "Bacteriophage T4", "Herpesvirus"],
        0,
        "Retroviruses carry reverse transcriptase to convert viral RNA into proviral DNA.",
        "Medium"
      ]
    ],
    mq: [
      [
        "During which phase of the bacterial growth curve is the division rate maximal and constant (exponential increase)?",
        ["Log (Exponential) phase", "Lag phase", "Stationary phase", "Death phase"],
        0,
        "Cells divide at maximum generation speed during the exponential/log phase.",
        "Easy"
      ],
      [
        "Which bacterial structure confers extreme resistance to heat, desiccation, and chemical disinfectants in genera like Bacillus and Clostridium?",
        ["Endospore", "Flagellum", "Pilus", "Plasmid"],
        0,
        "Endospores contain dipicolinic acid + Ca²⁺ and protect dormant genomes in harsh conditions.",
        "Medium"
      ],
      [
        "MacConkey agar is both selective and differential. Which group of organisms does it select for?",
        ["Gram-negative enteric bacteria (inhibits Gram-positive via bile salts and crystal violet)", "Fungi and yeasts only", "Obligate anaerobes only", "Gram-positive cocci only"],
        0,
        "MacConkey selects Gram-negative rods and differentiates lactose fermenters (pink) from non-fermenters.",
        "Hard"
      ]
    ]
  },
  {
    c: 'Medical Science',
    n: 'Biochemistry',
    ic: '🧬',
    q: [
      [
        "Which bond links consecutive amino acids together to form the primary structure of a protein?",
        ["Peptide bond (amide bond)", "Phosphodiester bond", "Glycosidic bond", "Hydrogen bond"],
        0,
        "Peptide bonds form between the α-carboxyl group of one amino acid and the α-amino group of the next.",
        "Easy"
      ],
      [
        "In DNA double helix pairing (Watson-Crick), Adenine (A) pairs with Thymine (T) via how many hydrogen bonds?",
        ["2 hydrogen bonds (while G≡C has 3)", "3 hydrogen bonds", "1 covalent bond", "4 ionic bonds"],
        0,
        "A=T forms 2 H-bonds; G≡C forms 3 H-bonds (making GC-rich DNA have a higher melting temperature).",
        "Easy"
      ],
      [
        "Where in the eukaryotic cell does glycolysis take place?",
        ["Cytosol (cytoplasm)", "Mitochondrial matrix", "Nucleus", "Endoplasmic reticulum"],
        0,
        "All 10 enzymes of glycolysis reside in the cytosol.",
        "Easy"
      ]
    ],
    mq: [
      [
        "In Michaelis-Menten enzyme kinetics, how does a purely competitive inhibitor affect V_max and apparent K_m?",
        [
          "V_max stays unchanged; apparent K_m increases",
          "V_max decreases; K_m stays unchanged",
          "Both V_max and K_m decrease",
          "V_max increases; K_m decreases"
        ],
        0,
        "High substrate concentration outcompetes the inhibitor (V_max unchanged), but more substrate is needed to reach half V_max (higher apparent K_m).",
        "Hard"
      ],
      [
        "Which coenzyme acts as the universal methyl-group donor in cellular methylation reactions?",
        ["S-adenosylmethionine (SAM)", "NADH", "Biotin", "Coenzyme A"],
        0,
        "SAM donates activated methyl groups in DNA, protein, and neurotransmitter methylation.",
        "Hard"
      ],
      [
        "How many net ATP molecules are produced directly by substrate-level phosphorylation per glucose molecule in glycolysis?",
        ["2 ATP", "4 ATP", "32 ATP", "1 ATP"],
        0,
        "Glycolysis invests 2 ATP and generates 4 ATP, yielding a net gain of 2 ATP (plus 2 NADH).",
        "Medium"
      ]
    ]
  },
  {
    c: 'Medical Science',
    n: 'Biotechnology',
    ic: '🔬',
    q: [
      [
        "Why is Taq polymerase used in Polymerase Chain Reaction (PCR)?",
        [
          "It is thermostable and survives the ~95 °C DNA denaturation cycles without denaturing",
          "It cuts DNA at palindromic restriction sites",
          "It synthesizes RNA directly from protein",
          "It operates only at 4 °C"
        ],
        0,
        "Isolated from Thermus aquaticus, Taq polymerase stays active at high PCR temperatures.",
        "Easy"
      ],
      [
        "In CRISPR-Cas9 genome editing, what guides the Cas9 endonuclease to a specific target DNA sequence?",
        ["A guide RNA (gRNA) complementary to the target DNA (adjacent to a PAM sequence)", "A restriction enzyme", "Taq polymerase", "A lipid nanoparticle"],
        0,
        "The single-guide RNA directs Cas9 to cut double-stranded DNA next to the PAM motif.",
        "Medium"
      ],
      [
        "What does ELISA stand for in immunodiagnostics?",
        [
          "Enzyme-Linked Immunosorbent Assay",
          "Electrophoretic Light Ion Separation Analysis",
          "Enhanced Liposome Sequencing Assay",
          "Enzymatic Ligation In-Situ Amplification"
        ],
        0,
        "ELISA detects antigens or antibodies via enzyme-linked colorimetric/chemiluminescent readouts.",
        "Easy"
      ]
    ],
    mq: [
      [
        "In blue-white colony screening using a pUC19 plasmid vector, what do WHITE colonies generally indicate?",
        [
          "Successful insertion of foreign DNA disrupting the lacZα gene (recombinant clones)",
          "Empty vector without insert",
          "Dead bacterial cells",
          "Contamination by bacteriophage"
        ],
        0,
        "Disrupting lacZα prevents β-galactosidase formation, so X-gal is not cleaved into blue pigment.",
        "Hard"
      ],
      [
        "Which enzyme seals nicks in the sugar-phosphate backbone by forming phosphodiester bonds during recombinant DNA cloning?",
        ["DNA ligase", "DNA helicase", "Restriction endonuclease", "RNA primase"],
        0,
        "DNA ligase joins 3'-OH and 5'-phosphate ends.",
        "Easy"
      ],
      [
        "During agarose gel electrophoresis of DNA, towards which electrode do DNA fragments migrate and why?",
        [
          "Towards the positive anode, because DNA's phosphate backbone carries a net negative charge",
          "Towards the negative cathode, because DNA is positively charged",
          "Randomly in both directions",
          "Smallest fragments stay at the well"
        ],
        0,
        "Negatively charged DNA migrates through the gel matrix toward the anode; smaller fragments move faster.",
        "Medium"
      ]
    ]
  },
  {
    c: 'Medical Science',
    n: 'Biochemical Engineering',
    ic: '🧪',
    q: [
      [
        "In aerobic bioreactor design, what does the parameter k_L a represent?",
        [
          "Volumetric oxygen mass-transfer coefficient",
          "Enzyme molecular weight",
          "Specific heat capacity of broth",
          "Cell wall thickness"
        ],
        0,
        "k_L a quantifies oxygen transfer efficiency from gas bubbles into the liquid culture medium.",
        "Medium"
      ],
      [
        "Which equation relates specific microbial growth rate μ to the limiting substrate concentration S?",
        ["Monod equation: μ = μ_max S / (K_s + S)", "Arrhenius equation", "Nernst equation", "Bernoulli equation"],
        0,
        "Monod kinetics mirrors Michaelis-Menten form for microbial growth.",
        "Medium"
      ],
      [
        "What is the primary purpose of baffles in a stirred-tank fermenter?",
        [
          "Prevent vortexing and promote turbulent mixing and gas dispersion",
          "Cool the reactor jacket",
          "Sterilize incoming air",
          "Measure pH optically"
        ],
        0,
        "Wall baffles disrupt swirling flow into axial/radial turbulence.",
        "Easy"
      ]
    ],
    mq: [
      [
        "In continuous chemostat operation at steady state (with sterile feed), the specific growth rate μ of cells equals:",
        ["The dilution rate D (= F / V)", "Zero", "μ_max regardless of flowrate", "Twice the doubling time"],
        0,
        "From cell mass balance dX/dt = (μ − D)X = 0 at steady state ⇒ μ = D (below washout).",
        "Hard"
      ],
      [
        "Which downstream bioseparation step exploits differences in molecular size using porous gel beads?",
        ["Size-exclusion (gel filtration) chromatography", "Ion-exchange chromatography", "Affinity chromatography", "Ultracentrifugation"],
        0,
        "Size-exclusion elutes larger molecules first because they are excluded from bead pores.",
        "Medium"
      ],
      [
        "Why is fed-batch fermentation often preferred over simple batch fermentation for recombinant protein production?",
        [
          "Controlled nutrient feeding prevents substrate inhibition and overflow metabolism (e.g., acetate accumulation)",
          "It requires no sterility",
          "Oxygen is never consumed in fed-batch",
          "It eliminates downstream purification"
        ],
        0,
        "Feeding limiting carbon keeps growth controlled and achieves high cell densities.",
        "Medium"
      ]
    ]
  },

  // ================= PUZZLES =================
  {
    c: 'Puzzles',
    n: 'Number Puzzles',
    ic: '🔢',
    q: [
      [
        "Find the missing number in the 3×3 grid:\n 4 |  9 | 13\n 7 |  8 | 15\n12 |  ? | 21",
        ["9", "8", "10", "11"],
        0,
        "Each row sums first + second = third: 12 + ? = 21 ⇒ ? = 9.",
        "Easy"
      ],
      [
        "Find the missing center number:\nTop=6, Bottom=4, Left=3, Right=5 → Center=39\nTop=8, Bottom=2, Left=5, Right=3 → Center=31\nTop=7, Bottom=3, Left=4, Right=6 → Center=?",
        ["45", "39", "42", "36"],
        0,
        "Center = (Top × Bottom) + (Left × Right): (7×3) + (4×6) = 21 + 24 = 45.",
        "Hard"
      ],
      [
        "In a 3×3 magic square where every row, column, and diagonal sums to 15 using digits 1–9, what digit MUST be at the exact center?",
        ["5", "3", "7", "9"],
        0,
        "Total sum 1..9 = 45, 3 rows ⇒ magic sum 15; center participates in 4 lines ⇒ center = 15/3 = 5.",
        "Medium"
      ]
    ],
    mq: [
      [
        "Find the missing number in the matrix:\n2  | 3  | 13\n4  | 5  | 41\n6  | 7  | ?",
        ["85", "79", "91", "83"],
        0,
        "Pattern: a² + b² = c. 2²+3² = 13; 4²+5² = 41; 6²+7² = 36 + 49 = 85.",
        "Hard"
      ],
      [
        "Cryptarithmetic: If SEND + MORE = MONEY (distinct digits 0–9, S ≠ 0, M ≠ 0), what is the digit M?",
        ["1", "2", "9", "0"],
        0,
        "Adding two 4-digit numbers gives a 5-digit carry at most 1 ⇒ M = 1.",
        "Medium"
      ],
      [
        "Find the missing number:\n[3, 5, 4] → 19\n[6, 2, 7] → 19\n[5, 8, 6] → ?",
        ["46", "44", "48", "34"],
        0,
        "(a × b) + c: 3×5+4 = 19; 6×2+7 = 19; 5×8+6 = 46.",
        "Medium"
      ]
    ],
    g: () => {
      const a1 = r(2, 9), b1 = r(2, 9), a2 = r(2, 9), b2 = r(2, 9), a3 = r(2, 9), b3 = r(2, 9)
      const k = r(2, 4)
      const f = (x, y) => x * k + y
      return mk(`Number Grid Puzzle:\n[${a1}, ${b1}] → ${f(a1, b1)}\n[${a2}, ${b2}] → ${f(a2, b2)}\n[${a3}, ${b3}] → ?`, f(a3, b3), `Rule: (${k} × first) + second = ${k}×${a3} + ${b3} = ${f(a3, b3)}.`, '', 'Medium')
    },
    mg: () => {
      const x1 = r(2, 6), y1 = r(2, 6), x2 = r(3, 7), y2 = r(2, 7), x3 = r(4, 9), y3 = r(3, 8)
      const val = (x, y) => x * y + x + y
      return mk(`Matrix Deduction Puzzle:\n(${x1}, ${y1}) ⇒ ${val(x1, y1)}\n(${x2}, ${y2}) ⇒ ${val(x2, y2)}\n(${x3}, ${y3}) ⇒ ?`, val(x3, y3), `Rule: (a × b) + a + b ⇒ ${x3}×${y3} + ${x3} + ${y3} = ${val(x3, y3)}.`, '', 'Hard')
    }
  },
  {
    c: 'Puzzles',
    n: 'Missing Letters Puzzles',
    ic: '🔤',
    q: [
      [
        "Find the missing letter in the 3×3 grid:\nA | D | G\nC | F | I\nE | H | ?",
        ["K", "J", "L", "M"],
        0,
        "Each row advances +3 alphabetically: E(5) + 3 = H(8), H(8) + 3 = K(11).",
        "Easy"
      ],
      [
        "Find the missing letter:\nB, E, I, N, ?",
        ["T", "S", "U", "R"],
        0,
        "Gaps are +3, +4, +5, +6: N(14) + 6 = T(20).",
        "Medium"
      ],
      [
        "Complete the 3×3 alphabet matrix:\nA | C | F\nB | E | I\nC | G | ?",
        ["L", "K", "M", "J"],
        0,
        "Row 1: +2,+3; Row 2: +3,+4; Row 3: C(3)+4=G(7), G(7)+5 = L(12).",
        "Hard"
      ]
    ],
    mq: [
      [
        "Find the missing letter in the matrix:\nD | H | L\nF | J | N\nH | L | ?",
        ["P", "O", "Q", "R"],
        0,
        "Columns increase by +2 down and rows by +4 across: H(8)+4=L(12), L(12)+4 = P(16).",
        "Medium"
      ],
      [
        "Find the missing pair: AZ, CX, FU, JQ, ?",
        ["OL", "OM", "PK", "NL"],
        0,
        "First letter +2, +3, +4, +5 (A,C,F,J,O); second letter is mirror opposite (A↔Z, C↔X, F↔U, J↔Q, O↔L) ⇒ OL.",
        "Hard"
      ],
      [
        "Find the missing letter:\nZ, W, S, N, ?",
        ["H", "I", "G", "J"],
        0,
        "Steps backwards: −3, −4, −5, −6: N(14) − 6 = H(8).",
        "Medium"
      ]
    ],
    g: () => {
      const start = r(1, 8), step1 = r(2, 4), step2 = r(2, 4)
      const ch = n => String.fromCharCode(64 + n)
      const r1 = [start, start + step1, start + 2 * step1]
      const r2 = [start + step2, start + step2 + step1, start + step2 + 2 * step1]
      const r3 = [start + 2 * step2, start + 2 * step2 + step1, start + 2 * step2 + 2 * step1]
      const ans = ch(r3[2])
      return mkS(`Find the missing letter in the grid:\n${r1.map(ch).join(' | ')}\n${r2.map(ch).join(' | ')}\n${ch(r3[0])} | ${ch(r3[1])} | ?`, ans, [ch(r3[2] - 1), ch(r3[2] + 1), ch(r3[2] + 2)], `Each row adds +${step1} and each column adds +${step2} ⇒ ${ch(r3[1])} + ${step1} = ${ans}.`, 'Medium')
    },
    mg: () => {
      const s = r(1, 5), d = r(1, 3)
      const ch = n => String.fromCharCode(64 + n)
      const seq = [s, s + d, s + 3 * d, s + 6 * d, s + 10 * d]
      const ans = ch(seq[4])
      return mkS(`Find the missing letter: ${seq.slice(0, 4).map(ch).join(', ')}, ?`, ans, [ch(seq[4] - 1), ch(seq[4] + 1), ch(seq[4] + 2)], `Alphabet positions increase by +${d}, +${2 * d}, +${3 * d}, +${4 * d} ⇒ ${ans}.`, 'Hard')
    }
  },
  {
    c: 'Puzzles',
    n: 'Logical Puzzles',
    ic: '🧠',
    q: [
      [
        "You have 8 identical-looking coins, one of which is slightly heavier than the others. Using a standard two-pan balance scale, what is the MINIMUM number of weighings needed to guarantee finding the heavy coin?",
        ["2", "3", "4", "1"],
        0,
        "Weigh 3 vs 3: if unequal, weigh 1 vs 1 from the heavier group of 3; if equal, weigh 1 vs 1 from the remaining 2 coins ⇒ 2 weighings.",
        "Medium"
      ],
      [
        "Two boxes are labeled 'Apples' and 'Oranges', and a third is labeled 'Mixed'. ALL three labels are guaranteed to be WRONG. You may pick just ONE fruit from ONE box without looking inside. Which box should you pick from to correctly label all three?",
        ["The box labeled 'Mixed'", "The box labeled 'Apples'", "The box labeled 'Oranges'", "Impossible with 1 pick"],
        0,
        "Since 'Mixed' is wrong, it contains only one fruit type. Picking an apple means it's Apples; then 'Oranges' (wrong) can't be Oranges or Apples ⇒ Mixed; remaining 'Apples' ⇒ Oranges.",
        "Hard"
      ],
      [
        "A snail climbs 3 m up a 15 m vertical well during the day and slips 2 m down each night. On which day does it first reach the top?",
        ["13th day", "15th day", "14th day", "12th day"],
        0,
        "After 12 days/nights it reaches 12 m. On the 13th day it climbs +3 m to 15 m and exits without slipping.",
        "Medium"
      ]
    ],
    mq: [
      [
        "Four people must cross a dark bridge at night with 1 torch (max 2 cross together at the slower person's speed). Their crossing times are 1, 2, 5, and 10 minutes. What is the MINIMUM total time for all four to cross?",
        ["17 minutes", "19 minutes", "18 minutes", "21 minutes"],
        0,
        "(1,2) cross [2] → 1 returns [1] → (5,10) cross [10] → 2 returns [2] → (1,2) cross [2]. Total = 2+1+10+2+2 = 17 min.",
        "Hard"
      ],
      [
        "Three switches outside a closed room control three incandescent bulbs inside. You may flip switches as you like, then enter the room ONCE. How can you identify all three switches?",
        [
          "Turn Switch 1 ON for 5 min then OFF, turn Switch 2 ON, keep Switch 3 OFF; enter and check lit, warm-off, and cold-off bulbs",
          "Flip all three switches rapidly",
          "Turn Switch 1 and 2 ON together and enter",
          "Impossible in one entry"
        ],
        0,
        "Lit = Switch 2; warm but off = Switch 1; cold and off = Switch 3.",
        "Medium"
      ],
      [
        "On an island of Knights (always tell truth) and Knaves (always lie), A says: 'Both of us are Knaves.' What are A and B?",
        [
          "A is a Knave and B is a Knight",
          "Both are Knaves",
          "A is a Knight and B is a Knave",
          "Both are Knights"
        ],
        0,
        "A Knight cannot call himself a Knave, so A is a Knave. Thus 'Both are Knaves' is false ⇒ B must be a Knight.",
        "Hard"
      ]
    ]
  },
  {
    c: 'Puzzles',
    n: 'Clock Puzzles',
    ic: '🕒',
    q: [
      [
        "How many times in a 12-hour period do the hour and minute hands of a clock coincide (overlap)?",
        ["11 times", "12 times", "22 times", "24 times"],
        0,
        "Between 11 and 1 o'clock they coincide only once (at 12:00), giving 11 times in 12 hours (22 times in 24 hours).",
        "Medium"
      ],
      [
        "If a clock seen in a vertical mirror shows 3:15, what is the actual time?",
        ["8:45", "9:45", "8:15", "9:15"],
        0,
        "Subtract from 11:60 ⇒ 11:60 − 3:15 = 8:45.",
        "Easy"
      ],
      [
        "How many times in 24 hours are the hands of a clock at right angles (90°) to each other?",
        ["44 times", "48 times", "22 times", "24 times"],
        0,
        "22 times per 12 hours ⇒ 44 times per 24 hours.",
        "Medium"
      ]
    ],
    mq: [
      [
        "At what time between 7 o'clock and 8 o'clock will the hands of a clock be in the same straight line, pointing in OPPOSITE directions (180°)?",
        ["7:05 5/11", "7:38 2/11", "7:10 10/11", "7:54 6/11"],
        0,
        "At 7:00, angle is 210°. Minute hand needs to reduce angle to 180° ⇒ gain 30°. Time = 30 / 5.5 = 60/11 = 5 5/11 min past 7.",
        "Hard"
      ],
      [
        "A clock loses 5 minutes every hour and is set right at 12:00 noon. What time will it show when the true time is 6:00 PM on the same day?",
        ["5:30 PM", "5:25 PM", "6:30 PM", "5:35 PM"],
        0,
        "In 6 true hours, it loses 6 × 5 = 30 minutes ⇒ shows 5:30 PM.",
        "Easy"
      ],
      [
        "Through how many degrees does the hour hand rotate between 1:10 PM and 4:50 PM?",
        ["110°", "100°", "120°", "95°"],
        0,
        "Elapsed time = 3 h 40 min = 220 min. Hour hand moves 0.5°/min ⇒ 220 × 0.5° = 110°.",
        "Medium"
      ]
    ],
    g: () => {
      const h = r(1, 10), m = pk([10, 15, 20, 25, 35, 40, 45, 50])
      const realH = 11 - h, realM = 60 - m
      const ans = `${realH}:${String(realM).padStart(2, '0')}`
      const w1 = `${12 - h}:${String(realM).padStart(2, '0')}`
      const w2 = `${realH}:${String(m).padStart(2, '0')}`
      const w3 = `${realH - 1 || 12}:${String(realM).padStart(2, '0')}`
      return mkS(`A clock viewed in a vertical mirror reads ${h}:${m}. What is the actual time?`, ans, [w1, w2, w3], `Actual time = 11:60 − ${h}:${m} = ${ans}.`, 'Easy')
    },
    mg: () => {
      const mins = pk([120, 140, 160, 180, 200, 240])
      const deg = mins * 0.5
      return mk(`Through how many degrees does the hour hand of a clock turn in ${mins} minutes?`, deg, `Hour hand moves 360° in 720 min = 0.5°/min ⇒ ${mins} × 0.5° = ${deg}°.`, '°', 'Medium')
    }
  },
  {
    c: 'Puzzles',
    n: 'Sudoku & Grid Logic',
    ic: '⊞',
    q: [
      [
        "In a 4×4 mini-Sudoku (digits 1–4 in each row, column, and 2×2 box), row 1 is [1, _, 3, 4], and column 2 already contains 4 and 1 in other rows. What MUST go in row 1, column 2?",
        ["2", "1", "3", "4"],
        0,
        "Row 1 only misses 2 (since 1, 3, 4 are already present in row 1).",
        "Easy"
      ],
      [
        "In a standard 9×9 Sudoku, what is the sum of all digits in any completed row, column, or 3×3 subgrid?",
        ["45", "36", "55", "40"],
        0,
        "1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = 45.",
        "Easy"
      ],
      [
        "In a Killer Sudoku cage of 2 cells with target sum 17 (digits 1–9 without repeats), which pair of digits MUST fill the cage?",
        ["8 and 9", "7 and 10", "8 and 8", "7 and 9"],
        0,
        "The only two distinct digits 1–9 summing to 17 are 8 and 9.",
        "Medium"
      ]
    ],
    mq: [
      [
        "Solve for X in this 4×4 Latin Square (each row and column contains 1, 2, 3, 4 once):\n1 | 2 | 3 | 4\n3 | 4 | 1 | 2\n2 | 1 | 4 | 3\n4 | 3 | 2 | X",
        ["1", "2", "3", "4"],
        0,
        "Row 4 has 4, 3, 2 so X must be 1 (also checks column 4: 4, 2, 3 ⇒ 1).",
        "Easy"
      ],
      [
        "In a 9×9 Sudoku, an 8-cell region inside a single 3×3 box sums to 39. What is the value of the 9th cell in that box?",
        ["6", "5", "7", "4"],
        0,
        "Every 3×3 box sums to 45 ⇒ 45 − 39 = 6.",
        "Medium"
      ],
      [
        "In a Killer Sudoku, a 3-cell cage within one row has sum 6 (using distinct digits 1–9). Which set of digits MUST fill that cage?",
        ["{1, 2, 3}", "{1, 1, 4}", "{1, 2, 4}", "{2, 2, 2}"],
        0,
        "Distinct digits from 1–9 summing to 6 have a unique combination: 1 + 2 + 3 = 6.",
        "Medium"
      ]
    ]
  }
]
