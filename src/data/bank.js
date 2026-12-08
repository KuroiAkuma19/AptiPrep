import { pk, shuf, r } from './helpers.js'
import { G, MG } from './generators.js'
import { MQ } from './mockQuestions.js'
import { PE } from './practiceExtra.js'
import { NEW_TOPICS } from './newTopics.js'

const T = [
  {
    n: 'Percentages', ic: '％', q: [
      ['What is 20% of 250?', ['40', '50', '60', '45'], 1, '250 × 20/100 = 50.'],
      ['A price rises 20%, then falls 20%. Net change?', ['0%', '4% decrease', '4% increase', '2% decrease'], 1, '1.2 × 0.8 = 0.96, a 4% decrease.'],
      ['45 is what percent of 180?', ['25%', '20%', '30%', '35%'], 0, '45/180 = 1/4 = 25%.'],
      ['10,000 grows 10% each year for 2 years. Final value?', ['12,000', '11,000', '12,100', '12,200'], 2, '10,000 × 1.1 × 1.1 = 12,100.'],
      ['A number increased by 25% becomes 150. The number is?', ['110', '125', '112.5', '120'], 3, 'x × 1.25 = 150, so x = 120.'],
      ['A student needs 40% to pass, got 120 and failed by 30. Total marks?', ['375', '350', '400', '425'], 0, 'Pass mark = 150 = 40% of T, so T = 375.'],
      ['35% of 80 + 15% of 200 = ?', ['56', '60', '58', '62'], 2, '28 + 30 = 58.'],
      ['A earns 25% more than B. B earns what % less than A?', ['20%', '25%', '15%', '30%'], 0, 'Difference/A = 25/125 = 20%.']
    ]
  },
  {
    n: 'Profit & Loss', ic: '₹', q: [
      ['CP = 200, SP = 250. Profit %?', ['20', '25', '30', '15'], 1, '50/200 × 100 = 25%.'],
      ['Bought for 800, sold for 720. Loss %?', ['8', '10', '12', '9'], 1, '80/800 × 100 = 10%.'],
      ['SP = 1320 at 10% profit. CP?', ['1150', '1200', '1250', '1100'], 1, 'CP = 1320/1.1 = 1200.'],
      ['Sold at 20% loss for 480. CP?', ['576', '600', '650', '620'], 1, 'CP = 480/0.8 = 600.'],
      ['Marked price 500, 10% discount. Selling price?', ['450', '400', '490', '460'], 0, '500 × 0.9 = 450.'],
      ['Two items sold at 1000 each: one at 25% gain, one at 25% loss. Overall?', ['No loss/gain', '6.25% loss', '6.25% gain', '5% loss'], 1, 'Equal SP with same % gain and loss always gives a loss of (x²/100)% = 6.25%.'],
      ['CP of 10 items = SP of 8 items. Profit %?', ['20', '25', '30', '10'], 1, 'Gain 2 on 8 = 25%.'],
      ['Shopkeeper gains 20% on CP 150. SP?', ['170', '175', '180', '185'], 2, '150 × 1.2 = 180.']
    ]
  },
  {
    n: 'Time & Work', ic: '⚙', q: [
      ['A does a job in 10 days, B in 15. Together?', ['5 days', '6 days', '7.5 days', '8 days'], 1, '1/10 + 1/15 = 1/6 per day.'],
      ['6 men finish a job in 20 days. 10 men take?', ['10', '12', '15', '8'], 1, 'Man-days = 120; 120/10 = 12.'],
      ['Pipe A fills a tank in 6 h, pipe B empties in 12 h. Both open?', ['8 h', '10 h', '12 h', '18 h'], 2, '1/6 − 1/12 = 1/12.'],
      ['A is twice as efficient as B. Together 18 days. A alone?', ['27 days', '36 days', '54 days', '24 days'], 0, 'A does 2/3 of 1/18 = 1/27 per day.'],
      ['15 men build a wall in 8 days. 10 men take?', ['10', '12', '14', '16'], 1, '120 man-days / 10 = 12.'],
      ['A: 20 days, B: 30 days. Work 4 days together; fraction left?', ['1/3', '2/3', '3/4', '1/2'], 1, '4 × 1/12 = 1/3 done, so 2/3 left.'],
      ['A + B finish in 8 days, A alone in 12. B alone?', ['20', '24', '16', '36'], 1, '1/8 − 1/12 = 1/24.'],
      ['12 men do a job in 9 days. Men needed for 6 days?', ['15', '16', '18', '20'], 2, '108 man-days / 6 = 18.']
    ]
  },
  {
    n: 'Speed, Time & Distance', ic: '🚆', q: [
      ['72 km/h in m/s?', ['18', '20', '25', '22'], 1, 'Multiply by 5/18: 72 × 5/18 = 20.'],
      ['Car at 60 km/h for 2.5 h. Distance?', ['140 km', '150 km', '160 km', '125 km'], 1, '60 × 2.5 = 150.'],
      ['Go at 40 km/h, return at 60 km/h. Average speed?', ['50', '48', '52', '45'], 1, '2ab/(a+b) = 4800/100 = 48.'],
      ['120 m train at 60 km/h passes a pole in?', ['6 s', '7.2 s', '8 s', '7 s'], 1, '60 km/h = 50/3 m/s; 120 ÷ 50/3 = 7.2 s.'],
      ['300 km apart, two cars at 40 and 60 km/h approach. Meet after?', ['2 h', '3 h', '4 h', '5 h'], 1, '300 / (40+60) = 3 h.'],
      ['Boat 10 km/h in still water, stream 2 km/h. 36 km downstream takes?', ['3 h', '3.6 h', '4 h', '4.5 h'], 0, 'Downstream speed 12; 36/12 = 3 h.'],
      ['A trip takes 4 h at 30 km/h. Speed to do it in 3 h?', ['35', '40', '45', '50'], 1, 'Distance 120; 120/3 = 40.'],
      ['150 m train crosses a 250 m platform in 20 s. Speed?', ['15 m/s', '20 m/s', '25 m/s', '30 m/s'], 1, '400 m / 20 s = 20 m/s.']
    ]
  },
  {
    n: 'Ratio & Proportion', ic: '⚖', q: [
      ['Divide 600 in ratio 2:3. Larger part?', ['360', '300', '400', '240'], 0, '3/5 × 600 = 360.'],
      ['A:B = 2:3 and B:C = 4:5. A:C?', ['2:5', '8:15', '6:5', '3:10'], 1, '2/3 × 4/5 = 8/15.'],
      ['Fourth proportional to 3, 6, 9?', ['12', '15', '18', '27'], 2, '3:6 = 9:x gives x = 18.'],
      ['Mean proportional between 4 and 16?', ['8', '10', '12', '6'], 0, '√(4×16) = 8.'],
      ['Ages in ratio 3:5, sum 40. Younger?', ['12', '15', '20', '25'], 1, '3/8 × 40 = 15.'],
      ['50 L mixture of milk:water = 3:2. Water?', ['20 L', '25 L', '30 L', '15 L'], 0, '2/5 × 50 = 20.'],
      ['5 pens cost 40. Cost of 12 pens?', ['90', '96', '100', '84'], 1, '8 each × 12 = 96.'],
      ['Ratio of 2 hours to 40 minutes?', ['3:1', '2:1', '4:1', '5:2'], 0, '120:40 = 3:1.']
    ]
  },
  {
    n: 'Reasoning & Series', ic: '🧩', q: [
      ['2, 6, 12, 20, 30, ?', ['40', '42', '44', '36'], 1, 'Differences 4,6,8,10,12 → 42.'],
      ['3, 6, 12, 24, ?', ['36', '48', '42', '30'], 1, 'Each term doubles.'],
      ['1, 4, 9, 16, 25, ?', ['30', '36', '49', '35'], 1, 'Squares: 6² = 36.'],
      ['Odd one out: 2, 3, 5, 9, 11', ['3', '5', '9', '11'], 2, 'All others are prime; 9 is not.'],
      ["Pointing at a man, Ria says: his mother is the only daughter of my mother. He is Ria's?", ['Son', 'Nephew', 'Brother', 'Cousin'], 0, "Only daughter of Ria's mother is Ria herself."],
      ['If CAT = DBU, then DOG = ?', ['EPH', 'EPG', 'DPH', 'FPI'], 0, 'Each letter moves +1.'],
      ['100, 95, 85, 70, 50, ?', ['30', '25', '20', '15'], 1, 'Subtract 5,10,15,20,25 → 25.'],
      ['Walk 5 km north, 5 km east, 5 km south. Distance from start?', ['0', '5 km', '10 km', '15 km'], 1, 'North and south cancel; only 5 km east remains.']
    ]
  }
]

