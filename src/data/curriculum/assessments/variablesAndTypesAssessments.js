export const VARIABLES_AND_TYPES_ASSESSMENTS = {
  'data-type-string': {
    extraQuizzes: [
      {
        question: {
          en: 'What does `"JavaScript".length` evaluate to?',
          bn: '`"JavaScript".length`-এর মান কত?',
        },
        options: {
          en: ['10', '9', '11', 'undefined'],
          bn: ['10', '9', '11', 'undefined'],
        },
        correctIndex: 0,
        explanation: {
          en: '"JavaScript" has 10 characters (indexes 0 through 9), so .length is 10.',
          bn: '"JavaScript" শব্দটিতে মোট ১০টি অক্ষর আছে, তাই .length হবে 10।',
        },
      },
      {
        question: {
          en: 'What happens if you run `let s = "cat"; s[0] = "b";` in strict mode?',
          bn: 'strict mode-এ `let s = "cat"; s[0] = "b";` চালালে কী হবে?',
        },
        options: {
          en: [
            'Strings are immutable, so direct character assignment fails or has no effect',
            's automatically becomes "bat"',
            's becomes an array ["b", "a", "t"]',
            'The string doubles to "batcat"',
          ],
          bn: [
            'স্ট্রিং immutable হওয়ায় সরাসরি অক্ষর পরিবর্তন কাজ করে না (বা এরর দেয়)',
            's স্বয়ংক্রিয়ভাবে "bat" হয়ে যায়',
            's একটি অ্যারেতে বদলে যায়',
            'স্ট্রিংটি দ্বিগুণ হয়ে যায়',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'JavaScript strings are immutable primitive values; build a new string with .slice() or template literals.',
          bn: 'String অপরিবর্তনীয় হওয়ায় নতুন স্ট্রিং তৈরি করে পরিবর্তন করতে হয়।',
        },
      },
      {
        question: {
          en: 'What is the result of `"  hello  ".trim()`?',
          bn: '`"  hello  ".trim()`-এর ফলাফল কী?',
        },
        options: {
          en: ['"hello"', '"  hello"', '"hello  "', '"hello "'],
          bn: ['"hello"', '"  hello"', '"hello  "', '"hello "'],
        },
        correctIndex: 0,
        explanation: {
          en: '.trim() removes whitespace from both the beginning and end of a string.',
          bn: '.trim() স্ট্রিংয়ের শুরু ও শেষের অপ্রয়োজনীয় স্পেস সরিয়ে দেয়।',
        },
      },
      {
        question: {
          en: 'What does `"5" + 2` evaluate to in JavaScript?',
          bn: 'JavaScript-এ `"5" + 2`-এর ফলাফল কী?',
        },
        options: {
          en: ['"52"', '7', 'NaN', '"7"'],
          bn: ['"52"', '7', 'NaN', '"7"'],
        },
        correctIndex: 0,
        explanation: {
          en: 'When either operand of `+` is a string, JavaScript performs string concatenation instead of addition.',
          bn: '+ চিহ্নের এক পাশে স্ট্রিং থাকলে যোগ না হয়ে পাশাপাশি জোড়া লেগে "52" হয়।',
        },
      },
      {
        question: {
          en: 'Which method checks whether a string contains a specific substring?',
          bn: 'একটি স্ট্রিংয়ের ভেতরে নির্দিষ্ট শব্দ আছে কিনা তা কোন মেথড দিয়ে যাচাই করা হয়?',
        },
        options: {
          en: ['.includes()', '.push()', '.Math()', '.toFixed()'],
          bn: ['.includes()', '.push()', '.Math()', '.toFixed()'],
        },
        correctIndex: 0,
        explanation: {
          en: 'str.includes(sub) returns true if sub exists inside str, and false otherwise.',
          bn: 'str.includes(sub) স্ট্রিংয়ের ভেতর শব্দটি থাকলে true, নাহলে false রিটার্ন করে।',
        },
      },
    ],
    codeExams: [
      {
        id: 'data-type-string-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: Clean & Measure Text', bn: 'পরীক্ষা ১: টেক্সট পরিষ্কার ও দৈর্ঘ্য নির্ণয়' },
        prompt: {
          en: 'Variable `text` is already in scope. Trim outer spaces from `text` and store the trimmed string length in `result`.',
          bn: '`text` ভেরিয়েবলটি দেওয়া আছে। দুই পাশের বাড়তি স্পেস সরিয়ে (trim) আসল দৈর্ঘ্য `result` ভেরিয়েবলে রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { text: '  JS Quest  ' },
        starterCode: `// Variable in scope: text\nlet result;\n`,
        hint: {
          en: 'Use `result = text.trim().length;`.',
          bn: '`result = text.trim().length;` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { text: '  JS Quest  ' }, expected: 8 },
          { id: 'v2', vars: { text: '   ' }, expected: 0 },
        ],
        hiddenTests: [
          { id: 'h1', vars: { text: 'Hello' }, expected: 5 },
          { id: 'h2', vars: { text: '\nCode\t' }, expected: 4 },
        ],
      },
      {
        id: 'data-type-string-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Template Literal Badge', bn: 'পরীক্ষা ২: টেমপ্লেট লিটারেল ব্যাজ তৈরি' },
        prompt: {
          en: 'Variables `name` and `role` are in scope. Store `"[ROLE] name"` in `result` where `role` is uppercased and both strings are trimmed.',
          bn: '`name` এবং `role` ভেরিয়েবল দেওয়া আছে। দুটিই trim করে `role` বড় হাতের অক্ষরে নিয়ে `"[ROLE] name"` ফরম্যাটে `result`-এ রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { name: 'Amina', role: 'student' },
        starterCode: `// Variables in scope: name, role\nlet result;\n`,
        hint: {
          en: 'Use template literals: `result = `[${role.trim().toUpperCase()}] ${name.trim()}`;`.',
          bn: 'ব্যাকটিক টেমপ্লেট লিটারেল দিয়ে `result = `[${role.trim().toUpperCase()}] ${name.trim()}`;` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { name: 'Amina', role: 'student' }, expected: '[STUDENT] Amina' },
          { id: 'v2', vars: { name: '  Tariq ', role: ' mentor ' }, expected: '[MENTOR] Tariq' },
        ],
        hiddenTests: [
          { id: 'h1', vars: { name: 'HaSaN', role: 'admin' }, expected: '[ADMIN] HaSaN' },
          { id: 'h2', vars: { name: 'Nadia', role: 'Dev' }, expected: '[DEV] Nadia' },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: JavaScript String Reference', bn: 'MDN: JavaScript String ডকুমেন্টেশন' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String',
      },
      {
        title: { en: 'JavaScript.info: Strings & Methods', bn: 'JavaScript.info: স্ট্রিং ও মেথডসমূহ' },
        source: 'JavaScript.info',
        type: 'article',
        url: 'https://javascript.info/string',
      },
      {
        title: { en: 'YouTube: JavaScript Strings & Template Literals', bn: 'YouTube: JavaScript স্ট্রিং ও টেমপ্লেট লিটারেল' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+strings+template+literals+methods',
      },
    ],
  },

  'data-type-number': {
    extraQuizzes: [
      {
        question: {
          en: 'Which function reliably checks whether a value is `NaN` without coercing strings?',
          bn: 'স্ট্রিং রূপান্তর না করেই কোনো মান `NaN` কিনা তা সঠিকভাবে যাচাই করে কোনটি?',
        },
        options: {
          en: ['Number.isNaN(x)', 'x === NaN', 'x == NaN', 'typeof x === "NaN"'],
          bn: ['Number.isNaN(x)', 'x === NaN', 'x == NaN', 'typeof x === "NaN"'],
        },
        correctIndex: 0,
        explanation: {
          en: 'NaN is never equal to itself (NaN === NaN is false), so Number.isNaN(x) is the safe check.',
          bn: 'NaN নিজের সমানও হয় না, তাই সবসময় Number.isNaN(x) দিয়ে পরীক্ষা করতে হয়।',
        },
      },
      {
        question: {
          en: 'What does `1 / 0` evaluate to in JavaScript?',
          bn: 'JavaScript-এ `1 / 0`-এর ফলাফল কী?',
        },
        options: {
          en: ['Infinity', '0', 'SyntaxError', 'null'],
          bn: ['Infinity', '0', 'SyntaxError', 'null'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Dividing a positive number by 0 produces Infinity instead of throwing a crash.',
          bn: 'ধনাত্মক সংখ্যাকে ০ দিয়ে ভাগ করলে প্রোগ্রাম ক্র্যাশ না করে Infinity রিটার্ন করে।',
        },
      },
      {
        question: {
          en: 'Why does `0.1 + 0.2 === 0.3` evaluate to `false`?',
          bn: '`0.1 + 0.2 === 0.3` কেন `false` হয়?',
        },
        options: {
          en: [
            'Binary IEEE 754 floating-point cannot represent 0.1 and 0.2 exactly',
            'JavaScript rounds numbers to integers',
            '=== only compares strings',
            '0.2 is treated as null',
          ],
          bn: [
            'বাইনারি ফ্লোটিং-পয়েন্ট সিস্টেমে 0.1 ও 0.2 হুবহু সংরক্ষণ করা যায় না',
            'JavaScript দশমিক বাদ দিয়ে দেয়',
            '=== শুধু স্ট্রিং তুলনা করে',
            '0.2-কে null ধরা হয়',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: '0.1 + 0.2 evaluates to 0.30000000000000004 in binary floating point; round with Math.round when needed.',
          bn: 'বাইনারি প্রিসিশনের কারণে 0.1 + 0.2 হয় 0.30000000000000004; তাই Math.round ব্যবহার করা হয়।',
        },
      },
      {
        question: {
          en: 'What does `Number("42px")` return?',
          bn: '`Number("42px")` কল করলে কী রিটার্ন হয়?',
        },
        options: {
          en: ['NaN', '42', '"42px"', '0'],
          bn: ['NaN', '42', '"42px"', '0'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Number() fails on non-numeric trailing characters like "px" and returns NaN.',
          bn: 'Number() পুরো স্ট্রিংকে সংখ্যা হতে বাধ্য করে, শেষে অক্ষর থাকলে NaN দেয়।',
        },
      },
      {
        question: {
          en: 'Which method rounds `4.7` DOWN to the nearest integer (`4`)?',
          bn: '`4.7`-কে নিচের দিকের পূর্ণসংখ্যায় (`4`) নামাতে কোন মেথড ব্যবহৃত হয়?',
        },
        options: {
          en: ['Math.floor(4.7)', 'Math.ceil(4.7)', 'Math.round(4.7)', 'Math.abs(4.7)'],
          bn: ['Math.floor(4.7)', 'Math.ceil(4.7)', 'Math.round(4.7)', 'Math.abs(4.7)'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Math.floor() always rounds downward toward negative infinity; Math.ceil() rounds up.',
          bn: 'Math.floor() সবসময় নিচের দিকে পূর্ণসংখ্যায় নামিয়ে দেয়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'data-type-number-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: Safe Number Addition', bn: 'পরীক্ষা ১: নিরাপদ সংখ্যা রূপান্তর ও যোগ' },
        prompt: {
          en: 'Variables `a` and `b` are in scope. Convert both with `Number()`. If either is empty/whitespace or not a finite number, set `result = null`; otherwise store their sum in `result`.',
          bn: '`a` ও `b` ভেরিয়েবল দুটিকে `Number()` দিয়ে সংখ্যায় রূপান্তর করুন। কোনোটি ফাঁকা বা অবৈধ হলে `result = null`, নাহলে যোগফল `result`-এ রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { a: '12', b: '8' },
        starterCode: `// Variables in scope: a, b\nlet result;\n`,
        hint: {
          en: 'Check `String(a).trim() !== "" && String(b).trim() !== ""` and `Number.isFinite(Number(a)) && Number.isFinite(Number(b))`.',
          bn: 'খালি স্ট্রিং বাদ দিয়ে `Number.isFinite()` দিয়ে বৈধ সংখ্যা যাচাই করে `result`-এ মান বসান।',
        },
        visibleTests: [
          { id: 'v1', vars: { a: '12', b: '8' }, expected: 20 },
          { id: 'v2', vars: { a: '12px', b: 5 }, expected: null },
        ],
        hiddenTests: [
          { id: 'h1', vars: { a: '', b: 5 }, expected: null },
          { id: 'h2', vars: { a: 2.5, b: '7.5' }, expected: 10 },
        ],
      },
      {
        id: 'data-type-number-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Round to Two Decimals', bn: 'পরীক্ষা ২: দুই দশমিক স্থান পর্যন্ত রাউন্ড' },
        prompt: {
          en: 'Variable `value` is in scope. Round it cleanly to 2 decimal places as a `number` (e.g. `0.1 + 0.2` -> `0.3`) and store it in `result`.',
          bn: '`value` ভেরিয়েবলটি দেওয়া আছে। একে ২ দশমিক স্থান পর্যন্ত সঠিকভাবে রাউন্ড করে `number` টাইপে `result`-এ রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { value: 0.30000000000000004 },
        starterCode: `// Variable in scope: value\nlet result;\n`,
        hint: {
          en: 'Assign `result = Math.round(value * 100) / 100;`.',
          bn: '`result = Math.round(value * 100) / 100;` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { value: 0.30000000000000004 }, expected: 0.3 },
          { id: 'v2', vars: { value: 12.3456 }, expected: 12.35 },
        ],
        hiddenTests: [
          { id: 'h1', vars: { value: 5 }, expected: 5 },
          { id: 'h2', vars: { value: 3.14159 }, expected: 3.14 },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: Number & Math Reference', bn: 'MDN: Number ও Math রেফারেন্স' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number',
      },
      {
        title: { en: 'JavaScript.info: Numbers', bn: 'JavaScript.info: Numbers ও প্রিসিশন' },
        source: 'JavaScript.info',
        type: 'article',
        url: 'https://javascript.info/number',
      },
      {
        title: { en: 'YouTube: JavaScript Numbers, NaN & Math Object', bn: 'YouTube: JavaScript নাম্বার ও Math' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+numbers+nan+math+object+tutorial',
      },
    ],
  },

  'data-type-boolean': {
    extraQuizzes: [
      {
        question: {
          en: 'What are the ONLY two possible values of the Boolean type?',
          bn: 'Boolean ডাটা টাইপের একমাত্র সম্ভাব্য দুটি মান কী কী?',
        },
        options: {
          en: ['true and false', '1 and 2', '"yes" and "no"', 'null and undefined'],
          bn: ['true এবং false', '1 এবং 2', '"yes" এবং "no"', 'null এবং undefined'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Booleans represent logical truth values: strictly `true` or `false`.',
          bn: 'বুলিয়ান টাইপ শুধুমাত্র দুটি যুক্তিগত মান ধারণ করে: true ও false।',
        },
      },
      {
        question: {
          en: 'Which of the following values is TRUTHY in JavaScript?',
          bn: 'নিচের কোন মানটি JavaScript-এ TRUTHY হিসেবে গণ্য হয়?',
        },
        options: {
          en: ['"false" (a non-empty string)', '0', '"" (empty string)', 'NaN'],
          bn: ['"false" (ফাঁকা নয় এমন স্ট্রিং)', '0', '"" (খালি স্ট্রিং)', 'NaN'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Any non-empty string (even "false" or "0") is truthy when converted to a Boolean.',
          bn: 'খালি না হলে যেকোনো স্ট্রিং (এমনকি "false"-ও) JavaScript-এ truthy হিসেবে কাজ করে।',
        },
      },
      {
        question: {
          en: 'What does `Boolean("")` evaluate to?',
          bn: '`Boolean("")`-এর ফলাফল কী?',
        },
        options: {
          en: ['false', 'true', 'undefined', '""'],
          bn: ['false', 'true', 'undefined', '""'],
        },
        correctIndex: 0,
        explanation: {
          en: 'An empty string "" is one of JavaScript’s falsy values.',
          bn: 'খালি স্ট্রিং "" একটি falsy মান, তাই Boolean("") হয় false।',
        },
      },
      {
        question: {
          en: 'Which of these is NOT a falsy value in JavaScript?',
          bn: 'নিচের কোনটি falsy মান নয়?',
        },
        options: {
          en: ['[] (empty array)', '0', 'null', 'undefined'],
          bn: ['[] (খালি অ্যারে)', '0', 'null', 'undefined'],
        },
        correctIndex: 0,
        explanation: {
          en: 'All objects and arrays (even empty [] or {}) are truthy in JavaScript.',
          bn: 'খালি অ্যারে [] এবং অবজেক্ট {} সবসময় truthy।',
        },
      },
      {
        question: {
          en: 'What does `!true` return?',
          bn: '`!true`-এর ফলাফল কী?',
        },
        options: {
          en: ['false', 'true', '0', 'null'],
          bn: ['false', 'true', '0', 'null'],
        },
        correctIndex: 0,
        explanation: {
          en: 'The logical NOT operator `!` flips true to false and false to true.',
          bn: '! অপারেটর true-কে false এবং false-কে true করে দেয়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'data-type-boolean-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: Truthy & Non-Blank Check', bn: 'পরীক্ষা ১: খালি নয় এমন টেক্সট যাচাই' },
        prompt: {
          en: 'Variable `input` is in scope. Store `true` in `result` only if `input` is a string with at least 1 non-whitespace character, otherwise `false`.',
          bn: '`input` স্ট্রিং হলে এবং স্পেস বাদে কমপক্ষে ১টি অক্ষর থাকলে `result`-এ `true`, নাহলে `false` রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { input: 'hello' },
        starterCode: `// Variable in scope: input\nlet result;\n`,
        hint: {
          en: 'Assign `result = typeof input === "string" && input.trim().length > 0;`.',
          bn: '`result = typeof input === "string" && input.trim().length > 0;` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { input: 'hello' }, expected: true },
          { id: 'v2', vars: { input: '   ' }, expected: false },
        ],
        hiddenTests: [
          { id: 'h1', vars: { input: 123 }, expected: false },
          { id: 'h2', vars: { input: null }, expected: false },
          { id: 'h3', vars: { input: ' a ' }, expected: true },
        ],
      },
      {
        id: 'data-type-boolean-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Check Two Truthy Values', bn: 'পরীক্ষা ২: দুটি মানই Truthy কিনা যাচাই' },
        prompt: {
          en: 'Variables `first` and `second` are in scope. Store `true` in `result` only when both `first` and `second` are truthy when converted with `Boolean(...)`.',
          bn: '`first` ও `second` উভয়ই truthy হলে `result = true`, নাহলে `false` রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { first: true, second: 'hi' },
        starterCode: `// Variables in scope: first, second\nlet result;\n`,
        hint: {
          en: 'Assign `result = Boolean(first) && Boolean(second);`.',
          bn: '`result = Boolean(first) && Boolean(second);` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { first: true, second: 'hi' }, expected: true },
          { id: 'v2', vars: { first: 1, second: 0 }, expected: false },
        ],
        hiddenTests: [
          { id: 'h1', vars: { first: 'false', second: 42 }, expected: true },
          { id: 'h2', vars: { first: '', second: 'ok' }, expected: false },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: Boolean & Truthy/Falsy Values', bn: 'MDN: Boolean ও Truthy/Falsy' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean',
      },
      {
        title: { en: 'Google Search: JavaScript Truthy vs Falsy Values', bn: 'Google: JavaScript Truthy বনাম Falsy' },
        source: 'Google',
        type: 'article',
        url: 'https://www.google.com/search?q=javascript+boolean+truthy+falsy+values',
      },
      {
        title: { en: 'YouTube: Booleans & Truthy/Falsy Explained', bn: 'YouTube: বুলিয়ান ও Truthy/Falsy ভিডিও' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+boolean+truthy+falsy+explained',
      },
    ],
  },

  'data-type-null': {
    extraQuizzes: [
      {
        question: {
          en: 'What does `typeof null` return in JavaScript (famous historical quirk)?',
          bn: 'JavaScript-এ `typeof null` চালালে কী রিটার্ন হয়?',
        },
        options: {
          en: ['"object"', '"null"', '"undefined"', '"boolean"'],
          bn: ['"object"', '"null"', '"undefined"', '"boolean"'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Because of a legacy quirk from JS v1, typeof null returns "object". Always check value === null directly.',
          bn: 'প্রাচীন বাগের কারণে typeof null দেখায় "object", তাই সরাসরি value === null দিয়ে পরীক্ষা করতে হয়।',
        },
      },
      {
        question: {
          en: 'When is `null` typically assigned by a programmer?',
          bn: 'প্রোগ্রামাররা সাধারণত কখন `null` ব্যবহার করেন?',
        },
        options: {
          en: [
            'To intentionally represent an empty or absent value',
            'When a variable is never declared',
            'To store decimal numbers',
            'To loop through arrays',
          ],
          bn: [
            'ইচ্ছাকৃতভাবে কোনো মান বর্তমানে খালি বা নেই তা বোঝাতে',
            'যখন ভেরিয়েবল ডিক্লেয়ার করা হয়নি',
            'দশমিক সংখ্যা রাখতে',
            'লুপ চালাতে',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'null explicitly signals "no object / intentionally empty", whereas undefined means unassigned.',
          bn: 'null দিয়ে প্রোগ্রামার ইচ্ছাকৃতভাবে মান শূন্য বা খালি রাখেন।',
        },
      },
      {
        question: {
          en: 'What happens if you try to access `user.name` when `user` is `null`?',
          bn: '`user` যদি `null` হয়, তবে `user.name` পড়তে গেলে কী হবে?',
        },
        options: {
          en: ['TypeError is thrown', 'Returns ""', 'Returns false', 'Returns 0'],
          bn: ['TypeError তৈরি হবে', '"" রিটার্ন হবে', 'false রিটার্ন হবে', '0 রিটার্ন হবে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Reading properties on null throws a TypeError. Use optional chaining `user?.name` or guard `if (user !== null)`.',
          bn: 'null-এর প্রপার্টি পড়তে গেলে TypeError হয়; তাই `user?.name` বা `if (user)` ব্যবহার করতে হয়।',
        },
      },
      {
        question: {
          en: 'What does `null === undefined` evaluate to?',
          bn: '`null === undefined`-এর মান কী?',
        },
        options: {
          en: ['false', 'true', 'null', 'TypeError'],
          bn: ['false', 'true', 'null', 'TypeError'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Strict equality (===) checks both value and type, so null === undefined is false.',
          bn: '=== টাইপসহ তুলনা করে বলে null === undefined হয় false।',
        },
      },
      {
        question: {
          en: 'What does `null ?? "Guest"` evaluate to?',
          bn: '`null ?? "Guest"`-এর ফলাফল কী?',
        },
        options: {
          en: ['"Guest"', 'null', 'undefined', 'false'],
          bn: ['"Guest"', 'null', 'undefined', 'false'],
        },
        correctIndex: 0,
        explanation: {
          en: 'The nullish coalescing operator `??` returns the right-hand fallback when the left side is null or undefined.',
          bn: '?? অপারেটর বাম পাশ null বা undefined হলে ডান পাশের ডিফল্ট মান রিটার্ন করে।',
        },
      },
    ],
    codeExams: [
      {
        id: 'data-type-null-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: Safe Profile Reader', bn: 'পরীক্ষা ১: নিরাপদ প্রোফাইল নাম পড়া' },
        prompt: {
          en: 'Variable `user` is in scope (it may be an object or `null`/`undefined`). Store `user.name` in `result` if `user` is not null/undefined and `user.name` is non-empty; otherwise set `result = "Anonymous"`.',
          bn: '`user` ভেরিয়েবলটি অবজেক্ট বা `null`/`undefined` হতে পারে। `user?.name` থাকলে সেটি, নাহলে ক্র্যাশ না করে `result`-এ `"Anonymous"` রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { user: { name: 'Nadia' } },
        starterCode: `// Variable in scope: user\nlet result;\n`,
        hint: {
          en: 'Use `result = user?.name || "Anonymous";`.',
          bn: '`result = user?.name || "Anonymous";` ব্যবহার করুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { user: { name: 'Nadia' } }, expected: 'Nadia' },
          { id: 'v2', vars: { user: null }, expected: 'Anonymous' },
        ],
        hiddenTests: [
          { id: 'h1', vars: { user: undefined }, expected: 'Anonymous' },
          { id: 'h2', vars: { user: { name: '' } }, expected: 'Anonymous' },
        ],
      },
      {
        id: 'data-type-null-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Replace Only null With Fallback', bn: 'পরীক্ষা ২: শুধুমাত্র null হলে বিকল্প মান দেওয়া' },
        prompt: {
          en: 'Variables `value` and `fallback` are in scope. Store `fallback` in `result` ONLY when `value === null` (keeping `0`, `false`, and `""` intact).',
          bn: 'শুধুমাত্র `value === null` হলে `result`-এ `fallback` রাখুন; নাহলে `value` রাখুন (`0`, `false` বা `""` বদলাবেন না)।',
        },
        outputVar: 'result',
        sampleVars: { value: null, fallback: 'Empty' },
        starterCode: `// Variables in scope: value, fallback\nlet result;\n`,
        hint: {
          en: 'Write `result = value === null ? fallback : value;`.',
          bn: '`result = value === null ? fallback : value;` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { value: null, fallback: 'Empty' }, expected: 'Empty' },
          { id: 'v2', vars: { value: 0, fallback: 100 }, expected: 0 },
        ],
        hiddenTests: [
          { id: 'h1', vars: { value: false, fallback: true }, expected: false },
          { id: 'h2', vars: { value: '', fallback: 'Default' }, expected: '' },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: null value in JavaScript', bn: 'MDN: null সম্পর্কিত ডকুমেন্টেশন' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null',
      },
      {
        title: { en: 'Google Search: null vs undefined in JavaScript', bn: 'Google: null বনাম undefined পার্থক্য' },
        source: 'Google',
        type: 'article',
        url: 'https://www.google.com/search?q=null+vs+undefined+in+javascript',
      },
      {
        title: { en: 'YouTube: Null vs Undefined Explained', bn: 'YouTube: Null এবং Undefined-এর পার্থক্য' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+null+vs+undefined+explained',
      },
    ],
  },

  'data-type-undefined': {
    extraQuizzes: [
      {
        question: {
          en: 'What value does a `let x;` variable hold before any assignment?',
          bn: 'কোনো মান না দিয়ে শুধু `let x;` লিখলে `x`-এর মান কী থাকে?',
        },
        options: {
          en: ['undefined', 'null', '0', '""'],
          bn: ['undefined', 'null', '0', '""'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Variables declared with let/var without initialization automatically start with the value `undefined`.',
          bn: 'মান না দিয়ে ডিক্লেয়ার করা ভেরিয়েবলের প্রাথমিক মান স্বয়ংক্রিয়ভাবে undefined হয়।',
        },
      },
      {
        question: {
          en: 'What does a function return if it has no `return` statement?',
          bn: 'কোনো ফাংশনের ভেতর `return` না থাকলে সেটি কী রিটার্ন করে?',
        },
        options: {
          en: ['undefined', 'null', 'true', '0'],
          bn: ['undefined', 'null', 'true', '0'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Every JavaScript function without an explicit return value implicitly returns undefined.',
          bn: 'return না থাকলে JavaScript ফাংশন স্বয়ংক্রিয়ভাবে undefined রিটার্ন করে।',
        },
      },
      {
        question: {
          en: 'What does `typeof undefined` return?',
          bn: '`typeof undefined`-এর ফলাফল কী?',
        },
        options: {
          en: ['"undefined"', '"object"', '"null"', '"void"'],
          bn: ['"undefined"', '"object"', '"null"', '"void"'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Unlike null, typeof undefined accurately evaluates to the string "undefined".',
          bn: 'typeof undefined সঠিকভাবে "undefined" স্ট্রিং রিটার্ন করে।',
        },
      },
      {
        question: {
          en: 'When an object `{ a: 1 }` is queried for missing key `obj.b`, what is returned?',
          bn: '`{ a: 1 }` অবজেক্টে `obj.b` না থাকলে কী রিটার্ন হয়?',
        },
        options: {
          en: ['undefined', 'null', 'SyntaxError', '0'],
          bn: ['undefined', 'null', 'SyntaxError', '0'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Accessing a non-existent property on an object returns undefined.',
          bn: 'অবজেক্টে যে কী নেই তা পড়তে গেলে undefined পাওয়া যায়।',
        },
      },
      {
        question: {
          en: 'How can a function parameter gracefully replace `undefined` with a fallback value?',
          bn: 'ফাংশনের প্যারামিটার `undefined` হলে সহজেই ডিফল্ট মান বসানো যায় কীভাবে?',
        },
        options: {
          en: [
            'Using default parameters like `function greet(name = "Guest")`',
            'Using `name === null`',
            'Declaring `const name` twice',
            'Using `typeof` inside parameters',
          ],
          bn: [
            'ডিফল্ট প্যারামিটার ব্যবহার করে, যেমন `function greet(name = "Guest")`',
            '`name === null` লিখে',
            'দুইবার `const name` লিখে',
            'প্যারামিটারের ভেতর typeof দিয়ে',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'ES6 default parameters trigger whenever the passed argument is missing or strictly undefined.',
          bn: 'আর্গুমেন্ট না দিলে বা undefined হলে ডিফল্ট প্যারামিটার কাজ করে।',
        },
      },
    ],
    codeExams: [
      {
        id: 'data-type-undefined-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: Undefined Greeting Fallback', bn: 'পরীক্ষা ১: Undefined নামের জন্য ডিফল্ট সম্ভাষণ' },
        prompt: {
          en: 'Variable `rawName` is in scope (it may be `undefined`). If `rawName === undefined`, use `"Learner"`, then store `"Welcome, <name>!"` in `result`.',
          bn: '`rawName` ভেরিয়েবলটি `undefined` হতে পারে। `rawName === undefined` হলে `"Learner"` ব্যবহার করে `result`-এ `"Welcome, <name>!"` রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { rawName: 'Tariq' },
        starterCode: `// Variable in scope: rawName\nlet result;\n`,
        hint: {
          en: 'Check `const resolved = rawName === undefined ? "Learner" : rawName; result = \`Welcome, \${resolved}!\`;`.',
          bn: '`const resolved = rawName === undefined ? "Learner" : rawName; result = \`Welcome, \${resolved}!\`;` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { rawName: 'Tariq' }, expected: 'Welcome, Tariq!' },
          { id: 'v2', vars: { rawName: undefined }, expected: 'Welcome, Learner!' },
        ],
        hiddenTests: [
          { id: 'h1', vars: { rawName: 'Amina' }, expected: 'Welcome, Amina!' },
        ],
      },
      {
        id: 'data-type-undefined-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Fallback Only When undefined', bn: 'পরীক্ষা ২: অনির্ধারিত মানের জন্য ডিফল্ট' },
        prompt: {
          en: 'Variables `value` and `fallback` are in scope. Set `result` to `value` unless `value === undefined`, in which case use `fallback` (preserve `0`, `false`, and `null`!).',
          bn: '`value` যদি `undefined` হয় তবে `fallback` দিন, নাহলে `value` রাখুন (`0`, `false` বা `null` বদলাবেন না) এবং `result`-এ সংরক্ষণ করুন।',
        },
        outputVar: 'result',
        sampleVars: { value: undefined, fallback: 14 },
        starterCode: `// Variables in scope: value, fallback\nlet result;\n`,
        hint: {
          en: 'Write `result = value !== undefined ? value : fallback;`.',
          bn: '`result = value !== undefined ? value : fallback;` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { value: undefined, fallback: 14 }, expected: 14 },
          { id: 'v2', vars: { value: false, fallback: true }, expected: false },
        ],
        hiddenTests: [
          { id: 'h1', vars: { value: 0, fallback: 3 }, expected: 0 },
          { id: 'h2', vars: { value: null, fallback: 'bn' }, expected: null },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: undefined Global Property', bn: 'MDN: undefined ডকুমেন্টেশন' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/undefined',
      },
      {
        title: { en: 'JavaScript.info: Data Types Overview', bn: 'JavaScript.info: সব ডাটা টাইপের সংক্ষিপ্তসার' },
        source: 'JavaScript.info',
        type: 'article',
        url: 'https://javascript.info/types',
      },
      {
        title: { en: 'YouTube: Understanding undefined in JavaScript', bn: 'YouTube: JavaScript-এ undefined বোঝা' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+undefined+data+type+tutorial',
      },
    ],
  },
};
