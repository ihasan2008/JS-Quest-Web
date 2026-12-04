export const EXTRA_ADVANCED_AND_EXPERT_PROBLEMS = [
  // ============================
  // ADVANCED (+8 => Total 11)
  // ============================
  {
    id: 'coin-change-min-coins',
    difficulty: 'Advanced',
    category: 'debugging-algorithms',
    linkedTopicId: 'err-problem-solving',
    xpReward: 130,
    title: {
      en: 'Minimum Coin Change',
      bn: 'ন্যূনতম কয়েন সংখ্যা (Coin Change)',
    },
    description: {
      en: 'Write a function minCoins(coins, amount) that returns the fewest number of coins needed to make up amount (infinite supply of each denomination), or -1 if impossible.',
      bn: 'minCoins(coins, amount) ফাংশন লিখুন যা প্রদত্ত কয়েনগুলো ব্যবহার করে ন্যূনতম কতটি কয়েন দিয়ে amount তৈরি করা যাবে তা রিটার্ন করবে। অসম্ভব হলে -1 রিটার্ন করুন।',
    },
    constraints: {
      en: ['coins contains positive integers; amount >= 0.'],
      bn: ['coins ধনাত্মক পূর্ণসংখ্যার অ্যারে; amount >= 0।'],
    },
    functionName: 'minCoins',
    starterCode: `function minCoins(coins, amount) {
  // Bottom-up 1D DP table
  
}`,
    examples: [
      {
        inputDisplay: 'minCoins([1, 2, 5], 11)',
        outputDisplay: '3',
        explanation: {
          en: '11 = 5 + 5 + 1 (3 coins).',
          bn: '১১ = ৫ + ৫ + ১ (মোট ৩টি কয়েন)।',
        },
      },
      {
        inputDisplay: 'minCoins([2], 3)',
        outputDisplay: '-1',
        explanation: {
          en: 'Cannot sum 2s to make 3.',
          bn: 'শুধু ২ দিয়ে ৩ বানানো সম্ভব নয়।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Standard denominations', bn: 'সাধারণ কয়েন' }, args: [[1, 2, 5], 11], expected: 3 },
      { id: 'v2', label: { en: 'Impossible target', bn: 'অসম্ভব লক্ষ্য' }, args: [[2], 3], expected: -1 },
    ],
    hiddenTests: [
      { id: 'h1', args: [[1, 5, 10], 0], expected: 0 },
      { id: 'h2', args: [[1, 3, 4], 6], expected: 2 },
      { id: 'h3', args: [[5, 7], 1], expected: -1 },
    ],
    hints: {
      en: [
        'Initialize dp = Array(amount + 1).fill(Infinity), dp[0] = 0, and update dp[x] = Math.min(dp[x], dp[x - c] + 1).',
      ],
      bn: [
        'dp[0] = 0 এবং বাকিগুলো Infinity ধরে বটম-আপ DP টেবিল আপডেট করুন।',
      ],
    },
    solution: {
      code: `function minCoins(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let x = 1; x <= amount; x += 1) {
    for (const c of coins) {
      if (c <= x && dp[x - c] + 1 < dp[x]) {
        dp[x] = dp[x - c] + 1;
      }
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
      explanation: {
        en: 'Dynamic programming finds the exact global minimum even when greedy fails (e.g. [1, 3, 4] for 6).',
        bn: 'গ্রিডি পদ্ধতি ব্যর্থ হলেও ডাইনামিক প্রোগ্রামিং সর্বদা সঠিক ন্যূনতম সংখ্যা বের করে।',
      },
      timeComplexity: 'O(amount * coins.length)',
      spaceComplexity: 'O(amount)',
    },
  },
  {
    id: 'sliding-window-max',
    difficulty: 'Advanced',
    category: 'arrays',
    linkedTopicId: 'cf-for',
    xpReward: 130,
    title: {
      en: 'Sliding Window Maximum',
      bn: 'স্লাইডিং উইন্ডো সর্বোচ্চ মান',
    },
    description: {
      en: 'Write a function maxSlidingWindow(nums, k) that returns an array of the maximum value inside every contiguous window of size k moving from left to right. Return [] if k <= 0 or k > nums.length.',
      bn: 'maxSlidingWindow(nums, k) ফাংশন লিখুন যা বাম থেকে ডানে k আকারের প্রতিটি ধারাবাহিক উইন্ডোর সর্বোচ্চ মানগুলোর অ্যারে রিটার্ন করবে।',
    },
    constraints: {
      en: ['Aim for O(n) using a monotonic deque of indices.'],
      bn: ['ইনডেক্সের মনোটোনিক ডেক দিয়ে O(n) সময়ে সমাধান করার চেষ্টা করুন।'],
    },
    functionName: 'maxSlidingWindow',
    starterCode: `function maxSlidingWindow(nums, k) {
  // Maintain decreasing deque of indices
  
}`,
    examples: [
      {
        inputDisplay: 'maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3)',
        outputDisplay: '[3, 3, 5, 5, 6, 7]',
        explanation: {
          en: 'Window maxes across all 6 windows of length 3.',
          bn: '৩ দৈর্ঘ্যের প্রতিটি উইন্ডোর সর্বোচ্চ মান।',
        },
      },
      {
        inputDisplay: 'maxSlidingWindow([4, 2], 1)',
        outputDisplay: '[4, 2]',
        explanation: {
          en: 'Window size 1 returns original elements.',
          bn: 'উইন্ডো আকার ১ হলে প্রতিটি উপাদানই আসে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Window size 3', bn: 'উইন্ডো ৩' }, args: [[1, 3, -1, -3, 5, 3, 6, 7], 3], expected: [3, 3, 5, 5, 6, 7] },
      { id: 'v2', label: { en: 'Window size 1', bn: 'উইন্ডো ১' }, args: [[4, 2], 1], expected: [4, 2] },
    ],
    hiddenTests: [
      { id: 'h1', args: [[], 2], expected: [] },
      { id: 'h2', args: [[9, 11], 2], expected: [11] },
      { id: 'h3', args: [[7, 2, 4], 5], expected: [] },
    ],
    hints: {
      en: [
        'Pop front index if <= i - k; pop back indices while nums[back] <= nums[i].',
      ],
      bn: [
        'উইন্ডোর বাইরে চলে যাওয়া সামনের ইনডেক্স বাদ দিন এবং পেছন থেকে ছোট মানের ইনডেক্সগুলো পপ করুন।',
      ],
    },
    solution: {
      code: `function maxSlidingWindow(nums, k) {
  if (k <= 0 || k > nums.length) return [];
  const deque = [];
  const out = [];
  for (let i = 0; i < nums.length; i += 1) {
    if (deque.length && deque[0] <= i - k) {
      deque.shift();
    }
    while (deque.length && nums[deque[deque.length - 1]] <= nums[i]) {
      deque.pop();
    }
    deque.push(i);
    if (i >= k - 1) {
      out.push(nums[deque[0]]);
    }
  }
  return out;
}`,
      explanation: {
        en: 'Monotonic deque keeps the current window maximum at index 0.',
        bn: 'মনোটোনিক ডেক-এর সামনে সবসময় বর্তমান উইন্ডোর সর্বোচ্চ মানের ইনডেক্স থাকে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(k)',
    },
  },
  {
    id: 'house-robber-dp',
    difficulty: 'Advanced',
    category: 'debugging-algorithms',
    linkedTopicId: 'err-problem-solving',
    xpReward: 130,
    title: {
      en: 'Max Non-Adjacent Sum',
      bn: 'অসন্নিহিত উপাদানের সর্বোচ্চ যোগফল',
    },
    description: {
      en: 'Write a function maxNonAdjacentSum(nums) that returns the maximum sum of non-negative numbers you can pick without choosing two adjacent elements.',
      bn: 'maxNonAdjacentSum(nums) ফাংশন লিখুন যা পাশাপাশি দুটি উপাদান না নিয়ে অঋণাত্মক সংখ্যাগুলোর সর্বোচ্চ যোগফল নির্ণয় করবে।',
    },
    constraints: {
      en: ['nums contains non-negative integers.'],
      bn: ['nums অঋণাত্মক পূর্ণসংখ্যার অ্যারে।'],
    },
    functionName: 'maxNonAdjacentSum',
    starterCode: `function maxNonAdjacentSum(nums) {
  // Track prev2 and prev1 maximum sums
  
}`,
    examples: [
      {
        inputDisplay: 'maxNonAdjacentSum([2, 7, 9, 3, 1])',
        outputDisplay: '12',
        explanation: {
          en: 'Pick 2 + 9 + 1 = 12.',
          bn: '২ + ৯ + ১ = ১২।',
        },
      },
      {
        inputDisplay: 'maxNonAdjacentSum([1, 2, 3, 1])',
        outputDisplay: '4',
        explanation: {
          en: 'Pick 1 + 3 = 4.',
          bn: '১ + ৩ = ৪।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Five houses', bn: '৫টি উপাদান' }, args: [[2, 7, 9, 3, 1]], expected: 12 },
      { id: 'v2', label: { en: 'Four houses', bn: '৪টি উপাদান' }, args: [[1, 2, 3, 1]], expected: 4 },
    ],
    hiddenTests: [
      { id: 'h1', args: [[]], expected: 0 },
      { id: 'h2', args: [[10]], expected: 10 },
      { id: 'h3', args: [[2, 1, 1, 2]], expected: 4 },
    ],
    hints: {
      en: [
        'At index i: best = Math.max(prev1, prev2 + nums[i]).',
      ],
      bn: [
        'প্রতি ধাপে best = Math.max(prev1, prev2 + nums[i]) হিসাব করুন।',
      ],
    },
    solution: {
      code: `function maxNonAdjacentSum(nums) {
  let prev2 = 0;
  let prev1 = 0;
  for (const val of nums) {
    const curr = Math.max(prev1, prev2 + val);
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}`,
      explanation: {
        en: 'Constant-space DP chooses between skipping or taking each element.',
        bn: 'O(1) মেমোরির ডাইনামিক প্রোগ্রামিংয়ে নেওয়া বা বাদ দেওয়ার সর্বোচ্চ মান রাখা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'subarray-sum-equals-k',
    difficulty: 'Advanced',
    category: 'objects-maps',
    linkedTopicId: 'obj-key-value',
    xpReward: 130,
    title: {
      en: 'Count Subarrays Summing to K',
      bn: 'K যোগফলের সাব-অ্যারে গণনা',
    },
    description: {
      en: 'Write a function countSubarraysSumK(nums, k) that returns the total number of contiguous subarrays whose elements sum to k.',
      bn: 'countSubarraysSumK(nums, k) ফাংশন লিখুন যা nums অ্যারেতে ঠিক k যোগফলবিশিষ্ট কতগুলো ধারাবাহিক সাব-অ্যারে আছে তা রিটার্ন করবে।',
    },
    constraints: {
      en: ['nums can contain negative integers and zeros.'],
      bn: ['nums-এ ঋণাত্মক সংখ্যা ও শূন্য থাকতে পারে।'],
    },
    functionName: 'countSubarraysSumK',
    starterCode: `function countSubarraysSumK(nums, k) {
  // Prefix sum frequency Map: look up (runningSum - k)
  
}`,
    examples: [
      {
        inputDisplay: 'countSubarraysSumK([1, 1, 1], 2)',
        outputDisplay: '2',
        explanation: {
          en: '[1,1] at indices 0..1 and 1..2.',
          bn: '০..১ এবং ১..২ ইনডেক্সে দুটি সাব-অ্যারে।',
        },
      },
      {
        inputDisplay: 'countSubarraysSumK([1, 2, 3], 3)',
        outputDisplay: '2',
        explanation: {
          en: '[1,2] and [3].',
          bn: '[১,২] এবং [৩]।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Ones summing to 2', bn: 'যোগফল ২' }, args: [[1, 1, 1], 2], expected: 2 },
      { id: 'v2', label: { en: 'Mixed subarrays', bn: 'মিশ্র সাব-অ্যারে' }, args: [[1, 2, 3], 3], expected: 2 },
    ],
    hiddenTests: [
      { id: 'h1', args: [[0, 0, 0], 0], expected: 6 },
      { id: 'h2', args: [[3, 4, -7, 1, 3, 3, 1, -4], 7], expected: 4 },
    ],
    hints: {
      en: [
        'Seed prefixCount Map with (0 -> 1) before iterating.',
      ],
      bn: [
        'লুপ শুরুর আগে Map-এ (0 -> 1) সেট করুন এবং প্রতি ধাপে (sum - k) খুঁজুন।',
      ],
    },
    solution: {
      code: `function countSubarraysSumK(nums, k) {
  const prefixCounts = new Map([[0, 1]]);
  let sum = 0;
  let total = 0;
  for (const n of nums) {
    sum += n;
    total += prefixCounts.get(sum - k) || 0;
    prefixCounts.set(sum, (prefixCounts.get(sum) || 0) + 1);
  }
  return total;
}`,
      explanation: {
        en: 'Prefix-sum hash map handles negative values and zeros in O(n) time.',
        bn: 'প্রিফিক্স-সাম Map ব্যবহার করে ঋণাত্মক ও শূন্যসহ O(n) সময়ে গণনা করা হয়েছে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'longest-increasing-subseq',
    difficulty: 'Advanced',
    category: 'debugging-algorithms',
    linkedTopicId: 'cf-for',
    xpReward: 130,
    title: {
      en: 'Longest Increasing Subsequence Length',
      bn: 'দীর্ঘতম ক্রমবর্ধমান সাবসিকোয়েন্স (LIS)',
    },
    description: {
      en: 'Write a function lengthOfLIS(nums) that returns the length of the longest strictly increasing subsequence in nums.',
      bn: 'lengthOfLIS(nums) ফাংশন লিখুন যা nums অ্যারের দীর্ঘতম কঠোরভাবে ক্রমবর্ধমান (strictly increasing) সাবসিকোয়েন্সের দৈর্ঘ্য রিটার্ন করবে।',
    },
    constraints: {
      en: ['0 <= nums.length <= 2500.'],
      bn: ['০ <= দৈর্ঘ্য <= ২৫০০।'],
    },
    functionName: 'lengthOfLIS',
    starterCode: `function lengthOfLIS(nums) {
  // Use patience sorting (tails + binary search) or DP
  
}`,
    examples: [
      {
        inputDisplay: 'lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18])',
        outputDisplay: '4',
        explanation: {
          en: 'One LIS is [2, 3, 7, 101] of length 4.',
          bn: '[2, 3, 7, 101] সাবসিকোয়েন্সের দৈর্ঘ্য ৪।',
        },
      },
      {
        inputDisplay: 'lengthOfLIS([7, 7, 7, 7])',
        outputDisplay: '1',
        explanation: {
          en: 'Strictly increasing requires <, so length is 1.',
          bn: 'সমান সংখ্যা নেওয়া যাবে না, তাই দৈর্ঘ্য ১।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Standard LIS', bn: 'সাধারণ LIS' }, args: [[10, 9, 2, 5, 3, 7, 101, 18]], expected: 4 },
      { id: 'v2', label: { en: 'All equal', bn: 'সব সমান' }, args: [[7, 7, 7, 7]], expected: 1 },
    ],
    hiddenTests: [
      { id: 'h1', args: [[]], expected: 0 },
      { id: 'h2', args: [[0, 1, 0, 3, 2, 3]], expected: 4 },
    ],
    hints: {
      en: [
        'Maintain tails[] where tails[len-1] is the smallest tail of an increasing subsequence of length len; binary search first >= x.',
      ],
      bn: [
        'tails[] অ্যারেতে বাইনারি সার্চ ব্যবহার করলে O(n log n) সময়ে সমাধান হয়।',
      ],
    },
    solution: {
      code: `function lengthOfLIS(nums) {
  const tails = [];
  for (const x of nums) {
    let lo = 0;
    let hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = x;
  }
  return tails.length;
}`,
      explanation: {
        en: 'Binary-search patience sorting achieves optimal O(n log n) time.',
        bn: 'বাইনারি সার্চভিত্তিক tails পদ্ধতি O(n log n) সময়ে সমাধান দেয়।',
      },
      timeComplexity: 'O(n log n)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'number-of-islands-grid',
    difficulty: 'Advanced',
    category: 'functions-recursion',
    linkedTopicId: 'arr-multidimensional',
    xpReward: 130,
    title: {
      en: 'Count Islands in Binary Grid',
      bn: 'গ্রিডে দ্বীপের (Islands) সংখ্যা গণনা',
    },
    description: {
      en: 'Write a function countIslands(grid) where grid is an R x C 2D array of "1" (land) and "0" (water). An island is formed by horizontally/vertically connected "1"s. Return total islands without mutating input grid.',
      bn: 'countIslands(grid) ফাংশন লিখুন যেখানে "1" স্থল ও "0" পানি নির্দেশ করে। অনুভূমিক বা উল্লম্বভাবে যুক্ত "1"-গুলোর মোট দ্বীপ সংখ্যা মূল grid পরিবর্তন না করে রিটার্ন করুন।',
    },
    constraints: {
      en: ['Do not mutate input grid.'],
      bn: ['মূল grid পরিবর্তন করা যাবে না।'],
    },
    functionName: 'countIslands',
    starterCode: `function countIslands(grid) {
  // BFS or DFS with a visited matrix
  
}`,
    examples: [
      {
        inputDisplay: 'countIslands([["1","1","0"],["1","0","0"],["0","0","1"]])',
        outputDisplay: '2',
        explanation: {
          en: 'Top-left cluster and bottom-right cell form 2 islands.',
          bn: 'উপরের বামে ও নিচের ডানে মোট ২টি দ্বীপ।',
        },
      },
      {
        inputDisplay: 'countIslands([["0","0"]])',
        outputDisplay: '0',
        explanation: {
          en: 'All water.',
          bn: 'সবই পানি হওয়ায় ০।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Two islands', bn: '২টি দ্বীপ' }, args: [[['1', '1', '0'], ['1', '0', '0'], ['0', '0', '1']]], expected: 2 },
      { id: 'v2', label: { en: 'Only water', bn: 'শুধু পানি' }, args: [[['0', '0']]], expected: 0 },
    ],
    hiddenTests: [
      { id: 'h1', args: [[]], expected: 0 },
      { id: 'h2', args: [[['1', '0', '1'], ['0', '1', '0'], ['1', '0', '1']]], expected: 5 },
    ],
    hints: {
      en: [
        'Use an explicit BFS queue and a visited 2D boolean array to flood-fill each unvisited "1".',
      ],
      bn: [
        'visited ম্যাট্রিক্স ও BFS কিউ ব্যবহার করে সংযুক্ত প্রতিটি "1" চিহ্নিত করুন।',
      ],
    },
    solution: {
      code: `function countIslands(grid) {
  if (!grid.length || !grid[0].length) return 0;
  const rows = grid.length;
  const cols = grid[0].length;
  const visited = Array.from({ length: rows }, () => new Array(cols).fill(false));
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let islands = 0;

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      if (grid[r][c] === '1' && !visited[r][c]) {
        islands += 1;
        const queue = [[r, c]];
        visited[r][c] = true;
        let head = 0;
        while (head < queue.length) {
          const [cr, cc] = queue[head++];
          for (const [dr, dc] of dirs) {
            const nr = cr + dr;
            const nc = cc + dc;
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !visited[nr][nc] && grid[nr][nc] === '1') {
              visited[nr][nc] = true;
              queue.push([nr, nc]);
            }
          }
        }
      }
    }
  }
  return islands;
}`,
      explanation: {
        en: 'Iterative BFS avoids recursion stack overflow on large grids and leaves input untouched.',
        bn: 'ইটারেটিভ BFS স্ট্যাক ওভারফ্লো এড়িয়ে মূল ইনপুট অপরিবর্তিত রাখে।',
      },
      timeComplexity: 'O(R * C)',
      spaceComplexity: 'O(R * C)',
    },
  },
  {
    id: 'deep-merge-objects',
    difficulty: 'Advanced',
    category: 'objects-maps',
    linkedTopicId: 'obj-nested',
    xpReward: 130,
    title: {
      en: 'Deep Merge Configuration Objects',
      bn: 'নেস্টেড কনফিগ অবজেক্ট ডিপ মার্জ',
    },
    description: {
      en: 'Write a function deepMerge(target, source) that returns a NEW deeply merged object without mutating target or source. Plain object properties merge recursively; arrays and primitives from source overwrite target.',
      bn: 'deepMerge(target, source) ফাংশন লিখুন যা target বা source পরিবর্তন না করে গভীরভাবে একীভূত নতুন অবজেক্ট রিটার্ন করবে (অ্যারে বা প্রিমিটিভ ওভাররাইট হবে)।',
    },
    constraints: {
      en: ['target and source are plain objects.'],
      bn: ['target ও source সাধারণ অবজেক্ট।'],
    },
    functionName: 'deepMerge',
    starterCode: `function deepMerge(target, source) {
  // Recursively merge plain objects without mutating inputs
  
}`,
    examples: [
      {
        inputDisplay: 'deepMerge({ ui: { theme: "dark", font: 14 } }, { ui: { font: 16 } })',
        outputDisplay: '{ ui: { theme: "dark", font: 16 } }',
        explanation: {
          en: 'Nested ui keys merge while font updates to 16.',
          bn: 'নেস্টেড ui প্রপার্টিগুলো যুক্ত হয়ে font ১৬ হয়েছে।',
        },
      },
      {
        inputDisplay: 'deepMerge({ tags: [1, 2] }, { tags: [3] })',
        outputDisplay: '{ tags: [3] }',
        explanation: {
          en: 'Arrays overwrite instead of merging by index.',
          bn: 'অ্যারে সরাসরি নতুন মান দিয়ে প্রতিস্থাপিত হয়।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Nested object merge', bn: 'নেস্টেড মার্জ' }, args: [{ ui: { theme: 'dark', font: 14 } }, { ui: { font: 16 } }], expected: { ui: { theme: 'dark', font: 16 } } },
      { id: 'v2', label: { en: 'Array overwrite', bn: 'অ্যারে ওভাররাইট' }, args: [{ tags: [1, 2] }, { tags: [3] }], expected: { tags: [3] } },
    ],
    hiddenTests: [
      { id: 'h1', args: [{ a: 1 }, { b: { c: 2 } }], expected: { a: 1, b: { c: 2 } } },
      { id: 'h2', args: [{ a: { x: 1 } }, { a: null }], expected: { a: null } },
    ],
    hints: {
      en: [
        'Write an isPlainObject(v) helper: v !== null && typeof v === "object" && !Array.isArray(v).',
      ],
      bn: [
        'সাধারণ অবজেক্ট চেনার জন্য v !== null && typeof v === "object" && !Array.isArray(v) ব্যবহার করুন।',
      ],
    },
    solution: {
      code: `function deepMerge(target, source) {
  const isPlain = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
  const cloneVal = (v) => {
    if (Array.isArray(v)) return v.map(cloneVal);
    if (isPlain(v)) return deepMerge({}, v);
    return v;
  };
  const out = {};
  for (const k of Object.keys(target)) {
    out[k] = cloneVal(target[k]);
  }
  for (const k of Object.keys(source)) {
    const srcVal = source[k];
    if (isPlain(srcVal) && isPlain(out[k])) {
      out[k] = deepMerge(out[k], srcVal);
    } else {
      out[k] = cloneVal(srcVal);
    }
  }
  return out;
}`,
      explanation: {
        en: 'Clones both inputs cleanly while merging plain object subtrees recursively.',
        bn: 'ইনপুট পরিবর্তন না করে সাধারণ অবজেক্টগুলো রিকার্সিভভাবে মার্জ করা হয়েছে।',
      },
      timeComplexity: 'O(nodes)',
      spaceComplexity: 'O(nodes)',
    },
  },
  {
    id: 'min-window-substring',
    difficulty: 'Advanced',
    category: 'strings',
    linkedTopicId: 'cf-while',
    xpReward: 130,
    title: {
      en: 'Smallest Subarray Containing All Targets',
      bn: 'সব টার্গেট অক্ষরযুক্ত ক্ষুদ্রতম সাবস্ট্রিং',
    },
    description: {
      en: 'Write a function minWindowSubstring(s, t) that returns the shortest substring of s containing every character of t (including duplicates). If no such substring exists or t is empty, return "".',
      bn: 'minWindowSubstring(s, t) ফাংশন লিখুন যা s-এর ক্ষুদ্রতম এমন একটি সাবস্ট্রিং রিটার্ন করবে যাতে t-এর সব অক্ষর (পুনরাবৃত্তিসহ) থাকে। না থাকলে "" রিটার্ন করুন।',
    },
    constraints: {
      en: ['If multiple answers have the same minimum length, return the leftmost one.'],
      bn: ['সমান ক্ষুদ্রতম দৈর্ঘ্য থাকলে বামদিকের প্রথমটি রিটার্ন করুন।'],
    },
    functionName: 'minWindowSubstring',
    starterCode: `function minWindowSubstring(s, t) {
  // Expand right pointer, then contract left pointer while valid
  
}`,
    examples: [
      {
        inputDisplay: 'minWindowSubstring("ADOBECODEBANC", "ABC")',
        outputDisplay: '"BANC"',
        explanation: {
          en: '"BANC" has length 4 and contains A, B, and C.',
          bn: '"BANC"-তে A, B, C সবই আছে এবং দৈর্ঘ্য ৪।',
        },
      },
      {
        inputDisplay: 'minWindowSubstring("a", "aa")',
        outputDisplay: '""',
        explanation: {
          en: 'Not enough "a"s in s.',
          bn: 'পর্যাপ্ত সংখ্যক "a" নেই।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Classic window', bn: 'ক্লাসিক উইন্ডো' }, args: ['ADOBECODEBANC', 'ABC'], expected: 'BANC' },
      { id: 'v2', label: { en: 'Insufficient chars', bn: 'অপর্যাপ্ত অক্ষর' }, args: ['a', 'aa'], expected: '' },
    ],
    hiddenTests: [
      { id: 'h1', args: ['a', 'a'], expected: 'a' },
      { id: 'h2', args: ['abc', ''], expected: '' },
      { id: 'h3', args: ['aaflslflsldkalskaaa', 'aaa'], expected: 'aaa' },
    ],
    hints: {
      en: [
        'Track need counts in a Map and formed vs required unique character counts.',
      ],
      bn: [
        'প্রয়োজনীয় অক্ষরের Map ও satisfied কাউন্টার ব্যবহার করে বাম ও ডান পয়েন্টার চালান।',
      ],
    },
    solution: {
      code: `function minWindowSubstring(s, t) {
  if (!t || s.length < t.length) return '';
  const need = new Map();
  for (const ch of t) need.set(ch, (need.get(ch) || 0) + 1);
  const window = new Map();
  let formed = 0;
  const required = need.size;
  let left = 0;
  let bestLen = Infinity;
  let bestStart = 0;

  for (let right = 0; right < s.length; right += 1) {
    const ch = s[right];
    window.set(ch, (window.get(ch) || 0) + 1);
    if (need.has(ch) && window.get(ch) === need.get(ch)) {
      formed += 1;
    }
    while (left <= right && formed === required) {
      if (right - left + 1 < bestLen) {
        bestLen = right - left + 1;
        bestStart = left;
      }
      const leftCh = s[left];
      window.set(leftCh, window.get(leftCh) - 1);
      if (need.has(leftCh) && window.get(leftCh) < need.get(leftCh)) {
        formed -= 1;
      }
      left += 1;
    }
  }
  return bestLen === Infinity ? '' : s.slice(bestStart, bestStart + bestLen);
}`,
      explanation: {
        en: 'Two-pointer sliding window achieves O(|s| + |t|) runtime.',
        bn: 'টু-পয়েন্টার স্লাইডিং উইন্ডো পদ্ধতিতে O(|s| + |t|) সময়ে সমাধান হয়।',
      },
      timeComplexity: 'O(|s| + |t|)',
      spaceComplexity: 'O(|s| + |t|)',
    },
  },

  // ============================
  // EXPERT (+9 => Total 12)
  // ============================
  {
    id: 'topological-sort-courses',
    difficulty: 'Expert',
    category: 'debugging-algorithms',
    linkedTopicId: 'err-problem-solving',
    xpReward: 180,
    title: {
      en: 'Course Schedule Topological Order',
      bn: 'কোর্স সময়সূচি টপোলজিক্যাল সর্ট',
    },
    description: {
      en: 'There are numCourses courses labeled 0..numCourses-1 and prerequisites pairs [course, prereq] (must take prereq before course). Write findCourseOrder(numCourses, prerequisites) returning a valid ordering using Kahn BFS picking the smallest available course index first, or [] if a cycle prevents completion.',
      bn: 'findCourseOrder(numCourses, prerequisites) ফাংশন লিখুন যেখানে প্রতিটি জোড়া [course, prereq] বোঝায় course-এর আগে prereq নিতে হবে। কান-এর BFS (ছোট নম্বর কোর্স আগে নিয়ে) দিয়ে বৈধ ক্রম রিটার্ন করুন, অথবা সাইকেল থাকলে []।',
    },
    constraints: {
      en: ['0 <= numCourses <= 100.'],
      bn: ['০ <= numCourses <= ১০০।'],
    },
    functionName: 'findCourseOrder',
    starterCode: `function findCourseOrder(numCourses, prerequisites) {
  // Build adjacency list and indegree array, pick smallest zero-indegree node
  
}`,
    examples: [
      {
        inputDisplay: 'findCourseOrder(4, [[1,0],[2,0],[3,1],[3,2]])',
        outputDisplay: '[0, 1, 2, 3]',
        explanation: {
          en: '0 unlocks 1 and 2, which both unlock 3.',
          bn: '০ শেষ করলে ১ ও ২ নেওয়া যায়, তারপর ৩।',
        },
      },
      {
        inputDisplay: 'findCourseOrder(2, [[0,1],[1,0]])',
        outputDisplay: '[]',
        explanation: {
          en: 'Cycle detected between 0 and 1.',
          bn: '০ ও ১-এর মধ্যে চক্র থাকায় সমাধান নেই।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'DAG dependency', bn: 'বৈধ ডিপেন্ডেন্সি' }, args: [4, [[1, 0], [2, 0], [3, 1], [3, 2]]], expected: [0, 1, 2, 3] },
      { id: 'v2', label: { en: 'Cycle', bn: 'সাইকেল শনাক্ত' }, args: [2, [[0, 1], [1, 0]]], expected: [] },
    ],
    hiddenTests: [
      { id: 'h1', args: [3, []], expected: [0, 1, 2] },
      { id: 'h2', args: [3, [[1, 0], [2, 1]]], expected: [0, 1, 2] },
    ],
    hints: {
      en: [
        'Keep ready courses sorted ascending (or scan smallest ready) so tie-breaking is deterministic.',
      ],
      bn: [
        'indegree === 0 কোর্সগুলো ছোট থেকে বড় ক্রমে প্রসেস করুন।',
      ],
    },
    solution: {
      code: `function findCourseOrder(numCourses, prerequisites) {
  const adj = Array.from({ length: numCourses }, () => []);
  const indeg = new Array(numCourses).fill(0);
  for (const [course, pre] of prerequisites) {
    adj[pre].push(course);
    indeg[course] += 1;
  }
  const ready = [];
  for (let i = 0; i < numCourses; i += 1) {
    if (indeg[i] === 0) ready.push(i);
  }
  const order = [];
  while (ready.length > 0) {
    ready.sort((a, b) => a - b);
    const curr = ready.shift();
    order.push(curr);
    for (const nxt of adj[curr]) {
      indeg[nxt] -= 1;
      if (indeg[nxt] === 0) ready.push(nxt);
    }
  }
  return order.length === numCourses ? order : [];
}`,
      explanation: {
        en: "Kahn's topological sort resolves dependencies and detects cycles cleanly.",
        bn: 'কানের টপোলজিক্যাল সর্ট ডিপেন্ডেন্সি ও সাইকেল উভয়ই নির্ভুলভাবে সমাধান করে।',
      },
      timeComplexity: 'O(V^2 + E)',
      spaceComplexity: 'O(V + E)',
    },
  },
  {
    id: 'word-break-dp',
    difficulty: 'Expert',
    category: 'strings',
    linkedTopicId: 'err-problem-solving',
    xpReward: 180,
    title: {
      en: 'Word Break Segmentation',
      bn: 'অভিধান থেকে শব্দ বিভাজন (Word Break)',
    },
    description: {
      en: 'Write a function canWordBreak(s, wordDict) that returns true if string s can be segmented into a space-separated sequence of one or more dictionary words (words may be reused).',
      bn: 'canWordBreak(s, wordDict) ফাংশন লিখুন যা স্ট্রিং s-কে wordDict-এর এক বা একাধিক শব্দে সম্পূর্ণভাবে ভাগ করা গেলে true রিটার্ন করবে।',
    },
    constraints: {
      en: ['s is non-empty lowercase string.'],
      bn: ['s একটি অখালি ছোট হাতের স্ট্রিং।'],
    },
    functionName: 'canWordBreak',
    starterCode: `function canWordBreak(s, wordDict) {
  // 1D DP: dp[i] = true if s[0..i) is segmentable
  
}`,
    examples: [
      {
        inputDisplay: 'canWordBreak("applepenapple", ["apple", "pen"])',
        outputDisplay: 'true',
        explanation: {
          en: '"apple" + "pen" + "apple".',
          bn: '"apple" + "pen" + "apple" ভাগে ভাগ করা যায়।',
        },
      },
      {
        inputDisplay: 'canWordBreak("catsandog", ["cats", "dog", "sand", "and", "cat"])',
        outputDisplay: 'false',
        explanation: {
          en: 'No valid full segmentation exists.',
          bn: 'সম্পূর্ণ স্ট্রিংটি বৈধভাবে ভাগ করা যায় না।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Reusable words', bn: 'পুনঃব্যবহৃত শব্দ' }, args: ['applepenapple', ['apple', 'pen']], expected: true },
      { id: 'v2', label: { en: 'Not segmentable', bn: 'বিভাজন সম্ভব নয়' }, args: ['catsandog', ['cats', 'dog', 'sand', 'and', 'cat']], expected: false },
    ],
    hiddenTests: [
      { id: 'h1', args: ['jsquest', ['js', 'quest']], expected: true },
      { id: 'h2', args: ['aaaaaaa', ['aaaa', 'aaa']], expected: true },
    ],
    hints: {
      en: [
        'Store wordDict in a Set, set dp[0] = true, and check substrings s.slice(j, i) for j < i where dp[j] is true.',
      ],
      bn: [
        'wordDict-কে Set-এ রেখে dp[j] && dict.has(s.slice(j, i)) যাচাই করুন।',
      ],
    },
    solution: {
      code: `function canWordBreak(s, wordDict) {
  const dict = new Set(wordDict);
  const dp = new Array(s.length + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= s.length; i += 1) {
    for (let j = 0; j < i; j += 1) {
      if (dp[j] && dict.has(s.slice(j, i))) {
        dp[i] = true;
        break;
      }
    }
  }
  return dp[s.length];
}`,
      explanation: {
        en: 'Dynamic programming caches prefix segmentability to avoid exponential backtracking.',
        bn: 'ডাইনামিক প্রোগ্রামিং দিয়ে প্রতিটি প্রিফিক্সের ফল সংরক্ষণ করায় সূচকীয় সময় এড়ানো যায়।',
      },
      timeComplexity: 'O(n^3)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'trapping-rain-water',
    difficulty: 'Expert',
    category: 'arrays',
    linkedTopicId: 'cf-while',
    xpReward: 180,
    title: {
      en: 'Trapping Rain Water',
      bn: 'বৃষ্টির পানি সংরক্ষণ হিসাব',
    },
    description: {
      en: 'Given n non-negative integers representing an elevation map where each bar has width 1, write trapWater(height) to compute how much water it can trap after raining.',
      bn: 'trapWater(height) ফাংশন লিখুন যেখানে প্রতিটি সংখ্যা স্তম্ভের উচ্চতা নির্দেশ করে; বৃষ্টির পর স্তম্ভগুলোর মাঝে মোট কত একক পানি আটকা পড়বে তা রিটার্ন করুন।',
    },
    constraints: {
      en: ['0 <= height.length <= 5000.'],
      bn: ['০ <= দৈর্ঘ্য <= ৫০০০।'],
    },
    functionName: 'trapWater',
    starterCode: `function trapWater(height) {
  // Two pointers tracking leftMax and rightMax
  
}`,
    examples: [
      {
        inputDisplay: 'trapWater([0,1,0,2,1,0,1,3,2,1,2,1])',
        outputDisplay: '6',
        explanation: {
          en: '6 units of rainwater accumulate in the valleys.',
          bn: 'গর্তগুলোতে মোট ৬ একক পানি জমে।',
        },
      },
      {
        inputDisplay: 'trapWater([4,2,0,3,2,5])',
        outputDisplay: '9',
        explanation: {
          en: 'Total trapped water equals 9.',
          bn: 'মোট ৯ একক পানি জমে।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Standard elevation', bn: 'সাধারণ উচ্চতা' }, args: [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]], expected: 6 },
      { id: 'v2', label: { en: 'Deep basin', bn: 'গভীর গর্ত' }, args: [[4, 2, 0, 3, 2, 5]], expected: 9 },
    ],
    hiddenTests: [
      { id: 'h1', args: [[]], expected: 0 },
      { id: 'h2', args: [[1, 2, 3, 4]], expected: 0 },
    ],
    hints: {
      en: [
        'Use two pointers left and right; advance the side with smaller height while updating leftMax / rightMax.',
      ],
      bn: [
        'বাম ও ডান পয়েন্টার ও leftMax, rightMax ট্র্যাক করে O(n) সময় ও O(1) মেমোরিতে সমাধান করুন।',
      ],
    },
    solution: {
      code: `function trapWater(height) {
  let left = 0;
  let right = height.length - 1;
  let leftMax = 0;
  let rightMax = 0;
  let water = 0;
  while (left < right) {
    if (height[left] <= height[right]) {
      leftMax = Math.max(leftMax, height[left]);
      water += leftMax - height[left];
      left += 1;
    } else {
      rightMax = Math.max(rightMax, height[right]);
      water += rightMax - height[right];
      right -= 1;
    }
  }
  return water;
}`,
      explanation: {
        en: 'Two-pointer invariant guarantees the limiting wall height in O(n) time and O(1) space.',
        bn: 'টু-পয়েন্টার নিয়মে O(n) সময় ও O(1) মেমোরিতে পানির পরিমাণ হিসাব করা হয়।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'n-queens-count',
    difficulty: 'Expert',
    category: 'functions-recursion',
    linkedTopicId: 'fn-advanced',
    xpReward: 180,
    title: {
      en: 'N-Queens Distinct Solutions Count',
      bn: 'N-কুইন্স সমাধান সংখ্যা',
    },
    description: {
      en: 'Write a function totalNQueens(n) that returns the number of distinct ways to place n queens on an n x n chessboard so that no two queens attack each other (same row, column, or diagonal).',
      bn: 'totalNQueens(n) ফাংশন লিখুন যা n x n দাবা বোর্ডে n-টি কুইন এমনভাবে বসানোর মোট উপায়ের সংখ্যা রিটার্ন করবে যাতে কেউ কাউকে আক্রমণ না করে।',
    },
    constraints: {
      en: ['1 <= n <= 10.'],
      bn: ['১ <= n <= ১০।'],
    },
    functionName: 'totalNQueens',
    starterCode: `function totalNQueens(n) {
  // Backtrack row by row tracking cols, diag1 (r - c), diag2 (r + c)
  
}`,
    examples: [
      {
        inputDisplay: 'totalNQueens(4)',
        outputDisplay: '2',
        explanation: {
          en: '4x4 board has 2 valid N-Queens arrangements.',
          bn: '৪x৪ বোর্ডে ২টি বৈধ সমাধান আছে।',
        },
      },
      {
        inputDisplay: 'totalNQueens(1)',
        outputDisplay: '1',
        explanation: {
          en: 'Single cell board has 1 solution.',
          bn: '১x১ বোর্ডে ১টি সমাধান।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: '4-Queens', bn: '৪-কুইন্স' }, args: [4], expected: 2 },
      { id: 'v2', label: { en: '1-Queen', bn: '১-কুইন' }, args: [1], expected: 1 },
    ],
    hiddenTests: [
      { id: 'h1', args: [2], expected: 0 },
      { id: 'h2', args: [3], expected: 0 },
      { id: 'h3', args: [8], expected: 92 },
    ],
    hints: {
      en: [
        'Use three Sets: cols, diag1 (r - c), and diag2 (r + c).',
      ],
      bn: [
        'কলাম এবং দুই কর্ণের (r - c ও r + c) জন্য ৩টি Set ব্যবহার করে ব্যাকট্র্যাক করুন।',
      ],
    },
    solution: {
      code: `function totalNQueens(n) {
  const cols = new Set();
  const diag1 = new Set();
  const diag2 = new Set();
  let count = 0;
  function place(r) {
    if (r === n) {
      count += 1;
      return;
    }
    for (let c = 0; c < n; c += 1) {
      if (cols.has(c) || diag1.has(r - c) || diag2.has(r + c)) continue;
      cols.add(c);
      diag1.add(r - c);
      diag2.add(r + c);
      place(r + 1);
      cols.delete(c);
      diag1.delete(r - c);
      diag2.delete(r + c);
    }
  }
  place(0);
  return count;
}`,
      explanation: {
        en: 'O(1) Set conflict checks make row-by-row backtracking fast and clean.',
        bn: 'Set দিয়ে O(1) সময়ে আক্রমণ যাচাই করায় ব্যাকট্র্যাকিং খুব দ্রুত চলে।',
      },
      timeComplexity: 'O(n!)',
      spaceComplexity: 'O(n)',
    },
  },
  {
    id: 'edit-distance-levenshtein',
    difficulty: 'Expert',
    category: 'strings',
    linkedTopicId: 'arr-multidimensional',
    xpReward: 180,
    title: {
      en: 'Edit Distance (Levenshtein)',
      bn: 'এডিট ডিসট্যান্স (Levenshtein)',
    },
    description: {
      en: 'Write a function minEditDistance(a, b) that returns the minimum number of single-character operations (insert, delete, or replace) required to transform string a into string b.',
      bn: 'minEditDistance(a, b) ফাংশন লিখুন যা স্ট্রিং a-কে স্ট্রিং b-তে রূপান্তর করতে ন্যূনতম কতটি একক-অক্ষর অপারেশন (insert, delete, replace) প্রয়োজন তা রিটার্ন করবে।',
    },
    constraints: {
      en: ['0 <= a.length, b.length <= 300.'],
      bn: ['০ <= দৈর্ঘ্য <= ৩০০।'],
    },
    functionName: 'minEditDistance',
    starterCode: `function minEditDistance(a, b) {
  // 2D DP table comparing prefixes of a and b
  
}`,
    examples: [
      {
        inputDisplay: 'minEditDistance("horse", "ros")',
        outputDisplay: '3',
        explanation: {
          en: 'horse -> rorse -> rose -> ros (3 edits).',
          bn: 'horse -> rorse -> rose -> ros (৩ ধাপ)।',
        },
      },
      {
        inputDisplay: 'minEditDistance("intention", "execution")',
        outputDisplay: '5',
        explanation: {
          en: 'Minimum 5 edits needed.',
          bn: 'ন্যূনতম ৫টি পরিবর্তন প্রয়োজন।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'horse -> ros', bn: 'horse -> ros' }, args: ['horse', 'ros'], expected: 3 },
      { id: 'v2', label: { en: 'intention -> execution', bn: 'intention -> execution' }, args: ['intention', 'execution'], expected: 5 },
    ],
    hiddenTests: [
      { id: 'h1', args: ['', 'abc'], expected: 3 },
      { id: 'h2', args: ['same', 'same'], expected: 0 },
    ],
    hints: {
      en: [
        'If a[i-1] === b[j-1], dp[i][j] = dp[i-1][j-1]; else 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]).',
      ],
      bn: [
        'অক্ষর মিললে dp[i-1][j-1], না মিললে insert/delete/replace-এর ন্যূনতমের সাথে ১ যোগ করুন।',
      ],
    },
    solution: {
      code: `function minEditDistance(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i += 1) dp[i][0] = i;
  for (let j = 0; j <= n; j += 1) dp[0][j] = j;
  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }
  return dp[m][n];
}`,
      explanation: {
        en: 'Classic Wagner-Fischer 2D DP calculates Levenshtein edit distance in O(m * n).',
        bn: '২ডি ডাইনামিক প্রোগ্রামিংয়ে O(m * n) সময়ে এডিট ডিসট্যান্স হিসাব করা হয়েছে।',
      },
      timeComplexity: 'O(m * n)',
      spaceComplexity: 'O(m * n)',
    },
  },
  {
    id: 'expression-evaluator-precedence',
    difficulty: 'Expert',
    category: 'debugging-algorithms',
    linkedTopicId: 'op-arithmetic',
    xpReward: 180,
    title: {
      en: 'Infix Math Expression Evaluator',
      bn: 'গাণিতিক এক্সপ্রেশন ইভ্যালুয়েটর',
    },
    description: {
      en: 'Write a function evalMathExpr(expr) WITHOUT using eval or new Function that evaluates a valid arithmetic expression containing non-negative integers, spaces, +, -, *, /, and parentheses (). Integer division truncates toward zero.',
      bn: 'evalMathExpr(expr) ফাংশন লিখুন (eval বা Function ছাড়াই) যা +, -, *, /, এবং বন্ধনী () যুক্ত বৈধ গাণিতিক স্ট্রিং হিসাব করে পূর্ণসংখ্যার ফল রিটার্ন করবে (ভাগের ফল শূন্যের দিকে ট্রাঙ্কেট হবে)।',
    },
    constraints: {
      en: ['Division by zero will not occur in valid test inputs.'],
      bn: ['ইনপুটে ০ দিয়ে ভাগ থাকবে না।'],
    },
    functionName: 'evalMathExpr',
    starterCode: `function evalMathExpr(expr) {
  // Parse with recursive descent or Shunting-Yard stacks
  
}`,
    examples: [
      {
        inputDisplay: 'evalMathExpr("(2 + 3) * 4 - 6 / 2")',
        outputDisplay: '17',
        explanation: {
          en: '5 * 4 - 3 = 17.',
          bn: '৫ * ৪ - ৩ = ১৭।',
        },
      },
      {
        inputDisplay: 'evalMathExpr("14 - 3 / 2")',
        outputDisplay: '13',
        explanation: {
          en: '3 / 2 truncates to 1; 14 - 1 = 13.',
          bn: '৩ / ২ = ১; ১৪ - ১ = ১৩।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Parentheses and precedence', bn: 'বন্ধনী ও অগ্রাধিকার' }, args: ['(2 + 3) * 4 - 6 / 2'], expected: 17 },
      { id: 'v2', label: { en: 'Truncated division', bn: 'পূর্ণসংখ্যা ভাগ' }, args: ['14 - 3 / 2'], expected: 13 },
    ],
    hiddenTests: [
      { id: 'h1', args: ['2*(5+5*2)/3+(6/2+8)'], expected: 21 },
      { id: 'h2', args: ['42'], expected: 42 },
    ],
    hints: {
      en: [
        'Use recursive descent: parseExpr() handles +/-, parseTerm() handles *//, parseFactor() handles numbers and (...).',
      ],
      bn: [
        'রিকার্সিভ ডিসেন্ট পার্সার দিয়ে +/–, */÷ এবং বন্ধনী আলাদা ধাপে প্রসেস করুন।',
      ],
    },
    solution: {
      code: `function evalMathExpr(expr) {
  let i = 0;
  const s = expr;
  const skipSpaces = () => {
    while (i < s.length && s[i] === ' ') i += 1;
  };
  function parseExpr() {
    let val = parseTerm();
    while (true) {
      skipSpaces();
      if (s[i] === '+') { i += 1; val += parseTerm(); }
      else if (s[i] === '-') { i += 1; val -= parseTerm(); }
      else break;
    }
    return val;
  }
  function parseTerm() {
    let val = parseFactor();
    while (true) {
      skipSpaces();
      if (s[i] === '*') { i += 1; val *= parseFactor(); }
      else if (s[i] === '/') { i += 1; val = Math.trunc(val / parseFactor()); }
      else break;
    }
    return val;
  }
  function parseFactor() {
    skipSpaces();
    if (s[i] === '(') {
      i += 1;
      const val = parseExpr();
      skipSpaces();
      if (s[i] === ')') i += 1;
      return val;
    }
    let num = 0;
    while (i < s.length && s[i] >= '0' && s[i] <= '9') {
      num = num * 10 + (s.charCodeAt(i) - 48);
      i += 1;
    }
    return num;
  }
  return parseExpr();
}`,
      explanation: {
        en: 'Recursive descent parser enforces operator precedence and nested parentheses cleanly.',
        bn: 'রিকার্সিভ ডিসেন্ট পার্সার স্বয়ংক্রিয়ভাবে অপারেটর প্রিসিডেন্স ও বন্ধনী নিয়ন্ত্রণ করে।',
      },
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(depth)',
    },
  },
  {
    id: 'median-two-sorted-arrays',
    difficulty: 'Expert',
    category: 'arrays',
    linkedTopicId: 'err-problem-solving',
    xpReward: 180,
    title: {
      en: 'Median of Two Sorted Arrays',
      bn: 'দুটি সর্টেড অ্যারের মধ্যক (Median)',
    },
    description: {
      en: 'Write a function findMedianSortedArrays(nums1, nums2) that returns the median of two ascending sorted arrays combined (return 0 if both are empty).',
      bn: 'findMedianSortedArrays(nums1, nums2) ফাংশন লিখুন যা দুটি সর্টেড অ্যারের সম্মিলিত মধ্যক (median) রিটার্ন করবে।',
    },
    constraints: {
      en: ['Both arrays are sorted ascending.'],
      bn: ['উভয় অ্যারে ছোট থেকে বড় ক্রমে সাজানো।'],
    },
    functionName: 'findMedianSortedArrays',
    starterCode: `function findMedianSortedArrays(nums1, nums2) {
  // Binary search partition on the smaller array
  
}`,
    examples: [
      {
        inputDisplay: 'findMedianSortedArrays([1, 3], [2])',
        outputDisplay: '2',
        explanation: {
          en: 'Combined [1, 2, 3] has median 2.',
          bn: 'মিলিত অ্যারে [১, ২, ৩]-এর মধ্যক ২।',
        },
      },
      {
        inputDisplay: 'findMedianSortedArrays([1, 2], [3, 4])',
        outputDisplay: '2.5',
        explanation: {
          en: 'Combined [1, 2, 3, 4] has median (2+3)/2 = 2.5.',
          bn: '(২ + ৩) / ২ = ২.৫।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Odd total length', bn: 'বিজোড় মোট দৈর্ঘ্য' }, args: [[1, 3], [2]], expected: 2 },
      { id: 'v2', label: { en: 'Even total length', bn: 'জোড় মোট দৈর্ঘ্য' }, args: [[1, 2], [3, 4]], expected: 2.5 },
    ],
    hiddenTests: [
      { id: 'h1', args: [[], [5]], expected: 5 },
      { id: 'h2', args: [[0, 0], [0, 0]], expected: 0 },
      { id: 'h3', args: [[], []], expected: 0 },
    ],
    hints: {
      en: [
        'Binary search partition index i in smaller array A, with j = Math.floor((m + n + 1) / 2) - i in B.',
      ],
      bn: [
        'ছোট অ্যারের ওপর বাইনারি সার্চ পার্টিশন ব্যবহার করে O(log(min(m, n))) সময়ে সমাধান করা যায়।',
      ],
    },
    solution: {
      code: `function findMedianSortedArrays(nums1, nums2) {
  if (nums1.length === 0 && nums2.length === 0) return 0;
  let A = nums1;
  let B = nums2;
  if (A.length > B.length) [A, B] = [B, A];
  const m = A.length;
  const n = B.length;
  const half = Math.floor((m + n + 1) / 2);
  let lo = 0;
  let hi = m;
  while (lo <= hi) {
    const i = Math.floor((lo + hi) / 2);
    const j = half - i;
    const aLeft = i > 0 ? A[i - 1] : -Infinity;
    const aRight = i < m ? A[i] : Infinity;
    const bLeft = j > 0 ? B[j - 1] : -Infinity;
    const bRight = j < n ? B[j] : Infinity;
    if (aLeft <= bRight && bLeft <= aRight) {
      if ((m + n) % 2 === 1) return Math.max(aLeft, bLeft);
      return (Math.max(aLeft, bLeft) + Math.min(aRight, bRight)) / 2;
    }
    if (aLeft > bRight) hi = i - 1;
    else lo = i + 1;
  }
  return 0;
}`,
      explanation: {
        en: 'Binary-search partitioning locates the exact median cut in O(log min(m, n)) time.',
        bn: 'বাইনারি সার্চ পার্টিশনের মাধ্যমে O(log min(m, n)) সময়ে মধ্যক নির্ণয় করা হয়েছে।',
      },
      timeComplexity: 'O(log min(m, n))',
      spaceComplexity: 'O(1)',
    },
  },
  {
    id: 'trie-prefix-operations',
    difficulty: 'Expert',
    category: 'objects-maps',
    linkedTopicId: 'obj-nested',
    xpReward: 180,
    title: {
      en: 'Trie Prefix Tree Simulator',
      bn: 'ট্রাই (Trie) প্রিফিক্স ট্রি সিমুলেটর',
    },
    description: {
      en: 'Write a function simulateTrie(operations) supporting ["insert", word], ["search", word], and ["startsWith", prefix]. Return an array of booleans for every "search" and "startsWith" operation.',
      bn: 'simulateTrie(operations) ফাংশন লিখুন যা ["insert", word], ["search", word] এবং ["startsWith", prefix] অপারেশন চালাবে এবং search ও startsWith-এর boolean ফলাফলগুলো অ্যারেতে রিটার্ন করবে।',
    },
    constraints: {
      en: ['Words contain lowercase English letters.'],
      bn: ['শব্দগুলো ছোট হাতের ইংরেজি অক্ষরে গঠিত।'],
    },
    functionName: 'simulateTrie',
    starterCode: `function simulateTrie(operations) {
  // Build nested object nodes with an end flag
  
}`,
    examples: [
      {
        inputDisplay: 'simulateTrie([["insert","apple"],["search","apple"],["search","app"],["startsWith","app"]])',
        outputDisplay: '[true, false, true]',
        explanation: {
          en: '"apple" is a word, "app" is only a prefix.',
          bn: '"apple" পূর্ণ শব্দ হিসেবে আছে, "app" কেবল প্রিফিক্স হিসেবে আছে।',
        },
      },
      {
        inputDisplay: 'simulateTrie([["insert","js"],["insert","json"],["search","json"]])',
        outputDisplay: '[true]',
        explanation: {
          en: '"json" was inserted.',
          bn: '"json" যোগ করা হয়েছিল।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Insert, search, startsWith', bn: 'ইনসার্ট ও সার্চ' }, args: [[['insert', 'apple'], ['search', 'apple'], ['search', 'app'], ['startsWith', 'app']]], expected: [true, false, true] },
      { id: 'v2', label: { en: 'Shared prefix words', bn: 'সাধারণ প্রিফিক্স' }, args: [[['insert', 'js'], ['insert', 'json'], ['search', 'json']]], expected: [true] },
    ],
    hiddenTests: [
      { id: 'h1', args: [[['search', 'empty'], ['startsWith', 'e']]], expected: [false, false] },
      { id: 'h2', args: [[['insert', 'code'], ['insert', 'coder'], ['search', 'code'], ['search', 'cod']]], expected: [true, false] },
    ],
    hints: {
      en: [
        'Each Trie node can be { children: {}, isEnd: false }.',
      ],
      bn: [
        'প্রতিটি নোডে { children: {}, isEnd: false } কাঠামো ব্যবহার করুন।',
      ],
    },
    solution: {
      code: `function simulateTrie(operations) {
  const root = { children: {}, isEnd: false };
  const results = [];
  for (const [op, word] of operations) {
    if (op === 'insert') {
      let node = root;
      for (const ch of word) {
        if (!node.children[ch]) node.children[ch] = { children: {}, isEnd: false };
        node = node.children[ch];
      }
      node.isEnd = true;
    } else if (op === 'search' || op === 'startsWith') {
      let node = root;
      let found = true;
      for (const ch of word) {
        if (!node.children[ch]) {
          found = false;
          break;
        }
        node = node.children[ch];
      }
      results.push(found && (op === 'startsWith' || node.isEnd));
    }
  }
  return results;
}`,
      explanation: {
        en: 'Character-indexed tree provides O(L) lookup per word or prefix.',
        bn: 'অক্ষরভিত্তিক ট্রি প্রতিটি শব্দ বা প্রিফিক্স O(L) সময়ে খুঁজে বের করে।',
      },
      timeComplexity: 'O(total chars)',
      spaceComplexity: 'O(total chars)',
    },
  },
  {
    id: 'shortest-path-unweighted-bfs',
    difficulty: 'Expert',
    category: 'debugging-algorithms',
    linkedTopicId: 'err-problem-solving',
    xpReward: 180,
    title: {
      en: 'Shortest Path in Binary Grid (BFS)',
      bn: 'বাইনারি গ্রিডে ক্ষুদ্রতম পথ (BFS)',
    },
    description: {
      en: 'Given an N x N grid of 0 (open) and 1 (blocked), write shortestGridPath(grid) returning the minimum number of cells in a path from top-left (0,0) to bottom-right (N-1,N-1) moving in 4 directions (up/down/left/right), or -1 if blocked or unreachable.',
      bn: 'shortestGridPath(grid) ফাংশন লিখুন: ০ (খোলা) ও ১ (বন্ধ) দিয়ে গঠিত N x N গ্রিডের (0,0) থেকে (N-1,N-1)-এ ৪ দিকে চলে যাওয়ার ক্ষুদ্রতম পথের ঘরের সংখ্যা রিটার্ন করুন, নতুবা -1।',
    },
    constraints: {
      en: ['If start (0,0) or end (N-1,N-1) is 1, return -1.'],
      bn: ['শুরু বা শেষের ঘর ১ হলে -1 রিটার্ন করুন।'],
    },
    functionName: 'shortestGridPath',
    starterCode: `function shortestGridPath(grid) {
  // Run 4-directional BFS from (0, 0)
  
}`,
    examples: [
      {
        inputDisplay: 'shortestGridPath([[0,0,0],[1,1,0],[0,0,0]])',
        outputDisplay: '5',
        explanation: {
          en: 'Path: (0,0)->(0,1)->(0,2)->(1,2)->(2,2) visits 5 cells.',
          bn: '(0,0) থেকে (2,2) পর্যন্ত ৫টি ঘর অতিক্রম করে।',
        },
      },
      {
        inputDisplay: 'shortestGridPath([[0,1],[1,0]])',
        outputDisplay: '-1',
        explanation: {
          en: 'No 4-directional path exists.',
          bn: '৪ দিকে চলার মতো কোনো খোলা পথ নেই।',
        },
      },
    ],
    visibleTests: [
      { id: 'v1', label: { en: 'Open path', bn: 'খোলা পথ' }, args: [[[0, 0, 0], [1, 1, 0], [0, 0, 0]]], expected: 5 },
      { id: 'v2', label: { en: 'Blocked path', bn: 'বন্ধ পথ' }, args: [[[0, 1], [1, 0]]], expected: -1 },
    ],
    hiddenTests: [
      { id: 'h1', args: [[[0]]], expected: 1 },
      { id: 'h2', args: [[[1]]], expected: -1 },
      { id: 'h3', args: [[[0, 0], [0, 0]]], expected: 3 },
    ],
    hints: {
      en: [
        'BFS guarantees the first visit to (N-1, N-1) uses the shortest distance.',
      ],
      bn: [
        'BFS-এ (N-1, N-1) ঘরে প্রথমবার পৌঁছানো মানেই সেটি ক্ষুদ্রতম পথ।',
      ],
    },
    solution: {
      code: `function shortestGridPath(grid) {
  const n = grid.length;
  if (n === 0 || grid[0][0] === 1 || grid[n - 1][n - 1] === 1) return -1;
  if (n === 1) return 1;
  const visited = Array.from({ length: n }, () => new Array(n).fill(false));
  visited[0][0] = true;
  const queue = [[0, 0, 1]];
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let head = 0;
  while (head < queue.length) {
    const [r, c, dist] = queue[head++];
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr === n - 1 && nc === n - 1) return dist + 1;
      if (nr >= 0 && nr < n && nc >= 0 && nc < n && !visited[nr][nc] && grid[nr][nc] === 0) {
        visited[nr][nc] = true;
        queue.push([nr, nc, dist + 1]);
      }
    }
  }
  return -1;
}`,
      explanation: {
        en: 'Breadth-first search explores cells layer by layer to find minimum steps in O(N^2).',
        bn: 'BFS স্তরে স্তরে অনুসন্ধান করে O(N^2) সময়ে ক্ষুদ্রতম পথ খুঁজে নেয়।',
      },
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(N^2)',
    },
  },
];
