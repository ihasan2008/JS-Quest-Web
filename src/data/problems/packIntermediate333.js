import { buildIntermediateExtraA } from './packIntermediateExtraA.js';
import { buildIntermediateExtraB } from './packIntermediateExtraB.js';

function jsonClone(val) {
  return JSON.parse(JSON.stringify(val));
}

function evalSolution(code, fnName, args) {
  const fn = new Function(`${code}\nreturn ${fnName};`)();
  return fn(...jsonClone(args));
}

function makeProblem({
  id,
  category,
  linkedTopicId,
  titleEn,
  titleBn,
  descEn,
  descBn,
  constraintEn = 'Inputs are valid finite JavaScript values.',
  constraintBn = 'ইনপুটগুলো বৈধ সসীম JavaScript মান।',
  functionName,
  params,
  starterComment,
  testArgsList,
  hintEn,
  hintBn,
  solutionCode,
  explanationEn,
  explanationBn,
  timeComplexity = 'O(n)',
  spaceComplexity = 'O(n)',
}) {
  const results = testArgsList.map((args) => evalSolution(solutionCode, functionName, args));
  const examples = [0, 1].map((idx) => ({
    inputDisplay: `${functionName}(${testArgsList[idx].map((a) => JSON.stringify(a)).join(', ')})`,
    outputDisplay: JSON.stringify(results[idx]),
    explanation: {
      en: `Calling ${functionName} returns ${JSON.stringify(results[idx])}.`,
      bn: `${functionName} ফাংশনটি ${JSON.stringify(results[idx])} রিটার্ন করে।`,
    },
  }));

  return {
    id,
    difficulty: 'Medium',
    category,
    linkedTopicId,
    xpReward: 50,
    title: { en: titleEn, bn: titleBn },
    description: { en: descEn, bn: descBn },
    constraints: { en: [constraintEn], bn: [constraintBn] },
    functionName,
    starterCode: `function ${functionName}(${params}) {\n  // ${starterComment}\n  \n}`,
    examples,
    visibleTests: [
      { id: 'v1', label: { en: 'Sample Case 1', bn: 'নমুনা কেস ১' }, args: testArgsList[0], expected: results[0] },
      { id: 'v2', label: { en: 'Sample Case 2', bn: 'নমুনা কেস ২' }, args: testArgsList[1], expected: results[1] },
    ],
    hiddenTests: [
      { id: 'h1', args: testArgsList[2], expected: results[2] },
      { id: 'h2', args: testArgsList[3], expected: results[3] },
      { id: 'h3', args: testArgsList[4], expected: results[4] },
    ],
    hints: { en: [hintEn], bn: [hintBn] },
    solution: {
      code: solutionCode,
      explanation: { en: explanationEn, bn: explanationBn },
      timeComplexity,
      spaceComplexity,
    },
  };
}