T.forEach((t, i) => { t.c = i === 5 ? 'Reasoning' : 'Arithmetic Aptitude' })
const AR = 'Arithmetic Aptitude'
const add = (c, n, ic, q) => T.push({ c, n, ic, q })

add(AR, 'Problems on Numbers', '🔢', [['Sum of two numbers is 25, difference is 13. Their product?', ['114', '104', '124', '96'], 0, 'Numbers are 19 and 6; 19 × 6 = 114.'], ['Three times a number minus 8 equals 22. The number?', ['10', '8', '12', '6'], 0, '3x = 30, so x = 10.']])
add(AR, 'H.C.F & L.C.M', '🔗', [['HCF of 12 and 18?', ['3', '6', '9', '36'], 1, 'Common factors: 1, 2, 3, 6. Greatest is 6.'], ['LCM of 12, 15 and 20?', ['60', '120', '30', '180'], 0, 'Highest powers: 2², 3, 5 → 60.']])
add(AR, 'Decimal Fractions', '•', [['0.5 × 0.04 = ?', ['0.2', '0.02', '0.002', '2'], 1, '5 × 4 = 20, with 3 decimal places → 0.020.'], ['3.6 ÷ 0.06 = ?', ['6', '60', '600', '0.6'], 1, '360 ÷ 6 = 60.']])
add(AR, 'Simplification', '➗', [['15 + 5 × 4 − 6 ÷ 2 = ?', ['32', '37', '29', '40'], 0, 'BODMAS: 15 + 20 − 3 = 32.'], ['(25² − 15²) ÷ 10 = ?', ['30', '40', '50', '60'], 1, '(625 − 225)/10 = 40.']])
add(AR, 'Square & Cube Roots', '√', [['√1296 = ?', ['34', '36', '38', '32'], 1, '36 × 36 = 1296.'], ['Cube root of 2744?', ['12', '16', '14', '18'], 2, '14³ = 2744.']])
add(AR, 'Surds & Indices', 'ⁿ', [['2⁵ × 2³ = ?', ['64', '128', '256', '512'], 2, 'Add powers: 2⁸ = 256.'], ['81^(1/4) = ?', ['3', '9', '27', '2'], 0, '3⁴ = 81, so the fourth root is 3.']])
add(AR, 'Averages', 'μ', [['Average of 10, 20, 30, 40, 50?', ['25', '30', '35', '28'], 1, '150/5 = 30.'], ['Average of 5 numbers is 20. One is removed and the average of the rest is 18. Removed number?', ['26', '28', '30', '24'], 1, '100 − 4 × 18 = 28.']])
add(AR, 'Problems on Ages', '🎂', [["Father is 3 times his son's age; sum of ages is 48. Son's age?", ['10', '12', '16', '14'], 1, '4x = 48, x = 12.'], ["Ages are in ratio 3:4. After 5 years the ratio is 4:5. Elder's present age?", ['15', '20', '25', '24'], 1, '(3k+5)/(4k+5) = 4/5 gives k = 5; elder = 20.']])
add(AR, 'Chain Rule', '⛓', [['5 machines make 100 units in 4 days. 10 machines make 200 units in?', ['2 days', '4 days', '8 days', '5 days'], 1, 'Each machine makes 5 units/day; 10 machines make 50/day; 200/50 = 4.'], ['8 men reap a field in 15 days. 12 men take?', ['8', '10', '12', '9'], 1, '8 × 15 / 12 = 10.']])
add(AR, 'Pipes & Cisterns', '🚰', [['Pipe A fills a tank in 4 h, B in 12 h. Together?', ['3 h', '4 h', '5 h', '6 h'], 0, '1/4 + 1/12 = 1/3 per hour.'], ['A pipe fills a tank in 5 h; with a leak it takes 6 h. Leak alone empties it in?', ['25 h', '30 h', '35 h', '20 h'], 1, '1/5 − 1/6 = 1/30.']])
add(AR, 'Boats & Streams', '⛵', [['Boat 15 km/h in still water, stream 3 km/h. Upstream speed?', ['12', '18', '15', '9'], 0, '15 − 3 = 12.'], ['Downstream 20 km/h, upstream 12 km/h. Stream speed?', ['8', '4', '16', '2'], 1, '(20 − 12)/2 = 4.']])
add(AR, 'Alligation & Mixture', '🧪', [['Rice at ₹20/kg and ₹30/kg mixed 1:1. Price per kg?', ['24', '25', '26', '28'], 1, '(20+30)/2 = 25.'], ['In what ratio mix sugar at ₹30/kg and ₹40/kg to get ₹36/kg?', ['2:3', '3:2', '1:2', '4:3'], 0, '(40−36):(36−30) = 4:6 = 2:3.']])
add(AR, 'Simple Interest', '%', [['SI on ₹5000 at 8% for 3 years?', ['1000', '1200', '1500', '1600'], 1, '5000 × 8 × 3 / 100 = 1200.'], ['Money doubles in 10 years at simple interest. Rate?', ['8%', '10%', '12%', '5%'], 1, 'Interest = principal in 10 years, so 10%.']])
add(AR, 'Compound Interest', '📈', [['CI on ₹10,000 at 10% for 2 years?', ['2000', '2100', '2200', '1900'], 1, '10,000 × 1.21 − 10,000 = 2100.'], ['₹8000 at 5% compounded annually for 2 years. Amount?', ['8800', '8820', '8900', '8400'], 1, '8000 × 1.05² = 8820.']])
add(AR, 'Partnership', '🤝', [["A and B invest ₹4000 and ₹6000. Profit ₹5000. A's share?", ['2000', '2500', '3000', '1500'], 0, 'Ratio 2:3, so A gets 2/5 × 5000 = 2000.'], ['A invests ₹5000 for 12 months, B ₹6000 for 6 months. Profit ratio?', ['5:6', '5:3', '2:1', '6:5'], 1, '60000 : 36000 = 5:3.']])
add(AR, 'Problems on Trains', '🚆', [['A 200 m train passes a pole in 10 s. Speed in km/h?', ['60', '72', '80', '90'], 1, '20 m/s × 18/5 = 72.'], ['A 100 m train at 25 m/s crosses a 150 m platform in?', ['8 s', '10 s', '12 s', '15 s'], 1, '250/25 = 10 s.']])
add(AR, 'Races & Games', '🏁', [['A beats B by 20 m in a 100 m race. When A finishes, B has run?', ['80 m', '120 m', '20 m', '100 m'], 0, '100 − 20 = 80 m.'], ["In a 1000 m race A (5 m/s) beats B by 100 m. B's speed?", ['4 m/s', '4.5 m/s', '4.8 m/s', '5.5 m/s'], 1, 'B runs 900 m while A runs 1000 m: 5 × 0.9 = 4.5.']])
add(AR, 'Calendar', '📅', [['Number of odd days in 100 years?', ['4', '5', '3', '2'], 1, '100 years = 76 ordinary + 24 leap years → 5 odd days.'], ['26 Jan 2023 was a Thursday. 26 Jan 2024 was?', ['Thursday', 'Friday', 'Saturday', 'Wednesday'], 1, '365 days = 52 weeks + 1 day.']])
add(AR, 'Clock', '🕒', [['Angle between the hands at 3:00?', ['60°', '90°', '120°', '75°'], 1, '3 × 30° = 90°.'], ['Angle between the hands at 2:00?', ['30°', '60°', '90°', '120°'], 1, '2 × 30° = 60°.']])
add(AR, 'Area', '▭', [['Area of a circle of radius 7 (π = 22/7)?', ['144', '154', '164', '44'], 1, '22/7 × 49 = 154.'], ['Triangle with base 10 and height 6. Area?', ['60', '30', '16', '36'], 1, '½ × 10 × 6 = 30.']])
add(AR, 'Volume & Surface Area', '🧊', [['Volume of a cube of side 5?', ['125', '150', '100', '25'], 0, '5³ = 125.'], ['Cylinder, radius 7, height 10 (π = 22/7). Volume?', ['1440', '1540', '154', '3080'], 1, '22/7 × 49 × 10 = 1540.']])
add(AR, 'Permutation & Combination', '🎲', [['5P2 = ?', ['10', '20', '25', '60'], 1, '5 × 4 = 20.'], ['6C2 = ?', ['15', '12', '30', '36'], 0, '6×5/2 = 15.']])
add(AR, 'Probability', '🎯', [['Probability of an even number on a fair die?', ['1/6', '1/3', '1/2', '2/3'], 2, '3 even outcomes out of 6.'], ['Two fair coins tossed. Probability of two heads?', ['1/2', '1/4', '1/3', '3/4'], 1, '1/2 × 1/2 = 1/4.']])
add(AR, 'Logarithms', '㏒', [['log₁₀ 1000 = ?', ['2', '3', '10', '100'], 1, '10³ = 1000.'], ['log₂ 32 = ?', ['5', '4', '6', '16'], 0, '2⁵ = 32.']])
add(AR, 'Stocks & Shares', '📊', [['Dividend on 200 shares of face value ₹10 at 15%?', ['150', '300', '200', '3000'], 1, '2000 × 15% = 300.'], ['Market value of a ₹100 share quoted at ₹20 premium?', ['120', '80', '100', '20'], 0, '100 + 20 = 120.']])
add(AR, 'True Discount', '🏷', [['Sum due 1 year hence is ₹1100 at 10% simple interest. Present worth?', ['990', '1000', '1100', '1010'], 1, 'PW = 1100/1.1 = 1000.'], ['True discount on ₹1100 due 1 year hence at 10%?', ['100', '110', '90', '10'], 0, '1100 − 1000 = 100.']])
add(AR, 'Banker’s Discount', '🏦', [["Banker's discount on ₹1000 due 1 year hence at 10%?", ['90.9', '100', '110', '10'], 1, 'BD = simple interest on the face value = 100.'], ['BD − TD equals the interest on the true discount. If TD = 100 at 10% for 1 year, BD − TD = ?', ['1', '100', '10', '20'], 2, '10% of 100 = 10.']])
add(AR, 'Height & Distance', '📐', [['Angle of elevation is 45° from 50 m away. Height?', ['25 m', '50 m', '100 m', '70 m'], 1, 'tan 45° = 1, so height = distance.'], ["A 10 m pole casts a 10√3 m shadow. Sun's elevation?", ['60°', '30°', '45°', '90°'], 1, 'tan θ = 1/√3 → 30°.']])
add('Reasoning', 'Odd Man Out', '❓', [['Odd one out: 3, 5, 7, 12, 17', ['3', '7', '12', '17'], 2, 'All others are prime.'], ['Odd one out: Square, Circle, Triangle, Cube', ['Square', 'Circle', 'Triangle', 'Cube'], 3, 'Cube is 3-dimensional; the rest are flat.']])
add('Reasoning', 'Logical Reasoning', '🧠', [['All cats are animals. All animals are living. Are all cats living?', ['Yes', 'No', "Can't say", 'Partly'], 0, 'Syllogism: cats ⊂ animals ⊂ living things.'], ['Facing north you turn right, then right again. You now face?', ['East', 'South', 'West', 'North'], 1, 'North → East → South.'], ["A's mother is B's sister. B is A's?", ['Mother', 'Aunt', 'Sister', 'Niece'], 1, "Sister of one's mother is a maternal aunt."], ['If MAT is coded NBU, ROT is coded?', ['SPU', 'SPT', 'QNS', 'RPU'], 0, 'Each letter moves one step forward.']])
add('Data Interpretation', 'Data Interpretation', '📉', [['Sales (₹ lakh): Jan 40, Feb 50, Mar 60. Average monthly sales?', ['45', '50', '55', '60'], 1, '150/3 = 50.'], ['In a pie chart a sector of 90° represents what percentage?', ['20%', '25%', '30%', '40%'], 1, '90/360 = 25%.'], ['Class A has 30 students (60% pass), class B has 20 (50% pass). Total passed?', ['26', '28', '30', '24'], 1, '18 + 10 = 28.'], ['Production: 2019 = 200 units, 2020 = 250 units. Percentage increase?', ['20%', '25%', '30%', '50%'], 1, '50/200 = 25%.']])
add('Verbal Ability', 'Verbal Ability', '📝', [['Synonym of ABUNDANT?', ['Scarce', 'Plentiful', 'Tiny', 'Costly'], 1, 'Abundant means existing in large quantities.'], ['Antonym of BRAVE?', ['Bold', 'Strong', 'Cowardly', 'Fearless'], 2, 'Brave means courageous; the opposite is cowardly.'], ['She is good ___ mathematics.', ['in', 'at', 'on', 'for'], 1, 'The correct collocation is “good at”.'], ['Meaning of the idiom “break the ice”?', ['Start a conversation', 'Break something', 'Feel cold', 'Argue'], 0, 'It means to ease tension and start talking.']])

