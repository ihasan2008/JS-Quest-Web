import { EXTRA_BEGINNER_AND_EASY_PROBLEMS } from './tierBeginnerEasy.js';
import { EXTRA_MEDIUM_PROBLEMS } from './tierMedium.js';
import { EXTRA_HARD_PROBLEMS } from './tierHard.js';
import { EXTRA_ADVANCED_AND_EXPERT_PROBLEMS } from './tierAdvancedExpert.js';
import { buildBasicProblemsPack } from './packBasic333.js';
import { buildIntermediateProblemsPack } from './packIntermediate333.js';
import { buildAdvancedProblemsPack } from './packAdvanced333.js';

export const DIFFICULTY_TIERS = ['Easy', 'Medium', 'Hard'];
export const LEVEL_GROUPS = ['Easy', 'Medium', 'Hard'];

export function getProblemLevel(problemOrDifficulty) {
  return getProblemXpTier(problemOrDifficulty);
}

export function getProblemXpTier(problemOrDifficulty) {
  const diff = typeof problemOrDifficulty === 'string'
    ? problemOrDifficulty
    : problemOrDifficulty?.difficulty;
  if (diff === 'Beginner' || diff === 'Easy') return 'Easy';
  if (diff === 'Medium') return 'Medium';
  return 'Hard';
}

export function getProblemXpReward(problemOrDifficulty) {
  const tier = getProblemXpTier(problemOrDifficulty);
  if (tier === 'Easy') return 25;
  if (tier === 'Medium') return 50;
  return 100;
}

export const PROBLEM_CATEGORIES = [
  'variables-types',
  'operators-math',
  'control-flow',
  'strings',
  'functions-recursion',
  'arrays',
  'objects-maps',
  'debugging-algorithms',
];

