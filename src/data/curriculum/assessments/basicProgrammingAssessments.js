export const BASIC_PROGRAMMING_ASSESSMENTS = {
  'choosing-a-language': {
    extraQuizzes: [
      {
        question: {
          en: 'Which engine compiles and executes JavaScript inside Google Chrome and Node.js?',
          bn: 'Google Chrome এবং Node.js-এ কোন ইঞ্জিন JavaScript কোড কম্পাইল ও রান করে?',
        },
        options: {
          en: ['V8 Engine', 'JVM Bytecode', 'GCC Linker', 'CPython'],
          bn: ['V8 ইঞ্জিন', 'JVM বাইটকোড', 'GCC লিংকার', 'CPython'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Google V8 compiles JavaScript into fast native machine code using Just-In-Time (JIT) compilation.',
          bn: 'V8 ইঞ্জিন Just-In-Time (JIT) কম্পাইলেশন ব্যবহার করে JavaScript-কে দ্রুতগতির মেশিন কোডে চালায়।',
        },
      },
      {
        question: {
          en: 'Why is JavaScript called a high-level programming language?',
          bn: 'JavaScript-কে কেন হাই-লেভেল প্রোগ্রামিং ল্যাঙ্গুয়েজ বলা হয়?',
        },
        options: {
          en: [
            'It uses human-readable syntax and automates memory management',
            'It requires writing raw binary 0s and 1s directly',
            'It can only run inside supercomputers',
            'It has no variables or functions',
          ],
          bn: [
            'এটি মানুষের পড়ার মতো সিনট্যাক্স ব্যবহার করে এবং মেমোরি নিজেই ম্যানেজ করে',
            'এতে সরাসরি ০ এবং ১ বাইনারি কোড লিখতে হয়',
            'এটি শুধুমাত্র সুপারকম্পিউটারে চলে',
            'এতে কোনো ভেরিয়েবল বা ফাংশন থাকে না',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'High-level languages abstract away CPU registers and manual memory pointers so developers focus on problem-solving.',
          bn: 'হাই-লেভেল ভাষা মেমোরি ও হার্ডওয়্যার জটিলতা আড়াল করে সহজ ভাষায় লজিক লিখতে সাহায্য করে।',
        },
      },
      {
        question: {
          en: 'What is the name of the official international standard that defines JavaScript?',
          bn: 'JavaScript যে আন্তর্জাতিক মানদণ্ড (standard) মেনে চলে তার নাম কী?',
        },
        options: {
          en: ['ECMAScript', 'HTML5', 'SQL-99', 'POSIX'],
          bn: ['ECMAScript', 'HTML5', 'SQL-99', 'POSIX'],
        },
        correctIndex: 0,
        explanation: {
          en: 'ECMAScript (ES6 / ES2015+) specifies the core syntax and built-in behavior of JavaScript across browsers.',
          bn: 'ECMAScript স্ট্যান্ডার্ড নির্ধারণ করে সব আধুনিক ব্রাউজারে JavaScript কীভাবে একভাবে কাজ করবে।',
        },
      },
      {
        question: {
          en: 'How does Just-In-Time (JIT) compilation improve JavaScript speed?',
          bn: 'Just-In-Time (JIT) কম্পাইলেশন কীভাবে JavaScript-এর গতি বাড়ায়?',
        },
        options: {
          en: [
            'It compiles frequently executed code into native machine code at runtime',
            'It deletes all comments after running',
            'It converts JavaScript into CSS stylesheets',
            'It forces single-character variable names',
          ],
          bn: [
            'বারবার চলা কোডকে রানটাইমেই সরাসরি মেশিন কোডে রূপান্তর করে',
            'কোড চালানোর পর সব কমেন্ট মুছে দেয়',
            'JavaScript-কে CSS-এ রূপান্তর করে',
            'সব ভেরিয়েবলের নাম এক অক্ষরের করে দেয়',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'JIT engines profile hot loops and functions while running and optimize them to machine instructions.',
          bn: 'JIT ইঞ্জিন ঘনঘন চলা কোড শনাক্ত করে সেটিকে মেশিন কোডে অপ্টিমাইজ করে দ্রুত রান করে।',
        },
      },
      {
        question: {
          en: 'Which statement accurately compares Java and JavaScript?',
          bn: 'Java এবং JavaScript সম্পর্কে নিচের কোন বক্তব্যটি সঠিক?',
        },
        options: {
          en: [
            'They are completely separate languages with different designs and runtimes',
            'JavaScript is just a newer version of Java',
            'Java runs natively inside HTML without a compiler',
            'Both share the exact same syntax and type system',
          ],
          bn: [
            'এগুলো সম্পূর্ণ আলাদা দুটি প্রোগ্রামিং ল্যাঙ্গুয়েজ ও এদের ডিজাইনও ভিন্ন',
            'JavaScript হলো Java-র নতুন সংস্করণ',
            'দুটির সিনট্যাক্স ও টাইপ সিস্টেম হুবহু এক',
            'ব্রাউজারে JavaScript চালাতে Java ইনস্টল লাগে',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Despite a similar name from 1995 marketing, Java and JavaScript are entirely distinct languages.',
          bn: 'নামে মিল থাকলেও Java এবং JavaScript সম্পূর্ণ ভিন্ন দুটি ভাষা।',
        },
      },
    ],
    codeExams: [
      {
        id: 'choosing-a-language-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: Format Language & Runtime', bn: 'পরীক্ষা ১: ল্যাঙ্গুয়েজ ও রানটাইম বার্তা তৈরি' },
        prompt: {
          en: 'Variables `language` and `platform` are already provided. Join them with `" runs on "` and store the result in `result`.',
          bn: '`language` এবং `platform` ভেরিয়েবল দেওয়া আছে। এগুলোকে `" runs on "` দিয়ে যুক্ত করে `result` ভেরিয়েবলে সংরক্ষণ করুন।',
        },
        outputVar: 'result',
        sampleVars: { language: 'JavaScript', platform: 'Web Browser' },
        starterCode: `// Variables in scope: language, platform\nlet result;\n`,
        hint: {
          en: 'Use `+` to join strings: `result = language + " runs on " + platform;`.',
          bn: '`+` দিয়ে স্ট্রিং জোড়া দিন: `result = language + " runs on " + platform;`।',
        },
        visibleTests: [
          { id: 'v1', vars: { language: 'JavaScript', platform: 'Web Browser' }, expected: 'JavaScript runs on Web Browser' },
          { id: 'v2', vars: { language: 'JS', platform: 'Node.js' }, expected: 'JS runs on Node.js' },
        ],
        hiddenTests: [
          { id: 'h1', vars: { language: 'JavaScript', platform: 'Android' }, expected: 'JavaScript runs on Android' },
          { id: 'h2', vars: { language: 'TypeScript', platform: 'Deno' }, expected: 'TypeScript runs on Deno' },
        ],
      },
      {
        id: 'choosing-a-language-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Calculate Practice Volume', bn: 'পরীক্ষা ২: মোট অনুশীলনের সংখ্যা হিসাব' },
        prompt: {
          en: 'Variables `problemsPerDay` and `days` are already provided. Multiply them and store the total in `result`.',
          bn: '`problemsPerDay` এবং `days` ভেরিয়েবল দেওয়া আছে। দুটি গুণ করে মোট সংখ্যা `result` ভেরিয়েবলে রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { problemsPerDay: 3, days: 30 },
        starterCode: `// Variables in scope: problemsPerDay, days\nlet result;\n`,
        hint: {
          en: 'Multiply both variables: `result = problemsPerDay * days;`.',
          bn: 'দুটি ভেরিয়েবল গুণ করুন: `result = problemsPerDay * days;`।',
        },
        visibleTests: [
          { id: 'v1', vars: { problemsPerDay: 3, days: 30 }, expected: 90 },
          { id: 'v2', vars: { problemsPerDay: 5, days: 7 }, expected: 35 },
        ],
        hiddenTests: [
          { id: 'h1', vars: { problemsPerDay: 2, days: 14 }, expected: 28 },
          { id: 'h2', vars: { problemsPerDay: 0, days: 10 }, expected: 0 },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: What is JavaScript?', bn: 'MDN: JavaScript কী ও কীভাবে কাজ করে' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript',
      },
      {
        title: { en: 'JavaScript.info: An Introduction to JavaScript', bn: 'JavaScript.info: JavaScript পরিচিতি' },
        source: 'JavaScript.info',
        type: 'article',
        url: 'https://javascript.info/intro',
      },
      {
        title: { en: 'YouTube: How JavaScript & V8 Engine Work', bn: 'YouTube: JavaScript ও V8 ইঞ্জিন টিউটোরিয়াল' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=how+javascript+works+v8+jit+beginner',
      },
    ],
  },

  'syntax-basics': {
    extraQuizzes: [
      {
        question: {
          en: 'How does JavaScript treat `score` and `Score`?',
          bn: 'JavaScript-এ `score` এবং `Score`-কে কীভাবে বিবেচনা করা হয়?',
        },
        options: {
          en: [
            'As two completely separate identifiers (case-sensitive)',
            'As the exact same variable',
            'Score automatically overwrites score',
            'Uppercase letters are forbidden in variables',
          ],
          bn: [
            'সম্পূর্ণ আলাদা দুটি নাম হিসেবে (case-sensitive)',
            'একই ভেরিয়েবল হিসেবে',
            'Score স্বয়ংক্রিয়ভাবে score-কে বদলে দেয়',
            'ভেরিয়েবলে বড় হাতের অক্ষর নিষিদ্ধ',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'JavaScript is strictly case-sensitive; changing capitalization creates a distinct identifier.',
          bn: 'JavaScript কঠোরভাবে case-sensitive হওয়ায় বড়-ছোট হাতের পার্থক্যে নতুন নাম তৈরি হয়।',
        },
      },
      {
        question: {
          en: 'Which symbols wrap a multi-line comment in JavaScript?',
          bn: 'JavaScript-এ একাধিক লাইনের কমেন্ট কোন চিহ্নের ভেতর লেখা হয়?',
        },
        options: {
          en: ['/* ... */', '// ... //', '<!-- ... -->', '{{ ... }}'],
          bn: ['/* ... */', '// ... //', '<!-- ... -->', '{{ ... }}'],
        },
        correctIndex: 0,
        explanation: {
          en: '/* starts a multi-line block comment and */ closes it.',
          bn: '/* দিয়ে মাল্টি-লাইন কমেন্ট শুরু হয় এবং */ দিয়ে শেষ হয়।',
        },
      },
      {
        question: {
          en: 'What is the primary purpose of curly braces `{ }` in JavaScript control structures?',
          bn: 'কন্ট্রোল স্ট্রাকচারে কার্লি ব্রেস `{ }` ব্যবহারের মূল উদ্দেশ্য কী?',
        },
        options: {
          en: [
            'To group multiple statements into a single code block',
            'To mark text as a comment',
            'To perform multiplication',
            'To declare string literals',
          ],
          bn: [
            'একাধিক স্টেটমেন্টকে একটি কোড ব্লকে একত্রিত করা',
            'টেক্সটকে কমেন্ট হিসেবে চিহ্নিত করা',
            'গুণ করা',
            'স্ট্রিং তৈরি করা',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Curly braces group zero or more statements into a block for functions, loops, and conditionals.',
          bn: 'ফাংশন, লুপ ও শর্তের ভেতর একাধিক নির্দেশনা একসাথে রাখতে { } ব্লক ব্যবহার করা হয়।',
        },
      },
      {
        question: {
          en: 'What happens if a file has an unclosed parenthesis or string quote on line 5?',
          bn: 'লাইনে ব্র্যাকেট বা কোটেশন বন্ধ করতে ভুলে গেলে কী ঘটে?',
        },
        options: {
          en: [
            'The parser throws a SyntaxError before any line executes',
            'Lines 1–4 run and only line 5 skips',
            'JavaScript guesses the missing character silently',
            'It turns into a number NaN',
          ],
          bn: [
            'কোডের কোনো লাইনই রান হওয়ার আগে পার্সার SyntaxError দেখায়',
            '১ থেকে ৪ নম্বর লাইন চলে শুধু ৫ বাদ পড়ে',
            'ইঞ্জিন চুপচাপ ঠিক করে নেয়',
            'মান NaN হয়ে যায়',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Syntax errors fail during parsing prior to script execution.',
          bn: 'পার্সিং ধাপেই সিনট্যাক্স এরর ধরা পড়ে এবং সম্পূর্ণ কোড রান হওয়া থেমে যায়।',
        },
      },
      {
        question: {
          en: 'How should JavaScript keywords like `const`, `let`, and `if` be written?',
          bn: '`const`, `let`, `if`-এর মতো কীওয়ার্ডগুলো কীভাবে লিখতে হয়?',
        },
        options: {
          en: ['Always lowercase', 'Always UPPERCASE', 'Title Case', 'Any capitalization works'],
          bn: ['সবসময় ছোট হাতের অক্ষরে', 'সবসময় বড় হাতের অক্ষরে', 'প্রথম অক্ষর বড় হাতে', 'যেকোনোভাবে লেখা যায়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'All reserved JavaScript keywords must be written in lowercase.',
          bn: 'JavaScript-এর সব সংরক্ষিত কীওয়ার্ড ছোট হাতের অক্ষরে লিখতে হয়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'syntax-basics-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: Case-Sensitive Sum', bn: 'পরীক্ষা ১: Case-Sensitive যোগফল' },
        prompt: {
          en: 'Two case-sensitive variables `value` and `Value` are already defined in scope. Add them together and store the sum in `result`.',
          bn: 'স্কোপে `value` এবং `Value` নামের দুটি আলাদা case-sensitive ভেরিয়েবল দেওয়া আছে। এদের যোগফল `result` ভেরিয়েবলে রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { value: 10, Value: 25 },
        starterCode: `// Case-sensitive variables in scope: value, Value\nlet result;\n`,
        hint: {
          en: 'Write `result = value + Value;` (mind the uppercase V in `Value`).',
          bn: '`result = value + Value;` লিখুন (`Value`-এর বড় হাতের V খেয়াল রাখুন)।',
        },
        visibleTests: [
          { id: 'v1', vars: { value: 10, Value: 25 }, expected: 35 },
          { id: 'v2', vars: { value: 50, Value: 100 }, expected: 150 },
        ],
        hiddenTests: [
          { id: 'h1', vars: { value: -5, Value: 12 }, expected: 7 },
          { id: 'h2', vars: { value: 0, Value: 0 }, expected: 0 },
        ],
      },
      {
        id: 'syntax-basics-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Statement Formatting & Semicolons', bn: 'পরীক্ষা ২: পরিচ্ছন্ন স্টেটমেন্ট ও আউটপুট' },
        prompt: {
          en: 'Using clean statements and semicolons, format `label` and `value` as `"<label>: <value>"` and store it in `result`.',
          bn: 'সঠিক স্টেটমেন্ট ও সেমিকোলন ব্যবহার করে `label` এবং `value`-কে `"<label>: <value>"` আকারে `result` ভেরিয়েবলে রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { label: 'Score', value: 50 },
        starterCode: `// Variables in scope: label, value\nlet result;\n`,
        hint: {
          en: 'Write `result = label + ": " + value;`.',
          bn: '`result = label + ": " + value;` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { label: 'Score', value: 50 }, expected: 'Score: 50' },
          { id: 'v2', vars: { label: 'Step', value: 1 }, expected: 'Step: 1' },
        ],
        hiddenTests: [
          { id: 'h1', vars: { label: 'Points', value: 150 }, expected: 'Points: 150' },
          { id: 'h2', vars: { label: 'Level', value: 2 }, expected: 'Level: 2' },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: Grammar and Lexical Structure', bn: 'MDN: JavaScript সিনট্যাক্স ও লেক্সিক্যাল স্ট্রাকচার' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar',
      },
      {
        title: { en: 'JavaScript.info: Code Structure & Semicolons', bn: 'JavaScript.info: কোডের গঠন ও সেমিকোলন' },
        source: 'JavaScript.info',
        type: 'article',
        url: 'https://javascript.info/structure',
      },
      {
        title: { en: 'YouTube: JavaScript Syntax, Statements & Comments', bn: 'YouTube: JavaScript সিনট্যাক্স ও কমেন্টস' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+syntax+statements+comments+tutorial',
      },
    ],
  },

  'keywords-identifiers': {
    extraQuizzes: [
      {
        question: {
          en: 'Which character CANNOT be the first character of a JavaScript identifier?',
          bn: 'নিচের কোনটি দিয়ে একটি JavaScript আইডেন্টিফায়ারের নাম শুরু হতে পারে না?',
        },
        options: {
          en: ['A digit (0–9)', 'An underscore (_)', 'A dollar sign ($)', 'An uppercase letter (A–Z)'],
          bn: ['সংখ্যা (0–9)', 'আন্ডারস্কোর (_)', 'ডলার চিহ্ন ($)', 'বড় হাতের অক্ষর (A–Z)'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Digits may appear after the first character (e.g., item1), never at position 0 (e.g., 1item).',
          bn: 'শুরুর অক্ষরের পর সংখ্যা থাকতে পারে (item1), কিন্তু প্রথমে কখনো সংখ্যা (1item) হতে পারে না।',
        },
      },
      {
        question: {
          en: 'Why is `user-name` invalid as a JavaScript variable name?',
          bn: '`user-name` কেন বৈধ ভেরিয়েবল নাম নয়?',
        },
        options: {
          en: [
            'JavaScript interprets `-` as the subtraction operator',
            'Variables cannot exceed 8 letters',
            'The word user is a reserved keyword',
            'Lowercase letters require quotes',
          ],
          bn: [
            'JavaScript `-` চিহ্নকে বিয়োগ অপারেটর হিসেবে ধরে নেয়',
            'ভেরিয়েবলের নাম ৮ অক্ষরের বেশি হতে পারে না',
            'user একটি সংরক্ষিত কীওয়ার্ড',
            'ছোট হাতের অক্ষরে কোটেশন লাগে',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Hyphens mean subtraction in JS expressions; use camelCase (`userName`) or snake_case (`user_name`) instead.',
          bn: 'JS-এ হাইফেন মানে বিয়োগ, তাই camelCase (`userName`) ব্যবহার করতে হয়।',
        },
      },
      {
        question: {
          en: 'Which naming style is standard for JavaScript variables and functions?',
          bn: 'JavaScript-এ ভেরিয়েবল ও ফাংশনের নামের জন্য কোন রীতিটি প্রচলিত?',
        },
        options: {
          en: ['camelCase (e.g., totalPrice)', 'kebab-case (total-price)', 'Leading digits (1total)', 'Spaces (total price)'],
          bn: ['camelCase (যেমন: totalPrice)', 'kebab-case (total-price)', 'শুরুতে সংখ্যা (1total)', 'মাঝে স্পেস (total price)'],
        },
        correctIndex: 0,
        explanation: {
          en: 'JavaScript style guides standardize on camelCase for variable and function names.',
          bn: 'JavaScript-এ ভেরিয়েবল ও ফাংশনের জন্য camelCase হলো আদর্শ নিয়ম।',
        },
      },
      {
        question: {
          en: 'Which of these is a reserved keyword in JavaScript?',
          bn: 'নিচের কোনটি JavaScript-এর একটি সংরক্ষিত কীওয়ার্ড?',
        },
        options: {
          en: ['return', 'score', 'studentName', '$count'],
          bn: ['return', 'score', 'studentName', '$count'],
        },
        correctIndex: 0,
        explanation: {
          en: '`return` is reserved for returning values from functions and cannot name a variable.',
          bn: '`return` ফাংশন থেকে মান ফেরত দেওয়ার সংরক্ষিত কীওয়ার্ড, এটি ভেরিয়েবলের নাম হতে পারে না।',
        },
      },
      {
        question: {
          en: 'Which convention is commonly used for fixed configuration constants like `MAX_RETRIES`?',
          bn: '`MAX_RETRIES`-এর মতো স্থির কনফিগারেশন মানের জন্য কোন নামকরণ রীতি ব্যবহৃত হয়?',
        },
        options: {
          en: ['UPPER_SNAKE_CASE', 'kebab-case', 'Spaces between words', 'Numeric prefix'],
          bn: ['UPPER_SNAKE_CASE', 'kebab-case', 'শব্দের মাঝে স্পেস', 'শুরুতে সংখ্যা'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Hard-coded configuration constants are often written in UPPER_SNAKE_CASE so readers recognize them immediately.',
          bn: 'স্থির মান সহজে চেনার জন্য UPPER_SNAKE_CASE ব্যবহার করা হয়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'keywords-identifiers-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: Work with Valid Identifiers', bn: 'পরীক্ষা ১: বৈধ আইডেন্টিফায়ার ব্যবহার' },
        prompt: {
          en: 'Valid underscore, dollar, and camelCase identifiers (`_baseScore`, `$bonus`, `extraPoints`) are in scope. Add all three and store the sum in `result`.',
          bn: 'আন্ডারস্কোর, ডলার চিহ্ন ও camelCase নামের বৈধ আইডেন্টিফায়ার (`_baseScore`, `$bonus`, `extraPoints`) দেওয়া আছে। তিনটির যোগফল `result` ভেরিয়েবলে রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { _baseScore: 70, $bonus: 10, extraPoints: 5 },
        starterCode: `// Valid identifiers in scope: _baseScore, $bonus, extraPoints\nlet result;\n`,
        hint: {
          en: 'Simply write `result = _baseScore + $bonus + extraPoints;`.',
          bn: 'সরাসরি `result = _baseScore + $bonus + extraPoints;` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { _baseScore: 70, $bonus: 10, extraPoints: 5 }, expected: 85 },
          { id: 'v2', vars: { _baseScore: 50, $bonus: 0, extraPoints: 25 }, expected: 75 },
        ],
        hiddenTests: [
          { id: 'h1', vars: { _baseScore: 100, $bonus: 15, extraPoints: 10 }, expected: 125 },
          { id: 'h2', vars: { _baseScore: 0, $bonus: 5, extraPoints: 5 }, expected: 10 },
        ],
      },
      {
        id: 'keywords-identifiers-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Descriptive camelCase Calculation', bn: 'পরীক্ষা ২: অর্থবহ camelCase হিসাব' },
        prompt: {
          en: 'Declare a descriptive camelCase variable `totalCost` equal to `itemPrice * quantity`, then assign `totalCost` to `result`.',
          bn: '`itemPrice * quantity` হিসাব করে `totalCost` নামের camelCase ভেরিয়েবলে রাখুন এবং সেটি `result`-এ অ্যাসাইন করুন।',
        },
        outputVar: 'result',
        sampleVars: { itemPrice: 250, quantity: 3 },
        starterCode: `// Variables in scope: itemPrice, quantity\n// Declare totalCost and assign it to result\nlet result;\n`,
        hint: {
          en: 'Use `const totalCost = itemPrice * quantity; result = totalCost;`.',
          bn: '`const totalCost = itemPrice * quantity; result = totalCost;` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { itemPrice: 250, quantity: 3 }, expected: 750 },
          { id: 'v2', vars: { itemPrice: 120, quantity: 4 }, expected: 480 },
        ],
        hiddenTests: [
          { id: 'h1', vars: { itemPrice: 15, quantity: 0 }, expected: 0 },
          { id: 'h2', vars: { itemPrice: 99, quantity: 2 }, expected: 198 },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: Reserved Keywords Reference', bn: 'MDN: JavaScript সংরক্ষিত কীওয়ার্ড তালিকা' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#keywords',
      },
      {
        title: { en: 'Google Search: JavaScript Identifier Naming Rules', bn: 'Google: JavaScript আইডেন্টিফায়ার নামকরণের নিয়ম' },
        source: 'Google',
        type: 'article',
        url: 'https://www.google.com/search?q=javascript+identifiers+and+keywords+rules+camelCase',
      },
      {
        title: { en: 'YouTube: Keywords & Variables Naming in JS', bn: 'YouTube: JavaScript কীওয়ার্ড ও নামকরণ' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+keywords+identifiers+camelCase+tutorial',
      },
    ],
  },
};
