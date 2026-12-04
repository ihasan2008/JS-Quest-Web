export const EXTRA_HARD_PROBLEMS = [
  // ============================
  // HARD (+13 => Total 16)
  // ============================
  {
    id: 'max-subarray-kadane',
    difficulty: 'Hard',
    category: 'arrays',
    linkedTopicId: 'err-problem-solving',
    xpReward: 95,
    title: {
      en: 'Maximum Subarray Sum (Kadane)',
      bn: 'সর্বোচ্চ সাব-অ্যারে যোগফল (Kadane)',
    },
    description: {
      en: 'Write a function maxSubarraySum(nums) that returns the largest sum of any non-empty contiguous subarray in nums. Return 0 if nums is empty.',
      bn: 'maxSubarraySum(nums) ফাংশন লিখুন যা nums অ্যারের যেকোনো অখালি ধারাবাহিক সাব-অ্যারের সর্বোচ্চ যোগফল রিটার্ন করবে। খালি হলে ০ রিটার্ন করুন।',
    },
    constraints: {
      en: ['nums may contain negative and positive numbers.'],
      bn: ['nums-এ ঋণাত্মক ও ধনাত্মক উভয় সংখ্যাই থাকতে পারে।'],
    },
    functionName: 'maxSubarraySum',
    starterCode: `function maxSubarraySum(nums) {
  // Implement Kadane's algorithm in O(n)
  
}`,
    examples: [
      {
        inputDisplay: 'maxSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4])',
        outputDisplay: '6',
        explanation: {
          en: 'Contiguous subarray [4, -1, 2, 1] has the maximum sum 6.',
          bn: '[4, -1, 2, 1] সাব-অ্যারের যোগফল সর্বোচ্চ ৬।',
        },
      },
      {
        inputDisplay: 'maxSubarraySum([-5, -2, -9])',
        outputDisplay: '-2',
        explanation: {
          en: 'Must pick at least one element: -2.',
          bn: 'অন্তত একটি উপাদান নিতে হবে, তাই -২।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Classic Kadane', bn: 'ক্লাসিক ক্যাডেন' }, args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6 },
      { id: 'v2', label: { en: 'All negative', bn: 'সব ঋণাত্মক' }, args: [[-5, -2, -9]], expected: -2 },
    ],
    hiddenTests: [
      { id: 'h1', args: [[]], expected: 0 },
      { id: 'h2', args: [[5, 4, -1, 7, 8]], expected: 23 },
      { id: 'h3', args: [[-1]], expected: -1 },
    ],
    hints: {
      en: [
        'At each element x, currentSum = Math.max(x, currentSum + x).',
      ],
      bn: [
        'প্রতি ধাপে currentSum = Math.max(x, currentSum + x) এবং best = Math.max(best, currentSum) রাখুন।',
      ],
    },
    solution: {
      code: `function maxSubarraySum(nums) {
  if (nums.length === 0) return 0;
  let current = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i += 1) {
    current = Math.max(nums[i], current + nums[i]);
    best = Math.max(best, current);
  }
  return best;
}`,
      explanation: {
        en: "Kadane's dynamic programming step decides in O(1) whether to extend or restart the subarray.",
        bn: 'ক্যাডেনের অ্যালগরিদম O(n) সময়ে চলমান সাব-অ্যারে বাড়ানো বা নতুন করে শুরু করার সিদ্ধান্ত নেয়।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'product-except-self',
    difficulty: 'Hard',
    category: 'arrays',
    linkedTopicId: 'arr-iteration',
    xpReward: 95,
    title: {
      en: 'Product of Array Except Self',
      bn: 'নিজেকে বাদে বাকি উপাদানের গুণফল',
    },
    description: {
      en: 'Write a function productExceptSelf(nums) WITHOUT using division (/) that returns an array where answer[i] equals the product of all elements of nums except nums[i].',
      bn: 'productExceptSelf(nums) ফাংশন লিখুন (ভাগ `/` অপারেটর ছাড়া) যেখানে প্রতিটি ইনডেক্সে nums[i] বাদে বাকি সব সংখ্যার গুণফল থাকবে।',
    },
    constraints: {
      en: ['nums may contain zeros; normalize -0 to 0.'],
      bn: ['nums-এ শূন্য থাকতে পারে; -০ কে ০ হিসেবে দেখাতে হবে।'],
    },
    functionName: 'productExceptSelf',
    starterCode: `function productExceptSelf(nums) {
  // Use prefix and suffix products without division
  
}`,
    examples: [
      {
        inputDisplay: 'productExceptSelf([1, 2, 3, 4])',
        outputDisplay: '[24, 12, 8, 6]',
        explanation: {
          en: '[2*3*4, 1*3*4, 1*2*4, 1*2*3].',
          bn: '[২*৩*৪, ১*৩*৪, ১*২*৪, ১*২*৩]।',
        },
      },
      {
        inputDisplay: 'productExceptSelf([-1, 1, 0, -3, 3])',
        outputDisplay: '[0, 0, 9, 0, 0]',
        explanation: {
          en: 'Only index 2 (where 0 sits) has non-zero product 9.',
          bn: 'শুধু ০-এর অবস্থানে গুণফল ৯, বাকিগুলো ০।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'No zeros', bn: 'শূন্য ছাড়া' }, args: [[1, 2, 3, 4]], expected: [24, 12, 8, 6] },
      { id: 'v2', label: { en: 'Contains zero', bn: 'শূন্যসহ' }, args: [[-1, 1, 0, -3, 3]], expected: [0, 0, 9, 0, 0] },
    ],
    hiddenTests: [
      { id: 'h1', args: [[0, 0, 5]], expected: [0, 0, 0] },
      { id: 'h2', args: [[2, 5]], expected: [5, 2] },
    ],
    hints: {
      en: [
        'First pass stores prefix products left-to-right; second pass multiplies by running suffix product right-to-left.',
      ],
      bn: [
        'প্রথম পাসে বামের গুণফল রাখুন, দ্বিতীয় পাসে ডান থেকে সুফিক্স গুণফল গুণ করুন।',
      ],
    },
    solution: {
      code: `function productExceptSelf(nums) {
  const n = nums.length;
  const out = new Array(n).fill(1);
  let prefix = 1;
  for (let i = 0; i < n; i += 1) {
    out[i] = prefix;
    prefix *= nums[i];
  }
  let suffix = 1;
  for (let i = n - 1; i >= 0; i -= 1) {
    const val = out[i] * suffix;
    out[i] = val === 0 ? 0 : val;
    suffix *= nums[i];
  }
  return out;
}`,
      explanation: {
        en: 'Prefix and suffix passes compute every position in O(n) time without division.',
        bn: 'প্রিফিক্স ও সাফিক্স পাসে ভাগ ছাড়াই O(n) সময়ে সমাধান হয়।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1) extra',
    },
  },
  {
    id: 'group-anagrams',
    difficulty: 'Hard',
    category: 'strings',
    linkedTopicId: 'obj-key-value',
    xpReward: 95,
    title: {
      en: 'Group Anagrams Together',
      bn: 'অ্যানাগ্রাম শব্দ গুচ্ছবদ্ধ করা',
    },
    description: {
      en: 'Write a function groupAnagrams(words) that groups strings that are anagrams of each other. Preserve the order of first appearance of each group and within each group.',
      bn: 'groupAnagrams(words) ফাংশন লিখুন যা একে অপরের অ্যানাগ্রাম শব্দগুলোকে আলাদা অ্যারেতে গুচ্ছবদ্ধ করে রিটার্ন করবে।',
    },
    constraints: {
      en: ['words contains lowercase ASCII strings.'],
      bn: ['words-এ ছোট হাতের ইংরেজি শব্দ রয়েছে।'],
    },
    functionName: 'groupAnagrams',
    starterCode: `function groupAnagrams(words) {
  // Key each word by its sorted characters inside a Map
  
}`,
    examples: [
      {
        inputDisplay: 'groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])',
        outputDisplay: '[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]',
        explanation: {
          en: 'eat/tea/ate share sorted signature "aet".',
          bn: 'eat/tea/ate-এর সর্টেড রূপ "aet" হওয়ায় একই গ্রুপে।',
        },
      },
      {
        inputDisplay: 'groupAnagrams([])',
        outputDisplay: '[]',
        explanation: {
          en: 'Empty list returns [].',
          bn: 'খালি তালিকায় []।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Mixed groups', bn: 'একাধিক গ্রুপ' }, args: [['eat', 'tea', 'tan', 'ate', 'nat', 'bat']], expected: [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']] },
      { id: 'v2', label: { en: 'Empty list', bn: 'খালি তালিকা' }, args: [[]], expected: [] },
    ],
    hiddenTests: [
      { id: 'h1', args: [['a']], expected: [['a']] },
      { id: 'h2', args: [['ab', 'ba', 'cd']], expected: [['ab', 'ba'], ['cd']] },
    ],
    hints: {
      en: [
        'Use word.split("").sort().join("") as the canonical Map key.',
      ],
      bn: [
        'প্রতিটি শব্দের অক্ষরগুলো সর্ট করে Map-এর কী হিসেবে ব্যবহার করুন।',
      ],
    },
    solution: {
      code: `function groupAnagrams(words) {
  const groups = new Map();
  for (const w of words) {
    const key = w.split('').sort().join('');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(w);
  }
  return Array.from(groups.values());
}`,
      explanation: {
        en: 'Canonical sorted signature groups anagrams cleanly while Map preserves insertion order.',
        bn: 'সর্ট করা স্বাক্ষর ব্যবহার করে Map-এর মাধ্যমে শব্দের ক্রম বজায় রেখে গুচ্ছ তৈরি করা হয়েছে।',
      },
      timeComplexity: 'O(n * k log k)',
      spaceComplexity: 'O(n * k)',
    },
  },
  {
    id: 'top-k-frequent-items',
    difficulty: 'Hard',
    category: 'objects-maps',
    linkedTopicId: 'obj-iteration',
    xpReward: 95,
    title: {
      en: 'Top K Frequent Elements',
      bn: 'সর্বাধিক ব্যবহৃত K-টি উপাদান',
    },
    description: {
      en: 'Write a function topKFrequent(nums, k) that returns the k most frequent numbers sorted by frequency descending (tie-break by smaller number ascending). If k <= 0, return [].',
      bn: 'topKFrequent(nums, k) ফাংশন লিখুন যা সবচেয়ে বেশিবার আসা k-টি সংখ্যা সর্বাধিক পুনরাবৃত্তির ক্রমে (সমান হলে ছোট সংখ্যা আগে) রিটার্ন করবে।',
    },
    constraints: {
      en: ['k <= unique elements when k > 0.'],
      bn: ['k > 0 হলে স্বতন্ত্র উপাদানের সংখ্যার সমান বা কম।'],
    },
    functionName: 'topKFrequent',
    starterCode: `function topKFrequent(nums, k) {
  // Count frequencies with Map, sort entries, take first k
  
}`,
    examples: [
      {
        inputDisplay: 'topKFrequent([1, 1, 1, 2, 2, 3], 2)',
        outputDisplay: '[1, 2]',
        explanation: {
          en: '1 appears 3 times, 2 appears 2 times.',
          bn: '১ এসেছে ৩ বার, ২ এসেছে ২ বার।',
        },
      },
      {
        inputDisplay: 'topKFrequent([4, 2, 4, 2, 1], 2)',
        outputDisplay: '[2, 4]',
        explanation: {
          en: 'Both 2 and 4 appear twice; tie-break puts smaller number 2 first.',
          bn: '২ ও ৪ সমান সংখ্যকবার আসায় ছোট সংখ্যা ২ আগে এসেছে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Top 2 frequent', bn: 'শীর্ষ ২ সংখ্যা' }, args: [[1, 1, 1, 2, 2, 3], 2], expected: [1, 2] },
      { id: 'v2', label: { en: 'Tie-break order', bn: 'সমান ফ্রিকোয়েন্সিতে ক্রম' }, args: [[4, 2, 4, 2, 1], 2], expected: [2, 4] },
    ],
    hiddenTests: [
      { id: 'h1', args: [[5], 1], expected: [5] },
      { id: 'h2', args: [[1, 2, 3], 0], expected: [] },
    ],
    hints: {
      en: [
        'Sort Map entries with (b[1] - a[1]) || (a[0] - b[0]).',
      ],
      bn: [
        'Map এন্ট্রিগুলো (b[1] - a[1]) || (a[0] - b[0]) নিয়মে সর্ট করুন।',
      ],
    },
    solution: {
      code: `function topKFrequent(nums, k) {
  if (k <= 0) return [];
  const freq = new Map();
  for (const n of nums) {
    freq.set(n, (freq.get(n) || 0) + 1);
  }
  return Array.from(freq.entries())
    .sort((a, b) => (b[1] - a[1]) || (a[0] - b[0]))
    .slice(0, k)
    .map((entry) => entry[0]);
}`,
      explanation: {
        en: 'Counts with Map and sorts distinct keys deterministically.',
        bn: 'Map-এ ফ্রিকোয়েন্সি গুনে সর্ট করে শীর্ষ k-টি মান নেওয়া হয়েছে।',
      },
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'spiral-matrix-order',
    difficulty: 'Hard',
    category: 'arrays',
    linkedTopicId: 'arr-multidimensional',
    xpReward: 95,
    title: {
      en: 'Spiral Matrix Traversal',
      bn: 'স্পাইরাল ম্যাট্রিক্স ট্রাভার্সাল',
    },
    description: {
      en: 'Write a function spiralOrder(matrix) that returns all elements of an M x N 2D matrix in clockwise spiral order starting from top-left.',
      bn: 'spiralOrder(matrix) ফাংশন লিখুন যা একটি M x N ম্যাট্রিক্সের সব উপাদান ঘড়ির কাঁটার দিকে স্পাইরাল (প্যাঁচানো) ক্রমে এক-মাত্রিক অ্যারেতে রিটার্ন করবে।',
    },
    constraints: {
      en: ['matrix may be rectangular or empty.'],
      bn: ['ম্যাট্রিক্সটি আয়তাকার বা খালি হতে পারে।'],
    },
    functionName: 'spiralOrder',
    starterCode: `function spiralOrder(matrix) {
  // Maintain top, bottom, left, right boundaries
  
}`,
    examples: [
      {
        inputDisplay: 'spiralOrder([[1,2,3],[4,5,6],[7,8,9]])',
        outputDisplay: '[1, 2, 3, 6, 9, 8, 7, 4, 5]',
        explanation: {
          en: 'Traces outer ring clockwise then center 5.',
          bn: 'বাইরের সীমানা ঘুরে কেন্দ্রের ৫ পর্যন্ত গেছে।',
        },
      },
      {
        inputDisplay: 'spiralOrder([[1,2,3,4]])',
        outputDisplay: '[1, 2, 3, 4]',
        explanation: {
          en: 'Single row reads left-to-right.',
          bn: 'একটি সারি বাম থেকে ডানে পড়া হয়।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: '3x3 matrix', bn: '৩x৩ ম্যাট্রিক্স' }, args: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [1, 2, 3, 6, 9, 8, 7, 4, 5] },
      { id: 'v2', label: { en: 'Single row', bn: 'একটি সারি' }, args: [[[1, 2, 3, 4]]], expected: [1, 2, 3, 4] },
    ],
    hiddenTests: [
      { id: 'h1', args: [[]], expected: [] },
      { id: 'h2', args: [[[1], [2], [3]]], expected: [1, 2, 3] },
      { id: 'h3', args: [[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]], expected: [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7] },
    ],
    hints: {
      en: [
        'Check top <= bottom before traversing left across bottom, and left <= right before traversing up left.',
      ],
      bn: [
        'নিচের সারি ও বামের কলাম ট্রাভার্সের আগে top <= bottom এবং left <= right যাচাই করতে ভুলবেন না।',
      ],
    },
    solution: {
      code: `function spiralOrder(matrix) {
  if (!matrix.length || !matrix[0].length) return [];
  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;
  const out = [];
  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c += 1) out.push(matrix[top][c]);
    top += 1;
    for (let r = top; r <= bottom; r += 1) out.push(matrix[r][right]);
    right -= 1;
    if (top <= bottom) {
      for (let c = right; c >= left; c -= 1) out.push(matrix[bottom][c]);
      bottom -= 1;
    }
    if (left <= right) {
      for (let r = bottom; r >= top; r -= 1) out.push(matrix[r][left]);
      left += 1;
    }
  }
  return out;
}`,
      explanation: {
        en: 'Shrinking four boundaries visits every cell exactly once in O(M * N).',
        bn: 'চারটি সীমানা সংকুচিত করে প্রতিটি ঘর ঠিক একবার করে দেখা হয়েছে।',
      },
      timeComplexity: 'O(M * N)',
      spaceComplexity: 'O(M * N)',
    },
  },
  {
    id: 'deep-equal-objects',
    difficulty: 'Hard',
    category: 'functions-recursion',
    linkedTopicId: 'fn-recursive-case',
    xpReward: 95,
    title: {
      en: 'Deep Equality Checker',
      bn: 'অবজেক্ট ও অ্যারে ডিপ ইকুয়ালিটি',
    },
    description: {
      en: 'Write a function deepEqual(a, b) that checks structural equality between two values (primitives, arrays, nested plain objects, null) without JSON.stringify.',
      bn: 'deepEqual(a, b) ফাংশন লিখুন যা JSON.stringify ছাড়াই দুটি মানের (প্রিমিটিভ, অ্যারে, নেস্টেড অবজেক্ট, null) কাঠামোগত সমতা যাচাই করবে।',
    },
    constraints: {
      en: ['Object key order should NOT affect equality.'],
      bn: ['অবজেক্টের কী-এর ক্রম ভিন্ন হলেও প্রপার্টি সমান হলে true হবে।'],
    },
    functionName: 'deepEqual',
    starterCode: `function deepEqual(a, b) {
  // Recursively check primitives, arrays, and object keys
  
}`,
    examples: [
      {
        inputDisplay: 'deepEqual({ a: 1, b: [2, 3] }, { b: [2, 3], a: 1 })',
        outputDisplay: 'true',
        explanation: {
          en: 'Same keys and nested values regardless of key order.',
          bn: 'কী-এর ক্রম আলাদা হলেও মান ও গঠন একই।',
        },
      },
      {
        inputDisplay: 'deepEqual([1, 2], { 0: 1, 1: 2 })',
        outputDisplay: 'false',
        explanation: {
          en: 'An array is not structurally equal to a plain object.',
          bn: 'অ্যারে ও সাধারণ অবজেক্ট সমান নয়।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Reordered keys', bn: 'ভিন্ন ক্রমের কী' }, args: [{ a: 1, b: [2, 3] }, { b: [2, 3], a: 1 }], expected: true },
      { id: 'v2', label: { en: 'Array vs object', bn: 'অ্যারে বনাম অবজেক্ট' }, args: [[1, 2], { 0: 1, 1: 2 }], expected: false },
    ],
    hiddenTests: [
      { id: 'h1', args: [null, {}], expected: false },
      { id: 'h2', args: [{ x: { y: true } }, { x: { y: false } }], expected: false },
      { id: 'h3', args: [42, 42], expected: true },
    ],
    hints: {
      en: [
        'Use Object.is(a, b) first, then guard null and typeof !== "object", then check Array.isArray(a) === Array.isArray(b).',
      ],
      bn: [
        'Object.is দিয়ে শুরু করুন, তারপর null ও Array.isArray যাচাই করে Object.keys তুলনা করুন।',
      ],
    },
    solution: {
      code: `function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i += 1) {
      if (!deepEqual(a[i], b[i])) return false;
    }
    return true;
  }
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  for (const key of keysA) {
    if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
    if (!deepEqual(a[key], b[key])) return false;
  }
  return true;
}`,
      explanation: {
        en: 'Handles key-order independence, arrays vs objects, and nested structures cleanly.',
        bn: 'কী-এর ক্রম, অ্যারে বনাম অবজেক্ট পার্থক্য এবং নেস্টেড কাঠামো সঠিকভাবে তুলনা করে।',
      },
      timeComplexity: 'O(nodes)',
      spaceComplexity: 'O(depth)',
    },
  },
  {
    id: 'container-most-water',
    difficulty: 'Hard',
    category: 'arrays',
    linkedTopicId: 'cf-while',
    xpReward: 95,
    title: {
      en: 'Container With Most Water',
      bn: 'সর্বোচ্চ পানি ধারণক্ষমতার পাত্র',
    },
    description: {
      en: 'Given an array heights of non-negative integers where each represents a vertical line at index i, write maxWaterArea(heights) to find the maximum area of water formed between two lines.',
      bn: 'maxWaterArea(heights) ফাংশন লিখুন যেখানে প্রতিটি উচ্চতা একটি উল্লম্ব রেখা নির্দেশ করে; দুটি রেখার মধ্যে সর্বোচ্চ কত ক্ষেত্রফলের পানি ধরে রাখা যাবে তা রিটার্ন করুন।',
    },
    constraints: {
      en: ['heights length >= 0.'],
      bn: ['heights-এর দৈর্ঘ্য >= 0।'],
    },
    functionName: 'maxWaterArea',
    starterCode: `function maxWaterArea(heights) {
  // Use two pointers starting at 0 and heights.length - 1
  
}`,
    examples: [
      {
        inputDisplay: 'maxWaterArea([1, 8, 6, 2, 5, 4, 8, 3, 7])',
        outputDisplay: '49',
        explanation: {
          en: 'Lines at index 1 (height 8) and index 8 (height 7): min(8,7)*(8-1) = 49.',
          bn: 'ইনডেক্স ১ ও ৮-এর মধ্যে ক্ষেত্রফল ৭ * ৭ = ৪৯।',
        },
      },
      {
        inputDisplay: 'maxWaterArea([1, 1])',
        outputDisplay: '1',
        explanation: {
          en: 'min(1,1) * 1 = 1.',
          bn: '১ * ১ = ১।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Standard heights', bn: 'সাধারণ উচ্চতা' }, args: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], expected: 49 },
      { id: 'v2', label: { en: 'Two lines', bn: 'দুটি রেখা' }, args: [[1, 1]], expected: 1 },
    ],
    hiddenTests: [
      { id: 'h1', args: [[5]], expected: 0 },
      { id: 'h2', args: [[4, 3, 2, 1, 4]], expected: 16 },
    ],
    hints: {
      en: [
        'Move the pointer pointing to the shorter line inward at each step.',
      ],
      bn: [
        'দুটি পয়েন্টারের মধ্যে যেটির উচ্চতা কম, প্রতি ধাপে সেটিকে ভেতরের দিকে সরান।',
      ],
    },
    solution: {
      code: `function maxWaterArea(heights) {
  let left = 0;
  let right = heights.length - 1;
  let best = 0;
  while (left < right) {
    const h = Math.min(heights[left], heights[right]);
    best = Math.max(best, h * (right - left));
    if (heights[left] < heights[right]) left += 1;
    else right -= 1;
  }
  return best;
}`,
      explanation: {
        en: 'Greedy two-pointer shrink finds the optimal container in O(n) time.',
        bn: 'টু-পয়েন্টার কৌশলে O(n) সময়ে সর্বোচ্চ ধারণক্ষমতা পাওয়া যায়।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'longest-common-prefix',
    difficulty: 'Hard',
    category: 'strings',
    linkedTopicId: 'cf-for',
    xpReward: 95,
    title: {
      en: 'Longest Common Prefix',
      bn: 'দীর্ঘতম সাধারণ প্রিফিক্স',
    },
    description: {
      en: 'Write a function longestCommonPrefix(strs) that returns the longest prefix string shared by all strings in strs, or "" if none exists.',
      bn: 'longestCommonPrefix(strs) ফাংশন লিখুন যা strs অ্যারের সব স্ট্রিংয়ের শুরুতে থাকা দীর্ঘতম সাধারণ অংশটি (prefix) রিটার্ন করবে, না থাকলে ""।',
    },
    constraints: {
      en: ['strs is an array of strings.'],
      bn: ['strs স্ট্রিংয়ের একটি অ্যারে।'],
    },
    functionName: 'longestCommonPrefix',
    starterCode: `function longestCommonPrefix(strs) {
  // Compare characters across all strings
  
}`,
    examples: [
      {
        inputDisplay: 'longestCommonPrefix(["flower", "flow", "flight"])',
        outputDisplay: '"fl"',
        explanation: {
          en: 'All three begin with "fl".',
          bn: 'তিনটিই "fl" দিয়ে শুরু হয়েছে।',
        },
      },
      {
        inputDisplay: 'longestCommonPrefix(["dog", "racecar", "car"])',
        outputDisplay: '""',
        explanation: {
          en: 'No common prefix.',
          bn: 'কোনো সাধারণ প্রিফিক্স নেই।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Shared "fl"', bn: 'সাধারণ "fl"' }, args: [['flower', 'flow', 'flight']], expected: 'fl' },
      { id: 'v2', label: { en: 'No common prefix', bn: 'মিল নেই' }, args: [['dog', 'racecar', 'car']], expected: '' },
    ],
    hiddenTests: [
      { id: 'h1', args: [[]], expected: '' },
      { id: 'h2', args: [['single']], expected: 'single' },
      { id: 'h3', args: [['prefix', 'pre', 'prevent']], expected: 'pre' },
    ],
    hints: {
      en: [
        'Start with prefix = strs[0] and shorten it while !strs[i].startsWith(prefix).',
      ],
      bn: [
        'প্রথম স্ট্রিংকে prefix ধরে পরের স্ট্রিংগুলো startsWith না মেলা পর্যন্ত শেষ অক্ষর কমান।',
      ],
    },
    solution: {
      code: `function longestCommonPrefix(strs) {
  if (strs.length === 0) return '';
  let prefix = strs[0];
  for (let i = 1; i < strs.length; i += 1) {
    while (!strs[i].startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
      if (!prefix) return '';
    }
  }
  return prefix;
}`,
      explanation: {
        en: 'Horizontal prefix shrinking stops early as soon as prefix becomes empty.',
        bn: 'অনুভূমিকভাবে প্রিফিক্স ছোট করতে করতে খালি হলেই থেমে যায়।',
      },
      timeComplexity: 'O(total chars)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'three-sum-zero',
    difficulty: 'Hard',
    category: 'arrays',
    linkedTopicId: 'err-problem-solving',
    xpReward: 95,
    title: {
      en: 'Three Sum Triplets',
      bn: 'তিনটি সংখ্যার যোগফল শূন্য (3Sum)',
    },
    description: {
      en: 'Write a function threeSum(nums) that returns all unique sorted triplets [a, b, c] from nums such that a + b + c === 0, ordered lexicographically without duplicate triplets.',
      bn: 'threeSum(nums) ফাংশন লিখুন যা nums থেকে এমন সব অনন্য সর্টেড ত্রয়ী [a, b, c] রিটার্ন করবে যাদের যোগফল ০।',
    },
    constraints: {
      en: ['Do not mutate nums.'],
      bn: ['মূল অ্যারে nums পরিবর্তন করা যাবে না।'],
    },
    functionName: 'threeSum',
    starterCode: `function threeSum(nums) {
  // Sort a copy and use two pointers with duplicate skipping
  
}`,
    examples: [
      {
        inputDisplay: 'threeSum([-1, 0, 1, 2, -1, -4])',
        outputDisplay: '[[-1, -1, 2], [-1, 0, 1]]',
        explanation: {
          en: 'Two unique triplets sum to 0.',
          bn: 'দুটি অনন্য ত্রয়ীর যোগফল ০।',
        },
      },
      {
        inputDisplay: 'threeSum([0, 1, 1])',
        outputDisplay: '[]',
        explanation: {
          en: 'No triplet sums to 0.',
          bn: 'কোনো ত্রয়ীর যোগফল ০ নয়।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Two triplets', bn: 'দুটি ত্রয়ী' }, args: [[-1, 0, 1, 2, -1, -4]], expected: [[-1, -1, 2], [-1, 0, 1]] },
      { id: 'v2', label: { en: 'No solution', bn: 'সমাধান নেই' }, args: [[0, 1, 1]], expected: [] },
    ],
    hiddenTests: [
      { id: 'h1', args: [[0, 0, 0, 0]], expected: [[0, 0, 0]] },
      { id: 'h2', args: [[]], expected: [] },
    ],
    hints: {
      en: [
        'Sort a copy ascending, fix index i, and run two pointers left = i + 1, right = n - 1 while skipping duplicate values.',
      ],
      bn: [
        'কপি অ্যারে সর্ট করে একটি সংখ্যা স্থির রেখে বাকি দুটি টু-পয়েন্টার দিয়ে খুঁজুন ও ডুপ্লিকেট এড়ান।',
      ],
    },
    solution: {
      code: `function threeSum(nums) {
  const arr = [...nums].sort((a, b) => a - b);
  const res = [];
  for (let i = 0; i < arr.length - 2; i += 1) {
    if (i > 0 && arr[i] === arr[i - 1]) continue;
    let left = i + 1;
    let right = arr.length - 1;
    while (left < right) {
      const sum = arr[i] + arr[left] + arr[right];
      if (sum === 0) {
        res.push([arr[i], arr[left], arr[right]]);
        while (left < right && arr[left] === arr[left + 1]) left += 1;
        while (left < right && arr[right] === arr[right - 1]) right -= 1;
        left += 1;
        right -= 1;
      } else if (sum < 0) {
        left += 1;
      } else {
        right -= 1;
      }
    }
  }
  return res;
}`,
      explanation: {
        en: 'Sorting + two-pointer sweep reduces O(n^3) brute force to O(n^2) with exact deduplication.',
        bn: 'সর্টিং ও টু-পয়েন্টার ব্যবহার করে O(n^2) সময়ে ডুপ্লিকেটমুক্ত সমাধান করা হয়েছে।',
      },
      timeComplexity: 'O(n^2)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'binary-tree-paths-dfs',
    difficulty: 'Hard',
    category: 'functions-recursion',
    linkedTopicId: 'fn-advanced',
    xpReward: 95,
    title: {
      en: 'Permutations of Unique Numbers',
      bn: 'সব সম্ভাব্য বিন্যাস (Permutations)',
    },
    description: {
      en: 'Write a function permute(nums) that returns all possible permutations of an array of distinct integers using backtracking (in standard DFS order).',
      bn: 'permute(nums) ফাংশন লিখুন যা স্বতন্ত্র পূর্ণসংখ্যার অ্যারের সব সম্ভাব্য বিন্যাস (permutations) ব্যাকট্র্যাকিং ব্যবহার করে রিটার্ন করবে।',
    },
    constraints: {
      en: ['0 <= nums.length <= 6; all elements are distinct.'],
      bn: ['০ <= দৈর্ঘ্য <= ৬; সব উপাদান স্বতন্ত্র।'],
    },
    functionName: 'permute',
    starterCode: `function permute(nums) {
  // Use backtracking with a used boolean array
  
}`,
    examples: [
      {
        inputDisplay: 'permute([1, 2, 3])',
        outputDisplay: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]',
        explanation: {
          en: 'All 3! = 6 permutations in DFS order.',
          bn: '৩! = ৬টি বিন্যাস DFS ক্রমে।',
        },
      },
      {
        inputDisplay: 'permute([0, 1])',
        outputDisplay: '[[0, 1], [1, 0]]',
        explanation: {
          en: '2! = 2 permutations.',
          bn: '২টি বিন্যাস।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Three elements', bn: '৩টি উপাদান' }, args: [[1, 2, 3]], expected: [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]] },
      { id: 'v2', label: { en: 'Two elements', bn: '২টি উপাদান' }, args: [[0, 1]], expected: [[0, 1], [1, 0]] },
    ],
    hiddenTests: [
      { id: 'h1', args: [[7]], expected: [[7]] },
      { id: 'h2', args: [[]], expected: [[]] },
    ],
    hints: {
      en: [
        'Maintain current path and a used[] array; when path.length === nums.length, push [...path].',
      ],
      bn: [
        'ব্যাকট্র্যাকিংয়ে current পথ ও used অ্যারে ব্যবহার করুন, পথের দৈর্ঘ্য সমান হলে কপি সেভ করুন।',
      ],
    },
    solution: {
      code: `function permute(nums) {
  const results = [];
  const used = new Array(nums.length).fill(false);
  const path = [];
  function backtrack() {
    if (path.length === nums.length) {
      results.push([...path]);
      return;
    }
    for (let i = 0; i < nums.length; i += 1) {
      if (used[i]) continue;
      used[i] = true;
      path.push(nums[i]);
      backtrack();
      path.pop();
      used[i] = false;
    }
  }
  backtrack();
  return results;
}`,
      explanation: {
        en: 'Backtracking explores every decision branch and cleans up state on return.',
        bn: 'ব্যাকট্র্যাকিংয়ের মাধ্যমে প্রতিটি শাখা ঘুরে এসে স্টেট পুনরুদ্ধার করা হয়েছে।',
      },
      timeComplexity: 'O(n * n!)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'valid-sudoku-rows-cols',
    difficulty: 'Hard',
    category: 'debugging-algorithms',
    linkedTopicId: 'arr-multidimensional',
    xpReward: 95,
    title: {
      en: 'Row & Column Uniqueness Grid Check',
      bn: 'লাতিন বর্গ (Latin Square) যাচাই',
    },
    description: {
      en: 'Write a function isLatinSquare(matrix) that returns true if an N x N matrix has every row and every column containing each integer from 1 to N exactly once (return false if empty or non-square).',
      bn: 'isLatinSquare(matrix) ফাংশন লিখুন যা N x N ম্যাট্রিক্সের প্রতিটি সারি ও প্রতিটি কলামে ১ থেকে N পর্যন্ত সব পূর্ণসংখ্যা ঠিক একবার করে থাকলে true রিটার্ন করবে।',
    },
    constraints: {
      en: ['matrix is a 2D array of integers.'],
      bn: ['matrix পূর্ণসংখ্যার একটি ২ডি অ্যারে।'],
    },
    functionName: 'isLatinSquare',
    starterCode: `function isLatinSquare(matrix) {
  // Verify N x N dimensions and 1..N uniqueness per row and column
  
}`,
    examples: [
      {
        inputDisplay: 'isLatinSquare([[1,2,3],[2,3,1],[3,1,2]])',
        outputDisplay: 'true',
        explanation: {
          en: 'Every row and column has 1, 2, 3 once.',
          bn: 'প্রতিটি সারি ও কলামে ১, ২, ৩ একবার করে আছে।',
        },
      },
      {
        inputDisplay: 'isLatinSquare([[1,2],[1,2]])',
        outputDisplay: 'false',
        explanation: {
          en: 'Columns contain duplicate 1s and 2s.',
          bn: 'কলামে ১ ও ২ পুনরাবৃত্ত হয়েছে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Valid 3x3 Latin square', bn: 'বৈধ ৩x৩ বর্গ' }, args: [[[1, 2, 3], [2, 3, 1], [3, 1, 2]]], expected: true },
      { id: 'v2', label: { en: 'Duplicate column', bn: 'কলামে ডুপ্লিকেট' }, args: [[[1, 2], [1, 2]]], expected: false },
    ],
    hiddenTests: [
      { id: 'h1', args: [[]], expected: false },
      { id: 'h2', args: [[[1, 2], [2, 4]]], expected: false },
      { id: 'h3', args: [[[1]]], expected: true },
    ],
    hints: {
      en: [
        'For each row and column, use a Set and confirm every number is an integer in [1, n] and Set.size === n.',
      ],
      bn: [
        'প্রতিটি সারি ও কলামের জন্য Set ব্যবহার করে মান ১..n এবং Set.size === n কিনা দেখুন।',
      ],
    },
    solution: {
      code: `function isLatinSquare(matrix) {
  const n = matrix.length;
  if (n === 0) return false;
  for (let r = 0; r < n; r += 1) {
    if (!Array.isArray(matrix[r]) || matrix[r].length !== n) return false;
    const rowSet = new Set();
    const colSet = new Set();
    for (let c = 0; c < n; c += 1) {
      const rv = matrix[r][c];
      const cv = matrix[c][r];
      if (!Number.isInteger(rv) || rv < 1 || rv > n) return false;
      if (!Number.isInteger(cv) || cv < 1 || cv > n) return false;
      rowSet.add(rv);
      colSet.add(cv);
    }
    if (rowSet.size !== n || colSet.size !== n) return false;
  }
  return true;
}`,
      explanation: {
        en: 'Validates both row and column uniqueness simultaneously in O(N^2) time.',
        bn: 'একসাথে সারি ও কলামের অনন্যতা O(N^2) সময়ে যাচাই করা হয়েছে।',
      },
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(N)',
    },
  },
  {
    id: 'kth-largest-element',
    difficulty: 'Hard',
    category: 'arrays',
    linkedTopicId: 'arr-methods',
    xpReward: 95,
    title: {
      en: 'Kth Largest Value',
      bn: 'K-তম বৃহত্তম মান',
    },
    description: {
      en: 'Write a function findKthLargest(nums, k) that returns the kth largest element in nums (duplicates count separately, e.g., in [3,2,3,1] the 2nd largest is 3). Return null if k < 1 or k > nums.length.',
      bn: 'findKthLargest(nums, k) ফাংশন লিখুন যা অ্যারের k-তম বৃহত্তম সংখ্যাটি রিটার্ন করবে (ডুপ্লিকেট আলাদা গণ্য হবে)। অবৈধ k হলে null রিটার্ন করুন।',
    },
    constraints: {
      en: ['Do not mutate nums.'],
      bn: ['মূল অ্যারে nums পরিবর্তন করা যাবে না।'],
    },
    functionName: 'findKthLargest',
    starterCode: `function findKthLargest(nums, k) {
  // Sort descending on a copy and pick index k - 1
  
}`,
    examples: [
      {
        inputDisplay: 'findKthLargest([3, 2, 1, 5, 6, 4], 2)',
        outputDisplay: '5',
        explanation: {
          en: 'Sorted descending: [6, 5, 4, 3, 2, 1]; 2nd is 5.',
          bn: 'বড় থেকে ছোট সাজালে ২য় উপাদান ৫।',
        },
      },
      {
        inputDisplay: 'findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4)',
        outputDisplay: '4',
        explanation: {
          en: 'Sorted: [6, 5, 5, 4, ...]; 4th is 4.',
          bn: 'চতুর্থ উপাদান ৪।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Distinct array', bn: 'ভিন্ন মান' }, args: [[3, 2, 1, 5, 6, 4], 2], expected: 5 },
      { id: 'v2', label: { en: 'With duplicates', bn: 'ডুপ্লিকেটসহ' }, args: [[3, 2, 3, 1, 2, 4, 5, 5, 6], 4], expected: 4 },
    ],
    hiddenTests: [
      { id: 'h1', args: [[10], 1], expected: 10 },
      { id: 'h2', args: [[1, 2], 5], expected: null },
      { id: 'h3', args: [[1, 2], 0], expected: null },
    ],
    hints: {
      en: [
        'Use [...nums].sort((a, b) => b - a)[k - 1].',
      ],
      bn: [
        '[...nums].sort((a, b) => b - a)[k - 1] ব্যবহার করুন।',
      ],
    },
    solution: {
      code: `function findKthLargest(nums, k) {
  if (k < 1 || k > nums.length) return null;
  const sorted = [...nums].sort((a, b) => b - a);
  return sorted[k - 1];
}`,
      explanation: {
        en: 'Sorts a cloned array numerically descending so negative numbers also sort accurately.',
        bn: 'কপি অ্যারে সংখ্যাসূচকভাবে বড় থেকে ছোট সাজিয়ে k-১ ইনডেক্স নেওয়া হয়েছে।',
      },
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'memoize-function-calls',
    difficulty: 'Hard',
    category: 'functions-recursion',
    linkedTopicId: 'fn-advanced',
    xpReward: 95,
    title: {
      en: 'Climb Stairs Ways',
      bn: 'সিঁড়ি ওঠার উপায় সংখ্যা',
    },
    description: {
      en: 'You are climbing a staircase of n steps. Each time you can climb 1, 2, or 3 steps. Write climbStairs3(n) to return how many distinct ways you can reach the top (climbStairs3(0) = 1).',
      bn: 'climbStairs3(n) ফাংশন লিখুন: প্রতি ধাপে ১, ২ অথবা ৩ ধাপ উঠে n ধাপের সিঁড়ির শীর্ষে পৌঁছানোর মোট উপায়ের সংখ্যা রিটার্ন করুন (n=0 হলে ১)।',
    },
    constraints: {
      en: ['0 <= n <= 35.'],
      bn: ['০ <= n <= ৩৫।'],
    },
    functionName: 'climbStairs3',
    starterCode: `function climbStairs3(n) {
  // Dynamic programming / memoization for 1, 2, or 3 step jumps
  
}`,
    examples: [
      {
        inputDisplay: 'climbStairs3(3)',
        outputDisplay: '4',
        explanation: {
          en: 'Ways: (1+1+1), (1+2), (2+1), (3) => 4 ways.',
          bn: 'মোট ৪টি উপায়: (১+১+১), (১+২), (২+১), (৩)।',
        },
      },
      {
        inputDisplay: 'climbStairs3(4)',
        outputDisplay: '7',
        explanation: {
          en: '1 + 2 + 4 = 7 ways.',
          bn: '১ + ২ + ৪ = ৭ উপায়।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: '3 steps', bn: '৩ ধাপ' }, args: [3], expected: 4 },
      { id: 'v2', label: { en: '4 steps', bn: '৪ ধাপ' }, args: [4], expected: 7 },
    ],
    hiddenTests: [
      { id: 'h1', args: [0], expected: 1 },
      { id: 'h2', args: [1], expected: 1 },
      { id: 'h3', args: [10], expected: 274 },
    ],
    hints: {
      en: [
        'dp[i] = dp[i-1] + dp[i-2] + dp[i-3] with dp[0]=1, dp[1]=1, dp[2]=2.',
      ],
      bn: [
        'dp[i] = dp[i-1] + dp[i-2] + dp[i-3] ডাইনামিক প্রোগ্রামিং সূত্র ব্যবহার করুন।',
      ],
    },
    solution: {
      code: `function climbStairs3(n) {
  if (n < 0) return 0;
  if (n <= 1) return 1;
  if (n === 2) return 2;
  let a = 1;
  let b = 1;
  let c = 2;
  for (let i = 3; i <= n; i += 1) {
    const next = a + b + c;
    a = b;
    b = c;
    c = next;
  }
  return c;
}`,
      explanation: {
        en: 'Tribonacci rolling variables solve the recurrence in O(n) time and O(1) space.',
        bn: 'রোলিং ভেরিয়েবল দিয়ে O(n) সময় ও O(1) মেমোরিতে সমাধান করা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'invert-object-grouping',
    difficulty: 'Hard',
    category: 'objects-maps',
    linkedTopicId: 'obj-nested',
    xpReward: 95,
    title: {
      en: 'Query String Parser',
      bn: 'URL কোয়েরি স্ট্রিং পার্সার',
    },
    description: {
      en: 'Write a function parseQueryString(qs) that parses a URL query string (optional leading "?", e.g. "?tag=js&tag=web&page=2") into an object. If a key appears multiple times, store an array of its values; single occurrences map to a string.',
      bn: 'parseQueryString(qs) ফাংশন লিখুন যা "?tag=js&tag=web&page=2" ধরনের কোয়েরি স্ট্রিং পার্স করে অবজেক্ট রিটার্ন করবে (একই কী একাধিকবার থাকলে মানগুলোর অ্যারে রাখবে)।',
    },
    constraints: {
      en: ['Use decodeURIComponent for keys and values (treat "+" as space).'],
      bn: ['কী ও মান ডিকোড করতে "+" কে স্পেস ধরে decodeURIComponent ব্যবহার করুন।'],
    },
    functionName: 'parseQueryString',
    starterCode: `function parseQueryString(qs) {
  // Parse key=value pairs into object (array for repeated keys)
  
}`,
    examples: [
      {
        inputDisplay: 'parseQueryString("?tag=js&tag=web&page=2")',
        outputDisplay: '{ tag: ["js", "web"], page: "2" }',
        explanation: {
          en: 'Repeated key "tag" becomes an array while "page" stays a string.',
          bn: 'একাধিকবার থাকায় "tag" অ্যারে হয়েছে এবং "page" স্ট্রিং রয়েছে।',
        },
      },
      {
        inputDisplay: 'parseQueryString("q=hello+world")',
        outputDisplay: '{ q: "hello world" }',
        explanation: {
          en: '"+" decodes to a space.',
          bn: '"+" চিহ্নটি স্পেসে রূপান্তরিত হয়েছে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Repeated and single keys', bn: 'একক ও পুনরাবৃত্ত কী' }, args: ['?tag=js&tag=web&page=2'], expected: { tag: ['js', 'web'], page: '2' } },
      { id: 'v2', label: { en: 'Encoded space', bn: 'এনকোডেড স্পেস' }, args: ['q=hello+world'], expected: { q: 'hello world' } },
    ],
    hiddenTests: [
      { id: 'h1', args: [''], expected: {} },
      { id: 'h2', args: ['?flag'], expected: { flag: '' } },
      { id: 'h3', args: ['a=1&a=2&a=3'], expected: { a: ['1', '2', '3'] } },
    ],
    hints: {
      en: [
        'Strip leading "?", split by "&", split each pair only at the first "=", and promote existing string values to an array on repeat.',
      ],
      bn: [
        'শুরুর "?" বাদ দিয়ে "&" দিয়ে ভাগ করুন এবং একই কী দ্বিতীয়বার এলে মানগুলোকে অ্যারেতে রূপান্তর করুন।',
      ],
    },
    solution: {
      code: `function parseQueryString(qs) {
  const clean = String(qs || '').replace(/^\\?/, '');
  if (!clean) return {};
  const result = {};
  for (const part of clean.split('&')) {
    if (!part) continue;
    const eqIdx = part.indexOf('=');
    const rawKey = eqIdx === -1 ? part : part.slice(0, eqIdx);
    const rawVal = eqIdx === -1 ? '' : part.slice(eqIdx + 1);
    const key = decodeURIComponent(rawKey.replace(/\\+/g, ' '));
    const val = decodeURIComponent(rawVal.replace(/\\+/g, ' '));
    if (Object.prototype.hasOwnProperty.call(result, key)) {
      if (Array.isArray(result[key])) {
        result[key].push(val);
      } else {
        result[key] = [result[key], val];
      }
    } else {
      result[key] = val;
    }
  }
  return result;
}`,
      explanation: {
        en: 'Safely handles missing "=", encoded spaces, and multi-value parameters.',
        bn: 'অনুপস্থিত "=", স্পেস ডিকোডিং ও একাধিক মানযুক্ত প্যারামিটার সঠিকভাবে পার্স করে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
];