const addT = (n, ic, q) => add('Technical', n, ic, q)
addT('Data Structures & Algorithms', '🌳', [['Time complexity of binary search?', ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], 1, 'The search space halves every step.'], ['Which data structure follows LIFO?', ['Queue', 'Stack', 'Heap', 'Graph'], 1, 'The last element pushed is popped first.'], ['Worst-case time complexity of quicksort?', ['O(n log n)', 'O(n²)', 'O(n)', 'O(log n)'], 1, 'Bad pivots (e.g. sorted input) give n².'], ['Inorder traversal of a BST visits keys in?', ['Random order', 'Ascending order', 'Descending order', 'Level order'], 1, 'Left, root, right gives sorted order.'], ['Maximum nodes in a binary tree of height h (root at height 0)?', ['2^h', '2^(h+1) − 1', '2h + 1', 'h²'], 1, '1 + 2 + 4 + ... + 2^h.'], ['Which sort is stable with O(n log n) worst case?', ['Quick sort', 'Heap sort', 'Merge sort', 'Selection sort'], 2, 'Merge sort keeps equal keys in order.'], ['BFS uses which data structure?', ['Queue', 'Stack', 'Heap', 'Hash table'], 0, 'Nodes are visited level by level (FIFO).'], ['Average search time in a hash table with a good hash function?', ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], 0, 'Direct indexing by hash.']])
addT('C Programming', '⌨', [['int x = 10; value of x / 3?', ['3', '3.33', '4', '3.0'], 0, 'Integer division truncates.'], ['Typical size of int on a 64-bit PC (bytes)?', ['2', '4', '8', '16'], 1, 'Most compilers use 4 bytes.'], ['int a = 7; a %= 4; value of a?', ['1', '2', '3', '4'], 2, '7 mod 4 = 3.'], ['Correct declaration of a pointer to int?', ['int p*;', 'int *p;', '*int p;', 'pointer int p;'], 1, 'The asterisk goes before the name.'], ['strlen("hello") returns?', ['4', '5', '6', 'Undefined'], 1, 'The null terminator is not counted.'], ['sizeof(s) for char s[] = "abc"?', ['3', '4', '5', '8'], 1, '3 characters + the null terminator.'], ['Which function allocates zero-initialised memory?', ['malloc', 'calloc', 'realloc', 'free'], 1, 'calloc clears the block to 0.'], ['Value of 5 > 3 && 2 > 4?', ['1', '0', '5', '2'], 1, 'True AND false is false (0).']])
addT('OOP Concepts', '🧱', [['Wrapping data and methods into one unit is called?', ['Inheritance', 'Encapsulation', 'Polymorphism', 'Abstraction'], 1, 'Encapsulation bundles data with the code that uses it.'], ['Method overloading is an example of?', ['Compile-time polymorphism', 'Runtime polymorphism', 'Inheritance', 'Encapsulation'], 0, 'The overload is resolved at compile time.'], ['Which Java keyword prevents a class from being inherited?', ['static', 'final', 'abstract', 'private'], 1, 'A final class cannot be extended.'], ['Which cannot be instantiated directly?', ['Final class', 'Abstract class', 'Concrete class', 'Static class'], 1, 'Abstract classes must be subclassed.'], ['A constructor is called when?', ['An object is created', 'An object is destroyed', 'A method is called', 'A class is compiled'], 0, 'It initialises the new object.'], ['Runtime polymorphism is achieved through?', ['Overloading', 'Overriding', 'Constructors', 'Friend functions'], 1, 'The overridden method is chosen at runtime.'], ['Showing only essential details and hiding the rest is?', ['Abstraction', 'Encapsulation', 'Inheritance', 'Polymorphism'], 0, 'Abstraction exposes what matters.'], ['Java gets multiple inheritance of type through?', ['Packages', 'Interfaces', 'Abstract methods', 'Templates'], 1, 'A class can implement many interfaces.'], ['Which concept lets a child class acquire parent properties?', ['Inheritance', 'Polymorphism', 'Encapsulation', 'Abstraction'], 0, 'The child reuses the parent members.'], ['A function with the class name and no return type is a?', ['Destructor', 'Constructor', 'Friend function', 'Virtual function'], 1, 'It runs when an object is created.'], ['Which access modifier limits a member to its own class?', ['public', 'protected', 'private', 'default'], 2, 'private members are visible only inside the class.'], ['A C++ class with a pure virtual function is?', ['Final', 'Abstract', 'Static', 'Template'], 1, 'It cannot be instantiated.'], ['The super keyword in Java is used to?', ['Refer to the parent class', 'Create objects', 'End a loop', 'Import packages'], 0, 'It accesses parent constructors and members.'], ['A C++ destructor is declared as?', ['#Name', '~Name', '!Name', 'delete Name'], 1, 'It uses a tilde before the class name.']])
addT('DBMS & SQL', '🗄', [['Which command removes all rows but keeps the table structure?', ['DROP', 'DELETE TABLE', 'TRUNCATE', 'REMOVE'], 2, 'TRUNCATE empties the table; DROP deletes the table.'], ['Which constraint uniquely identifies rows and disallows NULL?', ['UNIQUE', 'PRIMARY KEY', 'CHECK', 'DEFAULT'], 1, 'UNIQUE allows NULL; PRIMARY KEY does not.'], ['In ACID, what does I stand for?', ['Integrity', 'Isolation', 'Indexing', 'Inheritance'], 1, 'Concurrent transactions do not interfere.'], ['Which normal form removes partial dependency?', ['1NF', '2NF', '3NF', 'BCNF'], 1, '2NF removes partial dependencies on a composite key.'], ['Which JOIN keeps all rows of the left table?', ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'SELF JOIN'], 1, 'Unmatched right-side columns become NULL.'], ['Which clause filters groups after GROUP BY?', ['WHERE', 'ORDER BY', 'HAVING', 'LIMIT'], 2, 'WHERE filters rows; HAVING filters groups.'], ['Which of these is a DDL command?', ['SELECT', 'INSERT', 'CREATE', 'UPDATE'], 2, 'DDL defines structure.'], ['A foreign key is used to?', ['Encrypt data', 'Maintain referential integrity', 'Sort rows', 'Speed up all queries'], 1, "It links a column to another table's key."]])
addT('Operating Systems', '💻', [['Which scheduling algorithm can cause starvation?', ['Round Robin', 'Priority scheduling', 'FCFS', 'None of these'], 1, 'Low-priority processes may wait forever without aging.'], ['How many necessary conditions cause deadlock?', ['2', '3', '4', '5'], 2, 'Mutual exclusion, hold and wait, no preemption, circular wait.'], ["Which page replacement algorithm shows Belady's anomaly?", ['FIFO', 'LRU', 'Optimal', 'Clock'], 0, 'More frames can cause more faults under FIFO.'], ['The time slice in Round Robin is called?', ['Burst', 'Quantum', 'Epoch', 'Tick'], 1, 'Each process runs for one quantum.'], ['Which is NOT a process state?', ['Ready', 'Running', 'Waiting', 'Compiling'], 3, 'Compiling is not an OS process state.'], ['Virtual memory allows?', ['A faster CPU', 'Programs larger than physical RAM', 'More cache', 'Network sharing'], 1, 'Pages are swapped between RAM and disk.'], ['A semaphore is mainly used for?', ['Memory allocation', 'Process synchronisation', 'File naming', 'Disk scheduling'], 1, 'It controls access to shared resources.'], ['Thrashing is caused by?', ['Too many page faults', 'Too few processes', 'A large cache', 'A fast disk'], 0, 'The system spends its time swapping pages.']])
addT('Computer Networks', '🌐', [['Which OSI layer handles routing?', ['Data link', 'Network', 'Transport', 'Session'], 1, 'The network layer works with IP addresses.'], ['Which protocol resolves domain names to IP addresses?', ['DHCP', 'DNS', 'ARP', 'FTP'], 1, "DNS is the internet's phone book."], ['Default port of HTTPS?', ['80', '443', '21', '25'], 1, 'HTTP uses 80; HTTPS uses 443.'], ['TCP is?', ['Connection-oriented', 'Connectionless', 'Broadcast only', 'Stateless'], 0, 'It sets up a connection with a handshake.'], ['Size of an IPv4 address?', ['16 bits', '32 bits', '64 bits', '128 bits'], 1, 'Four octets of 8 bits.'], ['Which device works at the data link layer?', ['Hub', 'Switch', 'Router', 'Repeater'], 1, 'Switches forward frames using MAC addresses.'], ['ARP maps an IP address to?', ['A domain name', 'A MAC address', 'A port', 'A subnet'], 1, 'It finds the hardware address.'], ['Subnet mask 255.255.255.0 is written as?', ['/8', '/16', '/24', '/32'], 2, '24 network bits.']])
addT('Web, JS & Python', '🕸', [['typeof null in JavaScript returns?', ['null', 'undefined', 'object', 'number'], 2, 'A long-standing quirk of the language.'], ['Which JavaScript keyword declares a block-scoped variable?', ['var', 'let', 'function', 'static'], 1, 'let (and const) are block-scoped.'], ['0.1 + 0.2 === 0.3 in JavaScript?', ['true', 'false', 'undefined', 'NaN'], 1, 'Floating-point rounding makes it false.'], ['Which Python type is immutable?', ['list', 'dict', 'tuple', 'set'], 2, 'Tuples cannot be changed after creation.'], ['HTTP status code for Not Found?', ['200', '301', '404', '500'], 2, '404 means the resource was not found.'], ['Which CSS property sets text colour?', ['font-color', 'text-color', 'color', 'fg-color'], 2, 'Use the color property.'], ['Which React hook manages local state?', ['useEffect', 'useState', 'useRef', 'useMemo'], 1, 'useState returns a value and its setter.'], ['Python: type(5 / 2) is?', ['int', 'float', 'double', 'decimal'], 1, '/ always gives a float.']])
addT('Number Systems & Logic', '🔢', [['Decimal value of binary 1011?', ['9', '10', '11', '13'], 2, '8 + 2 + 1 = 11.'], ['Which gates are universal?', ['AND and OR', 'NAND and NOR', 'XOR and XNOR', 'NOT and AND'], 1, 'Any circuit can be built from NAND or NOR alone.'], ['Decimal value of hex FF?', ['15', '16', '255', '256'], 2, '15 × 16 + 15 = 255.'], ['XOR output when both inputs are the same?', ['0', '1', 'Depends', 'Undefined'], 0, 'XOR is 1 only when inputs differ.']])

