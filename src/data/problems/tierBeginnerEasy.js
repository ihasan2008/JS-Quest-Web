export const EXTRA_BEGINNER_AND_EASY_PROBLEMS = [
  // ============================
  // BEGINNER (+15 => Total 18)
  // ============================
  {
    id: 'rectangle-area-perimeter',
    difficulty: 'Beginner',
    category: 'operators-math',
    linkedTopicId: 'op-arithmetic',
    xpReward: 25,
    title: {
      en: 'Rectangle Area Calculator',
      bn: 'আয়তক্ষেত্রের ক্ষেত্রফল নির্ণয়',
    },
    description: {
      en: 'Write a function rectangleArea(width, height) that returns the area of a rectangle. If either width or height is less than or equal to 0, return 0.',
      bn: 'rectangleArea(width, height) ফাংশনটি লিখুন যা একটি আয়তক্ষেত্রের ক্ষেত্রফল রিটার্ন করবে। প্রস্থ বা উচ্চতা ০ বা ঋণাত্মক হলে ০ রিটার্ন করুন।',
    },
    constraints: {
      en: ['width and height are JavaScript numbers.'],
      bn: ['width ও height উভয়ই JavaScript নাম্বার।'],
    },
    functionName: 'rectangleArea',
    starterCode: `function rectangleArea(width, height) {
  // Return width * height or 0 if invalid
  
}`,
    examples: [
      {
        inputDisplay: 'rectangleArea(6, 4)',
        outputDisplay: '24',
        explanation: {
          en: '6 multiplied by 4 gives area 24.',
          bn: '৬ ও ৪ গুণ করলে ক্ষেত্রফল ২৪ হয়।',
        },
      },
      {
        inputDisplay: 'rectangleArea(-2, 5)',
        outputDisplay: '0',
        explanation: {
          en: 'Negative width is invalid, so 0 is returned.',
          bn: 'ঋণাত্মক প্রস্থ গ্রহণযোগ্য নয় বলে ০ রিটার্ন হয়েছে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Standard dimensions', bn: 'সাধারণ মাপ' }, args: [6, 4], expected: 24 },
      { id: 'v2', label: { en: 'Non-positive input', bn: 'শূন্য বা ঋণাত্মক মান' }, args: [-2, 5], expected: 0 },
    ],
    hiddenTests: [
      { id: 'h1', args: [0, 10], expected: 0 },
      { id: 'h2', args: [2.5, 4], expected: 10 },
      { id: 'h3', args: [12, 12], expected: 144 },
    ],
    hints: {
      en: [
        'Check width <= 0 || height <= 0 before multiplying.',
        'Return width * height when both dimensions are positive.',
      ],
      bn: [
        'গুণ করার আগে width <= 0 || height <= 0 যাচাই করুন।',
        'উভয় মান ধনাত্মক হলে width * height রিটার্ন করুন।',
      ],
    },
    solution: {
      code: `function rectangleArea(width, height) {
  if (width <= 0 || height <= 0) return 0;
  return width * height;
}`,
      explanation: {
        en: 'Guard against non-positive dimensions first, then multiply width by height.',
        bn: 'প্রথমে অকার্যকর মাপ আটকে দিয়ে পরে প্রস্থ ও উচ্চতা গুণ করা হয়েছে।',
      },
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'type-label-inspector',
    difficulty: 'Beginner',
    category: 'variables-types',
    linkedTopicId: 'data-type-null',
    xpReward: 25,
    title: {
      en: 'Accurate Type Label',
      bn: 'সঠিক ডাটা টাইপ নির্ণয়',
    },
    description: {
      en: 'Write a function detectType(value) that returns "null" if value is null, "array" if Array.isArray(value) is true, and otherwise typeof value.',
      bn: 'detectType(value) ফাংশন লিখুন যা value === null হলে "null", অ্যারে হলে "array", এবং অন্য ক্ষেত্রে typeof value রিটার্ন করবে।',
    },
    constraints: {
      en: ['Handle primitives, null, arrays, and plain objects.'],
      bn: ['প্রিমিটিভ, null, অ্যারে এবং সাধারণ অবজেক্ট হ্যান্ডেল করতে হবে।'],
    },
    functionName: 'detectType',
    starterCode: `function detectType(value) {
  // Handle null and arrays accurately
  
}`,
    examples: [
      {
        inputDisplay: 'detectType(null)',
        outputDisplay: '"null"',
        explanation: {
          en: 'typeof null returns "object" in JS, so checking value === null first fixes that quirk.',
          bn: 'JavaScript-এ typeof null "object" দেয়, তাই আগে value === null যাচাই করতে হয়।',
        },
      },
      {
        inputDisplay: 'detectType([1, 2])',
        outputDisplay: '"array"',
        explanation: {
          en: 'Array.isArray identifies arrays cleanly.',
          bn: 'Array.isArray দিয়ে অ্যারে শনাক্ত করা হয়।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Null check', bn: 'Null যাচাই' }, args: [null], expected: 'null' },
      { id: 'v2', label: { en: 'Array check', bn: 'অ্যারে যাচাই' }, args: [[1, 2, 3]], expected: 'array' },
    ],
    hiddenTests: [
      { id: 'h1', args: ['hello'], expected: 'string' },
      { id: 'h2', args: [42], expected: 'number' },
      { id: 'h3', args: [{ a: 1 }], expected: 'object' },
      { id: 'h4', args: [false], expected: 'boolean' },
    ],
    hints: {
      en: [
        'Check value === null first.',
        'Check Array.isArray(value) before falling back to typeof value.',
      ],
      bn: [
        'সবার আগে value === null যাচাই করুন।',
        'typeof দেওয়ার আগে Array.isArray(value) পরীক্ষা করুন।',
      ],
    },
    solution: {
      code: `function detectType(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}`,
      explanation: {
        en: 'Explicitly checks for null and arrays so they are not misreported as generic "object".',
        bn: 'null এবং array আলাদাভাবে যাচাই করায় ভুল করে "object" দেখায় না।',
      },
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'max-of-three',
    difficulty: 'Beginner',
    category: 'control-flow',
    linkedTopicId: 'cf-else-if',
    xpReward: 25,
    title: {
      en: 'Largest of Three Numbers',
      bn: 'তিনটি সংখ্যার মধ্যে বৃহত্তম',
    },
    description: {
      en: 'Write a function maxOfThree(a, b, c) that returns the largest among three numbers.',
      bn: 'maxOfThree(a, b, c) ফাংশনটি লিখুন যা তিনটি সংখ্যার মধ্যে সবচেয়ে বড় সংখ্যাটি রিটার্ন করবে।',
    },
    constraints: {
      en: ['Numbers may be negative, equal, or decimal.'],
      bn: ['সংখ্যাগুলো ঋণাত্মক, সমান বা দশমিক হতে পারে।'],
    },
    functionName: 'maxOfThree',
    starterCode: `function maxOfThree(a, b, c) {
  // Return the largest number among a, b, c
  
}`,
    examples: [
      {
        inputDisplay: 'maxOfThree(4, 9, 2)',
        outputDisplay: '9',
        explanation: {
          en: '9 is greater than 4 and 2.',
          bn: '৪ এবং ২-এর চেয়ে ৯ বড়।',
        },
      },
      {
        inputDisplay: 'maxOfThree(-5, -1, -9)',
        outputDisplay: '-1',
        explanation: {
          en: '-1 is the largest negative value.',
          bn: 'ঋণাত্মক সংখ্যাগুলোর মধ্যে -১ সবচেয়ে বড়।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Positive values', bn: 'ধনাত্মক সংখ্যা' }, args: [4, 9, 2], expected: 9 },
      { id: 'v2', label: { en: 'All negative', bn: 'সব ঋণাত্মক' }, args: [-5, -1, -9], expected: -1 },
    ],
    hiddenTests: [
      { id: 'h1', args: [7, 7, 7], expected: 7 },
      { id: 'h2', args: [1.2, 1.9, 1.5], expected: 1.9 },
      { id: 'h3', args: [0, -10, 5], expected: 5 },
    ],
    hints: {
      en: [
        'Track a best variable initialized to a, then compare b and c.',
        'Or use Math.max(a, b, c).',
      ],
      bn: [
        'একটি ভেরিয়েবলে a রেখে b ও c-এর সাথে তুলনা করুন।',
        'চাইলে Math.max(a, b, c) ব্যবহার করতে পারেন।',
      ],
    },
    solution: {
      code: `function maxOfThree(a, b, c) {
  let max = a;
  if (b > max) max = b;
  if (c > max) max = c;
  return max;
}`,
      explanation: {
        en: 'Sequential comparison updates max whenever a larger candidate is found.',
        bn: 'ধারাবাহিকভাবে তুলনা করে বড় মান পেলেই max আপডেট করা হয়েছে।',
      },
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'grade-letter-assigner',
    difficulty: 'Beginner',
    category: 'control-flow',
    linkedTopicId: 'cf-else-if',
    xpReward: 25,
    title: {
      en: 'Exam Grade Classifier',
      bn: 'পরীক্ষার গ্রেড নির্ণয়',
    },
    description: {
      en: 'Write a function getGrade(score) that returns "A" for 80–100, "B" for 70–79, "C" for 60–69, "D" for 50–59, "F" for 0–49, and "Invalid" if score < 0 or score > 100.',
      bn: 'getGrade(score) ফাংশন লিখুন: ৮০–১০০ হলে "A", ৭০–৭৯ হলে "B", ৬০–৬৯ হলে "C", ৫০–৫৯ হলে "D", ০–৪৯ হলে "F", এবং ০-এর কম বা ১০০-এর বেশি হলে "Invalid" রিটার্ন করবে।',
    },
    constraints: {
      en: ['score is a number.'],
      bn: ['score একটি সংখ্যা।'],
    },
    functionName: 'getGrade',
    starterCode: `function getGrade(score) {
  // Return grade letter or "Invalid"
  
}`,
    examples: [
      {
        inputDisplay: 'getGrade(85)',
        outputDisplay: '"A"',
        explanation: {
          en: '85 falls in 80–100, returning "A".',
          bn: '৮৫ নম্বর ৮০–১০০ সীমায় পড়ায় "A" রিটার্ন করে।',
        },
      },
      {
        inputDisplay: 'getGrade(105)',
        outputDisplay: '"Invalid"',
        explanation: {
          en: 'Scores above 100 are out of range.',
          bn: '১০০-এর বেশি নম্বর সীমার বাইরে হওয়ায় "Invalid"।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Grade A', bn: 'গ্রেড A' }, args: [85], expected: 'A' },
      { id: 'v2', label: { en: 'Out of range', bn: 'সীমার বাইরে' }, args: [105], expected: 'Invalid' },
    ],
    hiddenTests: [
      { id: 'h1', args: [80], expected: 'A' },
      { id: 'h2', args: [70], expected: 'B' },
      { id: 'h3', args: [60], expected: 'C' },
      { id: 'h4', args: [50], expected: 'D' },
      { id: 'h5', args: [0], expected: 'F' },
      { id: 'h6', args: [-1], expected: 'Invalid' },
    ],
    hints: {
      en: [
        'Validate score < 0 || score > 100 at the very top.',
        'Order else-if branches from highest threshold (80) down to 50.',
      ],
      bn: [
        'সবার আগে score < 0 || score > 100 যাচাই করুন।',
        'বড় সীমা (৮০) থেকে ছোট সীমা (৫০) অনুযায়ী else if লিখুন।',
      ],
    },
    solution: {
      code: `function getGrade(score) {
  if (score < 0 || score > 100) return 'Invalid';
  if (score >= 80) return 'A';
  if (score >= 70) return 'B';
  if (score >= 60) return 'C';
  if (score >= 50) return 'D';
  return 'F';
}`,
      explanation: {
        en: 'Descending threshold checks avoid redundant upper-bound comparisons.',
        bn: 'বড় থেকে ছোট ক্রমে শর্ত যাচাই করলে কোড সহজ ও ত্রুটিমুক্ত হয়।',
      },
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'minutes-to-seconds',
    difficulty: 'Beginner',
    category: 'operators-math',
    linkedTopicId: 'op-arithmetic',
    xpReward: 25,
    title: {
      en: 'Hours & Minutes to Seconds',
      bn: 'ঘণ্টা ও মিনিট থেকে সেকেন্ড',
    },
    description: {
      en: 'Write a function toSeconds(hours, minutes) that converts hours and minutes into total seconds.',
      bn: 'toSeconds(hours, minutes) ফাংশনটি লিখুন যা ঘণ্টা ও মিনিটকে মোট সেকেন্ডে রূপান্তর করে রিটার্ন করবে।',
    },
    constraints: {
      en: ['hours >= 0 and minutes >= 0.'],
      bn: ['hours >= 0 এবং minutes >= 0।'],
    },
    functionName: 'toSeconds',
    starterCode: `function toSeconds(hours, minutes) {
  // 1 hour = 3600s, 1 minute = 60s
  
}`,
    examples: [
      {
        inputDisplay: 'toSeconds(1, 30)',
        outputDisplay: '5400',
        explanation: {
          en: '3600 + 1800 = 5400 seconds.',
          bn: '৩৬০০ + ১৮০০ = ৫৪০০ সেকেন্ড।',
        },
      },
      {
        inputDisplay: 'toSeconds(0, 5)',
        outputDisplay: '300',
        explanation: {
          en: '5 * 60 = 300 seconds.',
          bn: '৫ * ৬০ = ৩০০ সেকেন্ড।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Hours and minutes', bn: 'ঘণ্টা ও মিনিট' }, args: [1, 30], expected: 5400 },
      { id: 'v2', label: { en: 'Minutes only', bn: 'শুধু মিনিট' }, args: [0, 5], expected: 300 },
    ],
    hiddenTests: [
      { id: 'h1', args: [0, 0], expected: 0 },
      { id: 'h2', args: [2, 0], expected: 7200 },
      { id: 'h3', args: [3, 15], expected: 11700 },
    ],
    hints: {
      en: [
        'Multiply hours by 3600 and minutes by 60, then add them.',
      ],
      bn: [
        'hours-কে ৩৬০০ দিয়ে এবং minutes-কে ৬০ দিয়ে গুণ করে যোগ করুন।',
      ],
    },
    solution: {
      code: `function toSeconds(hours, minutes) {
  return hours * 3600 + minutes * 60;
}`,
      explanation: {
        en: 'Direct arithmetic conversion using 3600 seconds/hour and 60 seconds/minute.',
        bn: 'প্রতি ঘণ্টায় ৩৬০০ ও প্রতি মিনিটে ৬০ সেকেন্ড হিসেবে সরাসরি হিসাব করা হয়েছে।',
      },
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'can-vote-eligibility',
    difficulty: 'Beginner',
    category: 'operators-math',
    linkedTopicId: 'op-logical',
    xpReward: 25,
    title: {
      en: 'Voting Eligibility Check',
      bn: 'ভোটার হওয়ার যোগ্যতা যাচাই',
    },
    description: {
      en: 'Write a function canVote(age, isCitizen) that returns true only when age is at least 18 AND isCitizen is strictly true.',
      bn: 'canVote(age, isCitizen) ফাংশন লিখুন যা বয়স অন্তত ১৮ এবং isCitizen === true হলেই কেবল true রিটার্ন করবে।',
    },
    constraints: {
      en: ['age is a number; isCitizen is a boolean or value.'],
      bn: ['age একটি সংখ্যা এবং isCitizen একটি মান।'],
    },
    functionName: 'canVote',
    starterCode: `function canVote(age, isCitizen) {
  // Check both age >= 18 and isCitizen === true
  
}`,
    examples: [
      {
        inputDisplay: 'canVote(20, true)',
        outputDisplay: 'true',
        explanation: {
          en: 'Both conditions hold.',
          bn: 'উভয় শর্ত পূরণ হয়েছে।',
        },
      },
      {
        inputDisplay: 'canVote(20, false)',
        outputDisplay: 'false',
        explanation: {
          en: 'isCitizen is false, so result is false.',
          bn: 'নাগরিক না হওয়ায় ফল false।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Eligible citizen', bn: 'যোগ্য নাগরিক' }, args: [20, true], expected: true },
      { id: 'v2', label: { en: 'Non-citizen', bn: 'নাগরিক নয়' }, args: [20, false], expected: false },
    ],
    hiddenTests: [
      { id: 'h1', args: [18, true], expected: true },
      { id: 'h2', args: [17, true], expected: false },
      { id: 'h3', args: [25, 'yes'], expected: false },
    ],
    hints: {
      en: [
        'Use logical AND (&&) and strict equality (=== true).',
      ],
      bn: [
        'লজিক্যাল AND (&&) এবং স্ট্রিক্ট ইকুয়ালিটি (=== true) ব্যবহার করুন।',
      ],
    },
    solution: {
      code: `function canVote(age, isCitizen) {
  return age >= 18 && isCitizen === true;
}`,
      explanation: {
        en: 'Strict comparison ensures truthy strings like "yes" do not pass accidentally.',
        bn: 'স্ট্রিক্ট তুলনা নিশ্চিত করে যে "yes"-এর মতো truthy মান ভুল করে true না দেয়।',
      },
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'string-length-compare',
    difficulty: 'Beginner',
    category: 'strings',
    linkedTopicId: 'data-type-string',
    xpReward: 25,
    title: {
      en: 'Longer String Selector',
      bn: 'দীর্ঘতর স্ট্রিং বাছাই',
    },
    description: {
      en: 'Write a function longerString(a, b) that returns the longer string between a and b. If both have the same length, return "equal".',
      bn: 'longerString(a, b) ফাংশন লিখুন যা a ও b-এর মধ্যে বড় দৈর্ঘ্যের স্ট্রিংটি রিটার্ন করবে। সমান হলে "equal" রিটার্ন করুন।',
    },
    constraints: {
      en: ['a and b are valid strings.'],
      bn: ['a এবং b উভয়ই স্ট্রিং।'],
    },
    functionName: 'longerString',
    starterCode: `function longerString(a, b) {
  // Compare a.length and b.length
  
}`,
    examples: [
      {
        inputDisplay: 'longerString("hello", "hi")',
        outputDisplay: '"hello"',
        explanation: {
          en: '"hello" has length 5 > 2.',
          bn: '"hello"-এর দৈর্ঘ্য ৫, যা ২ থেকে বড়।',
        },
      },
      {
        inputDisplay: 'longerString("abc", "xyz")',
        outputDisplay: '"equal"',
        explanation: {
          en: 'Both have length 3.',
          bn: 'উভয়ের দৈর্ঘ্য ৩।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'First longer', bn: 'প্রথমটি বড়' }, args: ['hello', 'hi'], expected: 'hello' },
      { id: 'v2', label: { en: 'Equal length', bn: 'সমান দৈর্ঘ্য' }, args: ['abc', 'xyz'], expected: 'equal' },
    ],
    hiddenTests: [
      { id: 'h1', args: ['a', 'abcd'], expected: 'abcd' },
      { id: 'h2', args: ['', ''], expected: 'equal' },
      { id: 'h3', args: ['', 'js'], expected: 'js' },
    ],
    hints: {
      en: [
        'Use the .length property on both strings.',
      ],
      bn: [
        'উভয় স্ট্রিংয়ের .length প্রপার্টি তুলনা করুন।',
      ],
    },
    solution: {
      code: `function longerString(a, b) {
  if (a.length > b.length) return a;
  if (b.length > a.length) return b;
  return 'equal';
}`,
      explanation: {
        en: 'Compares string lengths directly in constant time.',
        bn: 'সরাসরি স্ট্রিংয়ের দৈর্ঘ্য তুলনা করে ফলাফল রিটার্ন করা হয়েছে।',
      },
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'sum-1-to-n',
    difficulty: 'Beginner',
    category: 'control-flow',
    linkedTopicId: 'cf-for',
    xpReward: 25,
    title: {
      en: 'Sum From 1 to N',
      bn: '১ থেকে N পর্যন্ত যোগফল',
    },
    description: {
      en: 'Write a function sumUpTo(n) that returns the sum of all integers from 1 through n. If n < 1, return 0.',
      bn: 'sumUpTo(n) ফাংশন লিখুন যা ১ থেকে n পর্যন্ত সব পূর্ণসংখ্যার যোগফল রিটার্ন করবে। n < 1 হলে ০ রিটার্ন করুন।',
    },
    constraints: {
      en: ['n is an integer up to 100000.'],
      bn: ['n একটি পূর্ণসংখ্যা (সর্বোচ্চ ১০০০০০)।'],
    },
    functionName: 'sumUpTo',
    starterCode: `function sumUpTo(n) {
  // Sum integers from 1 to n
  
}`,
    examples: [
      {
        inputDisplay: 'sumUpTo(5)',
        outputDisplay: '15',
        explanation: {
          en: '1 + 2 + 3 + 4 + 5 = 15.',
          bn: '১ + ২ + ৩ + ৪ + ৫ = ১৫।',
        },
      },
      {
        inputDisplay: 'sumUpTo(0)',
        outputDisplay: '0',
        explanation: {
          en: 'Since n < 1, return 0.',
          bn: 'n < 1 হওয়ায় ০ রিটার্ন হয়েছে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Sum up to 5', bn: '৫ পর্যন্ত যোগফল' }, args: [5], expected: 15 },
      { id: 'v2', label: { en: 'Zero or negative', bn: 'শূন্য বা ঋণাত্মক' }, args: [0], expected: 0 },
    ],
    hiddenTests: [
      { id: 'h1', args: [1], expected: 1 },
      { id: 'h2', args: [10], expected: 55 },
      { id: 'h3', args: [-4], expected: 0 },
      { id: 'h4', args: [100], expected: 5050 },
    ],
    hints: {
      en: [
        'Use a for loop from i = 1 to n, or the arithmetic formula (n * (n + 1)) / 2.',
      ],
      bn: [
        'for লুপ দিয়ে ১ থেকে n পর্যন্ত যোগ করুন, অথবা (n * (n + 1)) / 2 সূত্র ব্যবহার করুন।',
      ],
    },
    solution: {
      code: `function sumUpTo(n) {
  if (n < 1) return 0;
  return (n * (n + 1)) / 2;
}`,
      explanation: {
        en: 'Gauss arithmetic progression formula computes the sum in O(1) time.',
        bn: 'গাউসের সূত্র ব্যবহার করে O(1) সময়ে যোগফল নির্ণয় করা যায়।',
      },
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'array-first-last',
    difficulty: 'Beginner',
    category: 'arrays',
    linkedTopicId: 'arr-access-modify',
    xpReward: 25,
    title: {
      en: 'First and Last Array Elements',
      bn: 'অ্যারের প্রথম ও শেষ উপাদান',
    },
    description: {
      en: 'Write a function firstAndLast(arr) that returns a 2-element array [first, last]. If arr is empty, return [].',
      bn: 'firstAndLast(arr) ফাংশন লিখুন যা অ্যারের [প্রথম, শেষ] উপাদান নিয়ে ২ উপাদানের নতুন অ্যারে রিটার্ন করবে। অ্যারে খালি হলে [] রিটার্ন করুন।',
    },
    constraints: {
      en: ['arr is a valid array (may have 0, 1, or more elements).'],
      bn: ['arr একটি বৈধ অ্যারে (০, ১ বা তার বেশি উপাদান থাকতে পারে)।'],
    },
    functionName: 'firstAndLast',
    starterCode: `function firstAndLast(arr) {
  // Return [first, last] or []
  
}`,
    examples: [
      {
        inputDisplay: 'firstAndLast([10, 20, 30])',
        outputDisplay: '[10, 30]',
        explanation: {
          en: 'First is 10 and last is 30.',
          bn: 'প্রথম উপাদান ১০ এবং শেষ উপাদান ৩০।',
        },
      },
      {
        inputDisplay: 'firstAndLast([7])',
        outputDisplay: '[7, 7]',
        explanation: {
          en: 'For a single-item array, both first and last are 7.',
          bn: 'একটি উপাদান থাকলে প্রথম ও শেষ উভয়ই ৭।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Multiple items', bn: 'একাধিক উপাদান' }, args: [[10, 20, 30]], expected: [10, 30] },
      { id: 'v2', label: { en: 'Single item', bn: 'একটি উপাদান' }, args: [[7]], expected: [7, 7] },
    ],
    hiddenTests: [
      { id: 'h1', args: [[]], expected: [] },
      { id: 'h2', args: [['a', 'b']], expected: ['a', 'b'] },
      { id: 'h3', args: [[true, false, true]], expected: [true, true] },
    ],
    hints: {
      en: [
        'Handle arr.length === 0 first.',
        'The last index is arr.length - 1.',
      ],
      bn: [
        'প্রথমে arr.length === 0 হলে [] রিটার্ন করুন।',
        'শেষ ইনডেক্স হলো arr.length - 1।',
      ],
    },
    solution: {
      code: `function firstAndLast(arr) {
  if (arr.length === 0) return [];
  return [arr[0], arr[arr.length - 1]];
}`,
      explanation: {
        en: 'Reads index 0 and arr.length - 1 after checking for an empty array.',
        bn: 'খালি অ্যারে যাচাই করে ০ ও arr.length - 1 ইনডেক্সের মান নেওয়া হয়েছে।',
      },
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'repeat-text-n-times',
    difficulty: 'Beginner',
    category: 'strings',
    linkedTopicId: 'cf-for',
    xpReward: 25,
    title: {
      en: 'Repeat String N Times',
      bn: 'স্ট্রিং N বার পুনরাবৃত্তি',
    },
    description: {
      en: 'Write a function repeatWord(word, count) that repeats word count times joined with "-" (e.g., repeatWord("js", 3) -> "js-js-js"). If count <= 0, return "".',
      bn: 'repeatWord(word, count) ফাংশন লিখুন যা word-কে "-" দিয়ে যুক্ত করে count বার রিটার্ন করবে (যেমন "js-js-js")। count <= 0 হলে "" রিটার্ন করুন।',
    },
    constraints: {
      en: ['word is a string; count is an integer.'],
      bn: ['word একটি স্ট্রিং এবং count একটি পূর্ণসংখ্যা।'],
    },
    functionName: 'repeatWord',
    starterCode: `function repeatWord(word, count) {
  // Repeat word count times separated by "-"
  
}`,
    examples: [
      {
        inputDisplay: 'repeatWord("js", 3)',
        outputDisplay: '"js-js-js"',
        explanation: {
          en: 'Three copies joined by "-".',
          bn: 'তিনবার "-" দিয়ে যুক্ত করা হয়েছে।',
        },
      },
      {
        inputDisplay: 'repeatWord("hi", 0)',
        outputDisplay: '""',
        explanation: {
          en: 'Count <= 0 yields empty string.',
          bn: 'count <= 0 হলে খালি স্ট্রিং।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Repeat 3 times', bn: '৩ বার' }, args: ['js', 3], expected: 'js-js-js' },
      { id: 'v2', label: { en: 'Zero count', bn: 'শূন্য বার' }, args: ['hi', 0], expected: '' },
    ],
    hiddenTests: [
      { id: 'h1', args: ['code', 1], expected: 'code' },
      { id: 'h2', args: ['a', -2], expected: '' },
      { id: 'h3', args: ['ok', 4], expected: 'ok-ok-ok-ok' },
    ],
    hints: {
      en: [
        'Push word into an array count times and use .join("-").',
      ],
      bn: [
        'একটি অ্যারেতে count বার word রেখে .join("-") ব্যবহার করুন।',
      ],
    },
    solution: {
      code: `function repeatWord(word, count) {
  if (count <= 0) return '';
  const parts = [];
  for (let i = 0; i < count; i += 1) {
    parts.push(word);
  }
  return parts.join('-');
}`,
      explanation: {
        en: 'Building an array and joining with "-" avoids trailing separator issues.',
        bn: 'অ্যারে বানিয়ে join("-") করলে শেষে বাড়তি হাইফেন থাকে না।',
      },
      timeComplexity: 'O(count)',
      spaceComplexity: 'O(count)',
    },
  },
  {
    id: 'square-number-fn',
    difficulty: 'Beginner',
    category: 'functions-recursion',
    linkedTopicId: 'fn-return-value',
    xpReward: 25,
    title: {
      en: 'Absolute Difference',
      bn: 'দুটি সংখ্যার পরম পার্থক্য',
    },
    description: {
      en: 'Write a function absDiff(a, b) that always returns the non-negative difference between a and b.',
      bn: 'absDiff(a, b) ফাংশন লিখুন যা সবসময় a এবং b-এর অঋণাত্মক পার্থক্য রিটার্ন করবে।',
    },
    constraints: {
      en: ['a and b are numbers.'],
      bn: ['a ও b যেকোনো সংখ্যা।'],
    },
    functionName: 'absDiff',
    starterCode: `function absDiff(a, b) {
  // Return |a - b|
  
}`,
    examples: [
      {
        inputDisplay: 'absDiff(3, 10)',
        outputDisplay: '7',
        explanation: {
          en: '|3 - 10| = 7.',
          bn: '|৩ - ১০| = ৭।',
        },
      },
      {
        inputDisplay: 'absDiff(10, 3)',
        outputDisplay: '7',
        explanation: {
          en: '|10 - 3| = 7.',
          bn: '|১০ - ৩| = ৭।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Smaller minus larger', bn: 'ছোট থেকে বড় বিয়োগ' }, args: [3, 10], expected: 7 },
      { id: 'v2', label: { en: 'Negative numbers', bn: 'ঋণাত্মক সংখ্যা' }, args: [-5, 4], expected: 9 },
    ],
    hiddenTests: [
      { id: 'h1', args: [5, 5], expected: 0 },
      { id: 'h2', args: [-10, -3], expected: 7 },
      { id: 'h3', args: [2.5, 1], expected: 1.5 },
    ],
    hints: {
      en: [
        'Use Math.abs(a - b) or check if a >= b ? a - b : b - a.',
      ],
      bn: [
        'Math.abs(a - b) ব্যবহার করুন অথবা বড়টি থেকে ছোটটি বিয়োগ করুন।',
      ],
    },
    solution: {
      code: `function absDiff(a, b) {
  return Math.abs(a - b);
}`,
      explanation: {
        en: 'Math.abs converts any negative difference into its positive magnitude.',
        bn: 'Math.abs যেকোনো ঋণাত্মক পার্থক্যকে ধনাত্মক মানে রূপান্তর করে।',
      },
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'day-type-switch',
    difficulty: 'Beginner',
    category: 'control-flow',
    linkedTopicId: 'cf-switch',
    xpReward: 25,
    title: {
      en: 'Weekday or Weekend',
      bn: 'কর্মদিবস না সাপ্তাহিক ছুটি',
    },
    description: {
      en: 'Write a function dayType(day) that accepts a day name (case-insensitive, e.g. "Friday", "sunday") and returns "Weekend" for Friday or Saturday, "Weekday" for Sunday–Thursday, and "Invalid" otherwise.',
      bn: 'dayType(day) ফাংশন লিখুন যা দিনটির নাম (বড়/ছোট হাতের অক্ষর নির্বিশেষে) নিয়ে Friday বা Saturday হলে "Weekend", Sunday–Thursday হলে "Weekday", এবং অন্য কিছু হলে "Invalid" রিটার্ন করবে।',
    },
    constraints: {
      en: ['day is a string (may contain whitespace or mixed case).'],
      bn: ['day একটি স্ট্রিং (স্পেস বা মিশ্র অক্ষর থাকতে পারে)।'],
    },
    functionName: 'dayType',
    starterCode: `function dayType(day) {
  // Normalize with trim().toLowerCase() and classify
  
}`,
    examples: [
      {
        inputDisplay: 'dayType("Friday")',
        outputDisplay: '"Weekend"',
        explanation: {
          en: 'Friday is classified as Weekend.',
          bn: 'Friday সাপ্তাহিক ছুটি হিসেবে "Weekend"।',
        },
      },
      {
        inputDisplay: 'dayType("monday")',
        outputDisplay: '"Weekday"',
        explanation: {
          en: 'Monday is a Weekday.',
          bn: 'Monday একটি "Weekday"।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Weekend check', bn: 'ছুটির দিন' }, args: ['Friday'], expected: 'Weekend' },
      { id: 'v2', label: { en: 'Weekday check', bn: 'কর্মদিবস' }, args: ['  MONDAY '], expected: 'Weekday' },
    ],
    hiddenTests: [
      { id: 'h1', args: ['saturday'], expected: 'Weekend' },
      { id: 'h2', args: ['sunday'], expected: 'Weekday' },
      { id: 'h3', args: ['thursday'], expected: 'Weekday' },
      { id: 'h4', args: ['funday'], expected: 'Invalid' },
    ],
    hints: {
      en: [
        'Normalize day using String(day).trim().toLowerCase().',
        'Use a switch statement grouping weekend vs weekday cases.',
      ],
      bn: [
        'প্রথমে trim().toLowerCase() দিয়ে দিনটির নাম স্বাভাবিক করুন।',
        'switch স্টেটমেন্টে কেসগুলো গ্রুপ করুন।',
      ],
    },
    solution: {
      code: `function dayType(day) {
  const d = String(day).trim().toLowerCase();
  switch (d) {
    case 'friday':
    case 'saturday':
      return 'Weekend';
    case 'sunday':
    case 'monday':
    case 'tuesday':
    case 'wednesday':
    case 'thursday':
      return 'Weekday';
    default:
      return 'Invalid';
  }
}`,
      explanation: {
        en: 'Case fall-through in switch groups multiple matching days cleanly.',
        bn: 'switch-এ একাধিক case একসাথে গ্রুপ করে কোড সংক্ষিপ্ত রাখা হয়েছে।',
      },
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'read-object-property',
    difficulty: 'Beginner',
    category: 'objects-maps',
    linkedTopicId: 'obj-access-modify',
    xpReward: 25,
    title: {
      en: 'Safe Property Reader',
      bn: 'অবজেক্ট প্রপার্টি নিরাপদ পাঠ',
    },
    description: {
      en: 'Write a function getPropOrDefault(obj, key, fallback) that returns obj[key] if obj is a non-null object and has its own property key (and value is not undefined); otherwise return fallback.',
      bn: 'getPropOrDefault(obj, key, fallback) ফাংশন লিখুন: obj নাল-নয় এমন অবজেক্ট হলে এবং তার নিজস্ব প্রপার্টি key থাকলে (এবং মান undefined না হলে) obj[key] রিটার্ন করবে, নতুবা fallback রিটার্ন করবে।',
    },
    constraints: {
      en: ['obj may be null, undefined, or a plain object.'],
      bn: ['obj নাল, undefined বা সাধারণ অবজেক্ট হতে পারে।'],
    },
    functionName: 'getPropOrDefault',
    starterCode: `function getPropOrDefault(obj, key, fallback) {
  // Safely read obj[key] or return fallback
  
}`,
    examples: [
      {
        inputDisplay: 'getPropOrDefault({ lang: "JS" }, "lang", "N/A")',
        outputDisplay: '"JS"',
        explanation: {
          en: 'Key "lang" exists with value "JS".',
          bn: '"lang" কী-টির মান "JS" পাওয়া গেছে।',
        },
      },
      {
        inputDisplay: 'getPropOrDefault(null, "lang", "N/A")',
        outputDisplay: '"N/A"',
        explanation: {
          en: 'obj is null, so fallback is returned without throwing TypeError.',
          bn: 'obj null হওয়ায় এরর ছাড়াই fallback রিটার্ন হয়েছে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Existing key', bn: 'বিদ্যমান কী' }, args: [{ lang: 'JS' }, 'lang', 'N/A'], expected: 'JS' },
      { id: 'v2', label: { en: 'Null object', bn: 'Null অবজেক্ট' }, args: [null, 'lang', 'N/A'], expected: 'N/A' },
    ],
    hiddenTests: [
      { id: 'h1', args: [{ count: 0 }, 'count', 10], expected: 0 },
      { id: 'h2', args: [{ flag: false }, 'flag', true], expected: false },
      { id: 'h3', args: [{}, 'toString', 'none'], expected: 'none' },
    ],
    hints: {
      en: [
        'Use Object.prototype.hasOwnProperty.call(obj, key) so prototype keys like "toString" are ignored.',
        'Do not use || fallback because 0 and false are valid values!',
      ],
      bn: [
        'প্রোটোটাইপ কী এড়াতে Object.prototype.hasOwnProperty.call(obj, key) ব্যবহার করুন।',
        '|| অপারেটর ব্যবহার করবেন না কারণ 0 এবং false বৈধ মান!',
      ],
    },
    solution: {
      code: `function getPropOrDefault(obj, key, fallback) {
  if (!obj || typeof obj !== 'object') return fallback;
  if (Object.prototype.hasOwnProperty.call(obj, key) && obj[key] !== undefined) {
    return obj[key];
  }
  return fallback;
}`,
      explanation: {
        en: 'Preserves falsy values like 0 or false while safely guarding null objects and inherited properties.',
        bn: '0 বা false-এর মতো বৈধ ফলসি মান সংরক্ষণ করে এবং null অবজেক্টে ক্র্যাশ প্রতিরোধ করে।',
      },
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'swap-two-elements',
    difficulty: 'Beginner',
    category: 'arrays',
    linkedTopicId: 'arr-access-modify',
    xpReward: 25,
    title: {
      en: 'Swap Array Endpoints',
      bn: 'অ্যারের প্রথম ও শেষ অদলবদল',
    },
    description: {
      en: 'Write a function swapEnds(arr) that returns a NEW array with the first and last elements swapped, without mutating the original array.',
      bn: 'swapEnds(arr) ফাংশন লিখুন যা মূল অ্যারে পরিবর্তন না করে প্রথম ও শেষ উপাদান অদলবদল করা একটি নতুন অ্যারে রিটার্ন করবে।',
    },
    constraints: {
      en: ['Do not mutate input array arr.'],
      bn: ['মূল অ্যারে arr পরিবর্তন করা যাবে না।'],
    },
    functionName: 'swapEnds',
    starterCode: `function swapEnds(arr) {
  // Clone arr and swap index 0 and last index
  
}`,
    examples: [
      {
        inputDisplay: 'swapEnds([1, 2, 3, 4])',
        outputDisplay: '[4, 2, 3, 1]',
        explanation: {
          en: '1 and 4 are swapped in the new array.',
          bn: 'নতুন অ্যারেতে ১ এবং ৪ অদলবদল হয়েছে।',
        },
      },
      {
        inputDisplay: 'swapEnds([9])',
        outputDisplay: '[9]',
        explanation: {
          en: 'Arrays with <= 1 item remain unchanged.',
          bn: '১ বা ০ উপাদানের অ্যারে অপরিবর্তিত থাকে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: '4 elements', bn: '৪টি উপাদান' }, args: [[1, 2, 3, 4]], expected: [4, 2, 3, 1] },
      { id: 'v2', label: { en: 'Single element', bn: 'একটি উপাদান' }, args: [[9]], expected: [9] },
    ],
    hiddenTests: [
      { id: 'h1', args: [[]], expected: [] },
      { id: 'h2', args: [['x', 'y']], expected: ['y', 'x'] },
    ],
    hints: {
      en: [
        'Copy the array using [...arr] first.',
      ],
      bn: [
        'প্রথমে [...arr] দিয়ে অ্যারের কপি তৈরি করুন।',
      ],
    },
    solution: {
      code: `function swapEnds(arr) {
  const copy = [...arr];
  if (copy.length < 2) return copy;
  const temp = copy[0];
  copy[0] = copy[copy.length - 1];
  copy[copy.length - 1] = temp;
  return copy;
}`,
      explanation: {
        en: 'Spread syntax creates a shallow copy before swapping endpoints.',
        bn: 'স্প্রেড সিনট্যাক্স দিয়ে নতুন কপি বানিয়ে অদলবদল করা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'multiply-array-by-k',
    difficulty: 'Beginner',
    category: 'arrays',
    linkedTopicId: 'arr-iteration',
    xpReward: 25,
    title: {
      en: 'Scale Array Elements',
      bn: 'অ্যারের প্রতিটি উপাদান গুণ',
    },
    description: {
      en: 'Write a function scaleArray(nums, factor) that returns a new array with every number multiplied by factor.',
      bn: 'scaleArray(nums, factor) ফাংশন লিখুন যা nums অ্যারের প্রতিটি সংখ্যাকে factor দিয়ে গুণ করে নতুন অ্যারে রিটার্ন করবে।',
    },
    constraints: {
      en: ['nums is an array of numbers; factor is a number.'],
      bn: ['nums সংখ্যার অ্যারে এবং factor একটি সংখ্যা।'],
    },
    functionName: 'scaleArray',
    starterCode: `function scaleArray(nums, factor) {
  // Return new array with elements multiplied by factor
  
}`,
    examples: [
      {
        inputDisplay: 'scaleArray([2, 4, 6], 3)',
        outputDisplay: '[6, 12, 18]',
        explanation: {
          en: 'Each value is multiplied by 3.',
          bn: 'প্রতিটি সংখ্যা ৩ দিয়ে গুণ হয়েছে।',
        },
      },
      {
        inputDisplay: 'scaleArray([], 5)',
        outputDisplay: '[]',
        explanation: {
          en: 'Empty array stays empty.',
          bn: 'খালি অ্যারে খালিই থাকে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Multiply by 3', bn: '৩ দিয়ে গুণ' }, args: [[2, 4, 6], 3], expected: [6, 12, 18] },
      { id: 'v2', label: { en: 'Empty array', bn: 'খালি অ্যারে' }, args: [[], 5], expected: [] },
    ],
    hiddenTests: [
      { id: 'h1', args: [[1, -2, 0], 0], expected: [0, 0, 0] },
      { id: 'h2', args: [[5, 10], -1], expected: [-5, -10] },
    ],
    hints: {
      en: [
        'Use nums.map(n => n * factor), and normalize -0 if multiplying negative by 0 (n * factor || 0).',
      ],
      bn: [
        'nums.map(n => n * factor || 0) ব্যবহার করতে পারেন (যাতে -0 না আসে)।',
      ],
    },
    solution: {
      code: `function scaleArray(nums, factor) {
  return nums.map((n) => {
    const val = n * factor;
    return val === 0 ? 0 : val;
  });
}`,
      explanation: {
        en: 'Array.prototype.map transforms each element cleanly without mutating the input, normalizing -0 to 0.',
        bn: 'map() মূল অ্যারে বদলে না দিয়ে প্রতিটি উপাদান রূপান্তর করে এবং -০ কে ০ তে স্বাভাবিক করে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },

  // ============================
  // EASY (+17 => Total 20)
  // ============================
  {
    id: 'count-vowels',
    difficulty: 'Easy',
    category: 'strings',
    linkedTopicId: 'cf-for-in-of',
    xpReward: 40,
    title: {
      en: 'Vowel Counter',
      bn: 'স্বরবর্ণ (Vowel) গণনা',
    },
    description: {
      en: 'Write a function countVowels(text) that returns the total count of English vowels (a, e, i, o, u, case-insensitive) in text.',
      bn: 'countVowels(text) ফাংশন লিখুন যা text স্ট্রিংয়ের মধ্যে মোট কতটি ইংরেজি vowel (a, e, i, o, u — ছোট/বড় হাতের অক্ষর নির্বিশেষে) আছে তা রিটার্ন করবে।',
    },
    constraints: {
      en: ['text is a string.'],
      bn: ['text একটি স্ট্রিং।'],
    },
    functionName: 'countVowels',
    starterCode: `function countVowels(text) {
  // Count a, e, i, o, u regardless of case
  
}`,
    examples: [
      {
        inputDisplay: 'countVowels("JavaScript")',
        outputDisplay: '3',
        explanation: {
          en: 'a, a, i -> 3 vowels.',
          bn: 'a, a, i মোট ৩টি vowel।',
        },
      },
      {
        inputDisplay: 'countVowels("AEIOU")',
        outputDisplay: '5',
        explanation: {
          en: 'All 5 uppercase vowels are counted.',
          bn: 'বড় হাতের ৫টি vowel-ই গণনা হয়েছে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Mixed word', bn: 'মিশ্র শব্দ' }, args: ['JavaScript'], expected: 3 },
      { id: 'v2', label: { en: 'Uppercase vowels', bn: 'বড় হাতের অক্ষর' }, args: ['AEIOU'], expected: 5 },
    ],
    hiddenTests: [
      { id: 'h1', args: ['rhythm'], expected: 0 },
      { id: 'h2', args: [''], expected: 0 },
      { id: 'h3', args: ['Hello World!'], expected: 3 },
    ],
    hints: {
      en: [
        'Create a Set or string "aeiou" and check ch.toLowerCase().',
      ],
      bn: [
        '"aeiou" স্ট্রিং বা Set ব্যবহার করে প্রতিটি অক্ষর ছোট হাতের করে যাচাই করুন।',
      ],
    },
    solution: {
      code: `function countVowels(text) {
  const vowels = new Set(['a', 'e', 'i', 'o', 'u']);
  let count = 0;
  for (const ch of text.toLowerCase()) {
    if (vowels.has(ch)) count += 1;
  }
  return count;
}`,
      explanation: {
        en: 'Iterates once through the lowercased string with O(1) Set lookups.',
        bn: 'স্ট্রিংটি একবার ঘুরে Set দিয়ে O(1) সময়ে প্রতিটি অক্ষর যাচাই করা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'palindrome-checker',
    difficulty: 'Easy',
    category: 'strings',
    linkedTopicId: 'data-type-string',
    xpReward: 40,
    title: {
      en: 'Alphanumeric Palindrome Check',
      bn: 'প্যালিনড্রোম যাচাই',
    },
    description: {
      en: 'Write a function isPalindrome(text) that returns true if text reads the same forwards and backwards after ignoring non-alphanumeric characters and letter case.',
      bn: 'isPalindrome(text) ফাংশন লিখুন যা অক্ষর ও সংখ্যা বাদে অন্য চিহ্ন এবং ছোট-বড় হাতের পার্থক্য উপেক্ষা করে স্ট্রিংটি সামনে ও পেছনে একই রকম পড়া গেলে true রিটার্ন করবে।',
    },
    constraints: {
      en: ['Consider only characters a-z, A-Z, and 0-9.'],
      bn: ['শুধুমাত্র a-z, A-Z এবং 0-9 বিবেচনা করুন।'],
    },
    functionName: 'isPalindrome',
    starterCode: `function isPalindrome(text) {
  // Strip non-alphanumeric chars, lowercase, and compare
  
}`,
    examples: [
      {
        inputDisplay: 'isPalindrome("Race car!")',
        outputDisplay: 'true',
        explanation: {
          en: 'Cleaned string "racecar" is a palindrome.',
          bn: 'চিহ্ন বাদ দিলে "racecar" সামনে ও পেছনে সমান।',
        },
      },
      {
        inputDisplay: 'isPalindrome("hello")',
        outputDisplay: 'false',
        explanation: {
          en: '"hello" reversed is "olleh".',
          bn: '"hello" উল্টালে "olleh" হয়।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Phrase palindrome', bn: 'বাক্যাংশ প্যালিনড্রোম' }, args: ['Race car!'], expected: true },
      { id: 'v2', label: { en: 'Non-palindrome', bn: 'প্যালিনড্রোম নয়' }, args: ['hello'], expected: false },
    ],
    hiddenTests: [
      { id: 'h1', args: ['A man, a plan, a canal: Panama'], expected: true },
      { id: 'h2', args: ['12321'], expected: true },
      { id: 'h3', args: ['12345'], expected: false },
      { id: 'h4', args: [''], expected: true },
    ],
    hints: {
      en: [
        'Use text.toLowerCase().replace(/[^a-z0-9]/g, "") to clean the input.',
        'Compare characters using two pointers from left and right.',
      ],
      bn: [
        'text.toLowerCase().replace(/[^a-z0-9]/g, "") দিয়ে স্ট্রিং পরিষ্কার করুন।',
        'বাম ও ডান দিক থেকে দুইটি পয়েন্টার দিয়ে তুলনা করুন।',
      ],
    },
    solution: {
      code: `function isPalindrome(text) {
  const clean = text.toLowerCase().replace(/[^a-z0-9]/g, '');
  let left = 0;
  let right = clean.length - 1;
  while (left < right) {
    if (clean[left] !== clean[right]) return false;
    left += 1;
    right -= 1;
  }
  return true;
}`,
      explanation: {
        en: 'Two-pointer scan checks symmetry in O(n) time without allocating a reversed string.',
        bn: 'দুই পয়েন্টার পদ্ধতিতে অতিরিক্ত স্ট্রিং ছাড়াই O(n) সময়ে যাচাই করা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'factorial-iterative',
    difficulty: 'Easy',
    category: 'functions-recursion',
    linkedTopicId: 'cf-for',
    xpReward: 40,
    title: {
      en: 'Factorial Calculator',
      bn: 'ফ্যাক্টোরিয়াল নির্ণয়',
    },
    description: {
      en: 'Write a function factorial(n) that computes n! for non-negative integer n (0! = 1). If n < 0, return null.',
      bn: 'factorial(n) ফাংশন লিখুন যা অঋণাত্মক পূর্ণসংখ্যা n-এর জন্য n! নির্ণয় করবে (0! = 1)। n < 0 হলে null রিটার্ন করুন।',
    },
    constraints: {
      en: ['n is an integer <= 15.'],
      bn: ['n একটি পূর্ণসংখ্যা (<= ১৫)।'],
    },
    functionName: 'factorial',
    starterCode: `function factorial(n) {
  // Compute n! or return null for n < 0
  
}`,
    examples: [
      {
        inputDisplay: 'factorial(5)',
        outputDisplay: '120',
        explanation: {
          en: '5 * 4 * 3 * 2 * 1 = 120.',
          bn: '৫ * ৪ * ৩ * ২ * ১ = ১২০।',
        },
      },
      {
        inputDisplay: 'factorial(0)',
        outputDisplay: '1',
        explanation: {
          en: 'By definition, 0! equals 1.',
          bn: 'সংজ্ঞা অনুযায়ী ০! = ১।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: '5 factorial', bn: '৫ ফ্যাক্টোরিয়াল' }, args: [5], expected: 120 },
      { id: 'v2', label: { en: 'Zero factorial', bn: '০ ফ্যাক্টোরিয়াল' }, args: [0], expected: 1 },
    ],
    hiddenTests: [
      { id: 'h1', args: [1], expected: 1 },
      { id: 'h2', args: [7], expected: 5040 },
      { id: 'h3', args: [-3], expected: null },
    ],
    hints: {
      en: [
        'Handle n < 0 first by returning null.',
        'Start result = 1 and multiply by each integer from 2 up to n.',
      ],
      bn: [
        'প্রথমে n < 0 হলে null রিটার্ন করুন।',
        'result = 1 ধরে ২ থেকে n পর্যন্ত গুণ করুন।',
      ],
    },
    solution: {
      code: `function factorial(n) {
  if (n < 0) return null;
  let result = 1;
  for (let i = 2; i <= n; i += 1) {
    result *= i;
  }
  return result;
}`,
      explanation: {
        en: 'Iterative multiplication computes n! in O(n) time and O(1) space.',
        bn: 'লুপের মাধ্যমে O(n) সময় ও O(1) মেমোরিতে ফ্যাক্টোরিয়াল নির্ণয় করা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'array-sum-average',
    difficulty: 'Easy',
    category: 'arrays',
    linkedTopicId: 'arr-methods',
    xpReward: 40,
    title: {
      en: 'Average of Numbers',
      bn: 'সংখ্যার গড় নির্ণয়',
    },
    description: {
      en: 'Write a function average(nums) that returns the arithmetic mean of numbers in nums rounded to 2 decimal places. If nums is empty, return 0.',
      bn: 'average(nums) ফাংশন লিখুন যা nums অ্যারের সংখ্যাগুলোর গড় ২ দশমিক স্থান পর্যন্ত রাউন্ড করে রিটার্ন করবে। অ্যারে খালি হলে ০ রিটার্ন করুন।',
    },
    constraints: {
      en: ['nums is an array of numbers.'],
      bn: ['nums একটি সংখ্যার অ্যারে।'],
    },
    functionName: 'average',
    starterCode: `function average(nums) {
  // Return mean rounded to 2 decimals, or 0 if empty
  
}`,
    examples: [
      {
        inputDisplay: 'average([10, 20, 30])',
        outputDisplay: '20',
        explanation: {
          en: '60 / 3 = 20.',
          bn: '৬০ / ৩ = ২০।',
        },
      },
      {
        inputDisplay: 'average([1, 2])',
        outputDisplay: '1.5',
        explanation: {
          en: '3 / 2 = 1.5.',
          bn: '৩ / ২ = ১.৫।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Exact mean', bn: 'পূর্ণ গড়' }, args: [[10, 20, 30]], expected: 20 },
      { id: 'v2', label: { en: 'Repeating decimal', bn: 'দশমিক গড়' }, args: [[1, 2, 4]], expected: 2.33 },
    ],
    hiddenTests: [
      { id: 'h1', args: [[]], expected: 0 },
      { id: 'h2', args: [[-5, 5]], expected: 0 },
      { id: 'h3', args: [[10, 11]], expected: 10.5 },
    ],
    hints: {
      en: [
        'Use Math.round((sum / nums.length) * 100) / 100 to round cleanly to 2 decimals.',
      ],
      bn: [
        '২ দশমিক স্থানে রাউন্ড করতে Math.round((sum / nums.length) * 100) / 100 ব্যবহার করুন।',
      ],
    },
    solution: {
      code: `function average(nums) {
  if (nums.length === 0) return 0;
  let sum = 0;
  for (const n of nums) sum += n;
  return Math.round((sum / nums.length) * 100) / 100;
}`,
      explanation: {
        en: 'Divides total sum by length and rounds cleanly to 2 decimal places.',
        bn: 'মোট যোগফলকে দৈর্ঘ্য দিয়ে ভাগ করে ২ দশমিক স্থানে রাউন্ড করা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'count-even-numbers',
    difficulty: 'Easy',
    category: 'arrays',
    linkedTopicId: 'arr-methods',
    xpReward: 40,
    title: {
      en: 'Filter & Count Even Numbers',
      bn: 'জোড় সংখ্যা গণনা',
    },
    description: {
      en: 'Write a function countEvens(nums) that returns how many integers in nums are even.',
      bn: 'countEvens(nums) ফাংশন লিখুন যা nums অ্যারেতে কতটি জোড় পূর্ণসংখ্যা আছে তা গণনা করে রিটার্ন করবে।',
    },
    constraints: {
      en: ['nums is an array of integers.'],
      bn: ['nums পূর্ণসংখ্যার অ্যারে।'],
    },
    functionName: 'countEvens',
    starterCode: `function countEvens(nums) {
  // Count integers divisible by 2
  
}`,
    examples: [
      {
        inputDisplay: 'countEvens([1, 2, 3, 4, 6])',
        outputDisplay: '3',
        explanation: {
          en: '2, 4, and 6 are even.',
          bn: '২, ৪ ও ৬ জোড় সংখ্যা।',
        },
      },
      {
        inputDisplay: 'countEvens([1, 3, 5])',
        outputDisplay: '0',
        explanation: {
          en: 'No even integers found.',
          bn: 'কোনো জোড় সংখ্যা নেই।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Mixed integers', bn: 'মিশ্র সংখ্যা' }, args: [[1, 2, 3, 4, 6]], expected: 3 },
      { id: 'v2', label: { en: 'Only odds', bn: 'শুধু বিজোড়' }, args: [[1, 3, 5]], expected: 0 },
    ],
    hiddenTests: [
      { id: 'h1', args: [[]], expected: 0 },
      { id: 'h2', args: [[0, -2, -3, 8]], expected: 3 },
    ],
    hints: {
      en: [
        'Use n % 2 === 0 inside a loop or .filter().',
      ],
      bn: [
        'লুপ বা .filter() ব্যবহার করে n % 2 === 0 যাচাই করুন।',
      ],
    },
    solution: {
      code: `function countEvens(nums) {
  let count = 0;
  for (const n of nums) {
    if (n % 2 === 0) count += 1;
  }
  return count;
}`,
      explanation: {
        en: 'Single pass counts every element divisible by 2.',
        bn: 'একবার লুপ ঘুরিয়ে ২ দ্বারা বিভাজ্য সব সংখ্যা গোনা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'sum-digits-number',
    difficulty: 'Easy',
    category: 'operators-math',
    linkedTopicId: 'cf-while',
    xpReward: 40,
    title: {
      en: 'Sum of Digits',
      bn: 'সংখ্যার অঙ্কগুলোর যোগফল',
    },
    description: {
      en: 'Write a function sumDigits(n) that takes an integer n (ignore any minus sign) and returns the sum of its digits.',
      bn: 'sumDigits(n) ফাংশন লিখুন যা একটি পূর্ণসংখ্যা n-এর (ঋণাত্মক চিহ্ন বাদ দিয়ে) সব অঙ্কের যোগফল রিটার্ন করবে।',
    },
    constraints: {
      en: ['n is a safe integer.'],
      bn: ['n একটি পূর্ণসংখ্যা।'],
    },
    functionName: 'sumDigits',
    starterCode: `function sumDigits(n) {
  // Sum the digits of Math.abs(n)
  
}`,
    examples: [
      {
        inputDisplay: 'sumDigits(482)',
        outputDisplay: '14',
        explanation: {
          en: '4 + 8 + 2 = 14.',
          bn: '৪ + ৮ + ২ = ১৪।',
        },
      },
      {
        inputDisplay: 'sumDigits(-19)',
        outputDisplay: '10',
        explanation: {
          en: 'Ignoring minus sign: 1 + 9 = 10.',
          bn: 'চিহ্ন বাদ দিলে ১ + ৯ = ১০।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Three-digit number', bn: 'তিন অঙ্কের সংখ্যা' }, args: [482], expected: 14 },
      { id: 'v2', label: { en: 'Negative integer', bn: 'ঋণাত্মক সংখ্যা' }, args: [-19], expected: 10 },
    ],
    hiddenTests: [
      { id: 'h1', args: [0], expected: 0 },
      { id: 'h2', args: [9999], expected: 36 },
    ],
    hints: {
      en: [
        'Use while (num > 0) with num % 10 and Math.floor(num / 10).',
      ],
      bn: [
        'while (num > 0) লুপে num % 10 দিয়ে শেষ অঙ্ক নিন এবং Math.floor(num / 10) দিয়ে ভাগ করুন।',
      ],
    },
    solution: {
      code: `function sumDigits(n) {
  let num = Math.abs(Math.trunc(n));
  let total = 0;
  while (num > 0) {
    total += num % 10;
    num = Math.floor(num / 10);
  }
  return total;
}`,
      explanation: {
        en: 'Extracts digits from right to left using modulo 10 and integer division.',
        bn: '১০ দিয়ে ভাগশেষ ও পূর্ণভাগ করে ডান থেকে বামে প্রতিটি অঙ্ক যোগ করা হয়েছে।',
      },
      timeComplexity: 'O(log10 n)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'title-case-sentence',
    difficulty: 'Easy',
    category: 'strings',
    linkedTopicId: 'output-string-formatting',
    xpReward: 40,
    title: {
      en: 'Title Case Converter',
      bn: 'টাইটেল কেস রূপান্তর',
    },
    description: {
      en: 'Write a function toTitleCase(sentence) that trims extra spaces, collapses multiple spaces between words to single spaces, and capitalizes the first letter of each word (making the rest lowercase).',
      bn: 'toTitleCase(sentence) ফাংশন লিখুন যা অতিরিক্ত স্পেস বাদ দিয়ে প্রতিটি শব্দের প্রথম অক্ষর বড় হাতের এবং বাকিগুলো ছোট হাতের করবে।',
    },
    constraints: {
      en: ['sentence is a string.'],
      bn: ['sentence একটি স্ট্রিং।'],
    },
    functionName: 'toTitleCase',
    starterCode: `function toTitleCase(sentence) {
  // Capitalize first letter of every word
  
}`,
    examples: [
      {
        inputDisplay: 'toTitleCase("  hello   WORLD ")',
        outputDisplay: '"Hello World"',
        explanation: {
          en: 'Extra spaces collapsed and each word title-cased.',
          bn: 'অতিরিক্ত স্পেস সরে গিয়ে প্রতিটি শব্দ টাইটেল কেসে রূপান্তরিত হয়েছে।',
        },
      },
      {
        inputDisplay: 'toTitleCase("")',
        outputDisplay: '""',
        explanation: {
          en: 'Empty input returns "".',
          bn: 'খালি স্ট্রিংয়ে "" রিটার্ন করে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Extra spaces and mixed case', bn: 'স্পেস ও মিশ্র অক্ষর' }, args: ['  hello   WORLD '], expected: 'Hello World' },
      { id: 'v2', label: { en: 'Empty string', bn: 'খালি স্ট্রিং' }, args: [''], expected: '' },
    ],
    hiddenTests: [
      { id: 'h1', args: ['javascript is fun'], expected: 'Javascript Is Fun' },
      { id: 'h2', args: ['   '], expected: '' },
    ],
    hints: {
      en: [
        'Trim, split by /\\s+/, filter empty words, and transform each word.',
      ],
      bn: [
        'trim() করে /\\s+/ দিয়ে split করুন এবং প্রতিটি শব্দের প্রথম অক্ষর বড় করুন।',
      ],
    },
    solution: {
      code: `function toTitleCase(sentence) {
  const trimmed = sentence.trim();
  if (!trimmed) return '';
  return trimmed
    .split(/\\s+/)
    .map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}`,
      explanation: {
        en: 'Splits on whitespace sequences and formats each word cleanly.',
        bn: 'হোয়াইটস্পেস দিয়ে শব্দ আলাদা করে প্রতিটি শব্দ সুন্দরভাবে সাজানো হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'prime-number-check',
    difficulty: 'Easy',
    category: 'operators-math',
    linkedTopicId: 'cf-for',
    xpReward: 40,
    title: {
      en: 'Prime Number Tester',
      bn: 'মৌলিক সংখ্যা (Prime) যাচাই',
    },
    description: {
      en: 'Write a function isPrime(n) that returns true if integer n is a prime number, and false otherwise.',
      bn: 'isPrime(n) ফাংশন লিখুন যা পূর্ণসংখ্যা n মৌলিক সংখ্যা হলে true এবং না হলে false রিটার্ন করবে।',
    },
    constraints: {
      en: ['n can be negative, 0, 1, or positive up to 10^6.'],
      bn: ['n ঋণাত্মক, ০, ১ বা ধনাত্মক (১০^৬ পর্যন্ত) হতে পারে।'],
    },
    functionName: 'isPrime',
    starterCode: `function isPrime(n) {
  // Check divisibility up to Math.sqrt(n)
  
}`,
    examples: [
      {
        inputDisplay: 'isPrime(17)',
        outputDisplay: 'true',
        explanation: {
          en: '17 is only divisible by 1 and 17.',
          bn: '১৭ শুধু ১ ও ১৭ দ্বারা বিভাজ্য।',
        },
      },
      {
        inputDisplay: 'isPrime(1)',
        outputDisplay: 'false',
        explanation: {
          en: '1 is not considered a prime number.',
          bn: '১ মৌলিক সংখ্যা নয়।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Prime 17', bn: 'মৌলিক ১৭' }, args: [17], expected: true },
      { id: 'v2', label: { en: 'Edge case 1', bn: 'বিশেষ ক্ষেত্র ১' }, args: [1], expected: false },
    ],
    hiddenTests: [
      { id: 'h1', args: [2], expected: true },
      { id: 'h2', args: [4], expected: false },
      { id: 'h3', args: [-7], expected: false },
      { id: 'h4', args: [97], expected: true },
    ],
    hints: {
      en: [
        'Numbers <= 1 are not prime; 2 is prime.',
        'Check divisors from 2 up to Math.sqrt(n).',
      ],
      bn: [
        '১ বা তার ছোট সংখ্যা মৌলিক নয়; ২ মৌলিক।',
        '২ থেকে Math.sqrt(n) পর্যন্ত ভাজক আছে কিনা দেখুন।',
      ],
    },
    solution: {
      code: `function isPrime(n) {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}`,
      explanation: {
        en: 'Testing odd divisors up to sqrt(n) runs in O(sqrt(n)) time.',
        bn: 'বর্গমূল পর্যন্ত বিজোড় ভাজক পরীক্ষা করায় O(sqrt(n)) সময়ে কাজ করে।',
      },
      timeComplexity: 'O(sqrt(n))',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'array-min-max-pair',
    difficulty: 'Easy',
    category: 'arrays',
    linkedTopicId: 'arr-iteration',
    xpReward: 40,
    title: {
      en: 'Min and Max Pair',
      bn: 'সর্বনিম্ন ও সর্বোচ্চ সংখ্যা',
    },
    description: {
      en: 'Write a function minMax(nums) that returns { min, max } for a non-empty array of numbers, or null if nums is empty.',
      bn: 'minMax(nums) ফাংশন লিখুন যা অখালি সংখ্যার অ্যারের জন্য { min, max } অবজেক্ট রিটার্ন করবে। অ্যারে খালি হলে null রিটার্ন করুন।',
    },
    constraints: {
      en: ['nums is an array of numbers.'],
      bn: ['nums একটি সংখ্যার অ্যারে।'],
    },
    functionName: 'minMax',
    starterCode: `function minMax(nums) {
  // Return { min, max } or null
  
}`,
    examples: [
      {
        inputDisplay: 'minMax([5, 1, 9, -2])',
        outputDisplay: '{ min: -2, max: 9 }',
        explanation: {
          en: '-2 is smallest, 9 is largest.',
          bn: '-২ সবচেয়ে ছোট এবং ৯ সবচেয়ে বড়।',
        },
      },
      {
        inputDisplay: 'minMax([])',
        outputDisplay: 'null',
        explanation: {
          en: 'Empty array yields null.',
          bn: 'খালি অ্যারেতে null।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Mixed numbers', bn: 'মিশ্র সংখ্যা' }, args: [[5, 1, 9, -2]], expected: { min: -2, max: 9 } },
      { id: 'v2', label: { en: 'Empty array', bn: 'খালি অ্যারে' }, args: [[]], expected: null },
    ],
    hiddenTests: [
      { id: 'h1', args: [[42]], expected: { min: 42, max: 42 } },
      { id: 'h2', args: [[-10, -20, -3]], expected: { min: -20, max: -3 } },
    ],
    hints: {
      en: [
        'Initialize both min and max to nums[0], then loop from index 1.',
      ],
      bn: [
        'min ও max উভয়ের শুরুতে nums[0] ধরে ১ম ইনডেক্স থেকে লুপ চালান।',
      ],
    },
    solution: {
      code: `function minMax(nums) {
  if (nums.length === 0) return null;
  let min = nums[0];
  let max = nums[0];
  for (let i = 1; i < nums.length; i += 1) {
    if (nums[i] < min) min = nums[i];
    if (nums[i] > max) max = nums[i];
  }
  return { min, max };
}`,
      explanation: {
        en: 'Finds both extremes in a single O(n) pass.',
        bn: 'একবার অ্যারে ঘুরেই O(n) সময়ে সর্বনিম্ন ও সর্বোচ্চ মান নির্ণয় করা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'count-character-occurrences',
    difficulty: 'Easy',
    category: 'strings',
    linkedTopicId: 'cf-for',
    xpReward: 40,
    title: {
      en: 'Character Occurrence Counter',
      bn: 'নির্দিষ্ট অক্ষরের সংখ্যা গণনা',
    },
    description: {
      en: 'Write a function countChar(str, target) that counts how many times single character target appears in str (case-sensitive). If target is empty, return 0.',
      bn: 'countChar(str, target) ফাংশন লিখুন যা str-এর ভেতর target অক্ষরটি (case-sensitive) কতবার আছে তা রিটার্ন করবে। target খালি হলে ০ রিটার্ন করুন।',
    },
    constraints: {
      en: ['str and target are strings.'],
      bn: ['str ও target উভয়ই স্ট্রিং।'],
    },
    functionName: 'countChar',
    starterCode: `function countChar(str, target) {
  // Count occurrences of target in str
  
}`,
    examples: [
      {
        inputDisplay: 'countChar("banana", "a")',
        outputDisplay: '3',
        explanation: {
          en: '"a" appears 3 times in "banana".',
          bn: '"banana"-তে "a" ৩ বার আছে।',
        },
      },
      {
        inputDisplay: 'countChar("Apple", "a")',
        outputDisplay: '0',
        explanation: {
          en: 'Matching is case-sensitive.',
          bn: 'বড়-ছোট অক্ষর আলাদাভাবে ধরা হয়।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Standard match', bn: 'সাধারণ গণনা' }, args: ['banana', 'a'], expected: 3 },
      { id: 'v2', label: { en: 'Case sensitivity', bn: 'ছোট-বড় অক্ষর পার্থক্য' }, args: ['Apple', 'a'], expected: 0 },
    ],
    hiddenTests: [
      { id: 'h1', args: ['', 'x'], expected: 0 },
      { id: 'h2', args: ['hello', ''], expected: 0 },
      { id: 'h3', args: ['mississippi', 's'], expected: 4 },
    ],
    hints: {
      en: [
        'Return 0 immediately if !target.',
      ],
      bn: [
        'target খালি হলে শুরুতেই ০ রিটার্ন করুন।',
      ],
    },
    solution: {
      code: `function countChar(str, target) {
  if (!target) return 0;
  let count = 0;
  for (const ch of str) {
    if (ch === target) count += 1;
  }
  return count;
}`,
      explanation: {
        en: 'Counts exact character matches in a single loop.',
        bn: 'একটি লুপ দিয়ে হুবহু মিলে যাওয়া অক্ষর গোনা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'remove-falsy-values',
    difficulty: 'Easy',
    category: 'arrays',
    linkedTopicId: 'data-type-boolean',
    xpReward: 40,
    title: {
      en: 'Compact Falsy Values',
      bn: 'অ্যারে থেকে Falsy মান বাদ',
    },
    description: {
      en: 'Write a function compact(arr) that returns a new array containing only truthy values from arr (removing false, 0, "", null, undefined, NaN).',
      bn: 'compact(arr) ফাংশন লিখুন যা arr থেকে সব falsy মান (false, 0, "", null, undefined, NaN) বাদ দিয়ে শুধু truthy মানগুলোর নতুন অ্যারে রিটার্ন করবে।',
    },
    constraints: {
      en: ['Do not mutate arr.'],
      bn: ['মূল অ্যারে arr পরিবর্তন করা যাবে না।'],
    },
    functionName: 'compact',
    starterCode: `function compact(arr) {
  // Keep only truthy values
  
}`,
    examples: [
      {
        inputDisplay: 'compact([0, 1, false, 2, "", 3, null])',
        outputDisplay: '[1, 2, 3]',
        explanation: {
          en: '0, false, "", and null are falsy and filtered out.',
          bn: '0, false, "" ও null falsy হওয়ায় বাদ গেছে।',
        },
      },
      {
        inputDisplay: 'compact([false, null, ""])',
        outputDisplay: '[]',
        explanation: {
          en: 'All items are falsy.',
          bn: 'সবগুলোই falsy হওয়ায় খালি অ্যারে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Mixed array', bn: 'মিশ্র অ্যারে' }, args: [[0, 1, false, 2, '', 3, null]], expected: [1, 2, 3] },
      { id: 'v2', label: { en: 'All falsy', bn: 'সবই falsy' }, args: [[false, null, '']], expected: [] },
    ],
    hiddenTests: [
      { id: 'h1', args: [['js', ' ', true]], expected: ['js', ' ', true] },
      { id: 'h2', args: [[]], expected: [] },
    ],
    hints: {
      en: [
        'arr.filter(Boolean) converts each element to its truthiness.',
      ],
      bn: [
        'arr.filter(Boolean) ব্যবহার করলে শুধু truthy মানগুলো থাকে।',
      ],
    },
    solution: {
      code: `function compact(arr) {
  return arr.filter(Boolean);
}`,
      explanation: {
        en: 'Passing Boolean as the predicate to filter removes every JavaScript falsy value.',
        bn: 'filter-এ Boolean পাস করলে সব falsy মান স্বয়ংক্রিয়ভাবে বাদ পড়ে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'sum-object-values',
    difficulty: 'Easy',
    category: 'objects-maps',
    linkedTopicId: 'obj-iteration',
    xpReward: 40,
    title: {
      en: 'Sum Numeric Object Properties',
      bn: 'অবজেক্টের সংখ্যাসূচক মানের যোগফল',
    },
    description: {
      en: 'Write a function sumNumericValues(obj) that sums all own property values of obj that are finite numbers (ignoring strings, booleans, or null).',
      bn: 'sumNumericValues(obj) ফাংশন লিখুন যা obj-এর যেসব নিজস্ব প্রপার্টির মান সসীম সংখ্যা (finite number), কেবল সেগুলোর যোগফল রিটার্ন করবে।',
    },
    constraints: {
      en: ['obj is a plain object.'],
      bn: ['obj একটি সাধারণ অবজেক্ট।'],
    },
    functionName: 'sumNumericValues',
    starterCode: `function sumNumericValues(obj) {
  // Sum only typeof val === "number" && Number.isFinite(val)
  
}`,
    examples: [
      {
        inputDisplay: 'sumNumericValues({ a: 10, b: "20", c: 5 })',
        outputDisplay: '15',
        explanation: {
          en: '10 + 5 = 15 ("20" is a string and ignored).',
          bn: '১০ + ৫ = ১৫ ("২০" স্ট্রিং হওয়ায় বাদ গেছে)।',
        },
      },
      {
        inputDisplay: 'sumNumericValues({})',
        outputDisplay: '0',
        explanation: {
          en: 'Empty object returns 0.',
          bn: 'খালি অবজেক্টে ০ রিটার্ন করে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Mixed property types', bn: 'মিশ্র প্রপার্টি টাইপ' }, args: [{ a: 10, b: '20', c: 5 }], expected: 15 },
      { id: 'v2', label: { en: 'Empty object', bn: 'খালি অবজেক্ট' }, args: [{}], expected: 0 },
    ],
    hiddenTests: [
      { id: 'h1', args: [{ x: null, y: true, z: -4.5, w: 10 }], expected: 5.5 },
      { id: 'h2', args: [{ p: 0, q: 100 }], expected: 100 },
    ],
    hints: {
      en: [
        'Use Object.values(obj) and check typeof val === "number" && Number.isFinite(val).',
      ],
      bn: [
        'Object.values(obj) দিয়ে প্রতিটি মানের টাইপ ও Number.isFinite যাচাই করুন।',
      ],
    },
    solution: {
      code: `function sumNumericValues(obj) {
  let sum = 0;
  for (const val of Object.values(obj)) {
    if (typeof val === 'number' && Number.isFinite(val)) {
      sum += val;
    }
  }
  return sum;
}`,
      explanation: {
        en: 'Object.values iterates over own enumerable values safely.',
        bn: 'Object.values দিয়ে নিজস্ব প্রপার্টির সংখ্যা মানগুলো যোগ করা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'fibonacci-nth',
    difficulty: 'Easy',
    category: 'functions-recursion',
    linkedTopicId: 'cf-for',
    xpReward: 40,
    title: {
      en: 'Nth Fibonacci Number',
      bn: 'N-তম ফিবোনাচ্চি সংখ্যা',
    },
    description: {
      en: 'Write a function fibonacci(n) that returns the nth Fibonacci number where fibonacci(0) = 0, fibonacci(1) = 1, fibonacci(2) = 1, and so on. If n < 0, return 0.',
      bn: 'fibonacci(n) ফাংশন লিখুন যা n-তম ফিবোনাচ্চি সংখ্যা রিটার্ন করবে (fibonacci(0)=0, fibonacci(1)=1, fibonacci(2)=1...)। n < 0 হলে ০ রিটার্ন করুন।',
    },
    constraints: {
      en: ['0 <= n <= 40.'],
      bn: ['০ <= n <= ৪০।'],
    },
    functionName: 'fibonacci',
    starterCode: `function fibonacci(n) {
  // Compute nth Fibonacci iteratively
  
}`,
    examples: [
      {
        inputDisplay: 'fibonacci(6)',
        outputDisplay: '8',
        explanation: {
          en: 'Sequence: 0, 1, 1, 2, 3, 5, 8.',
          bn: 'ধারা: ০, ১, ১, ২, ৩, ৫, ৮।',
        },
      },
      {
        inputDisplay: 'fibonacci(0)',
        outputDisplay: '0',
        explanation: {
          en: 'Base case fibonacci(0) is 0.',
          bn: 'বেস কেস fibonacci(0) = ০।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: '6th Fibonacci', bn: '৬ষ্ঠ ফিবোনাচ্চি' }, args: [6], expected: 8 },
      { id: 'v2', label: { en: 'Base case 0', bn: 'বেস কেস ০' }, args: [0], expected: 0 },
    ],
    hiddenTests: [
      { id: 'h1', args: [1], expected: 1 },
      { id: 'h2', args: [10], expected: 55 },
      { id: 'h3', args: [-2], expected: 0 },
    ],
    hints: {
      en: [
        'Use two variables prev and curr to iterate in O(n) time instead of slow naive recursion.',
      ],
      bn: [
        'ধীর রিকার্সনের বদলে দুটি ভেরিয়েবল prev ও curr ব্যবহার করে O(n) সময়ে সমাধান করুন।',
      ],
    },
    solution: {
      code: `function fibonacci(n) {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  let prev = 0;
  let curr = 1;
  for (let i = 2; i <= n; i += 1) {
    const next = prev + curr;
    prev = curr;
    curr = next;
  }
  return curr;
}`,
      explanation: {
        en: 'Iterative dynamic programming runs in O(n) time and O(1) space.',
        bn: 'ইটারেটিভ ডাইনামিক প্রোগ্রামিং O(n) সময় ও O(1) মেমোরিতে সমাধান করে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'array-contains-index',
    difficulty: 'Easy',
    category: 'arrays',
    linkedTopicId: 'arr-iteration',
    xpReward: 40,
    title: {
      en: 'Find Second Largest Number',
      bn: 'দ্বিতীয় বৃহত্তম সংখ্যা নির্ণয়',
    },
    description: {
      en: 'Write a function secondLargest(nums) that returns the second largest DISTINCT number in nums. If fewer than 2 distinct numbers exist, return null.',
      bn: 'secondLargest(nums) ফাংশন লিখুন যা nums অ্যারের দ্বিতীয় বৃহত্তম স্বতন্ত্র (distinct) সংখ্যাটি রিটার্ন করবে। ২টির কম স্বতন্ত্র সংখ্যা থাকলে null রিটার্ন করুন।',
    },
    constraints: {
      en: ['nums is an array of numbers (may contain duplicates or negatives).'],
      bn: ['nums সংখ্যার অ্যারে (ডুপ্লিকেট বা ঋণাত্মক থাকতে পারে)।'],
    },
    functionName: 'secondLargest',
    starterCode: `function secondLargest(nums) {
  // Find second largest distinct number or null
  
}`,
    examples: [
      {
        inputDisplay: 'secondLargest([10, 5, 20, 20, 8])',
        outputDisplay: '10',
        explanation: {
          en: 'Largest distinct is 20, second largest distinct is 10.',
          bn: 'সর্বোচ্চ ২০, দ্বিতীয় সর্বোচ্চ ১০।',
        },
      },
      {
        inputDisplay: 'secondLargest([5, 5, 5])',
        outputDisplay: 'null',
        explanation: {
          en: 'Only one distinct number exists.',
          bn: 'মাত্র একটি স্বতন্ত্র সংখ্যা আছে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'With duplicates', bn: 'ডুপ্লিকেটসহ' }, args: [[10, 5, 20, 20, 8]], expected: 10 },
      { id: 'v2', label: { en: 'All equal', bn: 'সব সমান' }, args: [[5, 5, 5]], expected: null },
    ],
    hiddenTests: [
      { id: 'h1', args: [[]], expected: null },
      { id: 'h2', args: [[7]], expected: null },
      { id: 'h3', args: [[-10, -3, -20]], expected: -10 },
    ],
    hints: {
      en: [
        'Track first = -Infinity and second = -Infinity, updating both when n > first, or only second when n < first && n > second.',
      ],
      bn: [
        'first ও second ভেরিয়েবল -Infinity ধরে একবার লুপে দুটিই আপডেট করুন।',
      ],
    },
    solution: {
      code: `function secondLargest(nums) {
  let first = -Infinity;
  let second = -Infinity;
  for (const n of nums) {
    if (n > first) {
      second = first;
      first = n;
    } else if (n < first && n > second) {
      second = n;
    }
  }
  return second === -Infinity ? null : second;
}`,
      explanation: {
        en: 'Single-pass O(n) algorithm avoids sorting the array.',
        bn: 'সর্ট না করেই একবার লুপ ঘুরিয়ে O(n) সময়ে দ্বিতীয় বৃহত্তম মান বের করা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'count-words-in-string',
    difficulty: 'Easy',
    category: 'strings',
    linkedTopicId: 'data-type-string',
    xpReward: 40,
    title: {
      en: 'Word Counter',
      bn: 'বাক্যে শব্দ গণনা',
    },
    description: {
      en: 'Write a function countWords(text) that returns the number of space-separated words in text, ignoring leading/trailing/multiple spaces.',
      bn: 'countWords(text) ফাংশন লিখুন যা অতিরিক্ত স্পেস বাদ দিয়ে text স্ট্রিংয়ে মোট কয়টি শব্দ আছে তা রিটার্ন করবে।',
    },
    constraints: {
      en: ['text is a string.'],
      bn: ['text একটি স্ট্রিং।'],
    },
    functionName: 'countWords',
    starterCode: `function countWords(text) {
  // Count words ignoring extra whitespace
  
}`,
    examples: [
      {
        inputDisplay: 'countWords("  Learn   JS  today  ")',
        outputDisplay: '3',
        explanation: {
          en: 'Words are "Learn", "JS", "today".',
          bn: 'শব্দ ৩টি: "Learn", "JS", "today"।',
        },
      },
      {
        inputDisplay: 'countWords("   ")',
        outputDisplay: '0',
        explanation: {
          en: 'Whitespace only has 0 words.',
          bn: 'শুধু স্পেস থাকলে ০টি শব্দ।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Extra spaces', bn: 'অতিরিক্ত স্পেস' }, args: ['  Learn   JS  today  '], expected: 3 },
      { id: 'v2', label: { en: 'Blank string', bn: 'খালি স্ট্রিং' }, args: ['   '], expected: 0 },
    ],
    hiddenTests: [
      { id: 'h1', args: [''], expected: 0 },
      { id: 'h2', args: ['single'], expected: 1 },
      { id: 'h3', args: ['one\ttwo\nthree'], expected: 3 },
    ],
    hints: {
      en: [
        'Trim first, return 0 if empty, otherwise split by /\\s+/.',
      ],
      bn: [
        'প্রথমে trim() করুন, খালি হলে ০ রিটার্ন করুন, নতুবা /\\s+/ দিয়ে split করে দৈর্ঘ্য নিন।',
      ],
    },
    solution: {
      code: `function countWords(text) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\\s+/).length;
}`,
      explanation: {
        en: 'Trimming before splitting on /\\s+/ handles tabs, newlines, and multiple spaces cleanly.',
        bn: 'trim() ও /\\s+/ রেজেক্স দিয়ে সব ধরনের ফাঁকা স্থান সঠিকভাবে হ্যান্ডেল করা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'safe-json-parse',
    difficulty: 'Easy',
    category: 'debugging-algorithms',
    linkedTopicId: 'err-try-catch',
    xpReward: 40,
    title: {
      en: 'Safe JSON Parser',
      bn: 'নিরাপদ JSON পার্সার',
    },
    description: {
      en: 'Write a function safeJsonParse(raw, fallback) that parses JSON string raw using try/catch. If parsing fails, return fallback instead of throwing.',
      bn: 'safeJsonParse(raw, fallback) ফাংশন লিখুন যা try/catch ব্যবহার করে raw JSON স্ট্রিং পার্স করবে। পার্স করতে ব্যর্থ হলে এরর না দিয়ে fallback রিটার্ন করবে।',
    },
    constraints: {
      en: ['raw is any string; fallback can be any JSON value.'],
      bn: ['raw একটি স্ট্রিং এবং fallback যেকোনো মান।'],
    },
    functionName: 'safeJsonParse',
    starterCode: `function safeJsonParse(raw, fallback) {
  // Parse JSON safely inside try/catch
  
}`,
    examples: [
      {
        inputDisplay: 'safeJsonParse(\'{"ok":true}\', null)',
        outputDisplay: '{ ok: true }',
        explanation: {
          en: 'Valid JSON parses cleanly.',
          bn: 'সঠিক JSON সফলভাবে পার্স হয়েছে।',
        },
      },
      {
        inputDisplay: 'safeJsonParse("{bad}", {})',
        outputDisplay: '{}',
        explanation: {
          en: 'Invalid JSON triggers catch and returns {}.',
          bn: 'ভুল JSON-এ catch ব্লক থেকে {} রিটার্ন হয়েছে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Valid JSON', bn: 'বৈধ JSON' }, args: ['{"ok":true}', null], expected: { ok: true } },
      { id: 'v2', label: { en: 'Malformed JSON', bn: 'ত্রুটিপূর্ণ JSON' }, args: ['{bad}', {}], expected: {} },
    ],
    hiddenTests: [
      { id: 'h1', args: ['[1,2,3]', []], expected: [1, 2, 3] },
      { id: 'h2', args: ['', 'default'], expected: 'default' },
      { id: 'h3', args: ['42', 0], expected: 42 },
    ],
    hints: {
      en: [
        'Wrap JSON.parse(raw) inside try { return JSON.parse(raw); } catch { return fallback; }.',
      ],
      bn: [
        'try ব্লকে JSON.parse(raw) রিটার্ন করুন এবং catch ব্লকে fallback রিটার্ন করুন।',
      ],
    },
    solution: {
      code: `function safeJsonParse(raw, fallback) {
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}`,
      explanation: {
        en: 'try/catch isolates SyntaxError from JSON.parse and returns the fallback safely.',
        bn: 'try/catch ব্লক JSON.parse-এর SyntaxError আটকে নিরাপদে fallback ফেরত দেয়।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'array-chunk-basic',
    difficulty: 'Easy',
    category: 'arrays',
    linkedTopicId: 'arr-methods',
    xpReward: 40,
    title: {
      en: 'Split Array Into Chunks',
      bn: 'অ্যারে নির্দিষ্ট অংশে ভাগ',
    },
    description: {
      en: 'Write a function chunkArray(arr, size) that splits arr into groups of length size (last group may be shorter). If size <= 0, return [].',
      bn: 'chunkArray(arr, size) ফাংশন লিখুন যা arr-কে size দৈর্ঘ্যের ছোট ছোট অ্যারেতে ভাগ করবে (শেষ অংশটি ছোট হতে পারে)। size <= 0 হলে [] রিটার্ন করুন।',
    },
    constraints: {
      en: ['arr is an array; size is an integer.'],
      bn: ['arr একটি অ্যারে এবং size একটি পূর্ণসংখ্যা।'],
    },
    functionName: 'chunkArray',
    starterCode: `function chunkArray(arr, size) {
  // Slice arr into chunks of length size
  
}`,
    examples: [
      {
        inputDisplay: 'chunkArray([1, 2, 3, 4, 5], 2)',
        outputDisplay: '[[1, 2], [3, 4], [5]]',
        explanation: {
          en: 'Chunks of size 2 leave [5] at the end.',
          bn: '২টি করে ভাগ করলে শেষে [৫] থাকে।',
        },
      },
      {
        inputDisplay: 'chunkArray([1, 2], 0)',
        outputDisplay: '[]',
        explanation: {
          en: 'Invalid chunk size returns [].',
          bn: 'অকার্যকর size-এ [] রিটার্ন হয়।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Chunk by 2', bn: '২টি করে ভাগ' }, args: [[1, 2, 3, 4, 5], 2], expected: [[1, 2], [3, 4], [5]] },
      { id: 'v2', label: { en: 'Non-positive size', bn: 'শূন্য বা ঋণাত্মক size' }, args: [[1, 2], 0], expected: [] },
    ],
    hiddenTests: [
      { id: 'h1', args: [[], 3], expected: [] },
      { id: 'h2', args: [[1, 2, 3], 5], expected: [[1, 2, 3]] },
      { id: 'h3', args: [['a', 'b', 'c', 'd'], 2], expected: [['a', 'b'], ['c', 'd']] },
    ],
    hints: {
      en: [
        'Loop with i += size and push arr.slice(i, i + size).',
      ],
      bn: [
        'লুপে i += size বাড়িয়ে arr.slice(i, i + size) পুশ করুন।',
      ],
    },
    solution: {
      code: `function chunkArray(arr, size) {
  if (size <= 0) return [];
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}`,
      explanation: {
        en: 'Stepping by size with Array.prototype.slice builds each chunk cleanly.',
        bn: 'size ধাপে এগিয়ে slice() ব্যবহার করে প্রতিটি অংশ তৈরি করা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'intersection-of-arrays',
    difficulty: 'Easy',
    category: 'arrays',
    linkedTopicId: 'arr-iteration',
    xpReward: 40,
    title: {
      en: 'Common Elements of Two Arrays',
      bn: 'দুটি অ্যারের সাধারণ উপাদান',
    },
    description: {
      en: 'Write a function commonElements(a, b) that returns an array of unique elements present in BOTH a and b, preserving the order of first appearance in a.',
      bn: 'commonElements(a, b) ফাংশন লিখুন যা a এবং b উভয় অ্যারেতেই আছে এমন স্বতন্ত্র (unique) উপাদানগুলো a-তে প্রথম উপস্থিতির ক্রমানুসারে রিটার্ন করবে।',
    },
    constraints: {
      en: ['Elements are primitives (numbers or strings).'],
      bn: ['উপাদানগুলো সংখ্যা বা স্ট্রিং।'],
    },
    functionName: 'commonElements',
    starterCode: `function commonElements(a, b) {
  // Use Sets for O(n + m) intersection
  
}`,
    examples: [
      {
        inputDisplay: 'commonElements([1, 2, 2, 3], [2, 3, 4])',
        outputDisplay: '[2, 3]',
        explanation: {
          en: '2 and 3 appear in both without duplicates.',
          bn: '২ ও ৩ উভয় অ্যারেতেই আছে।',
        },
      },
      {
        inputDisplay: 'commonElements([1, 2], [3, 4])',
        outputDisplay: '[]',
        explanation: {
          en: 'No shared elements.',
          bn: 'কোনো মিল নেই।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Shared items', bn: 'সাধারণ উপাদান' }, args: [[1, 2, 2, 3], [2, 3, 4]], expected: [2, 3] },
      { id: 'v2', label: { en: 'Disjoint arrays', bn: 'ভিন্ন অ্যারে' }, args: [[1, 2], [3, 4]], expected: [] },
    ],
    hiddenTests: [
      { id: 'h1', args: [[], [1, 2]], expected: [] },
      { id: 'h2', args: [['js', 'py', 'js'], ['ts', 'js']], expected: ['js'] },
    ],
    hints: {
      en: [
        'Put all elements of b into a Set, and track a seen Set for items already added to result.',
      ],
      bn: [
        'b-এর উপাদানগুলো একটি Set-এ রাখুন এবং ডুপ্লিকেট এড়াতে আরেকটি seen Set ব্যবহার করুন।',
      ],
    },
    solution: {
      code: `function commonElements(a, b) {
  const bSet = new Set(b);
  const seen = new Set();
  const res = [];
  for (const item of a) {
    if (bSet.has(item) && !seen.has(item)) {
      seen.add(item);
      res.push(item);
    }
  }
  return res;
}`,
      explanation: {
        en: 'Set membership avoids O(n*m) nested loops.',
        bn: 'Set ব্যবহার করে নেস্টেড লুপ ছাড়াই O(n + m) সময়ে সমাধান করা হয়েছে।',
      },
      timeComplexity: 'O(n + m)',
      spaceComplexity: 'O(n + m)',
    },
  },
  {
    id: 'binary-to-decimal',
    difficulty: 'Easy',
    category: 'operators-math',
    linkedTopicId: 'op-bitwise',
    xpReward: 40,
    title: {
      en: 'Binary String to Decimal',
      bn: 'বাইনারি থেকে দশমিক রূপান্তর',
    },
    description: {
      en: 'Write a function binaryToDecimal(binStr) that converts a non-empty binary string (only "0" and "1") into its base-10 integer. If binStr is empty or contains invalid characters, return null.',
      bn: 'binaryToDecimal(binStr) ফাংশন লিখুন যা শুধু "0" ও "1" যুক্ত বাইনারি স্ট্রিংকে দশমিকে রূপান্তর করবে। খালি বা ভুল অক্ষর থাকলে null রিটার্ন করুন।',
    },
    constraints: {
      en: ['binStr is a string of length <= 30.'],
      bn: ['binStr সর্বোচ্চ ৩০ অক্ষরের স্ট্রিং।'],
    },
    functionName: 'binaryToDecimal',
    starterCode: `function binaryToDecimal(binStr) {
  // Validate binary characters and convert to decimal
  
}`,
    examples: [
      {
        inputDisplay: 'binaryToDecimal("1011")',
        outputDisplay: '11',
        explanation: {
          en: '8 + 0 + 2 + 1 = 11.',
          bn: '৮ + ০ + ২ + ১ = ১১।',
        },
      },
      {
        inputDisplay: 'binaryToDecimal("102")',
        outputDisplay: 'null',
        explanation: {
          en: '"2" is not a valid binary digit.',
          bn: '"২" বৈধ বাইনারি অঙ্ক নয়।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Valid binary', bn: 'বৈধ বাইনারি' }, args: ['1011'], expected: 11 },
      { id: 'v2', label: { en: 'Invalid digit', bn: 'ভুল অঙ্ক' }, args: ['102'], expected: null },
    ],
    hiddenTests: [
      { id: 'h1', args: ['0'], expected: 0 },
      { id: 'h2', args: ['11111111'], expected: 255 },
      { id: 'h3', args: [''], expected: null },
    ],
    hints: {
      en: [
        'Validate with /^[01]+$/.test(binStr) before calling parseInt(binStr, 2).',
      ],
      bn: [
        'parseInt(binStr, 2) করার আগে /^[01]+$/.test(binStr) দিয়ে যাচাই করুন।',
      ],
    },
    solution: {
      code: `function binaryToDecimal(binStr) {
  if (typeof binStr !== 'string' || !/^[01]+$/.test(binStr)) return null;
  let value = 0;
  for (const ch of binStr) {
    value = value * 2 + (ch === '1' ? 1 : 0);
  }
  return value;
}`,
      explanation: {
        en: 'Validates strictly for binary digits then accumulates positional powers of 2.',
        bn: 'শুধু ০ ও ১ যাচাই করে ২-এর ঘাত অনুযায়ী দশমিক মান হিসাব করা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
    },
  },
];
