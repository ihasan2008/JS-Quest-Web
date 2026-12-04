export const FINAL_ASSESSMENT_PASS_QUIZ_MIN = 4;

export const FINAL_ASSESSMENT_QUIZ = [
  {
    id: 'fa-q1',
    topicArea: { en: 'Scope & Closures', bn: 'স্কোপ ও ক্লোজার' },
    prompt: {
      en: 'What will the following code log when executed?',
      bn: 'নিচের কোডটি চালালে কনসোলে কী আউটপুট আসবে?',
    },
    code: `function makeCounter(start) {
  let count = start;
  return function () {
    count += 2;
    return count;
  };
}
const next = makeCounter(3);
console.log(next(), next());`,
    options: [
      { id: 'a', text: '5 5' },
      { id: 'b', text: '5 7' },
      { id: 'c', text: '3 5' },
      { id: 'd', text: 'ReferenceError' },
    ],
    correctOptionId: 'b',
    explanation: {
      en: 'The returned inner function forms a closure over the same `count` binding initialized to 3, incrementing it by 2 on each call (5, then 7).',
      bn: 'রিটার্ন করা ইনার ফাংশনটি `count` ভেরিয়েবলের ওপর ক্লোজার তৈরি করে। শুরুতে মান ৩ থাকে এবং প্রতিবার কল করলে ২ করে বেড়ে যথাক্রমে ৫ ও ৭ হয়।',
    },
  },
  {
    id: 'fa-q2',
    topicArea: { en: 'Operators & Equality', bn: 'অপারেটর ও ইকুয়ালিটি' },
    prompt: {
      en: 'Which expression evaluates to `true` in JavaScript without type coercion?',
      bn: 'কোন এক্সপ্রেশনটি টাইপ কোয়ার্শন ছাড়াই JavaScript-এ `true` রিটার্ন করে?',
    },
    code: null,
    options: [
      { id: 'a', text: '"42" === 42' },
      { id: 'b', text: 'null === undefined' },
      { id: 'c', text: 'Object.is(NaN, NaN)' },
      { id: 'd', text: 'NaN === NaN' },
    ],
    correctOptionId: 'c',
    explanation: {
      en: 'Strict equality (`===`) returns `false` for `NaN === NaN`, whereas `Object.is(NaN, NaN)` accurately evaluates to `true` without coercion.',
      bn: 'স্ট্রিক্ট ইকুয়ালিটি (`===`) দিয়ে `NaN === NaN` তুলনা করলে `false` আসে, কিন্তু `Object.is(NaN, NaN)` কোনো কোয়ার্শন ছাড়াই `true` দেয়।',
    },
  },
  {
    id: 'fa-q3',
    topicArea: { en: 'Arrays & Immutability', bn: 'অ্যারে ও ইমিউটেবিলিটি' },
    prompt: {
      en: 'What is logged by `nums` and `doubled` below?',
      bn: 'নিচের কোডে `nums` এবং `doubled`-এর মান কী হবে?',
    },
    code: `const nums = [1, 2, 3];
const doubled = nums.map((n) => n * 2);
console.log(nums.length, doubled[2]);`,
    options: [
      { id: 'a', text: '3 6' },
      { id: 'b', text: '6 6' },
      { id: 'c', text: '3 4' },
      { id: 'd', text: '3 undefined' },
    ],
    correctOptionId: 'a',
    explanation: {
      en: '`Array.prototype.map` returns a new array without mutating the original `nums` array, so `nums.length` stays 3 and `doubled[2]` is 6.',
      bn: '`map()` মূল অ্যারে `nums`-কে পরিবর্তন না করে নতুন একটি অ্যারে রিটার্ন করে; তাই `nums.length` ৩ থাকে এবং `doubled[2]` হয় ৬।',
    },
  },
  {
    id: 'fa-q4',
    topicArea: { en: 'Control Flow & Loops', bn: 'কন্ট্রোল ফ্লো ও লুপ' },
    prompt: {
      en: 'What is the final value of `total`?',
      bn: '`total`-এর চূড়ান্ত মান কত হবে?',
    },
    code: `let total = 0;
for (let i = 1; i <= 5; i++) {
  if (i % 2 === 0) continue;
  total += i;
}
console.log(total);`,
    options: [
      { id: 'a', text: '6' },
      { id: 'b', text: '9' },
      { id: 'c', text: '15' },
      { id: 'd', text: '5' },
    ],
    correctOptionId: 'b',
    explanation: {
      en: '`continue` skips even numbers (2 and 4), so `total` sums the odd values 1 + 3 + 5 = 9.',
      bn: '`continue` জোড় সংখ্যাগুলো (২ ও ৪) বাদ দেয়, তাই বিজোড় সংখ্যা ১ + ৩ + ৫ = ৯ যোগ হয়।',
    },
  },
  {
    id: 'fa-q5',
    topicArea: { en: 'Debugging & Error Handling', bn: 'ডিবাগিং ও এরর হ্যান্ডলিং' },
    prompt: {
      en: 'What does `parsePort("abc")` return?',
      bn: '`parsePort("abc")` ফাংশনটি কী রিটার্ন করবে?',
    },
    code: `function parsePort(raw) {
  try {
    const n = Number(raw);
    if (!Number.isInteger(n) || n <= 0) {
      throw new Error("Invalid port");
    }
    return n;
  } catch (err) {
    return 3000;
  }
}`,
    options: [
      { id: 'a', text: 'NaN' },
      { id: 'b', text: '0' },
      { id: 'c', text: '3000' },
      { id: 'd', text: 'Uncaught Error' },
    ],
    correctOptionId: 'c',
    explanation: {
      en: '`Number("abc")` is `NaN`, so `Number.isInteger(n)` is `false`. The thrown `Error` is caught by `catch`, which returns the fallback `3000`.',
      bn: '`Number("abc")` হলো `NaN`, যা পূর্ণসংখ্যা নয়। ফলে থ্রো হওয়া `Error`টি `catch` ব্লকে ধরা পড়ে এবং ফলব্যাক মান `3000` রিটার্ন করে।',
    },
  },
];

