export const DEBUGGING_LESSONS = {
  'err-syntax': {
    objectives: {
      en: [
        'Recognize SyntaxError caused by breaking JavaScript grammar rules before execution.',
        'Spot missing closing brackets, unclosed strings, invalid identifiers, and stray punctuation rapidly.',
        'Use editor red squiggles and error line pointers to fix parse failures cleanly.',
      ],
      bn: [
        'কোড শুরু হওয়ার আগেই ব্যাকরণ ভাঙার কারণে হওয়া SyntaxError চেনা।',
        'বন্ধনী না থাকা, কোটেশন খোলা রাখা বা অবৈধ চিহ্ন দ্রুত শনাক্ত করা।',
        'এডিটরের লাল দাগ ও লাইন নম্বর দেখে দ্রুত পার্সিং এরর সমাধান করা।',
      ],
    },
    concept: {
      en: 'A Syntax Error happens when source code violates the formal grammar of JavaScript, causing the parser to reject the program before a single line executes.',
      bn: 'কোড লেখার ব্যাকরণগত নিয়ম ভঙ্গ করলে Syntax Error হয়; এর ফলে JavaScript ইঞ্জিন একটি লাইনও রান করার আগেই প্রোগ্রামটি আটকে দেয়।',
    },
    explanation: {
      en: `Before running your program, the JavaScript engine first parses the entire file into an Abstract Syntax Tree (AST). If any character sequence breaks language grammar—such as an unclosed string ("Hello), a missing closing brace }, a comma instead of a semicolon inside a for loop header, or a reserved keyword used as a variable name—the parser halts immediately with a SyntaxError.

Because a SyntaxError aborts during parsing, NONE of the code in that script runs—not even valid console.log() lines placed above the broken line! This actually makes syntax errors the easiest bug category to notice, because the program refuses to start and highlights the offending line.

Note one subtle clue when reading SyntaxError line numbers: if you forget a closing brace } on line 12, the parser may not realize something is missing until it hits line 28 or the "Unexpected end of input" at the bottom of the file. Always trace matching pairs of (), [], {}, and quotes backward from the reported line.`,
      bn: `আপনার কোডের একটি লাইনও চালানোর আগে JavaScript ইঞ্জিন পুরো ফাইলটি পার্স করে দেখে ব্যাকরণ ঠিক আছে কিনা। যদি কোথাও কোটেশন খোলা থাকে ("Hello), বন্ধনী } বাদ পড়ে, অথবা সংরক্ষিত কীওয়ার্ডকে ভেরিয়েবল নাম হিসেবে ব্যবহার করা হয়—তবে পার্সার সাথে সাথেই SyntaxError দিয়ে থেমে যায়।

সিনট্যাক্স এররের কারণে পুরো ফাইলটিই রান করা বন্ধ হয়ে যায়—এমনকি এররের উপরের লাইনে লেখা নিখুঁত console.log()-ও চলবে না! তবে মজার বিষয় হলো, প্রোগ্রাম শুরুতেই আটকে যায় বলে সিনট্যাক্স এরর ধরা ও ঠিক করা তুলনামূলক সবচেয়ে সহজ।

একটি গুরুত্বপূর্ণ ডিবাগিং কৌশল মনে রাখুন: ধরুন ১২ নম্বর লাইনে আপনি } দিতে ভুলে গেছেন; পার্সার হয়তো ২৮ নম্বর লাইনে গিয়ে বা ফাইলের একদম শেষে "Unexpected end of input" এরর দেখাবে। তাই এরর লাইনের ঠিক ওপরে গিয়ে (), [], {} এবং কোটেশনের জোড়া মিলিয়ে দেখতে হয়।`,
    },
    keyPoints: {
      en: [
        'Parse-Time Failure: Zero lines execute in a file containing a SyntaxError.',
        'Balanced Pairs: Every (, [, {, ", \', and ` must have an identical matching closer.',
        'Unexpected End of Input: Almost always signals a missing closing } or ) earlier in the file.',
        'Strict Keywords: Cannot declare variables named class, return, switch, function, or let.',
      ],
      bn: [
        'রান হওয়ার আগেই থামে: ফাইলের কোথাও SyntaxError থাকলে পুরো ফাইলই চলে না।',
        'জোড়ায় জোড়ায় বন্ধনী: প্রতিটি (, [, {, ", \', ` চিহ্নের বিপরীতে সঠিক সমাপ্তি থাকতে হবে।',
        'Unexpected end of input: সাধারণত এর অর্থ ওপরে কোথাও } বা ) বন্ধ করতে ভুলে গেছেন।',
        'কীওয়ার্ড নিষেধ: class, return, if, function—এগুলো ভেরিয়েবলের নাম হতে পারে না।',
      ],
    },
    commonMistakes: {
      en: [
        'Leaving an unclosed string literal or mixing single and double quotes ("Hello\').',
        'Writing object properties with = instead of : ({ name = "Ali" }) or missing commas between properties.',
        'Writing a stray semicolon or missing condition parentheses in if condition { ... } instead of if (condition) { ... }.',
      ],
      bn: [
        'স্ট্রিংয়ের এক পাশে " ও অন্য পাশে \' দিয়ে বন্ধ করার চেষ্টা করা।',
        'অবজেক্টের ভেতর :-এর বদলে = লেখা অথবা প্রপার্টির মাঝে কমা (,) বাদ দেওয়া।',
        'if-এর শর্ত বন্ধনীতে না ঘিরে সরাসরি if x > 5 { ... } লেখা।',
      ],
    },
    realWorldUse: {
      en: 'Code editors (like the embedded Monaco Editor in JS Quest), linters, and build tools catch syntax errors instantaneously before deployment.',
      bn: 'মোনাকো এডিটর, লিন্টার এবং বিল্ড টুলগুলো কোড পাবলিশ করার আগেই তাৎক্ষণিকভাবে সিনট্যাক্স এরর ধরে দিয়ে বড় বিপর্যয় রোধ করে।',
    },
    syntax: `// SyntaxError example (unclosed string):
// console.log("Hello);
// Fixed:
console.log("Hello");`,
    examples: [
      {
        title: { en: 'Fixing Unbalanced Braces', bn: 'অসম্পূর্ণ কার্লি ব্রেস ঠিক করা' },
        code: `if (true) {
  console.log("Balanced braces");
}`,
        explanation: {
          en: 'Every opening { must have a matching closing }.',
          bn: 'প্রতিটি শুরু হওয়া {-এর বিপরীতে অবশ্যই একটি সমাপ্তি } থাকতে হবে।',
        },
      },
      {
        title: { en: 'Matching Quotes & Escaping Apostrophes', bn: 'কোটেশন ও অ্যাপোস্ট্রফি ঠিক রাখা' },
        code: `const msg1 = "It's a valid string";
const msg2 = 'She said "Keep learning"';
console.log(msg1, "|", msg2);`,
        explanation: {
          en: 'Wrap strings containing single apostrophes in double quotes (or vice versa) so quotes do not close prematurely.',
          bn: 'স্ট্রিংয়ের ভেতরে সিঙ্গেল কোট থাকলে বাইরে ডাবল কোট (অথবা ব্যাকস্ল্যাশ \\) দিলে কোটেশন ভেঙে সিনট্যাক্স এরর হয় না।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'Which line causes a SyntaxError before execution?', bn: 'কোন লাইনটি কোড চলার আগেই SyntaxError দেবে?' },
      code: `const a = 10;
const b = { x: 1 y: 2 };
console.log(a);`,
      options: ['Line 2 (missing comma between object properties)', 'Line 1', 'Line 3', 'None'],
      correctIndex: 0,
      explanation: {
        en: 'Object literal properties must be separated by a comma ({ x: 1, y: 2 }).',
        bn: 'অবজেক্টের দুটি প্রপার্টির মাঝে কমা (,) না থাকায় লাইন ২-এ SyntaxError হবে।',
      },
    },
    guidedPractice: {
      title: { en: 'Verify Balanced Syntax', bn: 'সঠিক সিনট্যাক্স যাচাই করুন' },
      instructions: {
        en: 'Inspect properly closed parentheses, quotes, and braces inside a clean function.',
        bn: 'একটি ফাংশনের ভেতর সঠিক বন্ধনী, কোটেশন ও কমা দিয়ে সিনট্যাক্স-মুক্ত কোড চালান।',
      },
      starterCode: `function greetUser(user) {\n  const info = { name: user.name, active: true };\n  return "Welcome, " + info.name;\n}\nconsole.log(greetUser({ name: "HaSaN" }));`,
      solutionHint: {
        en: 'Every (, {, and " matches cleanly, printing "Welcome, HaSaN".',
        bn: 'সব বন্ধনী ও কোটেশন সঠিকভাবে বন্ধ থাকায় "Welcome, HaSaN" প্রিন্ট হবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'When does a SyntaxError occur?',
          bn: 'SyntaxError কখন ঘটে?',
        },
        options: {
          en: ['Before execution, when code violates language grammar rules', 'Only after all loops finish', 'When dividing by 2', 'When console.log prints 0'],
          bn: ['কোড রান হওয়ার আগেই, যখন ভাষার ব্যাকরণ ভঙ্গ হয়', 'লুপ শেষ হওয়ার পর', '২ দিয়ে ভাগ করলে', '0 প্রিন্ট করলে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'The parser detects syntax errors before the code begins executing.',
          bn: 'কোড চালানোর আগেই পার্সার সিনট্যাক্স এরর ধরে ফেলে।',
        },
      },
    ],
  },

  'err-runtime': {
    objectives: {
      en: [
        'Recognize Runtime Errors (ReferenceError, TypeError, RangeError) that happen during execution.',
        'Understand why syntactically valid code can still crash partway through running.',
        'Prevent common runtime crashes using initialization checks, typeof guards, and optional chaining (?.).',
      ],
      bn: [
        'কোড চলার সময় ঘটা রানটাইম এরর (ReferenceError, TypeError, RangeError) চেনা।',
        'সিনট্যাক্স নিখুঁত থাকলেও কেন কোড চলার মাঝে ক্র্যাশ করতে পারে তা বোঝা।',
        'নাল চেক, typeof এবং অপশনাল চেইনিং (?.) দিয়ে রানটাইম ক্র্যাশ প্রতিরোধ করা।',
      ],
    },
    concept: {
      en: 'A Runtime Error (exception) occurs while a syntactically valid program is actively running and attempts an impossible operation—such as reading an undefined variable or calling a non-function.',
      bn: 'ব্যাকরণ ঠিক থাকার পরও কোড চলার সময় যখন কোনো অসম্ভব কাজ করতে বলা হয় (যেমন null-এর প্রপার্টি পড়া বা অঘোষিত ভেরিয়েবল খোঁজা), তখন রানটাইম এরর ঘটে।',
    },
    explanation: {
      en: `Unlike a SyntaxError, a file with a Runtime Error passes the parser and starts executing normally! Code above the failing line runs and prints as expected—until execution reaches the exact instruction that breaks at runtime.

The three most frequent runtime errors in JavaScript are:
1. ReferenceError: Trying to read a variable that was never declared or is out of scope (or accessed in the Temporal Dead Zone before let/const).
2. TypeError: Trying to perform an operation on the wrong type—most famously "Cannot read properties of null/undefined" (user.name when user is null) or "x is not a function" (calling a number or array as if it were a function).
3. RangeError: Passing a value outside an allowed numeric range, such as new Array(-5) or overflowing the call stack with infinite recursion.

Notice that dividing a number by 0 in JavaScript does NOT throw a runtime error—10 / 0 evaluates to Infinity (and 0 / 0 evaluates to NaN). Defensive checks like if (!user) return; and user?.name keep applications crash-free.`,
      bn: `SyntaxError-এর বিপরীতে রানটাইম এররযুক্ত কোড শুরুতে ঠিকঠাক চলতে থাকে—এররের আগের লাইনগুলো স্বাভাবিকভাবে কাজ করে, কিন্তু যে লাইনে অসম্ভব কাজটি ঘটে ঠিক সেখানে এসে প্রোগ্রাম থেমে যায় বা Exception ছুড়ে দেয়।

JavaScript-এ সবচেয়ে বেশি দেখা তিনটি রানটাইম এরর হলো:
১. ReferenceError: এমন কোনো ভেরিয়েবল ব্যবহার করা যা ডিক্লেয়ার করা হয়নি বা বর্তমান স্কোপে নেই (কিংবা let/const-এর আগে অ্যাক্সেস করা)।
২. TypeError: ভুল ডাটা টাইপের ওপর কাজ করা—যেমন user null হলে user.name পড়তে যাওয়া ("Cannot read properties of null"), অথবা কোনো সংখ্যাকে ফাংশনের মতো কল করা।
৩. RangeError: সীমার বাইরের মান দেওয়া (যেমন new Array(-1)) কিংবা বেস কেস ছাড়া অসীম রিকার্সনে কল স্ট্যাক ভরে যাওয়া।

মজার তথ্য: JavaScript-এ ১০-কে ০ দিয়ে ভাগ করলে এরর হয় না, বরং Infinity পাওয়া যায়। প্রোগ্রামকে ক্র্যাশমুক্ত রাখতে অপশনাল চেইনিং (?.) ও ইনপুট যাচাই করা সবচেয়ে ভালো উপায়।`,
    },
    keyPoints: {
      en: [
        'ReferenceError -> Missing Name: Check spelling, case sensitivity (userScore vs userscore), and variable scope.',
        'TypeError -> Wrong Type / Nullish Access: Guard with optional chaining (?.) or Array.isArray() before calling .map()/.length.',
        'Reassigning const -> TypeError: Changing a const binding at runtime throws TypeError: Assignment to constant variable.',
        'Partial Execution: Statements BEFORE the runtime error still run before the crash halts execution.',
      ],
      bn: [
        'ReferenceError মানে নাম পাওয়া যায়নি: বানান, ছোট-বড় হাতের অক্ষর এবং স্কোপ পরীক্ষা করুন।',
        'TypeError মানে ভুল টাইপ বা null অ্যাক্সেস: ডট ব্যবহারের আগে ?. বা Array.isArray() দিয়ে যাচাই করুন।',
        'const বদলানোও TypeError: রানটাইমে const ভেরিয়েবলে নতুন মান বসালে TypeError হয়।',
        'আংশিক চলা: এরর লাইনের আগের কোডগুলো কিন্তু ঠিকই রান হয়।',
      ],
    },
    commonMistakes: {
      en: [
        'Assuming data from an API or search (.find()) always exists and immediately reading result.title when .find() returned undefined.',
        'Calling a method on the wrong type, e.g., number.toUpperCase() or object.map(...).',
        'Misspelling a variable name by one letter or wrong capitalization.',
      ],
      bn: [
        '.find() কিছু না পেলে undefined দেয় তা ভুলে গিয়ে সরাসরি result.name পড়া।',
        'সংখ্যায় .toUpperCase() বা অবজেক্টে .map() কল করা।',
        'ভেরিয়েবলের নামের বানান বা camelCase-এ সামান্য ভুল করা।',
      ],
    },
    realWorldUse: {
      en: 'Production apps guard against null database records, missing network fields, and unexpected input types so users never see blank white screens.',
      bn: 'প্রোডাকশন অ্যাপে ডাটাবেস বা নেটওয়ার্ক থেকে আসা খালি/ভুল ডাটা যেন অ্যাপ ক্র্যাশ না ঘটায় সেজন্য রানটাইম গার্ড ব্যবহার করা হয়।',
    },
    syntax: `// TypeError example:
// const user = null;
// console.log(user.name); // TypeError: Cannot read properties of null`,
    examples: [
      {
        title: { en: 'Guarding Against TypeError', bn: 'TypeError প্রতিরোধ করা' },
        code: `const user = null;
console.log(user?.name ?? "Anonymous"); // "Anonymous"`,
        explanation: {
          en: 'Optional chaining (?.) and nullish coalescing (??) prevent runtime crashes on null values.',
          bn: '?. এবং ?? ব্যবহার করলে null মানের কারণে রানটাইম ক্র্যাশ হয় না।',
        },
      },
      {
        title: { en: 'Handling Empty .find() Results Safely', bn: '.find()-এর ফলাফল নিরাপদে হ্যান্ডল করা' },
        code: `const lessons = [{ id: 1, title: "Syntax" }];
const match = lessons.find((l) => l.id === 99);

if (match) {
  console.log(match.title);
} else {
  console.log("Lesson not found");
}`,
        explanation: {
          en: 'Checking if (match) ensures we never read .title on undefined when no element matches.',
          bn: 'খুঁজে না পেলে match-এর মান undefined হয়; তাই if (match) যাচাই করে TypeError এড়ানো হয়েছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does this code print before/if it stops?', bn: 'এই কোডের আচরণ কী হবে?' },
      code: `console.log("Step 1");
const x = 5;
// x = 10; // TypeError if uncommented!
console.log("Step 2:", x);`,
      options: ['Step 1 then Step 2: 5', 'SyntaxError on line 1', 'Nothing prints', 'ReferenceError'],
      correctIndex: 0,
      explanation: {
        en: 'With x = 10 commented out, both logs run; if uncommented, "Step 1" still prints before line 3 throws a TypeError.',
        bn: 'কমেন্ট করা থাকায় দুটি ধাপই চলবে; আর কমেন্ট তুললেও Step 1 প্রিন্ট হওয়ার পরই কেবল ৩ নম্বর লাইনে TypeError ঘটত।',
      },
    },
    guidedPractice: {
      title: { en: 'Prevent a Runtime TypeError', bn: 'রানটাইম TypeError প্রতিরোধ করুন' },
      instructions: {
        en: 'Use Array.isArray() inside safeFirst(input) so passing null or a number never crashes.',
        bn: 'safeFirst(input)-এ Array.isArray() ব্যবহার করে নিশ্চিত করুন যেন ভুল টাইপ দিলেও ক্র্যাশ না হয়।',
      },
      starterCode: `function safeFirst(input) {\n  if (!Array.isArray(input) || input.length === 0) return null;\n  return input[0];\n}\nconsole.log(safeFirst(null), safeFirst([10, 20]));`,
      solutionHint: {
        en: 'Returns null for null input and 10 for [10, 20] with zero crashes.',
        bn: 'null-এর জন্য null এবং [10, 20]-এর জন্য 10 রিটার্ন হবে কোনো ক্র্যাশ ছাড়াই।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which error is thrown when accessing a property on null or undefined?',
          bn: 'null বা undefined-এর প্রপার্টি পড়তে গেলে কোন এরর দেখা দেয়?',
        },
        options: {
          en: ['TypeError', 'SyntaxError', 'LogicError', 'EvalError'],
          bn: ['TypeError', 'SyntaxError', 'LogicError', 'EvalError'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Reading properties of null or undefined throws a TypeError at runtime.',
          bn: 'null বা undefined-এর ওপর প্রপার্টি অ্যাক্সেস করলে রানটাইমে TypeError হয়।',
        },
      },
    ],
  },

  'err-logic': {
    objectives: {
      en: [
        'Recognize Logic Errors—code that compiles and runs cleanly with zero exceptions, yet returns wrong results.',
        'Catch classic logic bugs: off-by-one loop bounds, operator precedence mistakes, and wrong initial values.',
        'Trace code step by step with concrete sample inputs to spot flawed assumptions.',
      ],
      bn: [
        'লজিক এরর চেনা—যখন কোড কোনো এরর ছাড়াই চলে যায়, কিন্তু ভুল উত্তর দেয়।',
        'Off-by-one লুপ সীমা, অপারেটরের ভুল ক্রম ও ভুল শুরুর মান (initializer) চিহ্নিত করা।',
        'নির্দিষ্ট উদাহরণ দিয়ে কোড ধাপে ধাপে ট্রেস করে যুক্তির ভুল খুঁজে বের করা।',
      ],
    },
    concept: {
      en: 'A Logic Error is a flaw in your algorithm or mathematical reasoning: JavaScript executes every instruction smoothly without throwing an exception, yet produces the wrong answer.',
      bn: 'লজিক এরর হলো অ্যালগরিদম বা যুক্তির ভুল—এখানে কোড কোনো এরর মেসেজ বা ক্র্যাশ ছাড়াই সম্পূর্ণ রান হয়, কিন্তু প্রত্যাশিত সঠিক ফলাফলের বদলে ভুল উত্তর আসে।',
    },
    explanation: {
      en: `Logic errors are the subtlest category of software bugs because JavaScript gives you zero automatic warning! Both syntax and runtime behavior look completely healthy to the engine—the computer simply did exactly what you told it to do, rather than what you meant to do.

Common culprits behind logic errors include:
• Off-by-one errors: Writing < instead of <= (or vice versa), or starting a loop at index 1 instead of 0.
• Wrong initializers: Initializing let max = 0; when finding the maximum of negative numbers [-9, -3, -7] returns 0 instead of -3!
• Precedence / Condition flaws: Writing 10 + 20 / 2 instead of (10 + 20) / 2, or checking n % 3 === 0 before n % 15 === 0 in FizzBuzz.

To eliminate logic errors, hand-trace small inputs on paper, inspect intermediate values with console.log, and test edge cases (empty arrays, negatives, zero, duplicates).`,
      bn: `সফটওয়্যার বাগের মধ্যে লজিক এররই সবচেয়ে সূক্ষ্ম ও কঠিন, কারণ এখানে JavaScript ইঞ্জিন আপনাকে কোনো সতর্কবার্তা বা লাল এরর মেসেজ দেখায় না! কম্পিউটারের চোখে কোডটি শতভাগ বৈধ—কম্পিউটার কেবল আপনি যা লিখেছেন ঠিক সেটাই করেছে, কিন্তু আপনার মাথার যুক্তিটিই ছিল ভুল।

লজিক এররের সবচেয়ে পরিচিত কারণগুলো হলো:
• Off-by-one ভুল: < এর জায়গায় <= লেখা, বা ০-এর বদলে ১ থেকে ইনডেক্স শুরু করা।
• ভুল শুরুর মান: ঋণাত্মক সংখ্যার ([-9, -3, -7]) সর্বোচ্চ মান বের করতে গিয়ে let max = 0 ধরা—যাতে উত্তর -3 না হয়ে ভুল করে 0 আসে!
• অগ্রাধিকার বা শর্তের ক্রম: গড় বের করতে 10 + 20 / 2 লেখা, বা FizzBuzz-এ ১৫ দিয়ে ভাগ যাচাই করার আগেই ৩-এর শর্ত লেখা।

লজিক এরর ধরার সেরা উপায় হলো ছোট ইনপুট দিয়ে হাতে-কলমে ধাপগুলো ট্রেস করা এবং শূন্য, খালি অ্যারে ও ঋণাত্মক সংখ্যার মতো এজ কেস দিয়ে পরীক্ষা করা।`,
    },
    keyPoints: {
      en: [
        'Silent Failure: No red exception appears—only testing against known expected outputs reveals the bug.',
        'Initialize from Data, Not 0: For min/max searches, initialize let best = arr[0]; (after checking arr.length > 0).',
        'Check Boundary Indices: Verify the very first iteration and very last iteration of every loop.',
        'Mutation vs. Copy Bugs: Sorting or reversing an input array directly can break caller expectations.',
      ],
      bn: [
        'নীরব ভুল: কোনো এরর থ্রো হয় না; কেবল প্রত্যাশিত উত্তরের সাথে মিলিয়ে দেখলেই ভুল ধরা পড়ে।',
        'শূন্য নয়, প্রথম উপাদান: max/min খুঁজতে let max = 0 না ধরে let max = arr[0] ধরুন।',
        'সীমান্ত যাচাই: প্রতিটি লুপের প্রথম ধাপ ও শেষ ধাপ ঠিকভাবে কাজ করছে কিনা পরীক্ষা করুন।',
        'রেফারেন্স পরিবর্তন: ফাংশনে আসা মূল অ্যারে .sort() বা .reverse() করে নষ্ট করলে লজিক বাগ হতে পারে।',
      ],
    },
    commonMistakes: {
      en: [
        'Using <= arr.length in a loop (tries to read arr[arr.length], adding undefined -> NaN!).',
        'Using = instead of === inside an if condition.',
        'Returning inside a loop on the very first iteration before checking all items (e.g., an else { return false; } inside a search loop!).',
      ],
      bn: [
        'লুপের ভেতর পুরো অ্যারে দেখার আগেই প্রথম ধাপের ভেতর else { return false; } লিখে ফেলা।',
        'লুপের শর্তে i <= arr.length লিখে শেষে undefined যোগ করে NaN পাওয়া।',
        'গড় বা শতাংশের সূত্রে সঠিক বন্ধনী () না দেওয়া।',
      ],
    },
    realWorldUse: {
      en: 'Financial rounding bugs, wrong discount stacking, misordered pricing tiers, and failing algorithmic test cases are almost always logic errors.',
      bn: 'বিলের হিসেবে ভুল ডিসকাউন্ট, গ্রেডিং সিস্টেমে ভুল শর্তের ক্রম এবং কোডিং টেস্ট কেস ফেল হওয়ার পেছনে প্রায় সবসময়ই লজিক এরর দায়ী থাকে।',
    },
    syntax: `// Logic bug: missing parentheses in average
const wrongAvg = 10 + 20 / 2;     // 20 (wrong!)
const rightAvg = (10 + 20) / 2;   // 15 (correct)`,
    examples: [
      {
        title: { en: 'Off-by-One Loop Bug', bn: 'অফ-বাই-ওয়ান লুপ বাগ' },
        code: `const arr = [10, 20, 30];
// Using <= arr.length reads undefined at index 3!
for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}`,
        explanation: {
          en: 'Using < arr.length instead of <= arr.length avoids reading past the end of the array.',
          bn: '<= না দিয়ে < arr.length দিলে অ্যারের শেষ সীমার বাইরে যাওয়া বন্ধ হয়।',
        },
      },
      {
        title: { en: 'Premature Return Inside a Search Loop', bn: 'লুপের প্রথম ধাপেই ভুল return বাগ' },
        code: `// Buggy version would return false on the first non-matching item!
function containsValue(arr, target) {
  for (const item of arr) {
    if (item === target) return true; // exit early ONLY when found
  }
  return false; // return false ONLY after checking ALL items
}
console.log(containsValue([4, 8, 12], 12)); // true`,
        explanation: {
          en: 'Returning false inside an else branch stops after checking only index 0! Put return false AFTER the loop finishes.',
          bn: 'লুপের ভেতর else দিয়ে return false লিখলে প্রথম উপাদান না মিললেই মিথ্যা বলবে; তাই return false সবসময় লুপের বাইরে রাখতে হয়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What logic bug output does this buggy code produce?', bn: 'এই ভুল লজিকের কোডটি কী আউটপুট দেবে?' },
      code: `function buggyMax(nums) {
  let max = 0;
  for (const n of nums) if (n > max) max = n;
  return max;
}
console.log(buggyMax([-8, -2, -5]));`,
      options: ['0 (wrong!)', '-2', '-8', 'undefined'],
      correctIndex: 0,
      explanation: {
        en: 'Because max starts at 0 and every negative number is less than 0, max stays 0 instead of -2!',
        bn: 'সব ঋণাত্মক সংখ্যাই 0-এর ছোট হওয়ায় সঠিক উত্তর -2 না হয়ে ভুলভাবে 0 প্রিন্ট হবে!',
      },
    },
    guidedPractice: {
      title: { en: 'Fix the Logic Error in containsEven', bn: 'containsEven-এর লজিক বাগ ঠিক করুন' },
      instructions: {
        en: 'Verify that return false sits AFTER the for...of loop so [1, 3, 4] correctly returns true.',
        bn: 'return false লুপের বাইরে রেখে পরীক্ষা করুন যে [1, 3, 4]-এর জন্য true আসে।',
      },
      starterCode: `function containsEven(nums) {\n  for (const n of nums) {\n    if (n % 2 === 0) return true;\n  }\n  return false;\n}\nconsole.log(containsEven([1, 3, 4]));`,
      solutionHint: {
        en: '1 and 3 are odd, then 4 is even so it returns true.',
        bn: '১ ও ৩ বিজোড় হলেও লুপ চালিয়ে ৪ পাওয়ায় ফলাফল true আসবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Why are logic errors often harder to notice than syntax errors?',
          bn: 'সিনট্যাক্স এররের চেয়ে লজিক এরর খুঁজে পাওয়া কেন তুলনামূলক কঠিন?',
        },
        options: {
          en: ['The program runs without crashing or throwing an error message', 'JavaScript deletes the file', 'Syntax errors happen only in JSON', 'Logic errors never affect output'],
          bn: ['প্রোগ্রাম কোনো এরর বা ক্র্যাশ ছাড়াই চলে যায়', 'ফাইল মুছে যায়', 'সিনট্যাক্স এরর শুধু JSON-এ হয়', 'লজিক এরর আউটপুটে প্রভাব ফেলে না'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Logic errors produce no automatic error alert—only automated tests and careful checks reveal the wrong output.',
          bn: 'লজিক এররে কোনো এরর মেসেজ আসে না; কেবল টেস্ট কেস ও যাচাইয়ের মাধ্যমেই ভুল ফলাফল ধরা যায়।',
        },
      },
    ],
  },

  'err-console-logging': {
    objectives: {
      en: [
        'Use strategic console.log({ variable }) checkpoints to inspect state mid-execution.',
        'Trace loop iterations, conditional branches, and function inputs with labeled output.',
        'Use specialized helpers like console.table() for inspecting arrays of objects cleanly.',
      ],
      bn: [
        'কোডের মাঝপথে ভেরিয়েবলের অবস্থা দেখতে console.log({ variable }) ব্যবহার করা।',
        'লেবেলসহ লগ দিয়ে লুপ, ব্রাঞ্চ ও ফাংশনের ইনপুট-আউটপুট ট্রেস করা।',
        'অ্যারে বা অবজেক্ট পরিষ্কারভাবে দেখতে console.table()-এর ধারণা জানা।',
      ],
    },
    concept: {
      en: 'Console Logging is the fastest diagnostic technique to observe live variable values, execution order, and loop progress while code runs.',
      bn: 'কনসোল লগিং হলো কোড চলার সময় কোন লাইনে কোন ভেরিয়েবলের মান কী আছে এবং কোড কোন পথে এগোচ্ছে তা তাৎক্ষণিকভাবে দেখার সবচেয়ে দ্রুত উপায়।',
    },
    explanation: {
      en: `When a function produces unexpected results, guessing blindly wastes time. Strategic console.log() statements act like X-ray vision inside running code: you inspect the actual data at entry, mid-loop, and right before return to pinpoint the exact line where reality diverges from expectation.

A pro habit is wrapping variables in curly braces: console.log({ i, currentVal, total }). Because of ES6 property shorthand, JavaScript prints the variable names alongside their values, so you never mix up three unlabeled numbers! For arrays of objects, console.table(users) renders a neat grid in browser DevTools.

Keep two precautions in mind: first, if you log a mutable object or array in a browser console, expand it immediately or log a shallow copy ({ ...obj } / [...arr]), because DevTools evaluates live object references lazily when clicked. Second, always clean up temporary debug logs once your fix is verified.`,
      bn: `কোড প্রত্যাশিত ফলাফল না দিলে অনুমান করে কোড বদলানোর চেয়ে console.log() দিয়ে আসল মান দেখা অনেক বেশি কার্যকর। ফাংশনের শুরুতে, লুপের ভেতরে এবং return-এর ঠিক আগে লগ বসিয়ে সহজেই ধরা যায় ঠিক কোন লাইন থেকে ডাটা ভুল হতে শুরু করেছে।

একটি চমৎকার কৌশল হলো ভেরিয়েবলকে কার্লি ব্রেসে মোড়ানো: console.log({ i, current, total })। এতে মানের সাথে ভেরিয়েবলের নামও প্রিন্ট হয়, ফলে শুধু সংখ্যা দেখে বিভ্রান্ত হতে হয় না! আর একাধিক অবজেক্টের তালিকা সুন্দর টেবিল আকারে দেখতে ব্রাউজার DevTools-এ console.table() ব্যবহার করা যায়।

দুটি সতর্কতা: (১) ব্রাউজার কনসোলে বড় অবজেক্ট/অ্যারে পরে ক্লিক করে খুললে অনেক সময় সর্বশেষ পরিবর্তিত মান দেখায়, তাই আসল স্ন্যাপশট দেখতে [...arr] বা JSON.stringify(obj) লগ করা ভালো; (২) বাগ ঠিক হয়ে গেলে অপ্রয়োজনীয় ডিবাগ লগগুলো মুছে ফেলুন।`,
    },
    keyPoints: {
      en: [
        'Label Every Log: Use console.log({ x, y }) or console.log("After filter:", items).',
        'Binary Search Debugging: Place one log halfway through a buggy function to immediately narrow down which half failed.',
        'Snapshot Mutating Objects: Log JSON.stringify(obj) or [...arr] so later mutations do not alter your view of earlier steps.',
        'Clean Up Afterward: Remove noisy temporary console.log lines after fixing the bug.',
      ],
      bn: [
        'সবসময় লেবেল দিন: শুধু সংখ্যা না লিখে console.log({ x, y }) লিখুন।',
        'মাঝপথে পরীক্ষা: বড় ফাংশনের মাঝখানে একটি লগ দিলে বোঝা যায় ভুলটা প্রথম অর্ধেকে নাকি দ্বিতীয় অর্ধেকে।',
        'স্ন্যাপশট লগ: পরিবর্তনশীল অ্যারে বা অবজেক্টের স্ন্যাপশট দেখতে [...arr] বা JSON.stringify() ব্যবহার করুন।',
        'কাজ শেষে পরিষ্কার: বাগ সমাধান হলে অপ্রয়োজনীয় লগ সরিয়ে ফেলুন।',
      ],
    },
    commonMistakes: {
      en: [
        'Logging ten unlabeled numbers like console.log(a); console.log(b); and losing track of which line printed which value.',
        'Logging an array or object in DevTools, mutating it on the next line, and being misled when clicking the expanded preview shows the mutated state.',
        'Leaving console.log inside tight 100,000-iteration loops, severely slowing down execution.',
      ],
      bn: [
        'লেবেল ছাড়াই অনেকগুলো ভেরিয়েবল লগ করে কোনটি কার মান তা গুলিয়ে ফেলা।',
        'অ্যারে লগ করার পরের লাইনে সেটি বদলে ফেলায় ডিবাগিংয়ে বিভ্রান্ত হওয়া।',
        'বড় লুপের ভেতরে অপ্রয়োজনীয় লগ রেখে প্রোগ্রাম ধীর করে ফেলা।',
      ],
    },
    realWorldUse: {
      en: 'Tracing API payloads, verifying loop states in problem solving, and auditing conditional branches during rapid development.',
      bn: 'API থেকে আসা ডাটা যাচাই, লুপের প্রতিটি ধাপ ট্রেস করা এবং দ্রুত বাগ ধরতে কনসোল লগিং প্রতিনিয়ত ব্যবহৃত হয়।',
    },
    syntax: `let sum = 0;
for (let i = 1; i <= 3; i++) {
  sum += i;
  console.log({ step: i, sum });
}`,
    examples: [
      {
        title: { en: 'Verifying Branch Entry', bn: 'কোন ব্রাঞ্চ চলছে তা যাচাই' },
        code: `function discount(total) {
  console.log("Checking discount for:", total);
  return total >= 100 ? total * 0.9 : total;
}
console.log(discount(120));`,
        explanation: {
          en: 'Logging inputs at function entry immediately reveals whether the caller passed unexpected types or values.',
          bn: 'ফাংশনের শুরুতে ইনপুট লগ করলে ভুল টাইপ বা মান পাঠানো হয়েছে কিনা দ্রুত ধরা পড়ে।',
        },
      },
      {
        title: { en: 'Tracing Loop Accumulator Step by Step', bn: 'ধাপে ধাপে লুপের পরিবর্তন লগ করা' },
        code: `const prices = [15, 25, 10];
let total = 0;
for (let i = 0; i < prices.length; i++) {
  total += prices[i];
  console.log({ index: i, added: prices[i], runningTotal: total });
}`,
        explanation: {
          en: 'Labeled object logging shows exact index, item value, and running total on every pass.',
          bn: 'অবজেক্ট আকারে লগ করায় প্রতি ধাপের ইনডেক্স, বর্তমান দাম ও চলমান যোগফল একসাথে স্পষ্ট দেখা যায়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does console.log({ a, b }) display when a = 4 and b = 9?', bn: 'a = 4 ও b = 9 হলে console.log({ a, b }) কী দেখাবে?' },
      code: `const a = 4;
const b = 9;
console.log({ a, b });`,
      options: ['{ a: 4, b: 9 }', '4 9', 'a b', 'SyntaxError'],
      correctIndex: 0,
      explanation: {
        en: 'Shorthand { a, b } creates an object with keys "a" and "b", printing { a: 4, b: 9 }.',
        bn: 'শর্টহ্যান্ড { a, b } অবজেক্ট তৈরি করে কী-সহ মান দেখায়: { a: 4, b: 9 }।',
      },
    },
    guidedPractice: {
      title: { en: 'Trace a Buggy Average Function', bn: 'লগ দিয়ে গড় হিসাব ট্রেস করুন' },
      instructions: {
        en: 'Add a labeled console.log({ sum, count: nums.length }) right before the return statement.',
        bn: 'return-এর আগে console.log({ sum, count: nums.length }) দিয়ে মধ্যবর্তী মান পরীক্ষা করুন।',
      },
      starterCode: `function average(nums) {\n  let sum = 0;\n  for (const n of nums) sum += n;\n  console.log({ sum, count: nums.length });\n  return sum / nums.length;\n}\nconsole.log("Average:", average([10, 20, 30]));`,
      solutionHint: {
        en: 'Logs { sum: 60, count: 3 } and returns 20.',
        bn: 'প্রথমে { sum: 60, count: 3 } এবং পরে Average: 20 প্রিন্ট হবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What is a helpful trick to print both a variable’s name and its value in console.log?',
          bn: 'console.log-এ ভেরিয়েবলের নাম ও মান একসাথে প্রিন্ট করার সহজ কৌশল কোনটি?',
        },
        options: {
          en: ['console.log({ score })', 'console.log(score + "")', 'console.log(typeof score)', 'console.clear()'],
          bn: ['console.log({ score })', 'console.log(score + "")', 'console.log(typeof score)', 'console.clear()'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Shorthand object syntax { score } prints { score: value }, labeling the value clearly.',
          bn: '{ score } অবজেক্ট শর্টহ্যান্ড ব্যবহার করলে নামসহ মান প্রদর্শিত হয়।',
        },
      },
    ],
  },

  'err-reading-messages': {
    objectives: {
      en: [
        'Extract the three vital clues from any JavaScript error: Error Name/Type, Message, and Stack Trace.',
        'Read a stack trace from top (where the failure happened) downward (the chain of callers).',
        'Translate cryptic error messages into concrete root causes and fixes.',
      ],
      bn: [
        'যেকোনো এরর মেসেজের ৩টি মূল তথ্য (Error Type, Message ও Stack Trace) আলাদা করতে শেখা।',
        'স্ট্যাক ট্রেস ওপর থেকে নিচে পড়ে ফাংশন কলের উৎস খুঁজে বের করা।',
        'পরিচিত এরর মেসেজের অর্থ বুঝে দ্রুত সমাধান বের করা।',
      ],
    },
    concept: {
      en: 'Reading Error Messages effectively means decoding the error name, descriptive message, and stack trace line numbers to jump straight to the root cause.',
      bn: 'এরর মেসেজ পড়া মানে এররের ধরন, মূল বার্তা এবং স্ট্যাক ট্রেসের ফাইল ও লাইন নম্বর বিশ্লেষণ করে ঠিক কোথায় ও কেন সমস্যা হয়েছে তা শনাক্ত করা।',
    },
    explanation: {
      en: `Instead of fearing red error text, treat every error message as a detailed detective report written by the JavaScript engine. Every standard error contains three sections:
1. Error Name: Tells you the category (SyntaxError, ReferenceError, TypeError, RangeError).
2. Error Message: Explains specifically what went wrong—for example, "Cannot read properties of undefined (reading 'length')" tells you that right before .length, the expression evaluated to undefined!
3. Stack Trace: Lists the exact file, function name, line number, and column number where the error occurred at the very top, followed below by each caller function that led there.

When debugging a long stack trace, scan downward from the top until you recognize YOUR own function/file name (skipping internal library frames if present). Look at the exact column number too—on a line like a.b.c(), the column tells you whether a or b was undefined!`,
      bn: `কনসোলের লাল এরর দেখে ভয় না পেয়ে সেটিকে JavaScript ইঞ্জিনের দেওয়া একটি নিখুঁত গোয়েন্দা রিপোর্ট হিসেবে দেখুন। প্রতিটি এররের তিনটি অংশ থাকে:
১. Error Name: এররের ধরন বলে দেয় (SyntaxError, ReferenceError, TypeError, RangeError)।
২. Error Message: ঠিক কী ঘটেছে তা বর্ণনা করে—যেমন "Cannot read properties of undefined (reading 'length')" মানে .length-এর বাম পাশের মানটি ছিল undefined!
৩. Stack Trace: একদম ওপরের লাইনে ঠিক কোন ফাইলের কোন ফাংশনের কত নম্বর লাইন ও কলামে এররটি হয়েছে তা লেখা থাকে, এবং নিচের লাইনগুলোতে দেখা যায় কোন কোন ফাংশন সেটিকে কল করেছিল।

লম্বা স্ট্যাক ট্রেস পড়ার সময় ওপর থেকে নিচে নামুন এবং যেখানে আপনার নিজের লেখা ফাংশনের নাম ও লাইন নম্বর আছে সেখানে চলে যান। কলম নম্বর (line:col) দেখলে এক লাইনের ভেতরে ঠিক কোন ডট (.) চিহ্নে এরর হয়েছে তাও বোঝা যায়।`,
    },
    keyPoints: {
      en: [
        'Read Top-Down: The top frame of a stack trace is where the error blew up; frames below are the callers.',
        'Decode "Cannot read properties of X (reading \'y\')": The thing BEFORE .y evaluated to X (null or undefined).',
        'Decode "X is not a function": You wrote X() when X is actually undefined, a number, string, or object.',
        'Error Instance Fields: Programmatically, caught errors expose err.name, err.message, and err.stack.',
      ],
      bn: [
        'ওপর থেকে নিচে পড়ুন: স্ট্যাক ট্রেসের প্রথম লাইনেই মূল ব্যর্থতার স্থান থাকে, নিচে থাকে কলার ফাংশনগুলো।',
        '"reading \'y\'": এর অর্থ .y-এর ঠিক আগের অংশটি ছিল null বা undefined।',
        '"X is not a function": আপনি X() কল করেছেন কিন্তু X আসলে ফাংশন নয় (হয়তো undefined বা অবজেক্ট)।',
        'Error অবজেক্ট: try/catch-এ পাওয়া err-এর ভেতর err.name, err.message ও err.stack পাওয়া যায়।',
      ],
    },
    commonMistakes: {
      en: [
        'Ignoring the error message and blindly changing random lines of code.',
        'Looking only at the bottom of the stack trace instead of the top frame in your own code.',
        'Reading "reading \'map\'" and thinking .map itself is broken—when actually the variable before .map() was not an Array!',
      ],
      bn: [
        'এরর মেসেজ ও লাইন নম্বর না পড়েই আন্দাজে কোড পরিবর্তন করা।',
        'স্ট্যাক ট্রেসের নিচের দিকে তাকানো, যখন আসল এরর ওপরের লাইনে থাকে।',
        '"items.map is not a function" দেখে .map-এর দোষ ভাবা—আসলে items-ই অ্যারে ছিল না!',
      ],
    },
    realWorldUse: {
      en: 'Diagnosing production bug reports, reading browser DevTools/Node.js logs, and writing clear custom error messages for teammates.',
      bn: 'প্রোডাকশন সার্ভারের লগ বিশ্লেষণ, ব্রাউজার DevTools থেকে দ্রুত বাগ শনাক্ত করা এবং পরিষ্কার কাস্টম এরর মেসেজ তৈরিতে এটি অপরিহার্য।',
    },
    syntax: `// Example Error Object inspection:
try {
  unknownFn();
} catch (err) {
  console.log(err.name);    // "ReferenceError"
  console.log(err.message); // "unknownFn is not defined"
}`,
    examples: [
      {
        title: { en: 'Inspecting Error Properties', bn: 'Error অবজেক্টের প্রপার্টি পড়া' },
        code: `const err = new TypeError("Expected an array");
console.log(err.name + ": " + err.message);`,
        explanation: {
          en: 'Every standard Error instance exposes .name, .message, and .stack.',
          bn: 'প্রতিটি Error অবজেক্টে .name, .message ও .stack থাকে।',
        },
      },
      {
        title: { en: 'Interpreting a Stack Trace Call Chain', bn: 'স্ট্যাক ট্রেস কল চেইন বোঝা' },
        code: `function inner(obj) {
  return obj.value; // fails here if obj is undefined
}
function outer() {
  return inner(undefined);
}
try {
  outer();
} catch (err) {
  console.log(err.name, "->", err.message);
}`,
        explanation: {
          en: 'The stack trace lists inner() at the top (where obj.value failed) and outer() beneath it (who passed undefined).',
          bn: 'স্ট্যাক ট্রেসের ওপরে থাকবে inner (যেখানে ব্যর্থ হয়েছে) এবং তার নিচে থাকবে outer (যেখান থেকে ভুল মান পাঠানো হয়েছে)।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'If "user.profile.name" throws "Cannot read properties of undefined (reading \'name\')", what is undefined?', bn: '"Cannot read properties of undefined (reading \'name\')" এররে কোন অংশটি undefined?' },
      code: `// Error on: console.log(user.profile.name);
// TypeError: Cannot read properties of undefined (reading 'name')`,
      options: ['user.profile', 'name', 'console.log', 'user itself'],
      correctIndex: 0,
      explanation: {
        en: 'Because the engine was trying to read .name and hit undefined, the expression right before .name (user.profile) is undefined!',
        bn: '.name পড়তে গিয়ে undefined পাওয়া গেছে, অর্থাৎ .name-এর ঠিক আগের অংশ user.profile ছিল undefined।',
      },
    },
    guidedPractice: {
      title: { en: 'Throw & Inspect Informative Errors', bn: 'তথ্যবহুল এরর মেসেজ তৈরি ও পরীক্ষা' },
      instructions: {
        en: 'Validate input in parsePercent(val) and inspect err.name and err.message in catch.',
        bn: 'ভুল ইনপুটে অর্থবহ Error থ্রো করুন এবং catch-এ err.name ও err.message প্রিন্ট করে দেখুন।',
      },
      starterCode: `function parsePercent(val) {\n  if (typeof val !== "number") {\n    throw new TypeError("Expected a number, received " + typeof val);\n  }\n  return val + "%";\n}\ntry {\n  console.log(parsePercent("abc"));\n} catch (err) {\n  console.log(err.name + ":", err.message);\n}`,
      solutionHint: {
        en: 'Logs "TypeError: Expected a number, received string".',
        bn: '"TypeError: Expected a number, received string" প্রিন্ট হবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What does a stack trace tell you?',
          bn: 'স্ট্যাক ট্রেস (Stack Trace) থেকে কী জানা যায়?',
        },
        options: {
          en: ['The sequence of function calls and line numbers leading to the error', 'The user’s password', 'Total disk storage', 'CSS font sizes'],
          bn: ['এররের আগে কোন কোন ফাংশন কোন লাইন থেকে কল হয়েছিল তার ক্রম', 'ব্যবহারকারীর পাসওয়ার্ড', 'মোট ডিস্ক স্পেস', 'CSS ফন্ট সাইজ'],
        },
        correctIndex: 0,
        explanation: {
          en: 'The stack trace records the active call stack frames and line numbers at the moment the error occurred.',
          bn: 'স্ট্যাক ট্রেস এরর ঘটার মুহূর্তের ফাংশন কল ক্রম ও লাইন নম্বর দেখায়।',
        },
      },
    ],
  },

  'err-debugger-breakpoints': {
    objectives: {
      en: [
        'Pause running JavaScript on any line using DevTools breakpoints or the debugger; statement.',
        'Control execution step-by-step with Resume, Step Over, Step Into, and Step Out.',
        'Inspect live Call Stack frames, Scope variables, and Watch expressions while paused.',
      ],
      bn: [
        'ব্রাউজার DevTools ব্রেকপয়েন্ট বা debugger; স্টেটমেন্ট দিয়ে কোড নির্দিষ্ট লাইনে থামানো।',
        'Resume, Step Over, Step Into ও Step Out দিয়ে লাইন-বাই-লাইন কোড চালানো।',
        'কোড থামানো অবস্থায় Call Stack, Scope ভেরিয়েবল ও Watch এক্সপ্রেশন দেখা।',
      ],
    },
    concept: {
      en: 'Breakpoints freeze program execution at a chosen line so you can examine every live variable, call stack frame, and branch decision interactively.',
      bn: 'ব্রেকপয়েন্ট হলো কোডের একটি নির্দিষ্ট লাইনে প্রোগ্রামকে থামিয়ে দেওয়ার ব্যবস্থা, যাতে লাইভ অবস্থায় সব ভেরিয়েবল, কল স্ট্যাক ও লুপের ধাপ পরীক্ষা করা যায়।',
    },
    explanation: {
      en: `While console.log() shows static snapshots printed to text, an interactive debugger lets you freeze time inside your running program. By clicking a line gutter in browser DevTools (Sources tab) or writing the debugger; keyword in your code (when DevTools is open), execution pauses right at that line.

Once paused, four stepping controls give you surgical precision:
• Step Over (F10): Executes the current line as one step (without diving inside any function called on that line) and stops at the next line.
• Step Into (F11): Enters inside the function being called on the current line so you can trace it line by line.
• Step Out (Shift+F11): Finishes the rest of the current function and pauses back in the caller.
• Resume (F8): Continues normal execution until the next breakpoint.

For bugs inside a 1,000-iteration loop, right-click a line in DevTools and set a Conditional Breakpoint (e.g., i === 499) so the debugger pauses ONLY on the exact failing iteration.`,
      bn: `console.log() কেবল টেক্সট আকারে তথ্য দেখায়, কিন্তু ইন্টারেক্টিভ ডিবাগার চলমান প্রোগ্রামকে নির্দিষ্ট মুহূর্তে থামিয়ে ভেতরের সবকিছু দেখার সুযোগ দেয়। ব্রাউজার DevTools-এর Sources ট্যাবে লাইন নম্বরে ক্লিক করে বা কোডে debugger; লিখে (DevTools খোলা থাকা অবস্থায়) প্রোগ্রাম পজ করা যায়।

প্রোগ্রাম পজ হওয়ার পর চারটি প্রধান কন্ট্রোল ব্যবহার করা হয়:
• Step Over: বর্তমান লাইনটি চালিয়ে সরাসরি পরের লাইনে যায় (কোনো ফাংশন কল থাকলেও ভেতরে ঢোকে না)।
• Step Into: বর্তমান লাইনে কল করা ফাংশনটির ভেতরে ঢুকে লাইন-বাই-লাইন দেখে।
• Step Out: বর্তমান ফাংশনের বাকি অংশ শেষ করে সরাসরি কলার ফাংশনে ফিরে আসে।
• Resume: পরবর্তী ব্রেকপয়েন্ট না পাওয়া পর্যন্ত স্বাভাবিকভাবে চলতে থাকে।

হাজার ধাপের লুপের মধ্যে যদি কেবল ৪৯৯ নম্বর ধাপে বাগ ঘটে, তবে DevTools-এ লাইনের ওপর রাইট-ক্লিক করে Conditional Breakpoint (যেমন i === 499) বসিয়ে ঠিক সেই ধাপেই থামানো যায়।`,
    },
    keyPoints: {
      en: [
        'debugger; Statement: Acts as a programmatic breakpoint—ignored completely if DevTools is closed.',
        'Step Over vs. Step Into: Use Step Over to skip trusted helpers; use Step Into to inspect suspicious functions.',
        'Conditional Breakpoints: Pause inside large loops only when a condition like user === null is true.',
        'Pause on Exceptions: Enable "Pause on caught/uncaught exceptions" in DevTools to freeze right when an error throws.',
      ],
      bn: [
        'debugger; স্টেটমেন্ট: কোডেই ব্রেকপয়েন্ট বসানোর কীওয়ার্ড (DevTools বন্ধ থাকলে এটি কিছু করে না)।',
        'Step Over বনাম Step Into: বিশ্বস্ত লাইন এড়িয়ে পরের লাইনে যেতে Step Over, আর ফাংশনের ভেতর ঢুকতে Step Into।',
        'কন্ডিশনাল ব্রেকপয়েন্ট: বড় লুপে নির্দিষ্ট শর্ত (যেমন i === 50) সত্য হলেই কেবল থামানো যায়।',
        'Scope ও Watch প্যানেল: থামানো অবস্থায় যেকোনো ভেরিয়েবলের মান লাইভ দেখা ও পরিবর্তন করা যায়।',
      ],
    },
    commonMistakes: {
      en: [
        'Leaving stray debugger; statements committed in production code (if someone opens DevTools, their browser freezes!).',
        'Stepping Into built-in browser/library internals repeatedly instead of using Step Out to return to your own code.',
        'Expecting debugger; to pause when browser Developer Tools are closed.',
      ],
      bn: [
        'ডিবাগিং শেষে কোড থেকে debugger; লাইনটি মুছতে ভুলে যাওয়া।',
        'ভুলে বড় লাইব্রেরি ফাংশনের ভেতর Step Into করে হারিয়ে যাওয়া (তখন Step Out ব্যবহার করুন)।',
        'DevTools বন্ধ রেখেই debugger; কাজ করবে আশা করা।',
      ],
    },
    realWorldUse: {
      en: 'Debugging tricky recursion, async UI state updates, and elusive edge-case mutations inside complex algorithms.',
      bn: 'জটিল রিকার্সন, অ্যাসিনক্রোনাস স্টেট পরিবর্তন এবং সূক্ষ্ম অ্যালগরিদম বাগ লাইন-বাই-লাইন খুঁজে বের করতে ডিবাগার ব্যবহৃত হয়।',
    },
    syntax: `function computeTotal(items) {
  let total = 0;
  // debugger; // pauses when DevTools is open
  for (const x of items) total += x;
  return total;
}`,
    examples: [
      {
        title: { en: 'Conditional Debugging Concept', bn: 'শর্তসাপেক্ষ ডিবাগিং' },
        code: `function processIndex(i) {
  if (i === 5) {
    // Place breakpoint here to inspect rare edge case i === 5
    return "edge";
  }
  return "normal";
}`,
        explanation: {
          en: 'Conditional breakpoints pause only when a specific bug condition holds, saving time in long loops.',
          bn: 'বড় লুপে কেবল নির্দিষ্ট শর্তে থামতে কন্ডিশনাল ব্রেকপয়েন্ট ব্যবহার করা হয়।',
        },
      },
      {
        title: { en: 'Tracing Function Stepping Flow', bn: 'Step Into বনাম Step Over প্রবাহ' },
        code: `function double(x) {
  return x * 2; // Step Into enters here
}
function run() {
  const a = 5;
  const b = double(a); // Step Over runs double(a) and lands on next line
  console.log(b);
}
run();`,
        explanation: {
          en: 'On const b = double(a), Step Into jumps into double(x), whereas Step Over computes b = 10 and lands directly on console.log(b).',
          bn: 'double(a) লাইনে Step Into দিলে double-এর ভেতরে ঢুকবে, আর Step Over দিলে সরাসরি পরের লাইনে চলে আসবে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'If paused on "const b = double(a);" and you click Step Over, where does the debugger pause next?', bn: '"const b = double(a);" লাইনে থেমে Step Over চাপলে পরবর্তীতে কোথায় থামবে?' },
      code: `function double(x) { return x * 2; }
const a = 5;
const b = double(a); // <-- paused here
console.log(b);`,
      options: ['console.log(b);', 'return x * 2;', 'const a = 5;', 'It exits the file'],
      correctIndex: 0,
      explanation: {
        en: 'Step Over executes double(a) without entering it and pauses on the following line: console.log(b);.',
        bn: 'Step Over ফাংশনের ভেতরে না ঢুকে কাজটি সম্পন্ন করে সরাসরি পরের লাইন console.log(b);-এ থামে।',
      },
    },
    guidedPractice: {
      title: { en: 'Simulate Step-by-Step Inspection', bn: 'ধাপে ধাপে স্টেট পর্যবেক্ষণ' },
      instructions: {
        en: 'Trace the running variables inside this loop to see what Watch expressions would show at each step.',
        bn: 'লুপের প্রতি ধাপে ভেরিয়েবলের পরিবর্তন লক্ষ্য করুন যেমনটি ডিবাগারের Watch প্যানেলে দেখা যায়।',
      },
      starterCode: `let acc = 1;\nfor (let i = 1; i <= 4; i++) {\n  acc *= i;\n  // Watch: { i, acc }\n  console.log("Watch:", { i, acc });\n}`,
      solutionHint: {
        en: 'Watch shows {1, 1}, {2, 2}, {3, 6}, {4, 24}.',
        bn: 'প্রতি ধাপে যথাক্রমে {1,1}, {2,2}, {3,6}, {4,24} দেখাবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What does "Step Into" do in a debugger?',
          bn: 'ডিবাগারে "Step Into" বাটন কী কাজ করে?',
        },
        options: {
          en: ['Moves execution inside the function being called on the current line', 'Deletes all breakpoints', 'Restarts the browser', 'Ignores all errors'],
          bn: ['বর্তমান লাইনে কল হওয়া ফাংশনের ভেতরে প্রবেশ করে', 'সব ব্রেকপয়েন্ট মুছে দেয়', 'ব্রাউজার রিস্টার্ট করে', 'সব এরর এড়িয়ে যায়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Step Into enters the invoked function so you can trace its lines one by one.',
          bn: 'Step Into কল করা ফাংশনের ভেতরে ঢুকে লাইন বাই লাইন দেখার সুযোগ দেয়।',
        },
      },
    ],
  },

  'err-try-catch': {
    objectives: {
      en: [
        'Handle recoverable runtime errors gracefully using try...catch without crashing the app.',
        'Throw meaningful custom errors intentionally using throw new Error(...) when contracts are violated.',
        'Avoid empty catch blocks that silently swallow genuine bugs.',
      ],
      bn: [
        'অ্যাপ ক্র্যাশ না করে try...catch দিয়ে রানটাইম এরর নিরাপদভাবে সামলানো।',
        'শর্ত ভঙ্গ হলে throw new Error(...) দিয়ে স্পষ্ট কাস্টম এরর তৈরি করা।',
        'খালি catch ব্লক লিখে আসল বাগ লুকিয়ে ফেলার ভুল এড়ানো।',
      ],
    },
    concept: {
      en: 'A try...catch statement isolates code that might throw an exception at runtime, letting your program recover cleanly instead of terminating unexpectedly.',
      bn: 'try...catch স্টেটমেন্ট সম্ভাব্য ঝুঁকিপূর্ণ কোডকে আলাদা ব্লকে চালিয়ে কোনো এরর ঘটলে পুরো প্রোগ্রাম বন্ধ না করে নিরাপদ বিকল্প পথে সমাধান দেয়।',
    },
    explanation: {
      en: `Some operations depend on external data outside your direct control—parsing user-uploaded JSON, reading browser storage when full, or awaiting a flaky network request. Wrapping such operations in try { ... } catch (error) { ... } lets you intercept any thrown exception and recover cleanly (for example, showing a helpful message or returning a fallback value).

The moment any statement inside try throws an error (either from JavaScript itself or your own throw new Error("...")), execution immediately aborts the remaining lines of try and jumps straight to catch (error). Notice that try...catch only catches synchronous exceptions inside try (or awaited promises inside an async function); it does NOT catch syntax errors in the file or unawaited callbacks like setTimeout.

Reserve try...catch for genuinely unpredictable boundaries (parsing, I/O, network). Do NOT wrap normal logic bugs in empty catch {} blocks—swallowing errors silently hides bugs and makes debugging a nightmare.`,
      bn: `অনেক সময় প্রোগ্রামে এমন কিছু কাজ করতে হয় যার ফলাফল আমাদের সম্পূর্ণ নিয়ন্ত্রণে থাকে না—যেমন বাইরে থেকে আসা টেক্সটে JSON.parse() করা, স্টোরেজ বা ফাইল পড়া, বা নেটওয়ার্ক রিকোয়েস্ট পাঠানো। এসব ঝুঁকিপূর্ণ কোড try { ... } catch (error) { ... } ব্লকে রাখলে এরর হলেও পুরো অ্যাপ ক্র্যাশ করে না।

try ব্লকের ভেতরে কোনো এরর ঘটামাত্র (বা আপনি নিজে throw new Error() করলে) পরের লাইনগুলো আর না চলে সরাসরি catch (error) ব্লকে চলে আসে। এখানে error অবজেক্ট থেকে error.name ও error.message পড়ে ব্যবহারকারীকে সুন্দর বার্তা দেখানো বা ডিফল্ট মান ফেরত দেওয়া যায়। (মনে রাখবেন: এটি সিনট্যাক্স এরর ধরতে পারে না)।

কেবল অপ্রত্যাশিত ইনপুট/I/O সীমানায় try...catch ব্যবহার করুন। কখনোই খালি catch {} রেখে এরর চাপা দেবেন না—অন্তত console.error বা নিরাপদ ফলব্যাক মান দিন।`,
    },
    keyPoints: {
      en: [
        'Immediate Jump: On throw, remaining lines inside try are skipped and control enters catch.',
        'Throwing Custom Errors: Use throw new Error("message")—always throw Error objects (with stack traces), not plain strings.',
        'Async/Await Compatibility: Inside async functions, await fetch(...) errors are caught cleanly by try...catch.',
        'Never Swallow Errors Silently: Log or return an explicit fallback/error state inside catch.',
      ],
      bn: [
        'তাৎক্ষণিক জাম্প: এরর হওয়া মাত্র try ব্লকের নিচের অংশ বাদ দিয়ে catch-এ চলে যায়।',
        'Error অবজেক্ট থ্রো করুন: শুধু স্ট্রিং থ্রো না করে সবসময় throw new Error("...") ব্যবহার করুন, এতে স্ট্যাক ট্রেস থাকে।',
        'Async/Await-এর সাথে কাজ করে: async ফাংশনে await-এর এররও try...catch দিয়ে ধরা যায়।',
        'নীরব catch এড়ান: catch-এর ভেতর এরর লগ করুন বা স্পষ্ট ফলব্যাক রিটার্ন দিন।',
      ],
    },
    commonMistakes: {
      en: [
        'Writing an empty catch (e) {} that hides real failures silently.',
        'Using try...catch around setTimeout(() => { throw ... }) outside the callback—setTimeout runs later after try has already finished! Put try...catch INSIDE the callback.',
        'Throwing plain strings like throw "bad" instead of throw new Error("bad"), losing .message and .stack.',
      ],
      bn: [
        'খালি catch (e) {} লিখে আসল এরর লুকিয়ে ফেলা।',
        'setTimeout-এর ভেতরকার এরর বাইরের try...catch দিয়ে ধরার চেষ্টা করা (কলব্যাকের ভেতর try...catch লিখতে হয়)।',
        'throw new Error() না লিখে শুধু throw "error" লেখা।',
      ],
    },
    realWorldUse: {
      en: 'Safe JSON parsing (JSON.parse), localStorage/IndexedDB fallbacks, form validation parsers, and async fetch() error recovery.',
      bn: 'JSON.parse() নিরাপত্তা, localStorage/IndexedDB এরর সামলানো এবং fetch() নেটওয়ার্ক রিকোয়েস্ট ব্যর্থ হলে ইউজারকে নিরাপদ বার্তা দেখানো।',
    },
    syntax: `try {
  const data = JSON.parse(rawText);
  console.log(data);
} catch (error) {
  console.error("Invalid JSON:", error.message);
}`,
    examples: [
      {
        title: { en: 'Safe JSON Parsing Helper', bn: 'নিরাপদ JSON পার্সিং' },
        code: `function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
console.log(safeParse("{bad json}")); // null`,
        explanation: {
          en: 'Instead of crashing the app on malformed input, safeParse catches the SyntaxError and returns null.',
          bn: 'ভুল JSON ইনপুট পেলেও ক্র্যাশ না করে safeParse নিরাপদে null রিটার্ন করে।',
        },
      },
      {
        title: { en: 'Throwing & Catching Validation Errors', bn: 'ভ্যালিডেশন এরর থ্রো ও ক্যাচ করা' },
        code: `function withdraw(balance, amount) {
  if (amount <= 0) throw new Error("Amount must be positive");
  if (amount > balance) throw new Error("Insufficient balance");
  return balance - amount;
}
try {
  console.log(withdraw(100, 150));
} catch (err) {
  console.log("Handled:", err.message);
}`,
        explanation: {
          en: 'Throwing descriptive Error instances enforces business rules and lets callers handle failures cleanly.',
          bn: 'শর্ত না মানলে throw new Error() দিয়ে স্পষ্ট এরর তৈরি করা হয়েছে যা কলার catch ব্লকে সামলে নিতে পারে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What is printed?', bn: 'কী প্রিন্ট হবে?' },
      code: `try {
  console.log("Start");
  throw new Error("Boom");
  console.log("After");
} catch (err) {
  console.log("Caught");
}`,
      options: ['Start then Caught', 'Start, After, Caught', 'Caught only', 'Crashes app'],
      correctIndex: 0,
      explanation: {
        en: '"Start" runs, throw jumps straight to catch (skipping "After"), and "Caught" prints.',
        bn: '"Start" প্রিন্ট হওয়ার পর throw সরাসরি catch-এ চলে যায়, তাই "After" বাদ পড়ে এবং "Caught" প্রিন্ট হয়।',
      },
    },
    guidedPractice: {
      title: { en: 'Write a Safe Divider', bn: 'নিরাপদ ভাগ ফাংশন লিখুন' },
      instructions: {
        en: 'Throw an Error when b === 0 inside divideSafe(a, b) and catch it gracefully.',
        bn: 'divideSafe(a, b)-এ b === 0 হলে Error থ্রো করে try...catch দিয়ে সামলান।',
      },
      starterCode: `function divideSafe(a, b) {\n  if (b === 0) throw new Error("Cannot divide by zero");\n  return a / b;\n}\ntry {\n  console.log(divideSafe(10, 0));\n} catch (err) {\n  console.log("Recovered:", err.message);\n}`,
      solutionHint: {
        en: 'Catches the thrown Error and prints "Recovered: Cannot divide by zero".',
        bn: 'ক্র্যাশ না করে "Recovered: Cannot divide by zero" প্রিন্ট করবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What happens to lines inside a try block that appear AFTER an error is thrown?',
          bn: 'try ব্লকে এরর হওয়ার পরের লাইনগুলোর কী হয়?',
        },
        options: {
          en: ['They are skipped and control jumps to catch', 'They run twice', 'They run before try starts', 'They automatically fix the error'],
          bn: ['সেগুলো বাদ পড়ে এবং নিয়ন্ত্রণ catch ব্লকে চলে যায়', 'দুবার চলে', 'try শুরুর আগে চলে', 'নিজেই ঠিক হয়ে যায়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Throwing an exception immediately transfers control out of the try block into catch.',
          bn: 'এরর ঘটার সাথে সাথে try ব্লক থেকে বেরিয়ে catch ব্লকে চলে যায়।',
        },
      },
    ],
  },

  'err-finally': {
    objectives: {
      en: [
        'Run guaranteed cleanup logic whether code succeeds or throws an error using finally.',
        'Trace exact execution order across try, catch, finally, and return statements.',
        'Recognize valid combinations: try...catch...finally and try...finally.',
      ],
      bn: [
        'সফল হোক বা এরর হোক, উভয় ক্ষেত্রেই নিশ্চিত ক্লিনআপ চালাতে finally ব্যবহার করা।',
        'try, catch, finally এবং return-এর সমন্বিত কাজের ক্রম ট্রেস করা।',
        'try...catch...finally ও try...finally গঠনের সঠিক ব্যবহার জানা।',
      ],
    },
    concept: {
      en: 'The finally block defines guaranteed cleanup statements that ALWAYS execute after try (and catch, if triggered)—even when a return statement exits early.',
      bn: 'finally ব্লকের কোড try সফল হোক বা catch-এ এরর ধরা পড়ুক—এমনকি ভেতরে return করা হলেও—সবশেষে অবশ্যই একবার কার্যকর হয়।',
    },
    explanation: {
      en: `Imagine showing a "Syncing..." spinner before running a network request, or opening a database/file lock before reading records. If the operation succeeds, you need to hide the spinner; if it throws an error, you STILL need to hide the spinner so the UI does not stay frozen forever! Duplicating cleanup code at the end of both try and catch is error-prone—especially if try or catch executes an early return.

The finally { ... } clause solves this permanently: JavaScript guarantees finally runs after try finishes OR after catch finishes—and even right BEFORE a return inside try or catch completes! That makes finally the canonical home for resource cleanup, resetting loading flags, and closing connections.

Note two important details: you can write try...finally without a catch block if you want cleanup to run while letting the error propagate upward to a caller. Also, avoid putting a return statement inside finally itself, because a return in finally overrides any return value or thrown error from try/catch!`,
      bn: `ধরুন একটি কাজের আগে লোডিং স্পিনার চালু করলেন বা কোনো রিসোর্স লক খুললেন। কাজটি সফল হলেও শেষে স্পিনার বন্ধ করতে হবে, আবার এরর ঘটলেও স্পিনার বন্ধ করতে হবে—নইলে অ্যাপ লোডিং অবস্থায় আটকে থাকবে! try এবং catch উভয়ের শেষে একই ক্লিনআপ কোড দুবার লেখা ঝামেলাপূর্ণ এবং return থাকলে বাদও পড়ে যেতে পারে।

finally { ... } ব্লক এই সমস্যার নিখুঁত সমাধান দেয়: try-এর কাজ সফলভাবে শেষ হোক কিংবা এরর হয়ে catch চলুক—এমনকি try বা catch-এর ভেতর return থাকলেও—সবশেষে অবধারিতভাবে finally চলবেই!

দুটি বাড়তি নিয়ম মনে রাখুন: (১) এরর না ধরে শুধু ক্লিনআপ করতে চাইলে catch ছাড়াই try...finally লেখা যায়; (২) কখনোই finally ব্লকের ভেতর return লিখবেন না, কারণ এটি try বা catch-এর আসল রিটার্ন ভ্যালু বা এররকে ঢেকে দেয়।`,
    },
    keyPoints: {
      en: [
        'Always Executes: Runs on normal completion, on caught error, AND before an early return inside try/catch.',
        'try...finally Allowed: Catch is optional when you only need guaranteed cleanup and want errors to bubble up.',
        'Avoid return Inside finally: Returning inside finally silently swallows thrown exceptions and overwrites try’s return value.',
        'Guaranteed UI Reset: Set isLoading = false inside finally so buttons never get stuck in loading state.',
      ],
      bn: [
        'সর্বদা কার্যকর: সাধারণ সমাপ্তি, catch হওয়া এরর এবং return—সব ক্ষেত্রেই finally চলে।',
        'catch ঐচ্ছিক: শুধু ক্লিনআপ চাইলে catch বাদ দিয়ে try...finally লেখা যায়।',
        'finally-তে return নয়: এখানে return লিখলে আগের আসল এরর বা রিটার্ন ভ্যালু হারিয়ে যায়।',
        'UI স্টেট রিসেট: লোডিং ফ্ল্যাগ বন্ধ করার সেরা জায়গা হলো finally।',
      ],
    },
    commonMistakes: {
      en: [
        'Putting a return inside finally and accidentally discarding an error or returning the wrong value.',
        'Repeating cleanup statements at the bottom of try AND catch instead of once inside finally.',
        'Assuming finally runs AFTER a function returns to the caller (it runs right BEFORE the function finishes returning!).',
      ],
      bn: [
        'finally-এর ভেতর return লিখে try/catch-এর আসল মান বা এরর নষ্ট করা।',
        'একই ক্লিনআপ কোড try ও catch-এ দুবার লেখা।',
        'ফাংশন return করে বাইরে চলে যাওয়ার পর finally চলে ভাবা (আসলে রিটার্ন সম্পন্ন হওয়ার ঠিক আগেই এটি চলে)।',
      ],
    },
    realWorldUse: {
      en: 'Resetting isSubmitting / isLoading spinners after fetch(), closing temporary database transactions, and restoring UI timers.',
      bn: 'API কলের পর লোডিং স্পিনার বন্ধ করা, ডাটাবেস কানেকশন বা ট্রানজ্যাকশন ক্লোজ করা এবং স্টেট রিসেট করতে finally ব্যবহৃত হয়।',
    },
    syntax: `let isRunning = true;
try {
  // run task
} catch (err) {
  console.error(err);
} finally {
  isRunning = false; // always executes
}`,
    examples: [
      {
        title: { en: 'Always Resetting Loading State', bn: 'সবসময় লোডিং স্টেট বন্ধ করা' },
        code: `let status = "loading";
try {
  throw new Error("Offline");
} catch {
  status = "error";
} finally {
  console.log("Cleanup complete. Status:", status);
}`,
        explanation: {
          en: 'Even after the error is caught, finally guarantees the cleanup log runs.',
          bn: 'এরর ধরা পড়ার পরও finally নিশ্চিতভাবে ক্লিনআপ কোড চালায়।',
        },
      },
      {
        title: { en: 'finally Runs Even With Early Return', bn: 'আর্লি রিটার্ন থাকলেও finally চলা' },
        code: `function testFinally() {
  try {
    console.log("1. Try");
    return "Done";
  } finally {
    console.log("2. Cleanup before return finishes");
  }
}
console.log("3. Returned:", testFinally());`,
        explanation: {
          en: 'Notice "2. Cleanup" prints BEFORE "3. Returned: Done" because finally executes just before the function hands back "Done".',
          bn: 'try-তে return থাকার পরও মান ফেরত যাওয়ার ঠিক আগে "2. Cleanup" প্রিন্ট হয়েছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What is the output order?', bn: 'আউটপুটের ক্রম কী হবে?' },
      code: `try {
  console.log("A");
} catch {
  console.log("B");
} finally {
  console.log("C");
}`,
      options: ['A then C', 'A, B, C', 'A only', 'C then A'],
      correctIndex: 0,
      explanation: {
        en: 'No error is thrown, so catch ("B") is skipped, and finally ("C") always runs after try ("A").',
        bn: 'কোনো এরর না হওয়ায় B বাদ পড়ে এবং try-এর A ও finally-এর C প্রিন্ট হয়।',
      },
    },
    guidedPractice: {
      title: { en: 'Guarantee Resource Cleanup', bn: 'নিরাপদ রিসোর্স ক্লিনআপ অনুশীলন' },
      instructions: {
        en: 'Ensure isLocked resets to false in finally even when riskyTask throws an error.',
        bn: 'riskyTask এরর দিলেও finally ব্যবহার করে নিশ্চিত করুন যে isLocked মান false-এ ফিরে আসে।',
      },
      starterCode: `let isLocked = true;\ntry {\n  throw new Error("Task failed");\n} catch (err) {\n  console.log("Error:", err.message);\n} finally {\n  isLocked = false;\n}\nconsole.log("Locked?", isLocked);`,
      solutionHint: {
        en: 'finally sets isLocked back to false despite the error.',
        bn: 'এরর হওয়ার পরও finally-তে isLocked = false হয়ে যাবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'When does a finally block execute?',
          bn: 'finally ব্লক কখন চলে?',
        },
        options: {
          en: ['Always, whether try succeeded or threw an error', 'Only when an error occurs', 'Only when no error occurs', 'Only before try'],
          bn: ['সবসময়—try সফল হোক বা এরর ঘটুক', 'শুধুমাত্র এরর হলে', 'শুধুমাত্র এরর না হলে', 'try শুরুর আগে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'finally always runs after try and any matching catch block.',
          bn: 'try এবং catch শেষে সর্বদাই finally কার্যকর হয়।',
        },
      },
    ],
  },

  'err-detect-testing': {
    objectives: {
      en: [
        'Reproduce bugs reliably with minimal, repeatable test cases before attempting fixes.',
        'Design comprehensive tests covering normal cases, boundary cases (0, empty, 1 item), and extreme/invalid inputs.',
        'Write lightweight assertion helpers to verify functions automatically and catch regressions.',
      ],
      bn: [
        'সমাধানের আগে ছোট ও পুনরাবৃত্তিযোগ্য টেস্ট কেস দিয়ে বাগ নির্ভুলভাবে প্রমাণ করা।',
        'স্বাভাবিক কেস, বাউন্ডারি কেস (0, খালি অ্যারে, ১টি উপাদান) ও ভুল ইনপুট নিয়ে টেস্ট সাজানো।',
        'অটোমেটেড অ্যাসার্শন হেল্পার লিখে ফাংশনের সঠিকতা ও রিগ্রেশন যাচাই করা।',
      ],
    },
    concept: {
      en: 'Detecting Problems & Testing means systematically verifying code behavior against normal inputs, edge cases, and invalid boundaries using repeatable assertions.',
      bn: 'সমস্যা শনাক্ত ও টেস্টিং হলো ফাংশনকে স্বাভাবিক ইনপুট, প্রান্তিক বাউন্ডারি কেস (Edge Cases) এবং অপ্রত্যাশিত ইনপুট দিয়ে পরীক্ষা করে নিখুঁত আচরণ নিশ্চিত করা।',
    },
    explanation: {
      en: `Code that passes one happy-path example (like findMax([1, 5, 3])) can still be full of hidden bugs! Professional engineers never stop after one manual check; instead they design systematic test cases across three categories:
1. Happy Path (Normal): Typical everyday inputs (positive numbers, multi-word strings).
2. Boundary / Edge Cases: Empty arrays [], empty strings "", 0, negative numbers, single-item inputs, or duplicate values—these break 80% of naive algorithms!
3. Invalid / Extreme Cases: null, undefined, very large inputs, or mixed case ("Madam").

Writing small assertions—comparing actual output against expected output—turns manual guesswork into repeatable proof. Whenever you discover a bug, write a failing test case for that exact input FIRST, fix the bug, and keep the test so that bug can never quietly return (regression testing).`,
      bn: `শুধুমাত্র একটি সহজ উদাহরণে (যেমন findMax([1, 5, 3])) সঠিক উত্তর পেলেই কোড নিখুঁত প্রমাণিত হয় না! দক্ষ ইঞ্জিনিয়াররা কোড যাচাইয়ের জন্য তিনটি স্তরে টেস্ট কেস তৈরি করেন:
১. স্বাভাবিক ইনপুট (Happy Path): সাধারণ পজিটিভ সংখ্যা বা স্বাভাবিক টেক্সট।
২. বাউন্ডারি / এজ কেস (Edge Cases): খালি অ্যারে [], খালি স্ট্রিং "", শূন্য (0), ঋণাত্মক সংখ্যা, মাত্র ১টি উপাদান, বা একই মান একাধিকবার থাকা—বেশিরভাগ বাগ এখানেই ধরা পড়ে!
৩. অপ্রত্যাশিত বা চরম ইনপুট: বড়/ছোট হাতের অক্ষর ("Madam"), অতিরিক্ত স্পেস, অথবা অনেক বড় সংখ্যা।

প্রকৃত আউটপুটের সাথে প্রত্যাশিত আউটপুট মিলিয়ে অ্যাসার্শন (assertion) লিখলে কোড পরিবর্তনের পরও পুরোনো ফিচার ঠিক আছে কিনা তা মুহূর্তেই যাচাই করা যায়।`,
    },
    keyPoints: {
      en: [
        'Test Empty & Single-Item Inputs: Does your function survive [] or [42] or ""?',
        'Test Negatives & Zero: Never assume inputs are strictly positive unless stated.',
        'Deep Equality for Arrays/Objects: === compares references, so use JSON.stringify(actual) === JSON.stringify(expected) in simple test helpers.',
        'Reproduce First, Fix Second: Never claim a bug is fixed until a previously failing test turns green.',
      ],
      bn: [
        'খালি ও ১ উপাদানের টেস্ট: আপনার কোড কি [], [42] বা "" ইনপুটে সঠিক কাজ করে?',
        'শূন্য ও ঋণাত্মক সংখ্যা: শর্তে বলা না থাকলে শুধু পজিটিভ সংখ্যার কথা ভাববেন না।',
        'অ্যারে/অবজেক্ট তুলনা: টেস্টে [1, 2] === [1, 2] false হয়, তাই JSON.stringify() বা উপাদান ধরে মিলিয়ে দেখুন।',
        'আগে বাগ ধরুন, পরে সমাধান: ফেল করা টেস্ট পাস হলেই কেবল সমাধান নিশ্চিত হয়।',
      ],
    },
    commonMistakes: {
      en: [
        'Testing only [1, 2, 3] and missing negative values or empty inputs.',
        'Comparing two arrays with actual === expected inside an assert function (always returns false because arrays are distinct references!).',
        'Modifying test data in place before passing it to the next test case.',
      ],
      bn: [
        'শুধুমাত্র সহজ [1, 2, 3] দিয়ে পরীক্ষা করে এজ কেস বাদ দেওয়া।',
        'অ্যাসার্শন ফাংশনে actual === expected দিয়ে দুটি অ্যারে তুলনা করা (যা সবসময় false দেবে)।',
        'টেস্ট না চালিয়েই "কোড ঠিক আছে" ধরে নেওয়া।',
      ],
    },
    realWorldUse: {
      en: 'Unit test suites (Vitest, Jest, Node test runner) and coding challenge automated evaluators (like the Problem Solving suite in JS Quest) run multi-case assertions on every submission.',
      bn: 'সফটওয়্যার কোম্পানির ইউনিট টেস্ট (Jest/Vitest) এবং JS Quest-এর প্রবলেম সলভিং অটো-ইভ্যালুয়েটর প্রতিটি সমাধানকে বহু টেস্ট কেসে পরীক্ষা করে।',
    },
    syntax: `function assertEqual(actual, expected, label) {
  if (actual !== expected) {
    console.error("FAIL:", label, { actual, expected });
  } else {
    console.log("PASS:", label);
  }
}`,
    examples: [
      {
        title: { en: 'Testing Edge Cases on Array Max', bn: 'অ্যারে ম্যাক্সের এজ কেস টেস্ট' },
        code: `function findMax(nums) {
  if (nums.length === 0) return null;
  let max = nums[0];
  for (const n of nums) if (n > max) max = n;
  return max;
}
console.log(findMax([-10, -3, -20])); // -3 (handles negatives!)
console.log(findMax([]));            // null (handles empty!)`,
        explanation: {
          en: 'Initializing max = 0 instead of nums[0] is a classic bug exposed by negative-number tests.',
          bn: 'max = 0 ধরলে ঋণাত্মক সংখ্যায় ভুল হতো; টেস্ট কেস এই বাগ সহজেই ধরে দেয়।',
        },
      },
      {
        title: { en: 'Mini Unit Test Suite Runner', bn: 'মিনি ইউনিট টেস্ট রানার' },
        code: `function sumArray(arr) {
  return arr.reduce((a, b) => a + b, 0);
}
const tests = [
  { input: [1, 2, 3], expected: 6 },
  { input: [], expected: 0 },
  { input: [-5, 5], expected: 0 },
];
for (const t of tests) {
  const actual = sumArray(t.input);
  console.log(actual === t.expected ? "PASS" : "FAIL", t.input, "->", actual);
}`,
        explanation: {
          en: 'Table-driven tests run normal, empty, and negative-offset cases automatically in one loop.',
          bn: 'একটি টেস্ট তালিকায় স্বাভাবিক, খালি ও ঋণাত্মক কেস রেখে স্বয়ংক্রিয়ভাবে সবগুলো যাচাই করা হয়েছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'Why would assertSame([1, 2], [1, 2]) fail if written as actual === expected?', bn: 'actual === expected দিয়ে assertSame([1, 2], [1, 2]) লিখলে কেন FAIL হবে?' },
      code: `function assertSame(actual, expected) {
  return actual === expected ? "PASS" : "FAIL";
}
console.log(assertSame([1, 2], [1, 2]));`,
      options: ['FAIL (arrays compare by reference, not contents)', 'PASS', 'undefined', 'TypeError'],
      correctIndex: 0,
      explanation: {
        en: 'Two separately created array literals occupy different memory references, so === is false; compare elements or JSON.stringify instead.',
        bn: 'দুটি আলাদা অ্যারে মেমোরিতে ভিন্ন রেফারেন্সে থাকে, তাই === false দেয়; উপাদান বা JSON.stringify দিয়ে তুলনা করতে হয়।',
      },
    },
    guidedPractice: {
      title: { en: 'Write Edge Case Tests', bn: 'এজ কেস টেস্ট লিখুন' },
      instructions: {
        en: 'Test isPalindrome with "racecar", "", and "A" using a small test loop.',
        bn: 'isPalindrome ফাংশনকে "racecar", "" এবং "A" দিয়ে টেস্ট করে দেখুন সবগুলো পাস হয় কিনা।',
      },
      starterCode: `function isPalindrome(s) {\n  const rev = s.split("").reverse().join("");\n  return s === rev;\n}\nconst cases = [["racecar", true], ["hello", false], ["", true], ["A", true]];\nfor (const [input, exp] of cases) {\n  console.log(input, isPalindrome(input) === exp ? "PASS" : "FAIL");\n}`,
      solutionHint: {
        en: 'All four test cases—including empty string and single character—print PASS.',
        bn: 'খালি স্ট্রিং ও এক অক্ষরসহ চারটি টেস্ট কেসই PASS দেখাবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which test input best exposes a bug where findMax initialized "let max = 0"?',
          bn: 'findMax ফাংশনে ভুল করে "let max = 0" লিখলে কোন টেস্ট ইনপুট বাগটি ধরে ফেলবে?',
        },
        options: {
          en: ['[-5, -2, -9]', '[1, 5, 2]', '[0, 10]', '[100]'],
          bn: ['[-5, -2, -9]', '[1, 5, 2]', '[0, 10]', '[100]'],
        },
        correctIndex: 0,
        explanation: {
          en: 'With all negative numbers [-5, -2, -9], initializing max to 0 would falsely return 0 instead of -2.',
          bn: 'সব ঋণাত্মক সংখ্যার ক্ষেত্রে max = 0 থাকলে সঠিক উত্তর -2 না হয়ে ভুলভাবে 0 আসত।',
        },
      },
    ],
  },

  'err-problem-solving': {
    objectives: {
      en: [
        'Apply a disciplined 4-step workflow: Understand -> Plan -> Implement -> Verify.',
        'Decompose complex problems into small, clean, testable helper functions.',
        'Analyze time/space trade-offs and edge cases before submitting solutions.',
      ],
      bn: [
        'সমস্যা সমাধানের ৪-ধাপ কর্মপদ্ধতি (বোঝা -> পরিকল্পনা -> বাস্তবায়ন -> যাচাই) প্রয়োগ করা।',
        'জটিল সমস্যাকে ছোট, সহজ ও পরীক্ষাযোগ্য হেল্পার ফাংশনে ভাগ করা।',
        'সমাধান চূড়ান্ত করার আগে এজ কেস ও কর্মদক্ষতা যাচাই করা।',
      ],
    },
    concept: {
      en: 'Programming Problem Solving is the structured engineering craft of analyzing constraints, designing an algorithm, translating it into clean code, and verifying edge cases.',
      bn: 'প্রোগ্রামিং সমস্যা সমাধান হলো শর্তগুলো নির্ভুলভাবে বুঝে অ্যালগরিদম পরিকল্পনা করা, পরিচ্ছন্ন কোডে রূপান্তর করা এবং সব এজ কেস যাচাই করার একটি সুশৃঙ্খল দক্ষতা।',
    },
    explanation: {
      en: `The biggest difference between struggling coders and confident problem solvers happens BEFORE typing the first line of code. Jumping straight into the editor often leads to tangled logic and missed edge cases. Follow this proven 4-step framework on every challenge:

1. Understand: Read carefully. Identify exact parameter types, required return type (return vs. console.log!), and constraints (empty strings? negative numbers? case sensitivity?).
2. Plan (Trace by Hand): Solve 2–3 concrete examples on paper or in comments, including an edge case, and write out the plain-English steps before writing syntax.
3. Implement: Translate your plan into clean, modular JavaScript—break large problems into small helper functions and choose clear variable names.
4. Verify & Refine: Run your function against happy paths and edge cases, inspect failures, and check whether your algorithm avoids unnecessary nested loops when a Set or frequency Object solves it cleanly in one pass.

You now have every foundational building block—variables, operators, control flow, functions, arrays, objects, and debugging—to conquer all 18 Problem Solving challenges in JS Quest!`,
      bn: `অভিজ্ঞ ও নতুন প্রোগ্রামারদের মূল পার্থক্য তৈরি হয় কোড টাইপ করা শুরু করার আগেই। সমস্যা না বুঝেই এডিটরে কোড লেখা শুরু করলে যুক্তি জটিল হয়ে যায় ও প্রচুর বাগ তৈরি হয়। প্রতিটি সমস্যায় এই পরীক্ষিত ৪-ধাপ পদ্ধতি অনুসরণ করুন:

১. বোঝা (Understand): প্রশ্নটি মনোযোগ দিয়ে পড়ুন। ইনপুট টাইপ কী, ফাংশন থেকে কী return করতে হবে (console.log নয়!), এবং খালি বা ঋণাত্মক মানের শর্ত কী তা বুঝে নিন।
২. পরিকল্পনা (Plan): কোড লেখার আগে ২–৩টি উদাহরণ (একটি এজ কেসসহ) হাতে-কলমে সমাধান করে সহজ বাংলা বা ইংরেজিতে ধাপগুলো ঠিক করুন।
৩. বাস্তবায়ন (Implement): পরিকল্পনা অনুযায়ী পরিচ্ছন্ন ও অর্থবহ নামে কোড লিখুন। বড় সমস্যাকে ছোট হেল্পার ফাংশনে ভাগ করুন।
৪. যাচাই (Verify): সাধারণ ও এজ কেস ইনপুট চালিয়ে ফলাফল পরীক্ষা করুন এবং অপ্রয়োজনীয় ডাবল লুপ বাদ দিয়ে Set বা অবজেক্ট ম্যাপ দিয়ে দ্রুততর করা যায় কিনা দেখুন।

ভেরিয়েবল, অপারেটর, কন্ট্রোল ফ্লো, ফাংশন, অ্যারে, অবজেক্ট এবং ডিবাগিং—সব ভিত্তি এখন আপনার আয়ত্তে! আপনি এখন JS Quest-এর ১৮টি প্রবলেম সলভিং চ্যালেঞ্জ সমাধানের জন্য সম্পূর্ণ প্রস্তুত।`,
    },
    keyPoints: {
      en: [
        'Return, Don’t Just Log: Automated coding judges check the function’s return value.',
        'Handle Guards First: Check empty inputs or invalid bounds at the top of the function.',
        'Use the Right Data Structure: Use Set for O(1) uniqueness checks and an Object/Map for frequency counting.',
        'Refactor After Passing: First make it work clearly, then make it cleaner or faster if needed.',
      ],
      bn: [
        'return ব্যবহার করুন: অটো-ইভ্যালুয়েটর ফাংশনের return ভ্যালু পরীক্ষা করে, console.log নয়।',
        'শুরুতেই গার্ড ক্লজ: খালি ইনপুট বা শূন্য সীমা ফাংশনের শুরুতেই সামলে নিন।',
        'সঠিক ডাটা স্ট্রাকচার: ইউনিক মান খুঁজতে Set এবং ফ্রিকোয়েন্সি গুনতে Object বা Map ব্যবহার করুন।',
        'ধাপে ধাপে উন্নতি: আগে সঠিক ও সহজ সমাধান বানান, তারপর প্রয়োজনে কোড আরও সুন্দর ও দ্রুত করুন।',
      ],
    },
    commonMistakes: {
      en: [
        'Writing console.log(answer) instead of return answer at the end of a challenge function.',
        'Mutating the input array when tests inspect or reuse it later.',
        'Ignoring edge cases like empty arrays [], empty strings "", or single-character inputs.',
      ],
      bn: [
        'চ্যালেঞ্জ ফাংশনে return না লিখে শুধু console.log() করা।',
        'প্যারামিটারে পাওয়া ইনপুট অ্যারে সরাসরি পরিবর্তন করে ফেলা।',
        'খালি স্ট্রিং "", খালি অ্যারে [] বা শূন্য-এর মতো এজ কেস বাদ দেওয়া।',
      ],
    },
    realWorldUse: {
      en: 'Technical coding interviews, algorithmic problem solving, real-world feature architecture, and writing reliable production utilities.',
      bn: 'টেকনিক্যাল ইন্টারভিউ, প্রবলেম সলভিং প্রতিযোগিতা এবং বাস্তব সফটওয়্যার ফিচারের নির্ভুল লজিক নির্মাণে এই ৪-ধাপ পদ্ধতি অপরিহার্য।',
    },
    syntax: `// Structured problem solving:
// 1. Input: string s
// 2. Output: boolean (is palindrome ignoring case)
function isPalindrome(s) {
  const clean = s.toLowerCase();
  return clean === clean.split("").reverse().join("");
}`,
    examples: [
      {
        title: { en: 'Decomposing a Problem', bn: 'সমস্যাকে ছোট অংশে ভাগ করা' },
        code: `function countWords(sentence) {
  const trimmed = sentence.trim();
  if (trimmed === "") return 0;
  return trimmed.split(/\\s+/).length;
}
console.log(countWords("  Learn   JS  Quest ")); // 3`,
        explanation: {
          en: 'Handling empty/whitespace input first makes the split logic clean and accurate.',
          bn: 'শুরুতেই খালি বা স্পেসযুক্ত ইনপুট সামলে নিলে মূল লজিক নিখুঁত থাকে।',
        },
      },
      {
        title: { en: 'Using a Set for Clean Deduplication', bn: 'Set ব্যবহার করে সহজ সমাধান' },
        code: `function uniqueSorted(nums) {
  return [...new Set(nums)].sort((a, b) => a - b);
}
console.log(uniqueSorted([5, 2, 5, 1, 2])); // [1, 2, 5]`,
        explanation: {
          en: 'Choosing Set + spread + numeric sort turns a tricky duplicate-removal task into one clear, bug-free line.',
          bn: 'সঠিক ডাটা স্ট্রাকচার (Set) বেছে নেওয়ায় ডুপ্লিকেট বাদ দিয়ে সাজানোর কাজটি এক লাইনে পরিষ্কারভাবে সম্পন্ন হয়েছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does countWords("   ") return with the guard clause?', bn: 'গার্ড ক্লজসহ countWords("   ") কী রিটার্ন করবে?' },
      code: `function countWords(sentence) {
  const trimmed = sentence.trim();
  if (trimmed === "") return 0;
  return trimmed.split(/\\s+/).length;
}
console.log(countWords("   "));`,
      options: ['0', '1', '3', 'undefined'],
      correctIndex: 0,
      explanation: {
        en: 'Without the guard clause, "".split(/\\s+/) returns [""] of length 1 (a classic bug!). The guard ensures it returns 0.',
        bn: 'গার্ড ক্লজ না থাকলে "".split(/\\s+/) ভুল করে ১ দিত; গার্ড ক্লজ থাকায় সঠিকভাবে 0 রিটার্ন হয়।',
      },
    },
    guidedPractice: {
      title: { en: 'Solve: First Non-Repeating Character', bn: 'সমাধান করুন: প্রথম একক অক্ষর খুঁজুন' },
      instructions: {
        en: 'Follow the 2-pass plan: count frequencies in an object, then loop the string to return the first char with count === 1 (or null).',
        bn: 'প্রথমে অবজেক্টে প্রতিটি অক্ষরের সংখ্যা গুনুন, তারপর স্ট্রিং ঘুরে count === 1 এমন প্রথম অক্ষরটি রিটার্ন করুন।',
      },
      starterCode: `function firstUniqueChar(str) {\n  const counts = {};\n  for (const ch of str) counts[ch] = (counts[ch] || 0) + 1;\n  for (const ch of str) {\n    if (counts[ch] === 1) return ch;\n  }\n  return null;\n}\nconsole.log(firstUniqueChar("swiss"), firstUniqueChar("aabb"));`,
      solutionHint: {
        en: 'Prints "w" and null.',
        bn: '"swiss"-এর জন্য "w" এবং "aabb"-এর জন্য null প্রিন্ট হবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What should you do FIRST when approaching a new programming problem?',
          bn: 'নতুন কোনো প্রোগ্রামিং সমস্যা সমাধানের শুরুতে প্রথম কী করা উচিত?',
        },
        options: {
          en: ['Understand the inputs, outputs, constraints, and trace an example', 'Immediately copy random code', 'Skip testing edge cases', 'Ignore constraints'],
          bn: ['ইনপুট, আউটপুট ও শর্ত বুঝে একটি উদাহরণ হাতে-কলমে ট্রেস করা', 'অন্যের কোড কপি করা', 'এজ কেস বাদ দেওয়া', 'শর্ত উপেক্ষা করা'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Clearly understanding requirements and tracing examples prevents wasted effort and logic bugs.',
          bn: 'শর্ত ও উদাহরণ ভালোভাবে বুঝে নিলে ভুল কোড লেখার ঝুঁকি কমে যায়।',
        },
      },
    ],
  },
};
