export const BASIC_PROGRAMMING_LESSONS = {
  'choosing-a-language': {
    objectives: {
      en: [
        'Understand what a programming language is and how humans communicate instructions to hardware.',
        'Identify where JavaScript runs (web browsers, Node.js servers, desktop, and Android/Capacitor mobile apps).',
        'Distinguish compiled, interpreted, and Just-In-Time (JIT) compiled execution models.',
      ],
      bn: [
        'প্রোগ্রামিং ল্যাঙ্গুয়েজ কী এবং কীভাবে মানুষের যুক্তি কম্পিউটারের মেশিন কোডে রূপান্তরিত হয় তা বোঝা।',
        'JavaScript কোথায় কোথায় চলে (ওয়েব ব্রাউজার, Node.js সার্ভার, ডেস্কটপ ও Android মোবাইল অ্যাপ) তা জানা।',
        'কম্পাইল্ড, ইন্টারপ্রেটেড ও Just-In-Time (JIT) এক্সিকিউশন মডেলের পার্থক্য বোঝা।',
      ],
    },
    concept: {
      en: 'A programming language is a formal, unambiguous notation used to instruct a computer. Engineers choose a language based on target runtime, ecosystem libraries, performance characteristics, and long-term maintainability.',
      bn: 'প্রোগ্রামিং ল্যাঙ্গুয়েজ হলো একটি সুনির্দিষ্ট নিয়মবদ্ধ মাধ্যম যার দ্বারা মানুষ কম্পিউটারকে ধাপে ধাপে কাজ করার স্পষ্ট নির্দেশনা দেয়। কোন প্ল্যাটফর্মে সফটওয়্যার চলবে এবং কী ধরনের সমস্যা সমাধান করা হবে তার ওপর ভিত্তি করে সঠিক ল্যাঙ্গুয়েজ নির্বাচন করা হয়।',
    },
    explanation: {
      en: `Computers natively understand only binary machine instructions (0s and 1s), which are tedious and error-prone for humans to write directly. High-level programming languages bridge this gap by letting us write readable logic using words, symbols, and structured blocks.

Different languages specialize in different problem domains: C and Rust provide direct memory control for operating systems and embedded firmware; Python dominates data analysis and machine learning; Java and Kotlin power enterprise backends and native Android; while JavaScript is the native programming language of every web browser on Earth.

Today, JavaScript extends far beyond web pages. Modern JavaScript engines—such as Google's V8 (used in Chrome and Node.js) and Apple's JavaScriptCore—compile hot code paths into native machine instructions at runtime using Just-In-Time (JIT) compilation. Because of this speed and versatility, a single JavaScript codebase can power browser applications, backend APIs (Node.js), and cross-platform Android apps (Capacitor).`,
      bn: `কম্পিউটারের প্রসেসর সরাসরি কেবল বাইনারি মেশিন কোড (০ এবং ১) বুঝতে পারে। মানুষের পক্ষে সরাসরি ০ ও ১ লিখে বড় সফটওয়্যার তৈরি করা প্রায় অসম্ভব। তাই উচ্চ-স্তরের (High-Level) প্রোগ্রামিং ল্যাঙ্গুয়েজ তৈরি হয়েছে, যেখানে মানুষ ইংরেজি শব্দ ও গাণিতিক চিহ্নের মতো সহজ নিয়মে যুক্তি লিখে দেয় এবং কম্পাইলার বা ইন্টারপ্রেটার সেটিকে মেশিন কোডে রূপান্তর করে।

প্রতিটি প্রোগ্রামিং ল্যাঙ্গুয়েজ নির্দিষ্ট কাজের জন্য বিশেষায়িত। যেমন: অপারেটিং সিস্টেম ও হার্ডওয়্যার ড্রাইভার তৈরিতে C বা Rust, ডাটা সায়েন্স ও AI-তে Python, এন্টারপ্রাইজ সফটওয়্যারে Java, আর প্রতিটি ওয়েব ব্রাউজারের নিজস্ব ও অপ্রতিদ্বন্দ্বী ভাষা হলো JavaScript।

আধুনিক সময়ে JavaScript শুধু ওয়েব পেজেই সীমাবদ্ধ নেই। V8-এর মতো আধুনিক ইঞ্জিন Just-In-Time (JIT) কম্পাইলেশন প্রযুক্তি ব্যবহার করে JavaScript কোডকে রানটাইমেই অত্যন্ত দ্রুতগতির মেশিন কোডে রূপান্তর করে। ফলে একই JavaScript দক্ষতা দিয়ে ব্রাউজার অ্যাপ, Node.js সার্ভার, এবং Capacitor ব্যবহার করে Android মোবাইল অ্যাপও তৈরি করা যায়।`,
    },
    keyPoints: {
      en: [
        'Low-level vs. High-level: JavaScript automatically manages memory allocation and garbage collection so you can focus on problem-solving logic.',
        'Browser Runtime: Every modern browser includes a built-in JavaScript engine—no extra compiler installation is required to run JS.',
        'Full-Stack & Mobile Reach: Learning JavaScript deeply equips you for frontend, backend (Node.js), and mobile WebView/Capacitor development.',
        'ECMAScript Standard: JavaScript follows the ECMAScript specification (ES6/ES2015+), ensuring consistent behavior across runtimes.',
      ],
      bn: [
        'মেমোরি ম্যানেজমেন্ট: C-এর মতো হাতে-কলমে মেমোরি অ্যালোকেট না করেই JavaScript নিজে থেকে অব্যবহৃত মেমোরি (Garbage Collection) পরিষ্কার করে।',
        'তাৎক্ষণিক রানটাইম: প্রতিটি ব্রাউজারেই JavaScript ইঞ্জিন বিল্ট-ইন থাকে; আলাদা ভারী কম্পাইলার ছাড়াই কোড চালানো যায়।',
        'সর্বত্র ব্যবহারযোগ্য: একই JavaScript দিয়ে ওয়েব ফ্রন্টএন্ড, Node.js ব্যাকএন্ড ও মোবাইল অ্যাপ ডেভেলপমেন্ট করা সম্ভব।',
        'ECMAScript স্ট্যান্ডার্ড: JavaScript একটি আন্তর্জাতিক মানদণ্ড (ECMAScript) মেনে চলে, তাই সব আধুনিক ব্রাউজারে একই নিয়মে কাজ করে।',
      ],
    },
    commonMistakes: {
      en: [
        'Confusing Java with JavaScript: Despite similar names, they are completely different languages with different type systems and runtimes.',
        'Trying to learn five languages simultaneously before mastering core logic (variables, control flow, functions, data structures) in one language.',
      ],
      bn: [
        'Java এবং JavaScript-কে এক মনে করা: নামে মিল থাকলেও এরা সম্পূর্ণ আলাদা দুটি ভাষা এবং এদের কাজের ধরনও ভিন্ন।',
        'একটি ভাষায় মূল লজিক ও সমস্যা সমাধানের দক্ষতা পাকা হওয়ার আগেই একসাথে অনেকগুলো ভাষা শেখার চেষ্টা করা।',
      ],
    },
    realWorldUse: {
      en: 'Whether building interactive financial calculators, real-time collaborative workspaces, CLI utilities, or offline mobile education apps like JS Quest, JavaScript serves as the core logic engine.',
      bn: 'ইন্টারেক্টিভ ওয়েব অ্যাপ, ড্যাশবোর্ড, সার্ভার API কিংবা অফলাইন মোবাইল লার্নিং প্ল্যাটফর্ম—সব জায়গায়ই মূল লজিক ও ডাটা প্রসেসিংয়ের জন্য JavaScript ব্যবহৃত হয়।',
    },
    runtimeNote: {
      en: 'Browser JavaScript runs inside a security sandbox with access to DOM, Canvas, and IndexedDB. Node.js runs JavaScript outside the browser with access to local files, OS processes, and network sockets.',
      bn: 'ব্রাউজার JavaScript একটি নিরাপদ স্যান্ডবক্সে চলে এবং DOM ও IndexedDB ব্যবহার করে। অন্যদিকে Node.js ব্রাউজারের বাইরে লোকাল ফাইল, অপারেটিং সিস্টেম ও সার্ভার নেটওয়ার্কে কাজ করতে পারে।',
    },
    syntax: `// A valid JavaScript instruction (statement)
const language = "JavaScript";
console.log(language + " runs everywhere");`,
    examples: [
      {
        title: { en: 'Expressing Logic in JavaScript', bn: 'JavaScript-এ যুক্তি প্রকাশ করা' },
        code: `const targetPlatform = "Web & Android";
const language = "JavaScript";
const yearCreated = 1995;

console.log(language + " powers " + targetPlatform);
console.log("Introduced in:", yearCreated);`,
        explanation: {
          en: 'JavaScript uses readable keywords (const) and built-in objects (console) to store data and display output without manual memory allocation or boilerplate class wrappers.',
          bn: 'JavaScript-এ const-এর মতো সহজ কীওয়ার্ড এবং console অবজেক্ট ব্যবহার করে কোনো জটিল সেটআপ ছাড়াই সরাসরি ডাটা সংরক্ষণ ও আউটপুট দেখানো যায়।',
        },
      },
      {
        title: { en: 'Solving a Quick Calculation', bn: 'দ্রুত গাণিতিক সমস্যা সমাধান' },
        code: `const problemsPerDay = 3;
const days = 30;
const totalSolved = problemsPerDay * days;

console.log("Monthly goal:", totalSolved, "problems");`,
        explanation: {
          en: 'JavaScript lets you turn real-world formulas into executable instructions in just a few clean lines.',
          bn: 'বাস্তব জীবনের হিসাব বা যুক্তিকে কয়েক লাইনের পরিষ্কার JavaScript কোডে রূপান্তর করা যায়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What will be printed to the console?', bn: 'কনসোলে কী প্রিন্ট হবে?' },
      code: `const lang = "JS";
const year = 1995;
console.log(lang + " - " + year);`,
      options: ['JS - 1995', 'lang - year', '1995', 'SyntaxError'],
      correctIndex: 0,
      explanation: {
        en: 'The + operator joins the string "JS", " - ", and the number 1995 into a single text string "JS - 1995".',
        bn: '+ অপারেটরটি "JS", " - " এবং 1995 সংখ্যাটিকে একসাথে যুক্ত করে "JS - 1995" টেক্সট তৈরি করে।',
      },
    },
    guidedPractice: {
      title: { en: 'Write Your First Platform Message', bn: 'আপনার প্রথম প্ল্যাটফর্ম বার্তা লিখুন' },
      instructions: {
        en: 'Declare a constant named goal and assign it "Problem Solving with JavaScript", then log it using console.log.',
        bn: 'goal নামে একটি constant তৈরি করে তার মান "Problem Solving with JavaScript" দিন এবং console.log দিয়ে প্রিন্ট করুন।',
      },
      starterCode: `const goal = "Problem Solving with JavaScript";\n// Log goal below\n`,
      solutionHint: {
        en: 'Use console.log(goal); on the second line.',
        bn: 'দ্বিতীয় লাইনে console.log(goal); লিখুন।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which runtime allows JavaScript to run directly on a server outside a web browser?',
          bn: 'কোন রানটাইম ব্যবহার করে ওয়েব ব্রাউজারের বাইরে সার্ভারে JavaScript চালানো যায়?',
        },
        options: {
          en: ['Node.js', 'CSS Engine', 'HTML Parser', 'JSON Formatter'],
          bn: ['Node.js', 'CSS Engine', 'HTML Parser', 'JSON Formatter'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Node.js executes JavaScript outside the browser and provides server-side APIs such as file system access.',
          bn: 'Node.js ব্রাউজারের বাইরে JavaScript চালায় এবং ফাইল সিস্টেম ও সার্ভার API সরবরাহ করে।',
        },
      },
    ],
  },

  'syntax-basics': {
    objectives: {
      en: [
        'Write valid JavaScript statements and terminate them cleanly with semicolons.',
        'Use single-line (//) and multi-line (/* */) comments to document code.',
        'Understand case sensitivity, whitespace, and code blocks wrapped in curly braces { }.',
      ],
      bn: [
        'সঠিক JavaScript স্টেটমেন্ট লেখা এবং সেমিকোলন (;) ব্যবহারের নিয়ম বোঝা।',
        'কোড ব্যাখ্যার জন্য সিঙ্গেল-লাইন (//) ও মাল্টি-লাইন (/* */) কমেন্ট ব্যবহার করা।',
        'Case sensitivity, হোয়াইটস্পেস এবং কার্লি ব্রেস { } দিয়ে কোড ব্লক তৈরি বোঝা।',
      ],
    },
    concept: {
      en: 'Syntax is the strict set of grammar rules that defines how keywords, symbols, expressions, and punctuation must be structured so the JavaScript parser can understand your program.',
      bn: 'সিনট্যাক্স হলো প্রোগ্রামিং ভাষার ব্যাকরণ—অর্থাৎ কীওয়ার্ড, চিহ্ন এবং স্টেটমেন্ট কোন নিয়মে সাজালে JavaScript পার্সার কোডটি সঠিকভাবে পড়ে চালাতে পারবে তার সম্পূর্ণ নিয়মাবলী।',
    },
    explanation: {
      en: `Before JavaScript executes a single line of your program, the engine's parser reads the entire file to verify that its syntax is valid. Even one missing parenthesis or unclosed quotation mark prevents the program from starting.

A JavaScript program consists of statements—individual instructions executed from top to bottom. Ending statements with semicolons (;) explicitly separates instructions. While JavaScript includes Automatic Semicolon Insertion (ASI), relying on ASI can cause subtle bugs when lines begin with [ or (.

JavaScript is strictly case-sensitive: score, Score, and SCORE are treated as three completely independent names. Curly braces { } group multiple statements together into a block (used in if statements, loops, and functions), while comments (// or /* ... */) let you leave human notes that the engine completely ignores.`,
      bn: `আপনার প্রোগ্রামের একটি লাইনও রান হওয়ার আগে JavaScript ইঞ্জিনের পার্সার পুরো কোডটি পড়ে যাচাই করে যে এর ব্যাকরণ (syntax) ঠিক আছে কিনা। একটি ব্র্যাকেট বা কোটেশন বাদ পড়লেও পুরো কোডটি SyntaxError দিয়ে থেমে যায়।

JavaScript প্রোগ্রাম গঠিত হয় একাধিক স্টেটমেন্ট (statement) বা নির্দেশনা নিয়ে, যেগুলো ওপর থেকে নিচে ধারাবাহিকভাবে চলে। প্রতিটি স্টেটমেন্টের শেষে সেমিকোলন (;) দেওয়া উত্তম, যাতে একটি নির্দেশনা কোথায় শেষ হলো তা স্পষ্ট থাকে।

JavaScript একটি কঠোরভাবে case-sensitive ভাষা; অর্থাৎ score এবং Score সম্পূর্ণ আলাদা দুটি নাম হিসেবে গণ্য হয়। একগুচ্ছ স্টেটমেন্টকে একটি অংশে বাঁধতে কার্লি ব্রেস { } (কোড ব্লক) ব্যবহার করা হয়, আর কোডের ভেতর মানুষের পড়ার জন্য ব্যাখ্যা লিখতে কমেন্ট (// অথবা /* ... */) ব্যবহার করা হয়।`,
    },
    keyPoints: {
      en: [
        'Top-to-Bottom Execution: Statements execute sequentially unless control flow (if, loop, function) redirects execution.',
        'Case Sensitivity: Keywords like const, let, if, and return must always be lowercase.',
        'Blocks with { }: Opening and closing curly braces must always be balanced in pairs.',
        'Readable Formatting: Extra spaces and indentation do not change logic, but clean indentation makes debugging dramatically easier.',
      ],
      bn: [
        'ওপর থেকে নিচে ধারা: সাধারণত কোড প্রথম লাইন থেকে শেষ লাইন পর্যন্ত একে একে চলে।',
        'Case Sensitivity: const, let, if, return—সব সংরক্ষিত কীওয়ার্ড ছোট হাতের অক্ষরে লিখতে হয়।',
        'জোড়ায় জোড়ায় বন্ধনী: প্রতিটি (, [, { চিহ্নের বিপরীতে অবশ্যই সমাপ্তি ), ], } থাকতে হবে।',
        'পরিচ্ছন্ন ইন্ডেন্টেশন: ব্লকের ভেতরের কোড ২ স্পেস বা ১ ট্যাব ডানে সরিয়ে লিখলে কোড পড়া ও ভুল ধরা সহজ হয়।',
      ],
    },
    commonMistakes: {
      en: [
        'Forgetting a closing quote or closing brace—causing the parser to fail before the code runs.',
        'Writing keywords in uppercase (e.g., Const or IF), which causes a SyntaxError or ReferenceError.',
        'Leaving dead commented-out code cluttering production logic instead of clean explanatory comments.',
      ],
      bn: [
        'স্ট্রিংয়ের শেষে কোটেশন (" বা \') অথবা ব্লকের শেষে } দিতে ভুলে যাওয়া।',
        'বড় হাতের অক্ষরে কীওয়ার্ড লেখা (যেমন Const বা IF), যা সিনট্যাক্স এরর তৈরি করে।',
        'ব্যাখ্যামূলক কমেন্টের বদলে অপ্রয়োজনীয় পুরোনো কোড কমেন্ট করে জমিয়ে রাখা।',
      ],
    },
    realWorldUse: {
      en: 'Clean syntax and consistent indentation prevent parse-time crashes and make team code reviews and debugging effortless.',
      bn: 'নিখুঁত সিনট্যাক্স ও সুন্দর ফরম্যাটিং কোডের পার্স-টাইম এরর প্রতিরোধ করে এবং বড় প্রজেক্টে ডিবাগিং সহজ করে তোলে।',
    },
    syntax: `// Single-line comment
/* Multi-line comment
   spanning multiple lines */
const message = "Hello, JS Quest!";
{
  const blockScoped = 42;
  console.log(message, blockScoped);
}`,
    examples: [
      {
        title: { en: 'Case Sensitivity and Statements', bn: 'Case Sensitivity এবং স্টেটমেন্ট' },
        code: `const userScore = 10;
const userscore = 25;

console.log(userScore); // 10
console.log(userscore); // 25`,
        explanation: {
          en: 'Changing even one letter from uppercase to lowercase creates a completely separate identifier in JavaScript.',
          bn: 'অক্ষরের বড় বা ছোট হাতের সামান্য পরিবর্তনেই JavaScript-এ সম্পূর্ণ ভিন্ন একটি নাম তৈরি হয়।',
        },
      },
      {
        title: { en: 'Code Blocks & Comments', bn: 'কোড ব্লক এবং কমেন্টের ব্যবহার' },
        code: `const isActive = true;
if (isActive) {
  // Indented block runs together
  const step = 1;
  console.log("Step:", step);
}`,
        explanation: {
          en: 'Curly braces group the two statements inside the if condition, and the // comment documents intent without affecting execution.',
          bn: 'কার্লি ব্রেস { } দুটি স্টেটমেন্টকে একটি ব্লকে আবদ্ধ করেছে এবং // কমেন্টটি রান হওয়ার সময় ইঞ্জিন উপেক্ষা করে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does this code print?', bn: 'এই কোডের আউটপুট কী হবে?' },
      code: `const value = 5;
// const value = 99;
console.log(value);`,
      options: ['5', '99', 'undefined', 'SyntaxError'],
      correctIndex: 0,
      explanation: {
        en: 'The second line starts with //, so it is a comment and ignored by the JavaScript engine.',
        bn: 'দ্বিতীয় লাইনের শুরুতে // থাকায় সেটি একটি কমেন্ট এবং কম্পিউটার তা রান করে না।',
      },
    },
    guidedPractice: {
      title: { en: 'Fix the Broken Syntax', bn: 'সিনট্যাক্স ও ব্লক অনুশীলন' },
      instructions: {
        en: 'Observe how two case-sensitive variables coexist and verify their sum logs cleanly.',
        bn: 'case-sensitive দুটি ভেরিয়েবল ও সেমিকোলনের সঠিক ব্যবহার পরীক্ষা করুন।',
      },
      starterCode: `const points = 50;\nconst Points = 100;\nconsole.log(points + Points);`,
      solutionHint: {
        en: 'Both variables are valid because JS is case-sensitive, yielding 150.',
        bn: 'case-sensitive হওয়ায় দুটি আলাদা ভেরিয়েবল এবং যোগফল হবে 150।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which symbol begins a single-line comment in JavaScript?',
          bn: 'JavaScript-এ সিঙ্গেল-লাইন কমেন্ট শুরু করতে কোন চিহ্ন ব্যবহৃত হয়?',
        },
        options: {
          en: ['//', '<!--', '#', '**'],
          bn: ['//', '<!--', '#', '**'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Double forward slashes (//) mark the rest of the line as a comment in JavaScript.',
          bn: 'JavaScript-এ ডাবল স্ল্যাশ (//) দিয়ে সিঙ্গেল-লাইন কমেন্ট লেখা হয়।',
        },
      },
    ],
  },

  'keywords-identifiers': {
    objectives: {
      en: [
        'Distinguish reserved language keywords (let, const, if, return) from programmer-chosen identifiers.',
        'Apply JavaScript naming rules (letters, digits, _, $, never starting with a digit).',
        'Adopt clean naming conventions: camelCase for variables/functions and UPPER_SNAKE_CASE for fixed constants.',
      ],
      bn: [
        'সংরক্ষিত কীওয়ার্ড (let, const, if, return) এবং নিজস্ব আইডেন্টিফায়ারের পার্থক্য বোঝা।',
        'নামকরণের বাধ্যতামূলক নিয়ম (অক্ষর, সংখ্যা, _, $, শুরুতে সংখ্যা না থাকা) প্রয়োগ করা।',
        'camelCase ও অর্থবহ নামকরণের পেশাদার রীতি অনুসরণ করা।',
      ],
    },
    concept: {
      en: 'Keywords are words reserved by the JavaScript language itself with built-in grammatical meanings. Identifiers are the custom names programmers choose for variables, functions, parameters, and properties.',
      bn: 'কীওয়ার্ড হলো JavaScript ভাষার নিজস্ব সংরক্ষিত শব্দ যেগুলোর নির্দিষ্ট বিশেষ কাজ রয়েছে। আর আইডেন্টিফায়ার হলো প্রোগ্রামার নিজের কাজের জন্য ভেরিয়েবল, ফাংশন বা অবজেক্টের যে নাম দেন।',
    },
    explanation: {
      en: `Every programming language reserves a vocabulary of keywords—words such as const, let, var, if, else, for, while, function, return, try, catch, and class. Because the JavaScript parser relies on these words to understand program structure, you cannot reuse them as variable or function names.

When naming your own identifiers, JavaScript enforces four strict rules: (1) the first character must be a Unicode letter (a–z, A–Z), an underscore (_), or a dollar sign ($); (2) subsequent characters may also include digits (0–9); (3) spaces, hyphens (-), dots (.), and punctuation are forbidden; (4) identifiers are case-sensitive.

Beyond validity, good programmers prioritize clarity. Use descriptive camelCase names like totalScore or isLessonDone rather than cryptic abbreviations like x1 or tmp. Meaningful names turn your code into self-documenting logic.`,
      bn: `প্রতিটি প্রোগ্রামিং ভাষায় কিছু শব্দ আগে থেকেই নির্দিষ্ট কাজের জন্য সংরক্ষিত থাকে—এগুলোকে Keywords বলে। যেমন: const, let, if, else, for, while, function, return, try, catch, class ইত্যাদি। পার্সার এই শব্দগুলো দেখে কোডের গঠন বোঝে, তাই এগুলোকে ভেরিয়েবল বা ফাংশনের নাম হিসেবে ব্যবহার করা যায় না।

নিজস্ব Identifier (নাম) দেওয়ার চারটি প্রধান নিয়ম রয়েছে: (১) নামের প্রথম অক্ষর অবশ্যই কোনো বর্ণ (a-z বা A-Z), আন্ডারস্কোর (_) অথবা ডলার চিহ্ন ($) হতে হবে; (২) প্রথম অক্ষরের পরে সংখ্যা (0-9) ব্যবহার করা যাবে, কিন্তু শুরুতে কখনোই সংখ্যা বসানো যাবে না; (৩) নামের ভেতর ফাঁকা জায়গা (space), হাইফেন (-) বা ডট (.) থাকা যাবে না; (৪) ছোট ও বড় হাতের অক্ষর আলাদা হিসেবে গণ্য হয়।

পেশাদার JavaScript কোডে camelCase রীতি ব্যবহৃত হয়—প্রথম শব্দটি ছোট হাতের এবং পরের প্রতিটি শব্দের প্রথম অক্ষর বড় হাতের (যেমন: studentName, maxRetryCount)। অর্থবহ নাম কোডকে সহজে পাঠযোগ্য ও বাগ-মুক্ত রাখে।`,
    },
    keyPoints: {
      en: [
        'Reserved Keywords Cannot Be Identifiers: Writing let return = 5; immediately fails with a SyntaxError.',
        'Valid Starting Characters: Letters (a-z, A-Z), underscore (_), or dollar sign ($) only.',
        'No Hyphens or Spaces: Use camelCase (firstName) instead of kebab-case (first-name, which JavaScript reads as subtraction!).',
        'Descriptive Naming: Choose names that describe what the data holds (userBalance, itemCount) instead of vague single letters.',
      ],
      bn: [
        'সংরক্ষিত শব্দ নিষিদ্ধ: let if = 10; লিখলে সাথে সাথে SyntaxError দেখা দেবে।',
        'শুরুর বৈধ অক্ষর: অক্ষর, _ অথবা $ দিয়ে শুরু করতে হবে; কখনো 0-9 দিয়ে নয়।',
        'হাইফেন বনাম বিয়োগ: JavaScript-এ user-age মানে user থেকে age বিয়োগ বোঝায়, তাই নামের মাঝে হাইফেন দেওয়া যায় না।',
        'অর্থবহ নাম: a, b, x লেখার চেয়ে totalMarks, isLoggedIn লেখা অনেক বেশি স্পষ্ট ও পেশাদার।',
      ],
    },
    commonMistakes: {
      en: [
        'Starting a variable name with a number (e.g., 1stUser or 2ndScore).',
        'Using hyphens in variable names (e.g., max-price), which JavaScript parses as subtraction.',
        'Accidentally using reserved keywords like class, new, switch, or default as variable names.',
      ],
      bn: [
        'সংখ্যা দিয়ে নাম শুরু করা (যেমন 1stPlace বা 2ndValue)।',
        'নামের মাঝে হাইফেন (-) বা স্পেস ব্যবহার করা (যেমন total-cost)।',
        'class, default, function বা return-এর মতো কীওয়ার্ডকে ভেরিয়েবলের নাম হিসেবে ব্যবহার করা।',
      ],
    },
    realWorldUse: {
      en: 'Consistent identifier naming makes large codebases predictable—functions read like verbs (calculateTotal, fetchProfile) and booleans read like questions (isValid, hasPermission).',
      bn: 'বড় সফটওয়্যারে ফাংশনের নাম ক্রিয়াপদ (calculateSum, validateEmail) ও বুলিয়ান ভেরিয়েবল প্রশ্নবোধক (isReady, hasAccess) রাখলে পুরো প্রজেক্ট বোঝা অত্যন্ত সহজ হয়।',
    },
    syntax: `let studentName = "Amina"; // valid camelCase identifier
const _maxRetries = 3;   // valid starting with _
const $price = 120;      // valid starting with $
const MAX_TIMEOUT = 2500; // convention for fixed configuration constants
// let 1stPlace = "No";  // INVALID: starts with digit
// let return = 5;       // INVALID: reserved keyword`,
    examples: [
      {
        title: { en: 'Valid vs Invalid Identifiers', bn: 'বৈধ বনাম অবৈধ আইডেন্টিফায়ার' },
        code: `const userAge = 20;
const item_count = 4;
const $discount = 15;
console.log(userAge, item_count, $discount);`,
        explanation: {
          en: 'All three are syntactically legal identifiers, while camelCase (userAge) is the standard convention across JavaScript codebases.',
          bn: 'এখানে তিনটি নামই সিনট্যাক্স অনুযায়ী বৈধ, তবে আধুনিক JavaScript-এ camelCase (userAge) অনুসরণ করা হয়।',
        },
      },
      {
        title: { en: 'Self-Documenting Variable Names', bn: 'অর্থবহ নামকরণের উদাহরণ' },
        code: `const itemPrice = 250;
const quantity = 3;
const totalCost = itemPrice * quantity;
console.log("Total:", totalCost);`,
        explanation: {
          en: 'Anyone reading totalCost = itemPrice * quantity immediately understands the business logic without needing comments.',
          bn: 'ভালো আইডেন্টিফায়ার নাম দিলে আলাদা কমেন্ট ছাড়াই কোডের উদ্দেশ্য পরিষ্কারভাবে বোঝা যায়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'Which identifier declaration causes a SyntaxError?', bn: 'কোন ডিক্লারেশনটি SyntaxError তৈরি করবে?' },
      code: `const _count = 1;
const $total = 2;
const 2ndValue = 3;`,
      options: ['const 2ndValue = 3;', 'const _count = 1;', 'const $total = 2;', 'None of them'],
      correctIndex: 0,
      explanation: {
        en: 'Identifiers cannot start with a digit (2), so 2ndValue triggers a SyntaxError.',
        bn: 'আইডেন্টিফায়ার সংখ্যা (2) দিয়ে শুরু হতে পারে না, তাই 2ndValue দিলে SyntaxError হবে।',
      },
    },
    guidedPractice: {
      title: { en: 'Choose Clean camelCase Identifiers', bn: 'সঠিক camelCase নাম ব্যবহার করুন' },
      instructions: {
        en: 'Declare two variables using camelCase: firstName and lessonsCompleted, and log them.',
        bn: 'camelCase অনুসরণ করে firstName এবং lessonsCompleted নামে দুটি ভেরিয়েবল লিখে প্রিন্ট করুন।',
      },
      starterCode: `const firstName = "Tariq";\nlet lessonsCompleted = 3;\nconsole.log(firstName, lessonsCompleted);`,
      solutionHint: {
        en: 'Capitalize the first letter of each subsequent word in camelCase.',
        bn: 'প্রথম শব্দ ছোট হাতের এবং পরবর্তী প্রতিটি শব্দের প্রথম অক্ষর বড় হাতের লিখুন।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which of the following is a valid JavaScript identifier?',
          bn: 'নিচের কোনটি JavaScript-এ বৈধ আইডেন্টিফায়ার?',
        },
        options: {
          en: ['_totalAmount', 'total-amount', '2total', 'function'],
          bn: ['_totalAmount', 'total-amount', '2total', 'function'],
        },
        correctIndex: 0,
        explanation: {
          en: '_totalAmount starts with an underscore and contains only valid characters. Hyphens, leading digits, and reserved keywords are disallowed.',
          bn: '_totalAmount আন্ডারস্কোর দিয়ে শুরু হয়েছে এবং এতে কোনো অবৈধ চিহ্ন বা সংরক্ষিত কীওয়ার্ড নেই।',
        },
      },
    ],
  },
};