export const FINAL_ASSESSMENT_CODING = [
  {
    id: 'fa-code-transactions',
    title: {
      en: 'Assessment Task 1: Category Expense Summarizer',
      bn: 'মূল্যায়ন কাজ ১: ক্যাটাগরি অনুযায়ী ব্যয় সারাংশ',
    },
    functionName: 'summarizeCategories',
    description: {
      en: 'Write a function `summarizeCategories(entries)` that accepts an array of objects `{ category, amount }`. Ignore any invalid entries where `amount` is not a finite positive number (`<= 0` or not a number) or `category` is empty/non-string. Return an object mapping each trimmed category name to its total rounded to 2 decimal places.',
      bn: '`summarizeCategories(entries)` ফাংশনটি লিখুন যা `{ category, amount }` অবজেক্টের অ্যারে গ্রহণ করে। যেসব এন্ট্রিতে `amount` সসীম ধনাত্মক সংখ্যা নয় (`<= 0` বা সংখ্যা নয়) অথবা `category` খালি বা স্ট্রিং নয়, সেগুলো বাদ দিন। প্রতিটি ট্রিম করা ক্যাটাগরির মোট যোগফল ২ দশমিক স্থান পর্যন্ত রাউন্ড করে একটি অবজেক্ট আকারে রিটার্ন করুন।',
    },
    starterCode: `function summarizeCategories(entries) {
  // Return an object of { [trimmedCategory]: totalAmount }
  
}
`,
    visibleTests: [
      {
        id: 't1',
        label: 'Valid entries grouped by trimmed category',
        args: [
          [
            { category: 'books', amount: 12.5 },
            { category: ' books ', amount: 7.5 },
            { category: 'tools', amount: 25 },
          ],
        ],
        expected: { books: 20, tools: 25 },
      },
      {
        id: 't2',
        label: 'Filters invalid amounts and empty categories',
        args: [
          [
            { category: 'food', amount: 10 },
            { category: 'food', amount: -5 },
            { category: '  ', amount: 100 },
            { category: 'food', amount: '12' },
          ],
        ],
        expected: { food: 10 },
      },
    ],
    hiddenTests: [
      {
        id: 'h1',
        args: [[]],
        expected: {},
      },
      {
        id: 'h2',
        args: [
          [
            { category: 'cloud', amount: 0.1 },
            { category: 'cloud', amount: 0.2 },
            { category: 'cloud', amount: Infinity },
            null,
          ],
        ],
        expected: { cloud: 0.3 },
      },
    ],
  },
  {
    id: 'fa-code-safe-json',
    title: {
      en: 'Assessment Task 2: Safe JSON Tag Extractor',
      bn: 'মূল্যায়ন কাজ ২: নিরাপদ JSON ট্যাগ এক্সট্র্যাক্টর',
    },
    functionName: 'extractUniqueTags',
    description: {
      en: 'Write a function `extractUniqueTags(jsonStrings)` that receives an array of JSON strings. Each valid JSON object may have a `tags` array of strings. Safely skip malformed JSON strings or non-object payloads using `try/catch`, collect all non-empty trimmed strings from `tags`, deduplicate them, and return them sorted alphabetically (`localeCompare` or standard ASCII sort).',
      bn: '`extractUniqueTags(jsonStrings)` ফাংশনটি লিখুন যা JSON স্ট্রিংয়ের একটি অ্যারে নেয়। প্রতিটি বৈধ JSON অবজেক্টে `tags` নামের স্ট্রিং অ্যারে থাকতে পারে। `try/catch` ব্যবহার করে ত্রুটিপূর্ণ JSON বা ভুল ডাটা নিরাপদে এড়িয়ে যান, `tags` থেকে সব খালি-নয় ট্রিম করা স্ট্রিং সংগ্রহ করে ডুপ্লিকেট বাদ দিন এবং বর্ণানুক্রমিকভাবে সাজিয়ে রিটার্ন করুন।',
    },
    starterCode: `function extractUniqueTags(jsonStrings) {
  // Parse each string safely with try/catch and return sorted unique tags
  
}
`,
    visibleTests: [
      {
        id: 't1',
        label: 'Parses valid records and ignores malformed JSON',
        args: [
          [
            '{"tags":["js","arrays"]}',
            '{bad json}',
            '{"tags":[" js ","loops"]}',
          ],
        ],
        expected: ['arrays', 'js', 'loops'],
      },
      {
        id: 't2',
        label: 'Handles missing or non-array tags safely',
        args: [
          [
            '{"name":"demo"}',
            '{"tags":["dom", "", 42, "api"]}',
            'null',
          ],
        ],
        expected: ['api', 'dom'],
      },
    ],
    hiddenTests: [
      {
        id: 'h1',
        args: [[]],
        expected: [],
      },
      {
        id: 'h2',
        args: [
          [
            '{"tags":["scope","closures","scope"]}',
            '[{"tags":["ignored"]}]',
            '{"tags":["async"]}',
          ],
        ],
        expected: ['async', 'closures', 'scope'],
      },
    ],
  },
];
