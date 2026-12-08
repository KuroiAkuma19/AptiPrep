// Additional multi-step / company-style questions specifically for Practice mode.
// Keeps foundational questions in bank.js while ensuring Practice also trains on realistic placement questions.

export const PE = {
  'Percentages': [
    [
      "In a college election between two candidates, 10% of the voters did not cast their votes, and 60 votes were declared invalid. The winner got 47% of the total voters on the list and won by 308 votes. Find the total number of voters on the list.",
      ["6,200", "6,000", "6,500", "5,800"],
      0,
      "Valid votes = 0.90V − 60. Winner = 0.47V, Loser = (0.90V − 60) − 0.47V = 0.43V − 60. Margin = 0.04V + 60 = 308 ⇒ 0.04V = 248 ⇒ V = 6,200.",
      "Hard"
    ],
    [
      "A software engineer's salary was first reduced by 10% during a downturn and then raised by 20% the following year. What is the net percentage change from his original salary?",
      ["8% increase", "10% increase", "8% decrease", "12% increase"],
      0,
      "0.90 × 1.20 = 1.08 ⇒ net 8% increase.",
      "Medium"
    ]
  ],
  'Profit & Loss': [
    [
      "A merchant buys two articles for ₹1,500 in total. He sells the first at a 12% profit and the second at an 8% loss, breaking even overall (no net profit or loss). What was the cost price of the first article?",
      ["₹600", "₹900", "₹750", "₹500"],
      0,
      "12% of CP₁ = 8% of CP₂ ⇒ CP₁/CP₂ = 8/12 = 2/3. CP₁ = (2/5) × 1500 = ₹600.",
      "Hard"
    ]
  ],
  'Time & Work': [
    [
      "A and B together can complete a task in 12 days, B and C together in 15 days, and C and A together in 20 days. In how many days can A, B, and C together finish the task?",
      ["10 days", "12 days", "8 days", "15 days"],
      0,
      "2(A + B + C) = 1/12 + 1/15 + 1/20 = 12/60 = 1/5 ⇒ A + B + C = 1/10 per day ⇒ 10 days.",
      "Hard"
    ]
  ],
  'Speed, Time & Distance': [
    [
      "Excluding stoppages, the speed of a bus is 54 km/h, and including stoppages it is 45 km/h. For how many minutes does the bus stop per hour?",
      ["10 min", "9 min", "12 min", "15 min"],
      0,
      "Due to stoppages, it covers 9 km less per hour. Time to cover 9 km at 54 km/h = 9/54 h = 1/6 h = 10 minutes.",
      "Medium"
    ]
  ],
  'Logical Reasoning': [
    [
      "Five friends — P, Q, R, S, and T — sit around a circular table facing the centre:\n• S sits to the immediate right of Q.\n• P sits second to the right of Q.\n• R sits to the immediate left of Q.\nWho sits to the immediate right of P?",
      ["T", "S", "R", "Q"],
      0,
      "Moving right around the circle from Q: Q → S (1st right) → P (2nd right). Since R is immediate left of Q, the only remaining seat (immediate right of P, between P and R) belongs to T.",
      "Hard"
    ],
    [
      "Statements:\n1. All laptops are computers.\n2. Some computers are tablets.\n\nConclusions:\nI. Some laptops are tablets.\nII. All tablets are computers.",
      ["Neither I nor II follows", "Only I follows", "Only II follows", "Both I and II follow"],
      0,
      "No direct connection is forced between laptops and tablets, nor are all tablets guaranteed to be computers.",
      "Medium"
    ],
    [
      "Pointing to a photograph, Vikram said, \"She is the daughter of the only son of my grandfather.\" How is the girl in the photograph related to Vikram?",
      ["Sister", "Cousin", "Niece", "Mother"],
      0,
      "Only son of Vikram's grandfather = Vikram's father. Daughter of Vikram's father = Vikram's sister.",
      "Medium"
    ]
  ],
  'Data Interpretation': [
    [
      "Departmental Headcount & Attrition:\nDept      | Staff | Attrition %\nBackend   |  200  |    15%\nFrontend  |  150  |    20%\nQA        |  100  |    10%\n\nHow many total employees left across all three departments?",
      ["70", "65", "75", "60"],
      0,
      "Backend: 30, Frontend: 30, QA: 10. Total = 30 + 30 + 10 = 70.",
      "Medium"
    ],
    [
      "Monthly Cloud Spend (in $k):\nJan: 40 | Feb: 50 | Mar: 60 | Apr: 90\n\nBy what percentage did April's cloud spend exceed the average spend of Jan–Mar?",
      ["80%", "50%", "60%", "75%"],
      0,
      "Avg(Jan–Mar) = (40+50+60)/3 = 50. Excess = (90 − 50)/50 × 100 = 80%.",
      "Medium"
    ]
  ],
  'Verbal Ability': [
    [
      "Passage:\n\"Legacy monolithic applications often resist rapid iteration not because their programming language is obsolete, but because implicit shared state makes every small change carry unpredictable blast radius.\"\n\nAccording to the passage, what primarily slows down iteration in legacy monoliths?",
      [
        "Hidden coupling through shared state increasing change risk",
        "Use of outdated programming languages",
        "Lack of developer documentation",
        "High cloud hosting costs"
      ],
      0,
      "The passage explicitly rejects obsolete languages and points to 'implicit shared state' creating unpredictable blast radius.",
      "Medium"
    ],
    [
      "Arrange P, Q, R, S into a coherent sequence:\nP: As a result, caching layers can serve stale reads briefly.\nQ: Distributed databases often trade strict consistency for high availability.\nR: Applications must therefore handle eventual consistency gracefully.\nS: Replication across regions introduces network propagation delays.",
      ["Q S P R", "Q P S R", "S Q R P", "P Q R S"],
      0,
      "Q states the trade-off, S explains the physical cause (delay), P states the consequence (stale reads), and R gives the takeaway.",
      "Hard"
    ],
    [
      "Find the error:\n\"Each of the interns (A) / were given a laptop (B) / on the very first day (C) / of onboarding (D).\"",
      ["Segment B", "Segment A", "Segment C", "Segment D"],
      0,
      "'Each' takes a singular verb ⇒ 'was given', not 'were given'.",
      "Medium"
    ]
  ],
  'Data Structures & Algorithms': [
    [
      "What is the worst-case time complexity of searching for an element in a balanced Binary Search Tree (such as an AVL or Red-Black tree) with n nodes?",
      ["O(log n)", "O(n)", "O(n log n)", "O(1)"],
      0,
      "Height of a balanced BST is Θ(log n), bounding search time to O(log n).",
      "Medium"
    ],
    [
      "Which traversal of a directed acyclic graph (DAG) lists every vertex u before every vertex v whenever there is a directed edge u → v?",
      ["Topological sort", "Inorder traversal", "Prim's traversal", "Eulerian tour"],
      0,
      "Topological ordering respects all directed dependency edges.",
      "Medium"
    ]
  ],
  'C Programming': [
    [
      "What does the C standard say about:\nint x = 5;\nprintf(\"%d %d\", x++, ++x);",
      [
        "Undefined behavior in C",
        "5 7",
        "6 7",
        "5 6"
      ],
      0,
      "Modifying `x` twice without an intervening sequence point in function arguments is undefined behavior in C.",
      "Hard"
    ],
    [
      "What does `free(p); p = NULL;` prevent compared to calling `free(p)` alone?",
      ["Dangling pointer dereference / double-free bugs", "Stack overflow", "Integer overflow", "Compile-time warnings"],
      0,
      "Setting `p = NULL` ensures `p` is no longer a dangling pointer and subsequent `free(NULL)` is a safe no-op.",
      "Medium"
    ]
  ],
  'OOP Concepts': [
    [
      "What is the difference between `==` and `.equals()` in Java for `String` objects?",
      [
        "`==` compares object references; `.equals()` compares character contents",
        "`==` compares contents; `.equals()` compares memory addresses",
        "Both always behave identically",
        "`.equals()` only works on primitive types"
      ],
      0,
      "`==` checks reference identity, while `String.equals()` checks value equality.",
      "Medium"
    ],
    [
      "In Java, which keyword invokes a superclass constructor from a subclass constructor?",
      ["super()", "this()", "base()", "parent()"],
      0,
      "`super(...)` calls the parent constructor and must be the first statement in the subclass constructor.",
      "Easy"
    ],
    [
      "What happens when a subclass defines a method with the same name and DIFFERENT parameter list as a method in its superclass?",
      ["Method overloading", "Method overriding", "Compilation error", "Operator overloading"],
      0,
      "Different parameter lists define an overload, not an override.",
      "Medium"
    ],
    [
      "Which design pattern restricts a class to having only a single instance globally?",
      ["Singleton", "Factory", "Observer", "Decorator"],
      0,
      "Singleton ensures one shared instance and provides a global access point.",
      "Easy"
    ],
    [
      "In C++, what is a pure virtual function?",
      [
        "A virtual function declared with `= 0` that makes its class abstract",
        "A static function inside a class",
        "A function declared with `inline`",
        "A constructor with no parameters"
      ],
      0,
      "`virtual void draw() = 0;` forces concrete subclasses to override it.",
      "Medium"
    ],
    [
      "Which OOP relationship best models 'Car has an Engine'?",
      ["Composition / Aggregation", "Inheritance", "Polymorphism", "Abstraction"],
      0,
      "'Has-a' relationships are modeled with composition or aggregation rather than 'is-a' inheritance.",
      "Easy"
    ]
  ],
  'DBMS & SQL': [
    [
      "Which SQL window function assigns consecutive ranks (1, 2, 2, 3) without gaps when there are ties?",
      ["DENSE_RANK()", "RANK()", "ROW_NUMBER()", "NTILE()"],
      0,
      "RANK() skips numbers after ties (1, 2, 2, 4), while DENSE_RANK() leaves no gaps (1, 2, 2, 3).",
      "Medium"
    ],
    [
      "Why is a B+ Tree preferred over a B-Tree for database table indexes?",
      [
        "Leaf nodes are linked sequentially and internal nodes hold only keys, boosting fan-out and range scans",
        "B+ Trees do not require rebalancing on deletes",
        "B+ Trees only work in main memory",
        "B-Trees cannot store duplicate keys"
      ],
      0,
      "Higher branching factor reduces disk I/O height, and linked leaves make range queries fast.",
      "Hard"
    ]
  ],
  'Operating Systems': [
    [
      "What is the primary cause of internal fragmentation in memory management?",
      [
        "Allocating fixed-size blocks/pages slightly larger than the process's actual request",
        "Tiny unallocated gaps scattered between variable-sized partitions",
        "Too many context switches per second",
        "Disk arm seek latency"
      ],
      0,
      "Unused space inside an allocated fixed partition or last page is internal fragmentation; gaps between partitions are external fragmentation.",
      "Medium"
    ],
    [
      "In demand paging, what happens immediately when a process accesses a virtual page whose valid/invalid bit in the page table is 'invalid'?",
      [
        "A page fault trap occurs and the OS loads the page from disk (if valid in backing store)",
        "The CPU immediately skips the instruction",
        "The TLB flushes all entries and reboots",
        "The process switches to Round Robin"
      ],
      0,
      "Invalid bit triggers a page-fault exception handled by the OS.",
      "Medium"
    ]
  ],
  'Computer Networks': [
    [
      "Which transport/application mechanism lets HTTP/1.1 reuse a single TCP connection for multiple sequential requests?",
      ["Persistent connections (Keep-Alive)", "UDP multiplexing", "ARP caching", "ICMP redirects"],
      0,
      "HTTP Keep-Alive avoids repeated TCP 3-way handshakes per asset.",
      "Medium"
    ],
    [
      "In the TCP 3-way handshake, what flags are sent in the three segments in order?",
      ["SYN → SYN-ACK → ACK", "SYN → ACK → FIN", "ACK → SYN → ACK", "SYN → RST → ACK"],
      0,
      "Client sends SYN, server replies SYN-ACK, client completes with ACK.",
      "Easy"
    ]
  ],
  'Web, JS & Python': [
    [
      "In JavaScript, what is the difference between `null` and `undefined`?",
      [
        "`undefined` means a variable has been declared but not assigned; `null` is an explicit assignment representing 'no value'",
        "They are strictly equal with `===`",
        "`null` is a primitive only in Python",
        "`undefined` throws a SyntaxError if logged"
      ],
      0,
      "`typeof undefined === 'undefined'` and `null === undefined` is `false`.",
      "Easy"
    ],
    [
      "What is the output of `[x**2 for x in range(5) if x % 2 == 0]` in Python?",
      ["[0, 4, 16]", "[1, 9]", "[0, 1, 4, 9, 16]", "[4, 16]"],
      0,
      "Even numbers in range(5) are 0, 2, 4; squared they give [0, 4, 16].",
      "Medium"
    ]
  ],
  'Number Systems & Logic': [
    [
      "Which logic gate outputs 1 if and only if an ODD number of its inputs are 1?",
      ["XOR", "XNOR", "NAND", "NOR"],
      0,
      "Multi-input XOR acts as an odd-parity detector.",
      "Medium"
    ]
  ]
}
