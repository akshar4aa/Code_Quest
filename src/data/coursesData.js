export const WORLDS = [
  {
    id: 'python',
    name: 'Python Kingdom',
    tagline: 'The Sacred Land of Clean Syntax',
    difficulty: 'Beginner',
    color: 'from-blue-500 to-yellow-500',
    borderColor: 'border-yellow-500/50',
    shadowColor: 'shadow-glow-blue',
    icon: '🐍',
    unlockPrice: 0,
    boss: {
      id: 'py_boss',
      name: 'The Syntax Serpent',
      title: 'Guardian of Indentation',
      avatar: '🐍',
      hp: 150,
      rewardXp: 500,
      rewardCoins: 200,
      description: 'The Serpent blocks the gate with nested code coils. You must solve the Recursion Riddle to defeat him and unlock the next world!',
      codeChallenge: {
        title: 'Recursive Factorial Spell',
        description: 'Implement a recursive function `factorial(n)` that returns the factorial of `n`. For example, `factorial(5)` must return `120`.',
        startingCode: 'def factorial(n):\n    # Write your recursive code here\n    pass\n\n# Test with print(factorial(5))',
        language: 'python',
        testCases: [
          { input: 'factorial(5)', expected: '120', regex: /def\s+factorial/ },
          { input: 'factorial(0)', expected: '1', regex: /factorial\(\s*(n\s*-\s*1|5\s*-\s*1)\s*\)/ }
        ]
      }
    },
    missions: [
      {
        id: 'py-1',
        title: 'Mission 1: The Print Portal',
        subtitle: 'Basic Output',
        description: 'To open the portal gates of the Python Kingdom, you must declare a variable named `portal_key` containing the string `"OPEN_SESAME"` and print it out.',
        instruction: 'Create a variable `portal_key = "OPEN_SESAME"` and output it using `print(portal_key)`.',
        startingCode: '# Declare variable and print it\n',
        language: 'python',
        xpReward: 100,
        coinsReward: 30,
        hints: [
          'Variable names are case-sensitive. Write it exactly: portal_key',
          'Use print(portal_key) to output the value.',
          'Do not forget the quotes around "OPEN_SESAME"'
        ],
        testCases: [
          { input: 'Code Execution', expected: 'OPEN_SESAME', regex: /portal_key\s*=\s*['"]OPEN_SESAME['"]/ }
        ]
      },
      {
        id: 'py-2',
        title: 'Mission 2: Summons of the Elements',
        subtitle: 'Loops and Lists',
        description: 'The elemental fires need fuel! You are given a list of integers representing logs. Write a loop to find the sum of all odd numbers in the list `logs = [2, 7, 3, 8, 5, 10]` and store the final answer in a variable named `total_fuel`. Print `total_fuel`.',
        instruction: 'Iterate through the list, check if a number is odd (`num % 2 != 0`), add it to `total_fuel`, and print it.',
        startingCode: 'logs = [2, 7, 3, 8, 5, 10]\ntotal_fuel = 0\n# Write your loop here\n',
        language: 'python',
        xpReward: 150,
        coinsReward: 50,
        hints: [
          'Initialize total_fuel = 0 before the loop (already done).',
          'Use "for log in logs:" to loop.',
          'Check odd condition: "if log % 2 != 0:"',
          'Add to total: "total_fuel += log"'
        ],
        testCases: [
          { input: 'Code Execution', expected: '15', regex: /total_fuel\s*=\s*(15|total_fuel\s*\+\s*\w+)/ }
        ]
      }
    ]
  },
  {
    id: 'html_css',
    name: 'HTML/CSS Realm',
    tagline: 'The Architecture of Visualization',
    difficulty: 'Explorer',
    color: 'from-orange-500 to-blue-400',
    borderColor: 'border-orange-500/50',
    shadowColor: 'shadow-glow-pink',
    icon: '🎨',
    unlockPrice: 0,
    boss: {
      id: 'css_boss',
      name: 'The Flexbox Minotaur',
      title: 'Weaver of Responsive Mazes',
      avatar: '🐂',
      hp: 120,
      rewardXp: 400,
      rewardCoins: 150,
      description: 'The Minotaur is trapped in a distorted grid. Align his energy fields using flexbox properties to escape the maze!',
      codeChallenge: {
        title: 'Aligning the Portal Center',
        description: 'Provide the CSS lines to perfectly center a child element both vertically and horizontally inside a flex container class `.portal`.',
        startingCode: '.portal {\n  display: flex;\n  /* Add centering properties here */\n}',
        language: 'css',
        testCases: [
          { input: 'align-items', expected: 'center', regex: /justify-content:\s*center/ },
          { input: 'justify-content', expected: 'center', regex: /align-items:\s*center/ }
        ]
      }
    },
    missions: [
      {
        id: 'web-1',
        title: 'Mission 1: The Hero Badge',
        subtitle: 'HTML Semantic Structure',
        description: 'Create the semantic structure of a hero banner card. Write a standard HTML `div` with a child heading `h1` containing the text `"Level Up"` and a paragraph `p` containing `"Coding Adventure awaits"`.',
        instruction: 'Write standard HTML elements: `<div><h1>Level Up</h1><p>Coding Adventure awaits</p></div>`',
        startingCode: '<!-- Write your HTML badge structure here -->\n',
        language: 'html',
        xpReward: 100,
        coinsReward: 30,
        hints: [
          'Open and close tags correctly: <div>, <h1>, <p>.',
          'Make sure text matches exactly, case-sensitive.'
        ],
        testCases: [
          { input: 'Code Execution', expected: 'Level Up', regex: /<h1>\s*Level Up\s*<\/h1>/i },
          { input: 'Code Execution', expected: 'Adventure', regex: /<p>\s*Coding Adventure awaits\s*<\/p>/i }
        ]
      }
    ]
  },
  {
    id: 'javascript',
    name: 'JavaScript City',
    tagline: 'The Cyber-Grid of Async Motion',
    difficulty: 'Explorer',
    color: 'from-yellow-400 to-amber-500',
    borderColor: 'border-yellow-400/50',
    shadowColor: 'shadow-glow-blue',
    icon: '⚡',
    unlockPrice: 0,
    boss: {
      id: 'js_boss',
      name: 'The Callback Hydra',
      title: 'Breaker of Callbacks and Promises',
      avatar: '🐉',
      hp: 200,
      rewardXp: 600,
      rewardCoins: 250,
      description: 'The Callback Hydra spawns continuous asynchronous threads. You must create an Async/Await Shield to safely handle the code flow!',
      codeChallenge: {
        title: 'The Async Shield Spell',
        description: 'Create an async function named `fetchScroll` that calls a pre-existing api function `fetchData()` using `await`, and returns the result.',
        startingCode: 'async function fetchScroll() {\n  // Await fetchData() and return the result\n}',
        language: 'javascript',
        testCases: [
          { input: 'Function Run', expected: 'Scroll Secret', regex: /await\s+fetchData\(\)/ },
          { input: 'Async Keyword', expected: 'async', regex: /async\s+function\s+fetchScroll/ }
        ]
      }
    },
    missions: [
      {
        id: 'js-1',
        title: 'Mission 1: The Callback Relay',
        subtitle: 'Array Mapping',
        description: 'In JavaScript City, data packets must be amplified. Map over the array of signal levels `signals = [10, 20, 30]` and return a new array where each signal is multiplied by 5. Save the result in a variable named `boostedSignals`. Print it.',
        instruction: 'Use `const boostedSignals = signals.map(s => s * 5);` and print the output using `console.log(boostedSignals)`.',
        startingCode: 'const signals = [10, 20, 30];\n// Write mapping code here\n',
        language: 'javascript',
        xpReward: 120,
        coinsReward: 40,
        hints: [
          'Use standard ES6 array map method.',
          'The result array should be [50, 100, 150].',
          'Log boostedSignals using console.log(boostedSignals).'
        ],
        testCases: [
          { input: 'console.log', expected: '[ 50, 100, 150 ]', regex: /boostedSignals\s*=\s*\w+\.map/ }
        ]
      }
    ]
  },
  {
    id: 'rust',
    name: 'Rust Volcano',
    tagline: 'The Core of Memory Security',
    difficulty: 'Master',
    color: 'from-orange-700 to-amber-900',
    borderColor: 'border-orange-700/50',
    shadowColor: 'shadow-glow-purple',
    icon: '🦀',
    unlockPrice: 200,
    boss: {
      id: 'rust_boss',
      name: 'The Borrow Checker Beast',
      title: 'Scrutinizer of Memory Ownership',
      avatar: '🦀',
      hp: 250,
      rewardXp: 800,
      rewardCoins: 300,
      description: 'The Beast flags every memory leak. You must implement a safe data reference mutation to pass through the volcano tunnel!',
      codeChallenge: {
        title: 'Mutable Borrowing Battle',
        description: 'Provide a Rust code snippet that takes a mutable variable `energy` (initially 50) and increments it by 10 using a mutable reference named `energy_ref`.',
        startingCode: 'fn main() {\n    let mut energy = 50;\n    // Create mutable reference energy_ref and add 10 to energy\n    \n    println!("{}", energy);\n}',
        language: 'rust',
        testCases: [
          { input: 'Reference', expected: '60', regex: /let\s+energy_ref\s*=\s*&mut\s+energy/ },
          { input: 'Dereference', expected: '*energy_ref', regex: /\*energy_ref\s*\+=\s*10/ }
        ]
      }
    },
    missions: [
      {
        id: 'rs-1',
        title: 'Mission 1: The Immutable Lock',
        subtitle: 'Variable Mutability',
        description: 'By default, variables in Rust are immutable. Change the starter code so that the variable `shield` can be updated from 100 to 80, and compile successfully.',
        instruction: 'Add the `mut` keyword to `let shield = 100;` to make it mutable.',
        startingCode: 'fn main() {\n    let shield = 100;\n    shield = 80; // This throws compile error!\n    println!("{}", shield);\n}',
        language: 'rust',
        xpReward: 200,
        coinsReward: 80,
        hints: [
          'Rust variable declaration: let mut name = value;',
          'Find where shield is declared and add mut.'
        ],
        testCases: [
          { input: 'Compiled Output', expected: '80', regex: /let\s+mut\s+shield/ }
        ]
      }
    ]
  },
  {
    id: 'sql',
    name: 'SQL Dungeon',
    tagline: 'The Crypt of Relational Records',
    difficulty: 'Warrior',
    color: 'from-cyan-600 to-indigo-700',
    borderColor: 'border-cyan-600/50',
    shadowColor: 'shadow-glow-blue',
    icon: '🗄️',
    unlockPrice: 150,
    boss: {
      id: 'sql_boss',
      name: 'The Query Golem',
      title: 'Hoarder of Relational Tables',
      avatar: '🗿',
      hp: 180,
      rewardXp: 500,
      rewardCoins: 200,
      description: 'The Golem has locked all student tables. Link the `students` table and `grades` table to extract the honor list and break his lock.',
      codeChallenge: {
        title: 'The Great Inner Join',
        description: 'Write a SQL query to SELECT `students.name` and `grades.score` from `students` joined with `grades` on `students.id = grades.student_id` where `score >= 90`.',
        startingCode: '-- Write SQL query here\nSELECT name, score \nFROM students',
        language: 'sql',
        testCases: [
          { input: 'Query Match', expected: 'JOIN grades', regex: /INNER\s+JOIN|JOIN/i },
          { input: 'Condition Match', expected: 'score >= 90', regex: /WHERE\s+score\s*(>=|>)\s*90/i }
        ]
      }
    },
    missions: [
      {
        id: 'sql-1',
        title: 'Mission 1: Retrieving the Runes',
        subtitle: 'Select Statements',
        description: 'Retrieve all columns for users from the `users` table whose role is `"Warrior"`. This query will reveal the location of the hidden runes.',
        instruction: 'Write the query: `SELECT * FROM users WHERE role = "Warrior";` or `SELECT * FROM users WHERE role = \'Warrior\';`',
        startingCode: '-- Write query to select warriors\n',
        language: 'sql',
        xpReward: 120,
        coinsReward: 40,
        hints: [
          'Use SELECT * to retrieve all columns.',
          'Specify the table using FROM users.',
          'Add filter clause: WHERE role = "Warrior".'
        ],
        testCases: [
          { input: 'Query Run', expected: 'SELECT * FROM users', regex: /SELECT\s+\*\s+FROM\s+users\s+WHERE\s+role\s*=\s*['"]Warrior['"]/i }
        ]
      }
    ]
  }
];
