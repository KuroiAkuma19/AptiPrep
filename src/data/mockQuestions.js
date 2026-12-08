// Dedicated Mock-Test-Only question bank (never served in Practice mode).
// Format: [questionText, options, correctIndex, explanation, difficulty]

export const MQ = {
  'Percentages': [
    [
      "In a campus placement drive across 4 branches, 60% of the 1,500 eligible students registered for Company X. Of those registered, 20% failed the resume screening, and 25% of the remaining failed the online test. How many students reached the interview stage?",
      ["540", "600", "480", "520"],
      0,
      "Registered = 60% of 1500 = 900. Cleared resume = 80% of 900 = 720. Cleared online test = 75% of 720 = 540.",
      "Hard"
    ],
    [
      "Fresh grapes contain 80% water by weight, whereas dry grapes contain 20% water by weight. How many kilograms of dry grapes can be obtained from 100 kg of fresh grapes?",
      ["20 kg", "25 kg", "30 kg", "22.5 kg"],
      1,
      "Pulp in 100 kg fresh grapes = 20% = 20 kg. In dry grapes, pulp is 80% of dry weight ⇒ 0.8 × W = 20 ⇒ W = 25 kg.",
      "Hard"
    ],
    [
      "A candidate spends 30% of his monthly stipend on rent, 25% of the REMAINING on food, and 20% of the REMAINING on travel. If he is left with ₹8,400, what is his monthly stipend?",
      ["₹18,000", "₹20,000", "₹22,500", "₹24,000"],
      1,
      "Remaining fraction = 0.70 × 0.75 × 0.80 = 0.42. Stipend = 8400 / 0.42 = ₹20,000.",
      "Hard"
    ],
    [
      "If the numerator of a fraction is increased by 200% and the denominator is increased by 350%, the resultant fraction becomes 5/12. What was the original fraction?",
      ["5/8", "5/9", "3/8", "7/12"],
      0,
      "New fraction = (3x)/(4.5y) = (2/3)(x/y) = 5/12 ⇒ x/y = (5/12) × (3/2) = 5/8.",
      "Hard"
    ]
  ],
  'Profit & Loss': [
    [
      "A retailer buys 400 memory cards at ₹250 each. He marks them up by 40%, sells 60% of them at a 10% discount on the marked price, and clears the rest at a 25% discount on the marked price. What is his overall profit percentage?",
      ["16.4%", "17.6%", "18.2%", "15.8%"],
      1,
      "MP = 250 × 1.4 = ₹350. 60% sold at 350×0.9 = ₹315; 40% sold at 350×0.75 = ₹262.5. Avg SP = 0.6(315)+0.4(262.5) = 189+105 = ₹294. Profit = 44/250 = 17.6%.",
      "Hard"
    ],
    [
      "A vendor sells two cycles for ₹3,960 each. On the first he gains 10% and on the second he loses 10%. What is his net gain or loss in rupees?",
      ["₹80 loss", "₹80 gain", "No profit, no loss", "₹100 loss"],
      0,
      "CP1 = 3960/1.1 = 3600; CP2 = 3960/0.9 = 4400. Total CP = 8000, Total SP = 7920 ⇒ ₹80 loss.",
      "Medium"
    ],
    [
      "By selling 45 lemons for ₹40, a street vendor loses 20%. How many lemons should he sell for ₹24 to gain 20%?",
      ["18", "16", "20", "15"],
      0,
      "45 lemons at 0.8 CP = ₹40 ⇒ CP of 45 = ₹50. To gain 20%, SP of 45 = ₹60, i.e., 45/60 = 0.75 lemons per ₹1. For ₹24: 24 × 0.75 = 18 lemons.",
      "Hard"
    ]
  ],
  'Time & Work': [
    [
      "A can complete a piece of work in 20 days and B in 30 days. Both start working together, but after 6 days C joins them and together all three finish the remaining work in 3 more days. How many days would C alone take to complete the entire work?",
      ["12 days", "15 days", "18 days", "20 days"],
      0,
      "Work = 60 units (A=3/d, B=2/d). First 6 days: 6×5 = 30 units. Remaining 30 units done in 3 days ⇒ A+B+C = 10/d ⇒ C = 5/d ⇒ 60/5 = 12 days.",
      "Hard"
    ],
    [
      "Two teams P and Q can build a microservice in 12 days and 15 days respectively. P works alone for 3 days, after which Q joins P. In how many more days will the remaining work be finished?",
      ["5 days", "4 days", "6 days", "4.5 days"],
      0,
      "Work = 60 units (P=5/d, Q=4/d). P does 3×5 = 15 units in 3 days. Remaining 45 units ÷ (5+4) = 5 days.",
      "Medium"
    ]
  ],
  'Speed, Time & Distance': [
    [
      "A cyclist covers 30 km at 15 km/h, the next 40 km at 20 km/h, and the final 50 km at 25 km/h. What is his overall average speed for the entire 120 km journey?",
      ["18 km/h", "20 km/h", "21 km/h", "19.5 km/h"],
      1,
      "Times = 30/15 + 40/20 + 50/25 = 2 + 2 + 2 = 6 h. Average speed = 120 / 6 = 20 km/h.",
      "Medium"
    ],
    [
      "Two runners P and Q start simultaneously from the same point on a 600 m circular track in opposite directions at speeds of 6 m/s and 4 m/s. After how long will they meet for the third time?",
      ["120 s", "150 s", "180 s", "200 s"],
      2,
      "Relative speed = 6 + 4 = 10 m/s. Time per meeting = 600 / 10 = 60 s. Third meeting = 3 × 60 = 180 s.",
      "Hard"
    ],
    [
      "If a courier drives at 40 km/h, he arrives at his destination 11 minutes late; if he drives at 50 km/h, he arrives only 5 minutes late. What is the distance to the destination?",
      ["16 km", "20 km", "24 km", "30 km"],
      1,
      "Time difference = 11 − 5 = 6 min = 1/10 h. D/40 − D/50 = 1/10 ⇒ D/200 = 1/10 ⇒ D = 20 km.",
      "Hard"
    ]
  ],
  'Ratio & Proportion': [
    [
      "Two vessels A and B contain spirit and water mixed in ratios 5:2 and 7:6 respectively. In what ratio should mixtures from A and B be combined to obtain a new mixture containing spirit and water in the ratio 8:5?",
      ["7:9", "9:7", "5:6", "4:3"],
      0,
      "Spirit fraction: A = 5/7, B = 7/13, Mix = 8/13. By alligation: (8/13 − 7/13) : (5/7 − 8/13) = 1/13 : 9/91 = 7:9.",
      "Hard"
    ],
    [
      "A sum of money is divided among P, Q, R, and S in the ratio 3:4:9:10. If R's share is ₹2,580 more than Q's share, what is the combined share of P and S?",
      ["₹6,708", "₹6,240", "₹7,120", "₹5,980"],
      0,
      "R − Q = 9 − 4 = 5 parts = ₹2,580 ⇒ 1 part = ₹516. P + S = 3 + 10 = 13 parts = 13 × 516 = ₹6,708.",
      "Medium"
    ]
  ],
  'Problems on Numbers': [
    [
      "When a positive integer N is divided by 5, it leaves remainder 3. What is the remainder when N² + 2N + 1 is divided by 5?",
      ["0", "1", "2", "4"],
      1,
      "N ≡ 3 (mod 5) ⇒ (N + 1)² ≡ 4² = 16 ≡ 1 (mod 5).",
      "Medium"
    ],
    [
      "How many integers between 100 and 500 (inclusive) are divisible by both 3 and 5, but NOT by 2?",
      ["13", "14", "15", "27"],
      1,
      "Multiples of 15 in [100, 500]: from 105 (15×7) to 495 (15×33) → 33 − 7 + 1 = 27 numbers. Odd multiples (7, 9, ..., 33): (33−7)/2 + 1 = 14.",
      "Hard"
    ]
  ],
  'H.C.F & L.C.M': [
    [
      "The HCF and LCM of two numbers are 12 and 240 respectively. If one of the numbers lies between 40 and 70, what is the sum of the two numbers?",
      ["108", "120", "132", "96"],
      0,
      "Let numbers be 12a, 12b with gcd(a,b)=1. ab = 240/12 = 20 ⇒ coprime pairs (1,20) or (4,5). Numbers (12,240) or (48,60). Since one is in [40,70], pair is (48,60); sum = 108.",
      "Hard"
    ],
    [
      "Find the greatest 4-digit number that is exactly divisible by 12, 15, 18, and 27.",
      ["9720", "9960", "9640", "9840"],
      0,
      "LCM(12, 15, 18, 27) = 540. 9999 ÷ 540 = 18 remainder 279 ⇒ 9999 − 279 = 9720.",
      "Medium"
    ]
  ],
  'Decimal Fractions': [
    [
      "What is the fractional form of the repeating decimal 0.2353535...?",
      ["233/990", "235/999", "233/999", "47/198"],
      0,
      "Let x = 0.23535... ⇒ 1000x − 10x = 235 − 2 = 233 ⇒ x = 233/990.",
      "Medium"
    ],
    [
      "Evaluate: (0.75 × 0.75 × 0.75 − 0.25 × 0.25 × 0.25) ÷ (0.75 × 0.75 + 0.75 × 0.25 + 0.25 × 0.25)",
      ["0.5", "1", "0.25", "0.75"],
      0,
      "Using (a³ − b³)/(a² + ab + b²) = a − b = 0.75 − 0.25 = 0.5.",
      "Medium"
    ]
  ],
  'Simplification': [
    [
      "If x + 1/x = 5, what is the value of x³ + 1/x³?",
      ["110", "125", "115", "140"],
      0,
      "x³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x) = 125 − 15 = 110.",
      "Medium"
    ],
    [
      "Evaluate: 1/(1×2) + 1/(2×3) + 1/(3×4) + ... + 1/(19×20)",
      ["19/20", "20/21", "18/19", "1/20"],
      0,
      "Telescoping series: (1 − 1/2) + (1/2 − 1/3) + ... + (1/19 − 1/20) = 1 − 1/20 = 19/20.",
      "Hard"
    ]
  ],
  'Square & Cube Roots': [
    [
      "Evaluate: √(41 − √(21 + √(19 − √9)))",
      ["6", "5", "7", "4"],
      0,
      "√9 = 3 ⇒ √(19−3) = 4 ⇒ √(21+4) = 5 ⇒ √(41−5) = √36 = 6.",
      "Medium"
    ],
    [
      "What is the smallest positive integer by which 392 must be multiplied so that the product is a perfect cube?",
      ["7", "14", "49", "2"],
      0,
      "392 = 2³ × 7². Multiplying by 7 makes it 2³ × 7³ = 14³.",
      "Medium"
    ]
  ],
  'Surds & Indices': [
    [
      "If 3^(x − y) = 27 and 3^(x + y) = 243, then what is the value of x² − y²?",
      ["15", "12", "16", "9"],
      0,
      "x − y = 3 and x + y = 5 ⇒ x² − y² = (x − y)(x + y) = 3 × 5 = 15.",
      "Medium"
    ],
    [
      "Which of the following numbers is the largest: 2^(1/2), 3^(1/3), 4^(1/4), 6^(1/6)?",
      ["2^(1/2)", "3^(1/3)", "4^(1/4)", "6^(1/6)"],
      1,
      "Raise each to power 12: 2⁶=64, 3⁴=81, 4³=64, 6²=36. Largest is 3^(1/3).",
      "Hard"
    ]
  ],
  'Averages': [
    [
      "In a class of 50 students, the average weight of the 30 boys is 62 kg and that of the 20 girls is 52 kg. What is the overall average weight of the class?",
      ["58 kg", "57 kg", "56.5 kg", "59 kg"],
      0,
      "Total = 30×62 + 20×52 = 1860 + 1040 = 2900. Average = 2900 / 50 = 58 kg.",
      "Medium"
    ],
    [
      "A batsman had an average of 48 runs over 11 innings. How many runs must he score in his 12th innings so that his average increases by 3 runs?",
      ["84", "81", "78", "90"],
      0,
      "Total after 12 innings = 12 × 51 = 612. Total after 11 innings = 11 × 48 = 528. Runs needed = 612 − 528 = 84.",
      "Medium"
    ]
  ],
  'Problems on Ages': [
    [
      "Six years ago, the ratio of the ages of Kunal and Sagar was 6:5. Four years from now, the ratio of their ages will be 11:10. What is Sagar's present age?",
      ["16 years", "18 years", "20 years", "14 years"],
      0,
      "10 years separate the two snapshots: (6k+10)/(5k+10) = 11/10 ⇒ 60k+100 = 55k+110 ⇒ k = 2. Sagar 6 years ago = 10 ⇒ present = 16.",
      "Hard"
    ],
    [
      "The average age of a husband, wife, and their child 3 years ago was 27 years, and that of the wife and the child 5 years ago was 20 years. What is the husband's present age?",
      ["40 years", "35 years", "42 years", "38 years"],
      0,
      "Sum of H+W+C now = 3×27 + 9 = 90. Sum of W+C now = 2×20 + 10 = 50. Husband = 90 − 50 = 40 years.",
      "Hard"
    ]
  ],
  'Chain Rule': [
    [
      "A garrison of 1,200 soldiers has provisions for 45 days. After 15 days, 300 more soldiers join the garrison. For how many more days will the remaining provisions last?",
      ["24 days", "20 days", "25 days", "22 days"],
      0,
      "Remaining provisions = 1200 × (45 − 15) = 36,000 soldier-days. New strength = 1500. Days = 36,000 / 1500 = 24 days.",
      "Hard"
    ],
    [
      "If 18 pumps working 7 hours a day can raise 2,170 tonnes of water in 10 days, how many days will 16 pumps working 9 hours a day take to raise 1,736 tonnes?",
      ["7 days", "8 days", "6 days", "9 days"],
      0,
      "(18×7×10)/2170 = (16×9×d)/1736 ⇒ 1260/2170 = 144d/1736 ⇒ d = (1260×1736)/(2170×144) = 7 days.",
      "Hard"
    ]
  ],
  'Pipes & Cisterns': [
    [
      "Two pipes A and B can fill a tank in 15 minutes and 20 minutes respectively. Both are opened together, but after 4 minutes pipe A is turned off. What is the total time required to fill the tank?",
      ["14 min 40 s", "12 min 30 s", "15 min 20 s", "13 min 40 s"],
      0,
      "Tank = 60 units (A=4/m, B=3/m). First 4 min: 4×7 = 28 units. Remaining 32 units filled by B alone in 32/3 = 10 min 40 s. Total = 14 min 40 s.",
      "Hard"
    ],
    [
      "A tank normally fills in 8 hours via an inlet pipe, but takes 2 hours longer due to a bottom leak. If the tank is full, in how many hours will the leak alone empty it?",
      ["40 hours", "32 hours", "24 hours", "48 hours"],
      0,
      "Net rate = 1/10, inlet = 1/8 ⇒ leak rate = 1/8 − 1/10 = 1/40 ⇒ 40 hours.",
      "Medium"
    ]
  ],
  'Boats & Streams': [
    [
      "A boat takes twice as long to row a certain distance against the stream as to row the same distance with the stream. If the stream flows at 4 km/h, what is the speed of the boat in still water?",
      ["12 km/h", "10 km/h", "8 km/h", "16 km/h"],
      0,
      "Downstream speed = 2 × Upstream speed ⇒ (b+4) = 2(b−4) ⇒ b = 12 km/h.",
      "Medium"
    ],
    [
      "A steamer covers 30 km upstream and 44 km downstream in 10 hours. In 13 hours it can cover 40 km upstream and 55 km downstream. Find the speed of the boat in still water.",
      ["8 km/h", "10 km/h", "6 km/h", "12 km/h"],
      0,
      "Let u = upstream, d = downstream. 30/u + 44/d = 10 and 40/u + 55/d = 13 ⇒ u = 5, d = 11. Still water = (5 + 11)/2 = 8 km/h.",
      "Hard"
    ]
  ],
  'Alligation & Mixture': [
    [
      "A milkman mixes 20 litres of water with 80 litres of pure milk. After selling one-fourth of this mixture, he adds water to replenish the quantity sold. What is the new ratio of milk to water?",
      ["3:2", "2:3", "4:3", "5:3"],
      0,
      "100 L has 80 L milk, 20 L water (4:1). After selling 25 L, remaining 75 L has 60 L milk, 15 L water. Adding 25 L water makes 60 L milk : 40 L water = 3:2.",
      "Hard"
    ],
    [
      "In what ratio must tea at ₹62/kg be mixed with tea at ₹72/kg so that by selling the mixture at ₹64.50/kg there is neither profit nor loss?",
      ["3:1", "1:3", "2:1", "3:2"],
      0,
      "(72 − 64.5) : (64.5 − 62) = 7.5 : 2.5 = 3:1.",
      "Medium"
    ]
  ],
  'Simple Interest': [
    [
      "A sum of money invested at simple interest triples itself in 16 years. In how many years will it become 5 times itself at the same rate?",
      ["32 years", "24 years", "28 years", "36 years"],
      0,
      "Interest of 2P takes 16 years ⇒ 1P interest takes 8 years. To become 5P, interest needed is 4P ⇒ 4 × 8 = 32 years.",
      "Medium"
    ],
    [
      "₹10,000 is split into two parts: one lent at 8% p.a. and the other at 10% p.a. simple interest. If the total annual interest earned is ₹880, how much was lent at 8%?",
      ["₹6,000", "₹4,000", "₹5,000", "₹7,000"],
      0,
      "Effective rate = 8.8%. By alligation between 8% and 10%: (10−8.8):(8.8−8) = 1.2:0.8 = 3:2 ⇒ ₹6,000 at 8%.",
      "Hard"
    ]
  ],
  'Compound Interest': [
    [
      "What is the compound interest on ₹16,000 at 20% per annum for 9 months, compounded quarterly?",
      ["₹2,522", "₹2,400", "₹2,640", "₹2,482"],
      0,
      "Quarterly rate = 20/4 = 5%; 9 months = 3 quarters. Amount = 16000 × (1.05)³ = 16000 × 1.157625 = ₹18,522. CI = ₹2,522.",
      "Hard"
    ],
    [
      "A sum of money doubles itself in 5 years at compound interest. In how many years will it become 16 times itself at the same rate?",
      ["20 years", "25 years", "15 years", "40 years"],
      0,
      "16 = 2⁴ ⇒ 4 doubling periods = 4 × 5 = 20 years.",
      "Medium"
    ]
  ],
  'Partnership': [
    [
      "A, B, and C enter a partnership. A invests 3 times as much as B, and B invests two-thirds of what C invests. At year-end, the total profit is ₹6,600. What is B's share?",
      ["₹1,200", "₹1,800", "₹1,500", "₹2,000"],
      0,
      "Let C = 3 ⇒ B = 2 ⇒ A = 6. Ratio A:B:C = 6:2:3 (11 parts). B = (2/11) × 6600 = ₹1,200.",
      "Medium"
    ],
    [
      "A and B invest ₹12,000 and ₹16,000 respectively. A is an active partner and receives 12.5% of the total profit as salary, while the remaining profit is shared in the ratio of their capitals. If A receives ₹3,500 in total, what is the total profit?",
      ["₹7,000", "₹8,000", "₹6,400", "₹7,200"],
      0,
      "Capital ratio = 3:4. Let total profit = P. A gets 0.125P + (3/7)(0.875P) = 0.125P + 0.375P = 0.5P = 3500 ⇒ P = ₹7,000.",
      "Hard"
    ]
  ],
  'Problems on Trains': [
    [
      "A train travelling at 48 km/h completely crosses another train half its length running in the opposite direction at 42 km/h in 12 seconds. It also passes a railway platform in 45 seconds. What is the length of the platform?",
      ["400 m", "350 m", "450 m", "300 m"],
      0,
      "Relative speed = 90 km/h = 25 m/s. L + L/2 = 25×12 = 300 ⇒ L = 200 m. Speed = 48×5/18 = 40/3 m/s. In 45 s it covers 600 m ⇒ Platform = 600 − 200 = 400 m.",
      "Hard"
    ],
    [
      "Two trains start at the same time from stations A and B towards each other at 50 km/h and 60 km/h. When they meet, the faster train has travelled 120 km more than the slower one. What is the distance between A and B?",
      ["1,320 km", "1,200 km", "1,100 km", "1,440 km"],
      0,
      "Diff in speed = 10 km/h; extra 120 km ⇒ meeting time = 12 h. Distance = (50 + 60) × 12 = 1,320 km.",
      "Hard"
    ]
  ],
  'Races & Games': [
    [
      "In a 500 m race, the ratio of speeds of A and B is 3:4. If A has a head start of 140 m, by how many metres does A win the race?",
      ["20 m", "40 m", "10 m", "30 m"],
      0,
      "A needs to run 500 − 140 = 360 m. In that time B runs 360 × (4/3) = 480 m. A wins by 500 − 480 = 20 m.",
      "Hard"
    ]
  ],
  'Calendar': [
    [
      "Which of the following years is NOT a leap year?",
      ["1600", "2000", "1900", "2400"],
      2,
      "Century years must be divisible by 400 to be leap years; 1900 is not divisible by 400.",
      "Medium"
    ],
    [
      "What day of the week was 15 August 1947?",
      ["Friday", "Thursday", "Saturday", "Wednesday"],
      0,
      "1900 yrs = 1 odd day; 46 yrs (11 leap + 35 ord) = 57 ≡ 1 odd day; Jan–Aug 15 1947 = 3+0+3+2+3+2+3+15 = 31 ≡ 3 odd days. Total = 5 ⇒ Friday.",
      "Hard"
    ]
  ],
  'Clock': [
    [
      "At what time between 4 o'clock and 5 o'clock will the hands of a clock be at right angles for the first time?",
      ["4:05 5/11", "4:38 2/11", "4:10 10/11", "4:21 9/11"],
      0,
      "At 4:00, hour hand is 120° ahead. First 90° happens when minute hand gains (120 − 90) = 30°. Time = 30 / 5.5 = 60/11 = 5 5/11 min past 4.",
      "Hard"
    ],
    [
      "A watch gains 5 seconds every 3 minutes and is set right at 7:00 AM. In the afternoon on the same day, when the watch shows 4:15 PM, what is the true time?",
      ["4:00 PM", "3:55 PM", "4:05 PM", "3:58 PM"],
      0,
      "Watch runs 185 s per 180 true s (ratio 37:36). Elapsed watch time = 9h 15m = 37/4 hours ⇒ true time = (37/4) × (36/37) = 9 hours ⇒ 4:00 PM.",
      "Hard"
    ]
  ],
  'Area': [
    [
      "A wire bent in the form of a square encloses an area of 484 cm². If the same wire is bent into a circle, what is the area enclosed (π = 22/7)?",
      ["616 cm²", "588 cm²", "644 cm²", "528 cm²"],
      0,
      "Square side = √484 = 22 cm ⇒ perimeter = 88 cm. Circle: 2×(22/7)×r = 88 ⇒ r = 14 cm. Area = (22/7)×14² = 616 cm².",
      "Medium"
    ],
    [
      "If the length of a rectangle is increased by 20% and its breadth is decreased by 15%, what is the percentage change in its area?",
      ["2% increase", "2% decrease", "5% increase", "3% increase"],
      0,
      "1.20 × 0.85 = 1.02 ⇒ 2% increase.",
      "Medium"
    ]
  ],
  'Volume & Surface Area': [
    [
      "A cylindrical tank of radius 7 m and height 10 m is filled with water. How many rectangular boxes of dimensions 2 m × 1.1 m × 1 m can be filled with this water (π = 22/7)?",
      ["700", "650", "750", "500"],
      0,
      "Cylinder volume = (22/7) × 49 × 10 = 1540 m³. Box volume = 2.2 m³. Count = 1540 / 2.2 = 700.",
      "Medium"
    ],
    [
      "If the radius of a sphere is doubled, by what percentage does its total surface area increase?",
      ["300%", "400%", "200%", "100%"],
      0,
      "Surface area ∝ r². Doubling r makes area 4× (400% of original), an increase of 300%.",
      "Medium"
    ]
  ],
  'Permutation & Combination': [
    [
      "From a group of 7 men and 6 women, a 5-member committee must be formed containing at least 3 men. In how many ways can this be done?",
      ["756", "735", "525", "780"],
      0,
      "Cases: (3M,2W) + (4M,1W) + (5M,0W) = 7C3×6C2 + 7C4×6C1 + 7C5×6C0 = 35×15 + 35×6 + 21×1 = 525 + 210 + 21 = 756.",
      "Hard"
    ],
    [
      "How many 4-digit even numbers can be formed using the digits 1, 2, 3, 4, 5, 6 without repetition?",
      ["180", "120", "240", "360"],
      0,
      "Units digit must be {2,4,6} (3 choices). Remaining 3 places from 5 digits = 5×4×3 = 60. Total = 60 × 3 = 180.",
      "Medium"
    ]
  ],
  'Probability': [
    [
      "A problem is given to three students A, B, and C whose probabilities of solving it independently are 1/2, 1/3, and 1/4 respectively. What is the probability that the problem IS solved?",
      ["3/4", "1/4", "2/3", "5/12"],
      0,
      "P(solved) = 1 − P(none solves) = 1 − (1/2)(2/3)(3/4) = 1 − 1/4 = 3/4.",
      "Hard"
    ],
    [
      "Two fair dice are thrown simultaneously. What is the probability of getting a sum that is a prime number?",
      ["5/12", "7/12", "1/2", "4/9"],
      0,
      "Prime sums: 2(1), 3(2), 5(4), 7(6), 11(2) = 15 outcomes out of 36 ⇒ 15/36 = 5/12.",
      "Medium"
    ]
  ],
  'Logarithms': [
    [
      "Given log₁₀ 2 ≈ 0.3010 and log₁₀ 3 ≈ 0.4771, what is the number of digits in 6^20?",
      ["16", "15", "17", "14"],
      0,
      "log₁₀(6²⁰) = 20(log₁₀ 2 + log₁₀ 3) = 20 × 0.7781 = 15.562 ⇒ digits = ⌊15.562⌋ + 1 = 16.",
      "Hard"
    ],
    [
      "If log_a(b) = 3 and log_b(c) = 4, what is log_c(a)?",
      ["1/12", "12", "7", "1/7"],
      0,
      "log_a(c) = log_a(b) × log_b(c) = 3 × 4 = 12, so log_c(a) = 1/12.",
      "Medium"
    ]
  ],
  'Stocks & Shares': [
    [
      "Which is the better investment: 10% ₹100 stock at ₹120, or 12% ₹100 stock at ₹150?",
      ["10% stock at ₹120", "12% stock at ₹150", "Both give the same yield", "Cannot be determined"],
      0,
      "Yields: 10/120 = 8.33% vs 12/150 = 8.00%. Hence 10% at ₹120 is better.",
      "Medium"
    ]
  ],
  'True Discount': [
    [
      "If the true discount on a bill due 2 years hence at 5% p.a. simple interest is ₹150, what is the face value (sum due) of the bill?",
      ["₹1,650", "₹1,500", "₹1,600", "₹1,750"],
      0,
      "TD = PW × R × T / 100 ⇒ 150 = PW × 0.10 ⇒ PW = ₹1,500. Face value = PW + TD = ₹1,650.",
      "Medium"
    ]
  ],
  'Banker’s Discount': [
    [
      "The banker's discount on a sum due 1 year hence is ₹110 and the true discount is ₹100. What is the rate of interest per annum?",
      ["10%", "11%", "9%", "12%"],
      0,
      "BD − TD = ₹10 is 1-year interest on TD (₹100) ⇒ R = (10/100)×100 = 10%.",
      "Medium"
    ]
  ],
  'Height & Distance': [
    [
      "The angle of elevation of the top of a building from the foot of a tower is 30°, and the angle of elevation of the top of the tower from the foot of the building is 60°. If the tower is 60 m high, find the height of the building.",
      ["20 m", "30 m", "15 m", "20√3 m"],
      0,
      "Distance d = 60 / tan 60° = 60/√3. Building height = d × tan 30° = (60/√3)(1/√3) = 20 m.",
      "Hard"
    ]
  ],
  'Odd Man Out': [
    [
      "Find the wrong term in the sequence: 7, 26, 63, 124, 215, 342, 510",
      ["510", "215", "342", "124"],
      0,
      "Pattern is n³ − 1 for n = 2..8: 7, 26, 63, 124, 215, 342, 511. Thus 510 is wrong.",
      "Hard"
    ],
    [
      "Find the odd pair out based on the logical relationship:",
      ["16 : 64", "9 : 27", "25 : 125", "36 : 210"],
      3,
      "Each pair follows n² : n³ (4²:4³, 3²:3³, 5²:5³). 6³ = 216, not 210.",
      "Medium"
    ]
  ],
  'Reasoning & Series': [
    [
      "Find the missing term in the alphanumeric series:\nB2D, E4H, H8L, K16P, ?",
      ["N32T", "M32S", "N24T", "O32U"],
      0,
      "First letter +3 (B,E,H,K,N); number ×2 (2,4,8,16,32); last letter +4 (D,H,L,P,T) ⇒ N32T.",
      "Medium"
    ],
    [
      "Find the next term: 4, 5, 12, 39, 160, ?",
      ["805", "795", "800", "645"],
      0,
      "Pattern: ×1+1, ×2+2, ×3+3, ×4+4, ×5+5 ⇒ 160×5 + 5 = 805.",
      "Hard"
    ]
  ],
  'Logical Reasoning': [
    [
      "Six colleagues — A, B, C, D, E, and F — sit in a straight row facing North:\n• B sits at one of the extreme ends.\n• D sits third to the right of B.\n• E is an immediate neighbour of both D and F.\n• C sits to the immediate left of A.\nWho sits at the extreme right end?",
      ["F", "A", "C", "E"],
      0,
      "B is at pos 1 (left end) since D is 3rd right (pos 4). E sits between D and F ⇒ pos 5=E, pos 6=F. Remaining seats 2 and 3 hold C and A (C left of A). Order: B C A D E F ⇒ F is at the extreme right.",
      "Hard"
    ],
    [
      "Statements:\n1. All routers are switches.\n2. Some switches are hubs.\n3. No hub is a modem.\n\nConclusions:\nI. Some switches are not modems.\nII. Some routers are hubs.",
      ["Only conclusion I follows", "Only conclusion II follows", "Both I and II follow", "Neither I nor II follows"],
      0,
      "Switches that are hubs cannot be modems, so I definitely follows. No direct link between routers and hubs, so II does not necessarily follow.",
      "Hard"
    ],
    [
      "In a family of six members P, Q, R, S, T, and U:\n• P and Q are a married couple.\n• T is the sister of R.\n• Q is the daughter-in-law of U, whose husband has passed away.\n• R is the only son of U, and P is the father of S.\nHow is U related to S?",
      ["Grandmother", "Mother", "Aunt", "Mother-in-law"],
      0,
      "U is female (husband passed away), R is U's only son ⇒ P must be R (since Q is U's daughter-in-law and married to P). P is father of S ⇒ U is S's paternal grandmother.",
      "Hard"
    ],
    [
      "Data Sufficiency — Question: What is the two-digit number N?\nStatement I: The sum of the digits of N is 9.\nStatement II: Reversing the digits increases N by 27.",
      ["Both statements I and II together are needed", "Statement I alone is sufficient", "Statement II alone is sufficient", "Even together they are not sufficient"],
      0,
      "From I: a+b=9. From II: (10b+a)−(10a+b)=27 ⇒ b−a=3. Together: a=3, b=6 ⇒ N=36.",
      "Hard"
    ],
    [
      "If 'A + B' means A is the brother of B, 'A × B' means A is the mother of B, and 'A ÷ B' means A is the father of B, which expression represents 'P is the maternal uncle of Q'?",
      ["P + M × Q", "P ÷ M + Q", "P × M + Q", "M + P × Q"],
      0,
      "P + M means P is M's brother; M × Q means M is Q's mother ⇒ P is Q's mother's brother (maternal uncle).",
      "Hard"
    ]
  ],
  'Data Interpretation': [
    [
      "Study the placement table across 4 colleges (Students Placed / Total Eligible):\nCollege | 2022       | 2023       | 2024\nAlpha   | 180 / 240  | 210 / 250  | 240 / 300\nBeta    | 150 / 200  | 180 / 240  | 225 / 300\nGamma   | 120 / 200  | 160 / 200  | 190 / 250\n\nWhich college recorded the highest placement percentage in 2023?",
      ["Alpha", "Beta", "Gamma", "Alpha and Gamma tied"],
      0,
      "2023 %: Alpha = 210/250 = 84%, Beta = 180/240 = 75%, Gamma = 160/200 = 80%. Highest is Alpha.",
      "Medium"
    ],
    [
      "Quarterly SaaS Revenue & Costs (in ₹ Lakh):\nQ1: Rev 120, Cost 90\nQ2: Rev 150, Cost 100\nQ3: Rev 180, Cost 135\nQ4: Rev 200, Cost 125\n\nWhat is the overall annual profit margin (Total Profit / Total Revenue × 100)?",
      ["30.77%", "32.50%", "28.40%", "35.00%"],
      0,
      "Total Rev = 650, Total Cost = 450 ⇒ Profit = 200. Margin = 200/650 × 100 = 30.77%.",
      "Hard"
    ],
    [
      "A survey of 600 graduates shows preferences across 4 roles in a pie chart:\n• Backend Dev: 108°\n• Data Analyst: 90°\n• Cloud Ops: 72°\n• QA Engineer: 90°\n\nHow many more students chose Backend Dev than Cloud Ops?",
      ["60", "45", "72", "90"],
      0,
      "Difference in angle = 108° − 72° = 36° = 10% of 360°. 10% of 600 = 60 students.",
      "Medium"
    ],
    [
      "In a company of 400 employees, 55% work in Engineering and the rest in Operations. In Engineering, the male-to-female ratio is 7:4. In Operations, 60% are female. How many female employees are there in total across the company?",
      ["188", "192", "180", "204"],
      0,
      "Eng = 220 (female = 4/11 × 220 = 80). Ops = 180 (female = 60% × 180 = 108). Total female = 80 + 108 = 188.",
      "Hard"
    ]
  ],
  'Verbal Ability': [
    [
      "Passage:\n\"While automation eliminates repetitive clerical tasks, historical data across manufacturing and software shows that firms investing concurrently in worker reskilling actually expand net headcount over a five-year horizon, because lower unit costs unlock previously unviable markets.\"\n\nWhich of the following is the main conclusion of the passage?",
      [
        "Automation paired with reskilling can grow net employment by expanding market demand.",
        "Automation inevitably reduces total employment in every industry.",
        "Clerical jobs are easier to automate than manufacturing jobs.",
        "Reskilling guarantees higher salaries for all workers."
      ],
      0,
      "The passage directly links concurrent reskilling + lower unit costs to expanded markets and net headcount growth.",
      "Hard"
    ],
    [
      "Arrange sentences P, Q, R, S into a coherent paragraph:\nP: However, without clear error budgets, teams either ship recklessly or freeze releases altogether.\nQ: Site Reliability Engineering balances feature velocity with system stability.\nR: By quantifying acceptable downtime, error budgets turn reliability debates into objective decisions.\nS: To achieve this balance, teams define measurable Service Level Objectives.",
      ["Q S P R", "Q P S R", "S Q R P", "R Q S P"],
      0,
      "Q introduces the goal (balance), S states how (SLOs), P adds the caveat (error budgets needed), and R explains how error budgets work.",
      "Hard"
    ],
    [
      "Identify the segment with a grammatical error:\n\"Neither the project lead (A) / nor the senior developers (B) / was informed about the server migration (C) / scheduled for Sunday (D).\"",
      ["Segment A", "Segment B", "Segment C", "Segment D"],
      2,
      "With 'neither...nor', the verb agrees with the nearer subject ('senior developers', plural) ⇒ 'were informed', not 'was informed'.",
      "Medium"
    ],
    [
      "Choose the best replacement for the bracketed phrase:\n\"Had the backup script been tested earlier, the outage [would not have occurred].\"",
      ["No improvement required", "will not occur", "would not occur", "had not occurred"],
      0,
      "Third conditional ('Had + past participle, ... would not have + past participle') is grammatically correct.",
      "Medium"
    ],
    [
      "Fill in the blanks:\n\"The CEO's _____ remarks calmed the panicked investors, turning an otherwise _____ board meeting into a constructive session.\"",
      ["measured ... contentious", "abrasive ... serene", "erratic ... harmonious", "ambiguous ... unanimous"],
      0,
      "'Measured' (calm/careful) fits calming investors; 'contentious' (heated/disputed) contrasts with turning into a constructive session.",
      "Hard"
    ],
    [
      "Passage:\n\"Microservices reduce deployment coupling across large teams, yet introduce distributed tracing, network serialization overhead, and eventual consistency challenges that small startups rarely need in year one.\"\n\nWhich statement is best supported by the passage?",
      [
        "Small early-stage teams may find microservices' operational overhead outweighs their benefits.",
        "Microservices always improve runtime latency over monoliths.",
        "Large teams should avoid microservices due to deployment coupling.",
        "Distributed tracing eliminates network serialization overhead."
      ],
      0,
      "The passage notes microservices introduce overhead that 'small startups rarely need in year one'.",
      "Medium"
    ],
    [
      "Choose the grammatically correct sentence:",
      [
        "Scarcely had the server restarted when traffic spiked again.",
        "Scarcely had the server restarted than traffic spiked again.",
        "Scarcely the server had restarted when traffic spiked again.",
        "Scarcely had the server restarted then traffic spiked again."
      ],
      0,
      "'Scarcely ... when' and inverted auxiliary ('Scarcely had the server...') is the standard correlative structure.",
      "Hard"
    ],
    [
      "Arrange sentences P, Q, R, S:\nP: Consequently, predictive maintenance cuts unplanned factory downtime by over a third.\nQ: IoT vibration sensors continuously stream motor telemetry to edge gateways.\nR: Machine learning models then flag subtle bearing anomalies weeks before failure.\nS: Rather than replacing parts on fixed schedules, technicians intervene only when risk rises.",
      ["Q R S P", "Q S R P", "S Q R P", "R Q P S"],
      0,
      "Q (sensors collect data) → R (ML flags anomalies) → S (technicians intervene selectively) → P (consequently, downtime drops).",
      "Hard"
    ],
    [
      "Identify the segment with a grammatical error:\n\"No sooner did the alert fire (A) / when the on-call engineer (B) / rolled back the release (C) / within two minutes (D).\"",
      ["Segment B", "Segment A", "Segment C", "Segment D"],
      0,
      "'No sooner' pairs with 'than', never 'when' ⇒ 'than the on-call engineer'.",
      "Hard"
    ],
    [
      "Select the option that best strengthens the argument:\n\"A survey shows remote developers log 12% more commits per week than in-office developers. Therefore, remote developers build higher-quality software.\"\nWhich finding would MOST WEAKEN this conclusion?",
      [
        "Remote developers break large features into smaller, more frequent commits without changing total shipped functionality or defect rates.",
        "In-office developers spend 20 minutes per day in hallway conversations.",
        "Remote developers prefer using dark mode in their editors.",
        "The survey included both junior and senior engineers."
      ],
      0,
      "Showing that commit count reflects commit granularity rather than higher quality directly undermines the inference.",
      "Hard"
    ]
  ],
  'Data Structures & Algorithms': [
    [
      "The preorder traversal of a Binary Search Tree is: 15, 10, 8, 12, 20, 17, 25.\nWhat is the postorder traversal of the same BST?",
      ["8, 12, 10, 17, 25, 20, 15", "8, 10, 12, 17, 20, 25, 15", "12, 8, 10, 25, 17, 20, 15", "8, 12, 17, 25, 10, 20, 15"],
      0,
      "Root is 15; left subtree {10,8,12} postorder = 8,12,10; right subtree {20,17,25} postorder = 17,25,20; root 15 last.",
      "Hard"
    ],
    [
      "What is the tightest asymptotic time complexity of the recurrence T(n) = 2T(n/2) + n log n?",
      ["Θ(n log² n)", "Θ(n log n)", "Θ(n²)", "Θ(n)"],
      0,
      "By Master Theorem (extended case 2: f(n) = Θ(n^(log_2 2) log¹ n)), T(n) = Θ(n log² n).",
      "Hard"
    ],
    [
      "A min-heap initially has elements [3, 8, 5, 12, 10, 7] in 0-indexed array order. After inserting 2, what is the resulting array?",
      ["[2, 8, 3, 12, 10, 7, 5]", "[2, 3, 5, 12, 10, 7, 8]", "[3, 8, 2, 12, 10, 7, 5]", "[2, 8, 5, 12, 10, 7, 3]"],
      0,
      "Insert 2 at index 6 (parent idx 2 = 5) ⇒ swap with 5 → idx 2; parent idx 0 = 3 ⇒ swap with 3 → [2, 8, 3, 12, 10, 7, 5].",
      "Hard"
    ],
    [
      "Which graph algorithm can detect a negative-weight cycle reachable from a source vertex?",
      ["Bellman-Ford algorithm", "Dijkstra's algorithm", "Prim's algorithm", "Kruskal's algorithm"],
      0,
      "Bellman-Ford performs |V|−1 relaxations and checks on the |V|th pass whether any edge can still be relaxed.",
      "Medium"
    ],
    [
      "What is the time complexity of building a binary heap from an unsorted array of n elements using bottom-up heapify?",
      ["O(n)", "O(n log n)", "O(log n)", "O(n²)"],
      0,
      "Most nodes are near the bottom with small subtree heights; the geometric sum converges to O(n).",
      "Medium"
    ]
  ],
  'C Programming': [
    [
      "What is the output of the following C code?\nint main() {\n  char s[] = \"PLACEMENT\";\n  char *p = s;\n  printf(\"%c%c\", *(p + 4), p[1]);\n}",
      ["EL", "ML", "EC", "AL"],
      0,
      "Indices: P(0) L(1) A(2) C(3) E(4). *(p+4) = 'E', p[1] = 'L' ⇒ prints EL.",
      "Medium"
    ],
    [
      "What does the following recursive C function print for f(3)?\nvoid f(int n) {\n  if (n <= 0) return;\n  f(n - 1);\n  printf(\"%d\", n);\n  f(n - 1);\n}",
      ["1213121", "3211213", "1231231", "1121321"],
      0,
      "Inorder traversal pattern: f(1)='1', f(2)='1'+'2'+'1'='121', f(3)='121'+'3'+'121'='1213121'.",
      "Hard"
    ],
    [
      "On a 64-bit LP64 system (int = 4 bytes, pointer = 8 bytes, char = 1 byte), what does this print?\nint arr[5] = {1, 2, 3, 4, 5};\nint *ptr = arr;\nprintf(\"%zu %zu\", sizeof(arr), sizeof(ptr));",
      ["20 8", "20 4", "8 8", "5 8"],
      0,
      "sizeof(arr) is total array size = 5 × 4 = 20 bytes; ptr is a pointer = 8 bytes on 64-bit.",
      "Medium"
    ],
    [
      "What is the value of x after executing:\nint a = 5, b = 10, c = 15;\nint x = (a > b) ? (a > c ? a : c) : (b > c ? b : c);",
      ["15", "10", "5", "0"],
      0,
      "a > b is false, so it evaluates (b > c ? b : c) = 15 (finds max of three).",
      "Medium"
    ]
  ],
  'OOP Concepts': [
    [
      "What is printed by the following Java snippet?\nclass Base {\n  void show() { System.out.print(\"Base \"); }\n}\nclass Sub extends Base {\n  void show() { System.out.print(\"Sub \"); }\n}\nBase obj = new Sub();\nobj.show();",
      ["Sub", "Base", "Compile-time error", "Base Sub"],
      0,
      "Instance method dispatch in Java is dynamic (runtime polymorphism): the actual object is Sub, so Sub.show() runs.",
      "Medium"
    ],
    [
      "What is printed when `static` methods are hidden in Java?\nclass A { static void f() { System.out.print(\"A\"); } }\nclass B extends A { static void f() { System.out.print(\"B\"); } }\nA ref = new B();\nref.f();",
      ["A", "B", "AB", "Runtime error"],
      0,
      "Static methods are resolved at compile time using the reference type (A), not the runtime object type (method hiding).",
      "Hard"
    ],
    [
      "In C++, a Base class constructor prints 'B', a Member object inside Derived prints 'M', and Derived's constructor prints 'D'. In what order do they print when creating a Derived object?",
      ["B M D", "M B D", "D M B", "B D M"],
      0,
      "Construction order in C++: Base class first (B), then member objects in declaration order (M), then Derived constructor body (D).",
      "Hard"
    ],
    [
      "What does this Java `try-catch-finally` method return?\nint test() {\n  try { return 1; }\n  finally { return 2; }\n}",
      ["2", "1", "Compile-time error", "Throws exception"],
      0,
      "The `finally` block executes before returning and its `return 2` overrides the pending `return 1`.",
      "Hard"
    ],
    [
      "In C++, why should a polymorphic base class declare its destructor as `virtual`?",
      [
        "To ensure the derived class destructor runs when deleting via a base pointer",
        "To prevent the base class from being instantiated",
        "To allow multiple inheritance without ambiguity",
        "To automatically inline all member functions"
      ],
      0,
      "Deleting a Derived object through a Base* without a virtual destructor causes undefined behavior and skips Derived's destructor.",
      "Hard"
    ],
    [
      "Which SOLID principle states that objects of a superclass should be replaceable with objects of its subclasses without breaking correctness?",
      [
        "Liskov Substitution Principle (LSP)",
        "Open-Closed Principle (OCP)",
        "Interface Segregation Principle (ISP)",
        "Dependency Inversion Principle (DIP)"
      ],
      0,
      "LSP requires behavioral subtyping so derived classes honor the base class contract.",
      "Medium"
    ],
    [
      "In C++, how is the Diamond Problem (duplicate base subobject in multiple inheritance) resolved?",
      [
        "Using `virtual` inheritance on the intermediate parent classes",
        "Making the base class `static`",
        "Using `friend` functions in the derived class",
        "Overloading the scope resolution operator `::`"
      ],
      0,
      "`class B : virtual public A` and `class C : virtual public A` share a single `A` subobject in `D`.",
      "Medium"
    ],
    [
      "In Java, if a class implements two interfaces that both provide a `default` method with the exact same signature, what happens?",
      [
        "Compile-time error unless the class explicitly overrides the method",
        "The first listed interface's method is chosen automatically",
        "The second listed interface's method is chosen automatically",
        "Runtime AmbiguousMethodException is thrown"
      ],
      0,
      "Java requires the implementing class to override the conflicting default method to disambiguate.",
      "Hard"
    ],
    [
      "What is the key difference between Composition ('has-a') and Aggregation ('has-a') in UML/OOP?",
      [
        "In Composition, the child's lifecycle depends strictly on the parent; in Aggregation, the child can exist independently",
        "Composition uses inheritance while Aggregation uses interfaces",
        "Aggregation cannot have a 1-to-many relationship",
        "Composition only applies to static fields"
      ],
      0,
      "Composition implies strong ownership (part dies with whole), whereas Aggregation allows shared/independent lifecycles.",
      "Medium"
    ],
    [
      "Which of the following CANNOT be overridden in Java?",
      [
        "`private`, `static`, and `final` methods",
        "`protected` methods",
        "`abstract` methods",
        "Methods returning `Object`"
      ],
      0,
      "`private` methods aren't inherited, `static` methods are hidden, and `final` methods explicitly forbid overriding.",
      "Medium"
    ],
    [
      "In C++, what does a `const` member function (`int getX() const`) guarantee?",
      [
        "It cannot modify non-mutable data members of the object",
        "It can only return constant literals",
        "It cannot be called on non-const objects",
        "It runs at compile time only"
      ],
      0,
      "Inside a const member function, `this` is a pointer to `const`, preventing mutation of non-`mutable` fields.",
      "Medium"
    ],
    [
      "What is Printed?\nclass P { int x = 10; }\nclass Q extends P { int x = 20; }\nP obj = new Q();\nSystem.out.print(obj.x);",
      ["10", "20", "Compile error", "0"],
      0,
      "Fields (variables) in Java are NOT polymorphic — field access is resolved by reference type (P), printing 10.",
      "Hard"
    ],
    [
      "What happens when a subclass throws a broader checked exception than the overridden superclass method in Java?",
      [
        "Compile-time error",
        "Runtime ClassCastException",
        "Only a compiler warning",
        "The superclass exception handler catches it automatically"
      ],
      0,
      "An overriding method cannot declare new or broader checked exceptions than the overridden method.",
      "Hard"
    ],
    [
      "In C++, what is the 'Rule of Three' (expanded to Rule of Five in C++11)?",
      [
        "If a class defines a custom destructor, copy constructor, or copy assignment operator, it likely needs all three",
        "Every class must have at most 3 constructors",
        "A class cannot inherit from more than 3 interfaces",
        "Three virtual functions require a vtable"
      ],
      0,
      "Managing raw resources requires consistent ownership across destructor, copy constructor, and copy assignment.",
      "Medium"
    ],
    [
      "What is printed by this Java initialization sequence?\nclass Test {\n  static { System.out.print(\"S \"); }\n  { System.out.print(\"I \"); }\n  Test() { System.out.print(\"C \"); }\n}\nnew Test(); new Test();",
      ["S I C I C", "S I C S I C", "I C I C S", "C I S C I"],
      0,
      "Static block runs once at class loading (S). Instance initializer block (I) runs before constructor (C) on each instantiation.",
      "Hard"
    ],
    [
      "Why is `Object` (or `Base`) slicing a risk in C++ when passing a derived object by value to `void fn(Base b)`?",
      [
        "Only the Base subobject is copied, stripping derived members and vtable behavior",
        "It triggers a segmentation fault on return",
        "It prevents the Base destructor from running",
        "It converts stack memory into heap memory"
      ],
      0,
      "Passing by value copies only the Base portion; pass by `const Base&` or pointer to preserve polymorphism.",
      "Hard"
    ],
    [
      "Which OOP principle recommends depending on abstractions (interfaces) rather than concrete implementations?",
      [
        "Dependency Inversion Principle",
        "Single Responsibility Principle",
        "Encapsulation",
        "Method Hiding"
      ],
      0,
      "DIP states high-level modules should not depend on low-level modules; both should depend on abstractions.",
      "Medium"
    ],
    [
      "In Java, what is the difference between `throw` and `throws`?",
      [
        "`throw` explicitly raises an exception instance; `throws` declares exceptions a method may propagate",
        "`throws` raises an exception; `throw` catches it",
        "They are interchangeable keywords",
        "`throws` only works for unchecked RuntimeExceptions"
      ],
      0,
      "`throw new IllegalArgumentException()` executes at runtime; `void f() throws IOException` is in the method signature.",
      "Medium"
    ],
    [
      "What is the output of this C++ snippet?\nclass A { public: virtual void f() { cout << 1; } };\nclass B : public A { public: void f() { cout << 2; } };\nvoid call(A a) { a.f(); }\nint main() { B b; call(b); }",
      ["1", "2", "12", "Compile error"],
      0,
      "`call(A a)` takes `A` by value, causing object slicing: `a` is an `A` instance, so `A::f()` runs and prints 1.",
      "Hard"
    ],
    [
      "In Java, can an `abstract` class have a constructor and concrete (non-abstract) methods?",
      [
        "Yes, both constructors (called via super()) and concrete methods",
        "No, abstract classes cannot have constructors",
        "Only concrete methods, never constructors",
        "Only static methods and fields"
      ],
      0,
      "Abstract classes can define state, constructors invoked by subclasses, and shared concrete methods.",
      "Medium"
    ]
  ],
  'DBMS & SQL': [
    [
      "Given table Orders(order_id, cust_id, amount) with 6 rows:\n(1, C1, 200), (2, C2, 150), (3, C1, 300), (4, C3, 100), (5, C2, 250), (6, C1, 100)\nWhat is returned by:\nSELECT cust_id, SUM(amount) FROM Orders WHERE amount >= 150 GROUP BY cust_id HAVING SUM(amount) > 400;",
      ["(C1, 500)", "(C1, 600)", "(C1, 500) and (C2, 400)", "Empty result"],
      0,
      "WHERE filters out row 6 (100) and row 4 (100). Sums: C1 = 200+300 = 500, C2 = 150+250 = 400. HAVING > 400 keeps only (C1, 500).",
      "Hard"
    ],
    [
      "Relation R(A, B, C, D) has functional dependencies: {AB → C, C → D, D → A}. How many candidate keys does R have?",
      ["3 (AB, BC, BD)", "1 (AB)", "2 (AB, CD)", "4 (A, B, C, D)"],
      0,
      "B never appears on any RHS so B must be in every key. Closures: (AB)+=ABCD, (BC)+=BCDA, (BD)+=BDAC. All 3 are minimal candidate keys.",
      "Hard"
    ],
    [
      "What does `COUNT(col)` return vs `COUNT(*)` when a column `col` contains NULL values?",
      [
        "`COUNT(col)` ignores NULLs; `COUNT(*)` counts all rows including NULLs",
        "Both ignore NULLs",
        "`COUNT(col)` counts NULLs as 0",
        "`COUNT(*)` throws an error if any column is NULL"
      ],
      0,
      "Aggregate functions like COUNT(col), SUM(col), AVG(col) skip NULLs, whereas COUNT(*) counts rows.",
      "Medium"
    ],
    [
      "Which SQL anomaly occurs when Transaction T1 reads rows matching a WHERE condition, T2 inserts a new matching row and commits, and T1 re-runs the same query seeing the new row?",
      ["Phantom Read", "Dirty Read", "Lost Update", "Deadlock"],
      0,
      "New rows appearing in a repeated range query within one transaction is a Phantom Read.",
      "Medium"
    ],
    [
      "A relation is in 3NF but NOT in BCNF if and only if:",
      [
        "There is a non-trivial FD X → A where A is a prime attribute and X is NOT a superkey",
        "There are repeating groups in a single cell",
        "There is a partial dependency on a composite key",
        "There is a transitive dependency to a non-prime attribute"
      ],
      0,
      "3NF allows X → A if A is prime, even when X is not a superkey; BCNF forbids any non-trivial X → A unless X is a superkey.",
      "Hard"
    ]
  ],
  'Operating Systems': [
    [
      "Three processes arrive with (Arrival, Burst): P1(0, 7), P2(2, 4), P3(4, 1).\nUnder Shortest Remaining Time First (SRTF / preemptive SJF), what is the average waiting time?",
      ["2 ms", "3 ms", "4 ms", "2.5 ms"],
      0,
      "0–2: P1 runs (5 left); 2–4: P2 runs (2 left); 4–5: P3 completes at 5 (wait 0); 5–7: P2 completes at 7 (wait 7−2−4 = 1); 7–12: P1 completes at 12 (wait 12−0−7 = 5). Average wait = (0 + 1 + 5)/3 = 2 ms.",
      "Hard"
    ],
    [
      "Which condition is broken by imposing a strict global ordering on resource acquisition (e.g., always lock R1 before R2)?",
      ["Circular wait", "Mutual exclusion", "Hold and wait", "No preemption"],
      0,
      "Numbering resources and requiring acquisition in increasing order makes a cycle impossible, breaking Circular Wait.",
      "Medium"
    ],
    [
      "How many lines of \"Hi\" are printed by this Unix process snippet (assuming all forks succeed)?\nfork();\nfork();\nprintf(\"Hi\\n\");",
      ["4", "2", "3", "8"],
      0,
      "2 consecutive fork() calls create 2² = 4 processes, each printing 'Hi' once.",
      "Medium"
    ],
    [
      "In demand paging, if a 32-bit virtual address space uses 4 KB pages and each page table entry is 4 bytes, what is the size of a single-level page table per process?",
      ["4 MB", "2 MB", "1 MB", "8 MB"],
      0,
      "Pages = 2³² / 2¹² = 2²⁰ (1M pages). Size = 2²⁰ × 4 bytes = 4 MB.",
      "Hard"
    ]
  ],
  'Computer Networks': [
    [
      "A host has IP 192.168.10.75 with subnet mask 255.255.255.224 (/27). What is the broadcast address of its subnet?",
      ["192.168.10.95", "192.168.10.127", "192.168.10.63", "192.168.10.255"],
      0,
      "/27 has block size 32 in the 4th octet: subnets 0–31, 32–63, 64–95. 75 is in 64–95 ⇒ broadcast is 192.168.10.95.",
      "Hard"
    ],
    [
      "In TCP congestion control, if the congestion window (cwnd) is 32 KB and ssthresh is 64 KB when a triple duplicate ACK occurs (TCP Reno), what are the new ssthresh and cwnd?",
      ["ssthresh = 16 KB, cwnd = 16 KB", "ssthresh = 16 KB, cwnd = 1 KB", "ssthresh = 32 KB, cwnd = 16 KB", "ssthresh = 16 KB, cwnd = 32 KB"],
      0,
      "On triple duplicate ACK (fast recovery), ssthresh = cwnd/2 = 16 KB and cwnd drops to ssthresh (16 KB), NOT 1 MSS (which happens on timeout).",
      "Hard"
    ],
    [
      "Which protocol operates at the Transport Layer and uses connectionless datagrams without guaranteed delivery or ordering?",
      ["UDP", "TCP", "ICMP", "ARP"],
      0,
      "UDP provides lightweight, connectionless datagram transport.",
      "Medium"
    ],
    [
      "What is the minimum Ethernet frame size (in bytes) required for CSMA/CD collision detection on a 10 Mbps / 2.5 km cable (RTT = 51.2 µs)?",
      ["64 bytes", "46 bytes", "128 bytes", "1500 bytes"],
      0,
      "10×10⁶ b/s × 51.2×10⁻⁶ s = 512 bits = 64 bytes.",
      "Medium"
    ]
  ],
  'Web, JS & Python': [
    [
      "What is the exact output order of this JavaScript code?\nconsole.log('1');\nsetTimeout(() => console.log('2'), 0);\nPromise.resolve().then(() => console.log('3'));\nconsole.log('4');",
      ["1, 4, 3, 2", "1, 4, 2, 3", "1, 2, 3, 4", "1, 3, 4, 2"],
      0,
      "Synchronous logs ('1', '4') run first, then microtasks (Promise.then → '3'), then macrotasks (setTimeout → '2').",
      "Hard"
    ],
    [
      "What does the following JavaScript loop print?\nfor (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 0);\n}",
      ["3, 3, 3", "0, 1, 2", "0, 0, 0", "1, 2, 3"],
      0,
      "`var` is function-scoped, so all 3 callbacks close over the same `i` which reaches 3 before timers run.",
      "Medium"
    ],
    [
      "What is the output of this Python snippet?\na = [1, 2, 3]\nb = a\nb += [4]\nprint(a, b)",
      ["[1, 2, 3, 4] [1, 2, 3, 4]", "[1, 2, 3] [1, 2, 3, 4]", "TypeError", "[1, 2, 3, 4] [4]"],
      0,
      "In Python, `+=` on a list mutates it in-place (`__iadd__`), and `a` and `b` reference the same list object.",
      "Hard"
    ],
    [
      "Which HTTP status code specifically indicates 'Too Many Requests' (rate limiting)?",
      ["429", "403", "503", "409"],
      0,
      "429 Too Many Requests is the standard HTTP rate-limit status code.",
      "Medium"
    ]
  ],
  'Number Systems & Logic': [
    [
      "Simplify the Boolean expression: F(A, B) = A·B + A·B' + A'·B",
      ["A + B", "A · B", "A ⊕ B", "A' + B'"],
      0,
      "A(B + B') + A'B = A + A'B = A + B (by absorption).",
      "Medium"
    ],
    [
      "In 4-bit signed two's complement arithmetic, what happens when adding 0110 (+6) and 0101 (+5)?",
      [
        "Signed overflow occurs (result 1011 represents −5)",
        "Result is +11 without overflow",
        "Result is 0",
        "Carry-out indicates unsigned underflow"
      ],
      0,
      "4-bit signed range is −8 to +7. Adding two positives yields negative MSB (1011 = −5), signaling signed overflow.",
      "Hard"
    ],
    [
      "What is the 4-bit Gray code equivalent of decimal 7 (binary 0111)?",
      ["0100", "0110", "1110", "0101"],
      0,
      "Binary to Gray: MSB stays 0; XOR adjacent bits: 0^1=1, 1^1=0, 1^1=0 ⇒ 0100.",
      "Hard"
    ],
    [
      "How many flip-flops are required to build a MOD-16 ripple counter?",
      ["4", "8", "16", "5"],
      0,
      "n flip-flops provide 2^n states; 2⁴ = 16 states require 4 flip-flops.",
      "Medium"
    ]
  ]
}