export function buildIntermediateProblemsPack() {
  const problems = [];

  // 1. Generalized Sliding Window, Frequency & Search Utilities (18 unique)
  const generalizedSpecs = [
    [
      'med-gen-max-win', 'arrays', 'arr-iteration', 'maxWindowSumK', 'nums, k',
      'Maximum Subarray Sum of Size K', 'K আকারের উইন্ডোর সর্বোচ্চ যোগফল',
      'Write a function maxWindowSumK(nums, k) returning the largest sum of k consecutive elements (0 if k <= 0 or nums.length < k).',
      'maxWindowSumK(nums, k) লিখুন যা পাশাপাশি kটি উপাদানের সর্বোচ্চ যোগফল রিটার্ন করবে।',
      'if (k <= 0 || nums.length < k) return 0;\n  let sum = 0;\n  for (let i = 0; i < k; i += 1) sum += nums[i];\n  let best = sum;\n  for (let i = k; i < nums.length; i += 1) {\n    sum += nums[i] - nums[i - k];\n    if (sum > best) best = sum;\n  }\n  return best;',
      [[[2, 1, 5, 1, 3, 2], 3], [[4, 2, 7], 3], [[1, 2], 4], [[-5, -2, -9, -1], 2], [[], 2]],
      'Compute initial k-element window sum, then slide subtracting leaving and adding entering elements.',
      'প্রথম kটি উপাদানের যোগফল নিয়ে স্লাইডিং উইন্ডো চালান।',
    ],
    [
      'med-gen-min-win', 'arrays', 'arr-iteration', 'minWindowSumK', 'nums, k',
      'Minimum Subarray Sum of Size K', 'K আকারের উইন্ডোর সর্বনিম্ন যোগফল',
      'Write a function minWindowSumK(nums, k) returning the smallest sum of k consecutive elements (0 if k <= 0 or nums.length < k).',
      'minWindowSumK(nums, k) লিখুন যা পাশাপাশি kটি উপাদানের সর্বনিম্ন যোগফল রিটার্ন করবে।',
      'if (k <= 0 || nums.length < k) return 0;\n  let sum = 0;\n  for (let i = 0; i < k; i += 1) sum += nums[i];\n  let best = sum;\n  for (let i = k; i < nums.length; i += 1) {\n    sum += nums[i] - nums[i - k];\n    if (sum < best) best = sum;\n  }\n  return best;',
      [[[4, -1, 2, 10, -3, 1], 3], [[5, 8], 2], [[5], 3], [[-2, -4, -1, -6], 2], [[], 2]],
      'Track minimum running sum across windows of length k.',
      'k দৈর্ঘ্যের উইন্ডোগুলোর মধ্যে সর্বনিম্ন যোগফল রাখুন।',
    ],
    [
      'med-gen-win-avg', 'arrays', 'arr-methods', 'countSubarraysAvgAtLeast', 'nums, k, minAvg',
      'Count K-Subarrays With Average >= Threshold', 'গড় >= সীমা এমন K-দৈর্ঘ্যের সাব-অ্যারে গণনা',
      'Write a function countSubarraysAvgAtLeast(nums, k, minAvg) counting contiguous subarrays of length k with average >= minAvg.',
      'countSubarraysAvgAtLeast(nums, k, minAvg) লিখুন যা গড় >= minAvg হওয়া k-দৈর্ঘ্যের সাব-অ্যারে গণনা করবে।',
      'if (k <= 0 || nums.length < k) return 0;\n  const need = k * minAvg;\n  let sum = 0;\n  for (let i = 0; i < k; i += 1) sum += nums[i];\n  let count = sum >= need ? 1 : 0;\n  for (let i = k; i < nums.length; i += 1) {\n    sum += nums[i] - nums[i - k];\n    if (sum >= need) count += 1;\n  }\n  return count;',
      [[[2, 2, 2, 2, 5, 5, 5, 8], 3, 4], [[11, 13, 17, 23, 29, 31, 7, 5, 2, 3], 3, 5], [[1, 2], 3, 1], [[], 2, 5], [[10, 10], 2, 10]],
      'Compare running window sum >= k * minAvg to avoid floating-point inaccuracy.',
      'দশমিক এড়াতে sum >= k * minAvg তুলনা করুন।',
    ],
    [
      'med-gen-min-subarr-len', 'arrays', 'cf-while', 'minLenSubarrayAtLeast', 'nums, target',
      'Shortest Positive Subarray With Sum >= Target', 'যোগফল >= লক্ষ্য ক্ষুদ্রতম সাব-অ্যারে দৈর্ঘ্য',
      'Write a function minLenSubarrayAtLeast(nums, target) for positive integers returning shortest subarray length with sum >= target (0 if none).',
      'minLenSubarrayAtLeast(nums, target) লিখুন যা >= target যোগফলের সবচেয়ে ছোট সাব-অ্যারের দৈর্ঘ্য দেবে।',
      'let left = 0, sum = 0, best = Infinity;\n  for (let right = 0; right < nums.length; right += 1) {\n    sum += nums[right];\n    while (sum >= target) {\n      best = Math.min(best, right - left + 1);\n      sum -= nums[left];\n      left += 1;\n    }\n  }\n  return best === Infinity ? 0 : best;',
      [[[2, 3, 1, 2, 4, 3], 7], [[1, 4, 4], 4], [[1, 1, 1, 1], 11], [[], 5], [[5, 5, 5], 10]],
      'Expand right pointer and greedily shrink left pointer while sum >= target.',
      'right বাড়িয়ে যোগ করুন এবং যোগফল >= target হলে left এগিয়ে আনুন।',
    ],
    [
      'med-gen-freq-ge', 'objects-maps', 'obj-iteration', 'sortedValuesFreqAtLeast', 'nums, minFreq',
      'Sorted Values Appearing >= K Times', 'কমপক্ষে K বার আসা সংখ্যার সজ্জিত তালিকা',
      'Write a function sortedValuesFreqAtLeast(nums, minFreq) returning sorted unique integers appearing at least minFreq times.',
      'sortedValuesFreqAtLeast(nums, minFreq) লিখুন যা কমপক্ষে minFreq বার আসা অনন্য সংখ্যাগুলো সাজিয়ে দেবে।',
      'const map = new Map();\n  for (const n of nums) map.set(n, (map.get(n) || 0) + 1);\n  const out = [];\n  for (const [k, v] of map.entries()) if (v >= minFreq) out.push(k);\n  return out.sort((a, b) => a - b);',
      [[[4, 1, 4, 2, 2, 2, 9, 4], 3], [[1, 2, 3, 4], 2], [[], 1], [[-5, -5, 0, -5], 2], [[7, 7, 8, 8], 2]],
      'Count occurrences in a Map, keep keys with count >= minFreq, and sort numerically.',
      'Map-এ গুনে >= minFreq মানগুলো ছোট থেকে বড় সাজান।',
    ],
    [
      'med-gen-mod-bucket', 'objects-maps', 'obj-key-value', 'remainderFrequencyMap', 'nums, mod',
      'Frequency Map of Remainders Modulo M', 'ভাগশেষ অনুযায়ী সংখ্যার ফ্রিকোয়েন্সি ম্যাপ',
      'Write a function remainderFrequencyMap(nums, mod) mapping each non-negative remainder ((n % mod) + mod) % mod to its count.',
      'remainderFrequencyMap(nums, mod) লিখুন যা প্রতিটি ভাগশেষের উপস্থিতি সংখ্যা অবজেক্টে রিটার্ন করবে।',
      'const out = {};\n  for (const n of nums) {\n    const r = ((n % mod) + mod) % mod;\n    out[r] = (out[r] || 0) + 1;\n  }\n  return out;',
      [[[0, 1, 2, 3, 4, 5], 3], [[10, 20, 30], 5], [[], 4], [[-1, 5, 11], 6], [[7, 14, 21], 7]],
      'Normalize negative remainders with ((n % mod) + mod) % mod and count in an object.',
      '((n % mod) + mod) % mod দিয়ে ভাগশেষ বের করে গণনা করুন।',
    ],
    [
      'med-gen-pair-sum', 'objects-maps', 'arr-methods', 'countPairsWithSum', 'nums, target',
      'Count Pairs (i < j) Summing to Target', 'লক্ষ্য যোগফল হওয়া জোড়া (i < j) গণনা',
      'Write a function countPairsWithSum(nums, target) returning how many index pairs i < j satisfy nums[i] + nums[j] === target.',
      'countPairsWithSum(nums, target) লিখুন যা nums[i] + nums[j] === target হওয়া জোড়ার সংখ্যা দেবে।',
      'const seen = new Map();\n  let total = 0;\n  for (const n of nums) {\n    total += seen.get(target - n) || 0;\n    seen.set(n, (seen.get(n) || 0) + 1);\n  }\n  return total;',
      [[[1, 5, 7, -1, 5], 6], [[2, 2, 2], 4], [[], 5], [[1, 2, 3], 10], [[-3, 8, 2, 3], 5]],
      'Add seen.get(target - n) || 0 before inserting n into the frequency Map.',
      'Map-এ (target - n) কতবার এসেছে যোগ করে তারপর n সংরক্ষণ করুন।',
    ],
    [
      'med-gen-rev-words', 'strings', 'arr-methods', 'reverseWordsMinLen', 'sentence, minLen',
      'Reverse Words With Length >= K', 'K বা বেশি অক্ষরের শব্দ উল্টানো',
      'Write a function reverseWordsMinLen(sentence, minLen) trimming spaces, reversing words with length >= minLen, and joining with single spaces.',
      'reverseWordsMinLen(sentence, minLen) লিখুন যা >= minLen দৈর্ঘ্যের শব্দ উল্টে স্পেস দিয়ে যুক্ত করবে।',
      "const t = sentence.trim();\n  if (!t) return '';\n  return t.split(/\\s+/).map((w) => (w.length >= minLen ? w.split('').reverse().join('') : w)).join(' ');",
      [['JavaScript algorithms practice', 5], ['Hi to all js devs', 3], ['', 2], ['  one  three  seven  ', 4], ['a', 2]],
      'Split trimmed string on /\\s+/ and reverse words meeting length >= minLen.',
      'শব্দের দৈর্ঘ্য >= minLen হলে উল্টে দিন।',
    ],
    [
      'med-gen-diag-sum', 'arrays', 'arr-multidimensional', 'diagonalMatrixSum', 'matrix',
      'Square Matrix Both Diagonals Sum', 'বর্গ ম্যাট্রিক্সের উভয় কর্ণের যোগফল',
      'Write a function diagonalMatrixSum(matrix) summing primary and secondary diagonals of an N x N matrix (counting center cell once if N is odd).',
      'diagonalMatrixSum(matrix) লিখুন যা N x N ম্যাট্রিক্সের উভয় কর্ণের যোগফল রিটার্ন করবে।',
      'const n = matrix.length;\n  let sum = 0;\n  for (let r = 0; r < n; r += 1) {\n    sum += matrix[r][r];\n    const c2 = n - 1 - r;\n    if (c2 !== r) sum += matrix[r][c2];\n  }\n  return sum;',
      [[[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], [[[1, 1], [1, 1]]], [[[5]]], [[]], [[[2, -1], [4, 3]]]],
      'Add matrix[r][r] and, when n - 1 - r !== r, add matrix[r][n - 1 - r].',
      'প্রতি সারিতে দুই কর্ণের মান নিন এবং কেন্দ্রের ঘর একবারই যোগ করুন।',
    ],
    [
      'med-gen-mat-scale', 'arrays', 'arr-multidimensional', 'scaleMatrixBy', 'mat, factor',
      'Scale Every Matrix Cell by Factor', 'ম্যাট্রিক্সের প্রতিটি ঘর নির্দিষ্ট গুণিতকে রূপান্তর',
      'Write a function scaleMatrixBy(mat, factor) returning a new 2D matrix with every entry multiplied by factor.',
      'scaleMatrixBy(mat, factor) লিখুন যা মূল ম্যাট্রিক্স ঠিক রেখে প্রতিটি মান factor দিয়ে গুণ করবে।',
      'return mat.map((row) => row.map((v) => v * factor));',
      [[[[1, 2], [3, 4]], 3], [[], 5], [[[0, -2]], 4], [[[5]], 0], [[[10, 20], [30, 40]], -1]],
      'Map rows and inner values cleanly to avoid mutating mat.',
      'মূল ম্যাট্রিক্স পরিবর্তন না করে প্রতিটি সারি ম্যাপ করুন।',
    ],
    [
      'med-gen-mat-above', 'arrays', 'arr-multidimensional', 'countMatrixGreaterThan', 'mat, threshold',
      'Count Matrix Elements Exceeding Threshold', 'ম্যাট্রিক্সে সীমার বড় উপাদান গণনা',
      'Write a function countMatrixGreaterThan(mat, threshold) returning how many values in 2D matrix mat are strictly > threshold.',
      'countMatrixGreaterThan(mat, threshold) লিখুন যা threshold-এর চেয়ে বড় ঘরের সংখ্যা গণনা করবে।',
      'let cnt = 0;\n  for (const row of mat) for (const v of row) if (v > threshold) cnt += 1;\n  return cnt;',
      [[[[1, 10, 12], [20, -3, 0]], 10], [[], 0], [[[15]], 5], [[[0, 0]], 0], [[[-1, 9]], 10]],
      'Traverse rows and increment counter when v > threshold.',
      'সব ঘর ঘুরে v > threshold শর্তে গণনা করুন।',
    ],
    [
      'med-gen-merge-gap', 'debugging-algorithms', 'arr-sorting', 'mergeIntervalsWithGap', 'intervals, gap',
      'Merge Intervals Within Gap Tolerance', 'নির্দিষ্ট ব্যবধানসহ ইন্টারভাল মার্জ',
      'Write a function mergeIntervalsWithGap(intervals, gap) merging intervals [s, e] whenever nextStart <= prevEnd + gap, without mutating inputs.',
      'mergeIntervalsWithGap(intervals, gap) লিখুন যা nextStart <= prevEnd + gap হলে ইন্টারভাল মার্জ করবে।',
      'if (!intervals.length) return [];\n  const sorted = intervals.map(([s, e]) => [s, e]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);\n  const out = [sorted[0]];\n  for (let i = 1; i < sorted.length; i += 1) {\n    const [s, e] = sorted[i];\n    const last = out[out.length - 1];\n    if (s <= last[1] + gap) last[1] = Math.max(last[1], e);\n    else out.push([s, e]);\n  }\n  return out;',
      [[[[1, 3], [5, 7], [15, 18]], 2], [[[10, 12], [1, 2], [2, 5]], 0], [[], 3], [[[1, 3], [8, 10]], 4], [[[0, 1], [20, 25]], 1]],
      'Clone and sort intervals by start, then check cur[0] <= last[1] + gap.',
      'সর্ট করে cur[0] <= last[1] + gap শর্তে মার্জ করুন।',
    ],
    [
      'med-gen-lower-bound', 'debugging-algorithms', 'arr-searching', 'lowerBoundIndex', 'sortedNums, target',
      'Binary Search Lower-Bound Index (>= Target)', 'বাইনারি সার্চে লোয়ার-বাউন্ড ইনডেক্স',
      'Write a function lowerBoundIndex(sortedNums, target) returning the leftmost index where sortedNums[i] >= target via binary search (-1 if none).',
      'lowerBoundIndex(sortedNums, target) লিখুন যা >= target মানের প্রথম ইনডেক্স (না থাকলে -১) রিটার্ন করবে।',
      'let lo = 0, hi = sortedNums.length - 1, ans = -1;\n  while (lo <= hi) {\n    const mid = (lo + hi) >> 1;\n    if (sortedNums[mid] >= target) { ans = mid; hi = mid - 1; }\n    else lo = mid + 1;\n  }\n  return ans;',
      [[[5, 10, 25, 50, 100], 20], [[10, 10, 10, 20], 10], [[], 5], [[1, 2, 3], 10], [[4, 9], 5]],
      'When sortedNums[mid] >= target, record ans = mid and move hi = mid - 1.',
      'sortedNums[mid] >= target হলে বাম দিকে খুঁজতে থাকুন।',
    ],
    [
      'med-gen-pair-diff', 'debugging-algorithms', 'arr-searching', 'hasSortedPairWithDiff', 'sortedNums, diff',
      'Detect Sorted Pair With Given Difference', 'সজ্জিত অ্যারেতে নির্দিষ্ট পার্থক্যের জোড়া',
      'Write a function hasSortedPairWithDiff(sortedNums, diff) returning true if ascending sortedNums has indices i !== j with sortedNums[j] - sortedNums[i] === Math.abs(diff).',
      'hasSortedPairWithDiff(sortedNums, diff) লিখুন যা দুটি ভিন্ন ইনডেক্সের পার্থক্য === |diff| হলে true দেবে।',
      'const target = Math.abs(diff);\n  let l = 0, r = 1;\n  while (r < sortedNums.length) {\n    if (l === r) { r += 1; continue; }\n    const d = sortedNums[r] - sortedNums[l];\n    if (d === target) return true;\n    if (d < target) r += 1;\n    else l += 1;\n  }\n  return false;',
      [[[1, 4, 20, 30], 16], [[2, 2, 2], 0], [[], 3], [[0, 7], 7], [[-10, -3, 1], 5]],
      'Use two pointers l = 0, r = 1 ensuring l !== r.',
      'l = 0 ও r = 1 পয়েন্টার দিয়ে পার্থক্য খুঁজুন।',
    ],
    [
      'med-gen-max-chunk', 'arrays', 'arr-iteration', 'maxChunkSum', 'nums, chunkSize',
      'Maximum Sum Among Fixed-Size Array Chunks', 'নির্দিষ্ট আকারের চাঙ্কগুলোর সর্বোচ্চ যোগফল',
      'Write a function maxChunkSum(nums, chunkSize) splitting nums into consecutive chunks of size chunkSize and returning highest chunk sum (0 if empty/invalid).',
      'maxChunkSum(nums, chunkSize) লিখুন যা chunkSize আকারের চাঙ্কগুলোর মধ্যে সর্বোচ্চ যোগফল রিটার্ন করবে।',
      'if (!nums.length || chunkSize <= 0) return 0;\n  let best = -Infinity;\n  for (let i = 0; i < nums.length; i += chunkSize) {\n    let s = 0;\n    for (let j = i; j < i + chunkSize && j < nums.length; j += 1) s += nums[j];\n    if (s > best) best = s;\n  }\n  return best;',
      [[[1, 2, 3, 4, 5, 6, 7], 3], [[-5, -2, -9], 2], [[], 3], [[12], 5], [[4, -1, 8, 2, 9], 2]],
      'Advance outer index by chunkSize and sum each slice.',
      'লুপ ইনডেক্স chunkSize করে বাড়িয়ে প্রতিটি চাঙ্কের যোগফল নিন।',
    ],
    [
      'med-gen-bracket-depth', 'functions-recursion', 'cf-while', 'maxBracketNestingDepth', 'str',
      'Maximum Valid Bracket Nesting Depth', 'সুষম ব্র্যাকেট নেস্টিংয়ের সর্বোচ্চ গভীরতা',
      'Write a function maxBracketNestingDepth(str) validating (), [], {} brackets and returning max nesting depth, or -1 if invalid.',
      'maxBracketNestingDepth(str) লিখুন যা ব্র্যাকেট বৈধ হলে সর্বোচ্চ নেস্টিং গভীরতা এবং অবৈধ হলে -১ রিটার্ন করবে।',
      "const pairs = { ')': '(', ']': '[', '}': '{' };\n  const opens = new Set(['(', '[', '{']);\n  const stack = [];\n  let maxD = 0;\n  for (const ch of str) {\n    if (opens.has(ch)) { stack.push(ch); if (stack.length > maxD) maxD = stack.length; }\n    else if (pairs[ch] && stack.pop() !== pairs[ch]) return -1;\n  }\n  return stack.length === 0 ? maxD : -1;",
      [['({[]})'], ['([)]'], [''], ['a(b[c]d){e}'], ['(((']],
      'Track peak stack length while matching opening and closing brackets.',
      'স্ট্যাক দিয়ে ব্র্যাকেট মিলিয়ে সর্বোচ্চ গভীরতা সংরক্ষণ করুন।',
    ],
    [
      'med-gen-depth-sum', 'functions-recursion', 'fn-recursive-call', 'depthWeightedNestedSum', 'arr',
      'Depth-Weighted Nested Array Sum', 'গভীরতা-ভিত্তিক নেস্টেড অ্যারে যোগফল',
      'Write a recursive function depthWeightedNestedSum(arr) multiplying each integer by its nesting depth (top-level depth = 1).',
      'depthWeightedNestedSum(arr) লিখুন যা প্রতিটি সংখ্যাকে তার গভীরতা দিয়ে গুণ করে যোগফল রিটার্ন করবে।',
      'function walk(list, d) {\n    let s = 0;\n    for (const item of list) s += Array.isArray(item) ? walk(item, d + 1) : item * d;\n    return s;\n  }\n  return walk(arr, 1);',
      [[[1, [2, [3]]]], [[[1, 1], 2]], [[]], [[5]], [[[1, [2, 3], [4]]]]],
      'Recurse with helper walk(list, depth) starting at depth = 1.',
      'depth = 1 দিয়ে শুরু করে রিকার্সন ব্যবহার করুন।',
    ],
    [
      'med-gen-nested-lt', 'functions-recursion', 'fn-recursive-call', 'countNestedBelow', 'arr, limit',
      'Count Nested Array Integers Below Limit', 'নেস্টেড অ্যারেতে সীমার ছোট সংখ্যা গণনা',
      'Write a recursive function countNestedBelow(arr, limit) counting all numbers strictly less than limit at any depth.',
      'countNestedBelow(arr, limit) লিখুন যা যেকোনো স্তরে limit-এর ছোট সংখ্যা গণনা করবে।',
      "let c = 0;\n  for (const item of arr) {\n    if (Array.isArray(item)) c += countNestedBelow(item, limit);\n    else if (typeof item === 'number' && item < limit) c += 1;\n  }\n  return c;",
      [[[1, [10, [9]], [15]], 10], [[], 5], [[[-5]], 0], [[20, 21], 20], [[2, [3, [8]]], 10]],
      'Recurse into nested arrays and increment count when item < limit.',
      'Array.isArray হলে রিকার্স করুন, নতুবা item < limit যাচাই করুন।',
    ],
  ];

  for (const [
    id, category, linkedTopicId, fn, params,
    titleEn, titleBn, descEn, descBn, body, tests, hintEn, hintBn,
  ] of generalizedSpecs) {
    problems.push(
      makeProblem({
        id,
        category,
        linkedTopicId,
        titleEn,
        titleBn,
        descEn,
        descBn,
        functionName: fn,
        params,
        starterComment: titleEn,
        testArgsList: tests,
        hintEn,
        hintBn,
        solutionCode: `function ${fn}(${params}) {\n  ${body}\n}`,
        explanationEn: `${titleEn} solved cleanly without mutating inputs.`,
        explanationBn: `${titleBn} সঠিকভাবে ও মূল ইনপুট অপরিবর্তিত রেখে সমাধান করা হয়েছে।`,
      })
    );
  }

  // 2. Named String Challenges (14 unique)
  const namedStrMed = [
    ['camel-snake', 'camelToSnakeCase', 'str', 'CamelCase to snake_case', 'camelCase থেকে snake_case', 'Convert a camelCase identifier into lowercase snake_case.', 'camelCase স্ট্রিংকে snake_case-এ রূপান্তর করুন।', "return str.replace(/([A-Z])/g, '_$1').toLowerCase();", [['helloWorld'], ['getUserId'], ['simple'], ['parseJsonData'], ['aB']]],
    ['snake-camel', 'snakeToCamelCase', 'str', 'snake_case to camelCase', 'snake_case থেকে camelCase', 'Convert lowercase snake_case segments into camelCase.', 'snake_case স্ট্রিংকে camelCase-এ রূপান্তর করুন।', "return str.replace(/_+([a-z0-9])/g, (_, ch) => ch.toUpperCase());", [['hello_world'], ['get_user_id'], ['simple'], ['a_b_c'], ['']]],
    ['vowel-triples', 'countVowelTriples', 'str', 'Count 3-Vowel Substrings', 'টানা ৩ স্বরবর্ণ সাবস্ট্রিং গণনা', 'Count overlapping substrings of length 3 in str made entirely of vowels (a,e,i,o,u).', 'দৈর্ঘ্য ৩-এর সম্পূর্ণ স্বরবর্ণ সাবস্ট্রিং গণনা করুন।', "const v = new Set(['a', 'e', 'i', 'o', 'u']);\n  const s = str.toLowerCase();\n  let c = 0;\n  for (let i = 0; i <= s.length - 3; i += 1) {\n    if (v.has(s[i]) && v.has(s[i + 1]) && v.has(s[i + 2])) c += 1;\n  }\n  return c;", [['beautiful'], ['aeioux'], ['abc'], [''], ['Queueing']]],
    ['mask-card', 'maskCardLastFour', 'digits', 'Mask Card Digits Except Last 4', 'শেষ ৪ অঙ্ক রেখে কার্ড নম্বর মাস্ক', 'Strip non-digits; if <= 4 chars return cleaned digits, else mask all leading digits with "*".', 'শেষ ৪ অঙ্ক রেখে আগের সব অঙ্ক "*" দিয়ে ঢেকে দিন।', "const d = String(digits).replace(/\\D/g, '');\n  if (d.length <= 4) return d;\n  return '*'.repeat(d.length - 4) + d.slice(-4);", [['4111-1111-1111-4242'], ['1234'], [''], ['550012349876'], ['12']]],
    ['palindromic-words', 'countPalindromicWords', 'sentence', 'Count Palindromic Words', 'প্যালিনড্রোম শব্দ গণনা', 'Count case-insensitive non-empty words in sentence that read the same backward.', 'বাক্যে মোট কয়টি প্যালিনড্রোম শব্দ আছে গণনা করুন।', "const words = sentence.trim().toLowerCase().split(/\\s+/).filter(Boolean);\n  return words.filter((w) => w === w.split('').reverse().join('')).length;", [['Mom and dad saw racecar'], ['hello world'], [''], ['Level Noon civic'], ['a']]],
    ['is-subseq', 'isSubsequenceStr', 's, t', 'Check String Subsequence', 'সাবসিকোয়েন্স স্ট্রিং যাচাই', 'Return true if s is a subsequence of t (characters appear in order, not necessarily contiguous).', 's স্ট্রিংটি t-এর সাবসিকোয়েন্স হলে true রিটার্ন করুন।', 'let i = 0;\n  for (let j = 0; j < t.length && i < s.length; j += 1) {\n    if (s[i] === t[j]) i += 1;\n  }\n  return i === s.length;', [['ace', 'abcde'], ['aec', 'abcde'], ['', 'abc'], ['abc', ''], ['js', 'javascript']]],
    ['sort-words-len', 'sortWordsByLenAsc', 'sentence', 'Sort Words by Length Ascending', 'দৈর্ঘ্য অনুযায়ী শব্দ সাজানো', 'Split trimmed sentence into words and sort by length ascending (preserve order on ties).', 'শব্দগুলোকে দৈর্ঘ্যের ছোট থেকে বড় ক্রমে সাজিয়ে অ্যারে দিন।', "const t = sentence.trim();\n  if (!t) return [];\n  return t.split(/\\s+/).sort((a, b) => a.length - b.length);", [['JavaScript is very fun'], ['one'], [''], ['bbb a cc'], ['   ']]],
    ['extract-hashtags', 'extractHashtagsList', 'text', 'Extract Hashtags From Post', 'পোস্ট থেকে হ্যাশট্যাগ বের করা', 'Return lowercase words starting with "#" (only alphanumeric/underscore after #) in order.', 'টেক্সট থেকে "#" যুক্ত ট্যাগগুলো ছোট হাতের অক্ষরে বের করুন।', "return text.match(/#[a-zA-Z0-9_]+/g)?.map((t) => t.toLowerCase()) || [];", [['Learning #JavaScript and #Coding_101!'], ['no tags'], [''], ['#JS #js2'], ['#! invalid #ok']]],
    ['parse-ini-lines', 'parseIniLinePairs', 'text', 'Parse Key=Value Configuration Lines', 'Key=Value কনফিগ লাইন পার্স', 'Parse multiline "key=value" lines (ignoring blank lines and lines without "=") into an object.', 'একাধিক লাইনের key=value টেক্সট অবজেক্টে রূপান্তর করুন।', "const out = {};\n  for (const line of text.split(/\\r?\\n/)) {\n    const idx = line.indexOf('=');\n    if (idx > 0) {\n      const k = line.slice(0, idx).trim();\n      const v = line.slice(idx + 1).trim();\n      if (k) out[k] = v;\n    }\n  }\n  return out;", [['host=localhost\nport=3000'], ['\n#comment\nmode=prod'], [''], ['a=1=2'], ['invalid']]],
    ['strip-tags', 'stripHtmlAngleTags', 'html', 'Strip Simple HTML Tags', 'সাধারণ HTML ট্যাগ অপসারণ', 'Remove all `<...>` tags from html and trim surrounding spaces.', 'সব `<...>` ট্যাগ বাদ দিয়ে ভেতরের টেক্সট রিটার্ন করুন।', "return html.replace(/<[^>]*>/g, '').trim();", [['<p>Hello <b>JS</b></p>'], ['plain text'], [''], ['<div><span></span></div>'], ['  <h1>Title</h1> ']]],
    ['balanced-paren-pairs', 'countBalancedParenPairs', 's', 'Count Matching () Pairs', 'সঠিক () জোড়ার সংখ্যা গণনা', 'Count how many valid matching "(" and ")" pairs exist in s (ignore unmatched parentheses).', 'মোট কয়টি বৈধ "()" জোড়া আছে তা গণনা করুন।', "let open = 0;\n  let pairs = 0;\n  for (const ch of s) {\n    if (ch === '(') open += 1;\n    else if (ch === ')' && open > 0) { open -= 1; pairs += 1; }\n  }\n  return pairs;", [['(()())'], [')('], [''], ['((a))()'], [')))']]],
    ['longest-word-len', 'longestWordLengthInStr', 'sentence', 'Length of Longest Word', 'সবচেয়ে বড় শব্দের দৈর্ঘ্য', 'Return the character length of the longest whitespace-separated word in sentence (0 if blank).', 'সবচেয়ে দীর্ঘ শব্দের অক্ষর সংখ্যা রিটার্ন করুন।', "const t = sentence.trim();\n  if (!t) return 0;\n  return Math.max(...t.split(/\\s+/).map((w) => w.length));", [['JavaScript programming quest'], ['hi'], [''], ['  one   longestword  '], ['a b c']]],
    ['rev-only-letters', 'reverseOnlyLetters', 's', 'Reverse Only Alphabetic Letters', 'শুধু ইংরেজি অক্ষর উল্টানো', 'Reverse only A-Z/a-z characters in s while keeping non-letters in their original indices.', 'নন-লেটার অক্ষরগুলোর জায়গা ঠিক রেখে শুধু ইংরেজি অক্ষর উল্টে দিন।', "const chars = s.split('');\n  const isL = (c) => /[a-zA-Z]/.test(c);\n  let l = 0;\n  let r = chars.length - 1;\n  while (l < r) {\n    if (!isL(chars[l])) l += 1;\n    else if (!isL(chars[r])) r -= 1;\n    else { [chars[l], chars[r]] = [chars[r], chars[l]]; l += 1; r -= 1; }\n  }\n  return chars.join('');", [['a-bC-dEf-ghIj'], ['ab-cd'], ['123'], [''], ['Test1ng-Leet=code-Q!']]],
    ['most-freq-word', 'mostFrequentWord', 'sentence', 'Most Frequent Lowercase Word', 'সবচেয়ে বেশি আসা শব্দ', 'Return the most frequent lowercase word in sentence (first encountered on ties, "" if blank).', 'সবচেয়ে বেশিবার আসা শব্দটি রিটার্ন করুন।', "const t = sentence.trim().toLowerCase();\n  if (!t) return '';\n  const counts = new Map();\n  let best = '';\n  let bestCnt = 0;\n  for (const w of t.split(/\\s+/)) {\n    const c = (counts.get(w) || 0) + 1;\n    counts.set(w, c);\n    if (c > bestCnt) { bestCnt = c; best = w; }\n  }\n  return best;", [['js is fun and js works'], ['one'], [''], ['A b A b c'], ['  ']]],
  ];

  for (const [id, fn, params, titleEn, titleBn, descEn, descBn, body, tests] of namedStrMed) {
    problems.push(
      makeProblem({
        id: `med-str-${id}`,
        category: 'strings',
        linkedTopicId: 'data-type-string',
        titleEn,
        titleBn,
        descEn: `Write a function ${fn}(${params}). ${descEn}`,
        descBn: `${fn}(${params}) ফাংশন লিখুন। ${descBn}`,
        functionName: fn,
        params,
        starterComment: descEn,
        testArgsList: tests,
        hintEn: 'Handle empty/whitespace cases cleanly and manipulate characters or regex matches carefully.',
        hintBn: 'খালি স্ট্রিং সামলান এবং লুপ বা রেজেক্স ব্যবহার করুন।',
        solutionCode: `function ${fn}(${params}) {\n  ${body}\n}`,
        explanationEn: 'Processes string structure in linear or near-linear time.',
        explanationBn: 'স্ট্রিং বিশ্লেষণ ও রূপান্তর সফলভাবে সম্পন্ন হয়েছে।',
      })
    );
  }

  // 3. 2D Matrices & Grid Logic (12 unique)
  const namedMatrix = [
    ['row-sums', 'sumEachMatrixRow', 'mat', 'Sum of Each Matrix Row', 'প্রতি সারির যোগফল', 'Return an array where index r holds the sum of row r in mat.', 'প্রতিটি সারির যোগফলের অ্যারে রিটার্ন করুন।', 'return mat.map((row) => row.reduce((a, b) => a + b, 0));', [[[[1, 2, 3], [4, 5, 6]]], [[]], [[[5]]], [[[-1, 1], [2, -2]]], [[[0, 0]]]]],
    ['col-sums', 'sumEachMatrixCol', 'mat', 'Sum of Each Matrix Column', 'প্রতি কলামের যোগফল', 'Return an array of column sums for rectangular matrix mat ([] if empty).', 'প্রতিটি কলামের যোগফলের অ্যারে রিটার্ন করুন।', 'if (!mat.length || !mat[0].length) return [];\n  const cols = mat[0].length;\n  const res = new Array(cols).fill(0);\n  for (const row of mat) for (let c = 0; c < cols; c += 1) res[c] += row[c];\n  return res;', [[[[1, 2, 3], [4, 5, 6]]], [[]], [[[5, 10]]], [[[1], [2], [3]]], [[[-1, 4], [1, -4]]]]],
    ['row-maxes', 'maxEachMatrixRow', 'mat', 'Maximum Value in Each Row', 'প্রতি সারির সর্বোচ্চ মান', 'Return an array containing the maximum element from each non-empty row.', 'প্রতিটি সারির সর্বোচ্চ মান নিয়ে অ্যারে রিটার্ন করুন।', 'return mat.map((row) => Math.max(...row));', [[[[1, 9, 3], [4, 5, 2]]], [[]], [[[-5, -2]]], [[[7]]], [[[0, 0], [10, 20]]]]],
    ['count-zeros', 'countMatrixZeros', 'mat', 'Count Zeros in 2D Matrix', 'ম্যাট্রিক্সে শূন্য গণনা', 'Return how many entries in 2D array mat are strictly === 0.', '২ডি ম্যাট্রিক্সে মোট কয়টি ০ আছে গণনা করুন।', 'let c = 0;\n  for (const row of mat) for (const v of row) if (v === 0) c += 1;\n  return c;', [[[[0, 1, 0], [2, 0, 3]]], [[]], [[[1, 2], [3, 4]]], [[[0]]], [[[0, 0], [0, 0]]]]],
    ['is-identity', 'isIdentitySquareMatrix', 'mat', 'Check Identity Matrix', 'আইডেন্টিটি ম্যাট্রিক্স যাচাই', 'Return true if non-empty square matrix mat has 1s on main diagonal and 0s elsewhere.', 'মূল কর্ণে ১ এবং বাকি সব ঘরে ০ হলে true রিটার্ন করুন।', 'const n = mat.length;\n  if (n === 0) return false;\n  for (let r = 0; r < n; r += 1) {\n    if (mat[r].length !== n) return false;\n    for (let c = 0; c < n; c += 1) if (mat[r][c] !== (r === c ? 1 : 0)) return false;\n  }\n  return true;', [[[[1, 0], [0, 1]]], [[[1, 0, 0], [0, 1, 0], [0, 0, 1]]], [[[1, 1], [0, 1]]], [[]], [[[1]]]]],
    ['is-symmetric', 'isSymmetricSquareMatrix', 'mat', 'Check Symmetric Square Matrix', 'প্রতিসম ম্যাট্রিক্স যাচাই', 'Return true if square matrix mat equals its transpose (mat[r][c] === mat[c][r]).', 'mat[r][c] === mat[c][r] হলে true রিটার্ন করুন।', 'const n = mat.length;\n  for (let r = 0; r < n; r += 1) {\n    if (mat[r].length !== n) return false;\n    for (let c = r + 1; c < n; c += 1) if (mat[r][c] !== mat[c][r]) return false;\n  }\n  return true;', [[[[1, 2], [2, 1]]], [[[1, 2], [3, 1]]], [[]], [[[5]]], [[[1, 2, 3], [2, 4, 5], [3, 5, 6]]]]],
    ['rotate-90-cw', 'rotateMatrixClockwise90', 'mat', 'Rotate Square Matrix 90° Clockwise', 'ম্যাট্রিক্স ৯০° ডানে ঘোরানো', 'Return a new square matrix rotated 90 degrees clockwise without mutating mat.', 'মূল ম্যাট্রিক্স পরিবর্তন না করে ৯০ ডিগ্রি ডানে ঘোরানো কপি দিন।', 'const n = mat.length;\n  const res = Array.from({ length: n }, () => new Array(n));\n  for (let r = 0; r < n; r += 1) for (let c = 0; c < n; c += 1) res[c][n - 1 - r] = mat[r][c];\n  return res;', [[[[1, 2], [3, 4]]], [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], [[]], [[[9]]], [[[1, 0], [0, 1]]]]],
    ['flatten-rows', 'flattenMatrixByRows', 'mat', 'Flatten Matrix in Row-Major Order', 'ম্যাট্রিক্সকে এক মাত্রায় রূপান্তর', 'Return a 1D array of all elements in mat reading row by row.', 'সারি অনুযায়ী সব উপাদান ১ডি অ্যারেতে রিটার্ন করুন।', 'const out = [];\n  for (const row of mat) for (const v of row) out.push(v);\n  return out;', [[[[1, 2], [3, 4]]], [[]], [[[5, 6, 7]]], [[[1], [2]]], [[[]]]]],
    ['border-sum', 'sumMatrixBorder', 'mat', 'Sum Border Cells of Matrix', 'ম্যাট্রিক্সের প্রান্তীয় ঘরের যোগফল', 'Sum all elements on the outer boundary of rectangular matrix mat (count corners once).', 'ম্যাট্রিক্সের বাইরের প্রান্তের সব ঘরের যোগফল রিটার্ন করুন।', 'const R = mat.length;\n  if (!R || !mat[0].length) return 0;\n  const C = mat[0].length;\n  let sum = 0;\n  for (let r = 0; r < R; r += 1) {\n    for (let c = 0; c < C; c += 1) {\n      if (r === 0 || r === R - 1 || c === 0 || c === C - 1) sum += mat[r][c];\n    }\n  }\n  return sum;', [[[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], [[[10]]], [[]], [[[1, 2], [3, 4]]], [[[2, 2, 2, 2], [2, 9, 9, 2], [2, 2, 2, 2]]]]],
    ['saddle-points', 'countMatrixSaddlePoints', 'mat', 'Count Matrix Saddle Points', 'ম্যাট্রিক্সের স্যাডল পয়েন্ট গণনা', 'Count cells (r, c) that are strictly the minimum (<=) in their row and maximum (>=) in their column.', 'নিজের সারির সর্বনিম্ন ও কলামের সর্বোচ্চ ঘরগুলো গণনা করুন।', 'const R = mat.length;\n  if (!R || !mat[0].length) return 0;\n  const C = mat[0].length;\n  const rowMin = mat.map((row) => Math.min(...row));\n  const colMax = Array.from({ length: C }, (_, c) => Math.max(...mat.map((row) => row[c])));\n  let count = 0;\n  for (let r = 0; r < R; r += 1) for (let c = 0; c < C; c += 1) if (mat[r][c] === rowMin[r] && mat[r][c] === colMax[c]) count += 1;\n  return count;', [[[[3, 7, 8], [9, 11, 13], [15, 16, 17]]], [[[1, 2], [3, 4]]], [[]], [[[5]]], [[[7, 7], [7, 7]]]]],
    ['max-row-idx', 'rowIndexMaxSum', 'mat', 'Index of Row With Highest Sum', 'সর্বোচ্চ যোগফলের সারির ইনডেক্স', 'Return 0-based index of row with largest sum (-1 if empty, first on ties).', 'সবচেয়ে বড় যোগফলবিশিষ্ট সারির ইনডেক্স রিটার্ন করুন।', 'if (!mat.length) return -1;\n  let bestIdx = 0;\n  let bestSum = -Infinity;\n  for (let r = 0; r < mat.length; r += 1) {\n    const s = mat[r].reduce((a, b) => a + b, 0);\n    if (s > bestSum) { bestSum = s; bestIdx = r; }\n  }\n  return bestIdx;', [[[[1, 2], [10, 20], [5, 5]]], [[]], [[[0, 0], [0, 0]]], [[[-5], [-2]]], [[[8, 1]]]]],
    ['diag-diff', 'matrixPrimarySecondaryDiff', 'mat', 'Absolute Difference of Matrix Diagonals', 'দুই কর্ণের যোগফলের পরম পার্থক্য', 'Return Math.abs(primaryDiagonalSum - secondaryDiagonalSum) for square matrix mat.', 'প্রধান ও গৌণ কর্ণের যোগফলের পরম পার্থক্য রিটার্ন করুন।', 'let p = 0;\n  let s = 0;\n  const n = mat.length;\n  for (let i = 0; i < n; i += 1) { p += mat[i][i]; s += mat[i][n - 1 - i]; }\n  return Math.abs(p - s);', [[[[11, 2, 4], [4, 5, 6], [10, 8, -12]]], [[]], [[[5]]], [[[1, 2], [3, 4]]], [[[1, 0], [0, 1]]]]],
  ];

  for (const [id, fn, params, titleEn, titleBn, descEn, descBn, body, tests] of namedMatrix) {
    problems.push(
      makeProblem({
        id: `med-mat-${id}`,
        category: 'arrays',
        linkedTopicId: 'arr-multidimensional',
        titleEn,
        titleBn,
        descEn: `Write a function ${fn}(${params}). ${descEn}`,
        descBn: `${fn}(${params}) ফাংশন লিখুন। ${descBn}`,
        functionName: fn,
        params,
        starterComment: descEn,
        testArgsList: tests,
        hintEn: 'Iterate over row and column indices carefully and check for empty matrices.',
        hintBn: 'সারি ও কলাম ইনডেক্স দিয়ে লুপ চালান এবং খালি ম্যাট্রিক্স যাচাই করুন।',
        solutionCode: `function ${fn}(${params}) {\n  ${body}\n}`,
        explanationEn: 'Traverses the 2D grid cleanly without mutating the original matrix.',
        explanationBn: 'মূল ম্যাট্রিক্স অপরিবর্তিত রেখে ২ডি গ্রিড প্রক্রিয়াকরণ করা হয়েছে।',
      })
    );
  }

  // 4. Two Pointers & Binary Search Challenges (7 unique)
  const namedPtrMed = [
    ['two-sum-sorted-vals', 'twoSumSortedValues', 'sortedNums, target', 'Two Sum Sorted Values Pair', 'সজ্জিত অ্যারেতে লক্ষ্য যোগফল জোড়া', 'Return [a, b] (the two values, a <= b) summing to target in ascending sortedNums, or null.', 'সজ্জিত অ্যারেতে target-এর সমান মানের জোড়া [a, b] বা null রিটার্ন করুন।', 'let l = 0;\n  let r = sortedNums.length - 1;\n  while (l < r) {\n    const s = sortedNums[l] + sortedNums[r];\n    if (s === target) return [sortedNums[l], sortedNums[r]];\n    if (s < target) l += 1;\n    else r -= 1;\n  }\n  return null;', [[[1, 3, 4, 7, 11], 11], [[2, 5, 9], 20], [[], 5], [[-4, -1, 0, 3], -1], [[5, 5], 10]]],
    ['sort-colors', 'sortColorsThreeWay', 'nums', 'Dutch National Flag Sort (0, 1, 2)', '০, ১, ২ তিন-পথে সর্ট', 'Return a sorted copy of an array containing only 0s, 1s, and 2s in O(n) time.', '০, ১ ও ২-এর অ্যারে O(n) সময়ে সাজিয়ে নতুন কপি দিন।', 'const res = [...nums];\n  let lo = 0;\n  let mid = 0;\n  let hi = res.length - 1;\n  while (mid <= hi) {\n    if (res[mid] === 0) { [res[lo], res[mid]] = [res[mid], res[lo]]; lo += 1; mid += 1; }\n    else if (res[mid] === 1) mid += 1;\n    else { [res[mid], res[hi]] = [res[hi], res[mid]]; hi -= 1; }\n  }\n  return res;', [[[2, 0, 2, 1, 1, 0]], [[2, 0, 1]], [[]], [[1, 1, 1]], [[2, 1, 0]]]],
    ['peak-index', 'findPeakIndex', 'nums', 'Find Peak Element Index', 'পিক উপাদানের ইনডেক্স নির্ণয়', 'Return the index of any peak element strictly greater than its neighbors (-1 if empty).', 'প্রতিবেশীর চেয়ে বড় এমন একটি পিক ইনডেক্স রিটার্ন করুন।', 'if (!nums.length) return -1;\n  let lo = 0;\n  let hi = nums.length - 1;\n  while (lo < hi) {\n    const mid = (lo + hi) >> 1;\n    if (nums[mid] < nums[mid + 1]) lo = mid + 1;\n    else hi = mid;\n  }\n  return lo;', [[[1, 2, 3, 1]], [[1, 2, 1, 3, 5, 6, 4]], [[]], [[9]], [[10, 5, 2]]]],
    ['search-insert', 'searchInsertPosition', 'sortedNums, target', 'Binary Search Insert Position', 'বাইনারি সার্চে ইনসার্ট অবস্থান', 'Return index of target in sortedNums, or the index where it would be inserted in order.', 'target-এর অবস্থান অথবা সজ্জিত ক্রমে বসানোর ইনডেক্স রিটার্ন করুন।', 'let lo = 0;\n  let hi = sortedNums.length;\n  while (lo < hi) {\n    const mid = (lo + hi) >> 1;\n    if (sortedNums[mid] < target) lo = mid + 1;\n    else hi = mid;\n  }\n  return lo;', [[[1, 3, 5, 6], 5], [[1, 3, 5, 6], 2], [[1, 3, 5, 6], 7], [[], 4], [[1, 3, 5, 6], 0]]],
    ['intersect-sorted', 'intersectSortedUnique', 'a, b', 'Intersection of Two Sorted Arrays', 'দুটি সজ্জিত অ্যারের সাধারণ উপাদান', 'Return sorted unique elements present in both ascending arrays a and b.', 'উভয় সজ্জিত অ্যারেতে থাকা সাধারণ অনন্য সংখ্যাগুলো রিটার্ন করুন।', 'let i = 0;\n  let j = 0;\n  const out = [];\n  while (i < a.length && j < b.length) {\n    if (a[i] === b[j]) {\n      if (out[out.length - 1] !== a[i]) out.push(a[i]);\n      i += 1;\n      j += 1;\n    } else if (a[i] < b[j]) i += 1;\n    else j += 1;\n  }\n  return out;', [[[1, 2, 2, 3], [2, 2, 4]], [[1, 3, 5], [2, 4, 6]], [[], [1, 2]], [[1, 2], []], [[-3, 0, 5], [-3, 1, 5]]]],
    ['pairs-lt-zero', 'countPairsSumNegative', 'sortedNums', 'Count Sorted Pairs With Negative Sum', 'যোগফল ঋণাত্মক এমন জোড়া গণনা', 'Count pairs i < j in ascending sortedNums where sortedNums[i] + sortedNums[j] < 0.', 'যোগফল < ০ হয় এমন i < j জোড়া গণনা করুন।', 'let l = 0;\n  let r = sortedNums.length - 1;\n  let count = 0;\n  while (l < r) {\n    if (sortedNums[l] + sortedNums[r] < 0) { count += r - l; l += 1; }\n    else r -= 1;\n  }\n  return count;', [[[-5, -2, 0, 1, 3, 6]], [[1, 2, 3]], [[]], [[-3, -1]], [[-2, 2]]]],
    ['partition-parity', 'partitionEvensThenOdds', 'nums', 'Partition Evens Before Odds (Stable)', 'জোড় আগে ও বিজোড় পরে সাজানো', 'Return a new array with all even numbers first followed by all odd numbers, preserving relative order.', 'জোড় সংখ্যাগুলো আগে ও বিজোড়গুলো পরে রেখে নতুন অ্যারে দিন।', 'return [...nums.filter((n) => n % 2 === 0), ...nums.filter((n) => n % 2 !== 0)];', [[[3, 1, 2, 4]], [[]], [[2, 4, 6]], [[1, 3, 5]], [[-4, -3, 0, 7]]]],
  ];

  for (const [id, fn, params, titleEn, titleBn, descEn, descBn, body, tests] of namedPtrMed) {
    problems.push(
      makeProblem({
        id: `med-ptr-${id}`,
        category: 'debugging-algorithms',
        linkedTopicId: 'arr-searching',
        titleEn,
        titleBn,
        descEn: `Write a function ${fn}(${params}). ${descEn}`,
        descBn: `${fn}(${params}) ফাংশন লিখুন। ${descBn}`,
        functionName: fn,
        params,
        starterComment: descEn,
        testArgsList: tests,
        hintEn: 'Use two pointers or binary search bounds to avoid nested quadratic loops.',
        hintBn: 'নেস্টেড লুপ এড়াতে টু-পয়েন্টার বা বাইনারি সার্চ ব্যবহার করুন।',
        solutionCode: `function ${fn}(${params}) {\n  ${body}\n}`,
        explanationEn: 'Solves the search/partition problem efficiently without mutating inputs.',
        explanationBn: 'মূল অ্যারে অপরিবর্তিত রেখে দক্ষ অ্যালগরিদমে সমাধান করা হয়েছে।',
      })
    );
  }

  // 5. Monotonic Stack & Prefix Array Problems (12 unique)
  const namedStackMed = [
    ['next-smaller-right', 'nextSmallerToRightArr', 'nums', 'Next Smaller Element to the Right', 'ডানদিকের প্রথম ছোট উপাদান', 'For each index i return the first smaller value strictly to its right, or -1 if none.', 'প্রতিটি উপাদানের ডানদিকের প্রথম ছোট মান (না থাকলে -১) অ্যারেতে রিটার্ন করুন।', 'const res = new Array(nums.length).fill(-1);\n  const st = [];\n  for (let i = 0; i < nums.length; i += 1) {\n    while (st.length && nums[i] < nums[st[st.length - 1]]) res[st.pop()] = nums[i];\n    st.push(i);\n  }\n  return res;', [[[4, 8, 5, 2, 25]], [[1, 2, 3, 4]], [[]], [[5, 4, 3]], [[7]]]],
    ['warmer-days', 'dailyWarmerWaitDays', 'temps', 'Days Until Warmer Temperature', 'বেশি তাপমাত্রা পেতে অপেক্ষার দিন', 'For each day i return how many days until a strictly warmer temperature (0 if never).', 'প্রতিটি দিনের পর বেশি তাপমাত্রা পেতে কত দিন অপেক্ষা করতে হবে রিটার্ন করুন।', 'const res = new Array(temps.length).fill(0);\n  const st = [];\n  for (let i = 0; i < temps.length; i += 1) {\n    while (st.length && temps[i] > temps[st[st.length - 1]]) { const idx = st.pop(); res[idx] = i - idx; }\n    st.push(i);\n  }\n  return res;', [[[73, 74, 75, 71, 69, 72, 76, 73]], [[30, 40, 50]], [[]], [[50, 40, 30]], [[20]]]],
    ['rem-adj-dups', 'removeAdjacentPairDuplicates', 'str', 'Remove All Adjacent Duplicate Pairs', 'পাশাপাশি একই অক্ষরের জোড়া অপসারণ', 'Repeatedly remove adjacent identical character pairs until none remain.', 'পাশাপাশি একই অক্ষরের জোড়া বারবার মুছে চূড়ান্ত স্ট্রিং রিটার্ন করুন।', "const st = [];\n  for (const ch of str) {\n    if (st.length && st[st.length - 1] === ch) st.pop();\n    else st.push(ch);\n  }\n  return st.join('');", [['abbaca'], ['azxxzy'], [''], ['aaaa'], ['abc']]],
    ['min-parens-add', 'minParensToAddValid', 's', 'Minimum Parentheses to Make Valid', 'বৈধ করতে ন্যূনতম বন্ধনী সংখ্যা', 'Return minimum number of "(" or ")" insertions needed to balance parenthesis string s.', 'বন্ধনী স্ট্রিং বৈধ করতে ন্যূনতম কয়টি "(" বা ")" যোগ করতে হবে নির্ণয় করুন।', "let open = 0;\n  let add = 0;\n  for (const ch of s) {\n    if (ch === '(') open += 1;\n    else if (open > 0) open -= 1;\n    else add += 1;\n  }\n  return open + add;", [['())'], ['((('], ['()'], [''], ['()))((']]],
    ['interleave-arrays', 'interleaveEqualArrays', 'a, b', 'Interleave Two Equal Arrays', 'দুটি সমান অ্যারে পালাক্রমে মেশানো', 'Interleave elements [a[0], b[0], a[1], b[1], ...] into a new array (handle remaining tail if lengths differ).', 'a ও b-এর উপাদান পালাক্রমে সাজিয়ে নতুন অ্যারে রিটার্ন করুন।', 'const out = [];\n  const maxLen = Math.max(a.length, b.length);\n  for (let i = 0; i < maxLen; i += 1) { if (i < a.length) out.push(a[i]); if (i < b.length) out.push(b[i]); }\n  return out;', [[[1, 3, 5], [2, 4, 6]], [[1], [2, 3, 4]], [[], []], [['a', 'c'], ['b']], [[10, 20], []]]],
    ['single-unique', 'findSingleUniqueNum', 'nums', 'Single Non-Duplicate Number', 'জোড়াবিহীন একক সংখ্যা নির্ণয়', 'In a non-empty array where every element appears twice except one, find that single element.', 'সব সংখ্যা দুবার থাকলেও একটি একবারই আছে—সেই সংখ্যাটি বের করুন।', 'let x = 0;\n  for (const n of nums) x ^= n;\n  return x;', [[[4, 1, 2, 1, 2]], [[7]], [[2, 2, 9]], [[-3, -3, 5]], [[10, 20, 10]]]],
    ['majority-elem', 'boyerMooreMajority', 'nums', 'Majority Element (> n / 2)', 'সংখ্যাগরিষ্ঠ উপাদান নির্ণয়', 'Return the majority element appearing strictly more than nums.length / 2 times (null if none).', 'অ্যারের অর্ধেকের বেশি বার থাকা উপাদানটি রিটার্ন করুন (না থাকলে null)।', 'let cand = null;\n  let cnt = 0;\n  for (const n of nums) {\n    if (cnt === 0) { cand = n; cnt = 1; }\n    else cnt += n === cand ? 1 : -1;\n  }\n  let freq = 0;\n  for (const n of nums) if (n === cand) freq += 1;\n  return freq > nums.length / 2 ? cand : null;', [[[2, 2, 1, 1, 1, 2, 2]], [[1, 2, 3]], [[]], [[5]], [[3, 3, 4]]]],
    ['longest-consec', 'longestConsecutiveLen', 'nums', 'Longest Consecutive Integer Streak', 'ধারাবাহিক পূর্ণসংখ্যার দীর্ঘতম ধারা', 'Return length of longest consecutive integer sequence in unsorted nums in O(n) time.', 'অসজ্জিত অ্যারেতে ক্রমিক সংখ্যার দীর্ঘতম ধারার দৈর্ঘ্য নির্ণয় করুন।', 'const set = new Set(nums);\n  let best = 0;\n  for (const n of set) {\n    if (!set.has(n - 1)) {\n      let cur = n;\n      while (set.has(cur + 1)) cur += 1;\n      best = Math.max(best, cur - n + 1);\n    }\n  }\n  return best;', [[[100, 4, 200, 1, 3, 2]], [[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]], [[]], [[9]], [[1, 3, 5]]]],
    ['split-odd-even-runs', 'splitOddEvenSubarrays', 'nums', 'Group Consecutive Same-Parity Runs', 'পাশাপাশি জোড়-বিজোড় গ্রুপ তৈরি', 'Group adjacent elements sharing the same parity (even/odd) into subarrays.', 'পাশাপাশি একই প্যারিটির (জোড় বা বিজোড়) সংখ্যাগুলোকে সাব-অ্যারেতে ভাগ করুন।', 'if (!nums.length) return [];\n  const groups = [[nums[0]]];\n  for (let i = 1; i < nums.length; i += 1) {\n    const prev = groups[groups.length - 1];\n    if (Math.abs(nums[i] % 2) === Math.abs(prev[0] % 2)) prev.push(nums[i]);\n    else groups.push([nums[i]]);\n  }\n  return groups;', [[[2, 4, 1, 3, 6]], [[]], [[1, 2, 3, 4]], [[5]], [[-2, 0, -1, -3]]]],
    ['running-max', 'runningMaxArray', 'nums', 'Running Maximum Prefix Array', 'চলমান সর্বোচ্চ প্রিফিক্স অ্যারে', 'Return array where out[i] is Math.max(nums[0..i]).', 'প্রতিটি ইনডেক্সে শুরুর থেকে সেই পর্যন্ত সর্বোচ্চ মানের অ্যারে দিন।', 'const out = [];\n  let cur = -Infinity;\n  for (const n of nums) { if (n > cur) cur = n; out.push(cur); }\n  return out;', [[[3, 1, 5, 2, 8]], [[]], [[-4, -2, -7]], [[9]], [[1, 1, 1]]]],
    ['prefix-sum', 'prefixSumArray', 'nums', 'Prefix Sum Array', 'প্রিফিক্স যোগফল অ্যারে', 'Return array where out[i] is the cumulative sum from nums[0] to nums[i].', 'প্রতিটি ইনডেক্সে শুরুর থেকে ক্রমযোজিত যোগফল অ্যারে রিটার্ন করুন।', 'const out = [];\n  let sum = 0;\n  for (const n of nums) { sum += n; out.push(sum); }\n  return out;', [[[1, 2, 3, 4]], [[]], [[-2, 5, -3]], [[10]], [[0, 0, 1]]]],
    ['suffix-sum', 'suffixSumArray', 'nums', 'Suffix Sum Array', 'সাফিক্স যোগফল অ্যারে', 'Return array where out[i] is the sum from nums[i] to nums[nums.length - 1].', 'প্রতিটি ইনডেক্স থেকে শেষ পর্যন্ত যোগফলের অ্যারে রিটার্ন করুন।', 'const n = nums.length;\n  const out = new Array(n);\n  let sum = 0;\n  for (let i = n - 1; i >= 0; i -= 1) { sum += nums[i]; out[i] = sum; }\n  return out;', [[[1, 2, 3, 4]], [[]], [[-2, 5, -3]], [[10]], [[0, 0, 1]]]],
  ];

  for (const [id, fn, params, titleEn, titleBn, descEn, descBn, body, tests] of namedStackMed) {
    problems.push(
      makeProblem({
        id: `med-stk-${id}`,
        category: 'arrays',
        linkedTopicId: 'arr-iteration',
        titleEn,
        titleBn,
        descEn: `Write a function ${fn}(${params}). ${descEn}`,
        descBn: `${fn}(${params}) ফাংশন লিখুন। ${descBn}`,
        functionName: fn,
        params,
        starterComment: descEn,
        testArgsList: tests,
        hintEn: 'Consider monotonic stacks, Set lookups, or running prefix accumulators.',
        hintBn: 'মনোটনিক স্ট্যাক, Set অথবা চলমান প্রিফিক্স মান ব্যবহার করুন।',
        solutionCode: `function ${fn}(${params}) {\n  ${body}\n}`,
        explanationEn: 'Achieves optimal O(n) pass over the input sequence.',
        explanationBn: 'O(n) সময়ে সম্পূর্ণ ইনপুট প্রক্রিয়াকরণ করা হয়েছে।',
      })
    );
  }

  // 6. Recursion, Trees & Object Pipelines (17 unique)
  const namedObjRecMed = [
    ['rev-by-cat', 'sumRevenueByCategory', 'sales', 'Sum Revenue per Category', 'ক্যাটাগরি অনুযায়ী মোট আয়', 'Given objects { category, amount }, return an object mapping each category to its total amount.', '{ category, amount } অ্যারে থেকে প্রতি ক্যাটাগরির মোট আয় অবজেক্টে রিটার্ন করুন।', 'const out = {};\n  for (const s of sales) out[s.category] = (out[s.category] || 0) + s.amount;\n  return out;', [[[{ category: 'books', amount: 30 }, { category: 'tech', amount: 120 }, { category: 'books', amount: 20 }]], [[]], [[{ category: 'a', amount: 0 }]], [[{ category: 'x', amount: 5 }, { category: 'y', amount: 15 }]], [[{ category: 'js', amount: 99 }]]]],
    ['deep-count-keys', 'deepCountAllKeys', 'obj', 'Deep Count Object Keys', 'নেস্টেড অবজেক্টের সব কী গণনা', 'Recursively count total own keys across obj and all plain nested object descendants (not arrays).', 'অবজেক্ট ও এর ভেতরের সব নেস্টেড অবজেক্টের মোট কী গণনা করুন।', "let cnt = 0;\n  for (const v of Object.values(obj)) {\n    cnt += 1;\n    if (v && typeof v === 'object' && !Array.isArray(v)) cnt += deepCountAllKeys(v);\n  }\n  return cnt;", [[{ a: 1, b: { c: 2, d: { e: 3 } }, arr: [1, 2] }], [{}], [{ x: null }], [{ p: { q: 1 } }], [{ a: 1, b: 2 }]]],
    ['deep-max-num', 'deepFindMaxNum', 'arr', 'Maximum Number in Deep Array', 'নেস্টেড অ্যারের সর্বোচ্চ সংখ্যা', 'Recursively return the largest number in arbitrarily nested array arr (null if no numbers exist).', 'যেকোনো স্তরের নেস্টেড অ্যারের সবচেয়ে বড় সংখ্যা রিটার্ন করুন (না থাকলে null)।', "let best = -Infinity;\n  let found = false;\n  function walk(list) {\n    for (const x of list) {\n      if (Array.isArray(x)) walk(x);\n      else if (typeof x === 'number') { found = true; if (x > best) best = x; }\n    }\n  }\n  walk(arr);\n  return found ? best : null;", [[[1, [9, [2, 15]], 4]], [[[], [[]]]], [[[-10, [-3]]]], [[42]], [[1, 2]]]],
    ['tree-sum-nodes', 'treeSumAllNodes', 'root', 'Sum All Binary Tree Nodes', 'বাইনারি ট্রির সব নোডের যোগফল', 'Given binary tree node { val, left, right } (or null), return sum of all node values.', 'বাইনারি ট্রির সব নোডের মানের যোগফল রিটার্ন করুন।', 'if (!root) return 0;\n  return root.val + treeSumAllNodes(root.left) + treeSumAllNodes(root.right);', [[{ val: 5, left: { val: 3, left: null, right: null }, right: { val: 8, left: null, right: null } }], [null], [{ val: -4, left: null, right: { val: 4, left: null, right: null } }], [{ val: 10, left: null, right: null }], [{ val: 1, left: { val: 2, left: null, right: null }, right: null }]]],
    ['tree-count-nodes', 'treeCountAllNodes', 'root', 'Count Nodes in Binary Tree', 'বাইনারি ট্রির মোট নোড গণনা', 'Given binary tree node { val, left, right } (or null), return total node count.', 'বাইনারি ট্রিতে মোট কয়টি নোড আছে গণনা করুন।', 'if (!root) return 0;\n  return 1 + treeCountAllNodes(root.left) + treeCountAllNodes(root.right);', [[{ val: 1, left: { val: 2, left: null, right: null }, right: { val: 3, left: null, right: null } }], [null], [{ val: 7, left: null, right: null }], [{ val: 1, left: { val: 2, left: { val: 3, left: null, right: null }, right: null }, right: null }], [{ val: 0, left: null, right: { val: 1, left: null, right: null } }]]],
    ['tree-height', 'treeMaxHeight', 'root', 'Maximum Depth of Binary Tree', 'বাইনারি ট্রির সর্বোচ্চ উচ্চতা', 'Given binary tree node { val, left, right } (or null), return max depth (0 if null).', 'বাইনারি ট্রির সর্বোচ্চ গভীরতা রিটার্ন করুন (null হলে ০)।', 'if (!root) return 0;\n  return 1 + Math.max(treeMaxHeight(root.left), treeMaxHeight(root.right));', [[{ val: 1, left: { val: 2, left: { val: 4, left: null, right: null }, right: null }, right: { val: 3, left: null, right: null } }], [null], [{ val: 9, left: null, right: null }], [{ val: 1, left: null, right: { val: 2, left: null, right: { val: 3, left: null, right: null } } }], [{ val: 1, left: { val: 2, left: null, right: null }, right: { val: 3, left: null, right: null } }]]],
    ['fast-pow', 'powerFastRecursive', 'x, n', 'Fast Exponentiation O(log n)', 'দ্রুত ঘাত নির্ণয় O(log n)', 'Compute x ** n recursively for integer n >= 0 using binary exponentiation.', 'বাইনারি এক্সপোনেনশিয়েশন দিয়ে x^n নির্ণয় করুন।', 'if (n === 0) return 1;\n  const half = powerFastRecursive(x, Math.floor(n / 2));\n  return n % 2 === 0 ? half * half : half * half * x;', [[2, 10], [3, 5], [7, 0], [-2, 3], [5, 1]]],
    ['count-nested-val', 'countNestedOccurrences', 'arr, target', 'Count Target Occurrences in Nested Array', 'নেস্টেড অ্যারেতে লক্ষ্য মান গণনা', 'Recursively count how many times primitive target === item appears inside nested array arr.', 'যেকোনো স্তরে target কতবার আছে তা গণনা করুন।', 'let cnt = 0;\n  for (const x of arr) {\n    if (Array.isArray(x)) cnt += countNestedOccurrences(x, target);\n    else if (x === target) cnt += 1;\n  }\n  return cnt;', [[[1, [2, [1, 3]], 1], 1], [[['a', ['b', 'a']]], 'a'], [[], 5], [[[4, 4]], 9], [[0, [0]], 0]]],
    ['collect-nested-str', 'collectNestedStrings', 'arr', 'Collect Strings From Nested Arrays', 'নেস্টেড অ্যারে থেকে সব স্ট্রিং সংগ্রহ', 'Recursively gather all string primitives in arr in left-to-right order.', 'নেস্টেড অ্যারে থেকে সব স্ট্রিং ক্রমানুসারে এক অ্যারেতে সংগ্রহ করুন।', "const out = [];\n  for (const x of arr) {\n    if (Array.isArray(x)) out.push(...collectNestedStrings(x));\n    else if (typeof x === 'string') out.push(x);\n  }\n  return out;", [[['a', [1, ['b', true], 'c']]], [[]], [[1, 2, 3]], [[['x'], 'y']], [['js']]]],
    ['dedupe-by-id', 'dedupeRecordsById', 'records', 'Deduplicate Objects by id Field', 'id অনুযায়ী অবজেক্ট ডুপ্লিকেট বাদ', 'Return unique objects preserving the first occurrence of each record.id.', 'প্রতিটি record.id-এর প্রথম উপস্থিতি রেখে ডুপ্লিকেট বাদ দিন।', 'const seen = new Set();\n  const out = [];\n  for (const r of records) {\n    if (!seen.has(r.id)) { seen.add(r.id); out.push(r); }\n  }\n  return out;', [[[{ id: 1, name: 'A' }, { id: 2, name: 'B' }, { id: 1, name: 'C' }]], [[]], [[{ id: 'x', v: 1 }]], [[{ id: 1 }, { id: 1 }]], [[{ id: 3 }, { id: 2 }]]]],
    ['sort-records-multi', 'sortRecordsAgeThenName', 'users', 'Sort Objects by Age Then Name', 'বয়স ও নাম অনুযায়ী ইউজার সাজানো', 'Return a new array sorted by age ascending, then name alphabetically on equal age.', 'বয়স অনুযায়ী ছোট থেকে বড় এবং সমান হলে নামের বর্ণানুক্রমে সাজান।', 'return [...users].sort((a, b) => a.age - b.age || a.name.localeCompare(b.name));', [[[{ name: 'Zed', age: 20 }, { name: 'Ana', age: 20 }, { name: 'Bob', age: 18 }]], [[]], [[{ name: 'B', age: 30 }, { name: 'A', age: 30 }]], [[{ name: 'Solo', age: 25 }]], [[{ name: 'C', age: 12 }, { name: 'D', age: 10 }]]]],
    ['index-by-id', 'indexRecordsById', 'records', 'Index Object List by ID', 'ID কী দিয়ে অবজেক্ট ম্যাপ তৈরি', 'Return an object mapping String(record.id) to the record object (later overrides earlier).', 'প্রতিটি রেকর্ডের id-কে কী হিসেবে অবজেক্ট ম্যাপ তৈরি করুন।', 'const out = {};\n  for (const r of records) out[String(r.id)] = r;\n  return out;', [[[{ id: 'u1', role: 'dev' }, { id: 'u2', role: 'qa' }]], [[]], [[{ id: 1, v: 'x' }]], [[{ id: 1, v: 'a' }, { id: 1, v: 'b' }]], [[{ id: 'k', ok: true }]]]],
    ['status-buckets', 'countStatusBuckets', 'tasks', 'Count Tasks per Status', 'স্ট্যাটাস অনুযায়ী কাজ গণনা', 'Return an object counting how many tasks have each task.status string.', 'প্রতিটি task.status কতবার আছে গণনা করে অবজেক্ট রিটার্ন করুন।', 'const out = {};\n  for (const t of tasks) out[t.status] = (out[t.status] || 0) + 1;\n  return out;', [[[{ status: 'done' }, { status: 'todo' }, { status: 'done' }]], [[]], [[{ status: 'open' }]], [[{ status: 'a' }, { status: 'b' }]], [[{ status: 'done' }, { status: 'done' }]]]],
    ['merge-inventory', 'mergeInventoryCounts', 'a, b', 'Sum Values of Two Count Maps', 'দুটি ইনভেন্টরি ম্যাপ যোগ করা', 'Combine two objects mapping item keys to numeric quantities by summing shared keys.', 'দুটি অবজেক্টের অভিন্ন কীগুলোর মান যোগ করে নতুন অবজেক্ট দিন।', 'const out = { ...a };\n  for (const [k, v] of Object.entries(b)) out[k] = (out[k] || 0) + v;\n  return out;', [[{ apple: 3, pear: 2 }, { apple: 4, mango: 5 }], [{}, { x: 1 }], [{ a: 2 }, {}], [{}, {}], [{ k: -2 }, { k: 5 }]]],
    ['top-three-scores', 'rankTopThreeScores', 'players', 'Top 3 Player Names by Score', 'স্কোর অনুযায়ী শীর্ষ ৩ খেলোয়াড়ের নাম', 'Given [{ name, score }], return up to 3 names sorted by score descending then name ascending.', 'স্কোর বেশি অনুযায়ী শীর্ষ ৩ জন খেলোয়াড়ের নাম রিটার্ন করুন।', 'return [...players].sort((a, b) => b.score - a.score || a.name.localeCompare(b.name)).slice(0, 3).map((p) => p.name);', [[[{ name: 'A', score: 10 }, { name: 'B', score: 40 }, { name: 'C', score: 30 }, { name: 'D', score: 20 }]], [[]], [[{ name: 'X', score: 5 }, { name: 'Y', score: 5 }]], [[{ name: 'Solo', score: 100 }]], [[{ name: 'Z', score: 1 }, { name: 'A', score: 2 }, { name: 'M', score: 3 }]]]],
    ['freq-histogram', 'buildFrequencyHistogram', 'items', 'Build Star Histogram From Items', 'আইটেম থেকে তারকা হিস্টোগ্রাম তৈরি', 'Return an object mapping each string in items to "*".repeat(count).', 'প্রতিটি স্ট্রিং যতবার আছে ততগুলো "*" স্ট্রিং অবজেক্টে রিটার্ন করুন।', "const counts = {};\n  for (const it of items) counts[it] = (counts[it] || 0) + 1;\n  const out = {};\n  for (const [k, v] of Object.entries(counts)) out[k] = '*'.repeat(v);\n  return out;", [[['js', 'py', 'js', 'js', 'py']], [[]], [['go']], [['a', 'b', 'c']], [['x', 'x']]]],
    ['deep-pick-paths', 'pickValuesByDotPaths', 'obj, paths', 'Pick Nested Object Values by Dot Paths', 'ডট-পাথ তালিকা অনুযায়ী মান সংগ্রহ', 'Return an object mapping each dotted path found on obj to its corresponding nested value.', 'paths তালিকার প্রতিটি ডট-পাথের জন্য পাওয়া মানগুলো নতুন অবজেক্টে রিটার্ন করুন।', "const out = {};\n  for (const p of paths) {\n    let cur = obj;\n    let ok = true;\n    for (const k of p.split('.')) {\n      if (cur && typeof cur === 'object' && Object.hasOwn(cur, k)) cur = cur[k];\n      else { ok = false; break; }\n    }\n    if (ok) out[p] = cur;\n  }\n  return out;", [[{ user: { name: 'Sara', age: 22 }, active: true }, ['user.name', 'active', 'missing.key']], [{}, ['a']], [{ x: { y: 0 } }, ['x.y']], [{ a: 1 }, []], [{ p: { q: false } }, ['p.q']]]],
  ];

  for (const [id, fn, params, titleEn, titleBn, descEn, descBn, body, tests] of namedObjRecMed) {
    problems.push(
      makeProblem({
        id: `med-obj-${id}`,
        category: 'objects-maps',
        linkedTopicId: 'obj-iteration',
        titleEn,
        titleBn,
        descEn: `Write a function ${fn}(${params}). ${descEn}`,
        descBn: `${fn}(${params}) ফাংশন লিখুন। ${descBn}`,
        functionName: fn,
        params,
        starterComment: descEn,
        testArgsList: tests,
        hintEn: 'Use recursion with clear base cases or aggregate objects cleanly.',
        hintBn: 'স্পষ্ট বেস কেসসহ রিকার্সন বা অবজেক্ট অ্যাগ্রিগেশন ব্যবহার করুন।',
        solutionCode: `function ${fn}(${params}) {\n  ${body}\n}`,
        explanationEn: 'Processes structured objects, trees, or nested collections cleanly.',
        explanationBn: 'অবজেক্ট, ট্রি বা নেস্টেড ডাটা সঠিকভাবে প্রক্রিয়াকরণ করা হয়েছে।',
      })
    );
  }

  // 7. Distinct Algorithmic & Data Structure Problems (216 unique across ExtraA + ExtraB)
  problems.push(...buildIntermediateExtraA(makeProblem));
  problems.push(...buildIntermediateExtraB(makeProblem));

  return problems;
}