// Merge extra practice questions, mock-only questions, and separate generators for original 46 topics
T.forEach(t => {
  t.q = t.q.map(x => (x.length >= 5 ? x : [...x, 'Easy']))
  if (PE[t.n]) t.q = [...t.q, ...PE[t.n]]
  t.mq = MQ[t.n] || []
  t.g = G[t.n]
  t.mg = MG[t.n]
})

// Append expanded IndiaBIX library topics (indices 46+) so existing att[0..45] stays compatible
NEW_TOPICS.forEach(nt => {
  T.push({
    ...nt,
    q: nt.q.map(x => (x.length >= 5 ? x : [...x, 'Easy'])),
    mq: (nt.mq || []).map(x => (x.length >= 5 ? x : [...x, 'Medium'])),
    g: nt.g || G[nt.n],
    mg: nt.mg || MG[nt.n]
  })
})

const topicIndex = name => T.findIndex(t => t.n === name)

const mkItem = (i, x) => ({ t: i, tn: T[i].n, q: x[0], o: x[1], a: x[2], e: x[3], d: x[4] || 'Medium' })

function pool(i, n, opts = {}) {
  const { mode = 'p', exclude = null } = opts
  const t = T[i]
  const ex = exclude instanceof Set ? exclude : new Set(exclude || [])
  const staticBank = mode === 'm' ? t.mq : t.q
  const gen = mode === 'm' ? t.mg : t.g

  const unseen = shuf(staticBank.filter(x => !ex.has(x[0])))
  const seenPrev = shuf(staticBank.filter(x => ex.has(x[0])))
  const out = []
  const used = new Set()

  const take = x => {
    if (!x || used.has(x[0])) return false
    used.add(x[0])
    out.push(mkItem(i, x))
    return true
  }

  // If a generator exists, reserve room for fresh procedural questions so tests aren't identical
  const staticCap = gen ? Math.min(unseen.length, Math.max(4, Math.ceil(n * 0.45))) : unseen.length
  for (let k = 0; k < staticCap && k < unseen.length && out.length < n; k++) take(unseen[k])

  if (gen) {
    for (let k = 0; out.length < n && k < 800; k++) {
      const x = gen()
      if (!ex.has(x[0])) take(x)
    }
    // If exclude filtered too aggressively, allow fresh generated items
    for (let k = 0; out.length < n && k < 400; k++) take(gen())
  }

  // Fill any remaining slots from remaining unseen then previously seen static items (still strictly same mode!)
  for (const x of unseen) {
    if (out.length >= n) break
    take(x)
  }
  for (const x of seenPrev) {
    if (out.length >= n) break
    take(x)
  }

  return shuf(out).slice(0, n)
}