const BASE_PROBLEMS = [
  // ============================
  // BEGINNER (3)
  // ============================
  {
    id: 'sum-of-two',
    difficulty: 'Beginner',
    category: 'operators-math',
    linkedTopicId: 'op-arithmetic',
    xpReward: 25,
    title: {
      en: 'Sum of Two Numbers',
      bn: 'দুটি সংখ্যার যোগফল',
    },
    description: {
      en: 'Write a function addNumbers(a, b) that takes two numbers and returns their sum.',
      bn: 'addNumbers(a, b) নামে একটি ফাংশন লিখুন যা দুটি সংখ্যা ইনপুট নিয়ে তাদের যোগফল রিটার্ন করবে।',
    },
    constraints: {
      en: ['Both a and b are valid JavaScript numbers (can be negative, zero, or decimals).'],
      bn: ['a এবং b উভয়ই বৈধ JavaScript নাম্বার (ঋণাত্মক, শূন্য বা দশমিক হতে পারে)।'],
    },
    functionName: 'addNumbers',
    starterCode: `function addNumbers(a, b) {
  // Return the sum of a and b
  
}`,
    examples: [
      {
        inputDisplay: 'addNumbers(4, 7)',
        outputDisplay: '11',
        explanation: {
          en: '4 + 7 equals 11.',
          bn: '৪ + ৭ সমান ১১।',
        },
      },
      {
        inputDisplay: 'addNumbers(-3, 5)',
        outputDisplay: '2',
        explanation: {
          en: '-3 + 5 equals 2.',
          bn: '-৩ + ৫ সমান ২।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Positive integers', bn: 'ধনাত্মক পূর্ণসংখ্যা' }, args: [4, 7], expected: 11 },
      { id: 'v2', label: { en: 'Negative and positive', bn: 'ঋণাত্মক ও ধনাত্মক' }, args: [-3, 5], expected: 2 },
    ],
    hiddenTests: [
      { id: 'h1', args: [0, 0], expected: 0 },
      { id: 'h2', args: [-12, -8], expected: -20 },
      { id: 'h3', args: [1.5, 2.5], expected: 4 },
    ],
    hints: {
      en: [
        'Use the addition operator (+) to combine a and b.',
        'Remember to use the return keyword instead of console.log.',
      ],
      bn: [
        'a এবং b যোগ করতে + অপারেটর ব্যবহার করুন।',
        'console.log-এর বদলে অবশ্যই return কীওয়ার্ড দিয়ে মান ফেরত পাঠাতে হবে।',
      ],
    },
    solution: {
      code: `function addNumbers(a, b) {
  return a + b;
}`,
      explanation: {
        en: 'The + operator adds two numeric operands directly in constant time.',
        bn: '+ অপারেটর সরাসরি দুটি সংখ্যার যোগফল নির্ণয় করে এবং ফাংশনটি তা রিটার্ন করে।',
      },
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'greeting-formatter',
    difficulty: 'Beginner',
    category: 'variables-types',
    linkedTopicId: 'data-type-string',
    xpReward: 25,
    title: {
      en: 'Clean Greeting Formatter',
      bn: 'সঠিক শুভেচ্ছা বার্তা তৈরি',
    },
    description: {
      en: 'Write a function formatGreeting(name) that trims leading/trailing whitespace from name and returns "Hello, <name>!". If the trimmed name is empty, return "Hello, Learner!".',
      bn: 'formatGreeting(name) নামে একটি ফাংশন লিখুন যা name-এর দুই পাশের বাড়তি স্পেস বাদ দিয়ে "Hello, <name>!" রিটার্ন করবে। যদি স্পেস বাদ দেওয়ার পর নাম খালি থাকে, তবে "Hello, Learner!" রিটার্ন করুন।',
    },
    constraints: {
      en: ['name is always a string (may contain extra spaces or be empty).'],
      bn: ['name সবসময় একটি স্ট্রিং হবে (অতিরিক্ত স্পেস বা খালি স্ট্রিং হতে পারে)।'],
    },
    functionName: 'formatGreeting',
    starterCode: `function formatGreeting(name) {
  // Trim whitespace and handle empty names
  
}`,
    examples: [
      {
        inputDisplay: 'formatGreeting("  Ayesha  ")',
        outputDisplay: '"Hello, Ayesha!"',
        explanation: {
          en: 'Trimming spaces yields "Ayesha", formatted into "Hello, Ayesha!".',
          bn: 'দুই পাশের স্পেস বাদ দিলে "Ayesha" পাওয়া যায়, যা "Hello, Ayesha!" তৈরি করে।',
        },
      },
      {
        inputDisplay: 'formatGreeting("   ")',
        outputDisplay: '"Hello, Learner!"',
        explanation: {
          en: 'After trimming, the string is empty so the default fallback "Learner" is used.',
          bn: 'স্পেস বাদ দেওয়ার পর স্ট্রিংটি খালি থাকায় ডিফল্ট "Learner" ব্যবহৃত হয়েছে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Trimmed name', bn: 'স্পেসসহ নাম' }, args: ['  Ayesha  '], expected: 'Hello, Ayesha!' },
      { id: 'v2', label: { en: 'Blank string fallback', bn: 'খালি স্ট্রিং ফলব্যাক' }, args: ['   '], expected: 'Hello, Learner!' },
    ],
    hiddenTests: [
      { id: 'h1', args: ['HaSaN'], expected: 'Hello, HaSaN!' },
      { id: 'h2', args: [''], expected: 'Hello, Learner!' },
      { id: 'h3', args: ['  Tariq Rahman '], expected: 'Hello, Tariq Rahman!' },
    ],
    hints: {
      en: [
        'Call name.trim() first and store it in a const variable.',
        'Use a ternary or if statement to check if cleanedName === "".',
      ],
      bn: [
        'প্রথমে name.trim() কল করে একটি ভেরিয়েবলে রাখুন।',
        'cleanedName === "" কিনা তা if বা ternary অপারেটর দিয়ে যাচাই করুন।',
      ],
    },
    solution: {
      code: `function formatGreeting(name) {
  const cleaned = name.trim();
  const target = cleaned.length > 0 ? cleaned : 'Learner';
  return \`Hello, \${target}!\`;
}`,
      explanation: {
        en: 'String.prototype.trim() removes surrounding spaces without altering internal spaces, and template literals build the final greeting cleanly.',
        bn: 'trim() দুই পাশের স্পেস সরায় এবং টেমপ্লেট লিটারাল ব্যবহার করে পরিচ্ছন্নভাবে শুভেচ্ছা বার্তা তৈরি হয়।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'even-or-odd',
    difficulty: 'Beginner',
    category: 'control-flow',
    linkedTopicId: 'cf-if-else',
    xpReward: 25,
    title: {
      en: 'Even or Odd Classifier',
      bn: 'জোড় না বিজোড় নির্ণয়',
    },
    description: {
      en: 'Write a function checkParity(n) that returns "Even" if integer n is divisible by 2, or "Odd" otherwise.',
      bn: 'checkParity(n) নামে একটি ফাংশন লিখুন যা পূর্ণসংখ্যা n ২ দ্বারা বিভাজ্য হলে "Even" এবং না হলে "Odd" রিটার্ন করবে।',
    },
    constraints: {
      en: ['n is an integer (can be negative, zero, or positive).'],
      bn: ['n একটি পূর্ণসংখ্যা (ঋণাত্মক, শূন্য বা ধনাত্মক হতে পারে)।'],
    },
    functionName: 'checkParity',
    starterCode: `function checkParity(n) {
  // Return "Even" or "Odd"
  
}`,
    examples: [
      {
        inputDisplay: 'checkParity(8)',
        outputDisplay: '"Even"',
        explanation: {
          en: '8 % 2 === 0, so it is Even.',
          bn: '৮ % ২ === ০, তাই এটি Even।',
        },
      },
      {
        inputDisplay: 'checkParity(-7)',
        outputDisplay: '"Odd"',
        explanation: {
          en: '-7 % 2 !== 0, so it is Odd.',
          bn: '-৭ % ২ !== ০, তাই এটি Odd।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Even integer', bn: 'জোড় সংখ্যা' }, args: [8], expected: 'Even' },
      { id: 'v2', label: { en: 'Negative odd integer', bn: 'ঋণাত্মক বিজোড় সংখ্যা' }, args: [-7], expected: 'Odd' },
    ],
    hiddenTests: [
      { id: 'h1', args: [0], expected: 'Even' },
      { id: 'h2', args: [-4], expected: 'Even' },
      { id: 'h3', args: [101], expected: 'Odd' },
    ],
    hints: {
      en: [
        'Use the modulo operator (%) to find the remainder when dividing by 2.',
        'Check n % 2 === 0 rather than n % 2 === 1 so negative odd numbers (-7 % 2 === -1) work too.',
      ],
      bn: [
        '২ দিয়ে ভাগশেষ বের করতে মডুলো অপারেটর (%) ব্যবহার করুন।',
        'ঋণাত্মক বিজোড় সংখ্যার ক্ষেত্রে (-7 % 2 === -1 হয়), তাই n % 2 === 0 যাচাই করা সবচেয়ে নিরাপদ।',
      ],
    },
    solution: {
      code: `function checkParity(n) {
  return n % 2 === 0 ? 'Even' : 'Odd';
}`,
      explanation: {
        en: 'Checking remainder === 0 handles positive, negative, and zero integers accurately.',
        bn: 'ভাগশেষ শূন্য কিনা যাচাই করলে ধনাত্মক, ঋণাত্মক এবং শূন্য—সব পূর্ণসংখ্যার ক্ষেত্রেই সঠিক ফল পাওয়া যায়।',
      },
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
    },
  },

  // ============================
  // EASY (3)
  // ============================
  {
    id: 'celsius-to-fahrenheit',
    difficulty: 'Easy',
    category: 'operators-math',
    linkedTopicId: 'op-arithmetic',
    xpReward: 40,
    title: {
      en: 'Celsius to Fahrenheit Converter',
      bn: 'সেলসিয়াস থেকে ফারেনহাইট রূপান্তর',
    },
    description: {
      en: 'Write a function toFahrenheit(celsius) that converts a Celsius temperature to Fahrenheit using (celsius * 9 / 5) + 32, rounded to 2 decimal places as a Number.',
      bn: 'toFahrenheit(celsius) নামে একটি ফাংশন লিখুন যা (celsius * 9 / 5) + 32 সূত্র ব্যবহার করে সেলসিয়াস তাপমাত্রাকে ফারেনহাইটে রূপান্তর করবে এবং সর্বোচ্চ ২ দশমিক স্থান পর্যন্ত Number হিসেবে রিটার্ন করবে।',
    },
    constraints: {
      en: ['Return a JavaScript number (not a string).'],
      bn: ['ফলাফল অবশ্যই Number টাইপের হতে হবে (String নয়)।'],
    },
    functionName: 'toFahrenheit',
    starterCode: `function toFahrenheit(celsius) {
  // Convert Celsius to Fahrenheit rounded to 2 decimal places
  
}`,
    examples: [
      {
        inputDisplay: 'toFahrenheit(0)',
        outputDisplay: '32',
        explanation: {
          en: '(0 * 9 / 5) + 32 = 32.',
          bn: '(০ * ৯ / ৫) + ৩২ = ৩২।',
        },
      },
      {
        inputDisplay: 'toFahrenheit(36.6)',
        outputDisplay: '97.88',
        explanation: {
          en: '(36.6 * 9 / 5) + 32 = 97.88.',
          bn: '(৩৬.৬ * ৯ / ৫) + ৩২ = ৯৭.৮৮।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Freezing point', bn: 'হিমাঙ্ক (0°C)' }, args: [0], expected: 32 },
      { id: 'v2', label: { en: 'Decimal body temp', bn: 'দশমিক তাপমাত্রা' }, args: [36.6], expected: 97.88 },
    ],
    hiddenTests: [
      { id: 'h1', args: [100], expected: 212 },
      { id: 'h2', args: [-40], expected: -40 },
      { id: 'h3', args: [21.11], expected: 70 },
    ],
    hints: {
      en: [
        'Use Math.round(value * 100) / 100 or Number(value.toFixed(2)).',
        'Remember Number((70.00)) turns back into 70 cleanly.',
      ],
      bn: [
        '২ দশমিক স্থান পর্যন্ত রাউন্ড করতে Math.round(value * 100) / 100 অথবা Number(value.toFixed(2)) ব্যবহার করুন।',
        'Number() দিয়ে কনভার্ট করলে ফলাফল স্ট্রিং নয়, সংখ্যায় থাকবে।',
      ],
    },
    solution: {
      code: `function toFahrenheit(celsius) {
  const fahrenheit = (celsius * 9) / 5 + 32;
  return Math.round(fahrenheit * 100) / 100;
}`,
      explanation: {
        en: 'Multiplying by 100, rounding with Math.round, and dividing by 100 avoids floating-point representation artifacts while returning a numeric type.',
        bn: '১০০ দিয়ে গুণ করে Math.round করে আবার ১০০ দিয়ে ভাগ করলে দশমিকের সূক্ষ্ম ত্রুটি এড়িয়ে Number পাওয়া যায়।',
      },
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'reverse-string',
    difficulty: 'Easy',
    category: 'strings',
    linkedTopicId: 'data-type-string',
    xpReward: 40,
    title: {
      en: 'Reverse a String',
      bn: 'স্ট্রিং উল্টে দেওয়া',
    },
    description: {
      en: 'Write a function reverseText(str) that returns a new string with all characters of str in reverse order.',
      bn: 'reverseText(str) নামে একটি ফাংশন লিখুন যা ইনপুট স্ট্রিং str-এর অক্ষরগুলোকে উল্টো ক্রমে সাজিয়ে নতুন একটি স্ট্রিং রিটার্ন করবে।',
    },
    constraints: {
      en: ['0 <= str.length <= 10000', 'Handle empty strings cleanly.'],
      bn: ['0 <= str.length <= 10000', 'খালি স্ট্রিং সঠিকভাবে সামলাতে হবে।'],
    },
    functionName: 'reverseText',
    starterCode: `function reverseText(str) {
  // Return str with characters reversed
  
}`,
    examples: [
      {
        inputDisplay: 'reverseText("JavaScript")',
        outputDisplay: '"tpircSavaJ"',
        explanation: {
          en: 'Characters from end to start form "tpircSavaJ".',
          bn: 'শেষ থেকে শুরু পর্যন্ত অক্ষর সাজালে "tpircSavaJ" পাওয়া যায়।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Standard word', bn: 'সাধারণ শব্দ' }, args: ['JavaScript'], expected: 'tpircSavaJ' },
      { id: 'v2', label: { en: 'Empty string', bn: 'খালি স্ট্রিং' }, args: [''], expected: '' },
    ],
    hiddenTests: [
      { id: 'h1', args: ['racecar'], expected: 'racecar' },
      { id: 'h2', args: ['a b c'], expected: 'c b a' },
      { id: 'h3', args: ['12345'], expected: '54321' },
    ],
    hints: {
      en: [
        'You can loop backward from str.length - 1 down to 0, or convert the string into an array of characters.',
        'Using Array.from(str).reverse().join("") even handles Unicode characters cleanly.',
      ],
      bn: [
        'str.length - 1 থেকে 0 পর্যন্ত উল্টো লুপ চালাতে পারেন, অথবা ক্যারেক্টার অ্যারে বানিয়ে reverse করতে পারেন।',
        'Array.from(str).reverse().join("") ব্যবহার করলে সহজেই স্ট্রিং উল্টে যায়।',
      ],
    },
    solution: {
      code: `function reverseText(str) {
  let result = '';
  for (let i = str.length - 1; i >= 0; i -= 1) {
    result += str[i];
  }
  return result;
}`,
      explanation: {
        en: 'Iterating from the final index back to 0 appends each character in reverse order.',
        bn: 'শেষ ইনডেক্স থেকে শূন্য পর্যন্ত লুপ চালিয়ে প্রতিটি অক্ষর যোগ করলে উল্টানো স্ট্রিং তৈরি হয়।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'find-max-in-array',
    difficulty: 'Easy',
    category: 'arrays',
    linkedTopicId: 'arr-access-modify',
    xpReward: 40,
    title: {
      en: 'Find Largest Number',
      bn: 'অ্যারের সবচেয়ে বড় সংখ্যা নির্ণয়',
    },
    description: {
      en: 'Write a function findLargest(nums) that returns the maximum number in a non-empty array of numbers. Return null if the array is empty.',
      bn: 'findLargest(nums) নামে একটি ফাংশন লিখুন যা একটি সংখ্যার অ্যারের সবচেয়ে বড় সংখ্যাটি রিটার্ন করবে। অ্যারেটি খালি হলে null রিটার্ন করুন।',
    },
    constraints: {
      en: ['Do not assume all numbers are positive; arrays may contain only negative numbers.'],
      bn: ['সব সংখ্যা ধনাত্মক হবে এমন ধরে নেবেন না; অ্যারেতে শুধু ঋণাত্মক সংখ্যাও থাকতে পারে।'],
    },
    functionName: 'findLargest',
    starterCode: `function findLargest(nums) {
  // Return the largest number or null if empty
  
}`,
    examples: [
      {
        inputDisplay: 'findLargest([3, 19, 7, 2])',
        outputDisplay: '19',
        explanation: {
          en: '19 is greater than 3, 7, and 2.',
          bn: '১৯ সংখ্যাটি ৩, ৭ এবং ২-এর চেয়ে বড়।',
        },
      },
      {
        inputDisplay: 'findLargest([-10, -3, -25])',
        outputDisplay: '-3',
        explanation: {
          en: 'Among negative numbers, -3 is the largest.',
          bn: 'ঋণাত্মক সংখ্যাগুলোর মধ্যে -৩ সবচেয়ে বড়।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Mixed integers', bn: 'মিশ্র পূর্ণসংখ্যা' }, args: [[3, 19, 7, 2]], expected: 19 },
      { id: 'v2', label: { en: 'All negative numbers', bn: 'সব ঋণাত্মক সংখ্যা' }, args: [[-10, -3, -25]], expected: -3 },
      { id: 'v3', label: { en: 'Empty array', bn: 'খালি অ্যারে' }, args: [[]], expected: null },
    ],
    hiddenTests: [
      { id: 'h1', args: [[42]], expected: 42 },
      { id: 'h2', args: [[0, -1, -5]], expected: 0 },
      { id: 'h3', args: [[1.2, 1.9, 1.5]], expected: 1.9 },
    ],
    hints: {
      en: [
        'Handle nums.length === 0 first by returning null.',
        'Initialize max = nums[0] (never 0!) and loop from index 1 to nums.length - 1.',
      ],
      bn: [
        'প্রথমেই nums.length === 0 হলে null রিটার্ন করুন।',
        'max-এর প্রাথমিক মান 0 না ধরে nums[0] ধরুন, তাহলে ঋণাত্মক সংখ্যাতেও সঠিক উত্তর আসবে।',
      ],
    },
    solution: {
      code: `function findLargest(nums) {
  if (nums.length === 0) return null;
  let max = nums[0];
  for (let i = 1; i < nums.length; i += 1) {
    if (nums[i] > max) {
      max = nums[i];
    }
  }
  return max;
}`,
      explanation: {
        en: 'Starting max at nums[0] guarantees negative-only arrays work accurately in a single pass.',
        bn: 'max = nums[0] দিয়ে শুরু করে একবার অ্যারেটি ঘুরে দেখলে O(n) সময়েই সবচেয়ে বড় সংখ্যা পাওয়া যায়।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
    },
  },

  // ============================
  // MEDIUM (3)
  // ============================
  {
    id: 'fizzbuzz-sequence',
    difficulty: 'Medium',
    category: 'control-flow',
    linkedTopicId: 'cf-for',
    xpReward: 65,
    title: {
      en: 'FizzBuzz Sequence Builder',
      bn: 'FizzBuzz ধারা তৈরি',
    },
    description: {
      en: 'Write a function fizzBuzzList(n) that returns an array of length n for numbers 1 to n: use "FizzBuzz" if divisible by both 3 and 5, "Fizz" if divisible by 3, "Buzz" if divisible by 5, otherwise the number itself.',
      bn: 'fizzBuzzList(n) নামে একটি ফাংশন লিখুন যা ১ থেকে n পর্যন্ত সংখ্যার জন্য একটি অ্যারে তৈরি করবে: ৩ ও ৫ উভয় দ্বারা বিভাজ্য হলে "FizzBuzz", শুধু ৩ দ্বারা হলে "Fizz", শুধু ৫ দ্বারা হলে "Buzz" এবং অন্যথায় সংখ্যাটি নিজেই অ্যারেতে রাখবে।',
    },
    constraints: {
      en: ['If n <= 0, return an empty array [].', 'Non-Fizz/Buzz entries must be numbers, not strings.'],
      bn: ['n <= 0 হলে খালি অ্যারে [] রিটার্ন করুন।', 'সাধারণ সংখ্যাগুলো স্ট্রিং নয়, Number হিসেবেই থাকবে।'],
    },
    functionName: 'fizzBuzzList',
    starterCode: `function fizzBuzzList(n) {
  // Build and return the FizzBuzz array from 1 to n
  
}`,
    examples: [
      {
        inputDisplay: 'fizzBuzzList(5)',
        outputDisplay: '[1, 2, "Fizz", 4, "Buzz"]',
        explanation: {
          en: '3 is replaced by "Fizz" and 5 is replaced by "Buzz".',
          bn: '৩-এর বদলে "Fizz" এবং ৫-এর বদলে "Buzz" বসেছে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'n = 5', bn: 'n = 5' }, args: [5], expected: [1, 2, 'Fizz', 4, 'Buzz'] },
      { id: 'v2', label: { en: 'n = 0', bn: 'n = 0' }, args: [0], expected: [] },
    ],
    hiddenTests: [
      {
        id: 'h1',
        args: [15],
        expected: [1, 2, 'Fizz', 4, 'Buzz', 'Fizz', 7, 8, 'Fizz', 'Buzz', 11, 'Fizz', 13, 14, 'FizzBuzz'],
      },
      { id: 'h2', args: [-3], expected: [] },
      { id: 'h3', args: [1], expected: [1] },
    ],
    hints: {
      en: [
        'Check divisibility by 15 (both 3 and 5) BEFORE checking 3 or 5 individually.',
        'Push either "FizzBuzz", "Fizz", "Buzz", or i into an array.',
      ],
      bn: [
        '৩ বা ৫ আলাদাভাবে যাচাই করার আগেই ৩ এবং ৫ উভয় (অর্থাৎ ১৫) দ্বারা বিভাজ্য কিনা পরীক্ষা করুন।',
        'লুপে প্রতিটি ধাপের মান একটি নতুন অ্যারেতে push করুন।',
      ],
    },
    solution: {
      code: `function fizzBuzzList(n) {
  const result = [];
  for (let i = 1; i <= n; i += 1) {
    if (i % 15 === 0) {
      result.push('FizzBuzz');
    } else if (i % 3 === 0) {
      result.push('Fizz');
    } else if (i % 5 === 0) {
      result.push('Buzz');
    } else {
      result.push(i);
    }
  }
  return result;
}`,
      explanation: {
        en: 'Checking i % 15 === 0 first prevents multiples of both 3 and 5 from matching only the first branch.',
        bn: 'প্রথমে ১৫ দ্বারা বিভাজ্যতা যাচাই করায় ৩ ও ৫-এর সাধারণ গুণিতকগুলো ভুল করে শুধু "Fizz" হয় না।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'count-word-frequency',
    difficulty: 'Medium',
    category: 'objects-maps',
    linkedTopicId: 'obj-key-value',
    xpReward: 65,
    title: {
      en: 'Word Frequency Counter',
      bn: 'শব্দের পুনরাবৃত্তি গণনা',
    },
    description: {
      en: 'Write a function wordFrequency(sentence) that counts how many times each word appears (case-insensitive). Split on whitespace and ignore empty segments. Return a plain object mapping lowercase words to counts.',
      bn: 'wordFrequency(sentence) নামে একটি ফাংশন লিখুন যা একটি বাক্যে প্রতিটি শব্দ কতবার এসেছে তা গণনা করবে (ছোট/বড় হাতের অক্ষর ভেদাভেদ ছাড়া)। খালি স্পেস বাদ দিয়ে ছোট হাতের শব্দ ও তাদের সংখ্যার একটি অবজেক্ট রিটার্ন করুন।',
    },
    constraints: {
      en: ['Handle multiple consecutive spaces and leading/trailing spaces.', 'Return {} for blank input.'],
      bn: ['একাধিক স্পেস বা দুই পাশের স্পেস সামলাতে হবে।', 'খালি বাক্যের জন্য {} রিটার্ন করুন।'],
    },
    functionName: 'wordFrequency',
    starterCode: `function wordFrequency(sentence) {
  // Return an object of lowercase word counts
  
}`,
    examples: [
      {
        inputDisplay: 'wordFrequency("JS is fun and js is fast")',
        outputDisplay: '{ js: 2, is: 2, fun: 1, and: 1, fast: 1 }',
        explanation: {
          en: '"JS" and "js" are normalized to lowercase "js" with count 2.',
          bn: '"JS" ও "js" উভয়ই ছোট হাতের "js" হয়ে মোট ২ বার গণনা হয়েছে।',
        },
      },
    ],
    visibleTests: [
      {
        id: 'v1',
        label: { en: 'Case-insensitive count', bn: 'কেস-ইনসেন্সিটিভ গণনা' },
        args: ['JS is fun and js is fast'],
        expected: { js: 2, is: 2, fun: 1, and: 1, fast: 1 },
      },
      { id: 'v2', label: { en: 'Empty string', bn: 'খালি স্ট্রিং' }, args: ['   '], expected: {} },
    ],
    hiddenTests: [
      { id: 'h1', args: ['code   code  Code'], expected: { code: 3 } },
      { id: 'h2', args: ['hello'], expected: { hello: 1 } },
      { id: 'h3', args: ['one two one'], expected: { one: 2, two: 1 } },
    ],
    hints: {
      en: [
        'Use sentence.trim().toLowerCase().split(/\\s+/) when the trimmed string is non-empty.',
        'Beware of prototype keys like "constructor" if needed, or use Object.create(null) / Object.hasOwn.',
      ],
      bn: [
        'খালি না হলে sentence.trim().toLowerCase().split(/\\s+/) ব্যবহার করে শব্দগুলো আলাদা করুন।',
        'প্রতিটি শব্দের জন্য অবজেক্টে বর্তমান মান (counts[word] || 0) + 1 সেট করুন।',
      ],
    },
    solution: {
      code: `function wordFrequency(sentence) {
  const cleaned = sentence.trim().toLowerCase();
  if (!cleaned) return {};
  const words = cleaned.split(/\\s+/);
  const counts = {};
  for (const word of words) {
    counts[word] = (Object.hasOwn(counts, word) ? counts[word] : 0) + 1;
  }
  return counts;
}`,
      explanation: {
        en: 'Splitting by /\\s+/ collapses repeated spaces and Object.hasOwn safely tracks counts in a single linear pass.',
        bn: '/\\s+/ রেজেক্স একাধিক স্পেসকে একসাথে ভেঙে শব্দ বের করে এবং একটি লুপেই সব শব্দের সংখ্যা গণনা করা যায়।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(k)',
    },
  },
  {
    id: 'remove-array-duplicates',
    difficulty: 'Medium',
    category: 'arrays',
    linkedTopicId: 'arr-iteration',
    xpReward: 65,
    title: {
      en: 'Preserve Order Unique Elements',
      bn: 'ক্রম ঠিক রেখে ডুপ্লিকেট অপসারণ',
    },
    description: {
      en: 'Write a function uniqueValues(arr) that removes duplicate primitive values from arr while preserving the order of their first appearance. Do not mutate the input array.',
      bn: 'uniqueValues(arr) নামে একটি ফাংশন লিখুন যা মূল অ্যারে পরিবর্তন না করে, প্রথম উপস্থিতির ক্রম বজায় রেখে ডুপ্লিকেট মানগুলো বাদ দিয়ে নতুন একটি অ্যারে রিটার্ন করবে।',
    },
    constraints: {
      en: ['Input array elements are numbers, strings, or booleans.', 'Original array must stay unmodified.'],
      bn: ['উপাদানগুলো number, string বা boolean হবে।', 'ইনপুট অ্যারেটি পরিবর্তন করা যাবে না।'],
    },
    functionName: 'uniqueValues',
    starterCode: `function uniqueValues(arr) {
  // Return new array with duplicates removed in original order
  
}`,
    examples: [
      {
        inputDisplay: 'uniqueValues([3, 1, 3, 2, 1, 4])',
        outputDisplay: '[3, 1, 2, 4]',
        explanation: {
          en: 'First appearances are 3, 1, 2, and 4.',
          bn: 'প্রথমবার উপস্থিতির ক্রম অনুযায়ী [3, 1, 2, 4] পাওয়া যায়।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Numeric duplicates', bn: 'সংখ্যার ডুপ্লিকেট' }, args: [[3, 1, 3, 2, 1, 4]], expected: [3, 1, 2, 4] },
      { id: 'v2', label: { en: 'String and number distinction', bn: 'স্ট্রিং ও নাম্বার পার্থক্য' }, args: [['1', 1, '1', 2]], expected: ['1', 1, 2] },
    ],
    hiddenTests: [
      { id: 'h1', args: [[]], expected: [] },
      { id: 'h2', args: [[true, false, true]], expected: [true, false] },
      { id: 'h3', args: [[5, 5, 5, 5]], expected: [5] },
    ],
    hints: {
      en: [
        'A JavaScript Set preserves insertion order and distinguishes "1" from 1 using strict equality.',
        'You can return [...new Set(arr)] or track seen values with a Set while pushing to a result array.',
      ],
      bn: [
        'JavaScript-এর Set ডেটা স্ট্রাকচার ইনসার্শন অর্ডার বজায় রাখে এবং "1" ও 1-কে আলাদা হিসেবে ধরে।',
        '[...new Set(arr)] রিটার্ন করেই এটি সহজে সমাধান করা যায়।',
      ],
    },
    solution: {
      code: `function uniqueValues(arr) {
  return [...new Set(arr)];
}`,
      explanation: {
        en: 'Set iterates items in insertion order and deduplicates using SameValueZero equality, creating a fresh array without mutating arr.',
        bn: 'Set প্রতিটি অনন্য উপাদান ক্রম অনুযায়ী সংরক্ষণ করে এবং স্প্রেড অপারেটর দিয়ে নতুন অ্যারে তৈরি হয়।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },

  // ============================
  // HARD (3)
  // ============================
  {
    id: 'two-sum-indices',
    difficulty: 'Medium',
    category: 'arrays',
    linkedTopicId: 'arr-iteration',
    xpReward: 95,
    title: {
      en: 'Two Sum Indices',
      bn: 'Two Sum (দুটি সংখ্যার ইনডেক্স)',
    },
    description: {
      en: 'Write a function twoSum(nums, target) that returns an array [i, j] (with i < j) of the two indices whose values add up to target. Return null if no valid pair exists.',
      bn: 'twoSum(nums, target) নামে একটি ফাংশন লিখুন যা এমন দুটি ইনডেক্স [i, j] (যেখানে i < j) রিটার্ন করবে যাদের যোগফল target-এর সমান। কোনো জোড়া না পাওয়া গেলে null রিটার্ন করুন।',
    },
    constraints: {
      en: ['You may not use the same index twice.', 'Aim for O(n) time complexity using a Map.'],
      bn: ['একই ইনডেক্স দুবার ব্যবহার করা যাবে না।', 'Map ব্যবহার করে O(n) সময়ে সমাধান করার চেষ্টা করুন।'],
    },
    functionName: 'twoSum',
    starterCode: `function twoSum(nums, target) {
  // Return [i, j] where nums[i] + nums[j] === target, or null
  
}`,
    examples: [
      {
        inputDisplay: 'twoSum([2, 7, 11, 15], 9)',
        outputDisplay: '[0, 1]',
        explanation: {
          en: 'nums[0] + nums[1] = 2 + 7 = 9.',
          bn: 'nums[0] + nums[1] = ২ + ৭ = ৯।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Standard pair', bn: 'সাধারণ জোড়া' }, args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { id: 'v2', label: { en: 'No matching pair', bn: 'কোনো জোড়া নেই' }, args: [[1, 2, 3], 10], expected: null },
    ],
    hiddenTests: [
      { id: 'h1', args: [[3, 2, 4], 6], expected: [1, 2] },
      { id: 'h2', args: [[3, 3], 6], expected: [0, 1] },
      { id: 'h3', args: [[-1, -2, -3, -4, -5], -8], expected: [2, 4] },
    ],
    hints: {
      en: [
        'For each element nums[i], compute complement = target - nums[i].',
        'Store previously visited numbers and their indices in a Map so lookup is O(1).',
      ],
      bn: [
        'প্রতিটি উপাদানের জন্য complement = target - nums[i] হিসাব করুন।',
        'আগে দেখা সংখ্যাগুলো ও তাদের ইনডেক্স একটি Map-এ সংরক্ষণ করে রাখুন।',
      ],
    },
    solution: {
      code: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i += 1) {
    const complement = target - nums[i];
    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }
    seen.set(nums[i], i);
  }
  return null;
}`,
      explanation: {
        en: 'Using a Map trades O(n) extra space to achieve O(n) single-pass lookup instead of nested O(n^2) loops.',
        bn: 'Map ব্যবহার করলে নেস্টেড লুপের বদলে মাত্র একবার লুপ চালিয়েই O(n) সময়ে উত্তর পাওয়া যায়।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'balanced-brackets',
    difficulty: 'Medium',
    category: 'strings',
    linkedTopicId: 'cf-for',
    xpReward: 95,
    title: {
      en: 'Balanced Brackets Validator',
      bn: 'সঠিক ব্র্যাকেট বিন্যাস যাচাই',
    },
    description: {
      en: 'Write a function isBalanced(str) that checks if a string containing (), {}, and [] (along with optional non-bracket characters) has properly matched and nested brackets. Return true or false.',
      bn: 'isBalanced(str) নামে একটি ফাংশন লিখুন যা পরীক্ষা করবে স্ট্রিংয়ের (), {}, [] ব্র্যাকেটগুলো সঠিকভাবে ও ক্রমানুসারে বন্ধ হয়েছে কিনা। সঠিক হলে true, অন্যথায় false রিটার্ন করুন।',
    },
    constraints: {
      en: ['Ignore characters other than (, ), {, }, [, ].', 'Empty string returns true.'],
      bn: ['ব্র্যাকেট ছাড়া অন্য অক্ষর থাকলে সেগুলো উপেক্ষা করুন।', 'খালি স্ট্রিং true রিটার্ন করবে।'],
    },
    functionName: 'isBalanced',
    starterCode: `function isBalanced(str) {
  // Use a stack to validate (), {}, and []
  
}`,
    examples: [
      {
        inputDisplay: 'isBalanced("{[()]}")',
        outputDisplay: 'true',
        explanation: {
          en: 'All brackets close in proper LIFO order.',
          bn: 'সব ব্র্যাকেট সঠিক ক্রমে খোলা ও বন্ধ হয়েছে।',
        },
      },
      {
        inputDisplay: 'isBalanced("([)]")',
        outputDisplay: 'false',
        explanation: {
          en: 'Closing ) appears while [ is still open.',
          bn: '[ খোলা থাকা অবস্থায় ) বন্ধ করা হয়েছে, যা ভুল।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Valid nested brackets', bn: 'সঠিক নেস্টেড ব্র্যাকেট' }, args: ['{[()]}'], expected: true },
      { id: 'v2', label: { en: 'Mismatched order', bn: 'ভুল ক্রম' }, args: ['([)]'], expected: false },
    ],
    hiddenTests: [
      { id: 'h1', args: [''], expected: true },
      { id: 'h2', args: ['((('], expected: false },
      { id: 'h3', args: ['fn(a[0], { ok: true })'], expected: true },
      { id: 'h4', args: [']'], expected: false },
    ],
    hints: {
      en: [
        'Use an array as a stack: push opening brackets onto it.',
        'When encountering a closing bracket, pop from the stack and verify it matches the expected opening bracket.',
      ],
      bn: [
        'একটি অ্যারেকে স্ট্যাক (Stack) হিসেবে ব্যবহার করে ওপেনিং ব্র্যাকেট push করুন।',
        'ক্লোজিং ব্র্যাকেট পেলে স্ট্যাক থেকে pop করে দেখুন সেটি সঠিক ওপেনিং ব্র্যাকেট কিনা।',
      ],
    },
    solution: {
      code: `function isBalanced(str) {
  const stack = [];
  const pairs = { ')': '(', '}': '{', ']': '[' };
  const openings = new Set(['(', '{', '[']);

  for (const ch of str) {
    if (openings.has(ch)) {
      stack.push(ch);
    } else if (Object.hasOwn(pairs, ch)) {
      if (stack.pop() !== pairs[ch]) {
        return false;
      }
    }
  }
  return stack.length === 0;
}`,
      explanation: {
        en: 'A stack ensures the most recently opened bracket is closed first, and checking stack.length === 0 catches unclosed openings.',
        bn: 'স্ট্যাক নিশ্চিত করে যে সর্বশেষ খোলা ব্র্যাকেটটিই সবার আগে বন্ধ হচ্ছে, এবং শেষে স্ট্যাক খালি কিনা তা যাচাই করা হয়।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'recursive-deep-sum',
    difficulty: 'Medium',
    category: 'functions-recursion',
    linkedTopicId: 'fn-recursive-call',
    xpReward: 95,
    title: {
      en: 'Recursive Deep Array Sum',
      bn: 'রিকার্সিভ নেস্টেড অ্যারে যোগফল',
    },
    description: {
      en: 'Write a recursive function deepArraySum(arr) that calculates the sum of all numbers inside an arbitrarily nested array structure.',
      bn: 'deepArraySum(arr) নামে একটি রিকার্সিভ ফাংশন লিখুন যা যেকোনো স্তরের নেস্টেড অ্যারের ভেতরে থাকা সকল সংখ্যার যোগফল নির্ণয় করবে।',
    },
    constraints: {
      en: ['Elements are either numbers or nested arrays of numbers/arrays.', 'Return 0 for empty arrays.'],
      bn: ['উপাদানগুলো সংখ্যা অথবা নেস্টেড অ্যারে হতে পারে।', 'খালি অ্যারের ক্ষেত্রে ০ রিটার্ন করুন।'],
    },
    functionName: 'deepArraySum',
    starterCode: `function deepArraySum(arr) {
  // Recursively sum all numbers inside nested arrays
  
}`,
    examples: [
      {
        inputDisplay: 'deepArraySum([1, [2, [3, 4]], 5])',
        outputDisplay: '15',
        explanation: {
          en: '1 + 2 + 3 + 4 + 5 = 15.',
          bn: '১ + ২ + ৩ + ৪ + ৫ = ১৫।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Multi-level nested array', bn: 'বহুস্তরের নেস্টেড অ্যারে' }, args: [[1, [2, [3, 4]], 5]], expected: 15 },
      { id: 'v2', label: { en: 'Empty nested arrays', bn: 'খালি নেস্টেড অ্যারে' }, args: [[[], [[]]]], expected: 0 },
    ],
    hiddenTests: [
      { id: 'h1', args: [[]], expected: 0 },
      { id: 'h2', args: [[-5, [10, [-2]]]], expected: 3 },
      { id: 'h3', args: [[[[7]]]], expected: 7 },
    ],
    hints: {
      en: [
        'Use Array.isArray(item) to distinguish a nested array from a number.',
        'Base case: when an element is a number, add it directly; recursive case: add deepArraySum(item).',
      ],
      bn: [
        'কোনো উপাদান অ্যারে কিনা বুঝতে Array.isArray(item) ব্যবহার করুন।',
        'বেস কেস: সংখ্যা হলে যোগ করুন; রিকার্সিভ কেস: অ্যারে হলে deepArraySum(item) কল করে যোগ করুন।',
      ],
    },
    solution: {
      code: `function deepArraySum(arr) {
  let total = 0;
  for (const item of arr) {
    if (Array.isArray(item)) {
      total += deepArraySum(item);
    } else if (typeof item === 'number') {
      total += item;
    }
  }
  return total;
}`,
      explanation: {
        en: 'Recursion naturally traverses arbitrary nesting depth until every element reaches the numeric base case.',
        bn: 'রিকার্সন যেকোনো গভীরতার নেস্টেড অ্যারে ভেঙে প্রতিটি সংখ্যার যোগফল বের করে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(d)',
    },
  },

  // ============================
  // ADVANCED (3)
  // ============================
  {
    id: 'group-objects-by-key',
    difficulty: 'Advanced',
    category: 'objects-maps',
    linkedTopicId: 'obj-iteration',
    xpReward: 130,
    title: {
      en: 'Group Objects by Property',
      bn: 'প্রপার্টি অনুযায়ী অবজেক্ট গ্রুপিং',
    },
    description: {
      en: 'Write a function groupBy(items, key) that groups an array of objects into a plain object where each property is a value of item[key] and its value is an array of matching items in original order.',
      bn: 'groupBy(items, key) নামে একটি ফাংশন লিখুন যা অবজেক্টের একটি অ্যারেকে নির্ধারিত key-এর মান অনুযায়ী গ্রুপ করে একটি নতুন অবজেক্ট রিটার্ন করবে। প্রতিটি গ্রুপের ভেতর মূল ক্রম বজায় থাকবে।',
    },
    constraints: {
      en: ['Do not mutate input items or the items array.', 'Return {} when items is empty.'],
      bn: ['ইনপুট অ্যারে বা অবজেক্ট পরিবর্তন করবেন না।', 'items খালি হলে {} রিটার্ন করুন।'],
    },
    functionName: 'groupBy',
    starterCode: `function groupBy(items, key) {
  // Group objects by item[key]
  
}`,
    examples: [
      {
        inputDisplay: 'groupBy([{ id: 1, role: "dev" }, { id: 2, role: "qa" }, { id: 3, role: "dev" }], "role")',
        outputDisplay: '{ dev: [{ id: 1, role: "dev" }, { id: 3, role: "dev" }], qa: [{ id: 2, role: "qa" }] }',
        explanation: {
          en: 'Objects are bucketed under their respective "role" strings.',
          bn: '"role" মান অনুযায়ী অবজেক্টগুলো আলাদা অ্যারেতে সাজানো হয়েছে।',
        },
      },
    ],
    visibleTests: [
      {
        id: 'v1',
        label: { en: 'Group by role', bn: 'role অনুযায়ী গ্রুপিং' },
        args: [
          [
            { id: 1, role: 'dev' },
            { id: 2, role: 'qa' },
            { id: 3, role: 'dev' },
          ],
          'role',
        ],
        expected: {
          dev: [
            { id: 1, role: 'dev' },
            { id: 3, role: 'dev' },
          ],
          qa: [{ id: 2, role: 'qa' }],
        },
      },
      { id: 'v2', label: { en: 'Empty array', bn: 'খালি অ্যারে' }, args: [[], 'role'], expected: {} },
    ],
    hiddenTests: [
      {
        id: 'h1',
        args: [[{ grade: 'A', name: 'Nila' }, { grade: 'A', name: 'Rafi' }], 'grade'],
        expected: { A: [{ grade: 'A', name: 'Nila' }, { grade: 'A', name: 'Rafi' }] },
      },
      {
        id: 'h2',
        args: [[{ x: 1 }, { x: 2 }], 'x'],
        expected: { 1: [{ x: 1 }], 2: [{ x: 2 }] },
      },
    ],
    hints: {
      en: [
        'Initialize an empty result object {} and iterate over items.',
        'Compute groupKey = String(item[key]); create result[groupKey] = [] if it does not exist yet using Object.hasOwn.',
      ],
      bn: [
        'একটি খালি অবজেক্ট {} নিয়ে items-এর ওপর লুপ চালান।',
        'Object.hasOwn দিয়ে যাচাই করে না থাকলে নতুন অ্যারে তৈরি করুন এবং আইটেমটি push করুন।',
      ],
    },
    solution: {
      code: `function groupBy(items, key) {
  const grouped = {};
  for (const item of items) {
    const groupKey = String(item[key]);
    if (!Object.hasOwn(grouped, groupKey)) {
      grouped[groupKey] = [];
    }
    grouped[groupKey].push(item);
  }
  return grouped;
}`,
      explanation: {
        en: 'Object.hasOwn avoids accidental collisions with Object.prototype keys while preserving item order inside each bucket.',
        bn: 'Object.hasOwn ব্যবহার করলে প্রোটোটাইপ কী-এর সাথে সংঘর্ষ হয় না এবং মূল ক্রমও বজায় থাকে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'flatten-nested-object',
    difficulty: 'Advanced',
    category: 'objects-maps',
    linkedTopicId: 'obj-nested',
    xpReward: 130,
    title: {
      en: 'Flatten Nested Object Keys',
      bn: 'নেস্টেড অবজেক্ট ফ্ল্যাট করা',
    },
    description: {
      en: 'Write a function flattenObject(obj) that flattens a nested plain object using dot notation for keys (e.g. { a: { b: 1 } } becomes { "a.b": 1 }). Arrays and null values are treated as leaf values.',
      bn: 'flattenObject(obj) নামে একটি ফাংশন লিখুন যা ডট নোটেশন ব্যবহার করে নেস্টেড অবজেক্টকে এক স্তরে নিয়ে আসবে (যেমন { a: { b: 1 } } হবে { "a.b": 1 })। অ্যারে এবং null-কে সাধারণ ভ্যালু হিসেবে ধরুন।',
    },
    constraints: {
      en: ['Empty nested objects {} should not emit keys unless handled as empty.', 'Do not flatten arrays.'],
      bn: ['অ্যারে ফ্ল্যাট করার প্রয়োজন নেই; সেগুলো সরাসরি ভ্যালু হিসেবে থাকবে।'],
    },
    functionName: 'flattenObject',
    starterCode: `function flattenObject(obj, prefix = '') {
  // Recursively build dot-separated keys
  
}`,
    examples: [
      {
        inputDisplay: 'flattenObject({ user: { name: "Nadia", meta: { level: 3 } }, tags: ["js"] })',
        outputDisplay: '{ "user.name": "Nadia", "user.meta.level": 3, tags: ["js"] }',
        explanation: {
          en: 'Nested plain objects expand with dots while the array stays intact.',
          bn: 'নেস্টেড অবজেক্ট ডট দিয়ে যুক্ত হয়েছে কিন্তু অ্যারে অপরিবর্তিত রয়েছে।',
        },
      },
    ],
    visibleTests: [
      {
        id: 'v1',
        label: { en: 'Nested object with array leaf', bn: 'নেস্টেড অবজেক্ট ও অ্যারে' },
        args: [{ user: { name: 'Nadia', meta: { level: 3 } }, tags: ['js'] }],
        expected: { 'user.name': 'Nadia', 'user.meta.level': 3, tags: ['js'] },
      },
      {
        id: 'v2',
        label: { en: 'Null leaf handling', bn: 'null ভ্যালু হ্যান্ডলিং' },
        args: [{ config: { proxy: null, active: true } }],
        expected: { 'config.proxy': null, 'config.active': true },
      },
    ],
    hiddenTests: [
      { id: 'h1', args: [{}], expected: {} },
      { id: 'h2', args: [{ a: { b: { c: 42 } } }], expected: { 'a.b.c': 42 } },
      { id: 'h3', args: [{ x: 10, y: 20 }], expected: { x: 10, y: 20 } },
    ],
    hints: {
      en: [
        'In JavaScript, typeof null === "object"! Check val !== null && typeof val === "object" && !Array.isArray(val).',
        'Pass an accumulator object or merge recursive results using prefix ? `${prefix}.${k}` : k.',
      ],
      bn: [
        'JavaScript-এ typeof null === "object" হয়! তাই val !== null && typeof val === "object" && !Array.isArray(val) যাচাই করুন।',
        'রিকার্সিভভাবে prefix ? `${prefix}.${k}` : k দিয়ে নতুন কী তৈরি করুন।',
      ],
    },
    solution: {
      code: `function flattenObject(obj, prefix = '', result = {}) {
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? \`\${prefix}.\${key}\` : key;
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      flattenObject(value, fullKey, result);
    } else {
      result[fullKey] = value;
    }
  }
  return result;
}`,
      explanation: {
        en: 'Explicitly excluding null and arrays ensures only plain nested objects recurse into dot-separated keys.',
        bn: 'null ও Array বাদ দিয়ে কেবল নেস্টেড অবজেক্টের জন্য রিকার্সন চালানোয় ডট-নোটেশন ফলাফল নিখুঁত হয়।',
      },
      timeComplexity: 'O(k)',
      spaceComplexity: 'O(k)',
    },
  },
  {
    id: 'longest-unique-substring',
    difficulty: 'Advanced',
    category: 'strings',
    linkedTopicId: 'err-problem-solving',
    xpReward: 130,
    title: {
      en: 'Longest Unique Substring Length',
      bn: 'পুনরাবৃত্তিহীন দীর্ঘতম সাবস্ট্রিং',
    },
    description: {
      en: 'Write a function longestUniqueLength(str) that returns the length of the longest contiguous substring without repeating characters.',
      bn: 'longestUniqueLength(str) নামে একটি ফাংশন লিখুন যা কোনো অক্ষরের পুনরাবৃত্তি ছাড়া সবচেয়ে দীর্ঘ সাবস্ট্রিংয়ের দৈর্ঘ্য রিটার্ন করবে।',
    },
    constraints: {
      en: ['Substring must be contiguous.', 'Use a sliding window for O(n) performance.'],
      bn: ['সাবস্ট্রিংটি অবশ্যই পাশাপাশি অক্ষর নিয়ে গঠিত হতে হবে।', 'স্লাইডিং উইন্ডো পদ্ধতিতে O(n) সময়ে সমাধান করুন।'],
    },
    functionName: 'longestUniqueLength',
    starterCode: `function longestUniqueLength(str) {
  // Sliding window with Map/Set
  
}`,
    examples: [
      {
        inputDisplay: 'longestUniqueLength("abcabcbb")',
        outputDisplay: '3',
        explanation: {
          en: '"abc" has length 3 with all unique characters.',
          bn: '"abc" সাবস্ট্রিংটির দৈর্ঘ্য ৩ এবং কোনো অক্ষর পুনরাবৃত্তি হয়নি।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Repeating pattern', bn: 'পুনরাবৃত্ত প্যাটার্ন' }, args: ['abcabcbb'], expected: 3 },
      { id: 'v2', label: { en: 'All identical chars', bn: 'সব একই অক্ষর' }, args: ['bbbb'], expected: 1 },
    ],
    hiddenTests: [
      { id: 'h1', args: ['pwwkew'], expected: 3 },
      { id: 'h2', args: [''], expected: 0 },
      { id: 'h3', args: ['dvdf'], expected: 3 },
    ],
    hints: {
      en: [
        'Maintain a sliding window [left, right] and a Map storing the latest index of each character.',
        'When str[right] was seen inside the current window (>= left), move left to lastIndex + 1.',
      ],
      bn: [
        'একটি স্লাইডিং উইন্ডো [left, right] এবং প্রতিটি অক্ষরের সর্বশেষ ইনডেক্স Map-এ রাখুন।',
        'যদি বর্তমান অক্ষরটি উইন্ডোর ভেতর আগেই থাকে (>= left), তবে left-কে lastIndex + 1-এ সরিয়ে নিন।',
      ],
    },
    solution: {
      code: `function longestUniqueLength(str) {
  const lastSeen = new Map();
  let left = 0;
  let maxLen = 0;

  for (let right = 0; right < str.length; right += 1) {
    const ch = str[right];
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
      left = lastSeen.get(ch) + 1;
    }
    lastSeen.set(ch, right);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}`,
      explanation: {
        en: 'The sliding window advances left directly past duplicate characters in O(n) total operations.',
        bn: 'স্লাইডিং উইন্ডো কৌশলে প্রতিটি অক্ষর মাত্র একবার প্রসেস হয়, ফলে টাইম কমপ্লেক্সিটি O(n) থাকে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(min(n, k))',
    },
  },

  // ============================
  // EXPERT (3)
  // ============================
  {
    id: 'merge-overlapping-intervals',
    difficulty: 'Expert',
    category: 'arrays',
    linkedTopicId: 'arr-multidimensional',
    xpReward: 180,
    title: {
      en: 'Merge Overlapping Intervals',
      bn: 'ওভারল্যাপিং ইন্টারভাল একীভূত করা',
    },
    description: {
      en: 'Write a function mergeIntervals(intervals) that takes an array of [start, end] pairs, merges all overlapping intervals, and returns the sorted non-overlapping intervals without mutating the input.',
      bn: 'mergeIntervals(intervals) নামে একটি ফাংশন লিখুন যা [start, end] জোড়ার একটি অ্যারে নিয়ে একে অপরের সাথে মিলে যাওয়া ইন্টারভালগুলো একীভূত করে ছোট থেকে বড় ক্রমে রিটার্ন করবে। ইনপুট অ্যারে পরিবর্তন করা যাবে না।',
    },
    constraints: {
      en: ['Intervals may arrive unsorted.', 'Touch boundaries like [1, 4] and [4, 5] count as overlapping and merge to [1, 5].'],
      bn: ['ইন্টারভালগুলো এলোমেলো ক্রমে থাকতে পারে।', '[1, 4] ও [4, 5]-এর মতো স্পর্শকাতর সীমাও একীভূত হয়ে [1, 5] হবে।'],
    },
    functionName: 'mergeIntervals',
    starterCode: `function mergeIntervals(intervals) {
  // Sort intervals by start and merge overlaps
  
}`,
    examples: [
      {
        inputDisplay: 'mergeIntervals([[1, 3], [8, 10], [2, 6], [15, 18]])',
        outputDisplay: '[[1, 6], [8, 10], [15, 18]]',
        explanation: {
          en: '[1, 3] and [2, 6] overlap and merge into [1, 6].',
          bn: '[1, 3] এবং [2, 6] ওভারল্যাপ করে [1, 6]-এ পরিণত হয়েছে।',
        },
      },
    ],
    visibleTests: [
      {
        id: 'v1',
        label: { en: 'Unsorted overlapping intervals', bn: 'অগোছালো ওভারল্যাপিং ইন্টারভাল' },
        args: [[[1, 3], [8, 10], [2, 6], [15, 18]]],
        expected: [[1, 6], [8, 10], [15, 18]],
      },
      {
        id: 'v2',
        label: { en: 'Touching boundary', bn: 'সংলগ্ন সীমা' },
        args: [[[1, 4], [4, 5]]],
        expected: [[1, 5]],
      },
    ],
    hiddenTests: [
      { id: 'h1', args: [[]], expected: [] },
      { id: 'h2', args: [[[1, 10], [2, 3], [4, 8]]], expected: [[1, 10]] },
      { id: 'h3', args: [[[5, 7], [1, 2]]], expected: [[1, 2], [5, 7]] },
    ],
    hints: {
      en: [
        'Copy and sort intervals by their start time first: [...intervals].map(([s, e]) => [s, e]).sort((a, b) => a[0] - b[0]).',
        'Compare each interval start against the last merged interval end: if start <= lastEnd, extend lastEnd = Math.max(lastEnd, end).',
      ],
      bn: [
        'প্রথমে মূল অ্যারে কপি করে শুরুর মান অনুযায়ী sort করুন।',
        'বর্তমান ইন্টারভালের start যদি শেষ মার্জ করা ইন্টারভালের end-এর চেয়ে ছোট বা সমান হয়, তবে তাদের একীভূত করুন।',
      ],
    },
    solution: {
      code: `function mergeIntervals(intervals) {
  if (intervals.length === 0) return [];
  const sorted = intervals
    .map(([start, end]) => [start, end])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);

  const merged = [sorted[0]];
  for (let i = 1; i < sorted.length; i += 1) {
    const [start, end] = sorted[i];
    const last = merged[merged.length - 1];
    if (start <= last[1]) {
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }
  return merged;
}`,
      explanation: {
        en: 'Sorting by start ensures any overlapping intervals appear consecutively, allowing an O(n log n) merge pass without mutating inputs.',
        bn: 'শুরুর মান অনুযায়ী সর্ট করার ফলে ওভারল্যাপিং ইন্টারভালগুলো পাশাপাশি চলে আসে এবং সহজেই একীভূত করা যায়।',
      },
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'evaluate-rpn',
    difficulty: 'Expert',
    category: 'debugging-algorithms',
    linkedTopicId: 'err-detect-testing',
    xpReward: 180,
    title: {
      en: 'Reverse Polish Notation Evaluator',
      bn: 'রিভার্স পোলিশ নোটেশন (RPN) মূল্যায়ন',
    },
    description: {
      en: 'Write a function evalRPN(tokens) that evaluates an arithmetic expression in Reverse Polish Notation. Valid operators are "+", "-", "*", and "/". Integer division truncates toward zero.',
      bn: 'evalRPN(tokens) নামে একটি ফাংশন লিখুন যা Reverse Polish Notation-এ দেওয়া গাণিতিক টোকেন অ্যারে মূল্যায়ন করবে। বৈধ অপারেটর হলো "+", "-", "*", "/"। ভাগফল শূন্যের দিকে পূর্ণসংখ্যায় (trunc) রূপান্তরিত হবে।',
    },
    constraints: {
      en: ['Division between two integers truncates toward zero (use Math.trunc(a / b)).', 'Expression is always valid.'],
      bn: ['দুটি পূর্ণসংখ্যার ভাগফল শূন্যের দিকে রাউন্ড হবে (Math.trunc(a / b) ব্যবহার করুন)।', 'ইনপুট সর্বদা বৈধ এক্সপ্রেশন হবে।'],
    },
    functionName: 'evalRPN',
    starterCode: `function evalRPN(tokens) {
  // Evaluate tokens using a stack
  
}`,
    examples: [
      {
        inputDisplay: 'evalRPN(["2", "1", "+", "3", "*"])',
        outputDisplay: '9',
        explanation: {
          en: '((2 + 1) * 3) = 9.',
          bn: '((২ + ১) * ৩) = ৯।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Add then multiply', bn: 'যোগ ও গুণ' }, args: [['2', '1', '+', '3', '*']], expected: 9 },
      { id: 'v2', label: { en: 'Truncating division', bn: 'শূন্যমুখী ভাগ' }, args: [['4', '13', '5', '/', '+']], expected: 6 },
    ],
    hiddenTests: [
      { id: 'h1', args: [['10', '6', '9', '3', '+', '-11', '*', '/', '*', '17', '+', '5', '+']], expected: 22 },
      { id: 'h2', args: [['7', '-3', '/']], expected: -2 },
      { id: 'h3', args: [['42']], expected: 42 },
    ],
    hints: {
      en: [
        'Note operand order on subtraction and division: pop b first, then pop a, then compute a - b or Math.trunc(a / b).',
        'Avoid Math.floor for negative division (-7 / 3 -> Math.floor gives -3, Math.trunc gives -2).',
      ],
      bn: [
        'বিয়োগ ও ভাগের সময় ক্রম মনে রাখুন: প্রথমে b পপ করুন, তারপর a পপ করে a - b বা Math.trunc(a / b) হিসাব করুন।',
        'ঋণাত্মক ভাগের ক্ষেত্রে Math.floor নয়, Math.trunc ব্যবহার করুন।',
      ],
    },
    solution: {
      code: `function evalRPN(tokens) {
  const stack = [];
  for (const token of tokens) {
    if (token === '+' || token === '-' || token === '*' || token === '/') {
      const b = stack.pop();
      const a = stack.pop();
      if (token === '+') stack.push(a + b);
      else if (token === '-') stack.push(a - b);
      else if (token === '*') stack.push(a * b);
      else stack.push(Math.trunc(a / b));
    } else {
      stack.push(Number(token));
    }
  }
  return stack[0];
}`,
      explanation: {
        en: 'A stack evaluates postfix tokens in O(n) time without needing parentheses or precedence parsing.',
        bn: 'স্ট্যাক ব্যবহার করে বন্ধনী ছাড়াই পোস্টফিক্স গাণিতিক ধারা এক পাসে O(n) সময়ে মূল্যায়ন করা যায়।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'mini-lru-operations',
    difficulty: 'Expert',
    category: 'debugging-algorithms',
    linkedTopicId: 'err-problem-solving',
    xpReward: 180,
    title: {
      en: 'LRU Cache Simulator',
      bn: 'LRU ক্যাশ সিমুলেটর',
    },
    description: {
      en: 'Write a function simulateLRU(capacity, operations) that executes an array of operations (["put", key, value] or ["get", key]) on a Least Recently Used cache of given capacity. Collect and return an array containing the return value of every "get" operation (return -1 if missing).',
      bn: 'simulateLRU(capacity, operations) নামে একটি ফাংশন লিখুন যা নির্দিষ্ট capacity-র একটি LRU (Least Recently Used) ক্যাশের ওপর ["put", key, value] ও ["get", key] অপারেশনগুলো চালাবে এবং প্রতিটি "get" অপারেশনের ফলাফল একটি অ্যারেতে রিটার্ন করবে (কী না থাকলে -1)।',
    },
    constraints: {
      en: ['Both "get" (on hit) and "put" refresh the key as most recently used.', 'Evict the least recently used key when exceeding capacity.'],
      bn: ['"get" (পাওয়া গেলে) এবং "put" উভয়ই কী-টিকে সবচেয়ে সাম্প্রতিক হিসেবে আপডেট করে।', 'capacity পূর্ণ হলে সবচেয়ে পুরোনো ব্যবহৃত কী বাদ যাবে।'],
    },
    functionName: 'simulateLRU',
    starterCode: `function simulateLRU(capacity, operations) {
  // Use a Map (preserves insertion order) to achieve O(1) get/put
  
}`,
    examples: [
      {
        inputDisplay: 'simulateLRU(2, [["put", 1, 10], ["put", 2, 20], ["get", 1], ["put", 3, 30], ["get", 2], ["get", 3]])',
        outputDisplay: '[10, -1, 30]',
        explanation: {
          en: 'get(1) refreshes key 1, so put(3, 30) evicts key 2. Thus get(2) returns -1.',
          bn: 'get(1) কী-১ কে সাম্প্রতিক করায় put(3, 30)-এর সময় কী-২ বাদ পড়ে এবং get(2) -1 দেয়।',
        },
      },
    ],
    visibleTests: [
      {
        id: 'v1',
        label: { en: 'Capacity 2 eviction sequence', bn: 'ক্যাপাসিটি ২ ইভিকশন' },
        args: [2, [['put', 1, 10], ['put', 2, 20], ['get', 1], ['put', 3, 30], ['get', 2], ['get', 3]]],
        expected: [10, -1, 30],
      },
      {
        id: 'v2',
        label: { en: 'Update existing key refreshes recency', bn: 'বিদ্যমান কী আপডেট' },
        args: [2, [['put', 1, 1], ['put', 2, 2], ['put', 1, 100], ['put', 3, 3], ['get', 2], ['get', 1]]],
        expected: [-1, 100],
      },
    ],
    hiddenTests: [
      {
        id: 'h1',
        args: [1, [['put', 'a', 5], ['put', 'b', 9], ['get', 'a'], ['get', 'b']]],
        expected: [-1, 9],
      },
      {
        id: 'h2',
        args: [2, [['get', 99]]],
        expected: [-1],
      },
    ],
    hints: {
      en: [
        'JavaScript Map preserves insertion order! Deleting a key and re-inserting it moves it to the most-recent end in O(1).',
        'To evict the least recently used key, take cache.keys().next().value.',
      ],
      bn: [
        'JavaScript-এর Map ইনসার্শন অর্ডার মনে রাখে! কোনো কী delete করে পুনরায় set করলে সেটি সবচেয়ে সাম্প্রতিক অবস্থানে চলে যায়।',
        'সবচেয়ে পুরোনো কী বের করতে cache.keys().next().value ব্যবহার করুন।',
      ],
    },
    solution: {
      code: `function simulateLRU(capacity, operations) {
  const cache = new Map();
  const outputs = [];

  for (const op of operations) {
    const type = op[0];
    const key = op[1];
    if (type === 'get') {
      if (!cache.has(key)) {
        outputs.push(-1);
      } else {
        const val = cache.get(key);
        cache.delete(key);
        cache.set(key, val);
        outputs.push(val);
      }
    } else if (type === 'put') {
      const val = op[2];
      if (cache.has(key)) {
        cache.delete(key);
      } else if (cache.size >= capacity && capacity > 0) {
        const oldestKey = cache.keys().next().value;
        cache.delete(oldestKey);
      }
      if (capacity > 0) {
        cache.set(key, val);
      }
    }
  }
  return outputs;
}`,
      explanation: {
        en: 'Leveraging Map insertion order implements an O(1) LRU cache cleanly in standard JavaScript without writing a manual doubly-linked list.',
        bn: 'Map-এর অর্ডারিং বৈশিষ্ট্য কাজে লাগিয়ে আলাদা Doubly Linked List ছাড়াই O(1) সময়ে LRU ক্যাশ তৈরি করা যায়।',
      },
      timeComplexity: 'O(1) per operation',
      spaceComplexity: 'O(capacity)',
    },
  },
];

const ALL_PROBLEMS = [
  ...BASE_PROBLEMS,
  ...EXTRA_BEGINNER_AND_EASY_PROBLEMS,
  ...EXTRA_MEDIUM_PROBLEMS,
  ...EXTRA_HARD_PROBLEMS.map((p) => ({ ...p, difficulty: 'Medium' })),
  ...EXTRA_ADVANCED_AND_EXPERT_PROBLEMS,
  ...buildBasicProblemsPack(),
  ...buildIntermediateProblemsPack(),
  ...buildAdvancedProblemsPack(),
];

const RAW_TIER_ORDER = new Map(
  ['Beginner', 'Easy', 'Medium', 'Hard', 'Advanced', 'Expert'].map((tier, idx) => [tier, idx])
);

const SORTED_PROBLEMS = [...ALL_PROBLEMS].sort((a, b) => {
  const rankA = RAW_TIER_ORDER.get(a.difficulty) ?? 99;
  const rankB = RAW_TIER_ORDER.get(b.difficulty) ?? 99;
  return rankA - rankB;
});

function formatProblemFolderSlug(titleEn, fallbackId) {
  const words = String(titleEn || '')
    .replace(/#/g, ' ')
    .replace(/[^a-zA-Z0-9\s-]/g, ' ')
    .trim()
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1));
  const combined = words.join('-').slice(0, 56).replace(/-+$/, '');
  return combined || String(fallbackId || 'Problem').replace(/[^a-zA-Z0-9]+/g, '-');
}

export const PROBLEMS = SORTED_PROBLEMS.map((problem, index) => {
  const permanentId = `P${String(index + 1).padStart(3, '0')}`;
  const normalizedTier = getProblemXpTier(problem.difficulty);
  return {
    ...problem,
    difficulty: normalizedTier,
    permanentId,
    problemNumber: index + 1,
    level: normalizedTier,
    xpReward: getProblemXpReward(normalizedTier),
  };
});

const PROBLEM_LOOKUP = new Map();
for (const p of PROBLEMS) {
  PROBLEM_LOOKUP.set(p.id, p);
  PROBLEM_LOOKUP.set(p.permanentId, p);
}

export function getProblemFolderName(problem) {
  if (!problem) return '';
  const perm = problem.permanentId || `P${String((PROBLEMS.indexOf(problem) || 0) + 1).padStart(3, '0')}`;
  const slug = formatProblemFolderSlug(problem.title?.en || problem.id, problem.id);
  return `${perm}-${slug}`;
}

export function getProblemById(problemId) {
  return PROBLEM_LOOKUP.get(problemId) || null;
}

export function getProblemsStats(solvedSet) {
  const tierStats = {};
  for (const tier of DIFFICULTY_TIERS) {
    tierStats[tier] = { total: 0, solved: 0 };
  }
  const levelStats = {};
  for (const lvl of LEVEL_GROUPS) {
    levelStats[lvl] = { total: 0, solved: 0 };
  }
  let totalSolved = 0;
  for (const problem of PROBLEMS) {
    tierStats[problem.difficulty].total += 1;
    const lvl = problem.level || getProblemLevel(problem.difficulty);
    levelStats[lvl].total += 1;
    if (solvedSet.has(problem.id)) {
      tierStats[problem.difficulty].solved += 1;
      levelStats[lvl].solved += 1;
      totalSolved += 1;
    }
  }
  return {
    total: PROBLEMS.length,
    solved: totalSolved,
    tierStats,
    levelStats,
  };
}
