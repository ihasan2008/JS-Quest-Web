export const INPUT_OUTPUT_LESSONS = {
  'input-console': {
    objectives: {
      en: [
        'Understand console/standard input (stdin) as a fundamental software stream.',
        'Distinguish Node.js terminal input (readline / process.stdin) from browser JavaScript.',
        'Sanitize and parse raw console strings cleanly into typed values.',
      ],
      bn: [
        'কনসোল বা স্ট্যান্ডার্ড ইনপুট (stdin) স্ট্রিম সম্পর্কে মৌলিক ধারণা লাভ করা।',
        'Node.js কনসোল ইনপুট (readline) এবং ব্রাউজার JavaScript-এর পার্থক্য বোঝা।',
        'টার্মিনাল থেকে আসা কাঁচা টেক্সটকে পরিষ্কার করে সঠিক টাইপে রূপান্তর করা।',
      ],
    },
    concept: {
      en: 'Console Input reads character streams typed interactively in a terminal or piped from another command through standard input (stdin).',
      bn: 'কনসোল ইনপুট হলো টার্মিনাল বা কমান্ড লাইনে ব্যবহারকারীর টাইপ করা অথবা পাইপ করা তথ্য স্ট্যান্ডার্ড ইনপুট (stdin) স্ট্রিমের মাধ্যমে প্রোগ্রামে গ্রহণ করার পদ্ধতি।',
    },
    explanation: {
      en: `In classical terminal programs—like C’s scanf(), Python’s input(), or competitive programming judges—a program pauses and waits for text arriving on standard input (stdin). Whenever the user presses Enter, a line of text (ending with a newline character \\n) is delivered to the program.

In JavaScript, console input depends heavily on the runtime environment. Node.js runs directly on your operating system, so it provides process.stdin and the built-in node:readline/promises module to await interactive terminal questions cleanly.

Browser JavaScript, by contrast, runs inside a webpage sandbox and has no OS terminal stdin stream. Instead, web apps capture interactive input through HTML form controls or simulated test runners—making it great practice to write pure parsing functions (like parseInput(rawLine)) that work identically regardless of where the string originated!`,
      bn: `টার্মিনালভিত্তিক প্রোগ্রামে (যেমন C-এর scanf বা Python-এর input()) প্রোগ্রামটি স্ট্যান্ডার্ড ইনপুট (stdin) থেকে টেক্সট আসার জন্য অপেক্ষা করে। ব্যবহারকারী কীবোর্ডে লিখে Enter চাপলে সেই লাইনটি (শেষে \\n নিউলাইনসহ) প্রোগ্রামের ভেতরে আসে।

JavaScript-এ কনসোল ইনপুট নির্ভর করে কোডটি কোন রানটাইমে চলছে তার ওপর। Node.js যেহেতু সরাসরি অপারেটিং সিস্টেমে চলে, তাই এতে process.stdin ও বিল্ট-ইন readline মডিউল ব্যবহার করে টার্মিনাল থেকে ইনপুট নেওয়া যায়।

অন্যদিকে ব্রাউজার JavaScript ওয়েব পেজের নিরাপদ স্যান্ডবক্সে চলে এবং সেখানে OS টার্মিনালের stdin নেই। তাই যেকোনো ইনপুট টেক্সটকে প্রসেস করার মূল লজিক একটি আলাদা ফাংশনে (যেমন parseInput(rawLine)) রাখলে তা Node.js, ব্রাউজার ও মোবাইল অ্যাপ—সব জায়গাতেই একইভাবে কাজ করবে।`,
    },
    keyPoints: {
      en: [
        'Always Trim Raw Lines: Terminal lines often carry trailing \\n or \\r\\n characters—call .trim() first.',
        'stdin Always Arrives as Text: Convert numeric lines explicitly with Number(line.trim()).',
        'Splitting Multi-Value Lines: Use line.trim().split(/\\s+/) to parse space-separated numbers on one line.',
        'Separate Parsing from I/O: Keep business logic in pure functions so it runs anywhere (Browser, Worker, Node.js).',
      ],
      bn: [
        'সবসময় .trim() করুন: টার্মিনাল ইনপুটের শেষে অদৃশ্য \\n বা স্পেস থাকে; আগে .trim() চালানো জরুরি।',
        'ইনপুট সর্বদা স্ট্রিং: সংখ্যা হিসাবের আগে অবশ্যই Number() বা parseInt() দিয়ে রূপান্তর করুন।',
        'এক লাইনে একাধিক মান: স্পেস দিয়ে আলাদা করা ইনপুট নিতে .trim().split(/\\s+/) ব্যবহার করুন।',
        'লজিক আলাদা রাখুন: পার্সিং ও সমাধানের কোড পিওর ফাংশনে রাখলে ব্রাউজার ও Node.js উভয় জায়গায় চালানো যায়।',
      ],
    },
    commonMistakes: {
      en: [
        'Trying to import "node:readline" inside browser client code (browsers do not provide Node core modules).',
        'Forgetting .trim() before comparing an input string (e.g., "yes\\n" === "yes" is false!).',
        'Forgetting rl.close() in Node.js readline scripts, leaving the terminal process hanging open forever.',
      ],
      bn: [
        'ব্রাউজারের ভেতর Node.js-এর readline মডিউল চালানোর চেষ্টা করা।',
        '.trim() না করেই ইনপুট স্ট্রিং তুলনা করা ("yes\\n" === "yes" ফলাফল false দেয়!)।',
        'Node.js-এ readline ব্যবহার শেষে rl.close() না করায় প্রোগ্রাম শেষ না হয়ে আটকে থাকা।',
      ],
    },
    realWorldUse: {
      en: 'Interactive CLI setup wizards (npm init), automated grading harnesses reading stdin, and terminal utility scripts.',
      bn: 'কমান্ড-লাইন সেটআপ উইজার্ড (npm init), অনলাইন জাজ ইনপুট রিডার এবং সার্ভার টার্মিনাল স্ক্রিপ্টে কনসোল ইনপুট ব্যবহৃত হয়।',
    },
    runtimeNote: {
      en: 'Node.js supports true terminal input via process.stdin and the built-in readline module. Browser JavaScript does NOT have access to OS stdin; browsers receive interactive input via DOM forms or prompt().',
      bn: 'Node.js-এ process.stdin এবং readline মডিউল দিয়ে টার্মিনাল ইনপুট নেওয়া যায়। ব্রাউজার JavaScript-এ OS stdin থাকে না; ব্রাউজারে ফর্ম ইনপুট বা prompt() ব্যবহৃত হয়।',
    },
    syntax: `// Node.js (terminal runtime only):
import readline from 'node:readline/promises';
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const answer = await rl.question('Enter name: ');
rl.close();`,
    examples: [
      {
        title: { en: 'Simulated Input Handler Function', bn: 'ফাংশনের মাধ্যমে ইনপুট প্রক্রিয়াকরণ' },
        code: `function processConsoleInput(rawLine) {
  const trimmed = rawLine.trim();
  return "Received: " + trimmed;
}
console.log(processConsoleInput("  JS Quest  "));`,
        explanation: {
          en: 'Trimming whitespace from raw console input prevents trailing newline issues.',
          bn: 'ইনপুট থেকে অতিরিক্ত স্পেস বা নিউলাইন সরাতে .trim() ব্যবহার করা হয়।',
        },
      },
      {
        title: { en: 'Parsing Space-Separated Numbers from a Line', bn: 'এক লাইনের একাধিক সংখ্যা পার্স করা' },
        code: `const rawLine = " 10   25  15 \\n";
const numbers = rawLine.trim().split(/\\s+/).map(Number);
console.log(numbers); // [10, 25, 15]`,
        explanation: {
          en: 'trim() cleans both ends, split(/\\s+/) splits across any whitespace gaps, and .map(Number) converts each token to a number.',
          bn: 'trim() দুপাশ পরিষ্কার করে, split(/\\s+/) মাঝের স্পেস ভেঙে দেয় এবং .map(Number) সবগুলোকে সংখ্যায় রূপান্তর করে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does processInput(" 42 ") return?', bn: 'processInput(" 42 ") কী রিটার্ন করবে?' },
      code: `function parseScore(raw) {
  return Number(raw.trim());
}
console.log(parseScore(" 42 ") + 8);`,
      options: ['50', '" 42 8"', 'NaN', '428'],
      correctIndex: 0,
      explanation: {
        en: 'trim() removes spaces leaving "42", Number("42") produces 42, and 42 + 8 equals 50.',
        bn: 'trim() স্পেস সরিয়ে "42" করে, Number() সেটিকে 42 বানায়, এবং 42 + 8 = 50।',
      },
    },
    guidedPractice: {
      title: { en: 'Parse Multi-Line Input Safely', bn: 'মাল্টি-লাইন ইনপুট পার্স করুন' },
      instructions: {
        en: 'Split a multi-line stdin string into clean non-empty lines and convert them to numbers.',
        bn: 'একাধিক লাইনের ইনপুট স্ট্রিং ভেঙে খালি লাইন বাদ দিয়ে সংখ্যায় রূপান্তর করুন।',
      },
      starterCode: `const stdinMock = "12\\n\\n 8 \\n20\\n";\nconst values = stdinMock\n  .split("\\n")\n  .map((line) => line.trim())\n  .filter((line) => line.length > 0)\n  .map(Number);\nconsole.log(values);`,
      solutionHint: {
        en: 'Produces [12, 8, 20] with empty lines cleanly filtered out.',
        bn: 'খালি লাইন বাদ পড়ে [12, 8, 20] আউটপুট আসবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which JavaScript runtime provides process.stdin and readline for terminal input?',
          bn: 'টার্মিনাল ইনপুটের জন্য কোন রানটাইমে process.stdin ও readline পাওয়া যায়?',
        },
        options: {
          en: ['Node.js', 'Browser DOM only', 'CSS Engine', 'Service Worker'],
          bn: ['Node.js', 'শুধুমাত্র ব্রাউজার DOM', 'CSS Engine', 'Service Worker'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Node.js exposes OS standard input via process.stdin and readline; browsers do not.',
          bn: 'Node.js অপারেটিং সিস্টেমের stdin ব্যবহার করতে পারে, ব্রাউজার পারে না।',
        },
      },
    ],
  },

  'input-reading-user': {
    objectives: {
      en: [
        'Validate, sanitize, trim, and convert human-entered input before computing.',
        'Handle null/undefined cancellations and non-numeric strings (NaN) safely.',
        'Compare legacy blocking window.prompt() against accessible web form inputs.',
      ],
      bn: [
        'ব্যবহারকারীর দেওয়া ইনপুট হিসাবের আগে trim, যাচাই ও নিরাপদভাবে রূপান্তর করা।',
        'বাতিল করা ইনপুট (null) এবং অ-সংখ্যাসূচক মান (NaN) সঠিকভাবে সামলানো।',
        'পুরোনো prompt() বনাম আধুনিক ওয়েব ফর্ম ইনপুটের পার্থক্য জানা।',
      ],
    },
    concept: {
      en: 'Reading User Input means accepting untrusted external entries from people, normalizing whitespace/casing, and validating type and bounds before running business logic.',
      bn: 'ব্যবহারকারীর ইনপুট পড়া মানে মানুষের কাছ থেকে আসা তথ্য গ্রহণ করে সেটির অতিরিক্ত স্পেস ও ভুল টাইপ যাচাই করে নিরাপদ আকারে রূপান্তর করা।',
    },
    explanation: {
      en: `Never trust raw user input blindly! Humans accidentally type leading spaces ("  50"), hit Cancel (yielding null), leave fields blank (""), or type letters where a number is expected ("twenty"). If you pass raw unvalidated text straight into math or array indexing, bugs and NaN values spread through your entire app.

A rock-solid input pipeline follows three steps:
1. Normalize: Guard against null/undefined using String(input ?? ""), then call .trim() (and .toLowerCase() for case-insensitive commands).
2. Convert & Validate: Parse numbers with Number(clean) and reject empty strings (because Number("") is 0!) as well as NaN using Number.isNaN().
3. Enforce Domain Rules: Check ranges (e.g., age >= 1 && age <= 120, or finite positive numbers with Number.isFinite()).

In web browsers, window.prompt() freezes the entire page thread and is often blocked inside iframes—so modern apps collect input asynchronously via HTML/React controlled form inputs.`,
      bn: `মানুষের দেওয়া ইনপুটকে কখনোই যাচাই ছাড়া বিশ্বাস করা উচিত নয়! ব্যবহারকারীরা ভুল করে নামের আগে-পরে স্পেস ("  50") দিতে পারেন, খালি রেখে সাবমিট করতে পারেন (""), ক্যানসেল চাপলে null আসতে পারে, কিংবা সংখ্যার ঘরে অক্ষর ("abc") লিখতে পারেন।

নির্ভরযোগ্য ইনপুট প্রক্রিয়াকরণের ৩টি ধাপ রয়েছে:
১. নরম্যালাইজ: String(input ?? "").trim() দিয়ে খালি/নাল নিরাপত্তা এবং স্পেস পরিষ্কার করা।
২. রূপান্তর ও যাচাই: খালি স্ট্রিং হলেই Number("") থেকে 0 হয়ে যায়—তাই আগে clean === "" পরীক্ষা করে তারপর Number(clean) ও Number.isNaN() যাচাই করুন।
৩. সীমা পরীক্ষা: বয়স বা নম্বর নির্দিষ্ট বৈধ সীমার ভেতর (যেমন > 0) আছে কিনা নিশ্চিত করা।

আধুনিক ওয়েব ব্রাউজারে window.prompt() পুরো পেজ আটকে দেয় এবং আইফ্রেমে কাজ করে না বলে ফর্ম ইনপুট ফিল্ডই ব্যবহার করা হয়।`,
    },
    keyPoints: {
      en: [
        'Empty String Trap: Number("") and Number("   ") evaluate to 0, NOT NaN! Always reject clean === "" first.',
        'Check Number.isFinite(): Guards against both NaN and Infinity.',
        'Provide Friendly Fallbacks or Clear Error Messages: Never silently compute with NaN.',
        'Avoid Blocking Dialogs: Prefer form inputs over window.prompt() in modern web/Android UIs.',
      ],
      bn: [
        'খালি স্ট্রিং ফাঁদ: Number("") বা Number("   ") থেকে NaN নয় বরং 0 আসে! তাই আগে clean === "" চেক করুন।',
        'Number.isFinite(): এটি একই সাথে NaN এবং Infinity—দুটোই আটকে দেয়।',
        'পরিষ্কার ফিডব্যাক: ভুল ইনপুট দিলে হিসাব না করে স্পষ্ট নির্দেশনা বা নিরাপদ ডিফল্ট দিন।',
        'ফর্ম ইনপুট সেরা: window.prompt()-এর বদলে HTML/React ইনপুট ব্যবহার করুন।',
      ],
    },
    commonMistakes: {
      en: [
        'Checking only Number.isNaN(Number(input)) and letting "" sneak through as 0.',
        'Calling input.trim() when input might be null (throws TypeError: Cannot read properties of null).',
        'Comparing global isNaN("hello") vs Number.isNaN() without remembering coercion differences.',
      ],
      bn: [
        'আগে খালি স্ট্রিং চেক না করেই Number(input) করা (এতে "" হয়ে যায় 0)।',
        'input null হতে পারে জেনেও সরাসরি input.trim() কল করা।',
        'পাসওয়ার্ড বা নামের মতো টেক্সটে .trim() না করে অযথা স্পেস রেখে দেওয়া।',
      ],
    },
    realWorldUse: {
      en: 'Login forms, calculator inputs, search boxes, checkout quantities, and quiz answer validation.',
      bn: 'লগইন ফর্ম, ক্যালকুলেটর ইনপুট, সার্চ বার, পণ্যের পরিমাণ যাচাই এবং কুইজ উত্তর গ্রহণে এটি ব্যবহৃত হয়।',
    },
    runtimeNote: {
      en: 'Browser JavaScript provides window.prompt(), though modern web apps prefer accessible HTML/React form inputs because prompt() blocks the browser thread and is often restricted inside iframes.',
      bn: 'ব্রাউজারে window.prompt() থাকলেও আধুনিক ওয়েব অ্যাপে ইনপুট ফিল্ড ব্যবহার করা হয়, কারণ prompt() পেজের কাজ আটকে দেয়।',
    },
    syntax: `function readPositiveNumber(rawInput) {
  if (rawInput === null) return null;
  const parsed = Number(rawInput.trim());
  if (Number.isNaN(parsed) || parsed <= 0) return null;
  return parsed;
}`,
    examples: [
      {
        title: { en: 'Safe Input Validation', bn: 'নিরাপদ ইনপুট যাচাই' },
        code: `function sanitizeName(input) {
  const clean = String(input ?? "").trim();
  return clean.length > 0 ? clean : "Guest";
}
console.log(sanitizeName("   ")); // "Guest"`,
        explanation: {
          en: 'Nullish coalescing (??) and .trim() guarantee a clean fallback when a user submits whitespace.',
          bn: 'শুধুমাত্র ফাঁকা স্পেস দিলে ?? ও .trim() নিরাপদে "Guest" মান দেয়।',
        },
      },
      {
        title: { en: 'Strict Numeric Input Validator', bn: 'কঠোর সংখ্যা ইনপুট যাচাইকারী' },
        code: `function parseValidAge(raw) {
  const text = String(raw ?? "").trim();
  if (text === "") return null; // avoid "" -> 0 bug
  const age = Number(text);
  return Number.isInteger(age) && age >= 1 && age <= 120 ? age : null;
}
console.log(parseValidAge(""), parseValidAge("21"), parseValidAge("abc")); // null 21 null`,
        explanation: {
          en: 'Rejecting empty strings first and checking Number.isInteger prevents "" -> 0 and decimal ages.',
          bn: 'প্রথমে খালি টেক্সট বাদ দেওয়ায় ""-এর জন্য 0 না এসে সঠিকভাবে null আসে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does sanitizeName("  Arafat ") return?', bn: 'sanitizeName("  Arafat ") কী রিটার্ন করবে?' },
      code: `function sanitizeName(input) {
  const clean = String(input ?? "").trim();
  return clean.length > 0 ? clean : "Guest";
}
console.log(sanitizeName("  Arafat "));`,
      options: ['Arafat', 'Guest', '  Arafat ', 'undefined'],
      correctIndex: 0,
      explanation: {
        en: 'trim() removes leading and trailing spaces, leaving "Arafat".',
        bn: 'trim() দুই পাশের স্পেস মুছে "Arafat" রিটার্ন করে।',
      },
    },
    guidedPractice: {
      title: { en: 'Validate Price Input', bn: 'মূল্য ইনপুট যাচাই করুন' },
      instructions: {
        en: 'Test parsePrice with " 99.50 ", "", and "free" to confirm only valid positive numbers pass.',
        bn: 'parsePrice ফাংশনটি " 99.50 ", "" এবং "free" দিয়ে পরীক্ষা করুন।',
      },
      starterCode: `function parsePrice(raw) {\n  const clean = String(raw ?? "").trim();\n  if (!clean) return null;\n  const n = Number(clean);\n  return Number.isFinite(n) && n > 0 ? n : null;\n}\nconsole.log(parsePrice(" 99.50 "), parsePrice(""), parsePrice("free"));`,
      solutionHint: {
        en: 'Outputs 99.5, null, and null.',
        bn: 'ফলাফল আসবে 99.5, null এবং null।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Why should user numeric input always be validated after calling Number(input)?',
          bn: 'Number(input) কল করার পর কেন ইনপুট যাচাই করা জরুরি?',
        },
        options: {
          en: ['Non-numeric text converts to NaN', 'Number() deletes variables', 'Strings cannot be trimmed', 'Booleans crash JavaScript'],
          bn: ['অ-সংখ্যাসূচক টেক্সট NaN হয়ে যায়', 'Number() ভেরিয়েবল মুছে দেয়', 'স্ট্রিং trim করা যায় না', 'বুলিয়ান ক্র্যাশ করে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'If a user types letters, Number("abc") evaluates to NaN, which must be caught with Number.isNaN().',
          bn: 'ব্যবহারকারী অক্ষর টাইপ করলে Number("abc") থেকে NaN আসে, যা যাচাই না করলে হিসাব নষ্ট হয়।',
        },
      },
    ],
  },

  'input-file': {
    objectives: {
      en: [
        'Understand how programs load persistent text, JSON, and CSV data from files.',
        'Compare Browser sandboxed file reading (<input type="file"> + file.text()) against Node.js fs/promises.',
        'Parse structured file formats (JSON and CSV) safely with error handling.',
      ],
      bn: [
        'ফাইল থেকে টেক্সট, JSON ও CSV ডাটা পড়ার পদ্ধতি বোঝা।',
        'ব্রাউজারের নিরাপদ File API বনাম Node.js fs/promises-এর পার্থক্য জানা।',
        'এরর হ্যান্ডলিংসহ JSON ও CSV ফাইল ডাটা পার্স করা।',
      ],
    },
    concept: {
      en: 'File Input enables applications to read stored text, configuration, CSV spreadsheets, JSON backups, or binary assets into memory.',
      bn: 'ফাইল ইনপুট সফটওয়্যারকে স্টোরেজে সংরক্ষিত টেক্সট, JSON ব্যাকআপ, CSV বা বাইনারি ফাইল থেকে ডাটা পড়ে মেমোরিতে আনার সুবিধা দেয়।',
    },
    explanation: {
      en: `Reading from disk or flash storage is orders of magnitude slower than reading from RAM, so file input in JavaScript is almost always asynchronous (Promise-based) using async/await so the UI does not freeze while waiting.

Because web browsers run untrusted websites from across the internet, browser JavaScript CANNOT silently read arbitrary paths from your hard drive. Instead, the user must explicitly choose a file through <input type="file"> or drag-and-drop, which yields a File object; calling await file.text() reads its contents cleanly.

In server-side Node.js, scripts have direct filesystem access via import fs from "node:fs/promises" and await fs.readFile("data.json", "utf8"). Regardless of runtime, always wrap JSON.parse() in try...catch in case the uploaded file is corrupted.`,
      bn: `RAM-এর তুলনায় ডিস্ক থেকে ফাইল পড়া অনেক ধীরগতির কাজ হওয়ায় JavaScript-এ ফাইল ইনপুট সাধারণত অ্যাসিনক্রোনাস (async/await) পদ্ধতিতে করা হয়, যাতে ফাইল পড়ার সময় ইউজার ইন্টারফেস আটকে না যায়।

নিরাপত্তার কারণে ওয়েব ব্রাউজারের JavaScript নিজে থেকে আপনার কম্পিউটার বা ফোনের কোনো ফোল্ডারের ফাইল পড়তে পারে না। ব্যবহারকারীকে <input type="file"> বা ড্র্যাগ-অ্যান্ড-ড্রপের মাধ্যমে ফাইলটি বেছে দিতে হয়; এরপর await file.text() দিয়ে টেক্সট পড়া যায়।

অন্যদিকে Node.js সার্ভারে সরাসরি fs.promises.readFile() দিয়ে ডিস্কের ফাইল পড়া যায়। ফাইল পড়ার পর টেক্সটকে অবজেক্টে রূপান্তর করতে JSON.parse() ব্যবহার করা হয় এবং নষ্ট ফাইল সামলাতে try...catch রাখা আবশ্যক।`,
    },
    keyPoints: {
      en: [
        'Asynchronous I/O: Use await file.text() in browsers or await fs.readFile() in Node.js.',
        'Sandbox Protection: Browsers require explicit user selection via file picker or File System Access API.',
        'Safe Parsing: Always guard JSON.parse(fileText) inside try...catch.',
        'Validate Schema: Check that imported JSON actually contains expected fields (e.g. Array.isArray(data.notes)).',
      ],
      bn: [
        'অ্যাসিনক্রোনাস প্রক্রিয়া: ব্রাউজারে await file.text() এবং Node.js-এ await fs.readFile() ব্যবহৃত হয়।',
        'ব্রাউজার নিরাপত্তা: ব্যবহারকারী নির্বাচন না করলে ব্রাউজার কোনো লোকাল ফাইল পড়তে দেয় না।',
        'নিরাপদ পার্সিং: ভুল ফাইল আপলোড করলে ক্র্যাশ আটকাতে try...catch-এ JSON.parse() রাখুন।',
        'স্ট্রাকচার যাচাই: JSON পার্স করার পর কাঙ্ক্ষিত প্রপার্টিগুলো ঠিক আছে কিনা পরীক্ষা করুন।',
      ],
    },
    commonMistakes: {
      en: [
        'Trying to pass a Windows/Mac path like "C:\\data.json" into browser fetch() or fs.readFile().',
        'Forgetting await before file.text() and trying to JSON.parse() a Promise object instead of text.',
        'Crashing the app with unhandled JSON.parse() when a user uploads a non-JSON file.',
      ],
      bn: [
        'ব্রাউজার কোডে সরাসরি হার্ডড্রাইভের পাথ ("C:\\file.json") দিয়ে ফাইল পড়ার চেষ্টা করা।',
        'file.text()-এর আগে await না দিয়ে Promise অবজেক্ট পার্স করতে যাওয়া।',
        'ভুল ফরম্যাটের ফাইলে try...catch ছাড়া JSON.parse() চালানো।',
      ],
    },
    realWorldUse: {
      en: 'Importing JSON progress backups (like JS Quest’s Import Backup feature), loading CSV spreadsheets, and reading config files in Node.js build tools.',
      bn: 'অ্যাপের JSON ব্যাকআপ রিস্টোর করা (যেমন JS Quest-এ), CSV স্প্রেডশিট আপলোড এবং Node.js-এ কনফিগ ফাইল পড়তে ফাইল ইনপুট ব্যবহৃত হয়।',
    },
    runtimeNote: {
      en: 'Browser JavaScript CANNOT read arbitrary files from your hard drive for security reasons; the user must explicitly choose a file using <input type="file"> (read via file.text() or FileReader). Node.js can read disk paths directly using fs.promises.readFile().',
      bn: 'নিরাপত্তার কারণে ব্রাউজার JavaScript নিজে থেকে আপনার হার্ডড্রাইভের ফাইল পড়তে পারে না; ব্যবহারকারীকে <input type="file"> দিয়ে ফাইল বেছে দিতে হয়। অন্যদিকে Node.js সরাসরি fs.promises.readFile() দিয়ে ফাইল পড়তে পারে।',
    },
    syntax: `// Browser File API (from an <input type="file"> change event):
async function readSelectedFile(file) {
  const text = await file.text();
  return JSON.parse(text);
}`,
    examples: [
      {
        title: { en: 'Parsing JSON File Text', bn: 'ফাইলের JSON টেক্সট পার্স করা' },
        code: `const rawFileText = '{"lesson":"File Input","completed":true}';
const data = JSON.parse(rawFileText);
console.log(data.lesson); // "File Input"`,
        explanation: {
          en: 'Once text is read from a file, JSON.parse converts structured JSON text into a JavaScript object.',
          bn: 'ফাইল থেকে টেক্সট পড়ার পর JSON.parse দিয়ে সেটিকে JavaScript অবজেক্টে রূপান্তর করা হয়।',
        },
      },
      {
        title: { en: 'Parsing Simple CSV File Rows', bn: 'CSV ফাইলের সারি পার্স করা' },
        code: `const csvText = "name,xp\\nAmina,120\\nRafi,95";
const rows = csvText.trim().split("\\n").slice(1).map((line) => {
  const [name, xp] = line.split(",");
  return { name, xp: Number(xp) };
});
console.log(rows);`,
        explanation: {
          en: 'Splitting by newline, skipping the CSV header row with .slice(1), and splitting columns by comma extracts clean records.',
          bn: 'নিউলাইন দিয়ে সারি ভেঙে, প্রথম হেডার সারি .slice(1) দিয়ে বাদ দিয়ে এবং কমা দিয়ে কলাম আলাদা করে অবজেক্ট অ্যারে তৈরি করা হয়েছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does safeJsonImport("not json") return?', bn: 'safeJsonImport("not json") কী রিটার্ন করবে?' },
      code: `function safeJsonImport(text) {
  try {
    return JSON.parse(text);
  } catch {
    return { error: "Invalid file" };
  }
}
console.log(safeJsonImport("not json").error);`,
      options: ['Invalid file', 'undefined', 'SyntaxError', 'null'],
      correctIndex: 0,
      explanation: {
        en: 'Malformed JSON triggers catch, returning { error: "Invalid file" } safely.',
        bn: 'ভুল JSON হওয়ায় catch ব্লক থেকে { error: "Invalid file" } রিটার্ন হবে।',
      },
    },
    guidedPractice: {
      title: { en: 'Validate Imported Backup JSON', bn: 'ইমপোর্ট করা ব্যাকআপ JSON যাচাই করুন' },
      instructions: {
        en: 'Parse jsonStr safely and verify it has a numeric xp field and array notes field.',
        bn: 'jsonStr পার্স করে যাচাই করুন এতে সংখ্যা xp এবং অ্যারে notes আছে কিনা।',
      },
      starterCode: `const jsonStr = '{"xp": 240, "notes": ["Loops", "Arrays"]}';\nconst parsed = JSON.parse(jsonStr);\nconst isValid = typeof parsed.xp === "number" && Array.isArray(parsed.notes);\nconsole.log("Valid backup:", isValid, "XP:", parsed.xp);`,
      solutionHint: {
        en: 'Logs "Valid backup: true XP: 240".',
        bn: '"Valid backup: true XP: 240" প্রিন্ট হবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'How does Browser JavaScript safely obtain access to a local file?',
          bn: 'ব্রাউজার JavaScript কীভাবে নিরাপদভাবে লোকাল ফাইল পড়ার অনুমতি পায়?',
        },
        options: {
          en: ['Only when the user selects a file via File input / picker', 'Using Node.js fs.readFileSync directly', 'By scanning C:/ automatically', 'Through CSS @import'],
          bn: ['ব্যবহারকারী নিজে ফাইল পিকার বা <input type="file"> দিয়ে নির্বাচন করলে', 'সরাসরি Node.js fs ব্যবহার করে', 'স্বয়ংক্রিয়ভাবে ডিস্ক স্ক্যান করে', 'CSS দিয়ে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Browsers enforce sandboxing: users must explicitly grant access to a file via a file input or File System Access picker.',
          bn: 'ব্রাউজার স্যান্ডবক্স নিরাপত্তার কারণে ব্যবহারকারী ফাইল নির্বাচন না করা পর্যন্ত কোনো লোকাল ফাইল পড়া যায় না।',
        },
      },
    ],
  },

  'input-cli-args': {
    objectives: {
      en: [
        'Understand how command-line arguments pass configuration and flags when launching a program.',
        'Parse Node.js process.argv.slice(2) cleanly into flags and key=value options.',
        'Compare CLI arguments in Node.js with URLSearchParams query strings in browser web apps.',
      ],
      bn: [
        'প্রোগ্রাম চালুর সময় কমান্ড লাইন আর্গুমেন্ট কীভাবে কনফিগারেশন পাঠায় তা বোঝা।',
        'Node.js-এর process.argv.slice(2) থেকে ফ্ল্যাগ ও মান পার্স করা।',
        'Node.js-এর CLI আর্গুমেন্ট ও ব্রাউজারের URLSearchParams-এর তুলনা জানা।',
      ],
    },
    concept: {
      en: 'Command Line Arguments are non-interactive parameters and option flags supplied directly after a command when launching a CLI program.',
      bn: 'কমান্ড লাইন আর্গুমেন্ট হলো টার্মিনাল থেকে কোনো প্রোগ্রাম চালু করার সময় কমান্ডের সাথেই পাঠিয়ে দেওয়া অতিরিক্ত অপশন বা কনফিগারেশন।',
    },
    explanation: {
      en: `Command-line tools like git, npm, or build scripts must run rapidly inside automated pipelines without stopping to ask interactive questions. Command Line Arguments solve this by passing configuration straight into the launch command—for example: node export.js --format=json --verbose.

In Node.js, process.argv is an array of strings representing the full command: index 0 is the path to the node binary, index 1 is the path to your JavaScript file, and index 2 onward (process.argv.slice(2)) are the actual arguments passed by the user.

Because browser JavaScript runs inside a webpage rather than a terminal, process.argv does not exist in browsers (accessing process throws ReferenceError in browsers!). The browser equivalent for launch parameters is URL query strings (like ?lang=bn&tier=2), parsed cleanly via new URLSearchParams(window.location.search).`,
      bn: `git, npm বা বিল্ড স্ক্রিপ্টের মতো কমান্ড-লাইন টুলগুলোকে বারবার প্রশ্ন করে থামানো যায় না; তাই প্রোগ্রাম চালু করার সময়ই পাশে অপশন লিখে দেওয়া হয়—যেমন node export.js --format=json --verbose। এগুলোই কমান্ড লাইন আর্গুমেন্ট।

Node.js-এ এই আর্গুমেন্টগুলো process.argv অ্যারেতে আসে: ইনডেক্স 0 হলো node প্রোগ্রামের পাথ, ইনডেক্স 1 হলো আপনার ফাইলের পাথ, আর ইনডেক্স 2 থেকে পরের অংশ (process.argv.slice(2)) হলো ব্যবহারকারীর পাঠানো আসল আর্গুমেন্ট।

ব্রাউজারে যেহেতু কোনো টার্মিনাল নেই, তাই ব্রাউজার JavaScript-এ process.argv থাকে না (লিখলে ReferenceError হয়)। ব্রাউজারে চালুর সময় প্যারামিটার পাঠানোর সমতুল্য মাধ্যম হলো URL কুয়েরি স্ট্রিং (?lang=bn&tier=2), যা URLSearchParams দিয়ে পড়া হয়।`,
    },
    keyPoints: {
      en: [
        'Skip First Two Items: Always use process.argv.slice(2) in Node.js to ignore the node binary and script path.',
        'Everything Is a String: Numeric CLI args like "5" arrive as strings—convert explicitly with Number().',
        'Flag Parsing Pattern: Distinguish boolean flags (--verbose) from key-value options (--limit=10).',
        'Browser Equivalent: Use new URLSearchParams(queryString) in web apps instead of process.argv.',
      ],
      bn: [
        'প্রথম দুটি বাদ দিন: Node.js-এ সবসময় process.argv.slice(2) ব্যবহার করুন।',
        'সব মানই স্ট্রিং: কমান্ড লাইনের সংখ্যাও টেক্সট হিসেবে আসে, তাই প্রয়োজনে Number() করুন।',
        'ফ্ল্যাগ পার্সিং: বুলিয়ান ফ্ল্যাগ (--verbose) ও key=value অপশন (--limit=10) আলাদাভাবে চেনা যায়।',
        'ব্রাউজারে বিকল্প: ওয়েব অ্যাপে URL কুয়েরি প্যারামিটার পড়তে URLSearchParams ব্যবহার করুন।',
      ],
    },
    commonMistakes: {
      en: [
        'Referencing process.argv inside browser React/DOM components (causes ReferenceError: process is not defined).',
        'Reading process.argv[0] expecting the first user argument (index 0 is the Node executable path!).',
        'Forgetting to handle missing optional arguments with sensible defaults.',
      ],
      bn: [
        'ব্রাউজারের কোডে process.argv ব্যবহারের চেষ্টা করা (ReferenceError দেয়)।',
        'process.argv[0]-তে প্রথম ইউজার আর্গুমেন্ট আছে মনে করা (আসলে [2]-তে থাকে)।',
        'ঐচ্ছিক আর্গুমেন্ট না দিলে ডিফল্ট মান সেট না করা।',
      ],
    },
    realWorldUse: {
      en: 'Build scripts (--prod, --watch), database migration CLIs, automation utilities in Node.js, and deep-link URL routing in web apps.',
      bn: 'বিল্ড স্ক্রিপ্ট (--prod, --watch), Node.js অটোমেশন টুল এবং ওয়েব অ্যাপের ডিপ-লিংক URL প্যারামিটার হ্যান্ডলিংয়ে এটি ব্যবহৃত হয়।',
    },
    runtimeNote: {
      en: 'Node.js exposes CLI arguments in process.argv (where index 0 is Node path, index 1 is script path, and index 2+ are user arguments). Browser JavaScript runs in a webpage and receives URL query parameters (window.location.search) instead of process.argv.',
      bn: 'Node.js-এ process.argv.slice(2) দিয়ে ইউজার আর্গুমেন্ট পাওয়া যায়। ব্রাউজারে process.argv নেই; এর বদলে ব্রাউজার URLSearchParams ব্যবহার করে URL কুয়েরি প্যারামিটার পড়ে।',
    },
    syntax: `// Node.js CLI example:
// Command: node app.js --mode=fast
const args = process.argv.slice(2);
console.log(args); // ["--mode=fast"]`,
    examples: [
      {
        title: { en: 'Parsing Flag Arguments', bn: 'ফ্ল্যাগ আর্গুমেন্ট পার্স করা' },
        code: `function hasFlag(args, flag) {
  return args.includes(flag);
}
console.log(hasFlag(["--verbose", "--dry-run"], "--verbose")); // true`,
        explanation: {
          en: 'Once arguments are in an array, standard array methods like .includes() inspect flags cleanly.',
          bn: 'আর্গুমেন্টগুলো অ্যারেতে থাকলে .includes() দিয়ে সহজেই ফ্ল্যাগ পরীক্ষা করা যায়।',
        },
      },
      {
        title: { en: 'Browser URLSearchParams Equivalent', bn: 'ব্রাউজারে URLSearchParams দিয়ে প্যারামিটার পড়া' },
        code: `const params = new URLSearchParams("?lang=bn&tier=2");
console.log("Lang:", params.get("lang"));
console.log("Tier:", Number(params.get("tier")));`,
        explanation: {
          en: 'URLSearchParams parses launch parameters in web URLs just like CLI parsers handle process.argv.',
          bn: 'URLSearchParams ঠিক CLI পার্সারের মতোই ওয়েব URL-এর কুয়েরি প্যারামিটারগুলোকে সহজ নামে বের করে আনে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does parseArgs(["node", "run.js", "--port=3000", "--debug"]) output?', bn: 'এই আর্গুমেন্ট পার্সারের আউটপুট কী হবে?' },
      code: `const mockArgv = ["node", "run.js", "--port=3000", "--debug"];
const userArgs = mockArgv.slice(2);
console.log(userArgs.length, userArgs[0]);`,
      options: ['2 --port=3000', '4 node', '3 run.js', '1 --debug'],
      correctIndex: 0,
      explanation: {
        en: 'slice(2) drops the executable and script path, leaving ["--port=3000", "--debug"] (length 2, first item "--port=3000").',
        bn: 'slice(2) প্রথম দুটি আইটেম বাদ দেয়, ফলে থাকে ২টি আর্গুমেন্ট এবং প্রথমটি "--port=3000"।',
      },
    },
    guidedPractice: {
      title: { en: 'Build a Key=Value CLI Option Parser', bn: 'Key=Value অপশন পার্সার তৈরি করুন' },
      instructions: {
        en: 'Parse "--mode=strict" and "--retries=3" from an args array into an object.',
        bn: 'একটি আর্গুমেন্ট অ্যারে থেকে "--mode=strict" ও "--retries=3" ভেঙে অবজেক্ট তৈরি করুন।',
      },
      starterCode: `function parseOptions(args) {\n  const opts = {};\n  for (const arg of args) {\n    if (arg.startsWith("--") && arg.includes("=")) {\n      const [k, v] = arg.slice(2).split("=");\n      opts[k] = v;\n    }\n  }\n  return opts;\n}\nconsole.log(parseOptions(["--mode=strict", "--retries=3"]));`,
      solutionHint: {
        en: 'Returns { mode: "strict", retries: "3" }.',
        bn: 'ফলাফল আসবে { mode: "strict", retries: "3" }।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'In Browser JavaScript, what is the closest equivalent to passing parameters into an app at launch?',
          bn: 'ব্রাউজার JavaScript-এ অ্যাপ চালুর সময় প্যারামিটার পাঠানোর সমতুল্য মাধ্যম কোনটি?',
        },
        options: {
          en: ['URL query parameters (URLSearchParams)', 'process.argv', 'scanf()', 'C:\\boot.ini'],
          bn: ['URL কুয়েরি প্যারামিটার (URLSearchParams)', 'process.argv', 'scanf()', 'C:\\boot.ini'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Browsers pass launch parameters via URL query strings (?topic=arrays), parsed with URLSearchParams.',
          bn: 'ব্রাউজারে URL-এর কুয়েরি স্ট্রিং (?topic=arrays) ও URLSearchParams ব্যবহৃত হয়।',
        },
      },
    ],
  },

  'input-gui': {
    objectives: {
      en: [
        'Understand event-driven Graphical User Interface (GUI) input programming.',
        'Capture clicks, live text typing, keyboard shortcuts, and form submissions via event listeners.',
        'Prevent default page reloads on form submit (event.preventDefault()) and keep handlers responsive.',
      ],
      bn: [
        'ইভেন্ট-চালিত গ্রাফিক্যাল ইউজার ইন্টারফেস (GUI) ইনপুট মডেল বোঝা।',
        'ইভেন্ট লিসেনারের মাধ্যমে ক্লিক, লাইভ টাইপিং, কীবোর্ড শর্টকাট ও ফর্ম সাবমিট ধরা।',
        'ফর্ম সাবমিটে পেজ রিলোড আটকাতে event.preventDefault()-এর ভূমিকা জানা।',
      ],
    },
    concept: {
      en: 'GUI Input collects user interactions—clicks, keystrokes, text changes, toggles, and touch gestures—as asynchronous events dispatched to registered handler functions.',
      bn: 'GUI ইনপুট হলো বাটন ক্লিক, টেক্সট বক্সে টাইপ, স্লাইডার বা টাচ জেসচারের মতো ইন্টারঅ্যাকশনগুলোকে ইভেন্ট লিসেনার ফাংশনের মাধ্যমে অ্যাসিনক্রোনাসভাবে গ্রহণ করা।',
    },
    explanation: {
      en: `Terminal programs wait in a straight line for one prompt at a time, whereas graphical interfaces (web apps and mobile apps) let users click ANY button, type in ANY box, or press shortcuts in ANY order. To handle this freedom, GUI frameworks use the Event-Driven model.

You attach event listeners—such as element.addEventListener("input", handler) in vanilla DOM or onClick / onChange props in React. Whenever an action happens, the browser constructs an Event object containing useful metadata like event.target.value (the current text inside an input) or event.key (which key was pressed) and invokes your handler.

Inside HTML <form> submit handlers, calling event.preventDefault() stops the browser’s default full-page reload so JavaScript can validate and process the input smoothly offline or via API.`,
      bn: `টার্মিনাল প্রোগ্রাম একসাথে একটি প্রশ্নের জন্য অপেক্ষা করে, কিন্তু গ্রাফিক্যাল ইন্টারফেসে (ওয়েব বা মোবাইল অ্যাপ) ব্যবহারকারী যেকোনো সময় যেকোনো বাটনে ক্লিক বা টেক্সট বক্সে টাইপ করতে পারেন। এই সুবিধা দিতে GUI অ্যাপ ইভেন্ট-ড্রিভেন (Event-Driven) মডেলে কাজ করে।

এতে বাটন বা ইনপুটের সাথে ইভেন্ট লিসেনার (যেমন DOM-এ addEventListener অথবা React-এ onClick, onChange) যুক্ত করা হয়। ব্যবহারকারী কাজটি করা মাত্রই ব্রাউজার একটি event অবজেক্ট পাঠায়—যার event.target.value-তে ইনপুট বক্সের বর্তমান লেখা বা event.key-তে চাপা কী-এর নাম পাওয়া যায়।

ফর্ম সাবমিট করার সময় ব্রাউজার যেন পুরো পেজ রিলোড করে না দেয়, সেজন্য হ্যান্ডলারে event.preventDefault() কল করা হয়।`,
    },
    keyPoints: {
      en: [
        'Event-Driven Loop: Never block the UI thread with busy while(true) loops—wait via event callbacks.',
        'event.target.value: Standard way to read text typed into an <input> or <textarea>.',
        'event.preventDefault(): Prevents full-page refresh inside form onSubmit handlers.',
        'Debouncing Live Search: Delay rapid typing filters slightly (e.g., 200ms) for smooth UI performance.',
      ],
      bn: [
        'ইভেন্ট-ড্রিভেন প্রবাহ: অসীম লুপ নয়, ইভেন্ট কলব্যাকের মাধ্যমে ইনপুটের সাড়া দিন।',
        'event.target.value: ইনপুট বক্সের বর্তমান টেক্সট পড়ার স্ট্যান্ডার্ড উপায়।',
        'event.preventDefault(): ফর্ম সাবমিটে অবাঞ্ছিত পেজ রিলোড বন্ধ করে।',
        'দ্রুত রেসপন্স: ইনপুট হ্যান্ডলারের ভেতরের লজিক সবসময় ছোট ও দ্রুত রাখুন।',
      ],
    },
    commonMistakes: {
      en: [
        'Calling the handler immediately when attaching it (onClick={handleSave()} instead of onClick={handleSave}).',
        'Forgetting event.preventDefault() on form submit, causing the page to reload and lose local state.',
        'Mutating DOM inputs without normalizing whitespace or validating bounds.',
      ],
      bn: [
        'ইভেন্ট লিসেনার বসানোর সময় ফাংশনের রেফারেন্স না দিয়ে () দিয়ে তখনই কল করে ফেলা।',
        'ফর্ম সাবমিট হ্যান্ডলারে event.preventDefault() দিতে ভুলে গিয়ে পেজ রিলোড হয়ে যাওয়া।',
        'ইনপুট ইভেন্টের ভেতর ভারী ব্লকিং কোড চালিয়ে UI হ্যাং করে ফেলা।',
      ],
    },
    realWorldUse: {
      en: 'Search bars, code editors, interactive forms, drag-and-drop boards, and touch buttons in web/Capacitor mobile apps.',
      bn: 'লাইভ সার্চ বক্স, কোড এডিটর, ফর্ম ভ্যালিডেশন এবং ওয়েব ও মোবাইল অ্যাপের যেকোনো বাটন ইন্টারঅ্যাকশনে GUI ইনপুট ব্যবহৃত হয়।',
    },
    runtimeNote: {
      en: 'Browser JavaScript handles GUI input natively through DOM events (addEventListener) or React handlers (onClick, onChange). Node.js has no built-in GUI.',
      bn: 'ব্রাউজার JavaScript-এ DOM ইভেন্ট বা React-এর onClick, onChange দিয়ে GUI ইনপুট নেওয়া হয়। Node.js-এ বিল্ট-ইন GUI নেই।',
    },
    syntax: `// Browser DOM / React event concept:
function handleInputChange(event) {
  const currentText = event.target.value;
  return currentText;
}`,
    examples: [
      {
        title: { en: 'Filtering Input Event Data', bn: 'ইনপুট ইভেন্ট ডাটা প্রক্রিয়াকরণ' },
        code: `function onSearchChange(value) {
  return value.trim().toLowerCase();
}
console.log(onSearchChange("  JavaScript ")); // "javascript"`,
        explanation: {
          en: 'GUI event handlers frequently normalize text right as the user types.',
          bn: 'ব্যবহারকারী টাইপ করার সাথে সাথেই ইনপুট টেক্সটকে নরম্যালাইজ করা হয়।',
        },
      },
      {
        title: { en: 'Simulating Event Object Handling', bn: 'ইভেন্ট অবজেক্ট হ্যান্ডলিং অনুকরণ' },
        code: `function handleKey(event) {
  if (event.key === "Enter" && event.ctrlKey) {
    return "RUN_CODE";
  }
  return "TYPE";
}
console.log(handleKey({ key: "Enter", ctrlKey: true })); // "RUN_CODE"`,
        explanation: {
          en: 'Keyboard event handlers inspect properties like .key and modifier flags (.ctrlKey) to trigger shortcuts cleanly.',
          bn: 'কীবোর্ড ইভেন্ট অবজেক্টের .key ও .ctrlKey দেখে শর্টকাট কমান্ড চেনা যায়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does handleSearchEvent({ target: { value: "  Loops  " } }) return?', bn: 'handleSearchEvent({ target: { value: "  Loops  " } }) কী রিটার্ন করবে?' },
      code: `function handleSearchEvent(e) {
  return e.target.value.trim().toLowerCase();
}
console.log(handleSearchEvent({ target: { value: "  Loops  " } }));`,
      options: ['loops', '  Loops  ', 'Loops', 'undefined'],
      correctIndex: 0,
      explanation: {
        en: 'Reads e.target.value ("  Loops  "), trims spaces, and converts to lowercase -> "loops".',
        bn: 'e.target.value পড়ে trim() ও toLowerCase() করায় "loops" রিটার্ন হয়।',
      },
    },
    guidedPractice: {
      title: { en: 'Build a Live Search Filter Handler', bn: 'লাইভ সার্চ ফিল্টার হ্যান্ডলার লিখুন' },
      instructions: {
        en: 'Filter topics array based on simulated GUI input value ignoring case and surrounding spaces.',
        bn: 'ইনপুট বক্সের লেখা অনুযায়ী কেস-ইনসেনসিটিভভাবে topics তালিকা ফিল্টার করুন।',
      },
      starterCode: `const topics = ["Variables", "Functions", "Arrays", "Debugging"];\nfunction onSearch(rawQuery) {\n  const q = rawQuery.trim().toLowerCase();\n  return topics.filter((t) => t.toLowerCase().includes(q));\n}\nconsole.log(onSearch("  fun "));`,
      solutionHint: {
        en: 'Matches ["Functions"].',
        bn: 'ফলাফলে ["Functions"] পাওয়া যাবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'How does Browser JavaScript typically respond to GUI button clicks or text changes?',
          bn: 'ব্রাউজার JavaScript সাধারণত কীভাবে বাটন ক্লিক বা টেক্সট পরিবর্তনে সাড়া দেয়?',
        },
        options: {
          en: ['Event listeners / handlers', 'Infinite while(true) polling', 'Command line arguments', 'Compiler flags'],
          bn: ['ইভেন্ট লিসেনার / হ্যান্ডলারের মাধ্যমে', 'while(true) লুপ চালিয়ে', 'কমান্ড লাইন আর্গুমেন্টে', 'কম্পাইলার ফ্ল্যাগে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'GUI applications react asynchronously to user events via registered event handlers.',
          bn: 'GUI অ্যাপ্লিকেশনগুলো নিবন্ধিত ইভেন্ট হ্যান্ডলারের মাধ্যমে ব্যবহারকারীর কাজে সাড়া দেয়।',
        },
      },
    ],
  },

  'input-database': {
    objectives: {
      en: [
        'Understand querying structured records from a persistent database as program input.',
        'Distinguish browser-local IndexedDB from server-side SQL/NoSQL databases.',
        'Look up records by primary key vs. filtered index scans and handle missing records gracefully.',
      ],
      bn: [
        'ডাটাবেস থেকে কুয়েরি করে স্ট্রাকচার্ড রেকর্ড পড়াকে ইনপুট হিসেবে বোঝা।',
        'ব্রাউজারের লোকাল IndexedDB ও সার্ভার ডাটাবেসের পার্থক্য জানা।',
        'প্রাইমারি কী ও ইনডেক্স দিয়ে দ্রুত রেকর্ড খোঁজা এবং না পেলে নিরাপদে সামলানো।',
      ],
    },
    concept: {
      en: 'Database Input fetches persisted, structured records across sessions using primary keys, indexes, or declarative queries.',
      bn: 'ডাটাবেস ইনপুট হলো অ্যাপ বন্ধ করার পরও টিকে থাকা স্ট্রাকচার্ড রেকর্ডগুলোকে প্রাইমারি কী, ইনডেক্স বা কুয়েরির মাধ্যমে প্রোগ্রামে ফিরিয়ে আনা।',
    },
    explanation: {
      en: `Variables in RAM vanish the instant you close a browser tab or restart a device. Databases store structured data persistently on disk and index records so software can look up a single item out of thousands in milliseconds without scanning an entire raw text file.

In web browsers and offline Android WebViews (Capacitor), IndexedDB is the built-in asynchronous NoSQL object database. Notice that reading from IndexedDB is asynchronous (await db.get('notes', id)) and returns undefined if no matching record exists—so always provide a fallback default!

On backend servers (Node.js), programs query relational databases (PostgreSQL, MySQL, SQLite) with parameterized SQL queries or document databases (MongoDB). Parameterizing queries prevents SQL injection vulnerabilities whenever user input enters a query filter.`,
      bn: `ট্যাব বা অ্যাপ বন্ধ করলেই RAM-এর ভেরিয়েবল মুছে যায়। কিন্তু ডাটাবেস তথ্যকে স্থায়ী স্টোরেজে সাজিয়ে রাখে এবং ইনডেক্স ব্যবহার করে হাজার হাজার রেকর্ডের মধ্য থেকে মুহূর্তেই নির্দিষ্ট তথ্য খুঁজে এনে দেয়।

ব্রাউজার ও অফলাইন Android Capacitor অ্যাপে IndexedDB হলো বিল্ট-ইন অ্যাসিনক্রোনাস লোকাল ডাটাবেস (JS Quest-এ আপনার সব প্রোগ্রেস ও নোটস এখানেই সংরক্ষিত হয়)। ডাটাবেস থেকে পড়া যেহেতু অ্যাসিনক্রোনাস, তাই await db.get('notes', id) ব্যবহার করতে হয় এবং রেকর্ড না থাকলে undefined আসে—তাই ফলব্যাক রাখা জরুরি।

অন্যদিকে Node.js সার্ভারে PostgreSQL, SQLite বা MongoDB-এর মতো ডাটাবেস থেকে কুয়েরি করে ডাটা আনা হয় এবং নিরাপত্তার জন্য সবসময় প্যারামিটারাইজড কুয়েরি ব্যবহার করা হয়।`,
    },
    keyPoints: {
      en: [
        'Offline-First Power: IndexedDB stores large structured objects, arrays, and blobs directly on the user’s device.',
        'Always Handle Missing Records: db.get(key) returns undefined when a key does not exist yet.',
        'Primary Keys vs. Indexes: Primary keys uniquely identify records (id); secondary indexes speed up filtering (e.g., by category or date).',
        'Parameterize Server Queries: Never concatenate raw user strings into SQL statements.',
      ],
      bn: [
        'অফলাইন সক্ষমতা: IndexedDB ইন্টারনেট ছাড়াই বড় অবজেক্ট ও অ্যারে ডিভাইসে সংরক্ষণ করে।',
        'অনুপস্থিত রেকর্ড হ্যান্ডলিং: db.get() কিছু না পেলে undefined দেয়, তাই ?? বা ডিফল্ট মান রাখুন।',
        'প্রাইমারি কী ও ইনডেক্স: id দিয়ে একটি রেকর্ড ও ইনডেক্স দিয়ে ক্যাটাগরি অনুযায়ী দ্রুত ফিল্টার করা যায়।',
        'নিরাপদ কুয়েরি: সার্ভার SQL-এ সরাসরি ইউজার স্ট্রিং জোড়া না দিয়ে প্যারামিটারাইজড কুয়েরি ব্যবহার করুন।',
      ],
    },
    commonMistakes: {
      en: [
        'Treating asynchronous IndexedDB reads as synchronous without await.',
        'Assuming db.get("profile") always returns an object and crashing on first launch when the store is empty.',
        'Storing large structured records inside localStorage with repeated JSON.parse/stringify on every keystroke instead of IndexedDB.',
      ],
      bn: [
        'অ্যাসিনক্রোনাস ডাটাবেস রিডের আগে await দিতে ভুলে যাওয়া।',
        'প্রথমবার অ্যাপ চালানোর সময় ডাটাবেস খালি থাকবে তা না ভেবে সরাসরি প্রপার্টি পড়া।',
        'বড় ডাটার জন্য IndexedDB-এর বদলে ধীরগতির localStorage ব্যবহার করা।',
      ],
    },
    realWorldUse: {
      en: 'Loading saved lesson progress, solved problem submissions, offline study notes, and user preferences across sessions.',
      bn: 'অ্যাপ চালু করার সময় আগের সম্পন্ন করা পাঠ, কোডিং সাবমিশন ইতিহাস, নোটস ও সেটিংস লোড করতে ডাটাবেস ইনপুট ব্যবহৃত হয়।',
    },
    runtimeNote: {
      en: 'Browser JavaScript provides IndexedDB (which powers JS Quest offline) and localStorage. Node.js servers connect to PostgreSQL, MySQL, SQLite, or MongoDB over drivers.',
      bn: 'ব্রাউজারে IndexedDB (যা JS Quest অফলাইনে ব্যবহার করছে) ও localStorage থাকে। আর Node.js সার্ভারে PostgreSQL, MySQL বা SQLite ড্রাইভার ব্যবহৃত হয়।',
    },
    syntax: `// IndexedDB read pattern (browser):
const record = await db.get('notes', noteId);`,
    examples: [
      {
        title: { en: 'Querying Records in Memory/Store', bn: 'রেকর্ড কুয়েরি উদাহরণ' },
        code: `const notes = [
  { id: "n1", title: "Loops" },
  { id: "n2", title: "Arrays" },
];
const found = notes.find((n) => n.id === "n2");
console.log(found.title); // "Arrays"`,
        explanation: {
          en: 'Primary keys uniquely identify records so lookups return exact matches.',
          bn: 'প্রাইমারি কী ব্যবহার করে নির্দিষ্ট রেকর্ড নির্ভুলভাবে খুঁজে পাওয়া যায়।',
        },
      },
      {
        title: { en: 'First-Run Safe Default Pattern', bn: 'প্রথমবার চালানোর নিরাপদ ডিফল্ট প্যাটার্ন' },
        code: `function loadProfileOrDefault(dbRecord) {
  return dbRecord ?? { name: "Learner", xp: 0, streak: 0 };
}
console.log(loadProfileOrDefault(undefined));`,
        explanation: {
          en: 'When IndexedDB returns undefined on a fresh install, ?? supplies a valid starter object cleanly.',
          bn: 'নতুন ইন্সটলে ডাটাবেস থেকে undefined এলে ?? নিরাপদ একটি শুরুর প্রোফাইল তৈরি করে দেয়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does queryByTag(records, "js") return?', bn: 'queryByTag(records, "js") কী রিটার্ন করবে?' },
      code: `const records = [
  { id: 1, tag: "js", title: "Scope" },
  { id: 2, tag: "db", title: "Index" },
  { id: 3, tag: "js", title: "Closure" },
];
const res = records.filter((r) => r.tag === "js").map((r) => r.title);
console.log(res);`,
      options: ['["Scope", "Closure"]', '["Scope"]', '["Index"]', '3'],
      correctIndex: 0,
      explanation: {
        en: 'Filter selects records 1 and 3 matching tag === "js", and map extracts their titles.',
        bn: 'tag === "js" অনুযায়ী ফিল্টার হয়ে ১ ও ৩ নম্বর রেকর্ডের শিরোনাম ["Scope", "Closure"] আসবে।',
      },
    },
    guidedPractice: {
      title: { en: 'Simulate Indexed Key Lookup', bn: 'কী দিয়ে ডাটাবেস লুকআপ অনুশীলন' },
      instructions: {
        en: 'Build a lookup Map from a list of lessons so retrieving by ID is instant.',
        bn: 'লেসন তালিকা থেকে Map তৈরি করে id দিয়ে তাৎক্ষণিকভাবে রেকর্ড খুঁজে বের করুন।',
      },
      starterCode: `const store = [\n  { id: "cf-for", xp: 20 },\n  { id: "fn-arrow", xp: 25 },\n];\nconst index = new Map(store.map((item) => [item.id, item]));\nconsole.log(index.get("fn-arrow") ?? "Not found");`,
      solutionHint: {
        en: 'Map lookup finds { id: "fn-arrow", xp: 25 } in O(1) time.',
        bn: 'Map ব্যবহার করায় মুহূর্তেই { id: "fn-arrow", xp: 25 } পাওয়া যাবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which structured database API is built directly into web browsers for offline storage?',
          bn: 'অফলাইন ডাটা সংরক্ষণের জন্য ওয়েব ব্রাউজারের ভেতরে কোন ডাটাবেস API বিল্ট-ইন থাকে?',
        },
        options: {
          en: ['IndexedDB', 'PostgreSQL TCP Driver', 'MySQL Server', 'Oracle CLI'],
          bn: ['IndexedDB', 'PostgreSQL TCP Driver', 'MySQL Server', 'Oracle CLI'],
        },
        correctIndex: 0,
        explanation: {
          en: 'IndexedDB is the standard transactional object database built into all modern web browsers.',
          bn: 'IndexedDB হলো আধুনিক সব ব্রাউজারে বিল্ট-ইন থাকা স্ট্যান্ডার্ড লোকাল ডাটাবেস।',
        },
      },
    ],
  },

  'input-sensor-hardware': {
    objectives: {
      en: [
        'Understand how software reads real-world signals from hardware sensors (GPS, motion, camera, mic, Bluetooth).',
        'Explain browser permission prompts, HTTPS requirements, and user-rejection error handling.',
        'Apply signal filtering/thresholds to convert noisy raw sensor readings into reliable states.',
      ],
      bn: [
        'সফটওয়্যার কীভাবে GPS, অ্যাক্সিলারোমিটার, ক্যামেরা বা ব্লুটুথ সেন্সরের ডাটা পড়ে তা বোঝা।',
        'ব্রাউজারের পারমিশন প্রম্পট, HTTPS শর্ত ও অনুমতি না পেলে এরর সামলানো জানা।',
        'কাঁচা সেন্সর ডাটা থেকে নয়েজ বাদ দিতে থ্রেশহোল্ড ফিল্টার প্রয়োগ করা।',
      ],
    },
    concept: {
      en: 'Sensor and Hardware Input captures live physical measurements (location, tilt, audio, video, BLE) from device peripherals into software via permission-gated APIs.',
      bn: 'সেন্সর ও হার্ডওয়্যার ইনপুট বাস্তব জগতের ভৌত পরিমাপ (অবস্থান, গতি, শব্দ, আলো) ডিভাইসের যন্ত্রাংশ থেকে অনুমোদিত API-এর মাধ্যমে সফটওয়্যারে নিয়ে আসে।',
    },
    explanation: {
      en: `Modern phones and laptops pack dozens of sensors: GPS receivers, gyroscopes, accelerometers, cameras, microphones, and Bluetooth/USB controllers. Hardware drivers sample electrical signals and expose numeric coordinates or media streams to software.

Because sensors expose sensitive personal privacy (your exact physical location or microphone audio), web browsers enforce strict security gates: (1) hardware APIs only work on secure HTTPS origins (or localhost), (2) the browser displays an explicit permission dialog that the user can deny, and (3) many APIs require a user click before starting.

In addition, real hardware readings are noisy and sometimes unavailable (e.g., GPS indoors). Good software always feature-detects ("geolocation" in navigator), provides an error callback if permission is denied, and smooths or thresholds raw sensor numbers before reacting.`,
      bn: `আধুনিক স্মার্টফোন ও ল্যাপটপে GPS, অ্যাক্সিলারোমিটার, জাইরোস্কোপ, ক্যামেরা, মাইক্রোফোন ও ব্লুটুথের মতো বহু সেন্সর থাকে। হার্ডওয়্যার ড্রাইভার এই ভৌত সংকেতগুলোকে ডিজিটাল সংখ্যায় রূপান্তর করে সফটওয়্যারে দেয়।

সেন্সর থেকে ব্যক্তিগত গোপনীয় তথ্য (যেমন সঠিক অবস্থান বা ক্যামেরা ফিড) পাওয়া যায় বলে ব্রাউজারগুলো কঠোর নিরাপত্তা নিয়ম মেনে চলে: (১) ওয়েবসাইট অবশ্যই নিরাপদ HTTPS হতে হবে; (২) ব্যবহারকারীর স্পষ্ট অনুমতির প্রম্পট দেখানো হবে; এবং (৩) ব্যবহারকারী অনুমতি না দিলে নিরাপদে এরর হ্যান্ডল করতে হবে।

বাস্তব সেন্সরের ডাটায় সূক্ষ্ম কম্পন বা নয়েজ থাকে—তাই কোডে থ্রেশহোল্ড ও ফিচার ডিটেকশন ("geolocation" in navigator) ব্যবহার করে নিরাপদ অ্যাপ বানাতে হয়।`,
    },
    keyPoints: {
      en: [
        'Feature Detection First: Check if ("geolocation" in navigator) before calling hardware APIs.',
        'Always Supply an Error Callback: Users frequently click "Block" on permission prompts.',
        'HTTPS Secure Context: Most browser sensor APIs are disabled on plain HTTP pages.',
        'Capacitor Native Plugins: On Android, Capacitor bridges deeper native sensors smoothly into JS.',
      ],
      bn: [
        'ফিচার ডিটেকশন: কল করার আগে ডিভাইসে API-টি আছে কিনা ("geolocation" in navigator) পরীক্ষা করুন।',
        'অনুমতি প্রত্যাখ্যান সামলানো: ব্যবহারকারী "Deny" চাপলে যেন অ্যাপ ক্র্যাশ না করে সেজন্য এরর কলব্যাক রাখুন।',
        'HTTPS আবশ্যক: সাধারণ HTTP সাইটে সেন্সর API কাজ করে না।',
        'Capacitor ব্রিজ: Android অ্যাপে Capacitor প্লাগইন দিয়ে নেটিভ হার্ডওয়্যার সেন্সর সহজে ব্যবহার করা যায়।',
      ],
    },
    commonMistakes: {
      en: [
        'Calling navigator.geolocation without providing the second error callback or checking feature support.',
        'Reacting to raw micro-fluctuations (e.g., 0.02 m/s drift) as real movement without a dead-zone threshold.',
        'Assuming desktop PCs have GPS chips or accelerometers like smartphones.',
      ],
      bn: [
        'এরর কলব্যাক না দিয়েই সরাসরি সেন্সর API কল করা।',
        'নয়েজ বা ক্ষুদ্র কম্পন বাদ দিতে থ্রেশহোল্ড না ব্যবহার করা।',
        'ডেস্কটপ ও মোবাইল—সব ডিভাইসে একই সেন্সর থাকবে ধরে নেওয়া।',
      ],
    },
    realWorldUse: {
      en: 'Step counters, ride-sharing GPS trackers, QR code scanners, voice recorders, and screen orientation games.',
      bn: 'ফিটনেস স্টেপ কাউন্টার, রাইড-শেয়ারিং GPS ট্র্যাকার, QR স্ক্যানার এবং মোবাইল গেমের মোশন কন্ট্রোলে সেন্সর ইনপুট ব্যবহৃত হয়।',
    },
    runtimeNote: {
      en: 'Browser JavaScript accesses hardware strictly with explicit user permission via HTTPS Web APIs (Geolocation, MediaDevices, WebUSB, WebBluetooth). Node.js/IoT runtimes access GPIO/serial ports via native bindings.',
      bn: 'ব্রাউজারে ব্যবহারকারীর স্পষ্ট অনুমতি ও HTTPS ছাড়া Geolocation বা ক্যামেরার মতো হার্ডওয়্যার API ব্যবহার করা যায় না। Node.js বা IoT পরিবেশে সিরিয়াল পোর্ট ও GPIO-তে সরাসরি কাজ করা যায়।',
    },
    syntax: `// Browser Geolocation API (requires HTTPS & permission):
navigator.geolocation.getCurrentPosition((pos) => {
  console.log(pos.coords.latitude, pos.coords.longitude);
});`,
    examples: [
      {
        title: { en: 'Processing Sensor Readings', bn: 'সেন্সর রিডিং প্রক্রিয়াকরণ' },
        code: `function isMoving(speedMetersPerSec) {
  return speedMetersPerSec > 0.5;
}
console.log(isMoving(1.4)); // true`,
        explanation: {
          en: 'Applications apply thresholds to filter out tiny sensor noise.',
          bn: 'ছোটখাটো সেন্সর নয়েজ বাদ দিতে থ্রেশহোল্ড ব্যবহার করা হয়।',
        },
      },
      {
        title: { en: 'Smoothing Sensor Readings with Average', bn: 'গড় করে সেন্সর নয়েজ কমানো' },
        code: `const samples = [24.1, 24.3, 23.9, 24.1];
const avgTemp = samples.reduce((a, b) => a + b, 0) / samples.length;
console.log("Smoothed Temp:", Number(avgTemp.toFixed(1))); // 24.1`,
        explanation: {
          en: 'Averaging multiple recent readings smooths out sudden hardware spikes.',
          bn: 'একাধিক রিডিংয়ের গড় নিলে সেন্সরের হঠাৎ ওঠানামা দূর হয়ে স্থির মান পাওয়া যায়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does isMoving(0.2) return with a 0.5 m/s noise threshold?', bn: '0.5 m/s থ্রেশহোল্ডে isMoving(0.2) কী রিটার্ন করবে?' },
      code: `function isMoving(speed) {
  return speed > 0.5;
}
console.log(isMoving(0.2));`,
      options: ['false', 'true', '0.2', 'undefined'],
      correctIndex: 0,
      explanation: {
        en: '0.2 is below the 0.5 threshold, so it is treated as stationary sensor noise (false).',
        bn: '0.2 মানটি 0.5-এর কম হওয়ায় এটি নয়েজ হিসেবে গণ্য হয়ে false রিটার্ন করবে।',
      },
    },
    guidedPractice: {
      title: { en: 'Feature-Detect & Threshold Sensor Data', bn: 'সেন্সর ফিচার ও থ্রেশহোল্ড যাচাই' },
      instructions: {
        en: 'Write a check that safely filters accelerometer readings above 9.8 m/s².',
        bn: 'অ্যাক্সিলারোমিটার রিডিং তালিকা থেকে 9.8-এর বেশি মানগুলো ফিল্টার করুন।',
      },
      starterCode: `const readings = [9.7, 9.8, 12.4, 9.6, 15.1];\nconst impacts = readings.filter((g) => g > 10.5);\nconsole.log("Detected impacts:", impacts);`,
      solutionHint: {
        en: 'Detects [12.4, 15.1] while ignoring normal ~9.8 gravity.',
        bn: 'স্বাভাবিক মান বাদ দিয়ে [12.4, 15.1] শনাক্ত করবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What is required before Browser JavaScript can read a user’s camera or GPS location?',
          bn: 'ব্রাউজার JavaScript-এ ক্যামেরা বা GPS লোকেশন ব্যবহার করার আগে কী প্রয়োজন?',
        },
        options: {
          en: ['Explicit user permission in a secure (HTTPS) context', 'Root OS password', 'Only CSS styling', 'No permission is needed'],
          bn: ['নিরাপদ (HTTPS) পরিবেশে ব্যবহারকারীর স্পষ্ট অনুমতি', 'রুট পাসওয়ার্ড', 'শুধু CSS', 'কোনো অনুমতির প্রয়োজন নেই'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Browsers guard privacy-sensitive hardware behind explicit user consent prompts and secure contexts.',
          bn: 'ব্যবহারকারীর গোপনীয়তা রক্ষায় ব্রাউজার সর্বদা অনুমতির প্রম্পট দেখায়।',
        },
      },
    ],
  },

  'input-network-api': {
    objectives: {
      en: [
        'Fetch remote data asynchronously over HTTP/HTTPS APIs using fetch() and async/await.',
        'Check response.ok explicitly (since fetch only rejects on network failure, not HTTP 404/500!).',
        'Handle offline states, timeouts, and CORS concepts cleanly.',
      ],
      bn: [
        'fetch() ও async/await দিয়ে দূরবর্তী HTTP/HTTPS API থেকে ডাটা আনা।',
        'response.ok পরীক্ষা করার গুরুত্ব বোঝা (৪০৪ বা ৫০০ এররে fetch রিজেক্ট হয় না!)।',
        'অফলাইন অবস্থা ও CORS নীতিমালা নিরাপদভাবে সামলানো।',
      ],
    },
    concept: {
      en: 'Network / API Input retrieves remote JSON or binary data over HTTP/HTTPS or WebSockets using asynchronous Promises and fetch().',
      bn: 'নেটওয়ার্ক / API ইনপুট হলো ইন্টারনেট বা নেটওয়ার্কের মাধ্যমে দূরবর্তী সার্ভার থেকে async/await ও fetch()-এর সাহায্যে ডাটা নিয়ে আসা।',
    },
    explanation: {
      en: `Modern apps pull live information—weather forecasts, GitHub repositories, exchange rates—from remote servers via HTTP APIs. In both browsers and modern Node.js (18+), the standard fetch(url) function returns a Promise that resolves to a Response object.

A critical fetch() gotcha: fetch() ONLY throws an error if the network itself fails (e.g., offline or DNS error). If the server replies with HTTP 404 Not Found or 500 Server Error, the Promise STILL resolves! That is why you must ALWAYS inspect if (!res.ok) throw new Error("HTTP " + res.status); before calling await res.json().

In offline-first apps like JS Quest, network APIs should be purely optional and wrapped in try...catch so offline learners never see uncaught errors. Also remember CORS (Cross-Origin Resource Sharing): browsers require remote APIs to send Access-Control headers allowing your origin.`,
      bn: `আধুনিক অ্যাপগুলো আবহাওয়া, গিটহাব প্রোফাইল বা লাইভ ডাটা দূরবর্তী সার্ভার থেকে HTTP API-এর মাধ্যমে আনে। ব্রাউজার এবং আধুনিক Node.js—উভয়েই স্ট্যান্ডার্ড fetch(url) ফাংশন Promise রিটার্ন করে, যা async/await দিয়ে সহজে ব্যবহার করা যায়।

fetch() ব্যবহারের একটি বড় সতর্কতা হলো: ইন্টারনেট না থাকলে বা সার্ভার বন্ধ থাকলে এটি এরর থ্রো করে, কিন্তু সার্ভার যদি 404 Not Found বা 500 Error রেসপন্স পাঠায়, তবে fetch() কোনো এরর থ্রো করে না! তাই await res.json() কল করার আগে অবশ্যই if (!res.ok) throw new Error(...) যাচাই করতে হয়।

অফলাইন-প্রথম অ্যাপে নেটওয়ার্ক কল সবসময় ঐচ্ছিক ও try...catch-এ ঘেরা থাকা উচিত, এবং ব্রাউজারে অন্য ডোমেইন থেকে ডাটা আনতে হলে সার্ভারের CORS অনুমতি থাকা প্রয়োজন।`,
    },
    keyPoints: {
      en: [
        'Two-Step Await: First await fetch(url) for headers, then await res.json() for the body.',
        'Check res.ok Always: 404 and 500 responses do NOT reject fetch() automatically.',
        'Offline Resilience: Wrap network calls in try...catch so offline devices degrade gracefully.',
        'CORS Policy: Browser requests across domains require server CORS permission; Node.js does not enforce CORS.',
      ],
      bn: [
        'দুই ধাপে await: প্রথমে await fetch(url), তারপর বডি পড়তে await res.json()।',
        'res.ok পরীক্ষা: ৪0৪ বা ৫০০ স্ট্যাটাসে fetch এরর দেয় না, তাই !res.ok চেক করতে হয়।',
        'অফলাইন সুরক্ষা: নেটওয়ার্ক না থাকলে যেন অ্যাপ ভেঙে না পড়ে সেজন্য try...catch রাখুন।',
        'CORS নীতি: ব্রাউজার থেকে অন্য সার্ভারে রিকোয়েস্ট পাঠাতে CORS হেডার লাগে।',
      ],
    },
    commonMistakes: {
      en: [
        'Calling res.json() without checking if (res.ok) first (trying to parse an HTML 404 error page as JSON!).',
        'Forgetting await before res.json(), leaving a pending Promise instead of the parsed object.',
        'Hardcoding private API keys or tokens inside client-side fetch headers.',
      ],
      bn: [
        'res.ok যাচাই না করেই HTML এরর পেজের ওপর res.json() চালানো।',
        'res.json()-এর আগে await দিতে ভুলে যাওয়া।',
        'ক্লায়েন্ট-সাইড কোডে গোপন API কী বা পাসওয়ার্ড হার্ডকোড করা।',
      ],
    },
    realWorldUse: {
      en: 'Fetching GitHub Gist backups, loading live REST/GraphQL endpoints, and checking app updates.',
      bn: 'GitHub থেকে ব্যাকআপ সিঙ্ক করা, REST/GraphQL API থেকে তথ্য আনা এবং লাইভ ডাটা আপডেট করায় নেটওয়ার্ক ইনপুট ব্যবহৃত হয়।',
    },
    runtimeNote: {
      en: 'Browser fetch() is subject to CORS (Cross-Origin Resource Sharing) rules enforced by the browser. Node.js fetch() runs server-to-server without browser CORS restrictions.',
      bn: 'ব্রাউজারের fetch() নিরাপত্তা নীতিমালা (CORS) মেনে চলে, কিন্তু Node.js সার্ভার-টু-সার্ভার রিকোয়েস্টে CORS বাধা থাকে না।',
    },
    syntax: `async function fetchRepo(owner, repo) {
  const res = await fetch(\`https://api.github.com/repos/\${owner}/\${repo}\`);
  if (!res.ok) throw new Error("Request failed");
  return res.json();
}`,
    examples: [
      {
        title: { en: 'Handling API JSON Payload', bn: 'API JSON ডাটা পড়া' },
        code: `const apiResponse = { status: 200, data: { stars: 120 } };
console.log(apiResponse.data.stars); // 120`,
        explanation: {
          en: 'REST APIs commonly return JSON objects parsed via response.json().',
          bn: 'REST API সাধারণত JSON ডাটা পাঠায় যা response.json() দিয়ে অবজেক্টে রূপান্তর করা হয়।',
        },
      },
      {
        title: { en: 'Safe Response Guard Helper', bn: 'নিরাপদ রেসপন্স যাচাই হেল্পার' },
        code: `function extractRepoStats(mockResponse) {
  if (!mockResponse.ok) {
    throw new Error("HTTP Error: " + mockResponse.status);
  }
  return mockResponse.body;
}
console.log(extractRepoStats({ ok: true, status: 200, body: { name: "js-quest" } }));`,
        explanation: {
          en: 'Validating response.ok before reading the body avoids unexpected parse errors on HTTP failures.',
          bn: 'বডি পড়ার আগেই response.ok যাচাই করলে ব্যর্থ HTTP রেসপন্স থেকে সৃষ্ট বাগ এড়ানো যায়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What happens if fetch() receives HTTP 404 without checking res.ok?', bn: 'res.ok চেক না করলে fetch()-এ 404 এলে কী ঘটে?' },
      code: `// Simulated fetch response for 404:
const res = { ok: false, status: 404 };
console.log(res.ok ? "Success" : "Server returned " + res.status);`,
      options: ['Server returned 404', 'fetch automatically throws', 'Success', 'SyntaxError'],
      correctIndex: 0,
      explanation: {
        en: 'fetch() resolves even for HTTP 404/500 with res.ok === false, so your code must explicitly check res.ok.',
        bn: '404 পেলেও fetch() রিজেক্ট হয় না বরং res.ok = false নিয়ে রেজল্ভ হয়, তাই ম্যানুয়ালি চেক করতে হয়।',
      },
    },
    guidedPractice: {
      title: { en: 'Safely Unpack API Data', bn: 'নিরাপদে API ডাটা পড়ুন' },
      instructions: {
        en: 'Handle missing nested fields in an API response using ?. and ?? fallbacks.',
        bn: 'API রেসপন্সে কোনো প্রপার্টি না থাকলেও যেন ক্র্যাশ না হয় সেজন্য ?. ও ?? ব্যবহার করুন।',
      },
      starterCode: `const apiPayload = { ok: true, user: { login: "hasan" } };\nconst bio = apiPayload.user?.bio ?? "No bio provided";\nconsole.log(apiPayload.user.login, "-", bio);`,
      solutionHint: {
        en: 'Prints "hasan - No bio provided".',
        bn: '"hasan - No bio provided" প্রিন্ট হবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which built-in function is the modern standard for HTTP requests in both Browsers and Node.js?',
          bn: 'ব্রাউজার এবং Node.js উভয় ক্ষেত্রে HTTP রিকোয়েস্টের আধুনিক স্ট্যান্ডার্ড ফাংশন কোনটি?',
        },
        options: {
          en: ['fetch()', 'alert()', 'console.dir()', 'Math.random()'],
          bn: ['fetch()', 'alert()', 'console.dir()', 'Math.random()'],
        },
        correctIndex: 0,
        explanation: {
          en: 'fetch() is the standard Promise-based HTTP client API in browsers and modern Node.js.',
          bn: 'fetch() হলো ব্রাউজার ও আধুনিক Node.js-এর প্রমিজ-ভিত্তিক স্ট্যান্ডার্ড HTTP API।',
        },
      },
    ],
  },

  'output-console': {
    objectives: {
      en: [
        'Display text, numbers, arrays, and objects using console.log, console.warn, and console.error.',
        'Understand standard output (stdout) vs standard error (stderr) streams.',
        'Format clean multi-argument and tabular console output during coding and problem solving.',
      ],
      bn: [
        'console.log, console.warn ও console.error দিয়ে বিভিন্ন ডাটা কনসোলে প্রদর্শন করা।',
        'স্ট্যান্ডার্ড আউটপুট (stdout) ও স্ট্যান্ডার্ড এরর (stderr) স্ট্রিম সম্পর্কে জানা।',
        'সমস্যা সমাধানে ও ডিবাগিংয়ে পরিষ্কারভাবে মাল্টি-আর্গুমেন্ট ও টেবিল আউটপুট দেখা।',
      ],
    },
    concept: {
      en: 'Console Output writes diagnostic messages and computed program results to the standard output stream (stdout/stderr) or browser DevTools console.',
      bn: 'কনসোল আউটপুট হলো প্রোগ্রামের ফলাফল বা তথ্য স্ট্যান্ডার্ড আউটপুট স্ট্রিম (stdout) বা ডেভেলপার কনসোলে প্রদর্শন করা।',
    },
    explanation: {
      en: `The console object is every JavaScript developer’s first window into program execution. Passing one or more comma-separated arguments to console.log(a, b, c) prints them cleanly separated by spaces, automatically formatting strings, numbers, arrays, and nested objects.

In addition to console.log() (stdout), JavaScript provides semantic severity levels: console.warn() marks non-fatal warnings in amber/yellow, and console.error() writes errors to standard error (stderr) in red along with stack information. On servers and CLI tools, separating stdout (actual data) from stderr (errors) lets shell pipelines process output cleanly.

Remember the crucial distinction when writing reusable functions: console.log() displays output for humans, while return hands data back to JavaScript code. Inside JS Quest’s editor, console.log() prints straight into the embedded Output tab below your code!`,
      bn: `console অবজেক্ট হলো প্রোগ্রামের ভেতরে কী ঘটছে তা দেখার প্রথম জানালা। console.log(a, b)-তে কমা দিয়ে একাধিক মান দিলে সেগুলো স্পেস দিয়ে পাশাপাশি সুন্দরভাবে প্রিন্ট হয়—সংখ্যা, স্ট্রিং, অ্যারে ও অবজেক্ট সবই এতে দেখা যায়।

সাধারণ console.log() (stdout)-এর পাশাপাশি গুরুত্ব অনুযায়ী console.warn() (হলুদ সতর্কবার্তা) এবং console.error() (লাল এরর বার্তা, stderr স্ট্রিম) ব্যবহার করা যায়। সার্ভার ও CLI টুলে মূল ডাটা (stdout) এবং এরর (stderr) আলাদা রাখা খুব গুরুত্বপূর্ণ।

আরেকটি বিষয় সবসময় মনে রাখবেন: console.log() শুধু স্ক্রিনে দেখায়, কিন্তু ফাংশন থেকে মান ফেরত দিতে হলে return ব্যবহার করতে হয়। JS Quest-এর এডিটরের নিচেই আপনার সব console.log আউটপুট সরাসরি দেখা যায়!`,
    },
    keyPoints: {
      en: [
        'Multi-Argument Logging: console.log("Sum:", a + b) avoids manual String() coercion.',
        'Severity Methods: Use console.warn() for deprecation/soft warnings and console.error() for failures.',
        'console.log() Returns undefined: Never write const x = console.log(5); expecting x to be 5.',
        'Readable Sandbox Output: Every console.log/warn/error inside JS Quest is captured cleanly in the Output pane.',
      ],
      bn: [
        'একাধিক আর্গুমেন্ট: console.log("Sum:", 15) লিখলে মাঝের স্পেস আপনা-আপনি চলে আসে।',
        'সঠিক মেথড নির্বাচন: সতর্কবার্তার জন্য console.warn() ও ত্রুটির জন্য console.error() ব্যবহার করুন।',
        'console.log-এর রিটার্ন undefined: এটি কেবল প্রিন্ট করে, কোনো মান ভেরিয়েবলে ফেরত দেয় না।',
        'অবজেক্ট প্রিন্টিং: ভেরিয়েবলের নামসহ দেখতে console.log({ score }) ব্যবহার করুন।',
      ],
    },
    commonMistakes: {
      en: [
        'Confusing console.log(result) with return result inside problem-solving functions.',
        'Using + between a string and an object ("User: " + obj), which prints "User: [object Object]"! Use a comma instead: console.log("User:", obj).',
        'Leaving sensitive tokens or passwords inside console.log statements.',
      ],
      bn: [
        'সমস্যা সমাধানের ফাংশনে return-এর বদলে console.log() লিখে দেওয়া।',
        'স্ট্রিংয়ের সাথে অবজেক্ট + দিয়ে যোগ করা ("Data: " + obj দিলে "[object Object]" দেখায়; কমা দিয়ে console.log("Data:", obj) লিখুন)।',
        'গোপন টোকেন বা পাসওয়ার্ড কনসোলে লগ করা।',
      ],
    },
    realWorldUse: {
      en: 'Inspecting algorithm traces, server request logs, CLI progress messages, and debugging inside JS Quest’s sandbox.',
      bn: 'অ্যালগরিদম ট্রেস, সার্ভার রিকোয়েস্ট লগ, CLI টুল বার্তা এবং JS Quest-এর এডিটরে তাৎক্ষণিক ফলাফল দেখতে কনসোল আউটপুট ব্যবহৃত হয়।',
    },
    runtimeNote: {
      en: 'Works in both Browser DevTools Console and Node.js Terminal (stdout/stderr).',
      bn: 'ব্রাউজার DevTools কনসোল এবং Node.js টার্মিনাল—উভয় জায়গাতেই এটি একইভাবে কাজ করে।',
    },
    syntax: `console.log("Hello, JS Quest!");
console.log("Sum:", 10 + 5);
console.warn("Low disk space");`,
    examples: [
      {
        title: { en: 'Logging Multiple Values', bn: 'একাধিক মান লগ করা' },
        code: `const topic = "Console Output";
const step = 1;
console.log(step, topic); // 1 "Console Output"`,
        explanation: {
          en: 'Passing multiple arguments separates them cleanly with spaces in the output.',
          bn: 'একাধিক আর্গুমেন্ট দিলে কনসোলে সেগুলো স্পেসসহ পাশাপাশি দেখায়।',
        },
      },
      {
        title: { en: 'Comma vs Plus with Objects', bn: 'অবজেক্ট লগে কমা (,) বনাম যোগ (+)' },
        code: `const user = { name: "Nabil", xp: 80 };
console.log("Plus gives:", "User: " + user); // [object Object]
console.log("Comma gives:", user);           // Full object!`,
        explanation: {
          en: 'Using + coerces an object to "[object Object]", whereas passing it as a separate comma argument preserves full inspection.',
          bn: '+ দিয়ে যোগ করলে অবজেক্ট নষ্ট হয়ে "[object Object]" হয়ে যায়, কিন্তু কমা দিয়ে লিখলে পুরো অবজেক্ট স্পষ্ট দেখা যায়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What is printed?', bn: 'কী প্রিন্ট হবে?' },
      code: `console.log("Score:", 10 * 2);`,
      options: ['Score: 20', 'Score: 10 * 2', '20', 'SyntaxError'],
      correctIndex: 0,
      explanation: {
        en: '10 * 2 is evaluated to 20 before being passed to console.log.',
        bn: 'console.log চলার আগেই 10 * 2 গুণ হয়ে 20 হয়।',
      },
    },
    guidedPractice: {
      title: { en: 'Log Structured Diagnostics', bn: 'সঠিক লেবেলসহ কনসোল আউটপুট' },
      instructions: {
        en: 'Log a normal summary with console.log, a warning with console.warn, and an object using comma separation.',
        bn: 'কমা দিয়ে একটি অবজেক্ট লগ করুন এবং console.warn দিয়ে একটি সতর্কবার্তা দেখান।',
      },
      starterCode: `const report = { passed: 5, failed: 1 };\nconsole.log("Test summary:", report);\nconsole.warn("1 edge case needs review");`,
      solutionHint: {
        en: 'Notice how console.warn styles warnings distinctly from console.log.',
        bn: 'console.log ও console.warn-এর আউটপুট আলাদাভাবে প্রদর্শিত হবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which console method is intended specifically for printing error diagnostics?',
          bn: 'এরর বার্তা প্রদর্শনের জন্য কোন কনসোল মেথড ব্যবহৃত হয়?',
        },
        options: {
          en: ['console.error()', 'console.log()', 'console.table()', 'console.clear()'],
          bn: ['console.error()', 'console.log()', 'console.table()', 'console.clear()'],
        },
        correctIndex: 0,
        explanation: {
          en: 'console.error() outputs to stderr in Node.js and formats as an error in browser DevTools.',
          bn: 'console.error() এরর স্ট্রিম হিসেবে আউটপুট দেয় এবং DevTools-এ লাল রঙে আলাদা করে দেখায়।',
        },
      },
    ],
  },

  'output-string-formatting': {
    objectives: {
      en: [
        'Build clean, dynamic formatted text with ES6 template literals (`...${expr}...`).',
        'Format decimal precision with .toFixed(), fixed widths with .padStart()/.padEnd(), and locale numbers with Intl.NumberFormat.',
        'Avoid awkward + string-concatenation spacing bugs.',
      ],
      bn: [
        'ES6 টেমপ্লেট লিটারেল (`...${expr}...`) দিয়ে পরিচ্ছন্ন ও ডাইনামিক টেক্সট তৈরি করা।',
        'দশমিক স্থানের জন্য .toFixed(), প্যাডিংয়ের জন্য .padStart() ও সংখ্যা ফরম্যাটে Intl ব্যবহার করা।',
        '+ দিয়ে টেক্সট জোড়া লাগানোর সাধারণ স্পেসিং ভুল এড়ানো।',
      ],
    },
    concept: {
      en: 'String Formatting transforms raw numbers, booleans, dates, and variables into polished, aligned, human-readable text output.',
      bn: 'স্ট্রিং ফরম্যাটিং হলো কাঁচা সংখ্যা, তারিখ বা ভেরিয়েবলকে মানুষের পড়ার উপযোগী সুন্দর, গোছানো ও নির্ভুল টেক্সট আউটপুটে রূপান্তর করা।',
    },
    explanation: {
      en: `Raw program values—like 12.5 or 5 minutes—rarely look polished directly in a report or invoice ("Total: $12.5" or "9:5"). String formatting gives you exact control over presentation.

Template literals (wrapped in backticks \`...\`) let you embed any JavaScript expression directly inside \${...}, support multi-line text naturally, and eliminate messy chains of " + x + " quotes.

For numeric precision, num.toFixed(2) always returns a STRING rounded to 2 decimal places ("12.50"). For clock digits or IDs, .padStart(2, "0") pads leading zeros ("05"). And for currency or thousand-separators ("12,500"), modern JavaScript provides Intl.NumberFormat right inside the standard library!`,
      bn: `প্রোগ্রামের কাঁচা মানগুলো সরাসরি দেখালে অনেক সময় দেখতে অগোছালো লাগে—যেমন দাম "$12.5" বা সময় "9:5"। স্ট্রিং ফরম্যাটিং দিয়ে এগুলোকে "$12.50" বা "09:05"-এর মতো পেশাদার রূপ দেওয়া যায়।

ব্যাকটিক (\`...\`) দিয়ে লেখা টেমপ্লেট লিটারেলের ভেতর \${...} ব্যবহার করে যেকোনো ভেরিয়েবল বা গাণিতিক হিসাব সরাসরি বসানো যায়, এবং এটি একাধিক লাইনের টেক্সটও সমর্থন করে।

দশমিকের পর নির্দিষ্ট ঘর রাখতে .toFixed(2) (যা একটি স্ট্রিং দেয়), শুরুতে শূন্য বসাতে .padStart(2, "0"), এবং কমা দিয়ে বড় সংখ্যা বা মুদ্রা ফরম্যাট করতে বিল্ট-ইন Intl.NumberFormat ব্যবহার করা যায়।`,
    },
    keyPoints: {
      en: [
        'Backticks Required: Template literal interpolation ${...} ONLY works inside backticks ` `, NOT inside " " or \' \'.',
        'toFixed() Returns a String: Convert back with Number(val.toFixed(2)) if you still need to do math afterward!',
        'padStart / padEnd: Ideal for formatting clocks ("09:05"), invoice codes ("#0042"), and aligned columns.',
        'Intl.NumberFormat: Built-in zero-dependency formatter for commas and currencies (12500 -> "12,500").',
      ],
      bn: [
        'ব্যাকটিক বাধ্যতামূলক: ডাবল কোট বা সিঙ্গেল কোটে ${...} কাজ করে না; অবশ্যই ` ` দিতে হবে।',
        'toFixed() স্ট্রিং রিটার্ন করে: পরবর্তীতে আবার যোগ-বিয়োগ করতে চাইলে Number(n.toFixed(2)) করুন।',
        'padStart / padEnd: ঘড়ির সময় ("09:05") বা আইডি নম্বর ("0007") সাজাতে দারুণ কার্যকর।',
        'Intl.NumberFormat: কোনো লাইব্রেরি ছাড়াই সংখ্যায় কমা বা মুদ্রা চিহ্ন বসাতে ব্যবহার করুন।',
      ],
    },
    commonMistakes: {
      en: [
        'Writing "Hello ${name}" with regular double quotes instead of backticks `Hello ${name}`.',
        'Doing math after .toFixed(2): "12.50" + 5 becomes "12.505" because toFixed returns a string!',
        'Calling .padStart() directly on a number (5.padStart(2, "0") throws SyntaxError; call String(5).padStart(2, "0")).',
      ],
      bn: [
        'ব্যাকটিকের বদলে সাধারণ কোটেশনের ভেতর ${name} লেখা।',
        'toFixed(2) করার পর + দিয়ে সংখ্যা যোগ করা ("12.50" + 5 = "12.505" হয়ে যায়!)।',
        'String() না করে সরাসরি সংখ্যার ওপর .padStart() কল করা।',
      ],
    },
    realWorldUse: {
      en: 'Invoice totals, countdown timers (MM:SS), leaderboard tables, PDF certificate labels, and dynamic UI messages.',
      bn: 'বিলের রসিদ, কাউন্টডাউন টাইমার (MM:SS), লিডারবোর্ড কলাম এবং সার্টিফিকেটের টেক্সট ফরম্যাট করতে এটি ব্যবহৃত হয়।',
    },
    syntax: `const price = 12.5;
const formatted = \`Total: $\${price.toFixed(2)}\`;
console.log(formatted); // "Total: $12.50"`,
    examples: [
      {
        title: { en: 'Zero-Padding Time Digits', bn: 'সময়ের সংখ্যা প্যাডিং' },
        code: `const minutes = 5;
const label = String(minutes).padStart(2, "0");
console.log(\`09:\${label}\`); // "09:05"`,
        explanation: {
          en: 'padStart(2, "0") ensures single-digit numbers display with a leading zero.',
          bn: 'padStart(2, "0") এক অঙ্কের সংখ্যার আগে একটি 0 বসিয়ে দেয়।',
        },
      },
      {
        title: { en: 'Formatting Thousands with Intl.NumberFormat', bn: 'Intl.NumberFormat দিয়ে সংখ্যায় কমা বসানো' },
        code: `const totalXp = 14850;
const readable = new Intl.NumberFormat("en-US").format(totalXp);
console.log(\`Earned XP: \${readable}\`); // "Earned XP: 14,850"`,
        explanation: {
          en: 'Intl.NumberFormat formats numbers cleanly with locale-appropriate grouping separators.',
          bn: 'Intl.NumberFormat কোনোরকম জটিল লজিক ছাড়াই বড় সংখ্যায় কমা বসিয়ে পড়ার যোগ্য করে তোলে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What is printed?', bn: 'কী প্রিন্ট হবে?' },
      code: `const rate = 0.756;
console.log(\`\${(rate * 100).toFixed(1)}%\`);`,
      options: ['75.6%', '75.60%', '0.756%', '76%'],
      correctIndex: 0,
      explanation: {
        en: '0.756 * 100 is 75.6, and toFixed(1) formats it to 1 decimal place: "75.6%".',
        bn: '0.756 * 100 = 75.6 এবং toFixed(1) এক দশমিক ঘর রেখে "75.6%" তৈরি করে।',
      },
    },
    guidedPractice: {
      title: { en: 'Format a Digital Clock Timestamp', bn: 'ডিজিটাল ঘড়ির সময় ফরম্যাট করুন' },
      instructions: {
        en: 'Convert totalSeconds = 365 into "06:05" using Math.floor, %, and padStart.',
        bn: 'totalSeconds = 365-কে Math.floor, % ও padStart ব্যবহার করে "06:05" ফরম্যাটে দেখান।',
      },
      starterCode: `const totalSeconds = 365;\nconst mm = String(Math.floor(totalSeconds / 60)).padStart(2, "0");\nconst ss = String(totalSeconds % 60).padStart(2, "0");\nconsole.log(\`\${mm}:\${ss}\`);`,
      solutionHint: {
        en: '365 seconds = 6 minutes and 5 seconds -> "06:05".',
        bn: '৩৬৫ সেকেন্ডে ৬ মিনিট ৫ সেকেন্ড, তাই আউটপুট হবে "06:05"।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What does (4.5).toFixed(2) return?',
          bn: '(4.5).toFixed(2)-এর ফলাফল কী?',
        },
        options: {
          en: ['"4.50"', '4.5', '"4.5"', '5'],
          bn: ['"4.50"', '4.5', '"4.5"', '5'],
        },
        correctIndex: 0,
        explanation: {
          en: 'toFixed(2) returns a string formatted with exactly two digits after the decimal point.',
          bn: 'toFixed(2) দশমিকের পর ঠিক দুটি অঙ্কসহ একটি স্ট্রিং রিটার্ন করে।',
        },
      },
    ],
  },

  'output-file': {
    objectives: {
      en: [
        'Serialize structured JavaScript objects/arrays into JSON, CSV, or plain text for file export.',
        'Compare Browser Blob + download links against Node.js fs.promises.writeFile.',
        'Prevent memory leaks by revoking temporary Object URLs (URL.revokeObjectURL).',
      ],
      bn: [
        'ফাইলে সংরক্ষণের জন্য JavaScript অবজেক্টকে JSON, CSV বা টেক্সটে সিরিয়ালাইজ করা।',
        'ব্রাউজারের Blob ডাউনলোড এবং Node.js-এ fs.promises.writeFile-এর পার্থক্য বোঝা।',
        'মেমোরি লিক এড়াতে অস্থায়ী Object URL মুছে ফেলার (revokeObjectURL) নিয়ম জানা।',
      ],
    },
    concept: {
      en: 'File Output serializes in-memory data into text or binary formats (JSON, CSV, PDF) and saves it to disk or triggers a browser download.',
      bn: 'ফাইল আউটপুট হলো মেমোরিতে থাকা প্রোগ্রাম ডাটাকে JSON, CSV বা PDF আকারে সিরিয়ালাইজ করে ফাইল হিসেবে ডিস্কে লেখা বা ডাউনলোড করানো।',
    },
    explanation: {
      en: `Computers cannot save live JavaScript memory pointers directly to disk—files only store sequences of bytes or text. Therefore, Step 1 of File Output is Serialization: turning an in-memory object into a portable string via JSON.stringify(data, null, 2) or CSV rows, or generating binary PDF bytes.

Step 2 depends on the runtime. In Node.js servers/CLIs, you write directly to a folder path with await fs.writeFile("backup.json", text, "utf8"). In web browsers, security sandboxing forbids websites from silently writing files onto your hard drive; instead, you wrap the text in a Blob, generate a temporary link with URL.createObjectURL(blob), trigger a download click, and clean up memory with URL.revokeObjectURL(url).

Notice that JSON.stringify() automatically omits functions and undefined object properties—only pure serializable data survives file export.`,
      bn: `কম্পিউটার সরাসরি JavaScript-এর মেমোরি রেফারেন্স ফাইলে রাখতে পারে না; ফাইলে কেবল টেক্সট বা বাইট রাখা যায়। তাই ফাইল আউটপুটের প্রথম ধাপ হলো সিরিয়ালাইজেশন—অর্থাৎ JSON.stringify(data, null, 2) দিয়ে অবজেক্টকে টেক্সটে, কিংবা PDF বাইটে রূপান্তর করা।

দ্বিতীয় ধাপ নির্ভর করে রানটাইমের ওপর। Node.js সরাসরি fs.promises.writeFile() দিয়ে হার্ডড্রাইভে ফাইল লিখতে পারে। কিন্তু ব্রাউজারের নিরাপদ স্যান্ডবক্সে ওয়েবসাইট অনুমতি ছাড়া ডিস্কে লিখতে পারে না—তাই ব্রাউজারে Blob তৈরি করে URL.createObjectURL(blob) দিয়ে ডাউনলোড ট্রিগার করতে হয় এবং শেষে URL.revokeObjectURL() দিয়ে মেমোরি মুক্ত করতে হয়।

মনে রাখবেন: JSON.stringify() অবজেক্টের ভেতর থাকা ফাংশন বা undefined প্রপার্টিগুলো বাদ দিয়ে শুধু বৈধ ডাটাগুলোই সংরক্ষণ করে।`,
    },
    keyPoints: {
      en: [
        'Pretty-Print Backups: JSON.stringify(obj, null, 2) indents with 2 spaces for readable export files.',
        'Blob + Download Pattern: Standard browser mechanism to export JSON, CSV, or PDFs offline.',
        'Revoke Object URLs: Call URL.revokeObjectURL(url) after triggering the download to free memory.',
        'Circular Reference Limit: JSON.stringify throws TypeError if an object references itself directly.',
      ],
      bn: [
        'পড়ার উপযোগী JSON: ৩য় আর্গুমেন্ট 2 দিলে JSON.stringify(obj, null, 2) সুন্দর ইনডেন্টসহ ফাইল বানায়।',
        'Blob ডাউনলোড: ব্রাউজারে অফলাইনে JSON, CSV বা PDF সেভ করার স্ট্যান্ডার্ড উপায়।',
        'মেমোরি ক্লিনআপ: ডাউনলোডের পর URL.revokeObjectURL() কল করা ভালো অভ্যাস।',
        'ফাংশন বাদ পড়ে: JSON ফাইলে ফাংশন বা undefined সেভ হয় না।',
      ],
    },
    commonMistakes: {
      en: [
        'Trying to import or call Node’s "fs" module in browser code.',
        'Passing a raw JavaScript object directly to new Blob([obj]) instead of JSON.stringify(obj)—writing "[object Object]" into the downloaded file!',
        'Trying to export circular objects with JSON.stringify().',
      ],
      bn: [
        'ব্রাউজারের কোডে Node.js-এর fs মডিউল ব্যবহারের চেষ্টা করা।',
        'JSON.stringify() না করে সরাসরি অবজেক্ট Blob-এ দেওয়া (ফাইলের ভেতর "[object Object]" লেখা হয়ে যায়!)।',
        'ডাউনলোডের পর অস্থায়ী লিংক সরিয়ে না নেওয়া।',
      ],
    },
    realWorldUse: {
      en: 'Exporting JSON progress backups, downloading CSV analytics reports, and generating landscape PDF certificates (like JS Quest’s Certificate page).',
      bn: 'অগ্রগতির JSON ব্যাকআপ এক্সপোর্ট, CSV রিপোর্ট ডাউনলোড এবং JS Quest-এর PDF সার্টিফিকেট ডাউনলোডে ফাইল আউটপুট ব্যবহৃত হয়।',
    },
    runtimeNote: {
      en: 'Browser JavaScript creates a Blob + URL.createObjectURL() to trigger a user download (it cannot silently overwrite arbitrary disk folders). Node.js writes directly to disk via fs.promises.writeFile().',
      bn: 'ব্রাউজার JavaScript ব্যবহারকারীর ডাউনলোড ফোল্ডারে Blob ডাউনলোড শুরু করতে পারে, কিন্তু সরাসরি হার্ডড্রাইভে ফাইল লিখতে পারে না। Node.js সরাসরি fs.promises.writeFile() দিয়ে লিখতে পারে।',
    },
    syntax: `// Browser file export pattern:
const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
const downloadUrl = URL.createObjectURL(blob);`,
    examples: [
      {
        title: { en: 'Serializing Data for Export', bn: 'এক্সপোর্টের জন্য ডাটা সিরিয়ালাইজ' },
        code: `const record = { xp: 150, level: 2 };
const jsonText = JSON.stringify(record, null, 2);
console.log(typeof jsonText); // "string"`,
        explanation: {
          en: 'The third argument (2) adds clean 2-space indentation for human-readable backups.',
          bn: 'তৃতীয় আর্গুমেন্ট 2 দিলে সুন্দর ইনডেন্টসহ পড়ার উপযোগী JSON ফাইল তৈরি হয়।',
        },
      },
      {
        title: { en: 'Generating CSV File Content', bn: 'এক্সপোর্টের জন্য CSV টেক্সট তৈরি' },
        code: `const items = [
  { topic: "Variables", xp: 20 },
  { topic: "Functions", xp: 30 },
];
const csv = ["topic,xp", ...items.map((r) => \`\${r.topic},\${r.xp}\`)].join("\\n");
console.log(csv);`,
        explanation: {
          en: 'Joining header + mapped comma-separated rows with "\\n" creates valid spreadsheet-ready CSV output.',
          bn: 'হেডার ও সারিগুলোকে কমা ও নিউলাইন দিয়ে জোড়া লাগিয়ে স্প্রেডশিটে খোলার উপযোগী CSV তৈরি করা হয়েছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What happens to the method inside obj during JSON.stringify(obj)?', bn: 'JSON.stringify(obj) করলে অবজেক্টের ভেতরের মেথডটির কী হয়?' },
      code: `const obj = { xp: 100, greet() { return "hi"; } };
console.log(JSON.stringify(obj));`,
      options: ['{"xp":100}', '{"xp":100,"greet":"hi"}', 'TypeError', '{"xp":100,"greet":null}'],
      correctIndex: 0,
      explanation: {
        en: 'JSON only supports data values (objects, arrays, strings, numbers, booleans, null)—functions are omitted.',
        bn: 'JSON শুধু ডাটা সমর্থন করে, ফাংশন নয়; তাই ফাংশন প্রপার্টি স্বয়ংক্রিয়ভাবে বাদ পড়ে।',
      },
    },
    guidedPractice: {
      title: { en: 'Build an Export Payload', bn: 'এক্সপোর্ট পেলোড তৈরি করুন' },
      instructions: {
        en: 'Format a backup object with version, exportedAt, and completed array using pretty JSON.stringify.',
        bn: 'version, exportedAt ও completed অ্যারেসহ একটি ব্যাকআপ অবজেক্ট সুন্দর JSON টেক্সটে রূপান্তর করুন।',
      },
      starterCode: `const backup = {\n  version: 1,\n  exportedAt: "2026-01-01",\n  completed: ["syntax-basics", "op-arithmetic"],\n};\nconsole.log(JSON.stringify(backup, null, 2));`,
      solutionHint: {
        en: 'Produces cleanly indented JSON ready to save into a .json Blob.',
        bn: 'সুন্দরভাবে ফরম্যাট করা .json ব্যাকআপ টেক্সট প্রিন্ট হবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'How does a browser web app typically save a generated JSON backup file for the user?',
          bn: 'ওয়েব ব্রাউজারে একটি অ্যাপ কীভাবে ব্যবহারকারীর জন্য JSON ব্যাকআপ ফাইল সংরক্ষণ করে?',
        },
        options: {
          en: ['Creating a Blob and triggering a download link', 'Calling fs.writeFileSync("/etc/backup.json")', 'Writing to RAM only', 'Using console.log'],
          bn: ['Blob তৈরি করে ডাউনলোড লিংক ট্রিগার করে', 'সরাসরি fs.writeFileSync ব্যবহার করে', 'শুধুমাত্র RAM-এ রেখে', 'console.log দিয়ে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Web apps package content into a Blob and trigger a download (or use File System Access API where supported).',
          bn: 'ব্রাউজার অ্যাপ Blob ও ডাউনলোড অ্যাঙ্কর ব্যবহার করে নিরাপদে ফাইল সেভ করায়।',
        },
      },
    ],
  },

  'output-gui': {
    objectives: {
      en: [
        'Understand updating the visual DOM or React component state as program output.',
        'Prevent Cross-Site Scripting (XSS) vulnerabilities by using textContent / JSX bindings instead of raw innerHTML.',
        'Keep formatting helpers separate from UI rendering logic.',
      ],
      bn: [
        'ভিজ্যুয়াল ইন্টারফেস (DOM বা React স্টেট) আপডেট করাকে প্রোগ্রাম আউটপুট হিসেবে বোঝা।',
        'নিরাপত্তার জন্য innerHTML-এর বদলে textContent বা নিরাপদ JSX বাইন্ডিং ব্যবহার করা।',
        'ডাটা ফরম্যাটিং লজিককে UI রেন্ডারিং থেকে আলাদা রাখা।',
      ],
    },
    concept: {
      en: 'GUI Output renders program state visually on screen—updating DOM text nodes, progress bars, tables, and interactive views safely.',
      bn: 'GUI আউটপুট হলো প্রোগ্রামের ডাটা ও ফলাফলকে নিরাপদভাবে পর্দায় দৃশ্যমান টেক্সট, প্রগ্রেস বার, কার্ড বা টেবিল আকারে প্রদর্শন করা।',
    },
    explanation: {
      en: `In interactive web and mobile applications, console.log() is invisible to ordinary users—the screen itself IS the primary output! JavaScript updates the screen either by mutating DOM elements directly (element.textContent = "Saved") or declaratively in frameworks like React by updating state (setScore(score + 10)), which triggers React to re-render only what changed.

Security is critical whenever displaying text entered by users. Never assign untrusted strings to element.innerHTML or document.write(): if a string contains <img onerror="..."> or <script>, the browser executes it as code (an XSS attack). Using element.textContent or standard React {variable} bindings automatically escapes special characters so everything renders harmlessly as plain text.

Separating pure text/label formatting functions (like formatProgressLabel(done, total)) from DOM manipulation keeps your presentation logic effortless to test.`,
      bn: `ওয়েব বা মোবাইল অ্যাপে সাধারণ ব্যবহারকারীরা কনসোল দেখেন না—স্ক্রিনের UI-ই হলো তাদের কাছে মূল আউটপুট! JavaScript দুইভাবে স্ক্রিন আপডেট করে: সরাসরি DOM এলিমেন্ট বদলে (element.textContent = "Saved") অথবা React-এর মতো ফ্রেমওয়ার্কে স্টেট পরিবর্তন করে (setScore(100))।

স্ক্রিনে ব্যবহারকারীর লেখা কোনো টেক্সট দেখানোর সময় নিরাপত্তা অত্যন্ত জরুরি। কখনোই অবিশ্বস্ত টেক্সটকে সরাসরি element.innerHTML-এ বসাবেন না; এতে ক্ষতিকর HTML/Script চালু হয়ে যেতে পারে (XSS আক্রমণ)। এর বদলে element.textContent অথবা React-এর স্বাভাবিক {text} বাইন্ডিং ব্যবহার করলে সব লেখা নিরাপদ প্লেইন টেক্সট হিসেবে দেখাবে।

UI-তে দেখানোর টেক্সট তৈরির জন্য ছোট পিওর ফরম্যাটিং ফাংশন (যেমন formatProgressLabel) আলাদা রাখলে তা পরীক্ষা করা খুব সহজ হয়।`,
    },
    keyPoints: {
      en: [
        'Use textContent, Never innerHTML for Text: Prevents XSS script injection.',
        'Declarative State (React): Update state and let the framework sync DOM changes cleanly.',
        'Avoid Blocking UI Alerts: Prefer inline banners/toasts over window.alert().',
        'Accessible Feedback: Update meaningful visible labels rather than relying solely on color.',
      ],
      bn: [
        'নিরাপদ textContent: টেক্সট দেখাতে innerHTML নয়, সবসময় textContent বা React বাইন্ডিং ব্যবহার করুন।',
        'ডিক্লারেটিভ স্টেট: স্টেট আপডেট করলে React নিজে থেকেই প্রয়োজনীয় UI অংশ রি-রেন্ডার করে।',
        'window.alert() এড়ান: আধুনিক UI-তে অ্যালার্ট বক্সের বদলে ইনলাইন বার্তা বা টোস্ট ব্যবহার করুন।',
        'অ্যাক্সেসিবল আউটপুট: শুধু রঙ নয়, পরিষ্কার টেক্সট লেবেল দিয়ে অবস্থান বোঝান।',
      ],
    },
    commonMistakes: {
      en: [
        'Using element.innerHTML = userInput, opening an XSS security hole.',
        'Using window.alert() for normal status feedback (blocked or jarring inside modern iframes and mobile WebViews).',
        'Forgetting to handle empty-state views (e.g., showing a blank box instead of "No lessons found").',
      ],
      bn: [
        'userInput সরাসরি innerHTML-এ বসিয়ে XSS নিরাপত্তা ঝুঁকি তৈরি করা।',
        'সাধারণ ফিডব্যাকের জন্য window.alert() ব্যবহার করা।',
        'ডাটা না থাকলে খালি স্ক্রিন দেখানো ("কোনো তথ্য নেই" বার্তা না দেখিয়ে)।',
      ],
    },
    realWorldUse: {
      en: 'Updating XP badges, rendering lesson progress bars, showing live test pass/fail results, and displaying form errors.',
      bn: 'XP ব্যাজ আপডেট, প্রগ্রেস বার, লাইভ টেস্ট পাস/ফেল ফলাফল এবং ফর্মের এরর বার্তা প্রদর্শনে GUI আউটপুট ব্যবহৃত হয়।',
    },
    runtimeNote: {
      en: 'GUI rendering exists in Browser JavaScript (DOM / Canvas / React) and Capacitor mobile WebViews, not in core Node.js.',
      bn: 'GUI রেন্ডারিং ব্রাউজার ও মোবাইল WebView-এ কাজ করে, সাধারণ Node.js টার্মিনালে নয়।',
    },
    syntax: `// Safe DOM text output:
// statusElement.textContent = "Lesson Completed";`,
    examples: [
      {
        title: { en: 'Formatting UI Status Text', bn: 'UI স্ট্যাটাস টেক্সট তৈরি' },
        code: `function formatProgressLabel(done, total) {
  return \`\${done} of \${total} completed\`;
}
console.log(formatProgressLabel(4, 10));`,
        explanation: {
          en: 'Pure formatting helpers keep UI components clean and easy to test.',
          bn: 'পরিষ্কার ফরম্যাটিং ফাংশন ব্যবহার করলে UI কোড সহজ ও পরীক্ষাযোগ্য থাকে।',
        },
      },
      {
        title: { en: 'Generating Safe Empty-State Messages', bn: 'খালি অবস্থার নিরাপদ UI বার্তা' },
        code: `function renderResultSummary(matches) {
  if (matches.length === 0) return "No matching problems found.";
  return \`Showing \${matches.length} problem(s)\`;
}
console.log(renderResultSummary([]));
console.log(renderResultSummary(["Sum", "Sort"]));`,
        explanation: {
          en: 'Explicit empty-state helpers give users clear guidance when lists are empty.',
          bn: 'তালিকা খালি থাকলে ফাঁকা স্ক্রিনের বদলে স্পষ্ট বার্তা দেখানোর লজিক তৈরি করা হয়েছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'If a user enters "<script>alert(1)</script>" into a profile bio, which property renders it harmlessly as literal text?', bn: 'ব্যবহারকারী "<script>alert(1)</script>" লিখলে কোন প্রপার্টি সেটিকে নিরাপদে সাধারণ টেক্সট হিসেবে দেখাবে?' },
      code: `// Setting bio output on a DOM element:
// el.textContent = bio; vs el.innerHTML = bio;`,
      options: ['el.textContent', 'el.innerHTML', 'document.write()', 'eval()'],
      correctIndex: 0,
      explanation: {
        en: 'textContent never parses HTML tags—it displays the literal characters safely.',
        bn: 'textContent কখনো HTML ট্যাগ হিসেবে পার্স করে না, সরাসরি সাধারণ অক্ষর হিসেবে দেখায়।',
      },
    },
    guidedPractice: {
      title: { en: 'Build a Badge Status Formatter', bn: 'ব্যাজ স্ট্যাটাস ফরম্যাটার তৈরি করুন' },
      instructions: {
        en: 'Format a UI progress label showing percentage completion rounded cleanly.',
        bn: 'সম্পন্ন হওয়া পাঠের সংখ্যা থেকে শতাংশ হিসাব করে UI লেবেল তৈরি করুন।',
      },
      starterCode: `function formatCompletionBanner(done, total) {\n  const pct = total > 0 ? Math.round((done / total) * 100) : 0;\n  return \`Progress: \${done}/\${total} (\${pct}%)\`;\n}\nconsole.log(formatCompletionBanner(34, 68));`,
      solutionHint: {
        en: 'Prints "Progress: 34/68 (50%)".',
        bn: '"Progress: 34/68 (50%)" প্রিন্ট হবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which DOM property safely displays plain text without interpreting HTML tags?',
          bn: 'HTML ট্যাগ রান না করেই নিরাপদভাবে প্লেইন টেক্সট দেখাতে কোন DOM প্রপার্টি ব্যবহৃত হয়?',
        },
        options: {
          en: ['textContent', 'innerHTML', 'eval', 'document.write'],
          bn: ['textContent', 'innerHTML', 'eval', 'document.write'],
        },
        correctIndex: 0,
        explanation: {
          en: 'textContent treats everything as plain text, preventing HTML/script injection.',
          bn: 'textContent সব ইনপুটকে প্লেইন টেক্সট হিসেবে দেখায়, তাই স্ক্রিপ্ট ইনজেকশন হয় না।',
        },
      },
    ],
  },

  'output-database': {
    objectives: {
      en: [
        'Understand persisting created or updated application records into a database as output.',
        'Explain ACID/transaction atomicity—why database writes roll back safely if interrupted.',
        'Prepare clean immutable records with primary keys and ISO timestamps before writing.',
      ],
      bn: [
        'ডাটাবেসে নতুন বা আপডেট করা রেকর্ড সংরক্ষণ করাকে প্রোগ্রাম আউটপুট হিসেবে বোঝা।',
        'ট্রানজ্যাকশনের নিরাপত্তা (অসম্পূর্ণ লেখা রোলব্যাক হওয়া) সম্পর্কে জানা।',
        'ডাটাবেসে লেখার আগে প্রাইমারি কী (id) ও ISO টাইমস্ট্যাম্পসহ পরিষ্কার রেকর্ড তৈরি করা।',
      ],
    },
    concept: {
      en: 'Database Output persists application records into structured, transactional storage so progress and edits survive reloads and offline restarts.',
      bn: 'ডাটাবেস আউটপুট হলো প্রোগ্রামের নতুন বা পরিবর্তিত তথ্যকে ট্রানজ্যাকশনাল স্থায়ী স্টোরেজে সংরক্ষণ করা, যাতে অ্যাপ রিলোড বা বন্ধ করলেও তথ্য হারিয়ে না যায়।',
    },
    explanation: {
      en: `Whenever you finish a lesson in JS Quest, earn XP, or save a note, that state must be written out to persistent database storage. Unlike overwriting a whole text file manually, databases write structured records inside Transactions.

A transaction guarantees "all-or-nothing" atomicity: if three related updates are inside one readwrite transaction and a failure occurs halfway through, the database automatically rolls back all three so your data is never left half-corrupted. In IndexedDB, db.put(store, record) handles upserts cleanly—inserting if the id is new, or updating if the id already exists.

When preparing records for database output, always attach a consistent unique id and standardized ISO-8601 timestamps (new Date().toISOString()) so records sort reliably across timezones and devices.`,
      bn: `আপনি যখন JS Quest-এ কোনো পাঠ শেষ করেন বা নোট সেভ করেন, তখন সেই তথ্য ডাটাবেসে লিখে রাখতে হয়। সাধারণ টেক্সট ফাইলে পুরোটা নতুন করে লেখার বদলে ডাটাবেস "ট্রানজ্যাকশন" ব্যবহার করে নিরাপদভাবে রেকর্ড সংরক্ষণ করে।

ট্রানজ্যাকশন মানে হলো "সবটুকু অথবা কিছুই না": একটি ট্রানজ্যাকশনের ভেতরে তিনটি ডাটা আপডেট চলার মাঝপথে যদি বিদ্যুৎ চলে যায় বা এরর হয়, তবে অর্ধেক লেখা হয়ে ডাটা নষ্ট না হয়ে পুরো পরিবর্তনটি রোলব্যাক হয়ে আগের অবস্থায় ফিরে যায়। IndexedDB-তে db.put() দিয়ে সহজেই নতুন রেকর্ড যোগ বা পুরোনো রেকর্ড আপডেট করা যায়।

ডাটাবেসে রেকর্ড সেভ করার আগে সবসময় একটি ইউনিক id ও ISO টাইমস্ট্যাম্প (new Date().toISOString()) যুক্ত রাখা ভালো অভ্যাস।`,
    },
    keyPoints: {
      en: [
        'Atomic Transactions: Prevents half-written or corrupted records during crashes.',
        'put() vs add(): In IndexedDB, put() updates existing keys or inserts new ones; add() throws if the key already exists.',
        'ISO Timestamps: new Date().toISOString() stores UTC timestamps consistently across regions.',
        'Await Before Confirming: Only show "Saved" in the UI after the write Promise resolves.',
      ],
      bn: [
        'নিরাপদ ট্রানজ্যাকশন: মাঝপথে ব্যর্থ হলে অর্ধেক লেখা ডাটা রোলব্যাক হয়ে যায়।',
        'put() বনাম add(): IndexedDB-তে put() থাকলে আপডেট ও না থাকলে নতুন তৈরি করে; আর add() ডুপ্লিকেট কী পেলে এরর দেয়।',
        'ISO টাইমস্ট্যাম্প: সবসময় new Date().toISOString() ফরম্যাটে সময় সংরক্ষণ করুন।',
        'সেভ নিশ্চিত হওয়া: রাইট প্রমিজ সফল হওয়ার পরই UI-তে "Saved" দেখান।',
      ],
    },
    commonMistakes: {
      en: [
        'Showing a "Saved!" confirmation immediately before await db.put(...) completes.',
        'Writing records without a unique primary key id when the store keyPath expects "id".',
        'Storing formatted local date strings like "11/30/2026" that do not sort chronologically instead of ISO strings.',
      ],
      bn: [
        'await db.put() শেষ হওয়ার আগেই "Saved!" দেখিয়ে দেওয়া।',
        'keyPath হিসেবে "id" নির্ধারিত থাকা সত্ত্বেও id ছাড়া অবজেক্ট সেভ করতে যাওয়া।',
        'ISO টাইমস্ট্যাম্পের বদলে সাধারণ লোকাল তারিখের টেক্সট সেভ করা, যা পরে সর্ট করা কঠিন হয়।',
      ],
    },
    realWorldUse: {
      en: 'Persisting XP totals, study notes, challenge code drafts, offline sync queues, and user settings.',
      bn: 'XP সংরক্ষণ, স্টাডি নোট সেভ করা, কোড ড্রাফট রাখা এবং অফলাইন-টু-অনলাইন সিঙ্ক কিউ সংরক্ষণে ডাটাবেস আউটপুট ব্যবহৃত হয়।',
    },
    runtimeNote: {
      en: 'Browser/Capacitor apps write locally to IndexedDB. Node.js servers write to relational or document databases.',
      bn: 'ব্রাউজার ও Capacitor অ্যাপ লোকাল IndexedDB-তে ডাটা লিখে, আর Node.js সার্ভার ডাটাবেস সার্ভারে লিখে।',
    },
    syntax: `// IndexedDB write pattern:
await db.put("notes", { id: "note_1", title: "Scope", updatedAt: new Date().toISOString() });`,
    examples: [
      {
        title: { en: 'Preparing a Timestamped Record', bn: 'টাইমস্ট্যাম্পসহ রেকর্ড তৈরি' },
        code: `const note = { id: "n1", title: "Loops", updatedAt: "2026-01-01T00:00:00Z" };
console.log(note.id, note.title);`,
        explanation: {
          en: 'Consistent primary keys (id) allow updates and inserts via put().',
          bn: 'একটি নির্দিষ্ট id থাকলে put() দিয়ে সহজেই ডাটা আপডেট বা যোগ করা যায়।',
        },
      },
      {
        title: { en: 'Immutable Upsert Helper Simulation', bn: 'নতুন রেকর্ড যোগ ও আপডেট অনুকরণ' },
        code: `function upsertRecord(records, next) {
  const exists = records.some((r) => r.id === next.id);
  return exists
    ? records.map((r) => (r.id === next.id ? next : r))
    : [...records, next];
}
const dbList = upsertRecord([{ id: "a", xp: 10 }], { id: "a", xp: 25 });
console.log(dbList); // [{ id: "a", xp: 25 }]`,
        explanation: {
          en: 'Upsert replaces the matching id if present or appends if new—mirroring IndexedDB put().',
          bn: 'আইডি আগে থেকেই থাকলে আপডেট এবং নতুন হলে যুক্ত করার মাধ্যমে IndexedDB put()-এর কাজ দেখানো হয়েছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'Why does ISO-8601 ("2026-03-05T10:00:00Z") sort reliably as strings?', bn: 'ISO-8601 তারিখের স্ট্রিংগুলো বর্ণানুক্রমে সর্ট করলেও কেন সঠিক ক্রমে থাকে?' },
      code: `const dates = ["2026-12-01", "2026-02-15", "2025-11-30"];
console.log([...dates].sort());`,
      options: ['Because YYYY-MM-DD puts largest unit (year) first', 'Because JS converts strings to timestamps automatically', 'It actually sorts wrongly', 'Throws TypeError'],
      correctIndex: 0,
      explanation: {
        en: 'Putting Year -> Month -> Day from left to right makes alphabetical order identical to chronological order!',
        bn: 'বাম থেকে ডানে বছর -> মাস -> দিন থাকায় সাধারণ স্ট্রিং সর্টই নিখুঁত সময়ের ক্রমে সাজিয়ে দেয়।',
      },
    },
    guidedPractice: {
      title: { en: 'Build a Safe Record Factory', bn: 'নিরাপদ ডাটাবেস রেকর্ড তৈরি করুন' },
      instructions: {
        en: 'Write createNoteRecord(id, title, body) returning a clean trimmed object with updatedAt.',
        bn: 'id, title, body ও updatedAt সহ একটি পরিষ্কার ডাটাবেস রেকর্ড অবজেক্ট রিটার্ন করুন।',
      },
      starterCode: `function createNoteRecord(id, title, body) {\n  return {\n    id,\n    title: title.trim() || "Untitled",\n    body: body.trim(),\n    updatedAt: new Date().toISOString(),\n  };\n}\nconsole.log(createNoteRecord("note_1", " Closures ", "Remember outer scope"));`,
      solutionHint: {
        en: 'Normalizes whitespace and stamps an ISO timestamp ready for IndexedDB put().',
        bn: 'স্পেস পরিষ্কার করে এবং ISO টাইমস্ট্যাম্প যুক্ত করে সেভের উপযোগী অবজেক্ট তৈরি করে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Why do databases like IndexedDB use transactions for write operations?',
          bn: 'IndexedDB-এর মতো ডাটাবেসে ডাটা লেখার সময় ট্রানজ্যাকশন ব্যবহার করা হয় কেন?',
        },
        options: {
          en: ['To ensure writes either complete cleanly or roll back safely', 'To slow down execution', 'To delete old backups', 'To convert code to CSS'],
          bn: ['ডাটা সম্পূর্ণভাবে সেভ হওয়া বা নিরাপদে রোলব্যাক নিশ্চিত করতে', 'কোড ধীর করতে', 'পুরোনো ব্যাকআপ মুছতে', 'CSS-এ রূপান্তর করতে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Transactions preserve database integrity against partial or interrupted writes.',
          bn: 'ট্রানজ্যাকশন ডাটাবেসের অখণ্ডতা রক্ষা করে এবং অর্ধেক লেখা ডাটার ক্ষতি আটকায়।',
        },
      },
    ],
  },

  'output-audio-sound': {
    objectives: {
      en: [
        'Understand how web software generates synthesized sound (Web Audio API) or plays recorded audio.',
        'Respect browser autoplay restrictions requiring a user gesture (click/tap) before AudioContext starts.',
        'Respect user mute settings and clean up audio nodes after playback.',
      ],
      bn: [
        'Web Audio API দিয়ে ব্রাউজারে অফলাইনে শব্দ তৈরি ও বাজানোর পদ্ধতি বোঝা।',
        'শব্দ চালানোর আগে ব্যবহারকারীর ক্লিক/ট্যাপ (Autoplay Policy) প্রয়োজনীয়তা জানা।',
        'ব্যবহারকারীর মিউট সেটিংস মেনে চলা এবং শব্দ শেষে রিসোর্স বন্ধ করা।',
      ],
    },
    concept: {
      en: 'Audio / Sound Output generates synthesized waveforms or plays recorded audio buffers to deliver auditory feedback and cues.',
      bn: 'অডিও / সাউন্ড আউটপুট হলো তরঙ্গ সংশ্লেষণ (Synthesize) বা অডিও ক্লিপ বাজিয়ে ব্যবহারকারীকে শ্রবণযোগ্য ফিডব্যাক বা সংকেত দেওয়া।',
    },
    explanation: {
      en: `Sound cues make interactive applications feel alive—confirming when all problem-solving tests pass, signaling a timer alarm, or celebrating a level up. On the web, you have two tools: HTMLAudioElement (for pre-recorded MP3/WAV files) and the Web Audio API (AudioContext), which synthesizes crisp chimes and tones purely with math—working 100% offline with zero audio asset downloads!

Inside the Web Audio API, you connect modular audio nodes together like guitar pedals: an OscillatorNode (generates a sine/triangle wave at frequency Hz) connects to a GainNode (controls volume/fade-out), which connects to ctx.destination (the device speakers).

All modern browsers enforce strict Autoplay Policies: you cannot play sound automatically on page load before the user clicks or taps something. Always initialize or resume AudioContext inside a click handler, and check the user's sound toggle preference first.`,
      bn: `সঠিক মুহূর্তে হালকা সাউন্ড ফিডব্যাক অ্যাপকে জীবন্ত করে তোলে—যেমন সব টেস্ট কেস পাস হলে বা লেভেল বাড়লে চমৎকার টিউন বাজা। ব্রাউজারে অডিওর দুটি মাধ্যম আছে: রেকর্ড করা ফাইল চালানোর জন্য HTMLAudioElement এবং সম্পূর্ণ অফলাইনে গণিতের মাধ্যমে সুর তৈরি করার জন্য Web Audio API (AudioContext)।

Web Audio API-তে একটি OscillatorNode (যা ফ্রিকোয়েন্সি অনুযায়ী শব্দ তরঙ্গ বানায়) একটি GainNode (ভলিউম ও ফেড-আউট নিয়ন্ত্রক)-এর সাথে যুক্ত হয়ে স্পিকারে (ctx.destination) যায়। ফলে আলাদা MP3 ফাইল ছাড়াই নিখুঁত শব্দ তৈরি হয়!

ব্রাউজারের Autoplay নীতিমালা অনুযায়ী ব্যবহারকারীর ক্লিক বা ট্যাপ ছাড়া কোনো পেজ লোডের সময়ই আপনা-আপনি শব্দ বাজতে পারে না। এছাড়া অ্যাপের মিউট সেটিংস চালু থাকলে শব্দ বন্ধ রাখা উচিত।`,
    },
    keyPoints: {
      en: [
        'Offline Synthesis: Web Audio OscillatorNode creates tones without any external audio files.',
        'User Gesture Gate: Autoplay rules require a user click/tap before AudioContext can output sound.',
        'Smooth Gain Envelope: Ramping volume down smoothly avoids harsh speaker "clicks".',
        'Honor Mute Toggle: Always check soundEnabled before triggering audio cues.',
      ],
      bn: [
        'অফলাইন সাউন্ড: OscillatorNode কোনো বাহ্যিক অডিও ফাইল ছাড়াই শব্দ তৈরি করে।',
        'ক্লিক/ট্যাপ শর্ত: ব্রাউজার অটোপ্লে নীতির কারণে ব্যবহারকারীর ইন্টারঅ্যাকশন ছাড়া অডিও চলে না।',
        'মসৃণ ফেড-আউট: GainNode দিয়ে ভলিউম ধীরে কমালে কর্কশ ক্লিক শব্দ হয় না।',
        'মিউট সম্মান: ব্যবহারকারী সাউন্ড বন্ধ রাখলে কোনো অডিও বাজাবেন না।',
      ],
    },
    commonMistakes: {
      en: [
        'Creating a brand-new AudioContext on every single button click (browsers limit active contexts—reuse one shared AudioContext!).',
        'Trying to play background audio automatically on page load before user interaction.',
        'Forgetting to call osc.stop() after playing a synthesized tone.',
      ],
      bn: [
        'প্রতিবার ক্লিকে নতুন AudioContext তৈরি করা (একটিই রিইউজ করা উচিত)।',
        'ব্যবহারকারীর কোনো ক্লিক ছাড়াই পেজ লোডে অডিও বাজানোর চেষ্টা করা।',
        'মিউট সেটিংস পরীক্ষা না করেই সাউন্ড বাজিয়ে দেওয়া।',
      ],
    },
    realWorldUse: {
      en: 'Achievement chimes, puzzle/quiz success feedback, browser metronomes/synthesizers, and notification alerts.',
      bn: 'কুইজ বা কোডিং চ্যালেঞ্জ জয়ের শব্দ, টাইমার অ্যালার্ম, এবং শিক্ষামূলক অ্যাপে অডিও ফিডব্যাক দিতে এটি ব্যবহৃত হয়।',
    },
    runtimeNote: {
      en: 'Web Audio API is a Browser API. Browsers block audio playback until triggered by a user gesture (click/tap). Core Node.js has no built-in speaker playback API.',
      bn: 'Web Audio API শুধুমাত্র ব্রাউজারে কাজ করে এবং ব্যবহারকারীর ক্লিক বা ট্যাপ ছাড়া শব্দ বাজানো ব্রাউজারে সীমাবদ্ধ।',
    },
    syntax: `// Browser Web Audio API tone snippet:
// const ctx = new AudioContext();
// const osc = ctx.createOscillator();`,
    examples: [
      {
        title: { en: 'Respecting Sound Preferences', bn: 'সাউন্ড সেটিংস মেনে চলা' },
        code: `function shouldPlayTone(soundEnabled, userInteracted) {
  return soundEnabled && userInteracted;
}
console.log(shouldPlayTone(true, true)); // true`,
        explanation: {
          en: 'Always respect the user’s mute/sound setting before playing audio cues.',
          bn: 'সাউন্ড বাজানোর আগে ব্যবহারকারীর সেটিংস চালু আছে কিনা যাচাই করা উচিত।',
        },
      },
      {
        title: { en: 'Mapping Musical Notes to Frequencies (Hz)', bn: 'মিউজিক্যাল নোটকে ফ্রিকোয়েন্সিতে (Hz) রূপান্তর' },
        code: `const NOTE_HZ = { C5: 523.25, E5: 659.25, G5: 783.99 };
const successChord = ["C5", "E5", "G5"].map((n) => NOTE_HZ[n]);
console.log("Success frequencies (Hz):", successChord);`,
        explanation: {
          en: 'Oscillator frequency takes Hertz numbers; mapping note names produces clean achievement arpeggios.',
          bn: 'অসিলেটরের ফ্রিকোয়েন্সি হার্জে (Hz) দেওয়া হয়; C5-E5-G5 বাজালে সুন্দর জয়ের সুর তৈরি হয়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'When will shouldPlayTone(false, true) allow playback?', bn: 'shouldPlayTone(false, true) দিলে কী ফলাফল আসবে?' },
      code: `function shouldPlayTone(soundEnabled, userInteracted) {
  return soundEnabled && userInteracted;
}
console.log(shouldPlayTone(false, true));`,
      options: ['false (user muted sound)', 'true', 'undefined', 'Throws Error'],
      correctIndex: 0,
      explanation: {
        en: 'Even though the user clicked, soundEnabled is false, so && returns false.',
        bn: 'ব্যবহারকারী ক্লিক করলেও soundEnabled বন্ধ থাকায় && ফলাফল false দেয়।',
      },
    },
    guidedPractice: {
      title: { en: 'Design a Safe Audio Cue Dispatcher', bn: 'নিরাপদ অডিও কিউ হেল্পার তৈরি করুন' },
      instructions: {
        en: 'Guard cue selection so "muted" returns null instead of frequencies when sound is disabled.',
        bn: 'সাউন্ড বন্ধ থাকলে ফ্রিকোয়েন্সির বদলে null রিটার্ন করার গার্ড লজিক পরীক্ষা করুন।',
      },
      starterCode: `const CUES = { pass: [523, 659], fail: [220, 180] };\nfunction getAudioCue(type, soundOn) {\n  if (!soundOn) return null;\n  return CUES[type] ?? null;\n}\nconsole.log(getAudioCue("pass", true), getAudioCue("pass", false));`,
      solutionHint: {
        en: 'Logs [523, 659] when enabled and null when muted.',
        bn: 'চালু থাকলে [523, 659] এবং বন্ধ থাকলে null দেখাবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What must happen before a browser permits Web Audio playback?',
          bn: 'ব্রাউজারে Web Audio শব্দ বাজানোর অনুমতি পাওয়ার আগে কী প্রয়োজন?',
        },
        options: {
          en: ['A user gesture (such as a click or tap)', 'A Node.js server restart', 'A database reset', 'An SVG icon'],
          bn: ['ব্যবহারকারীর একটি ইন্টারঅ্যাকশন (ক্লিক বা ট্যাপ)', 'Node.js সার্ভার রিস্টার্ট', 'ডাটাবেস রিসেট', 'SVG আইকন'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Browser autoplay policies block unrequested audio until the user interacts with the page.',
          bn: 'অবাঞ্ছিত শব্দ আটকাতে ব্রাউজার ব্যবহারকারীর ক্লিক/ট্যাপ ছাড়া অডিও চালাতে দেয় না।',
        },
      },
    ],
  },

  'output-graphical-chart': {
    objectives: {
      en: [
        'Understand rendering 2D graphics, charts, and data visualizations using SVG and HTML5 Canvas.',
        'Translate raw numeric datasets into proportional widths, heights, and (x, y) coordinates via math.',
        'Avoid division-by-zero errors when scaling empty or all-zero datasets.',
      ],
      bn: [
        'SVG ও HTML5 Canvas দিয়ে ২ডি গ্রাফিক্স ও ডাটা চার্ট তৈরির মূলনীতি বোঝা।',
        'গণিত ব্যবহার করে কাঁচা সংখ্যাকে আনুপাতিক প্রস্থ, উচ্চতা ও (x, y) স্থানাঙ্কে রূপান্তর করা।',
        'খালি বা শূন্য ডাটায় ০ দিয়ে ভাগের সমস্যা এড়িয়ে স্কেলিং করা।',
      ],
    },
    concept: {
      en: 'Graphical / Chart Output maps numeric datasets onto 2D geometry (bars, lines, arcs, progress rings) using SVG vectors or HTML5 Canvas pixels.',
      bn: 'গ্রাফিক্যাল বা চার্ট আউটপুট হলো সংখ্যার তথ্যকে SVG ভেক্টর বা HTML5 Canvas ব্যবহার করে বার, লাইন বা প্রগ্রেস গ্রাফের চিত্রে রূপান্তর করা।',
    },
    explanation: {
      en: `A table of 30 numbers is slow to scan, whereas a bar chart or line sparkline reveals trends at a single glance. Every graphical chart boils down to normalizing data values onto screen coordinates using simple ratio math: normalized = value / maxValue.

Web browsers provide two native rendering engines for 2D graphics:
• SVG (Scalable Vector Graphics): Uses XML/DOM elements like <rect>, <circle>, and <path>. Because shapes are mathematical vectors, SVGs stay razor-sharp at any zoom level and support hover events and accessibility labels easily.
• HTML5 Canvas: Provides an immediate-mode pixel surface via canvas.getContext("2d") (fillRect, arc, lineTo). Canvas excels when drawing thousands of moving particles, complex physics simulations, or high-FPS games.

Notice that in screen coordinates, y = 0 sits at the TOP edge and increases DOWNWARD—so the top of a taller bar actually has a smaller y coordinate (chartHeight - barHeight)!`,
      bn: `একগাদা সংখ্যার সারণি পড়ার চেয়ে একটি বার চার্ট বা লাইন গ্রাফ দেখলেই মুহূর্তে প্রবণতা বোঝা যায়। যেকোনো চার্ট আঁকার মূল সূত্র হলো অনুপাত: value / maxValue দিয়ে সংখ্যাকে পিক্সেল বা শতাংশে রূপান্তর করা।

ব্রাউজারে ২ডি গ্রাফিক্সের জন্য দুটি শক্তিশালী মাধ্যম রয়েছে:
• SVG (Scalable Vector Graphics): এটি DOM এলিমেন্ট (<rect>, <circle>, <path>) দিয়ে গঠিত ভেক্টর গ্রাফিক্স। যতই জুম করা হোক না কেন SVG কখনো ঝাপসা হয় না এবং চার্ট ও আইকনের জন্য সেরা।
• HTML5 Canvas: getContext("2d") দিয়ে সরাসরি পিক্সেলে আঁকার জন্য ব্যবহৃত হয়—গেম বা হাজার হাজার কণার অ্যানিমেশনে এটি অত্যন্ত দ্রুতগতির।

স্ক্রিন কো-অর্ডিনেটে মনে রাখবেন: y = 0 থাকে একদম ওপরের প্রান্তে এবং নিচের দিকে মান বাড়ে; তাই নিচ থেকে ওঠা বারের শুরুর y হয় chartHeight - barHeight।`,
    },
    keyPoints: {
      en: [
        'SVG vs. Canvas: Use SVG for crisp UI charts/icons/diagrams; use Canvas for dense pixel drawing or 60fps games.',
        'Ratio Scaling Formula: pixelSize = (value / max) * availablePixels.',
        'Guard Max === 0: Always fallback if max <= 0 so you never divide by zero (NaN widths break layouts!).',
        'Top-Left Origin: y increases downward on digital screens.',
      ],
      bn: [
        'SVG বনাম Canvas: চার্ট ও আইকনের জন্য SVG, এবং দ্রুতগতির গেম/অ্যানিমেশনের জন্য Canvas।',
        'স্কেলিং সূত্র: pixelSize = (value / max) * availablePixels।',
        'শূন্য দিয়ে ভাগ রোধ: সব মান ০ হলে যেন NaN না আসে সেজন্য max <= 0 চেক করুন।',
        'অক্ষের দিক: স্ক্রিনে (0, 0) বিন্দুটি ওপরে বাম কোণায় থাকে।',
      ],
    },
    commonMistakes: {
      en: [
        'Dividing by maxValue when all dataset entries are 0 (0 / 0 = NaN!), breaking SVG width/height attributes.',
        'Forgetting that y = 0 is at the top of SVG/Canvas, rendering bar charts upside down from the ceiling.',
        'Using Canvas for simple interactive icons/charts when SVG would be sharper and accessible.',
      ],
      bn: [
        'সব ডাটা 0 হলে 0 / 0 থেকে NaN পেয়ে চার্ট ভেঙে যাওয়া।',
        'y অক্ষ ওপর থেকে নিচে বাড়ে তা ভুলে গিয়ে বার চার্ট উল্টো দিকে এঁকে ফেলা।',
        'অপ্রয়োজনে জটিল ক্যানভাস লেখা যেখানে SVG অনেক পরিষ্কার।',
      ],
    },
    realWorldUse: {
      en: 'Dashboard XP activity charts, completion progress rings, analytics sparklines, and interactive math/physics plots.',
      bn: 'ড্যাশবোর্ডের সাপ্তাহিক XP গ্রাফ, প্রগ্রেস রিং, অ্যানালিটিক্স চার্ট ও সিমুলেশন গ্রাফ তৈরিতে এটি ব্যবহৃত হয়।',
    },
    runtimeNote: {
      en: 'SVG and Canvas 2D are Browser Web APIs (Node.js requires external libraries to render graphics).',
      bn: 'SVG ও Canvas 2D হলো ব্রাউজারের নিজস্ব Web API।',
    },
    syntax: `function toBarPercentage(value, max) {
  if (max <= 0) return 0;
  return Math.round((value / max) * 100);
}`,
    examples: [
      {
        title: { en: 'Scaling Chart Values', bn: 'চার্টের মান স্কেল করা' },
        code: `const solved = 15;
const total = 20;
const percent = Math.round((solved / total) * 100);
console.log(percent + "%"); // "75%"`,
        explanation: {
          en: 'Ratio math maps raw counts cleanly onto 0–100% visual widths or heights.',
          bn: 'অনুপাতের হিসাব ব্যবহার করে ডাটাকে ০–১০০% দৈর্ঘ্যের বারে রূপান্তর করা হয়।',
        },
      },
      {
        title: { en: 'Computing SVG Bar Coordinates', bn: 'SVG বারের উচ্চতা ও Y স্থানাঙ্ক হিসাব' },
        code: `const data = [10, 40, 25];
const chartHeight = 100;
const max = Math.max(...data, 1);

const bars = data.map((val) => {
  const height = Math.round((val / max) * chartHeight);
  const y = chartHeight - height;
  return { val, height, y };
});
console.log(bars);`,
        explanation: {
          en: 'Using Math.max(...data, 1) prevents zero-division, and chartHeight - height anchors every bar cleanly to the bottom baseline.',
          bn: 'Math.max(..., 1) শূন্য দিয়ে ভাগ আটকায় এবং chartHeight - height প্রতিটি বারকে নিচের ভিত্তিরেখা থেকে ওপরে তোলে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'In a 120px-tall SVG chart, what is the top y coordinate for a bar of height 90px anchored at the bottom?', bn: '১২০px উঁচু চার্টে নিচ থেকে ৯০px লম্বা একটি বারের ওপরের y স্থানাঙ্ক কত হবে?' },
      code: `const chartHeight = 120;
const barHeight = 90;
const y = chartHeight - barHeight;
console.log(y);`,
      options: ['30', '90', '120', '210'],
      correctIndex: 0,
      explanation: {
        en: 'Because y = 0 is at the top, a 90px bar sitting on the 120px floor starts at y = 120 - 90 = 30.',
        bn: 'y = 0 ওপর থেকে শুরু হয়, তাই ১২০px তলা থেকে ৯০px উঁচু বারটি y = 30 থেকে শুরু হবে।',
      },
    },
    guidedPractice: {
      title: { en: 'Normalize Dataset to Bar Widths', bn: 'বার চার্টের প্রস্থ হিসাব করুন' },
      instructions: {
        en: 'Convert dailyXP into percentage widths relative to the highest day safely.',
        bn: 'সর্বোচ্চ দিনের তুলনায় প্রতিদিন কত শতাংশ বার হবে তা গণনা করুন।',
      },
      starterCode: `const dailyXP = [0, 30, 60, 15];\nconst max = Math.max(...dailyXP);\nconst widths = dailyXP.map((xp) => (max > 0 ? Math.round((xp / max) * 100) : 0));\nconsole.log(widths);`,
      solutionHint: {
        en: 'Outputs [0, 50, 100, 25].',
        bn: 'আউটপুট আসবে [0, 50, 100, 25]।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which two built-in browser technologies render 2D charts and graphics?',
          bn: 'ব্রাউজারে ২ডি চার্ট ও গ্রাফিক্স আঁকার জন্য বিল্ট-ইন দুটি প্রযুক্তি কী কী?',
        },
        options: {
          en: ['SVG and HTML5 Canvas', 'process.stdout and fs', 'SQL and CSV', 'JSON and DNS'],
          bn: ['SVG এবং HTML5 Canvas', 'process.stdout এবং fs', 'SQL এবং CSV', 'JSON এবং DNS'],
        },
        correctIndex: 0,
        explanation: {
          en: 'SVG provides scalable DOM vector shapes, while Canvas provides fast 2D/WebGL pixel drawing.',
          bn: 'SVG ভেক্টর গ্রাফিক্স ও Canvas দ্রুত পিক্সেল/২ডি ড্রয়িংয়ের জন্য ব্যবহৃত হয়।',
        },
      },
    ],
  },

  'output-hardware-external': {
    objectives: {
      en: [
        'Understand sending software commands outward to printers, vibration haptics, Bluetooth, and serial devices.',
        'Apply safe feature detection before invoking optional browser or native hardware APIs.',
        'Distinguish web sandbox capabilities from Capacitor Android plugins and Node.js peripheral libraries.',
      ],
      bn: [
        'প্রিন্টার, ভাইব্রেশন, ব্লুটুথ ও সিরিয়াল ডিভাইসে সফটওয়্যার থেকে নির্দেশনা পাঠানোর ধারণা বোঝা।',
        'ঐচ্ছিক হার্ডওয়্যার API কল করার আগে নিরাপদ ফিচার ডিটেকশন প্রয়োগ করা।',
        'ওয়েব ব্রাউজার, Capacitor Android প্লাগইন ও Node.js হার্ডওয়্যার ক্ষমতার পার্থক্য জানা।',
      ],
    },
    concept: {
      en: 'Hardware / External Device Output transmits commands or physical signals—such as print jobs, haptic vibrations, or serial packets—from software to peripherals.',
      bn: 'হার্ডওয়্যার বা বাহ্যিক ডিভাইস আউটপুট হলো সফটওয়্যার থেকে প্রিন্টার, ভাইব্রেশন মোটর, ব্লুটুথ বা মাইক্রোকন্ট্রোলারের মতো যন্ত্রে সংকেত পাঠানো।',
    },
    explanation: {
      en: `Software often reaches beyond the screen to trigger physical devices. Simple browser examples include opening the system print dialog via window.print() (useful for printing certificates or invoices) or triggering tactile vibration feedback on supported Android phones with navigator.vibrate(100).

For external electronics—like thermal receipt printers, Arduino boards, or Bluetooth smart devices—browsers offer WebUSB, WebSerial, and WebBluetooth. Because controlling hardware carries physical safety and privacy risks, browsers require HTTPS, a direct user click, and an OS-level pairing popup where the user picks the exact device.

Always use feature detection (typeof navigator !== "undefined" && "vibrate" in navigator) before calling hardware outputs, because desktop browsers, iOS Safari, or WebWorkers lack certain APIs—calling an absent API without checking crashes the script!`,
      bn: `সফটওয়্যার অনেক সময় পর্দার বাইরে বাস্তব যন্ত্রেও কাজ পাঠায়। যেমন window.print() দিয়ে সিস্টেম প্রিন্টার খোলা বা Android ফোনে navigator.vibrate(100) দিয়ে হালকা ভাইব্রেশন তৈরি করা।

বাহ্যিক ইলেকট্রনিক ডিভাইস (যেমন থার্মাল প্রিন্টার, আরডুইনো বা ব্লুটুথ যন্ত্র) নিয়ন্ত্রণের জন্য ব্রাউজারে WebSerial, WebUSB ও WebBluetooth রয়েছে—তবে নিরাপত্তার কারণে ব্যবহারকারী নিজে ক্লিক করে ডিভাইস পেয়ার করে না দিলে এগুলো কাজ করে না। আর মোবাইল অ্যাপে Capacitor প্লাগইন দিয়ে নেটিভ হার্ডওয়্যার সুবিধা সহজে পাওয়া যায়।

যেহেতু সব ডিভাইস বা ব্রাউজারে সব হার্ডওয়্যার API থাকে না, তাই কল করার আগে সবসময় ফিচার ডিটেকশন ("vibrate" in navigator) করে নিলে অ্যাপ কখনো ক্র্যাশ করবে না।`,
    },
    keyPoints: {
      en: [
        'Feature Detection Is Mandatory: Check existence ("vibrate" in navigator) rather than assuming support.',
        'User Gesture Required: Peripheral pairing dialogs (WebBluetooth/WebSerial) only open from a user click.',
        'Graceful Degradation: If a device lacks haptics or printing, the core app must continue working smoothly.',
        'Capacitor & Node.js: Native mobile plugins (Android) or Node serialport offer full hardware control beyond browser sandboxes.',
      ],
      bn: [
        'ফিচার ডিটেকশন বাধ্যতামূলক: কল করার আগে ডিভাইস API-টি সাপোর্ট করে কিনা যাচাই করুন।',
        'ক্লিক শর্ত: ব্লুটুথ বা সিরিয়াল পেয়ারিং ডায়ালগ কেবল ব্যবহারকারীর ক্লিকের ভেতর থেকেই খোলা যায়।',
        'সহনশীল আচরণ: ডিভাইসে হার্ডওয়্যার সুবিধা না থাকলেও অ্যাপের মূল কাজ যেন বন্ধ না হয়।',
        'নেটিভ ক্ষমতা: Android অ্যাপে Capacitor ও সার্ভার/ডেস্কটপে Node.js দিয়ে গভীর হার্ডওয়্যার নিয়ন্ত্রণ সম্ভব।',
      ],
    },
    commonMistakes: {
      en: [
        'Calling navigator.vibrate(50) unconditionally without checking "vibrate" in navigator.',
        'Trying to call window.print() inside a Web Worker or Node.js script (window only exists on the browser main thread!).',
        'Assuming WebBluetooth/WebUSB work inside every browser and iOS WebView without checking capability.',
      ],
      bn: [
        'সাপোর্ট যাচাই না করেই সরাসরি navigator.vibrate() কল করা।',
        'Node.js বা Web Worker-এ window.print() চালানোর চেষ্টা করা।',
        'সব ব্রাউজারে একই হার্ডওয়্যার API থাকবে ধরে নিয়ে কোড লেখা।',
      ],
    },
    realWorldUse: {
      en: 'Printing certificates/receipts, tactile button haptics on Android devices, POS thermal printers, and IoT hardware controllers.',
      bn: 'সার্টিফিকেট বা রসিদ প্রিন্ট, Android ফোনে বাটন ট্যাপে ভাইব্রেশন এবং POS প্রিন্টার বা IoT ডিভাইস নিয়ন্ত্রণে এটি ব্যবহৃত হয়।',
    },
    runtimeNote: {
      en: 'Browser JavaScript restricts peripheral access (WebUSB, WebSerial, WebBluetooth) behind user-initiated pairing dialogs. Native Android plugins (Capacitor) or Node.js serial libraries offer deeper hardware access.',
      bn: 'ব্রাউজার থেকে বাহ্যিক ডিভাইসে যুক্ত হতে ব্যবহারকারীর অনুমোদিত পেয়ারিং ডায়ালগ প্রয়োজন হয়। Android-এ Capacitor প্লাগইন বা Node.js দিয়ে আরও গভীর হার্ডওয়্যার নিয়ন্ত্রণ সম্ভব।',
    },
    syntax: `// Trigger browser print dialog (e.g., for printable documents):
// window.print();`,
    examples: [
      {
        title: { en: 'Feature-Detecting Hardware APIs', bn: 'হার্ডওয়্যার API উপস্থিতি যাচাই' },
        code: `const supportsVibration = typeof navigator !== "undefined" && "vibrate" in navigator;
console.log(typeof supportsVibration); // "boolean"`,
        explanation: {
          en: 'Always feature-detect optional hardware APIs before calling them so unsupported devices never crash.',
          bn: 'হার্ডওয়্যার API ব্যবহারের আগে সেটি ডিভাইসে সাপোর্ট করে কিনা পরীক্ষা করা নিরাপদ।',
        },
      },
      {
        title: { en: 'Safe Tactile Feedback Wrapper', bn: 'নিরাপদ ভাইব্রেশন র‍্যাপার ফাংশন' },
        code: `function triggerHaptic(ms = 40, navObj = undefined) {
  if (navObj && typeof navObj.vibrate === "function") {
    navObj.vibrate(ms);
    return true;
  }
  return false;
}
console.log("Supported?", triggerHaptic(40, null)); // false`,
        explanation: {
          en: 'Wrapping hardware calls in a safe helper guarantees non-supporting devices quietly return false without throwing TypeError.',
          bn: 'নিরাপদ হেল্পার ফাংশন ব্যবহার করলে হার্ডওয়্যার না থাকা ডিভাইসেও কোনো TypeError না দিয়েই false রিটার্ন হয়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does triggerHaptic(30, {}) return when vibrate is missing?', bn: 'অবজেক্টে vibrate না থাকলে triggerHaptic(30, {}) কী রিটার্ন করবে?' },
      code: `function triggerHaptic(ms, navObj) {
  if (navObj && typeof navObj.vibrate === "function") {
    return true;
  }
  return false;
}
console.log(triggerHaptic(30, {}));`,
      options: ['false', 'true', 'TypeError', 'undefined'],
      correctIndex: 0,
      explanation: {
        en: 'typeof ({}).vibrate is "undefined" rather than "function", so it safely returns false.',
        bn: 'vibrate ফাংশন না থাকায় কোনো এরর না হয়ে নিরাপদে false রিটার্ন হবে।',
      },
    },
    guidedPractice: {
      title: { en: 'Build a Safe Print Capability Guard', bn: 'নিরাপদ প্রিন্ট গার্ড তৈরি করুন' },
      instructions: {
        en: 'Check typeof win?.print === "function" before invoking print to protect non-browser environments.',
        bn: 'win?.print একটি ফাংশন কিনা যাচাই করে নিরাপদ প্রিন্ট হেল্পার পরীক্ষা করুন।',
      },
      starterCode: `function safePrint(win) {\n  if (win && typeof win.print === "function") {\n    win.print();\n    return "PRINTED";\n  }\n  return "PRINT_UNAVAILABLE";\n}\nconsole.log(safePrint(null));`,
      solutionHint: {
        en: 'Logs "PRINT_UNAVAILABLE" safely when win is null (e.g., in Node/Workers).',
        bn: 'ব্রাউজারের বাইরে থাকলে ক্র্যাশ না করে "PRINT_UNAVAILABLE" দেখাবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Why should code check if a hardware API exists before calling it?',
          bn: 'কোনো হার্ডওয়্যার API কল করার আগে সেটি আছে কিনা পরীক্ষা করা উচিত কেন?',
        },
        options: {
          en: ['Not all devices or browsers support every hardware feature', 'To double CPU clock speed', 'Because JavaScript has no functions', 'To bypass HTTPS'],
          bn: ['সব ডিভাইস বা ব্রাউজারে সব হার্ডওয়্যার সুবিধা থাকে না', 'CPU গতি দ্বিগুণ করতে', 'JavaScript-এ ফাংশন নেই বলে', 'HTTPS এড়াতে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Feature detection prevents runtime TypeErrors on desktop browsers or devices lacking specific hardware.',
          bn: 'ফিচার ডিটেকশন করলে যেসব ডিভাইসে ওই হার্ডওয়্যার নেই সেখানেও অ্যাপ ক্র্যাশ করবে না।',
        },
      },
    ],
  },

  'output-network-api': {
    objectives: {
      en: [
        'Transmit structured payloads outward over HTTP (POST, PUT, PATCH) using fetch().',
        'Configure Content-Type headers, Authorization Bearer headers, and JSON.stringify(body) accurately.',
        'Verify server acknowledgment (response.ok) before marking a sync complete and handle offline failures cleanly.',
      ],
      bn: [
        'fetch() দিয়ে HTTP POST/PUT/PATCH রিকোয়েস্টের মাধ্যমে দূরবর্তী সার্ভারে ডাটা পাঠানো।',
        'Content-Type, Authorization হেডার ও JSON.stringify(body) সঠিকভাবে সেট করা।',
        'response.ok নিশ্চিত হওয়ার পরই সিঙ্ক সফল ধরা এবং অফলাইন ত্রুটি সামলানো।',
      ],
    },
    concept: {
      en: 'Network / API Output sends serialized data payloads outward from your client or server to a remote HTTP endpoint using POST, PUT, or PATCH.',
      bn: 'নেটওয়ার্ক / API আউটপুট হলো আপনার অ্যাপ থেকে JSON.stringify()-এর মাধ্যমে রূপান্তরিত ডাটা HTTP POST/PUT রিকোয়েস্টে কোনো দূরবর্তী সার্ভারে পাঠানো।',
    },
    explanation: {
      en: `While GET requests pull data inward, saving a form, uploading an offline backup to GitHub Gist, or submitting analytics sends data outward using HTTP methods like POST (create), PUT/PATCH (update), or DELETE.

HTTP requests carry text or bytes across the network, so you cannot pass a raw JavaScript object as the body. Instead, pass an options object to fetch(url, options) with three key properties: (1) method: "POST" (or "PATCH"), (2) headers: { "Content-Type": "application/json" } telling the server how to read the payload, and (3) body: JSON.stringify(payload).

In offline-first apps like JS Quest, network output must NEVER be assumed to succeed: check navigator.onLine or catch network errors cleanly, never mark data as "synced" unless response.ok is true, and never hardcode secret tokens inside client source code (tokens stay in memory or secure server routes).`,
      bn: `GET রিকোয়েস্ট দিয়ে ডাটা আনা হয়, আর ফর্ম জমা দেওয়া, GitHub Gist-এ ব্যাকআপ আপলোড করা বা তথ্য সেভ করার জন্য POST, PUT বা PATCH মেথড ব্যবহার করে বাইরে ডাটা পাঠানো হয়।

নেটওয়ার্কের ভেতর দিয়ে সরাসরি JavaScript অবজেক্ট যায় না—টেক্সট বা বাইট আকারে পাঠাতে হয়। তাই fetch(url, options)-এ তিনটি মূল অংশ দিতে হয়: (১) method: "POST" বা "PATCH", (২) headers: { "Content-Type": "application/json" } যাতে সার্ভার বুঝতে পারে ডাটাটি JSON, এবং (৩) body: JSON.stringify(payload)।

অফলাইন-প্রথম অ্যাপে সার্ভার থেকে res.ok === true উত্তর না আসা পর্যন্ত কখনোই "সিঙ্ক সফল" দেখানো উচিত নয়, এবং ইন্টারনেট না থাকলে try...catch দিয়ে নিরাপদভাবে ব্যবহারকারীকে জানানো প্রয়োজন।`,
    },
    keyPoints: {
      en: [
        'Serialize Body Always: Pass JSON.stringify(payload) to body, never the raw object.',
        'Set Content-Type Header: Most JSON APIs reject POST requests lacking "Content-Type": "application/json".',
        'Verify res.ok Before Updating Sync Status: Only record lastSyncedAt after server confirms HTTP 2xx.',
        'Handle Offline Gracefully: Keep local changes safe in IndexedDB even when network output fails.',
      ],
      bn: [
        'JSON.stringify() বাধ্যতামূলক: body-তে কখনোই সরাসরি অবজেক্ট দেবেন না।',
        'Content-Type হেডার: সার্ভারকে জানাতে "Content-Type": "application/json" যোগ করুন।',
        'res.ok যাচাই: সার্ভার 2xx সফল উত্তর দেওয়ার পরই কেবল সিঙ্ক সফল হয়েছে বলে চিহ্নিত করুন।',
        'অফলাইন সুরক্ষা: নেটওয়ার্ক ব্যর্থ হলেও ডিভাইসের IndexedDB ডাটা যেন অক্ষত থাকে।',
      ],
    },
    commonMistakes: {
      en: [
        'Passing body: payload directly without JSON.stringify(payload), sending literal "[object Object]" to the server.',
        'Forgetting method: "POST" (fetch defaults to GET, which ignores or throws on a request body!).',
        'Assuming a request succeeded just because fetch() did not throw—always inspect response.ok.',
      ],
      bn: [
        'JSON.stringify() ছাড়াই body: payload লিখে সার্ভারে "[object Object]" পাঠানো।',
        'method: "POST" লিখতে ভুলে যাওয়া (ডিফল্ট GET-এ body পাঠানো যায় না!)।',
        'response.ok না দেখেই রিকোয়েস্ট সফল ভেবে নেওয়া।',
      ],
    },
    realWorldUse: {
      en: 'Syncing user backups to GitHub Gist, submitting forms, saving cloud preferences, and posting server API updates.',
      bn: 'GitHub Gist-এ ব্যাকআপ সিঙ্ক করা, লগইন/ফর্ম ডাটা পাঠানো এবং সার্ভারে তথ্য আপডেট করতে নেটওয়ার্ক আউটপুট ব্যবহৃত হয়।',
    },
    runtimeNote: {
      en: 'Available in both Browsers and modern Node.js. In offline-first apps, network output must be optional and handle offline states without crashing.',
      bn: 'ব্রাউজার এবং আধুনিক Node.js উভয়েই চলে। অফলাইন-প্রথম অ্যাপে নেটওয়ার্ক আউটপুট ঐচ্ছিক হওয়া উচিত এবং ইন্টারনেট না থাকলে নিরাপদে এরর হ্যান্ডল করতে হবে।',
    },
    syntax: `async function postPayload(url, payload) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.ok;
}`,
    examples: [
      {
        title: { en: 'Building a JSON Request Body', bn: 'JSON রিকোয়েস্ট বডি তৈরি' },
        code: `const payload = { lessonId: "output-network-api", completed: true };
const body = JSON.stringify(payload);
console.log(body);`,
        explanation: {
          en: 'HTTP bodies travel as text or bytes, so JavaScript objects must be serialized into JSON strings.',
          bn: 'HTTP নেটওয়ার্কে টেক্সট বা বাইট আকারে ডাটা যায়, তাই অবজেক্টকে JSON.stringify() দিয়ে স্ট্রিং বানাতে হয়।',
        },
      },
      {
        title: { en: 'Constructing Complete Fetch Request Options', bn: 'সম্পূর্ণ Fetch অপশন অবজেক্ট তৈরি' },
        code: `function buildSyncRequest(token, backupData) {
  return {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify({ files: { "backup.json": { content: JSON.stringify(backupData) } } }),
  };
}
const req = buildSyncRequest("demo-pat", { xp: 300 });
console.log(req.method, req.headers["Content-Type"]);`,
        explanation: {
          en: 'Separating request construction into a pure helper makes headers, HTTP verb, and JSON serialization easy to verify.',
          bn: 'রিকোয়েস্ট তৈরির অংশটি আলাদা হেল্পার ফাংশনে রাখলে মেথড, হেডার ও JSON বডি ঠিক আছে কিনা সহজে যাচাই করা যায়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What HTTP method does fetch(url) use if "method" is omitted?', bn: 'fetch(url)-এ "method" উল্লেখ না করলে ডিফল্টভাবে কোন HTTP মেথড ব্যবহৃত হয়?' },
      code: `const defaultOptions = {};
const effectiveMethod = defaultOptions.method ?? "GET";
console.log(effectiveMethod);`,
      options: ['GET', 'POST', 'PUT', 'PATCH'],
      correctIndex: 0,
      explanation: {
        en: 'fetch() defaults to "GET"; sending a JSON body requires explicitly setting method: "POST", "PUT", or "PATCH".',
        bn: 'fetch() ডিফল্টভাবে GET ব্যবহার করে; তাই ডাটা পাঠাতে হলে অবশ্যই method: "POST" বা "PATCH" লিখতে হয়।',
      },
    },
    guidedPractice: {
      title: { en: 'Simulate Safe Sync Result Tracking', bn: 'নিরাপদ সিঙ্ক স্ট্যাটাস যাচাই করুন' },
      instructions: {
        en: 'Only update lastSyncedAt when res.ok is true; otherwise return an error message.',
        bn: 'শুধুমাত্র res.ok === true হলেই lastSyncedAt আপডেট করে পরীক্ষা করুন।',
      },
      starterCode: `function handleSyncResponse(res, currentSyncTime) {\n  if (!res.ok) {\n    return { synced: false, lastSyncedAt: currentSyncTime, error: "Sync rejected (" + res.status + ")" };\n  }\n  return { synced: true, lastSyncedAt: new Date().toISOString(), error: null };\n}\nconsole.log(handleSyncResponse({ ok: false, status: 401 }, null));`,
      solutionHint: {
        en: 'Returns synced: false with the 401 error message instead of faking success.',
        bn: '৪০১ এররে মিথ্যা সফলতা না দেখিয়ে synced: false ও এরর মেসেজ রিটার্ন করবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What function converts a JavaScript object into a JSON string before sending it over an API?',
          bn: 'API-তে পাঠানোর আগে JavaScript অবজেক্টকে JSON স্ট্রিংয়ে রূপান্তর করে কোন ফাংশন?',
        },
        options: {
          en: ['JSON.stringify()', 'JSON.parse()', 'Array.isArray()', 'Object.keys()'],
          bn: ['JSON.stringify()', 'JSON.parse()', 'Array.isArray()', 'Object.keys()'],
        },
        correctIndex: 0,
        explanation: {
          en: 'JSON.stringify() serializes JavaScript values into a JSON text string.',
          bn: 'JSON.stringify() যেকোনো JavaScript মানকে JSON টেক্সট স্ট্রিংয়ে রূপান্তর করে।',
        },
      },
    ],
  },
};