function subsetPool(indices, n, opts = {}) {
  const { mode = 'p', exclude = null } = opts
  const ex = exclude instanceof Set ? exclude : new Set(exclude || [])
  const ix = indices.filter(i => i >= 0 && i < T.length)
  if (!ix.length) return []
  const out = []
  const used = new Set()

  let topicQueue = shuf(ix)
  const nextTopic = () => {
    if (!topicQueue.length) topicQueue = shuf(ix)
    return topicQueue.pop()
  }

  for (let k = 0; out.length < n && k < 1200; k++) {
    const i = nextTopic()
    const t = T[i]
    const staticBank = mode === 'm' ? t.mq : t.q
    const gen = mode === 'm' ? t.mg : t.g
    const preferStatic = !gen || (staticBank.length > 0 && r(0, 2) === 0)

    let x = null
    if (preferStatic) {
      const candidates = staticBank.filter(q => !used.has(q[0]) && !ex.has(q[0]))
      if (candidates.length) x = pk(candidates)
    }
    if (!x && gen) {
      const gx = gen()
      if (!used.has(gx[0]) && !ex.has(gx[0])) x = gx
    }
    if (!x && staticBank.length && k > 400) {
      const fallback = staticBank.filter(q => !used.has(q[0]))
      if (fallback.length) x = pk(fallback)
    }
    if (x) {
      used.add(x[0])
      out.push(mkItem(i, x))
    }
  }
  return shuf(out)
}

function mixed(n, tc, opts = {}) {
  const ix = T.map((_, i) => i).filter(i => (T[i].c === 'Technical') === !!tc)
  return subsetPool(ix, n, opts)
}

export { T, G, MG, pool, mixed, subsetPool, topicIndex, shuf }
