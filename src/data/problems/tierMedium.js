export const EXTRA_MEDIUM_PROBLEMS = [
  // ============================
  // MEDIUM (+17 => Total 20)
  // ============================
  {
    id: 'anagram-checker',
    difficulty: 'Medium',
    category: 'strings',
    linkedTopicId: 'obj-iteration',
    xpReward: 65,
    title: {
      en: 'Valid Anagram Check',
      bn: 'অ্যানাগ্রাম যাচাই',
    },
    description: {
      en: 'Write a function isAnagram(a, b) that returns true if strings a and b are anagrams (ignoring spaces and letter case), and false otherwise.',
      bn: 'isAnagram(a, b) ফাংশন লিখুন যা স্পেস এবং ছোট/বড় অক্ষর উপেক্ষা করে a ও b একই অক্ষর দিয়ে গঠিত (অ্যানাগ্রাম) হলে true, নতুবা false রিটার্ন করবে।',
    },
    constraints: {
      en: ['a and b are strings.'],
      bn: ['a ও b উভয়ই স্ট্রিং।'],
    },
    functionName: 'isAnagram',
    starterCode: `function isAnagram(a, b) {
  // Compare character frequencies ignoring spaces & case
  
}`,
    examples: [
      {
        inputDisplay: 'isAnagram("Dormitory", "Dirty room")',
        outputDisplay: 'true',
        explanation: {
          en: 'Ignoring spaces and case, both contain the exact same letters.',
          bn: 'স্পেস ও কেস বাদ দিলে উভয়ের অক্ষর সংখ্যা হুবহু সমান।',
        },
      },
      {
        inputDisplay: 'isAnagram("hello", "world")',
        outputDisplay: 'false',
        explanation: {
          en: 'Different letter counts.',
          bn: 'অক্ষরের সংখ্যা মিলছে না।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Phrase anagram', bn: 'বাক্যাংশ অ্যানাগ্রাম' }, args: ['Dormitory', 'Dirty room'], expected: true },
      { id: 'v2', label: { en: 'Different words', bn: 'ভিন্ন শব্দ' }, args: ['hello', 'world'], expected: false },
    ],
    hiddenTests: [
      { id: 'h1', args: ['listen', 'silent'], expected: true },
      { id: 'h2', args: ['rat', 'car'], expected: false },
      { id: 'h3', args: ['  ', ''], expected: true },
    ],
    hints: {
      en: [
        'Remove spaces using .replace(/\\s+/g, "").toLowerCase().',
        'Count frequencies with a Map or object in O(n) time.',
      ],
      bn: [
        '.replace(/\\s+/g, "").toLowerCase() দিয়ে স্পেস ও কেস স্বাভাবিক করুন।',
        'অবজেক্ট বা Map দিয়ে অক্ষরের সংখ্যা মিলিয়ে নিন।',
      ],
    },
    solution: {
      code: `function isAnagram(a, b) {
  const s1 = a.replace(/\\s+/g, '').toLowerCase();
  const s2 = b.replace(/\\s+/g, '').toLowerCase();
  if (s1.length !== s2.length) return false;
  const counts = {};
  for (const ch of s1) {
    counts[ch] = (counts[ch] || 0) + 1;
  }
  for (const ch of s2) {
    if (!counts[ch]) return false;
    counts[ch] -= 1;
  }
  return true;
}`,
      explanation: {
        en: 'Character frequency counting verifies anagrams in O(n) time without sorting.',
        bn: 'সর্ট না করে ফ্রিকোয়েন্সি কাউন্টার ব্যবহারে O(n) সময়ে অ্যানাগ্রাম যাচাই হয়।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(k)',
    },
  },
  {
    id: 'rotate-array-k',
    difficulty: 'Medium',
    category: 'arrays',
    linkedTopicId: 'arr-methods',
    xpReward: 65,
    title: {
      en: 'Rotate Array Right by K',
      bn: 'অ্যারে ডানদিকে K ধাপ ঘোরানো',
    },
    description: {
      en: 'Write a function rotateRight(arr, k) that returns a NEW array rotated right by k positions (handling k >= arr.length and k < 0 cleanly).',
      bn: 'rotateRight(arr, k) ফাংশন লিখুন যা arr অ্যারেটিকে ডানদিকে k ধাপ ঘুরিয়ে নতুন অ্যারে রিটার্ন করবে (k >= arr.length বা ঋণাত্মক হলেও)।',
    },
    constraints: {
      en: ['Do not mutate input array arr.'],
      bn: ['মূল অ্যারে arr পরিবর্তন করা যাবে না।'],
    },
    functionName: 'rotateRight',
    starterCode: `function rotateRight(arr, k) {
  // Normalize k modulo arr.length and slice
  
}`,
    examples: [
      {
        inputDisplay: 'rotateRight([1, 2, 3, 4, 5], 2)',
        outputDisplay: '[4, 5, 1, 2, 3]',
        explanation: {
          en: 'Last 2 elements move to the front.',
          bn: 'শেষ ২টি উপাদান সামনে চলে এসেছে।',
        },
      },
      {
        inputDisplay: 'rotateRight([1, 2, 3], 4)',
        outputDisplay: '[3, 1, 2]',
        explanation: {
          en: '4 % 3 = 1 position right rotation.',
          bn: '৪ % ৩ = ১ ধাপ ডানে ঘোরানো হয়েছে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Rotate by 2', bn: '২ ধাপ ঘোরানো' }, args: [[1, 2, 3, 4, 5], 2], expected: [4, 5, 1, 2, 3] },
      { id: 'v2', label: { en: 'k larger than length', bn: 'দৈর্ঘ্যের চেয়ে বড় k' }, args: [[1, 2, 3], 4], expected: [3, 1, 2] },
    ],
    hiddenTests: [
      { id: 'h1', args: [[], 3], expected: [] },
      { id: 'h2', args: [[1, 2, 3, 4], -1], expected: [2, 3, 4, 1] },
      { id: 'h3', args: [[10, 20], 2], expected: [10, 20] },
    ],
    hints: {
      en: [
        'Compute shift = ((k % n) + n) % n so negative k also works.',
        'If shift === 0, return [...arr]. Otherwise concat arr.slice(n - shift) and arr.slice(0, n - shift).',
      ],
      bn: [
        'shift = ((k % n) + n) % n নিলে ঋণাত্মক k-ও কাজ করে।',
        'arr.slice(n - shift).concat(arr.slice(0, n - shift)) ব্যবহার করুন।',
      ],
    },
    solution: {
      code: `function rotateRight(arr, k) {
  const n = arr.length;
  if (n === 0) return [];
  const shift = ((k % n) + n) % n;
  if (shift === 0) return [...arr];
  return [...arr.slice(n - shift), ...arr.slice(0, n - shift)];
}`,
      explanation: {
        en: 'Modulo normalization handles arbitrary positive or negative shifts in O(n) time.',
        bn: 'মডুলো দিয়ে যেকোনো ধনাত্মক বা ঋণাত্মক ঘূর্ণন O(n) সময়ে সম্পন্ন করা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'run-length-encode',
    difficulty: 'Medium',
    category: 'strings',
    linkedTopicId: 'cf-for',
    xpReward: 65,
    title: {
      en: 'Run-Length String Compression',
      bn: 'স্ট্রিং কম্প্রেশন (Run-Length Encoding)',
    },
    description: {
      en: 'Write a function compressString(str) that encodes consecutive repeated characters as "<char><count>" (e.g. "aaabb" -> "a3b2"). Return "" for an empty string.',
      bn: 'compressString(str) ফাংশন লিখুন যা পরপর একই অক্ষরগুলোকে "<char><count>" ফরম্যাটে সংকুচিত করবে (যেমন "aaabb" -> "a3b2")। খালি স্ট্রিংয়ে "" রিটার্ন করুন।',
    },
    constraints: {
      en: ['str contains non-digit characters.'],
      bn: ['str স্ট্রিংয়ে সংখ্যা বাদে অক্ষর থাকে।'],
    },
    functionName: 'compressString',
    starterCode: `function compressString(str) {
  // Encode consecutive repeating runs
  
}`,
    examples: [
      {
        inputDisplay: 'compressString("aaabbc")',
        outputDisplay: '"a3b2c1"',
        explanation: {
          en: '3 a, 2 b, 1 c -> "a3b2c1".',
          bn: '৩টি a, ২টি b, ১টি c মিলে "a3b2c1"।',
        },
      },
      {
        inputDisplay: 'compressString("")',
        outputDisplay: '""',
        explanation: {
          en: 'Empty input stays empty.',
          bn: 'খালি ইনপুটে ""।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Repeated runs', bn: 'ধারাবাহিক অক্ষর' }, args: ['aaabbc'], expected: 'a3b2c1' },
      { id: 'v2', label: { en: 'Empty input', bn: 'খালি ইনপুট' }, args: [''], expected: '' },
    ],
    hiddenTests: [
      { id: 'h1', args: ['x'], expected: 'x1' },
      { id: 'h2', args: ['aba'], expected: 'a1b1a1' },
      { id: 'h3', args: ['wwwwaaadexxxxxx'], expected: 'w4a3d1e1x6' },
    ],
    hints: {
      en: [
        'Track the current run length and flush whenever str[i] !== str[i - 1] or at index === str.length.',
      ],
      bn: [
        'চলমান একই অক্ষরের সংখ্যা গুনুন এবং অক্ষর বদলালে আউটপুটে যোগ করুন।',
      ],
    },
    solution: {
      code: `function compressString(str) {
  if (!str) return '';
  let out = '';
  let count = 1;
  for (let i = 1; i <= str.length; i += 1) {
    if (i < str.length && str[i] === str[i - 1]) {
      count += 1;
    } else {
      out += str[i - 1] + count;
      count = 1;
    }
  }
  return out;
}`,
      explanation: {
        en: 'Single linear pass flushes each contiguous run when the character changes or at end-of-string.',
        bn: 'একবার স্ট্রিং পড়ে অক্ষর পরিবর্তন বা শেষে পৌঁছে প্রতিটি গ্রুপ যুক্ত করা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'missing-number-sequence',
    difficulty: 'Medium',
    category: 'arrays',
    linkedTopicId: 'op-arithmetic',
    xpReward: 65,
    title: {
      en: 'Find Missing Number in 0..N',
      bn: '০ থেকে N ধারায় হারানো সংখ্যা',
    },
    description: {
      en: 'Write a function findMissingNumber(nums) given an array containing n distinct numbers taken from 0, 1, 2, ..., n. Return the one missing number.',
      bn: 'findMissingNumber(nums) ফাংশন লিখুন যেখানে ০ থেকে n পর্যন্ত nটি স্বতন্ত্র সংখ্যা আছে (একটি সংখ্যা অনুপস্থিত)। অনুপস্থিত সংখ্যাটি রিটার্ন করুন।',
    },
    constraints: {
      en: ['nums length is n >= 1; values are in [0, n].'],
      bn: ['nums-এর দৈর্ঘ্য n >= 1 এবং মানগুলো [0, n] এর মধ্যে।'],
    },
    functionName: 'findMissingNumber',
    starterCode: `function findMissingNumber(nums) {
  // Compare expected sum 0..n with actual sum
  
}`,
    examples: [
      {
        inputDisplay: 'findMissingNumber([3, 0, 1])',
        outputDisplay: '2',
        explanation: {
          en: 'n=3 expects 0..3 (sum 6); actual sum is 4; missing = 2.',
          bn: 'n=3 হলে ০..৩-এর যোগফল ৬, আছে ৪; তাই হারানো সংখ্যা ২।',
        },
      },
      {
        inputDisplay: 'findMissingNumber([0, 1])',
        outputDisplay: '2',
        explanation: {
          en: '2 is missing from 0..2.',
          bn: '০..২-এর মধ্যে ২ নেই।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Middle missing', bn: 'মাঝের সংখ্যা' }, args: [[3, 0, 1]], expected: 2 },
      { id: 'v2', label: { en: 'End missing', bn: 'শেষের সংখ্যা' }, args: [[0, 1]], expected: 2 },
    ],
    hiddenTests: [
      { id: 'h1', args: [[1]], expected: 0 },
      { id: 'h2', args: [[9, 6, 4, 2, 3, 5, 7, 0, 1]], expected: 8 },
    ],
    hints: {
      en: [
        'Expected sum of 0..n is (n * (n + 1)) / 2.',
      ],
      bn: [
        '০ থেকে n পর্যন্ত প্রত্যাশিত যোগফল হলো (n * (n + 1)) / 2।',
      ],
    },
    solution: {
      code: `function findMissingNumber(nums) {
  const n = nums.length;
  const expected = (n * (n + 1)) / 2;
  let actual = 0;
  for (const x of nums) actual += x;
  return expected - actual;
}`,
      explanation: {
        en: 'Arithmetic sum subtraction finds the missing value in O(n) time and O(1) space.',
        bn: 'মোট প্রত্যাশিত যোগফল থেকে আসল যোগফল বিয়োগ করে O(1) মেমোরিতে উত্তর বের হয়।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'move-zeros-to-end',
    difficulty: 'Medium',
    category: 'arrays',
    linkedTopicId: 'arr-iteration',
    xpReward: 65,
    title: {
      en: 'Move Zeros to End',
      bn: 'সব শূন্য শেষে সরানো',
    },
    description: {
      en: 'Write a function moveZeros(nums) that returns a new array with all 0s moved to the end while keeping the relative order of non-zero numbers intact.',
      bn: 'moveZeros(nums) ফাংশন লিখুন যা অশূন্য সংখ্যাগুলোর ক্রম অপরিবর্তিত রেখে সব ০-কে শেষে পাঠিয়ে নতুন অ্যারে রিটার্ন করবে।',
    },
    constraints: {
      en: ['Do not mutate nums.'],
      bn: ['মূল অ্যারে nums পরিবর্তন করা যাবে না।'],
    },
    functionName: 'moveZeros',
    starterCode: `function moveZeros(nums) {
  // Keep non-zero order and append zeros
  
}`,
    examples: [
      {
        inputDisplay: 'moveZeros([0, 1, 0, 3, 12])',
        outputDisplay: '[1, 3, 12, 0, 0]',
        explanation: {
          en: '1, 3, 12 preserve order and two 0s move to the end.',
          bn: '১, ৩, ১২ আগের ক্রমে থেকে দুটি ০ শেষে গেছে।',
        },
      },
      {
        inputDisplay: 'moveZeros([0, 0])',
        outputDisplay: '[0, 0]',
        explanation: {
          en: 'Only zeros remain zeros.',
          bn: 'সব ০ অপরিবর্তিত থাকে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Mixed zeros', bn: 'মিশ্র শূন্য' }, args: [[0, 1, 0, 3, 12]], expected: [1, 3, 12, 0, 0] },
      { id: 'v2', label: { en: 'All zeros', bn: 'সবই শূন্য' }, args: [[0, 0]], expected: [0, 0] },
    ],
    hiddenTests: [
      { id: 'h1', args: [[]], expected: [] },
      { id: 'h2', args: [[4, 0, -2, 0, 7]], expected: [4, -2, 7, 0, 0] },
    ],
    hints: {
      en: [
        'Collect non-zeros in one pass, count zeros, then append that many zeros.',
      ],
      bn: [
        'অশূন্য সংখ্যাগুলো আগে রাখুন এবং বাকি শূন্যগুলো শেষে যোগ করুন।',
      ],
    },
    solution: {
      code: `function moveZeros(nums) {
  const res = [];
  let zeroCount = 0;
  for (const n of nums) {
    if (n === 0) zeroCount += 1;
    else res.push(n);
  }
  while (zeroCount > 0) {
    res.push(0);
    zeroCount -= 1;
  }
  return res;
}`,
      explanation: {
        en: 'Preserves relative order of non-zero items in O(n) time without mutating input.',
        bn: 'মূল অ্যারে বদলে না দিয়ে O(n) সময়ে অশূন্য উপাদানের ক্রম ঠিক রাখে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'binary-search-index',
    difficulty: 'Medium',
    category: 'debugging-algorithms',
    linkedTopicId: 'cf-while',
    xpReward: 65,
    title: {
      en: 'Binary Search Target Index',
      bn: 'বাইনারি সার্চে ইনডেক্স খোঁজা',
    },
    description: {
      en: 'Write a function binarySearch(sortedNums, target) that returns the index of target in ascending array sortedNums using O(log n) binary search, or -1 if not found.',
      bn: 'binarySearch(sortedNums, target) ফাংশন লিখুন যা আরোহী ক্রমে সাজানো sortedNums অ্যারেতে O(log n) বাইনারি সার্চ ব্যবহার করে target-এর ইনডেক্স বা না পেলে -1 রিটার্ন করবে।',
    },
    constraints: {
      en: ['sortedNums is sorted in strictly ascending order.'],
      bn: ['sortedNums ছোট থেকে বড় ক্রমে সাজানো আছে।'],
    },
    functionName: 'binarySearch',
    starterCode: `function binarySearch(sortedNums, target) {
  // Implement binary search using left and right pointers
  
}`,
    examples: [
      {
        inputDisplay: 'binarySearch([1, 3, 5, 7, 9], 7)',
        outputDisplay: '3',
        explanation: {
          en: '7 is located at index 3.',
          bn: '৭ সংখ্যাটি ৩ নম্বর ইনডেক্সে আছে।',
        },
      },
      {
        inputDisplay: 'binarySearch([1, 3, 5, 7, 9], 4)',
        outputDisplay: '-1',
        explanation: {
          en: '4 does not exist in the array.',
          bn: '৪ অ্যারেতে নেই।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Target present', bn: 'সংখ্যা পাওয়া গেছে' }, args: [[1, 3, 5, 7, 9], 7], expected: 3 },
      { id: 'v2', label: { en: 'Target absent', bn: 'সংখ্যা নেই' }, args: [[1, 3, 5, 7, 9], 4], expected: -1 },
    ],
    hiddenTests: [
      { id: 'h1', args: [[], 5], expected: -1 },
      { id: 'h2', args: [[10], 10], expected: 0 },
      { id: 'h3', args: [[-5, 0, 2, 8, 14, 20], -5], expected: 0 },
    ],
    hints: {
      en: [
        'Use mid = Math.floor((left + right) / 2) inside while (left <= right).',
      ],
      bn: [
        'while (left <= right) লুপে mid = Math.floor((left + right) / 2) ব্যবহার করুন।',
      ],
    },
    solution: {
      code: `function binarySearch(sortedNums, target) {
  let left = 0;
  let right = sortedNums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (sortedNums[mid] === target) return mid;
    if (sortedNums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
      explanation: {
        en: 'Halves the search window each step for O(log n) lookup.',
        bn: 'প্রতি ধাপে সার্চ পরিসর অর্ধেক করে O(log n) সময়ে খুঁজে বের করে।',
      },
      timeComplexity: 'O(log n)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'caesar-cipher-shift',
    difficulty: 'Medium',
    category: 'strings',
    linkedTopicId: 'op-arithmetic',
    xpReward: 65,
    title: {
      en: 'Caesar Cipher Encoder',
      bn: 'সিজার সাইফার এনকোডার',
    },
    description: {
      en: 'Write a function caesarShift(text, shift) that shifts every ASCII English letter (A-Z, a-z) forward by shift positions wrapping around Z->A / z->a (supporting negative shifts too), while leaving spaces and punctuation unchanged.',
      bn: 'caesarShift(text, shift) ফাংশন লিখুন যা প্রতিটি ইংরেজি অক্ষর (A-Z, a-z)-কে shift ধাপ সামনে (বা ঋণাত্মক হলে পেছনে) সরাবে এবং স্পেস ও বিরামচিহ্ন অপরিবর্তিত রাখবে।',
    },
    constraints: {
      en: ['shift can be any integer (positive, negative, or > 26).'],
      bn: ['shift যেকোনো পূর্ণসংখ্যা হতে পারে।'],
    },
    functionName: 'caesarShift',
    starterCode: `function caesarShift(text, shift) {
  // Shift A-Z and a-z modulo 26
  
}`,
    examples: [
      {
        inputDisplay: 'caesarShift("Hello, World!", 3)',
        outputDisplay: '"Khoor, Zruog!"',
        explanation: {
          en: 'Each letter shifts by +3 while comma, space, and ! remain unchanged.',
          bn: 'প্রতিটি অক্ষর ৩ ধাপ এগিয়েছে এবং চিহ্নগুলো অপরিবর্তিত রয়েছে।',
        },
      },
      {
        inputDisplay: 'caesarShift("xyz", 3)',
        outputDisplay: '"abc"',
        explanation: {
          en: 'Wraps cleanly from z back to a.',
          bn: 'z-এর পর আবার a থেকে শুরু হয়।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Mixed punctuation', bn: 'চিহ্নসহ বাক্য' }, args: ['Hello, World!', 3], expected: 'Khoor, Zruog!' },
      { id: 'v2', label: { en: 'Wrap around', bn: 'র‍্যাপ অ্যারাউন্ড' }, args: ['xyz', 3], expected: 'abc' },
    ],
    hiddenTests: [
      { id: 'h1', args: ['Khoor!', -3], expected: 'Hello!' },
      { id: 'h2', args: ['ABC', 52], expected: 'ABC' },
      { id: 'h3', args: ['123!', 5], expected: '123!' },
    ],
    hints: {
      en: [
        'Normalize k = ((shift % 26) + 26) % 26.',
        'Use charCodeAt(0) relative to 65 ("A") or 97 ("a") and String.fromCharCode.',
      ],
      bn: [
        'k = ((shift % 26) + 26) % 26 দিয়ে শিফট স্বাভাবিক করুন।',
        'charCodeAt ও String.fromCharCode ব্যবহার করে অক্ষর পরিবর্তন করুন।',
      ],
    },
    solution: {
      code: `function caesarShift(text, shift) {
  const k = ((shift % 26) + 26) % 26;
  let out = '';
  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    if (code >= 65 && code <= 90) {
      out += String.fromCharCode(((code - 65 + k) % 26) + 65);
    } else if (code >= 97 && code <= 122) {
      out += String.fromCharCode(((code - 97 + k) % 26) + 97);
    } else {
      out += text[i];
    }
  }
  return out;
}`,
      explanation: {
        en: 'Character-code arithmetic handles uppercase, lowercase, negative shifts, and large shifts in O(n).',
        bn: 'অক্ষরের ASCII কোড ব্যবহার করে ছোট/বড় হাতের অক্ষর ও ঋণাত্মক শিফট O(n) সময়ে সমাধান করা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'array-flatten-one-level',
    difficulty: 'Medium',
    category: 'functions-recursion',
    linkedTopicId: 'fn-recursive-call',
    xpReward: 65,
    title: {
      en: 'Flatten Nested Arrays',
      bn: 'নেস্টেড অ্যারে সমতল করা',
    },
    description: {
      en: 'Write a function flattenDeep(arr) without using Array.prototype.flat that recursively flattens arbitrarily nested arrays into a single flat array.',
      bn: 'flattenDeep(arr) ফাংশন লিখুন যা Array.prototype.flat ছাড়াই রিকার্সন ব্যবহার করে যেকোনো স্তরের নেস্টেড অ্যারে সমতল করে এক স্তরের অ্যারে রিটার্ন করবে।',
    },
    constraints: {
      en: ['Nesting depth <= 50.'],
      bn: ['নেস্টিং গভীরতা <= ৫০।'],
    },
    functionName: 'flattenDeep',
    starterCode: `function flattenDeep(arr) {
  // Recursively flatten nested arrays
  
}`,
    examples: [
      {
        inputDisplay: 'flattenDeep([1, [2, [3, 4], 5]])',
        outputDisplay: '[1, 2, 3, 4, 5]',
        explanation: {
          en: 'All nested arrays are flattened into one list.',
          bn: 'সব নেস্টেড অ্যারে এক তালিকায় চলে এসেছে।',
        },
      },
      {
        inputDisplay: 'flattenDeep([[], [1]])',
        outputDisplay: '[1]',
        explanation: {
          en: 'Empty nested arrays contribute nothing.',
          bn: 'খালি নেস্টেড অ্যারে কোনো উপাদান যোগ করে না।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Deep nesting', bn: 'গভীর নেস্টিং' }, args: [[1, [2, [3, 4], 5]]], expected: [1, 2, 3, 4, 5] },
      { id: 'v2', label: { en: 'With empty inner array', bn: 'খালি ইনার অ্যারে' }, args: [[[], [1]]], expected: [1] },
    ],
    hiddenTests: [
      { id: 'h1', args: [[]], expected: [] },
      { id: 'h2', args: [[['a'], [['b', 'c']]]], expected: ['a', 'b', 'c'] },
    ],
    hints: {
      en: [
        'Use a helper collect(item, out) that recurses when Array.isArray(item) and pushes otherwise.',
      ],
      bn: [
        'Array.isArray(item) হলে রিকার্সিভ কল করুন, নতুবা আউটপুট অ্যারেতে push করুন।',
      ],
    },
    solution: {
      code: `function flattenDeep(arr) {
  const result = [];
  function walk(list) {
    for (const item of list) {
      if (Array.isArray(item)) {
        walk(item);
      } else {
        result.push(item);
      }
    }
  }
  walk(arr);
  return result;
}`,
      explanation: {
        en: 'Recursive DFS traversal visits every leaf element in order in O(total items).',
        bn: 'রিকার্সিভ DFS ট্রাভার্সাল দিয়ে প্রতিটি উপাদান ক্রমানুসারে সংগ্রহ করা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'first-non-repeating-char',
    difficulty: 'Medium',
    category: 'strings',
    linkedTopicId: 'obj-key-value',
    xpReward: 65,
    title: {
      en: 'First Unique Character',
      bn: 'প্রথম অনন্য (Non-Repeating) অক্ষর',
    },
    description: {
      en: 'Write a function firstUniqueChar(str) that returns the first character in str that appears only once (case-sensitive). If none exists, return null.',
      bn: 'firstUniqueChar(str) ফাংশন লিখুন যা স্ট্রিংয়ে মাত্র একবার এসেছে এমন প্রথম অক্ষরটি রিটার্ন করবে। সব অক্ষর একাধিকবার থাকলে null রিটার্ন করুন।',
    },
    constraints: {
      en: ['str is a string.'],
      bn: ['str একটি স্ট্রিং।'],
    },
    functionName: 'firstUniqueChar',
    starterCode: `function firstUniqueChar(str) {
  // Count character frequencies, then find first with count === 1
  
}`,
    examples: [
      {
        inputDisplay: 'firstUniqueChar("swiss")',
        outputDisplay: '"w"',
        explanation: {
          en: 's appears 3 times, w appears once first.',
          bn: 's ৩ বার এসেছে, প্রথম একক অক্ষর "w"।',
        },
      },
      {
        inputDisplay: 'firstUniqueChar("aabb")',
        outputDisplay: 'null',
        explanation: {
          en: 'Every character repeats.',
          bn: 'প্রতিটি অক্ষরই পুনরাবৃত্ত হয়েছে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'First unique w', bn: 'প্রথম একক w' }, args: ['swiss'], expected: 'w' },
      { id: 'v2', label: { en: 'All repeated', bn: 'সব পুনরাবৃত্ত' }, args: ['aabb'], expected: null },
    ],
    hiddenTests: [
      { id: 'h1', args: [''], expected: null },
      { id: 'h2', args: ['javascript'], expected: 'j' },
      { id: 'h3', args: ['abacaba'], expected: 'c' },
    ],
    hints: {
      en: [
        'Use a Map<string, number> in two linear passes.',
      ],
      bn: [
        'দুই ধাপে Map দিয়ে প্রতিটি অক্ষরের সংখ্যা গুনে প্রথম count === 1 অক্ষর নিন।',
      ],
    },
    solution: {
      code: `function firstUniqueChar(str) {
  const counts = new Map();
  for (const ch of str) {
    counts.set(ch, (counts.get(ch) || 0) + 1);
  }
  for (const ch of str) {
    if (counts.get(ch) === 1) return ch;
  }
  return null;
}`,
      explanation: {
        en: 'Two O(n) passes with Map preserve insertion order and handle all characters safely.',
        bn: 'Map ব্যবহারে দুইটি O(n) পাসে প্রথম অনন্য অক্ষর পাওয়া যায়।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(k)',
    },
  },
  {
    id: 'matrix-transpose',
    difficulty: 'Medium',
    category: 'arrays',
    linkedTopicId: 'arr-multidimensional',
    xpReward: 65,
    title: {
      en: 'Matrix Transpose',
      bn: 'ম্যাট্রিক্স ট্রান্সপোজ',
    },
    description: {
      en: 'Write a function transposeMatrix(matrix) that returns the transpose of an R x C 2D array (rows become columns). Return [] if matrix is empty or has empty rows.',
      bn: 'transposeMatrix(matrix) ফাংশন লিখুন যা একটি ২ডি ম্যাট্রিক্সের সারি ও কলাম অদলবদল করে ট্রান্সপোজ ম্যাট্রিক্স রিটার্ন করবে। খালি হলে [] রিটার্ন করুন।',
    },
    constraints: {
      en: ['All rows in matrix have the same length.'],
      bn: ['ম্যাট্রিক্সের সব সারির দৈর্ঘ্য সমান।'],
    },
    functionName: 'transposeMatrix',
    starterCode: `function transposeMatrix(matrix) {
  // Swap row and column indices: out[c][r] = matrix[r][c]
  
}`,
    examples: [
      {
        inputDisplay: 'transposeMatrix([[1, 2, 3], [4, 5, 6]])',
        outputDisplay: '[[1, 4], [2, 5], [3, 6]]',
        explanation: {
          en: '2x3 matrix becomes 3x2.',
          bn: '২x৩ ম্যাট্রিক্স ৩x২ হয়েছে।',
        },
      },
      {
        inputDisplay: 'transposeMatrix([])',
        outputDisplay: '[]',
        explanation: {
          en: 'Empty matrix returns [].',
          bn: 'খালি ম্যাট্রিক্সে []।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: '2x3 matrix', bn: '২x৩ ম্যাট্রিক্স' }, args: [[[1, 2, 3], [4, 5, 6]]], expected: [[1, 4], [2, 5], [3, 6]] },
      { id: 'v2', label: { en: 'Empty matrix', bn: 'খালি ম্যাট্রিক্স' }, args: [[]], expected: [] },
    ],
    hiddenTests: [
      { id: 'h1', args: [[[1]]], expected: [[1]] },
      { id: 'h2', args: [[[]]], expected: [] },
      { id: 'h3', args: [[[1, 2], [3, 4]]], expected: [[1, 3], [2, 4]] },
    ],
    hints: {
      en: [
        'If matrix.length === 0 || matrix[0].length === 0, return [].',
        'Outer loop goes over columns c = 0..cols-1, inner loop goes over rows r = 0..rows-1.',
      ],
      bn: [
        'বাইরের লুপ কলাম (c) এবং ভেতরের লুপ সারি (r) ধরে matrix[r][c] নিন।',
      ],
    },
    solution: {
      code: `function transposeMatrix(matrix) {
  if (!matrix.length || !matrix[0].length) return [];
  const rows = matrix.length;
  const cols = matrix[0].length;
  const result = [];
  for (let c = 0; c < cols; c += 1) {
    const newRow = [];
    for (let r = 0; r < rows; r += 1) {
      newRow.push(matrix[r][c]);
    }
    result.push(newRow);
  }
  return result;
}`,
      explanation: {
        en: 'Builds each transposed column directly in O(R * C) time.',
        bn: 'সরাসরি O(R * C) সময়ে প্রতিটি কলামকে নতুন সারিতে রূপান্তর করা হয়েছে।',
      },
      timeComplexity: 'O(R * C)',
      spaceComplexity: 'O(R * C)',
    },
  },
  {
    id: 'pick-object-keys',
    difficulty: 'Medium',
    category: 'objects-maps',
    linkedTopicId: 'obj-methods',
    xpReward: 65,
    title: {
      en: 'Pick Subset of Object Keys',
      bn: 'অবজেক্ট থেকে নির্দিষ্ট কী বাছাই',
    },
    description: {
      en: 'Write a function pickKeys(obj, keys) that returns a new object containing only the keys listed in keys that exist as own properties on obj.',
      bn: 'pickKeys(obj, keys) ফাংশন লিখুন যা obj-এর নিজস্ব প্রপার্টিগুলোর মধ্যে কেবল keys তালিকায় থাকা কী-গুলো নিয়ে একটি নতুন অবজেক্ট রিটার্ন করবে।',
    },
    constraints: {
      en: ['obj is a plain object; keys is an array of strings.'],
      bn: ['obj একটি অবজেক্ট এবং keys স্ট্রিংয়ের অ্যারে।'],
    },
    functionName: 'pickKeys',
    starterCode: `function pickKeys(obj, keys) {
  // Return new object with selected own keys
  
}`,
    examples: [
      {
        inputDisplay: 'pickKeys({ a: 1, b: 2, c: 3 }, ["a", "c", "z"])',
        outputDisplay: '{ a: 1, c: 3 }',
        explanation: {
          en: '"a" and "c" are copied; "z" does not exist on obj.',
          bn: '"a" ও "c" কপি হয়েছে, "z" না থাকায় বাদ গেছে।',
        },
      },
      {
        inputDisplay: 'pickKeys({ x: 0 }, ["x"])',
        outputDisplay: '{ x: 0 }',
        explanation: {
          en: 'Falsy values like 0 are still included.',
          bn: '0-এর মতো falsy মানও সংরক্ষিত থাকে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Pick subset', bn: 'নির্দিষ্ট কী' }, args: [{ a: 1, b: 2, c: 3 }, ['a', 'c', 'z']], expected: { a: 1, c: 3 } },
      { id: 'v2', label: { en: 'Keep falsy values', bn: 'Falsy মান রাখা' }, args: [{ x: 0, y: false }, ['x', 'y']], expected: { x: 0, y: false } },
    ],
    hiddenTests: [
      { id: 'h1', args: [{}, ['a']], expected: {} },
      { id: 'h2', args: [{ a: 1 }, []], expected: {} },
      { id: 'h3', args: [{ name: 'JS' }, ['toString', 'name']], expected: { name: 'JS' } },
    ],
    hints: {
      en: [
        'Use Object.prototype.hasOwnProperty.call(obj, key) instead of truthiness checks.',
      ],
      bn: [
        'hasOwnProperty দিয়ে নিজস্ব কী কিনা যাচাই করুন যাতে falsy মান বা প্রোটোটাইপ কী সমস্যা না করে।',
      ],
    },
    solution: {
      code: `function pickKeys(obj, keys) {
  const out = {};
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      out[key] = obj[key];
    }
  }
  return out;
}`,
      explanation: {
        en: 'Checks own property existence accurately without mutating the source object.',
        bn: 'মূল অবজেক্ট পরিবর্তন না করে শুধু নিজস্ব প্রপার্টিগুলো কপি করে।',
      },
      timeComplexity: 'O(keys.length)',
      spaceComplexity: 'O(keys.length)',
    },
  },
  {
    id: 'deep-clone-json-value',
    difficulty: 'Medium',
    category: 'functions-recursion',
    linkedTopicId: 'obj-nested',
    xpReward: 65,
    title: {
      en: 'Recursive Deep Clone',
      bn: 'রিকার্সিভ ডিপ ক্লোন',
    },
    description: {
      en: 'Write a function deepClone(value) WITHOUT using JSON.parse/stringify or structuredClone that creates a deep copy of nested plain objects, arrays, and primitives.',
      bn: 'deepClone(value) ফাংশন লিখুন (JSON বা structuredClone ছাড়া) যা নেস্টেড অ্যারে, অবজেক্ট এবং প্রিমিটিভের গভীর অনুলিপি তৈরি করবে।',
    },
    constraints: {
      en: ['Values are primitives, arrays, or plain objects.'],
      bn: ['মানগুলো প্রিমিটিভ, অ্যারে বা সাধারণ অবজেক্ট।'],
    },
    functionName: 'deepClone',
    starterCode: `function deepClone(value) {
  // Recursively clone arrays and plain objects
  
}`,
    examples: [
      {
        inputDisplay: 'deepClone({ user: { name: "Ali" }, tags: [1, 2] })',
        outputDisplay: '{ user: { name: "Ali" }, tags: [1, 2] }',
        explanation: {
          en: 'Nested objects and arrays are copied by value, not reference.',
          bn: 'নেস্টেড অবজেক্ট ও অ্যারে আলাদা রেফারেন্সে কপি হয়েছে।',
        },
      },
      {
        inputDisplay: 'deepClone(null)',
        outputDisplay: 'null',
        explanation: {
          en: 'null and primitives return directly.',
          bn: 'null ও প্রিমিটিভ সরাসরি রিটার্ন হয়।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Nested object and array', bn: 'নেস্টেড অবজেক্ট' }, args: [{ user: { name: 'Ali' }, tags: [1, 2] }], expected: { user: { name: 'Ali' }, tags: [1, 2] } },
      { id: 'v2', label: { en: 'Null primitive', bn: 'Null মান' }, args: [null], expected: null },
    ],
    hiddenTests: [
      { id: 'h1', args: [[1, [2, { a: 3 }]]], expected: [1, [2, { a: 3 }]] },
      { id: 'h2', args: ['hello'], expected: 'hello' },
    ],
    hints: {
      en: [
        'Handle value === null || typeof value !== "object" as base case.',
        'Branch on Array.isArray(value) vs plain object keys.',
      ],
      bn: [
        'বেস কেস হিসেবে value === null || typeof value !== "object" রিটার্ন করুন।',
        'অ্যারে এবং অবজেক্টের জন্য আলাদাভাবে রিকার্সন চালান।',
      ],
    },
    solution: {
      code: `function deepClone(value) {
  if (value === null || typeof value !== 'object') {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => deepClone(item));
  }
  const cloned = {};
  for (const key of Object.keys(value)) {
    cloned[key] = deepClone(value[key]);
  }
  return cloned;
}`,
      explanation: {
        en: 'Recursively duplicates every array and object layer cleanly.',
        bn: 'রিকার্সিভভাবে প্রতিটি অ্যারে ও অবজেক্টের নতুন কপি তৈরি করা হয়েছে।',
      },
      timeComplexity: 'O(nodes)',
      spaceComplexity: 'O(nodes)',
    },
  },
  {
    id: 'gcd-euclidean',
    difficulty: 'Medium',
    category: 'functions-recursion',
    linkedTopicId: 'fn-base-condition',
    xpReward: 65,
    title: {
      en: 'Greatest Common Divisor (GCD)',
      bn: 'গরিষ্ঠ সাধারণ গুণনীয়ক (গ.সা.গু)',
    },
    description: {
      en: 'Write a function gcd(a, b) that returns the greatest common divisor of two integers a and b (handling negatives and 0 cleanly; gcd(0, 0) = 0).',
      bn: 'gcd(a, b) ফাংশন লিখুন যা দুটি পূর্ণসংখ্যা a ও b-এর গরিষ্ঠ সাধারণ গুণনীয়ক (GCD) রিটার্ন করবে (gcd(0, 0) = 0)।',
    },
    constraints: {
      en: ['a and b are integers.'],
      bn: ['a ও b পূর্ণসংখ্যা।'],
    },
    functionName: 'gcd',
    starterCode: `function gcd(a, b) {
  // Use Euclidean algorithm
  
}`,
    examples: [
      {
        inputDisplay: 'gcd(48, 18)',
        outputDisplay: '6',
        explanation: {
          en: '6 is the largest positive integer dividing both 48 and 18.',
          bn: '৬ দিয়ে ৪৮ ও ১৮ উভয়ই বিভাজ্য।',
        },
      },
      {
        inputDisplay: 'gcd(0, 9)',
        outputDisplay: '9',
        explanation: {
          en: 'gcd(0, b) is |b|.',
          bn: 'gcd(0, b) সমান |b|।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Standard pair', bn: 'সাধারণ সংখ্যা' }, args: [48, 18], expected: 6 },
      { id: 'v2', label: { en: 'With zero', bn: 'শূন্যসহ' }, args: [0, 9], expected: 9 },
    ],
    hiddenTests: [
      { id: 'h1', args: [-24, 36], expected: 12 },
      { id: 'h2', args: [17, 13], expected: 1 },
      { id: 'h3', args: [0, 0], expected: 0 },
    ],
    hints: {
      en: [
        'Take Math.abs of both inputs first.',
        'Euclidean step: while (y !== 0) { [x, y] = [y, x % y]; }.',
      ],
      bn: [
        'শুরুতে Math.abs নিন, তারপর ইউক্লিডিয়ান পদ্ধতিতে x % y ব্যবহার করুন।',
      ],
    },
    solution: {
      code: `function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const temp = x % y;
    x = y;
    y = temp;
  }
  return x;
}`,
      explanation: {
        en: 'Euclidean algorithm computes GCD in O(log min(a, b)) steps.',
        bn: 'ইউক্লিডিয়ান অ্যালগরিদম O(log min(a, b)) ধাপে গ.সা.গু নির্ণয় করে।',
      },
      timeComplexity: 'O(log min(a, b))',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'array-difference-set',
    difficulty: 'Medium',
    category: 'arrays',
    linkedTopicId: 'arr-methods',
    xpReward: 65,
    title: {
      en: 'Array Symmetric Difference',
      bn: 'অ্যারের প্রতিসম পার্থক্য',
    },
    description: {
      en: 'Write a function symmetricDiff(a, b) that returns unique elements that appear in EITHER a or b, but NOT in both, ordered by first appearance in a then b.',
      bn: 'symmetricDiff(a, b) ফাংশন লিখুন যা কেবল a অথবা কেবল b-তে আছে (উভয়ে নয়) এমন স্বতন্ত্র উপাদানগুলো ক্রমানুসারে রিটার্ন করবে।',
    },
    constraints: {
      en: ['Elements are numbers or strings.'],
      bn: ['উপাদানগুলো সংখ্যা বা স্ট্রিং।'],
    },
    functionName: 'symmetricDiff',
    starterCode: `function symmetricDiff(a, b) {
  // Items in a\b followed by b\a (deduplicated)
  
}`,
    examples: [
      {
        inputDisplay: 'symmetricDiff([1, 2, 3], [2, 3, 4])',
        outputDisplay: '[1, 4]',
        explanation: {
          en: '2 and 3 are shared; 1 and 4 belong to only one array.',
          bn: '২ ও ৩ উভয় অ্যারেতে আছে, শুধু ১ ও ৪ আলাদা।',
        },
      },
      {
        inputDisplay: 'symmetricDiff([1, 1], [1])',
        outputDisplay: '[]',
        explanation: {
          en: '1 exists in both.',
          bn: '১ উভয় অ্যারেতেই আছে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Standard arrays', bn: 'সাধারণ অ্যারে' }, args: [[1, 2, 3], [2, 3, 4]], expected: [1, 4] },
      { id: 'v2', label: { en: 'Same elements', bn: 'একই উপাদান' }, args: [[1, 1], [1]], expected: [] },
    ],
    hiddenTests: [
      { id: 'h1', args: [[], ['a', 'a', 'b']], expected: ['a', 'b'] },
      { id: 'h2', args: [[5, 6], [7, 8]], expected: [5, 6, 7, 8] },
    ],
    hints: {
      en: [
        'Build SetA and SetB, then collect items from a not in SetB, and items from b not in SetA (using a seen Set).',
      ],
      bn: [
        'a ও b-এর আলাদা Set তৈরি করে যেগুলো অন্য Set-এ নেই সেগুলো সংগ্রহ করুন।',
      ],
    },
    solution: {
      code: `function symmetricDiff(a, b) {
  const setA = new Set(a);
  const setB = new Set(b);
  const added = new Set();
  const out = [];
  for (const item of a) {
    if (!setB.has(item) && !added.has(item)) {
      added.add(item);
      out.push(item);
    }
  }
  for (const item of b) {
    if (!setA.has(item) && !added.has(item)) {
      added.add(item);
      out.push(item);
    }
  }
  return out;
}`,
      explanation: {
        en: 'Two Set lookups preserve exact order and uniqueness in linear time.',
        bn: 'Set দিয়ে O(n + m) সময়ে ডুপ্লিকেট ছাড়াই ক্রম বজায় রাখা হয়েছে।',
      },
      timeComplexity: 'O(n + m)',
      spaceComplexity: 'O(n + m)',
    },
  },
  {
    id: 'roman-to-integer',
    difficulty: 'Medium',
    category: 'strings',
    linkedTopicId: 'obj-key-value',
    xpReward: 65,
    title: {
      en: 'Roman Numeral to Integer',
      bn: 'রোমান সংখ্যা থেকে পূর্ণসংখ্যা',
    },
    description: {
      en: 'Write a function romanToInt(roman) that converts a valid uppercase Roman numeral string (I, V, X, L, C, D, M) to an integer.',
      bn: 'romanToInt(roman) ফাংশন লিখুন যা রোমান সংখ্যা (I, V, X, L, C, D, M) স্ট্রিংকে পূর্ণসংখ্যায় রূপান্তর করে রিটার্ন করবে।',
    },
    constraints: {
      en: ['roman represents an integer between 1 and 3999.'],
      bn: ['roman ১ থেকে ৩৯৯৯ এর মধ্যে একটি বৈধ রোমান সংখ্যা।'],
    },
    functionName: 'romanToInt',
    starterCode: `function romanToInt(roman) {
  // Subtract when current value < next value, otherwise add
  
}`,
    examples: [
      {
        inputDisplay: 'romanToInt("MCMXCIV")',
        outputDisplay: '1994',
        explanation: {
          en: 'M(1000) + CM(900) + XC(90) + IV(4) = 1994.',
          bn: '১০০০ + ৯০০ + ৯০ + ৪ = ১৯৯৪।',
        },
      },
      {
        inputDisplay: 'romanToInt("IX")',
        outputDisplay: '9',
        explanation: {
          en: 'I (1) precedes X (10), so 10 - 1 = 9.',
          bn: 'I ছোট এবং X-এর আগে থাকায় ১০ - ১ = ৯।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Complex numeral', bn: 'জটিল রোমান সংখ্যা' }, args: ['MCMXCIV'], expected: 1994 },
      { id: 'v2', label: { en: 'Subtractive pair', bn: 'বিয়োগভিত্তিক জোড়া' }, args: ['IX'], expected: 9 },
    ],
    hiddenTests: [
      { id: 'h1', args: ['III'], expected: 3 },
      { id: 'h2', args: ['LVIII'], expected: 58 },
      { id: 'h3', args: ['MMXXVI'], expected: 2026 },
    ],
    hints: {
      en: [
        'Map each symbol to its number; if curr < next, subtract curr from total, else add curr.',
      ],
      bn: [
        'প্রতিটি প্রতীকের মান ম্যাপ করুন; বর্তমান মান পরেরটির চেয়ে ছোট হলে বিয়োগ করুন, নতুবা যোগ করুন।',
      ],
    },
    solution: {
      code: `function romanToInt(roman) {
  const map = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;
  for (let i = 0; i < roman.length; i += 1) {
    const curr = map[roman[i]] || 0;
    const next = map[roman[i + 1]] || 0;
    total += curr < next ? -curr : curr;
  }
  return total;
}`,
      explanation: {
        en: 'Single lookahead decides subtractive notation in O(n) time.',
        bn: 'পরবর্তী প্রতীক দেখে বিয়োগ বা যোগ সিদ্ধান্ত নেওয়া হয়েছে O(n) সময়ে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'debounce-call-counter',
    difficulty: 'Medium',
    category: 'functions-recursion',
    linkedTopicId: 'fn-local-scope',
    xpReward: 65,
    title: {
      en: 'Closure Counter Factory',
      bn: 'ক্লোজার স্টেপ কাউন্টার',
    },
    description: {
      en: 'Write a function simulateCounters(start, step, ops) where ops is an array of "inc", "dec", or "reset". Using closure state initialized at start, return an array of values produced after each operation.',
      bn: 'simulateCounters(start, step, ops) ফাংশন লিখুন যেখানে ops হলো "inc", "dec", বা "reset" কমান্ডের অ্যারে। start মান দিয়ে ক্লোজার স্টেট শুরু করে প্রতিটি অপারেশনের পর মানগুলোর অ্যারে রিটার্ন করুন।',
    },
    constraints: {
      en: ['ops contains only "inc", "dec", or "reset".'],
      bn: ['ops-এ শুধু "inc", "dec", বা "reset" থাকবে।'],
    },
    functionName: 'simulateCounters',
    starterCode: `function simulateCounters(start, step, ops) {
  // Maintain closure counter state across ops
  
}`,
    examples: [
      {
        inputDisplay: 'simulateCounters(10, 2, ["inc", "inc", "dec", "reset"])',
        outputDisplay: '[12, 14, 12, 10]',
        explanation: {
          en: '10 -> 12 -> 14 -> 12 -> reset to 10.',
          bn: '১০ -> ১২ -> ১৪ -> ১২ -> রিসেট ১০।',
        },
      },
      {
        inputDisplay: 'simulateCounters(0, 5, ["dec"])',
        outputDisplay: '[-5]',
        explanation: {
          en: '0 - 5 = -5.',
          bn: '০ - ৫ = -৫।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Sequence of ops', bn: 'ধারাবাহিক অপারেশন' }, args: [10, 2, ['inc', 'inc', 'dec', 'reset']], expected: [12, 14, 12, 10] },
      { id: 'v2', label: { en: 'Decrement', bn: 'বিয়োগ' }, args: [0, 5, ['dec']], expected: [-5] },
    ],
    hiddenTests: [
      { id: 'h1', args: [5, 1, []], expected: [] },
      { id: 'h2', args: [3, 3, ['reset', 'inc']], expected: [3, 6] },
    ],
    hints: {
      en: [
        'Build an inner createCounter(start, step) closure returning { inc, dec, reset }, then map ops.',
      ],
      bn: [
        'ভেতরে একটি ক্লোজার ফাংশন তৈরি করে ops অনুযায়ী কল করুন।',
      ],
    },
    solution: {
      code: `function simulateCounters(start, step, ops) {
  let count = start;
  const actions = {
    inc: () => { count += step; return count; },
    dec: () => { count -= step; return count; },
    reset: () => { count = start; return count; },
  };
  return ops.map((op) => actions[op]());
}`,
      explanation: {
        en: 'Inner action methods close over count, start, and step cleanly.',
        bn: 'ভেতরের ফাংশনগুলো ক্লোজারের মাধ্যমে count, start ও step মনে রাখে।',
      },
      timeComplexity: 'O(ops.length)',
      spaceComplexity: 'O(ops.length)',
    },
  },
  {
    id: 'validate-email-simple',
    difficulty: 'Medium',
    category: 'debugging-algorithms',
    linkedTopicId: 'err-problem-solving',
    xpReward: 65,
    title: {
      en: 'Basic Email Format Validator',
      bn: 'ইমেইল ফরম্যাট যাচাই',
    },
    description: {
      en: 'Write a function isValidEmail(email) that returns true if email has no spaces, exactly one "@", a non-empty local part before "@", and a domain after "@" containing at least one "." with non-empty segments around it.',
      bn: 'isValidEmail(email) ফাংশন লিখুন: স্পেস না থাকলে, ঠিক একটি "@" থাকলে, "@" এর আগে ও পরে খালি না থাকলে এবং ডোমেইনে অন্তত একটি "." (দুপাশে অক্ষরসহ) থাকলে true রিটার্ন করবে।',
    },
    constraints: {
      en: ['email is a string.'],
      bn: ['email একটি স্ট্রিং।'],
    },
    functionName: 'isValidEmail',
    starterCode: `function isValidEmail(email) {
  // Validate local@domain.tld rules
  
}`,
    examples: [
      {
        inputDisplay: 'isValidEmail("learner@jsquest.dev")',
        outputDisplay: 'true',
        explanation: {
          en: 'Valid local part and dotted domain.',
          bn: 'সঠিক ইউজার ও ডটযুক্ত ডোমেইন রয়েছে।',
        },
      },
      {
        inputDisplay: 'isValidEmail("bad@.com")',
        outputDisplay: 'false',
        explanation: {
          en: 'Domain part before "." is empty.',
          bn: 'ডোমেইনের "." এর আগে কিছু নেই।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Valid email', bn: 'বৈধ ইমেইল' }, args: ['learner@jsquest.dev'], expected: true },
      { id: 'v2', label: { en: 'Leading dot domain', bn: 'ত্রুটিপূর্ণ ডোমেইন' }, args: ['bad@.com'], expected: false },
    ],
    hiddenTests: [
      { id: 'h1', args: ['a@b@c.com'], expected: false },
      { id: 'h2', args: ['user name@site.com'], expected: false },
      { id: 'h3', args: ['user@domain.'], expected: false },
      { id: 'h4', args: ['hasan@sub.domain.org'], expected: true },
    ],
    hints: {
      en: [
        'Reject spaces first, split on "@", verify parts.length === 2, then check domain.split(".").',
      ],
      bn: [
        'প্রথমে স্পেস বাদ দিন, "@" দিয়ে ২ ভাগ করুন এবং ডোমেইন "." দিয়ে ভাগ করে খালি অংশ আছে কিনা দেখুন।',
      ],
    },
    solution: {
      code: `function isValidEmail(email) {
  if (typeof email !== 'string' || /\\s/.test(email)) return false;
  const parts = email.split('@');
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (!local || !domain || !domain.includes('.')) return false;
  const labels = domain.split('.');
  return labels.every((lbl) => lbl.length > 0);
}`,
      explanation: {
        en: 'Validates structural invariants step-by-step without brittle regex backtracking.',
        bn: 'ধাপে ধাপে সব অংশ যাচাই করে নির্ভরযোগ্যভাবে ইমেইল পরীক্ষা করা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
];
