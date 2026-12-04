export const DEBUGGING_ASSESSMENTS = {
  'err-syntax': {
    extraQuizzes: [
      {
        question: {
          en: 'When does JavaScript detect a SyntaxError?',
          bn: 'JavaScript কখন SyntaxError শনাক্ত করে?',
        },
        options: {
          en: ['During parsing, before any line of the script runs', 'Only after all loops finish', 'Only when offline', 'Only inside try/catch'],
          bn: ['কোড রান হওয়ার আগেই পার্সিং (parsing) ধাপে', 'সব লুপ শেষ হওয়ার পর', 'শুধুমাত্র অফলাইনে', 'শুধু try/catch-এর ভেতরে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Because the syntax parser cannot understand broken grammar, the file stops before execution begins.',
          bn: 'ভুল ব্যাকরণ বা সিনট্যাক্স পার্সার বুঝতে না পারায় কোড চালু হওয়ার আগেই বন্ধ হয়ে যায়।',
        },
      },
      {
        question: {
          en: 'Which snippet causes a SyntaxError?',
          bn: 'নিচের কোন কোডটি SyntaxError তৈরি করবে?',
        },
        options: {
          en: ['const user = { name: "Ali"  (missing closing brace)', 'console.log(missingVar)', 'JSON.parse("{}")', '10 / 0'],
          bn: ['const user = { name: "Ali"  (বন্ধ } অনুপস্থিত)', 'console.log(missingVar)', 'JSON.parse("{}")', '10 / 0'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Unclosed brackets { }, ( ), or quotes " " are grammar errors (SyntaxError).',
          bn: 'বন্ধ না করা ব্র্যাকেট বা কোটেশন সিনট্যাক্স এরর তৈরি করে।',
        },
      },
      {
        question: {
          en: 'Why does const 2ndScore = 10; throw a SyntaxError?',
          bn: 'const 2ndScore = 10; লিখলে SyntaxError হয় কেন?',
        },
        options: {
          en: ['Identifiers cannot begin with a numeric digit', '10 is too small', 'const cannot store numbers', 'Score is reserved'],
          bn: ['ভেরিয়েবলের নাম কখনো সংখ্যা দিয়ে শুরু হতে পারে না', '10 খুব ছোট', 'const সংখ্যা রাখে না', 'Score একটি রিজার্ভড শব্দ'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Variable names must start with a letter, _, or $.',
          bn: 'ভেরিয়েবলের নাম অবশ্যই অক্ষর, _ অথবা $ দিয়ে শুরু করতে হবে।',
        },
      },
      {
        question: {
          en: 'What is JSON.parse("{bad: 1}") an example of?',
          bn: 'JSON.parse("{bad: 1}") চালালে কী ধরনের এরর হয়?',
        },
        options: {
          en: ['A SyntaxError thrown by JSON.parse', 'A CSS warning', 'An Array error', 'No error'],
          bn: ['JSON.parse থেকে থ্রো হওয়া একটি SyntaxError', 'CSS সতর্কবার্তা', 'Array এরর', 'কোনো এরর নয়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'JSON keys must use double quotes, so invalid JSON throws a SyntaxError.',
          bn: 'JSON-এ কী (key) অবশ্যই ডাবল কোটে থাকতে হয়, নইলে JSON.parse একটি SyntaxError থ্রো করে।',
        },
      },
      {
        question: {
          en: 'What helps catch SyntaxErrors instantaneously while typing?',
          bn: 'কোড লেখার সময়ই তাৎক্ষণিক SyntaxError ধরতে কোনটি সবচেয়ে বেশি সাহায্য করে?',
        },
        options: {
          en: ['Editor syntax highlighting, bracket matching, and ESLint/CodeMirror diagnostics', 'Deleting comments', 'Turning off line numbers', 'Using eval() everywhere'],
          bn: ['এডিটরের সিনট্যাক্স হাইলাইটিং, ব্র্যাকেট ম্যাচিং ও রিয়েল-টাইম ডায়াগনস্টিক্স', 'কমেন্ট মুছে ফেলা', 'লাইন নম্বর বন্ধ রাখা', 'সর্বত্র eval() ব্যবহার করা'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Modern editors underline unmatched braces, unclosed strings, and invalid tokens as you type.',
          bn: 'আধুনিক কোড এডিটরে লেখার সময়ই লাল দাগ বা ত্রুটি নির্দেশকের মাধ্যমে সিনট্যাক্স ভুল ধরা পড়ে।',
        },
      },
    ],
    codeExams: [
      {
        id: 'err-syntax-exam-1',
        title: { en: 'Exam 1: Validate Balanced Brackets', bn: 'পরীক্ষা ১: ব্র্যাকেট ভারসাম্য যাচাই' },
        prompt: {
          en: 'Write hasBalancedParens(code) that returns true if ( and ) parentheses in code are properly balanced.',
          bn: 'hasBalancedParens(code) লিখুন যা কোড স্ট্রিংয়ে ( এবং ) সঠিকভাবে বন্ধ হয়েছে কিনা (true/false) যাচাই করবে।',
        },
        functionName: 'hasBalancedParens',
        starterCode: `function hasBalancedParens(code) {\n  // Track open count; return false if < 0 at any point, true if 0 at end\n  \n}`,
        hint: {
          en: 'Increment depth on (, decrement on ), return false immediately if depth < 0, and return depth === 0 at the end.',
          bn: 'depth কাউন্টার নিন; ( পেলে +১, ) পেলে -১ করুন, depth < 0 হলেই false এবং শেষে depth === 0 রিটার্ন করুন।',
        },
        visibleTests: [
          { id: 't1', args: ['add(1, (2 + 3))'], expected: true },
          { id: 't2', args: ['add(1, 2'], expected: false },
          { id: 't3', args: [')('], expected: false },
        ],
        hiddenTests: [{ id: 't4', args: ['()()'], expected: true }],
      },
      {
        id: 'err-syntax-exam-2',
        title: { en: 'Exam 2: Unclosed Double Quotes Checker', bn: 'পরীক্ষা ২: বন্ধ না করা ডাবল-কোট যাচাই' },
        prompt: {
          en: 'Write hasEvenQuotes(text) returning true if the count of double-quote (") characters in text is even (meaning no unclosed quote syntax error).',
          bn: 'hasEvenQuotes(text) লিখুন যা স্ট্রিংয়ে ডাবল-কোট (") চিহ্নের সংখ্যা জোড় হলে true রিটার্ন করবে (অর্থাৎ কোনো কোটেশন খোলা পড়ে নেই)।',
        },
        functionName: 'hasEvenQuotes',
        starterCode: `function hasEvenQuotes(text) {\n  // Count '"' characters and return count % 2 === 0\n  \n}`,
        hint: {
          en: 'Loop through text, increment count when ch === \'"\', and return count % 2 === 0.',
          bn: 'লুপ চালিয়ে \'"\' পেলে count বাড়ান এবং শেষে count % 2 === 0 রিটার্ন করুন।',
        },
        visibleTests: [
          { id: 't1', args: ['const name = "Ali";'], expected: true },
          { id: 't2', args: ['const name = "Ali;'], expected: false },
        ],
        hiddenTests: [{ id: 't3', args: ['const x = 5;'], expected: true }],
      },
    ],
    resources: [
      { title: { en: 'MDN: SyntaxError', bn: 'MDN: SyntaxError গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SyntaxError' },
      { title: { en: 'MDN: JavaScript error reference', bn: 'MDN: JavaScript এরর তালিকা' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors' },
      { title: { en: 'YouTube: Common JS Syntax Errors & Fixes', bn: 'YouTube: সাধারণ JS সিনট্যাক্স এরর সমাধান' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+syntax+errors+for+beginners' },
    ],
  },
  'err-runtime': {
    extraQuizzes: [
      {
        question: { en: 'When does a ReferenceError occur at runtime?', bn: 'রানটাইমে কখন ReferenceError ঘটে?' },
        options: {
          en: ['When code tries to read a variable that was never declared or is still in its TDZ', 'When dividing 1 by 0', 'When missing a closing brace', 'When sorting numbers'],
          bn: ['ডিক্লেয়ার না করা বা TDZ-তে থাকা কোনো ভেরিয়েবল পড়তে গেলে', '১ কে ০ দিয়ে ভাগ করলে', 'ব্র্যাকেট বাদ পড়লে', 'সংখ্যা সাজাতে গেলে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Misspelling a variable name is the most common source of ReferenceError.',
          bn: 'ভেরিয়েবলের বানান ভুল করলে বা ডিক্লেয়ার করার আগেই let/const পড়লে ReferenceError আসে।',
        },
      },
      {
        question: { en: 'When does a RangeError typically happen?', bn: 'সাধারণত কখন RangeError ঘটে?' },
        options: {
          en: ['When a value is outside the allowed numeric or call-stack range', 'When calling a string as a function', 'When forgetting a quote', 'When comparing two booleans'],
          bn: ['কোনো মান অনুমোদিত সীমার বাইরে গেলে (যেমন new Array(-1) বা স্ট্যাক ওভারফ্লো)', 'স্ট্রিংকে ফাংশন হিসেবে কল করলে', 'কোটেশন ভুলে গেলে', 'বুলিয়ান তুলনা করলে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Invalid array lengths, toFixed(200), and infinite recursion trigger RangeError.',
          bn: 'অবৈধ অ্যারে দৈর্ঘ্য বা অসীম রিকার্সন RangeError তৈরি করে।',
        },
      },
      {
        question: { en: 'How does optional chaining (user?.address?.city) prevent a common TypeError?', bn: 'Optional chaining (user?.address?.city) কীভাবে সাধারণ TypeError আটকায়?' },
        options: {
          en: ['It short-circuits to undefined instead of crashing if user or address is null/undefined', 'It converts null into an empty array', 'It reloads the page', 'It deletes missing keys'],
          bn: ['user বা address যদি null/undefined হয়, তবুও ক্র্যাশ না করে undefined দেয়', 'null কে খালি অ্যারে বানায়', 'পেজ রিলোড করে', 'কী মুছে দেয়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Optional chaining safely reads nested properties without throwing.',
          bn: '?. ব্যবহার করলে কোনো ধাপ null বা undefined হলেও নিরাপদে undefined রিটার্ন হয়।',
        },
      },
      {
        question: { en: 'What causes "TypeError: x is not a function"?', bn: '"TypeError: x is not a function" এররটি কেন ঘটে?' },
        options: {
          en: ['Trying to invoke x() when x holds a non-function such as undefined or a number', 'Declaring function x()', 'Passing x to console.log', 'Using return x'],
          bn: ['যখন x-এর মান ফাংশন না হয়ে সংখ্যা বা undefined থাকে আর আমরা x() কল করি', 'function x() লিখলে', 'console.log(x) করলে', 'return x লিখলে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Calling () on anything that is not a function throws a TypeError.',
          bn: 'ফাংশন নয় এমন কিছুর পর () দিয়ে কল করলে TypeError দেখা দেয়।',
        },
      },
      {
        question: { en: 'Why can runtime errors stay hidden even if the file passes syntax validation?', bn: 'সিনট্যাক্স ঠিক থাকার পরও কেন রানটাইম এরর লুকিয়ে থাকতে পারে?' },
        options: {
          en: ['A faulty branch only triggers under specific user inputs or edge cases', 'JavaScript skips if blocks always', 'Browsers disable runtime errors', 'let suppresses errors'],
          bn: ['কারণ নির্দিষ্ট কোনো ইনপুট বা খালি ডেটা এলেই কেবল ওই ত্রুটিপূর্ণ কোডটি চালু হয়', 'JavaScript if ব্লক চালায় না', 'ব্রাউজার এরর বন্ধ রাখে', 'let এরর ঢেকে দেয়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Testing edge inputs like null, [], or missing keys catches runtime crashes early.',
          bn: 'ফাঁকা ডেটা বা null-এর মতো এজ কেস টেস্ট করলে আগেভাগেই রানটাইম এরর ধরা যায়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'err-runtime-exam-1',
        title: { en: 'Exam 1: Defensive Nested Reader', bn: 'পরীক্ষা ১: নিরাপদ নেস্টেড প্রপার্টি পড়া' },
        prompt: {
          en: 'Write getCityName(user) using optional chaining so missing user/address/city safely returns "Unknown".',
          bn: 'getCityName(user) লিখুন যা user বা address বা city না থাকলে ক্র্যাশ না করে "Unknown" রিটার্ন করবে।',
        },
        functionName: 'getCityName',
        starterCode: `function getCityName(user) {\n  // Safely return city or "Unknown"\n  \n}`,
        hint: { en: 'Return user?.address?.city || "Unknown".', bn: 'user?.address?.city || "Unknown" রিটার্ন করুন।' },
        visibleTests: [
          { id: 't1', args: [{ address: { city: 'Dhaka' } }], expected: 'Dhaka' },
          { id: 't2', args: [null], expected: 'Unknown' },
          { id: 't3', args: [{}], expected: 'Unknown' },
        ],
        hiddenTests: [{ id: 't4', args: [{ address: null }], expected: 'Unknown' }],
      },
      {
        id: 'err-runtime-exam-2',
        title: { en: 'Exam 2: Guard Against Invalid Array Input', bn: 'পরীক্ষা ২: অবৈধ ইনপুট প্রতিরোধ' },
        prompt: {
          en: 'Write firstUpper(items) that returns items[0].toUpperCase() if items is an array starting with a string, else null.',
          bn: 'firstUpper(items) লিখুন যা ইনপুট ভ্যালিড স্ট্রিং-যুক্ত অ্যারে হলে প্রথমটির uppercase রিটার্ন করবে, নাহলে null রিটার্ন করবে।',
        },
        functionName: 'firstUpper',
        starterCode: `function firstUpper(items) {\n  // Guard against null, non-array, empty array, or non-string first item\n  \n}`,
        hint: { en: 'if (!Array.isArray(items) || typeof items[0] !== "string") return null;', bn: 'শুরুতে !Array.isArray(items) || typeof items[0] !== "string" হলে null রিটার্ন করুন।' },
        visibleTests: [
          { id: 't1', args: [['hello', 'world']], expected: 'HELLO' },
          { id: 't2', args: [null], expected: null },
          { id: 't3', args: [[]], expected: null },
        ],
        hiddenTests: [{ id: 't4', args: [[42]], expected: null }],
      },
    ],
    resources: [
      { title: { en: 'MDN: TypeError reference', bn: 'MDN: TypeError ও রানটাইম এরর' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypeError' },
      { title: { en: 'MDN: Optional chaining (?.)', bn: 'MDN: Optional chaining (?.) গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining' },
      { title: { en: 'YouTube: Fixing TypeError & ReferenceError in JS', bn: 'YouTube: JS TypeError ও ReferenceError সমাধান' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+typeerror+referenceerror+explained' },
    ],
  },
  'err-logic': {
    extraQuizzes: [
      {
        question: { en: 'What is a classic "off-by-one" logic error in JavaScript loops?', bn: 'JavaScript লুপে প্রচলিত "off-by-one" লজিক এরর কোনটি?' },
        options: {
          en: ['Using i <= arr.length instead of i < arr.length', 'Forgetting const', 'Writing a comment', 'Using === instead of =='],
          bn: ['i < arr.length-এর বদলে i <= arr.length লেখা', 'const ভুলে যাওয়া', 'কমেন্ট লেখা', '=== ব্যবহার করা'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Valid array indices run from 0 to arr.length - 1; arr[arr.length] is undefined.',
          bn: 'অ্যারে ০ থেকে শুরু হওয়ায় শেষ ইন্ডেক্স length - 1; <= দিলে বাড়তি undefined যোগ হয়ে যায়।',
        },
      },
      {
        question: { en: 'What logic bug happens in a + b / 2 when trying to compute the average of a and b?', bn: 'দুটি সংখ্যার গড় বের করতে গিয়ে a + b / 2 লিখলে কী ভুল হয়?' },
        options: {
          en: ['Division runs before addition; it should be (a + b) / 2', 'It rounds down automatically', 'It converts to string', 'Both are equal'],
          bn: ['অপারেটর প্রিসিডেন্সের কারণে আগে b / 2 হয়, সঠিক সূত্র হলো (a + b) / 2', 'নিজে থেকেই floor হয়', 'স্ট্রিং হয়ে যায়', 'কোনো ভুল নেই'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Division has higher precedence than addition.',
          bn: 'ভাগের অগ্রাধিকার যোগের চেয়ে বেশি হওয়ায় বন্ধনী না দিলে ভুল উত্তর আসে।',
        },
      },
      {
        question: { en: 'Why does if (x = 5) inside a condition cause a subtle logic bug?', bn: 'শর্তের ভেতরে if (x = 5) লিখলে কী সূক্ষ্ম লজিক এরর ঘটে?' },
        options: {
          en: ['It assigns 5 to x (truthy) instead of comparing x === 5', 'It throws a SyntaxError', 'It sets x to false', 'It deletes x'],
          bn: ['এটি তুলনা করার বদলে x-এ 5 অ্যাসাইন করে (যা truthy), সঠিকটি হলো x === 5', 'SyntaxError হয়', 'x কে false করে', 'x মুছে দেয়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Single = assigns; comparison requires ===.',
          bn: 'একটি = মানে অ্যাসাইনমেন্ট; তুলনার জন্য সবসময় === ব্যবহার করতে হবে।',
        },
      },
      {
        question: { en: 'What happens if you sort [10, 2, 1] using .sort() without a comparator?', bn: 'Comparator ছাড়া [10, 2, 1].sort() চালালে কী ভুল দেখা দেয়?' },
        options: {
          en: ['It sorts alphabetically as strings giving [1, 10, 2]', 'It reverses the array', 'It removes duplicates', 'It throws a TypeError'],
          bn: ['স্ট্রিং হিসেবে সাজিয়ে [1, 2, 10]-এর বদলে [1, 10, 2] দেয়', 'উল্টে দেয়', 'ডুপ্লিকেট বাদ দেয়', 'TypeError দেয়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Numeric sorting requires .sort((a, b) => a - b).',
          bn: 'সংখ্যার সঠিক সর্টিংয়ের জন্য সবসময় (a, b) => a - b দিতে হয়।',
        },
      },
      {
        question: { en: 'How can you quickly locate a logic error inside a loop?', bn: 'লুপের ভেতরের লজিক এরর দ্রুত খুঁজে বের করার সেরা উপায় কোনটি?' },
        options: {
          en: ['Trace variable values on each iteration with small inputs or a debugger watch', 'Add more nested loops randomly', 'Rename functions to single letters', 'Ignore failing tests'],
          bn: ['ছোট ইনপুট নিয়ে প্রতিটি ধাপের ভেরিয়েবলের মান ট্রেস বা ডিবাগ করা', 'আরও লুপ বাড়ানো', 'নাম এক অক্ষরের করা', 'টেস্ট বাদ দেওয়া'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Tracing small 2–3 item inputs immediately reveals where state diverges from expected.',
          bn: 'ছোট ইনপুট দিয়ে ধাপে ধাপে মান পর্যবেক্ষণ করলে ঠিক কোথায় হিসাব ভুল হচ্ছে তা ধরা পড়ে।',
        },
      },
    ],
    codeExams: [
      {
        id: 'err-logic-exam-1',
        title: { en: 'Exam 1: Fix Average & Off-By-One Bug', bn: 'পরীক্ষা ১: গড় হিসাবের লজিক ত্রুটি ঠিক করা' },
        prompt: {
          en: 'Fix averageScore(scores) so it computes the exact arithmetic mean of numbers in scores (0 if empty).',
          bn: 'averageScore(scores) ফাংশনের লজিক এরর ঠিক করুন যেন সব সংখ্যার সঠিক গড় (খালি অ্যারেতে 0) রিটার্ন করে।',
        },
        functionName: 'averageScore',
        starterCode: `function averageScore(scores) {\n  if (!scores.length) return 0;\n  let total = 0;\n  // Fix the off-by-one condition and division bug\n  for (let i = 0; i <= scores.length; i++) {\n    total += scores[i];\n  }\n  return total / scores.length - 1;\n}`,
        hint: { en: 'Use i < scores.length and return total / scores.length.', bn: 'i < scores.length করুন এবং return total / scores.length; দিন।' },
        visibleTests: [
          { id: 't1', args: [[10, 20, 30]], expected: 20 },
          { id: 't2', args: [[]], expected: 0 },
        ],
        hiddenTests: [{ id: 't3', args: [[5, 15]], expected: 10 }],
      },
      {
        id: 'err-logic-exam-2',
        title: { en: 'Exam 2: Fix Discount Tier Order Bug', bn: 'পরীক্ষা ২: কন্ডিশন অর্ডার ত্রুটি ঠিক করা' },
        prompt: {
          en: 'Fix getDiscountRate(total): orders >= 500 get 0.2, >= 100 get 0.1, else 0.',
          bn: 'getDiscountRate(total)-এর শর্তের ক্রম ঠিক করুন: >= 500 হলে 0.2, >= 100 হলে 0.1, নাহলে 0।',
        },
        functionName: 'getDiscountRate',
        starterCode: `function getDiscountRate(total) {\n  // Fix the condition order bug!\n  if (total >= 100) return 0.1;\n  if (total >= 500) return 0.2;\n  return 0;\n}`,
        hint: { en: 'Check total >= 500 before total >= 100.', bn: 'প্রথমে total >= 500 এবং পরে total >= 100 যাচাই করুন।' },
        visibleTests: [
          { id: 't1', args: [600], expected: 0.2 },
          { id: 't2', args: [150], expected: 0.1 },
          { id: 't3', args: [50], expected: 0 },
        ],
        hiddenTests: [{ id: 't4', args: [500], expected: 0.2 }],
      },
    ],
    resources: [
      { title: { en: 'Google Search: Off-by-one & Logic Bugs in JS', bn: 'Google: লজিক ও Off-by-one ত্রুটি' }, source: 'Google Search', type: 'article', url: 'https://www.google.com/search?q=javascript+logic+errors+off+by+one+examples' },
      { title: { en: 'MDN: Troubleshooting JavaScript', bn: 'MDN: JavaScript সমস্যা সমাধান গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_went_wrong' },
      { title: { en: 'YouTube: Syntax vs Runtime vs Logic Errors', bn: 'YouTube: ৩ ধরনের এররের পার্থক্য' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=syntax+runtime+logic+errors+javascript' },
    ],
  },
  'err-console-logging': {
    extraQuizzes: [
      {
        question: { en: 'Which console method prints an array of objects as neat columns?', bn: 'অবজেক্টের অ্যারে টেবিল আকারে প্রিন্ট করতে কোন console মেথড ব্যবহার করা হয়?' },
        options: {
          en: ['console.table(items)', 'console.grid(items)', 'console.matrix(items)', 'console.sheet(items)'],
          bn: ['console.table(items)', 'console.grid(items)', 'console.matrix(items)', 'console.sheet(items)'],
        },
        correctIndex: 0,
        explanation: { en: 'console.table prints structured columns so anomalies stand out.', bn: 'console.table ডেটাকে টেবিল আকারে দেখায়।' },
      },
      {
        question: { en: 'What do console.time("loop") and console.timeEnd("loop") measure?', bn: 'console.time("loop") ও console.timeEnd("loop") কী পরিমাপ করে?' },
        options: {
          en: ['Elapsed execution time in milliseconds between the two calls', 'RAM size', 'Line count', 'CPU heat'],
          bn: ['দুটি কলের মধ্যবর্তী কোড চলতে কত মিলিসেকেন্ড সময় লেগেছে', 'RAM সাইজ', 'লাইন সংখ্যা', 'CPU তাপ'],
        },
        correctIndex: 0,
        explanation: { en: 'Matching labels benchmark slow functions or loops.', bn: 'একই লেবেল ব্যবহার করে কোনো কোডের রানটাইম সময় মাপা যায়।' },
      },
      {
        question: { en: 'Why can console.log(obj) look misleading in DevTools after later mutations?', bn: 'অবজেক্ট পরিবর্তন করার পর DevTools-এ console.log(obj) খুলে দেখলে বিভ্রান্তি হয় কেন?' },
        options: {
          en: ['Browsers evaluate live object references lazily when expanded in the console', 'Console deletes keys', 'Objects are frozen', 'Logs expire immediately'],
          bn: ['কনসোলে এক্সপ্যান্ড করার সময় ব্রাউজার লাইভ রেফারেন্স দেখায়', 'কী মুছে দেয়', 'অবজেক্ট ফ্রিজ থাকে', 'লগ মুছে যায়'],
        },
        correctIndex: 0,
        explanation: { en: 'Log JSON.stringify(obj) or structuredClone(obj) for an exact snapshot.', bn: 'ওই মুহূর্তের অবস্থা দেখতে JSON.stringify(obj) লগ করা নিরাপদ।' },
      },
      {
        question: { en: 'What does console.assert(condition, message) do?', bn: 'console.assert(condition, message) কী করে?' },
        options: {
          en: ['Logs an error message ONLY when condition evaluates to false', 'Stops the OS', 'Prints only when true', 'Clears the console'],
          bn: ['শুধুমাত্র condition মিথ্যা হলে কনসোলে এরর প্রিন্ট করে', 'OS বন্ধ করে', 'সত্য হলে প্রিন্ট করে', 'কনসোল মুছে দেয়'],
        },
        correctIndex: 0,
        explanation: { en: 'console.assert keeps the console quiet unless an expectation fails.', bn: 'শর্ত ভাঙলেই কেবল কনসোলে সতর্কবার্তা দেয়।' },
      },
      {
        question: { en: 'What should happen to temporary debugging console.log statements before shipping?', bn: 'প্রোডাকশন কোড প্রকাশের আগে অস্থায়ী ডিবাগিং console.log নিয়ে কী করা উচিত?' },
        options: {
          en: ['Remove temporary noise logs so the console stays clean and secrets are not leaked', 'Add 500 more logs', 'Replace return with console.log', 'Store logs in arrays'],
          bn: ['অপ্রয়োজনীয় সাময়িক লগ মুছে ফেলা উচিত', 'আরও লগ যোগ করা', 'return বাদ দেওয়া', 'অ্যারেতে রাখা'],
        },
        correctIndex: 0,
        explanation: { en: 'Clean logs prevent clutter and accidental exposure of sensitive objects.', bn: 'বাড়তি ডিবাগ লগ সরিয়ে ফেললে কোড পরিচ্ছন্ন ও নিরাপদ থাকে।' },
      },
    ],
    codeExams: [
      {
        id: 'err-console-logging-exam-1',
        title: { en: 'Exam 1: Trace Formatter Helper', bn: 'পরীক্ষা ১: ট্রেস লগ ফরম্যাটার' },
        prompt: {
          en: 'Write formatDebugStep(label, data) returning "[" + label + "] " + JSON.stringify(data).',
          bn: 'formatDebugStep(label, data) লিখুন যা "[<label>] " + JSON.stringify(data) স্ন্যাপশট রিটার্ন করবে।',
        },
        functionName: 'formatDebugStep',
        starterCode: `function formatDebugStep(label, data) {\n  // Return immutable snapshot trace string\n  \n}`,
        hint: { en: 'Return `[${label}] ${JSON.stringify(data)}`.', bn: '`[${label}] ${JSON.stringify(data)}` রিটার্ন করুন।' },
        visibleTests: [{ id: 't1', args: ['step1', { x: 10 }], expected: '[step1] {"x":10}' }],
        hiddenTests: [{ id: 't2', args: ['arr', [1, 2]], expected: '[arr] [1,2]' }],
      },
      {
        id: 'err-console-logging-exam-2',
        title: { en: 'Exam 2: Assertion Collector', bn: 'পরীক্ষা ২: অ্যাসারশন চেকার' },
        prompt: {
          en: 'Write collectFailedAssertions(checks) returning an array of label strings where item.ok is falsy.',
          bn: 'collectFailedAssertions(checks) লিখুন যা ok মিথ্যা এমন আইটেমের label গুলোর অ্যারে রিটার্ন করবে।',
        },
        functionName: 'collectFailedAssertions',
        starterCode: `function collectFailedAssertions(checks) {\n  // Return labels of checks where ok is false\n  \n}`,
        hint: { en: 'Return checks.filter(c => !c.ok).map(c => c.label).', bn: 'checks.filter(c => !c.ok).map(c => c.label) রিটার্ন করুন।' },
        visibleTests: [{ id: 't1', args: [[{ label: 'notEmpty', ok: true }, { label: 'positive', ok: false }]], expected: ['positive'] }],
        hiddenTests: [{ id: 't2', args: [[{ label: 'a', ok: true }]], expected: [] }],
      },
    ],
    resources: [
      { title: { en: 'MDN: console API methods', bn: 'MDN: console মেথডসমূহ' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/API/console' },
      { title: { en: 'Chrome DevTools: Console logging guide', bn: 'Chrome DevTools: কনসোল ডিবাগিং' }, source: 'Chrome Developers', type: 'article', url: 'https://developer.chrome.com/docs/devtools/console/log/' },
      { title: { en: 'YouTube: Beyond console.log in JavaScript', bn: 'YouTube: console.log-এর বাইরে JS ডিবাগিং' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=beyond+console.log+javascript+debugging' },
    ],
  },
  'err-reading-messages': {
    extraQuizzes: [
      {
        question: { en: 'What two parts appear on the first line of "TypeError: Cannot read properties of null"?', bn: 'এরর হেডারের প্রথম লাইনে মূলত কোন দুটি তথ্য থাকে?' },
        options: {
          en: ['The error type and the failure reason message', 'Password and IP', 'CSS rules and HTML', 'Only file size'],
          bn: ['এররের ধরন এবং কী কারণে এররটি হয়েছে তার বিবরণ', 'পাসওয়ার্ড ও IP', 'CSS নিয়ম', 'ফাইলের সাইজ'],
        },
        correctIndex: 0,
        explanation: { en: 'Error name and message immediately identify the bug category.', bn: 'এররের নাম ও বার্তাটি মন দিয়ে পড়লেই অর্ধেক সমাধান পরিষ্কার হয়ে যায়।' },
      },
      {
        question: { en: 'In a multi-line stack trace, how are caller frames ordered?', bn: 'একটি stack trace-এ এরর ও কলার ফাংশনের ক্রম কী?' },
        options: {
          en: ['Top frame is where the error threw; lower frames show who called it', 'Sorted alphabetically', 'Bottom frame is the theme', 'Middle frame is always syntax error'],
          bn: ['উপরের প্রথম ফ্রেমে এরর ঘটেছে এবং নিচের লাইনগুলো কলার ফাংশনের তালিকা', 'বর্ণমালার ক্রমে', 'নিচের লাইনটি থিম', 'মাঝেরটি সিনট্যাক্স এরর'],
        },
        correctIndex: 0,
        explanation: { en: 'Reading top-to-bottom traces the call chain back into your own code.', bn: 'উপর থেকে নিচে পড়লে কোন ফাংশন থেকে ভুল ডেটা এসেছে তা জানা যায়।' },
      },
      {
        question: { en: 'What do numbers like :42:15 at the end of a stack frame mean?', bn: 'Stack trace-এর শেষে :42:15 সংখ্যা দুটি কী বোঝায়?' },
        options: {
          en: ['Line 42, Column 15 in that source file', '42s and 15ms', '42 errors and 15 warnings', 'Browser version'],
          bn: ['ওই ফাইলের ৪২ নম্বর লাইন ও ১৫ নম্বর কলাম', 'সময়', 'এরর সংখ্যা', 'ব্রাউজার ভার্সন'],
        },
        correctIndex: 0,
        explanation: { en: 'Line and column numbers point straight to the failing expression.', bn: 'লাইন ও কলাম নম্বর ঠিক কোথায় সমস্যা হয়েছে তা দেখায়।' },
      },
      {
        question: { en: 'When a stack trace lists library frames and your files, where should you check first?', bn: 'Stack trace-এ লাইব্রেরি ও নিজের ফাইলের নাম থাকলে প্রথমে কোনটি দেখবেন?' },
        options: {
          en: ['The top-most frame referencing YOUR application code', 'Deepest engine internals', 'Random CSS lines', 'Ignore file names'],
          bn: ['উপর থেকে নিচে আপনার নিজের প্রজেক্টের প্রথম যে ফাইলটি দেখা যায় সেখানে', 'ইঞ্জিনের ভেতরে', 'CSS ফাইলে', 'ফাইল নাম এড়িয়ে'],
        },
        correctIndex: 0,
        explanation: { en: 'Most crashes inside libraries stem from bad input passed by your caller.', bn: 'সাধারণত আমাদের কোড থেকেই ভুল আর্গুমেন্ট গিয়ে থাকে।' },
      },
      {
        question: { en: 'Which property on a caught Error object stores the call-chain string?', bn: 'ধরা পড়া Error অবজেক্টের কোন প্রপার্টিতে stack trace থাকে?' },
        options: {
          en: ['error.stack', 'error.traceList', 'error.lines', 'error.history'],
          bn: ['error.stack', 'error.traceList', 'error.lines', 'error.history'],
        },
        correctIndex: 0,
        explanation: { en: 'Error objects expose .name, .message, and .stack.', bn: 'Error অবজেক্টে .name, .message এবং .stack থাকে।' },
      },
    ],
    codeExams: [
      {
        id: 'err-reading-messages-exam-1',
        title: { en: 'Exam 1: Parse Error Header', bn: 'পরীক্ষা ১: এরর হেডার বিশ্লেষণ' },
        prompt: {
          en: 'Write parseErrorHeadline(line) splitting at the first ": " into { type, message } (default type "Error").',
          bn: 'parseErrorHeadline(line) লিখুন যা "TypeError: ..." কে প্রথম ": " বরাবর ভেঙে { type, message } রিটার্ন করবে।',
        },
        functionName: 'parseErrorHeadline',
        starterCode: `function parseErrorHeadline(line) {\n  // Split at first ': ' into { type, message }\n  \n}`,
        hint: { en: 'Use line.indexOf(": ") so extra colons in the message stay intact.', bn: 'line.indexOf(": ") দিয়ে ভাগ করুন।' },
        visibleTests: [
          { id: 't1', args: ['TypeError: Cannot read x'], expected: { type: 'TypeError', message: 'Cannot read x' } },
          { id: 't2', args: ['Unknown crash'], expected: { type: 'Error', message: 'Unknown crash' } },
        ],
        hiddenTests: [{ id: 't3', args: ['SyntaxError: Bad token: 1'], expected: { type: 'SyntaxError', message: 'Bad token: 1' } }],
      },
      {
        id: 'err-reading-messages-exam-2',
        title: { en: 'Exam 2: Extract Line Number from Stack Frame', bn: 'পরীক্ষা ২: স্ট্যাক ফ্রেম থেকে লাইন নম্বর বের করা' },
        prompt: {
          en: 'Write extractLineNumber(frame) returning the integer line number from "at calc (app.js:48:12)" or null.',
          bn: 'extractLineNumber(frame) লিখুন যা "at calc (app.js:48:12)" থেকে লাইন নম্বর (48) বের করবে।',
        },
        functionName: 'extractLineNumber',
        starterCode: `function extractLineNumber(frame) {\n  // Match :line:col and return integer line number or null\n  \n}`,
        hint: { en: 'Use /:(\\d+):(\\d+)/ and Number(match[1]).', bn: '/:(\\d+):(\\d+)/ দিয়ে match[1] কে Number করুন।' },
        visibleTests: [
          { id: 't1', args: ['at calc (app.js:48:12)'], expected: 48 },
          { id: 't2', args: ['invalid frame'], expected: null },
        ],
        hiddenTests: [{ id: 't3', args: ['at main (index.ts:105:3)'], expected: 105 }],
      },
    ],
    resources: [
      { title: { en: 'MDN: Error.prototype.stack', bn: 'MDN: Error.stack ও Stack Trace' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/stack' },
      { title: { en: 'Google Search: How to read a JavaScript stack trace', bn: 'Google: JavaScript Stack Trace পড়ার নিয়ম' }, source: 'Google Search', type: 'article', url: 'https://www.google.com/search?q=how+to+read+javascript+stack+trace' },
      { title: { en: 'YouTube: Reading Stack Traces & Error Messages', bn: 'YouTube: স্ট্যাক ট্রেস ও এরর মেসেজ বোঝা' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=how+to+read+javascript+stack+trace+devtools' },
    ],
  },
  'err-debugger-breakpoints': {
    extraQuizzes: [
      {
        question: { en: 'What happens when execution reaches a debugger; statement with DevTools open?', bn: 'DevTools খোলা অবস্থায় কোড debugger; স্টেটমেন্টে পৌঁছালে কী হয়?' },
        options: {
          en: ['Execution pauses at that line so you can inspect variables and call stack', 'Deletes the function', 'Skips the file', 'Restarts browser'],
          bn: ['ব্রেকপয়েন্টের মতো ওই লাইনে কোড থেমে যায়, যাতে ভেরিয়েবল ও কল স্ট্যাক দেখা যায়', 'ফাংশন মুছে দেয়', 'ফাইল বাদ দেয়', 'রিস্টার্ট হয়'],
        },
        correctIndex: 0,
        explanation: { en: 'debugger; acts as a programmatic breakpoint when DevTools is attached.', bn: 'debugger; DevTools-এ স্বয়ংক্রিয় ব্রেকপয়েন্ট হিসেবে কাজ করে।' },
      },
      {
        question: { en: 'What does "Step Over" do compared to "Step Into"?', bn: 'Step Into-এর তুলনায় Step Over কী করে?' },
        options: {
          en: ['Step Over runs the called helper completely and pauses on the next line of the current function', 'Step Over exits browser', 'Step Over clears variables', 'Both are identical'],
          bn: ['Step Over ভেতরের ফাংশনে না ঢুকে পুরো কলটি চালিয়ে পরের লাইনে থামে', 'ব্রাউজার বন্ধ করে', 'ভেরিয়েবল মুছে দেয়', 'দুটো এক'],
        },
        correctIndex: 0,
        explanation: { en: 'Use Step Over for trusted helpers; Step Into to trace inside them.', bn: 'হেল্পারের ভেতরে ঢুকতে চাইলে Step Into এবং এড়াতে চাইলে Step Over দিন।' },
      },
      {
        question: { en: 'What is a conditional breakpoint in DevTools?', bn: 'Conditional Breakpoint বলতে কী বোঝায়?' },
        options: {
          en: ['A breakpoint that pauses ONLY when a given expression is true', 'A breakpoint deleting ifs', 'Runs after closing tab', 'Syntax checker'],
          bn: ['যে ব্রেকপয়েন্ট কেবল নির্দিষ্ট শর্ত সত্য হলেই প্রোগ্রাম থামায়', 'if মুছে দেয়', 'ট্যাব বন্ধের পর চলে', 'সিনট্যাক্স চেকার'],
        },
        correctIndex: 0,
        explanation: { en: 'Conditional breakpoints pause straight on the buggy loop iteration.', bn: 'বড় লুপে কেবল ভুল মান এলে থামাতে conditional breakpoint দারুণ।' },
      },
      {
        question: { en: 'What does "Step Out" do inside a helper function?', bn: 'হেল্পার ফাংশনের ভেতর Step Out কী করে?' },
        options: {
          en: ['Finishes the current function and pauses back in its caller', 'Jumps to line 1', 'Closes DevTools', 'Throws Error'],
          bn: ['বর্তমান ফাংশনের বাকি অংশ চালিয়ে কলার ফাংশনে ফিরে থামে', 'লাইন ১-এ যায়', 'DevTools বন্ধ করে', 'Error থ্রো করে'],
        },
        correctIndex: 0,
        explanation: { en: 'Step Out quickly returns up one call-stack frame.', bn: 'Step Out দিয়ে দ্রুত আগের কলার ফাংশনে ফেরা যায়।' },
      },
      {
        question: { en: 'What do Scope and Watch panels display while paused?', bn: 'থামা অবস্থায় Scope ও Watch প্যানেলে কী দেখা যায়?' },
        options: {
          en: ['Live local/closure variables and evaluated expressions in that paused frame', 'Only HTML colors', 'Yesterday logs', 'Other sites'],
          bn: ['ওই মুহূর্তের লোকাল, ক্লোজার ভেরিয়েবল ও কাস্টম এক্সপ্রেশনের মান', 'শুধু রং', 'পুরনো লগ', 'অন্য সাইট'],
        },
        correctIndex: 0,
        explanation: { en: 'Pausing gives full visibility into local, closure, and global state.', bn: 'কোড থামিয়ে ওই মুহূর্তের সব ভেরিয়েবল সরাসরি পরীক্ষা করা যায়।' },
      },
    ],
    codeExams: [
      {
        id: 'err-debugger-breakpoints-exam-1',
        title: { en: 'Exam 1: Step-by-Step State Snapshot Tracker', bn: 'পরীক্ষা ১: ধাপে ধাপে স্টেট ট্র্যাকার' },
        prompt: {
          en: 'Write traceLoopSum(nums) returning { sum, trace } where trace records { index, value, runningSum } at each step.',
          bn: 'traceLoopSum(nums) লিখুন যা { sum, trace } রিটার্ন করবে, যেখানে trace অ্যারেতে প্রতিটি ধাপের { index, value, runningSum } থাকবে।',
        },
        functionName: 'traceLoopSum',
        starterCode: `function traceLoopSum(nums) {\n  let sum = 0;\n  const trace = [];\n  // Record { index, value, runningSum } at each step\n  \n}`,
        hint: { en: 'Loop index 0..nums.length-1, add to sum, push { index, value: nums[index], runningSum: sum }, return { sum, trace }.', bn: 'প্রতিটি ধাপে sum আপডেট করে trace.push({ index, value: nums[index], runningSum: sum }) করুন।' },
        visibleTests: [{ id: 't1', args: [[2, 4, 6]], expected: { sum: 12, trace: [{ index: 0, value: 2, runningSum: 2 }, { index: 1, value: 4, runningSum: 6 }, { index: 2, value: 6, runningSum: 12 }] } }],
        hiddenTests: [{ id: 't2', args: [[]], expected: { sum: 0, trace: [] } }],
      },
      {
        id: 'err-debugger-breakpoints-exam-2',
        title: { en: 'Exam 2: Conditional Breakpoint Simulator', bn: 'পরীক্ষা ২: শর্তসাপেক্ষ ব্রেকপয়েন্ট লজিক' },
        prompt: {
          en: 'Write findFirstBreakpoint(items, minThreshold) returning the first { index, item } where item >= minThreshold, else null.',
          bn: 'findFirstBreakpoint(items, minThreshold) লিখুন যা প্রথম যেখানে item >= minThreshold সেখানে { index, item } রিটার্ন করবে, নাহলে null।',
        },
        functionName: 'findFirstBreakpoint',
        starterCode: `function findFirstBreakpoint(items, minThreshold) {\n  // Return first { index, item } matching item >= minThreshold\n  \n}`,
        hint: { en: 'Loop i and return { index: i, item: items[i] } when items[i] >= minThreshold.', bn: 'items[i] >= minThreshold হলেই { index: i, item: items[i] } রিটার্ন করুন।' },
        visibleTests: [
          { id: 't1', args: [[10, 25, 60, 80], 50], expected: { index: 2, item: 60 } },
          { id: 't2', args: [[5, 10], 50], expected: null },
        ],
        hiddenTests: [{ id: 't3', args: [[50, 90], 50], expected: { index: 0, item: 50 } }],
      },
    ],
    resources: [
      { title: { en: 'Chrome DevTools: Pause code with breakpoints', bn: 'Chrome DevTools: ব্রেকপয়েন্ট দিয়ে ডিবাগিং' }, source: 'Chrome Developers', type: 'article', url: 'https://developer.chrome.com/docs/devtools/javascript/breakpoints/' },
      { title: { en: 'JavaScript.info: Debugging in the browser', bn: 'JavaScript.info: ব্রাউজারে ডিবাগিং' }, source: 'JavaScript.info', type: 'article', url: 'https://javascript.info/debugging-chrome' },
      { title: { en: 'YouTube: Chrome DevTools Debugger Crash Course', bn: 'YouTube: DevTools ডিবাগার ব্যবহার' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=chrome+devtools+debugger+breakpoints+javascript' },
    ],
  },
  'err-try-catch': {
    extraQuizzes: [
      {
        question: { en: 'Which keyword intentionally raises a custom exception inside try?', bn: 'try ব্লকের ভেতরে কাস্টম এরর থ্রো করতে কোন কীওয়ার্ড ব্যবহৃত হয়?' },
        options: { en: ['throw', 'raise', 'break', 'emit'], bn: ['throw', 'raise', 'break', 'emit'] },
        correctIndex: 0,
        explanation: { en: 'throw new Error("...") transfers execution immediately to catch.', bn: 'throw new Error(...) দিলে তা catch ব্লকে চলে যায়।' },
      },
      {
        question: { en: 'Can try/catch catch a SyntaxError in the surrounding script itself?', bn: 'একই ফাইলের কোডে সরাসরি লেখা SyntaxError কি try/catch দিয়ে ধরা যায়?' },
        options: {
          en: ['No — syntax errors stop the script at parse time before try/catch runs', 'Yes, always', 'With catch (SyntaxError e)', 'Only in Node.js'],
          bn: ['না — কোড চালু হওয়ার আগেই পার্স এররে ফাইল থেমে যায়', 'হ্যাঁ', 'catch (SyntaxError e) দিলে', 'শুধু Node.js-এ'],
        },
        correctIndex: 0,
        explanation: { en: 'try/catch handles runtime exceptions (including JSON.parse).', bn: 'try/catch রানটাইম এরর ধরে, কিন্তু ফাইলের নিজের ভুল সিনট্যাক্স রান হতে দেয় না।' },
      },
      {
        question: { en: 'Why does outer try { setTimeout(() => { throw new Error(); }, 10); } catch (e) {} fail to catch the error?', bn: 'try ব্লকের ভেতরে setTimeout থেকে থ্রো হওয়া এরর কেন বাইরের catch-এ ধরা পড়ে না?' },
        options: {
          en: ['setTimeout runs asynchronously after the try/catch frame has exited', 'setTimeout ignores errors', 'catch ignores timers', 'Timers use another CPU'],
          bn: ['কারণ setTimeout পরে অ্যাসিঙ্ক্রোনাসভাবে চলে, ততক্ষণে try/catch শেষ হয়ে গেছে', 'setTimeout এরর মানে না', 'catch টাইমার ধরে না', 'টাইমার আলাদা CPU-তে চলে'],
        },
        correctIndex: 0,
        explanation: { en: 'Put try/catch inside async callbacks or use try/catch with async/await.', bn: 'কলব্যাকের ভেতরে অথবা async/await-এর সাথে try/catch ব্যবহার করতে হয়।' },
      },
      {
        question: { en: 'What is a bad anti-pattern in catch (err)?', bn: 'catch (err) ব্লকের ভেতরে কোন বদঅভ্যাসটি এড়িয়ে চলা উচিত?' },
        options: {
          en: ['Leaving catch (err) {} completely empty without handling or reporting', 'Logging the error', 'Returning a fallback', 'Re-throwing unexpected errors'],
          bn: ['কিছুই না করে catch (err) {} একদম খালি রাখা (এরর লুকিয়ে ফেলা)', 'এরর লগ করা', 'ফলব্যাক দেওয়া', 're-throw করা'],
        },
        correctIndex: 0,
        explanation: { en: 'Swallowing errors silently hides bugs.', bn: 'খালি catch ব্লক বাগ লুকিয়ে রাখে।' },
      },
      {
        question: { en: 'From ES2019+, can you write try { ... } catch { ... } without (err)?', bn: 'ES2019 থেকে (err) ছাড়া কি try { ... } catch { ... } লেখা যায়?' },
        options: { en: ['Yes, optional catch binding is valid', 'No, SyntaxError', 'Only in browsers', 'Only in loops'], bn: ['হ্যাঁ, বৈধ', 'না, SyntaxError', 'শুধু ব্রাউজারে', 'শুধু লুপে'], },
        correctIndex: 0,
        explanation: { en: 'Optional catch binding is clean when you only return a fallback.', bn: 'এরর অবজেক্ট না লাগলে (err) বাদ দিয়ে পরিচ্ছন্নভাবে লেখা যায়।' },
      },
    ],
    codeExams: [
      {
        id: 'err-try-catch-exam-1',
        title: { en: 'Exam 1: Input Validator with Try/Catch', bn: 'পরীক্ষা ১: Try/Catch দিয়ে ইনপুট যাচাই' },
        prompt: {
          en: 'Write parsePositiveAge(raw): inside try convert with Number(raw), throw Error("Invalid age") if !Number.isInteger(age) || age <= 0, return { ok: true, age } or catch to { ok: false, error: err.message }.',
          bn: 'parsePositiveAge(raw) লিখুন যা বৈধ ধনাত্মক পূর্ণসংখ্যা হলে { ok: true, age }, নাহলে throw ও catch করে { ok: false, error } রিটার্ন করবে।',
        },
        functionName: 'parsePositiveAge',
        starterCode: `function parsePositiveAge(raw) {\n  try {\n    const age = Number(raw);\n    // Throw Error("Invalid age") if invalid\n    \n  } catch (err) {\n    return { ok: false, error: err.message };\n  }\n}`,
        hint: { en: 'if (!Number.isInteger(age) || age <= 0) throw new Error("Invalid age"); return { ok: true, age };', bn: 'if (!Number.isInteger(age) || age <= 0) throw new Error("Invalid age"); return { ok: true, age };' },
        visibleTests: [
          { id: 't1', args: ['25'], expected: { ok: true, age: 25 } },
          { id: 't2', args: ['-5'], expected: { ok: false, error: 'Invalid age' } },
        ],
        hiddenTests: [{ id: 't3', args: ['abc'], expected: { ok: false, error: 'Invalid age' } }],
      },
      {
        id: 'err-try-catch-exam-2',
        title: { en: 'Exam 2: Safe Config Reader', bn: 'পরীক্ষা ২: নিরাপদ কনফিগ পার্সার' },
        prompt: {
          en: 'Write readThemeFromJson(jsonText, fallback = "dark") returning parsed.theme if non-empty string, else fallback.',
          bn: 'readThemeFromJson(jsonText, fallback = "dark") লিখুন যা try/catch দিয়ে JSON পার্স করে বৈধ theme বা fallback রিটার্ন করবে।',
        },
        functionName: 'readThemeFromJson',
        starterCode: `function readThemeFromJson(jsonText, fallback = "dark") {\n  // Try parsing JSON and returning parsed.theme safely\n  \n}`,
        hint: { en: 'try { const d = JSON.parse(jsonText); return (typeof d?.theme === "string" && d.theme) ? d.theme : fallback; } catch { return fallback; }', bn: 'try/catch ব্লকে পার্স করে বৈধ theme পেলে তা নাহলে fallback রিটার্ন করুন।' },
        visibleTests: [
          { id: 't1', args: ['{"theme":"light"}'], expected: 'light' },
          { id: 't2', args: ['bad json', 'dark'], expected: 'dark' },
        ],
        hiddenTests: [{ id: 't3', args: ['{}', 'dark'], expected: 'dark' }],
      },
    ],
    resources: [
      { title: { en: 'MDN: try...catch', bn: 'MDN: try...catch গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch' },
      { title: { en: 'JavaScript.info: Error handling try..catch', bn: 'JavaScript.info: try..catch এরর হ্যান্ডলিং' }, source: 'JavaScript.info', type: 'article', url: 'https://javascript.info/try-catch' },
      { title: { en: 'YouTube: JavaScript Try Catch & Throw Errors', bn: 'YouTube: try catch ও throw টিউটোরিয়াল' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+try+catch+throw+tutorial' },
    ],
  },
  'err-finally': {
    extraQuizzes: [
      {
        question: { en: 'Why is finally ideal for loading states or closing resources?', bn: 'লোডিং স্টেট বা সংযোগ বন্ধের কাজে finally এত উপকারী কেন?' },
        options: {
          en: ['Cleanup runs consistently whether try succeeded or threw an error', 'Prevents timeouts', 'Retries promises', 'Encrypts data'],
          bn: ['অপারেশন সফল হোক বা এরর আসুক — সব ক্ষেত্রেই ক্লিনআপ কোড চলে', 'টাইমআউট বন্ধ করে', 'রিট্রাই করে', 'এনক্রিপ্ট করে'],
        },
        correctIndex: 0,
        explanation: { en: 'Putting cleanup in finally prevents stuck loading spinners or open locks.', bn: 'finally ব্লকে ক্লিনআপ রাখলে এরর হলেও লোডিং স্টেট আটকে থাকে না।' },
      },
      {
        question: { en: 'Does finally still run if try executes a return statement?', bn: 'try ব্লকের ভেতরে return থাকলে কি finally ব্লক চলে?' },
        options: {
          en: ['Yes — finally runs before the function actually returns', 'No, return skips it', 'Only on error', 'Only in Node.js'],
          bn: ['হ্যাঁ — ফাংশন কলারের কাছে মান ফিরিয়ে দেওয়ার আগেই finally চলে', 'না, বাদ পড়ে', 'শুধু এররে', 'শুধু Node.js-এ'],
        },
        correctIndex: 0,
        explanation: { en: 'finally always runs before leaving the try/catch/finally block.', bn: 'try বা catch থেকে return করলেও finally ব্লক আগে কার্যকর হয়।' },
      },
      {
        question: { en: 'Why avoid putting return inside a finally block?', bn: 'finally ব্লকের ভেতরে return লেখা কেন এড়িয়ে চলা উচিত?' },
        options: {
          en: ['It silently overrides any return value or thrown error from try/catch', 'It is a SyntaxError', 'It runs twice', 'Clears cookies'],
          bn: ['এটি আগের try/catch-এর রিটার্ন ভ্যালু বা এররকেও চাপা দিয়ে নিজে রিটার্ন করে দেয়', 'SyntaxError হয়', 'দুবার চলে', 'কুকি মোছে'],
        },
        correctIndex: 0,
        explanation: { en: 'Keep finally strictly for cleanup so real errors are never hidden.', bn: 'finally কেবল ক্লিনআপের জন্য রাখা উচিত।' },
      },
      {
        question: { en: 'Can try ... finally be written without a catch block?', bn: 'catch ব্লক ছাড়াই কি কেবল try ... finally লেখা যায়?' },
        options: {
          en: ['Yes — cleanup runs and any error propagates to outer callers', 'No, catch is mandatory', 'Only in loops', 'Only for numbers'],
          bn: ['হ্যাঁ — এতে ক্লিনআপ চলে এবং এরর থাকলে বাইরের হ্যান্ডলারে যায়', 'না', 'শুধু লুপে', 'শুধু সংখ্যায়'],
        },
        correctIndex: 0,
        explanation: { en: 'try requires either catch, finally, or both.', bn: 'try-এর সাথে catch অথবা finally যেকোনো একটি থাকলেই চলে।' },
      },
      {
        question: { en: 'In what order do blocks run when an error IS thrown in try?', bn: 'try-এর ভেতরে এরর ঘটলে ব্লকগুলো কোন ক্রমে চলে?' },
        options: {
          en: ['try (up to error) -> catch -> finally', 'catch -> try -> finally', 'finally -> try -> catch', 'Only finally'],
          bn: ['try -> catch -> finally', 'catch -> try -> finally', 'finally -> try -> catch', 'শুধু finally'],
        },
        correctIndex: 0,
        explanation: { en: 'Control jumps to catch on throw, then always runs finally.', bn: 'এরর হলে catch চলে এবং সবশেষে অবশ্যই finally চলে।' },
      },
    ],
    codeExams: [
      {
        id: 'err-finally-exam-1',
        title: { en: 'Exam 1: Resource Lifecycle with Try/Catch/Finally', bn: 'পরীক্ষা ১: Try/Catch/Finally লাইফসাইকেল' },
        prompt: {
          en: 'Write runTaskLifecycle(shouldFail) returning { status, steps } tracking "open", "work", optional "error" (status="failed"), and always "close" in finally.',
          bn: 'runTaskLifecycle(shouldFail) লিখুন যা steps-এ "open", "work", (ব্যর্থ হলে "error") এবং finally-তে "close" যোগ করে { status, steps } রিটার্ন করবে।',
        },
        functionName: 'runTaskLifecycle',
        starterCode: `function runTaskLifecycle(shouldFail) {\n  const steps = ['open'];\n  let status = 'ok';\n  try {\n    steps.push('work');\n    if (shouldFail) throw new Error('boom');\n  } catch (err) {\n    // Set status = 'failed' and push 'error'\n    \n  } finally {\n    // Always push 'close'\n    \n  }\n  return { status, steps };\n}`,
        hint: { en: 'In catch: status = "failed"; steps.push("error"); In finally: steps.push("close");', bn: 'catch-এ status = "failed"; steps.push("error"); এবং finally-তে steps.push("close"); লিখুন।' },
        visibleTests: [
          { id: 't1', args: [false], expected: { status: 'ok', steps: ['open', 'work', 'close'] } },
          { id: 't2', args: [true], expected: { status: 'failed', steps: ['open', 'work', 'error', 'close'] } },
        ],
        hiddenTests: [{ id: 't3', args: [0], expected: { status: 'ok', steps: ['open', 'work', 'close'] } }],
      },
      {
        id: 'err-finally-exam-2',
        title: { en: 'Exam 2: Guaranteed Unlock Flag', bn: 'পরীক্ষা ২: লক রিলিজ নিশ্চিত করা' },
        prompt: {
          en: 'Write executeWithLock(jsonInput) parsing JSON in try/catch and resetting locked = false in finally before returning { ok, value, locked }.',
          bn: 'executeWithLock(jsonInput) লিখুন যা finally ব্লকে locked = false করে তারপর { ok, value, locked } রিটার্ন করবে।',
        },
        functionName: 'executeWithLock',
        starterCode: `function executeWithLock(jsonInput) {\n  let locked = true;\n  let ok = false;\n  let value = null;\n  try {\n    value = JSON.parse(jsonInput);\n    ok = true;\n  } catch {\n    ok = false;\n    value = null;\n  } finally {\n    // Ensure locked becomes false\n    \n  }\n  return { ok, value, locked };\n}`,
        hint: { en: 'Set locked = false; inside finally.', bn: 'finally ব্লকে locked = false; দিন।' },
        visibleTests: [
          { id: 't1', args: ['{"a":1}'], expected: { ok: true, value: { a: 1 }, locked: false } },
          { id: 't2', args: ['invalid'], expected: { ok: false, value: null, locked: false } },
        ],
        hiddenTests: [{ id: 't3', args: ['[10]'], expected: { ok: true, value: [10], locked: false } }],
      },
    ],
    resources: [
      { title: { en: 'MDN: finally clause', bn: 'MDN: finally ব্লক গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch#the_finally_clause' },
      { title: { en: 'JavaScript.info: try..catch..finally', bn: 'JavaScript.info: finally ব্যবহার' }, source: 'JavaScript.info', type: 'article', url: 'https://javascript.info/try-catch#finally' },
      { title: { en: 'YouTube: Finally Block Execution Order in JS', bn: 'YouTube: try catch finally কাজের ক্রম' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+try+catch+finally+explained' },
    ],
  },
  'err-detect-testing': {
    extraQuizzes: [
      {
        question: { en: 'What are boundary / edge cases in testing?', bn: 'টেস্টিংয়ে "Boundary বা Edge cases" বলতে কী বোঝায়?' },
        options: {
          en: ['Inputs at the extremes such as [], "", 0, negatives, and 1-item arrays', 'Only average numbers', 'Deleting failing tests', 'Testing UI colors'],
          bn: ['চরম বা প্রান্তিক ইনপুট যেমন [], "", 0, নেগেটিভ সংখ্যা ইত্যাদি', 'শুধু মাঝারি মান', 'ফেল হওয়া টেস্ট মোছা', 'রং দেখা'],
        },
        correctIndex: 0,
        explanation: { en: 'Most bugs hide at empty, zero, single-item, or negative boundaries.', bn: 'বেশিরভাগ বাগ ফাঁকা, শূন্য বা নেগেটিভের মতো প্রান্তিক কেসেই ধরা পড়ে।' },
      },
      {
        question: { en: 'What is a unit test?', bn: 'ইউনিট টেস্ট (Unit Test) কাকে বলে?' },
        options: {
          en: ['An automated test verifying one small function produces expected output for given inputs', 'Manual clicking', 'Compressing CSS', 'Backing up photos'],
          bn: ['কোনো একটি ছোট ফাংশন সঠিক আউটপুট দিচ্ছে কিনা তা যাচাই করার স্বয়ংক্রিয় টেস্ট', 'ম্যানুয়াল ক্লিক', 'CSS কমপ্রেস', 'ব্যাকআপ'],
        },
        correctIndex: 0,
        explanation: { en: 'Unit tests give quick confidence during refactoring.', bn: 'ইউনিট টেস্ট কোড পরিবর্তনের পর দ্রুত নিশ্চয়তা দেয়।' },
      },
      {
        question: { en: 'What is regression testing?', bn: 'রিগ্রেশন টেস্টিং কেন করা হয়?' },
        options: {
          en: ['Re-running tests after changes to ensure old working features did not break', 'Slowing down apps', 'Writing code backwards', 'Deleting history'],
          bn: ['নতুন কোড বা বাগ ফিক্সের পর পুরনো সচল ফিচারগুলো নষ্ট হয়েছে কিনা তা পরীক্ষা করতে', 'অ্যাপ ধীর করতে', 'উল্টো লিখতে', 'ইতিহাস মুছতে'],
        },
        correctIndex: 0,
        explanation: { en: 'Keeping tests for past bugs stops them from returning.', bn: 'প্রতিটি ঠিক করা বাগের টেস্ট রাখলে সেটি আর ফিরে আসে না।' },
      },
      {
        question: { en: 'What is the Arrange – Act – Assert pattern?', bn: 'Arrange – Act – Assert প্যাটার্ন কী?' },
        options: {
          en: ['Set up inputs (Arrange), call function (Act), verify output matches expected (Assert)', 'Alert, Archive, Abort', 'Add, Average, Allocate', 'CSS grid layout'],
          bn: ['ইনপুট সাজানো (Arrange), ফাংশন চালানো (Act), এবং ফলাফল যাচাই করা (Assert)', 'অ্যালার্ট ও আর্কাইভ', 'যোগ ও গড়', 'CSS গ্রিড'],
        },
        correctIndex: 0,
        explanation: { en: 'Three clean phases make unit tests easy to read.', bn: 'এই তিন ধাপে টেস্ট খুব পরিষ্কার থাকে।' },
      },
      {
        question: { en: 'Why include hidden tests alongside visible tests?', bn: 'দৃশ্যমান টেস্টের পাশাপাশি গোপন টেস্ট কেন রাখা হয়?' },
        options: {
          en: ['To verify general algorithm correctness on edge cases rather than hardcoded answers', 'To slow down editors', 'JS requirement', 'Hide syntax errors'],
          bn: ['কেউ যেন শুধু উদাহরণ হার্ডকোড না করে সব এজ কেসে সমাধান কাজ করে তা যাচাই করতে', 'এডিটর ধীর করতে', 'JS-এর নিয়ম', 'সিনট্যাক্স লুকাতে'],
        },
        correctIndex: 0,
        explanation: { en: 'Hidden tests validate true generalization.', bn: 'গোপন টেস্টের মাধ্যমে প্রকৃত সমাধান যাচাই হয়।' },
      },
    ],
    codeExams: [
      {
        id: 'err-detect-testing-exam-1',
        title: { en: 'Exam 1: Fix Negative-Max Bug', bn: 'পরীক্ষা ১: নেগেটিভ সংখ্যার Max বাগ ঠিক করা' },
        prompt: {
          en: 'Fix findMaxSafe(nums) which currently initializes max = 0. Return null if empty, otherwise the true maximum.',
          bn: 'findMaxSafe(nums) ঠিক করুন (বর্তমানে max = 0 থাকায় নেগেটিভ সংখ্যায় ভুল হয়)। খালি হলে null ও অন্যথায় সর্বোচ্চ মান রিটার্ন করুন।',
        },
        functionName: 'findMaxSafe',
        starterCode: `function findMaxSafe(nums) {\n  // Fix empty check and initial max value\n  let max = 0;\n  for (const n of nums) {\n    if (n > max) max = n;\n  }\n  return max;\n}`,
        hint: { en: 'Guard if (!nums.length) return null; and start let max = nums[0];.', bn: 'if (!nums.length) return null; দিয়ে শুরু করে let max = nums[0]; ধরুন।' },
        visibleTests: [
          { id: 't1', args: [[-10, -3, -25]], expected: -3 },
          { id: 't2', args: [[]], expected: null },
        ],
        hiddenTests: [{ id: 't3', args: [[4, 9, 2]], expected: 9 }],
      },
      {
        id: 'err-detect-testing-exam-2',
        title: { en: 'Exam 2: Mini Unit Test Runner', bn: 'পরীক্ষা ২: মিনি ইউনিট টেস্ট রানার' },
        prompt: {
          en: 'Write summarizeSuite(cases) checking actual === expected for each { name, actual, expected } and returning { passed, failed, failedNames }.',
          bn: 'summarizeSuite(cases) লিখুন যা প্রতিটি কেস যাচাই করে { passed, failed, failedNames } রিটার্ন করবে।',
        },
        functionName: 'summarizeSuite',
        starterCode: `function summarizeSuite(cases) {\n  // Compare actual === expected for each case\n  \n}`,
        hint: { en: 'Count passed/failed and push c.name when c.actual !== c.expected.', bn: 'c.actual === c.expected হলে passed, নাহলে failed বাড়িয়ে failedNames-এ নাম রাখুন।' },
        visibleTests: [{ id: 't1', args: [[{ name: 't1', actual: 4, expected: 4 }, { name: 't2', actual: 5, expected: 6 }]], expected: { passed: 1, failed: 1, failedNames: ['t2'] } }],
        hiddenTests: [{ id: 't2', args: [[{ name: 'a', actual: 'x', expected: 'x' }]], expected: { passed: 1, failed: 0, failedNames: [] } }],
      },
    ],
    resources: [
      { title: { en: 'JavaScript.info: Automated testing with Mocha', bn: 'JavaScript.info: অটোমেটেড টেস্টিং' }, source: 'JavaScript.info', type: 'article', url: 'https://javascript.info/testing-mocha' },
      { title: { en: 'Google Search: Boundary Value Testing JavaScript', bn: 'Google: JS এজ-কেস ও ইউনিট টেস্টিং' }, source: 'Google Search', type: 'article', url: 'https://www.google.com/search?q=javascript+unit+testing+edge+cases+guide' },
      { title: { en: 'YouTube: Unit Testing Fundamentals in JavaScript', bn: 'YouTube: JavaScript ইউনিট টেস্টিং' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+unit+testing+for+beginners' },
    ],
  },
  'err-problem-solving': {
    extraQuizzes: [
      {
        question: { en: 'What is problem decomposition in algorithmic problem solving?', bn: 'অ্যালগরিদমিক সমস্যা সমাধানে Problem Decomposition বলতে কী বোঝায়?' },
        options: {
          en: ['Breaking a complex requirement into smaller, well-defined subproblems', 'Deleting half the requirements', 'Writing on one line', 'Skipping edge cases'],
          bn: ['বড় ও জটিল সমস্যাকে ছোট ছোট পরিষ্কার অংশ বা ধাপে ভাগ করে সমাধান করা', 'অর্ধেক শর্ত বাদ দেওয়া', 'এক লাইনে লেখা', 'এজ কেস এড়ানো'],
        },
        correctIndex: 0,
        explanation: { en: 'Breaking a task into validation, core logic, and formatting makes hard problems tractable.', bn: 'ছোট ধাপে ভাগ করলে জটিল সমস্যাও সহজে সমাধান করা যায়।' },
      },
      {
        question: { en: 'Why solve a small concrete example by hand BEFORE writing code?', bn: 'কোড লেখার আগে হাতে ছোট একটি উদাহরণ সমাধান করে দেখা কেন জরুরি?' },
        options: {
          en: ['To verify understanding of rules, patterns, and edge cases before coding', 'Because keyboards break', 'To waste time', 'JS requires notes'],
          bn: ['শর্তগুলো সঠিকভাবে বোঝা ও ধাপ/এজ-কেসগুলো কোডের আগেই ধরার জন্য', 'কিবোর্ড বাঁচাতে', 'সময় নষ্ট করতে', 'JS-এর নিয়ম তাই'],
        },
        correctIndex: 0,
        explanation: { en: 'Hand-tracing reveals exact edge cases before you write loops.', bn: 'ছোট উদাহরণ হাতে সমাধান করলে অ্যালগরিদমের ধাপ স্পষ্ট হয়।' },
      },
      {
        question: { en: 'What is the time benefit of replacing nested O(n^2) search with Set/Map lookup?', bn: 'নেস্টেড O(n^2) সার্চের বদলে Set বা Map ব্যবহার করলে কী সুবিধা পাওয়া যায়?' },
        options: {
          en: ['Average lookup drops from O(n) to O(1), reducing total time to O(n)', 'Memory becomes 0 bytes', 'Arrays lose indices', 'Runtime becomes O(n^3)'],
          bn: ['প্রতিটি খোঁজ O(n) থেকে কমে O(1) হয়, ফলে মোট সময় O(n)-এ নেমে আসে', 'মেমোরি শূন্য হয়', 'অ্যারের ইন্ডেক্স থাকে না', 'সময় বাড়ে'],
        },
        correctIndex: 0,
        explanation: { en: 'Hash Set/Map eliminates nested quadratic scans.', bn: 'হ্যাশ Set/Map দিয়ে দ্রুত খোঁজা যায়।' },
      },
      {
        question: { en: 'What is the best mindset after reaching a working brute-force solution?', bn: 'সাধারণ কার্যকর সমাধান পাওয়ার পর পরবর্তী ধাপ কী হওয়া উচিত?' },
        options: {
          en: ['Test edge cases, then refactor for readability and better complexity', 'Stop immediately forever', 'Obfuscate names', 'Remove whitespace'],
          bn: ['এজ কেস যাচাই করে কোডের পঠনযোগ্যতা ও কমপ্লেক্সিটি উন্নত করা', 'কোড আর না দেখা', 'নাম দুর্বোধ্য করা', 'স্পেস মোছা'],
        },
        correctIndex: 0,
        explanation: { en: 'Make it work, make it right on edge cases, then optimize cleanly.', bn: 'আগে কাজ করান, এরপর সঠিকতা যাচাই করুন, তারপর অপ্টিমাইজ করুন।' },
      },
      {
        question: { en: 'Which step comes LAST in a systematic problem-solving workflow?', bn: 'সমস্যা সমাধানের প্রক্রিয়ায় সবশেষে কোন ধাপটি থাকে?' },
        options: {
          en: ['Verify with edge tests and review complexity', 'Read statement', 'Check input types', 'Think of examples'],
          bn: ['এজ-কেস টেস্ট চালিয়ে যাচাই ও কমপ্লেক্সিটি পর্যালোচনা করা', 'প্রশ্ন পড়া', 'ইনপুট টাইপ দেখা', 'উদাহরণ ভাবা'],
        },
        correctIndex: 0,
        explanation: { en: 'Verification and complexity review ensure constraints hold.', bn: 'সব টেস্ট ও কমপ্লেক্সিটি যাচাইয়ের মাধ্যমেই সমাধান সম্পূর্ণ হয়।' },
      },
    ],
    codeExams: [
      {
        id: 'err-problem-solving-exam-1',
        title: { en: 'Exam 1: Two-Sum Indices with Map', bn: 'পরীক্ষা ১: Map দিয়ে O(n) Two-Sum' },
        prompt: {
          en: 'Write findPairSumIndices(nums, target) using a Map to return [i, j] (i < j) adding to target, or null.',
          bn: 'Map ব্যবহার করে findPairSumIndices(nums, target) লিখুন যা যোগফল target হলে [i, j] রিটার্ন করবে, নাহলে null।',
        },
        functionName: 'findPairSumIndices',
        starterCode: `function findPairSumIndices(nums, target) {\n  // Use a Map of value -> index for O(n) lookup\n  \n}`,
        hint: { en: 'Check seen.has(target - nums[i]) before seen.set(nums[i], i).', bn: 'target - nums[i] ম্যাপে আছে কিনা দেখে না থাকলে seen.set(nums[i], i) রাখুন।' },
        visibleTests: [
          { id: 't1', args: [[2, 7, 11, 15], 9], expected: [0, 1] },
          { id: 't2', args: [[1, 2, 3], 10], expected: null },
        ],
        hiddenTests: [{ id: 't3', args: [[3, 2, 4], 6], expected: [1, 2] }],
      },
      {
        id: 'err-problem-solving-exam-2',
        title: { en: 'Exam 2: Frequency Deduplication Pipeline', bn: 'পরীক্ষা ২: পরিষ্কার ডেটা পাইপলাইন' },
        prompt: {
          en: 'Write normalizeUniqueWords(sentence) that trims, lowercases, splits whitespace, and returns unique words in order.',
          bn: 'normalizeUniqueWords(sentence) লিখুন যা বাক্যটিকে ছোট হাতের অক্ষরে ভেঙে ইউনিক শব্দগুলোর অ্যারে রিটার্ন করবে।',
        },
        functionName: 'normalizeUniqueWords',
        starterCode: `function normalizeUniqueWords(sentence) {\n  // Trim, lowercase, split by /\\s+/, and deduplicate with Set\n  \n}`,
        hint: { en: 'If (!sentence.trim()) return []; return Array.from(new Set(sentence.trim().toLowerCase().split(/\\s+/)));', bn: 'sentence.trim() খালি হলে [], নাহলে Array.from(new Set(...))।' },
        visibleTests: [
          { id: 't1', args: ['  JS   is FUN  and js is cool '], expected: ['js', 'is', 'fun', 'and', 'cool'] },
          { id: 't2', args: ['   '], expected: [] },
        ],
        hiddenTests: [{ id: 't3', args: ['Code code CODE'], expected: ['code'] }],
      },
    ],
    resources: [
      { title: { en: 'Google Search: Polya Problem Solving Steps in Programming', bn: 'Google: প্রোগ্রামিং সমস্যা সমাধানের ধাপসমূহ' }, source: 'Google Search', type: 'article', url: 'https://www.google.com/search?q=how+to+approach+coding+problem+solving+steps+javascript' },
      { title: { en: 'JavaScript.info: Data structures & Map/Set', bn: 'JavaScript.info: ডেটা স্ট্রাকচার' }, source: 'JavaScript.info', type: 'article', url: 'https://javascript.info/map-set' },
      { title: { en: 'YouTube: Problem Solving Mindset for JavaScript Developers', bn: 'YouTube: JavaScript প্রবলেম সলভিং কৌশল' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+problem+solving+approach+algorithms' },
    ],
  },
};
