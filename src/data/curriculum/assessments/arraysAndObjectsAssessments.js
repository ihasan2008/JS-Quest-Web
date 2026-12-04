export const ARRAYS_AND_OBJECTS_ASSESSMENTS = {
  'arr-access-modify': {
    extraQuizzes: [
      {
        question: {
          en: 'What is the index of the FIRST element in a JavaScript array?',
          bn: 'JavaScript অ্যারের প্রথম উপাদানের ইনডেক্স কত?',
        },
        options: {
          en: ['0', '1', '-1', 'length'],
          bn: ['0', '1', '-1', 'length'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Arrays are zero-indexed, so the first element is `arr[0]` and the last is `arr[arr.length - 1]`.',
          bn: 'অ্যারের ইনডেক্স ০ থেকে শুরু হয়; প্রথম উপাদান `arr[0]` এবং শেষ উপাদান `arr[arr.length - 1]`।',
        },
      },
      {
        question: {
          en: 'What does `const a = [10, 20, 30]; a.at(-1);` return?',
          bn: '`const a = [10, 20, 30]; a.at(-1);` কী রিটার্ন করবে?',
        },
        options: {
          en: ['30', 'undefined', '-1', '10'],
          bn: ['30', 'undefined', '-1', '10'],
        },
        correctIndex: 0,
        explanation: {
          en: '`.at(-1)` cleanly accesses the last element from the end, whereas `a[-1]` returns `undefined`.',
          bn: '`.at(-1)` শেষ দিক থেকে উপাদান আনে, তাই 30 পাওয়া যায়।',
        },
      },
      {
        question: {
          en: 'Why can you do `const nums = [1, 2]; nums[0] = 99;` without a TypeError?',
          bn: '`const nums = [1, 2];` হওয়া সত্ত্বেও `nums[0] = 99;` করা যায় কেন?',
        },
        options: {
          en: [
            '`const` locks the variable reference, not the internal elements inside the array',
            'Numbers are mutable',
            'JavaScript ignores `const` on arrays',
            'It creates a string automatically',
          ],
          bn: [
            '`const` শুধু রেফারেন্স স্থির রাখে, অ্যারের ভেতরের উপাদান পরিবর্তন করা যায়',
            'সংখ্যা পরিবর্তনশীল',
            'JS অ্যারেতে const মানে না',
            'এটি স্ট্রিং বানায়',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'You cannot reassign `nums = [...]`, but mutating elements inside the same array is allowed.',
          bn: 'nums = [...] নতুন অ্যারে বসাতে পারবেন না, কিন্তু ভেতরের মান বদলানো যায়।',
        },
      },
      {
        question: {
          en: 'What does accessing `arr[99]` return on a 3-element array?',
          bn: '৩টি উপাদানের অ্যারেতে `arr[99]` পড়তে গেলে কী রিটার্ন হয়?',
        },
        options: {
          en: ['undefined', 'null', 'IndexOutOfBoundsError', '0'],
          bn: ['undefined', 'null', 'IndexOutOfBoundsError', '0'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Out-of-bounds array reads in JavaScript return `undefined` instead of throwing an exception.',
          bn: 'সীমার বাইরের ইনডেক্স পড়লে এররের বদলে undefined পাওয়া যায়।',
        },
      },
      {
        question: {
          en: 'How do you access the last element of any non-empty array `items`?',
          bn: 'খালি নয় এমন `items` অ্যারের শেষ উপাদান পাওয়ার সঠিক উপায় কোনটি?',
        },
        options: {
          en: ['items[items.length - 1]', 'items[items.length]', 'items.last()', 'items[0]'],
          bn: ['items[items.length - 1]', 'items[items.length]', 'items.last()', 'items[0]'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Because indexing starts at 0, the final element is always at `items.length - 1`.',
          bn: '০-ভিত্তিক ইনডেক্স হওয়ায় শেষ ইনডেক্স হলো `length - 1`।',
        },
      },
    ],
    codeExams: [
      {
        id: 'arr-access-modify-exam-1',
        title: { en: 'Exam 1: Swap First & Last Elements', bn: 'পরীক্ষা ১: প্রথম ও শেষ উপাদান অদলবদল' },
        prompt: {
          en: 'Write `swapEnds(arr)` that returns a NEW array copy where the first and last elements are swapped (if length < 2, return a shallow copy as-is).',
          bn: '`swapEnds(arr)` ফাংশন লিখুন যা মূল অ্যারে অপরিবর্তিত রেখে প্রথম ও শেষ উপাদান অদলবদল করে নতুন একটি অ্যারে রিটার্ন করবে।',
        },
        functionName: 'swapEnds',
        starterCode: `function swapEnds(arr) {\n  // Return a copy with first and last swapped\n  \n}`,
        hint: {
          en: 'Copy with `const copy = [...arr];`, then swap `copy[0]` and `copy[copy.length - 1]` using a temp variable.',
          bn: '`const copy = [...arr];` কপি নিয়ে প্রথম ও শেষ ইনডেক্সের মান অদলবদল করুন।',
        },
        visibleTests: [
          { id: 'v1', args: [[10, 20, 30, 40]], expected: [40, 20, 30, 10] },
          { id: 'v2', args: [[5]], expected: [5] },
        ],
        hiddenTests: [
          { id: 'h1', args: [[1, 2]], expected: [2, 1] },
          { id: 'h2', args: [[]], expected: [] },
        ],
      },
      {
        id: 'arr-access-modify-exam-2',
        title: { en: 'Exam 2: Safe Index Getter', bn: 'পরীক্ষা ২: নিরাপদ ইনডেক্স থেকে উপাদান পড়া' },
        prompt: {
          en: 'Write `safeGet(arr, index, fallback)` supporting negative indexes (via `.at(index)`), returning `fallback` if out of bounds or `undefined`.',
          bn: '`safeGet(arr, index, fallback)` ফাংশন লিখুন যা নেগেটিভ ইনডেক্সসহ কাজ করবে এবং ইনডেক্স সীমার বাইরে হলে `fallback` রিটার্ন করবে।',
        },
        functionName: 'safeGet',
        starterCode: `function safeGet(arr, index, fallback) {\n  // Return element at index or fallback\n  \n}`,
        hint: {
          en: 'Use `const val = arr.at(index); return val !== undefined ? val : fallback;`.',
          bn: '`const val = arr.at(index);` দিয়ে চেক করুন `val !== undefined` কিনা।',
        },
        visibleTests: [
          { id: 'v1', args: [['a', 'b', 'c'], -1, 'none'], expected: 'c' },
          { id: 'v2', args: [['a', 'b'], 5, 'none'], expected: 'none' },
        ],
        hiddenTests: [
          { id: 'h1', args: [[0, 10], 0, -1], expected: 0 },
          { id: 'h2', args: [[], 0, 'empty'], expected: 'empty' },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: Array Reference', bn: 'MDN: Array মৌলিক নির্দেশিকা' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array',
      },
      {
        title: { en: 'JavaScript.info: Arrays', bn: 'JavaScript.info: অ্যারে পরিচিতি' },
        source: 'JavaScript.info',
        type: 'article',
        url: 'https://javascript.info/array',
      },
      {
        title: { en: 'YouTube: JavaScript Arrays Basics', bn: 'YouTube: JavaScript অ্যারে টিউটোরিয়াল' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+arrays+basics+index+tutorial',
      },
    ],
  },

  'arr-methods': {
    extraQuizzes: [
      {
        question: {
          en: 'Which array method creates a NEW array by transforming every element without mutating the original?',
          bn: 'মূল অ্যারে না বদলে প্রতিটি উপাদানকে রূপান্তর করে নতুন অ্যারে তৈরি করে কোন মেথড?',
        },
        options: {
          en: ['.map()', '.push()', '.pop()', '.sort()'],
          bn: ['.map()', '.push()', '.pop()', '.sort()'],
        },
        correctIndex: 0,
        explanation: {
          en: '`.map()` returns a brand-new array of the exact same length containing the transformed results.',
          bn: '`.map()` মূল অ্যারে অপরিবর্তিত রেখে প্রতিটি মান পরিবর্তন করে নতুন অ্যারে দেয়।',
        },
      },
      {
        question: {
          en: 'What does `[10, 2, 1].sort()` return in JavaScript if NO comparator callback is passed?',
          bn: 'তুলনা ফাংশন ছাড়াই `[10, 2, 1].sort()` চালালে কী ফলাফল আসে?',
        },
        options: {
          en: ['[1, 10, 2] (sorted alphabetically as strings!)', '[1, 2, 10]', '[10, 2, 1]', 'TypeError'],
          bn: ['[1, 10, 2] (স্ট্রিং হিসেবে বর্ণানুক্রমে সাজে!)', '[1, 2, 10]', '[10, 2, 1]', 'TypeError'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Default `.sort()` converts elements to strings ("1" < "10" < "2"); always pass `(a, b) => a - b` for numbers!',
          bn: 'সাধারণ `.sort()` সংখ্যাকে স্ট্রিং ভেবে সাজায়; সংখ্যার জন্য সবসময় `(a, b) => a - b` দিতে হয়।',
        },
      },
      {
        question: {
          en: 'Which method combines all array elements into a single accumulated value (such as sum or frequency map)?',
          bn: 'অ্যারের সব উপাদান মিলিয়ে একটি একক মান (যেমন যোগফল) তৈরি করে কোন মেথড?',
        },
        options: {
          en: ['.reduce()', '.slice()', '.join()', '.includes()'],
          bn: ['.reduce()', '.slice()', '.join()', '.includes()'],
        },
        correctIndex: 0,
        explanation: {
          en: '`.reduce((acc, item) => ..., initialValue)` folds an array down to a single summary value.',
          bn: '`.reduce()` অ্যাকিউমুলেটর ব্যবহার করে পুরো অ্যারেকে একটি একক ফলাফলে পরিণত করে।',
        },
      },
      {
        question: {
          en: 'Which pair of methods adds/removes elements from the END of an array?',
          bn: 'অ্যারের শেষে উপাদান যোগ ও শেষ থেকে বাদ দেওয়ার মেথড কোন দুটি?',
        },
        options: {
          en: ['.push() and .pop()', '.shift() and .unshift()', '.slice() and .map()', '.find() and .some()'],
          bn: ['.push() ও .pop()', '.shift() ও .unshift()', '.slice() ও .map()', '.find() ও .some()'],
        },
        correctIndex: 0,
        explanation: {
          en: '`.push()` appends to the end and `.pop()` removes from the end in O(1) time.',
          bn: '.push() শেষে যোগ করে এবং .pop() শেষ থেকে মুছে দেয়।',
        },
      },
      {
        question: {
          en: 'What is the key difference between `.filter()` and `.find()`?',
          bn: '`.filter()` এবং `.find()`-এর মধ্যে মূল পার্থক্য কী?',
        },
        options: {
          en: [
            '`.filter()` returns an array of ALL matches; `.find()` returns only the FIRST matching element',
            '`.find()` mutates the array',
            '`.filter()` returns a boolean',
            'There is no difference',
          ],
          bn: [
            '`.filter()` মিলে যাওয়া সবগুলোর নতুন অ্যারে দেয়; `.find()` শুধু প্রথম মিলে যাওয়া উপাদানটি দেয়',
            '`.find()` মূল অ্যারে বদলে দেয়',
            '`.filter()` বুলিয়ান দেয়',
            'কোনো পার্থক্য নেই',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: '`.filter()` always returns an array (possibly empty), whereas `.find()` stops at the first match or returns `undefined`.',
          bn: '.filter() সব মিলে যাওয়া উপাদানের অ্যারে দেয়, আর .find() প্রথমটি পেলেই থেমে যায়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'arr-methods-exam-1',
        title: { en: 'Exam 1: Filter, Double & Sum Pipeline', bn: 'পরীক্ষা ১: Filter, Map ও Reduce পাইপলাইন' },
        prompt: {
          en: 'Write `sumPositiveDoubled(nums)` using array methods (`.filter`, `.map`, `.reduce`) to keep only numbers `> 0`, double each, and return their total sum.',
          bn: '`.filter()`, `.map()`, ও `.reduce()` ব্যবহার করে `sumPositiveDoubled(nums)` লিখুন যা কেবল ধনাত্মক (`> 0`) সংখ্যাগুলো নিয়ে দ্বিগুণ করে যোগফল দেবে।',
        },
        functionName: 'sumPositiveDoubled',
        starterCode: `function sumPositiveDoubled(nums) {\n  // Filter > 0, double with map, sum with reduce\n  \n}`,
        hint: {
          en: '`nums.filter(n => n > 0).map(n => n * 2).reduce((a, b) => a + b, 0)`.',
          bn: '`nums.filter(n => n > 0).map(n => n * 2).reduce((a, b) => a + b, 0)` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', args: [[-3, 1, 4, -1, 2]], expected: 14 },
          { id: 'v2', args: [[-5, 0, -2]], expected: 0 },
        ],
        hiddenTests: [
          { id: 'h1', args: [[5, 10]], expected: 30 },
          { id: 'h2', args: [[]], expected: 0 },
        ],
      },
      {
        id: 'arr-methods-exam-2',
        title: { en: 'Exam 2: Non-Mutating Numeric Sort', bn: 'পরীক্ষা ২: মূল অ্যারে না বদলে সংখ্যা সাজানো' },
        prompt: {
          en: 'Write `sortNumbersAscending(nums)` that returns a NEW sorted array in ascending numeric order without mutating the original `nums` array.',
          bn: 'মূল `nums` অ্যারে পরিবর্তন না করে ছোট থেকে বড় ক্রমে সাজানো একটি নতুন অ্যারে `sortNumbersAscending(nums)` ফাংশনে রিটার্ন করুন।',
        },
        functionName: 'sortNumbersAscending',
        starterCode: `function sortNumbersAscending(nums) {\n  // Copy first, then sort numerically\n  \n}`,
        hint: {
          en: 'Use `[...nums].sort((a, b) => a - b)`.',
          bn: '`[...nums].sort((a, b) => a - b)` ব্যবহার করুন।',
        },
        visibleTests: [
          { id: 'v1', args: [[10, 2, 100, 1]], expected: [1, 2, 10, 100] },
          { id: 'v2', args: [[5, -3, 0]], expected: [-3, 0, 5] },
        ],
        hiddenTests: [
          { id: 'h1', args: [[]], expected: [] },
          { id: 'h2', args: [[42]], expected: [42] },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: Array Methods (map, filter, reduce)', bn: 'MDN: অ্যারে মেথডসমূহ (map, filter, reduce)' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array#instance_methods',
      },
      {
        title: { en: 'JavaScript.info: Array Methods', bn: 'JavaScript.info: অ্যারে মেথড গাইড' },
        source: 'JavaScript.info',
        type: 'article',
        url: 'https://javascript.info/array-methods',
      },
      {
        title: { en: 'YouTube: Map, Filter, Reduce in JavaScript', bn: 'YouTube: Map, Filter, Reduce টিউটোরিয়াল' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+map+filter+reduce+tutorial',
      },
    ],
  },

  'arr-iteration': {
    extraQuizzes: [
      {
        question: {
          en: 'Can you exit early from `.forEach()` using `break` or `return`?',
          bn: '`.forEach()` লুপের মাঝপথে কি `break` বা `return` দিয়ে লুপ থামানো যায়?',
        },
        options: {
          en: [
            'No — `break` is a SyntaxError and `return` only exits the callback for that item',
            'Yes, `break` stops `.forEach()` immediately',
            'Yes, `return false` breaks out',
            '`.forEach()` never stops once started',
          ],
          bn: [
            'না — `break` দিলে SyntaxError হয় এবং `return` শুধু বর্তমান ধাপ স্কিপ করে',
            'হ্যাঁ, `break` দিলে থেমে যায়',
            'হ্যাঁ, `return false` দিলে থামে',
            'কখনোই থামে না',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Whenever you need early exit (`break` / `return`), use a `for` or `for...of` loop instead of `.forEach()`.',
          bn: 'মাঝপথে লুপ থামাতে চাইলে `for...of` বা সাধারণ `for` লুপ ব্যবহার করতে হয়।',
        },
      },
      {
        question: {
          en: 'Which method stops as soon as ANY single element passes the predicate, returning `true`?',
          bn: 'অ্যারের অন্তত একটি উপাদান শর্ত পূরণ করলেই `true` রিটার্ন করে থেমে যায় কোন মেথড?',
        },
        options: {
          en: ['.some()', '.every()', '.map()', '.join()'],
          bn: ['.some()', '.every()', '.map()', '.join()'],
        },
        correctIndex: 0,
        explanation: {
          en: '`.some()` short-circuits and returns `true` on the very first matching item.',
          bn: '`.some()` প্রথম সত্য উপাদান পাওয়ামাত্রই true রিটার্ন করে থেমে যায়।',
        },
      },
      {
        question: {
          en: 'Which method returns `true` ONLY if ALL elements in an array satisfy a condition?',
          bn: 'অ্যারের সবগুলো উপাদান শর্ত পূরণ করলে তবেই `true` দেয় কোন মেথড?',
        },
        options: {
          en: ['.every()', '.some()', '.filter()', '.indexOf()'],
          bn: ['.every()', '.some()', '.filter()', '.indexOf()'],
        },
        correctIndex: 0,
        explanation: {
          en: '`.every()` verifies universal truth across all elements (short-circuiting on the first failure).',
          bn: '`.every()` সবগুলো উপাদান যাচাই করে, একটি মিথ্যা পেলেই false রিটার্ন করে।',
        },
      },
      {
        question: {
          en: 'How can you get BOTH index and value cleanly using `for...of`?',
          bn: '`for...of` লুপে একসাথে ইনডেক্স ও মান দুটোই কীভাবে পাওয়া যায়?',
        },
        options: {
          en: ['for (const [index, value] of arr.entries())', 'for (const index, value of arr)', 'for (const x in arr)', 'Using arr.keys() only'],
          bn: ['for (const [index, value] of arr.entries())', 'for (const index, value of arr)', 'for (const x in arr)', 'শুধু arr.keys() দিয়ে'],
        },
        correctIndex: 0,
        explanation: {
          en: '`arr.entries()` yields `[index, value]` pairs ready for destructuring.',
          bn: '`arr.entries()` প্রতিটি ধাপে `[index, value]` পেয়ার দেয়।',
        },
      },
      {
        question: {
          en: 'What does `[].every(x => x > 10)` evaluate to (vacuous truth)?',
          bn: 'খালি অ্যারে `[].every(x => x > 10)` চালালে কী রিটার্ন হয়?',
        },
        options: {
          en: ['true', 'false', 'undefined', 'null'],
          bn: ['true', 'false', 'undefined', 'null'],
        },
        correctIndex: 0,
        explanation: {
          en: 'An empty array has no failing elements, so `.every()` returns `true` (vacuous truth).',
          bn: 'খালি অ্যারেতে কোনো শর্ত-ভঙ্গকারী উপাদান না থাকায় `.every()` true রিটার্ন করে।',
        },
      },
    ],
    codeExams: [
      {
        id: 'arr-iteration-exam-1',
        title: { en: 'Exam 1: Validate Passing Scores', bn: 'পরীক্ষা ১: সব স্কোর পাস কিনা যাচাই' },
        prompt: {
          en: 'Write `allPassed(scores, passMark)` returning `true` if `scores` is non-empty AND every score is `>= passMark`.',
          bn: '`allPassed(scores, passMark)` লিখুন যা অ্যারে খালি না হলে এবং প্রতিটি স্কোর `>= passMark` হলে `true` দেবে।',
        },
        functionName: 'allPassed',
        starterCode: `function allPassed(scores, passMark) {\n  // Ensure non-empty and all >= passMark\n  \n}`,
        hint: {
          en: 'Check `scores.length > 0 && scores.every((s) => s >= passMark)`.',
          bn: '`scores.length > 0 && scores.every((s) => s >= passMark)` রিটার্ন করুন।',
        },
        visibleTests: [
          { id: 'v1', args: [[70, 80, 90], 60], expected: true },
          { id: 'v2', args: [[70, 55, 90], 60], expected: false },
        ],
        hiddenTests: [
          { id: 'h1', args: [[], 60], expected: false },
          { id: 'h2', args: [[60], 60], expected: true },
        ],
      },
      {
        id: 'arr-iteration-exam-2',
        title: { en: 'Exam 2: First Negative Index', bn: 'পরীক্ষা ২: প্রথম ঋণাত্মক সংখ্যার ইনডেক্স' },
        prompt: {
          en: 'Write `firstNegativeIndex(nums)` that iterates through `nums` and returns the index of the first number `< 0`, or `-1` if none exists.',
          bn: '`firstNegativeIndex(nums)` ফাংশন লিখুন যা প্রথম ঋণাত্মক (`< 0`) সংখ্যাটির ইনডেক্স রিটার্ন করবে, না থাকলে `-1`।',
        },
        functionName: 'firstNegativeIndex',
        starterCode: `function firstNegativeIndex(nums) {\n  // Return index of first negative number or -1\n  \n}`,
        hint: {
          en: 'Use `for (let i = 0; i < nums.length; i++)` and return `i` immediately when `nums[i] < 0`, or `nums.findIndex(n => n < 0)`.',
          bn: 'লুপ চালিয়ে বা `nums.findIndex(n => n < 0)` ব্যবহার করে প্রথম ঋণাত্মকের ইনডেক্স দিন।',
        },
        visibleTests: [
          { id: 'v1', args: [[3, 5, -2, -8]], expected: 2 },
          { id: 'v2', args: [[1, 2, 3]], expected: -1 },
        ],
        hiddenTests: [
          { id: 'h1', args: [[-10, 0]], expected: 0 },
          { id: 'h2', args: [[]], expected: -1 },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: Loops and Iteration Guide', bn: 'MDN: অ্যারে ইটারেশন গাইড' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Loops_and_iteration',
      },
      {
        title: { en: 'Google Search: Array Iteration Methods JS', bn: 'Google: JavaScript অ্যারে ইটারেশন পদ্ধতি' },
        source: 'Google',
        type: 'article',
        url: 'https://www.google.com/search?q=javascript+array+iteration+forEach+every+some+entries',
      },
      {
        title: { en: 'YouTube: Array Iteration in JavaScript', bn: 'YouTube: অ্যারে ইটারেশন টিউটোরিয়াল' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+array+iteration+methods+tutorial',
      },
    ],
  },

  'arr-multidimensional': {
    extraQuizzes: [
      {
        question: {
          en: 'In `const grid = [[1, 2], [3, 4], [5, 6]];`, what does `grid[1][0]` access?',
          bn: '`const grid = [[1, 2], [3, 4], [5, 6]];` অ্যারেতে `grid[1][0]` কোন মানটি দেবে?',
        },
        options: {
          en: ['3', '1', '2', '4'],
          bn: ['3', '1', '2', '4'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Row index 1 is `[3, 4]`, and column index 0 inside it is `3`.',
          bn: 'সারি ইনডেক্স ১ হলো `[3, 4]`, তার ০ নম্বর কলাম হলো `3`।',
        },
      },
      {
        question: {
          en: 'Why is `new Array(3).fill([])` dangerous when creating a 2D matrix?',
          bn: '২ডি ম্যাট্রিক্স বানাতে `new Array(3).fill([])` লেখা বিপজ্জনক কেন?',
        },
        options: {
          en: [
            'All 3 rows share the exact same array reference, so editing row 0 also changes rows 1 and 2',
            'It fills the matrix with null',
            'It throws a RangeError',
            'It sorts the rows automatically',
          ],
          bn: [
            'তিনটি সারিই মেমোরিতে একই অ্যারের রেফারেন্স শেয়ার করে, তাই একটিতে বদলালে সব সারিতে বদলে যায়',
            'সব মান null হয়ে যায়',
            'RangeError দেয়',
            'সারিগুলো উল্টে যায়',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Use `Array.from({ length: rows }, () => new Array(cols).fill(0))` so every row is a fresh independent array.',
          bn: 'প্রতিটি সারির জন্য আলাদা অ্যারে তৈরি করতে `Array.from()` ব্যবহার করতে হয়।',
        },
      },
      {
        question: {
          en: 'How many nested loops are typically needed to visit every cell in a 2D matrix?',
          bn: 'একটি ২ডি ম্যাট্রিক্সের প্রতিটি ঘরে যেতে সাধারণত কয়টি নেস্টেড লুপ লাগে?',
        },
        options: {
          en: ['2 (outer loop for rows, inner loop for columns)', '1', '4', '3'],
          bn: ['২টি (বাইরের লুপ সারি, ভেতরের লুপ কলাম)', '১টি', '৪টি', '৩টি'],
        },
        correctIndex: 0,
        explanation: {
          en: 'An outer loop traverses rows (`r`) and an inner loop traverses columns (`c`).',
          bn: 'বাইরের লুপ সারি ও ভেতরের লুপ কলামের প্রতিটি ঘর ভিজিট করে।',
        },
      },
      {
        question: {
          en: 'Which built-in method flattens `[[1, 2], [3, 4]]` into `[1, 2, 3, 4]`?',
          bn: '`[[1, 2], [3, 4]]`-কে এক মাত্রার `[1, 2, 3, 4]` অ্যারেতে রূপান্তর করে কোন মেথড?',
        },
        options: {
          en: ['.flat()', '.join()', '.push()', '.reverse()'],
          bn: ['.flat()', '.join()', '.push()', '.reverse()'],
        },
        correctIndex: 0,
        explanation: {
          en: '`.flat()` flattens one nesting level by default (or `.flat(Infinity)` for arbitrary depth).',
          bn: '`.flat()` নেস্টেড অ্যারের স্তর সমতল করে দেয়।',
        },
      },
      {
        question: {
          en: 'What is `matrix.length` for a `3 x 5` 2D array (3 rows, 5 columns)?',
          bn: '৩ সারি ও ৫ কলামের (`3 x 5`) ২ডি অ্যারেতে `matrix.length`-এর মান কত?',
        },
        options: {
          en: ['3 (number of rows)', '5 (number of columns)', '15', '8'],
          bn: ['3 (সারির সংখ্যা)', '5 (কলামের সংখ্যা)', '15', '8'],
        },
        correctIndex: 0,
        explanation: {
          en: '`matrix.length` gives the outer array length (rows), and `matrix[r].length` gives row `r`’s column count.',
          bn: 'বাইরের দৈর্ঘ্য সারির সংখ্যা দেয়, আর `matrix[r].length` কলামের সংখ্যা দেয়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'arr-multidimensional-exam-1',
        title: { en: 'Exam 1: Sum All Elements of 2D Matrix', bn: 'পরীক্ষা ১: ২ডি ম্যাট্রিক্সের সব উপাদানের যোগফল' },
        prompt: {
          en: 'Write `sumMatrix(matrix)` using nested loops to sum all numbers inside a 2D array.',
          bn: 'নেস্টেড লুপ ব্যবহার করে `sumMatrix(matrix)` লিখুন যা ২ডি অ্যারের সব সংখ্যার যোগফল রিটার্ন করবে।',
        },
        functionName: 'sumMatrix',
        starterCode: `function sumMatrix(matrix) {\n  // Nested loop over rows and columns\n  \n}`,
        hint: {
          en: 'Loop `for (const row of matrix) { for (const val of row) total += val; }`.',
          bn: 'প্রতিটি `row`-এর ভেতর প্রতিটি `val` যোগ করুন।',
        },
        visibleTests: [
          { id: 'v1', args: [[[1, 2], [3, 4], [5, 6]]], expected: 21 },
          { id: 'v2', args: [[[10], [20]]], expected: 30 },
        ],
        hiddenTests: [
          { id: 'h1', args: [[]], expected: 0 },
          { id: 'h2', args: [[[0, -5], [5, 8]]], expected: 8 },
        ],
      },
      {
        id: 'arr-multidimensional-exam-2',
        title: { en: 'Exam 2: Main Diagonal Sum', bn: 'পরীক্ষা ২: কর্ণের (Diagonal) উপাদানের যোগফল' },
        prompt: {
          en: 'Given a square `N x N` matrix, write `diagonalSum(matrix)` returning the sum of main diagonal elements where `row === col` (`matrix[i][i]`).',
          bn: 'একটি বর্গাকার `N x N` ম্যাট্রিক্সের প্রধান কর্ণের (`matrix[i][i]`) উপাদানগুলোর যোগফল বের করতে `diagonalSum(matrix)` লিখুন।',
        },
        functionName: 'diagonalSum',
        starterCode: `function diagonalSum(matrix) {\n  // Sum matrix[i][i] for i = 0..matrix.length-1\n  \n}`,
        hint: {
          en: 'A single loop `for (let i = 0; i < matrix.length; i += 1)` summing `matrix[i][i]`.',
          bn: '`for (let i = 0; i < matrix.length; i++)` চালিয়ে `matrix[i][i]` যোগ করুন।',
        },
        visibleTests: [
          { id: 'v1', args: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: 15 },
          { id: 'v2', args: [[[5, 0], [0, 5]]], expected: 10 },
        ],
        hiddenTests: [
          { id: 'h1', args: [[[7]]], expected: 7 },
          { id: 'h2', args: [[]], expected: 0 },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: Array.prototype.flat()', bn: 'MDN: ২ডি অ্যারে ও flat()' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flat',
      },
      {
        title: { en: 'Google Search: Multidimensional 2D Arrays JavaScript', bn: 'Google: JavaScript ২ডি অ্যারে উদাহরণ' },
        source: 'Google',
        type: 'article',
        url: 'https://www.google.com/search?q=javascript+2d+multidimensional+arrays+matrix+examples',
      },
      {
        title: { en: 'YouTube: 2D Arrays & Matrices in JavaScript', bn: 'YouTube: ২ডি অ্যারে ও ম্যাট্রিক্স টিউটোরিয়াল' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+2d+arrays+multidimensional+tutorial',
      },
    ],
  },

  'obj-key-value': {
    extraQuizzes: [
      {
        question: {
          en: 'What type are keys in a plain JavaScript object `{ name: "Ali", 1: "one" }`?',
          bn: 'সাধারণ JavaScript অবজেক্টের প্রপার্টি কী (keys) কোন টাইপের হয়?',
        },
        options: {
          en: ['Strings (or Symbols)', 'Only integers', 'Booleans', 'Arrays'],
          bn: ['স্ট্রিং (অথবা Symbol)', 'শুধুমাত্র সংখ্যা', 'বুলিয়ান', 'অ্যারে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Numeric keys in plain objects are automatically converted to strings (`"1"`).',
          bn: 'অবজেক্টের ভেতর সংখ্যা কী হিসেবে দিলে তা স্বয়ংক্রিয়ভাবে স্ট্রিং হয়ে যায়।',
        },
      },
      {
        question: {
          en: 'What is `{ name, score }` shorthand for when variables `name` and `score` already exist?',
          bn: 'আগে থেকে `name` ও `score` ভেরিয়েবল থাকলে `{ name, score }` কিসের সংক্ষিপ্ত রূপ?',
        },
        options: {
          en: ['{ name: name, score: score }', '[name, score]', '{ "name": "score" }', 'Invalid syntax'],
          bn: ['{ name: name, score: score }', '[name, score]', '{ "name": "score" }', 'ভুল সিনট্যাক্স'],
        },
        correctIndex: 0,
        explanation: {
          en: 'ES6 property shorthand lets `{ name }` stand for `{ name: name }`.',
          bn: 'কী এবং ভেরিয়েবলের নাম এক হলে `{ name }` সংক্ষেপে লেখা যায়।',
        },
      },
      {
        question: {
          en: 'Which operator checks if an object owns a property `"age"`?',
          bn: 'একটি অবজেক্টের নিজস্ব `"age"` প্রপার্টি আছে কিনা তা নিরাপদভাবে পরীক্ষা করে কোনটি?',
        },
        options: {
          en: ['Object.hasOwn(obj, "age")', 'obj.includes("age")', 'obj.length("age")', 'typeof obj === "age"'],
          bn: ['Object.hasOwn(obj, "age")', 'obj.includes("age")', 'obj.length("age")', 'typeof obj === "age"'],
        },
        correctIndex: 0,
        explanation: {
          en: '`Object.hasOwn(obj, key)` accurately checks own properties without walking the prototype chain.',
          bn: 'Object.hasOwn(obj, key) নিজস্ব প্রপার্টি আছে কিনা নির্ভুলভাবে জানায়।',
        },
      },
      {
        question: {
          en: 'What happens if the same key is written twice in an object literal `{ a: 1, a: 2 }`?',
          bn: 'একই অবজেক্ট লিটারেলে `{ a: 1, a: 2 }` লিখলে কী হবে?',
        },
        options: {
          en: ['The later value (`2`) overwrites the earlier one (`1`)', 'It creates an array [1, 2]', 'SyntaxError', 'a equals 3'],
          bn: ['পরবর্তী মান (`2`) আগের মান (`1`)-কে প্রতিস্থাপন করে', 'অ্যারে তৈরি হয়', 'SyntaxError হয়', 'যোগ হয়ে ৩ হয়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Keys in an object are unique; duplicate key declarations keep the last value.',
          bn: 'অবজেক্টের প্রতিটি কী অদ্বিতীয়, তাই শেষ মানটিই সংরক্ষিত হয়।',
        },
      },
      {
        question: {
          en: 'How does object destructuring `const { title } = book;` work?',
          bn: '`const { title } = book;` ডিস্ট্রাকচারিং কী কাজ করে?',
        },
        options: {
          en: [
            'Extracts `book.title` directly into a variable named `title`',
            'Deletes `title` from `book`',
            'Converts `book` into an array',
            'Creates an empty object',
          ],
          bn: [
            '`book.title`-এর মান সরাসরি `title` নামে একটি ভেরিয়েবলে নিয়ে আসে',
            '`title` মুছে দেয়',
            '`book`-কে অ্যারে বানায়',
            'খালি অবজেক্ট বানায়',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Object destructuring unpacks properties by name cleanly into local variables.',
          bn: 'অবজেক্ট ডিস্ট্রাকচারিং দিয়ে সহজেই প্রপার্টিগুলো ভেরিয়েবলে নেওয়া যায়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'obj-key-value-exam-1',
        title: { en: 'Exam 1: Build Learner Record Object', bn: 'পরীক্ষা ১: শিক্ষার্থী অবজেক্ট তৈরি' },
        prompt: {
          en: 'Write `createStudent(name, score)` returning an object `{ name, score, passed }` where `passed` is `true` if `score >= 50` and `false` otherwise.',
          bn: '`createStudent(name, score)` ফাংশন লিখুন যা `{ name, score, passed }` অবজেক্ট রিটার্ন করবে (`score >= 50` হলে `passed: true`)।',
        },
        functionName: 'createStudent',
        starterCode: `function createStudent(name, score) {\n  // Return { name, score, passed }\n  \n}`,
        hint: {
          en: 'Use property shorthand: `return { name, score, passed: score >= 50 };`.',
          bn: '`return { name, score, passed: score >= 50 };` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', args: ['Amina', 85], expected: { name: 'Amina', score: 85, passed: true } },
          { id: 'v2', args: ['Tariq', 40], expected: { name: 'Tariq', score: 40, passed: false } },
        ],
        hiddenTests: [
          { id: 'h1', args: ['Nadia', 50], expected: { name: 'Nadia', score: 50, passed: true } },
          { id: 'h2', args: ['Rafi', 0], expected: { name: 'Rafi', score: 0, passed: false } },
        ],
      },
      {
        id: 'obj-key-value-exam-2',
        title: { en: 'Exam 2: Frequency Map from Array', bn: 'পরীক্ষা ২: অ্যারে থেকে ফ্রিকোয়েন্সি ম্যাপ' },
        prompt: {
          en: 'Write `countFrequency(words)` that returns an object mapping each string in `words` to how many times it appears.',
          bn: '`countFrequency(words)` ফাংশন লিখুন যা অ্যারের প্রতিটি শব্দ কতবার এসেছে তা key-value অবজেক্ট হিসেবে রিটার্ন করবে।',
        },
        functionName: 'countFrequency',
        starterCode: `function countFrequency(words) {\n  // Build key-value frequency object\n  \n}`,
        hint: {
          en: 'Use `counts[w] = (counts[w] || 0) + 1;` inside a loop.',
          bn: 'লুপের ভেতর `counts[w] = (counts[w] || 0) + 1;` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', args: [['js', 'html', 'js']], expected: { js: 2, html: 1 } },
          { id: 'v2', args: [['a', 'b', 'a', 'c', 'a']], expected: { a: 3, b: 1, c: 1 } },
        ],
        hiddenTests: [
          { id: 'h1', args: [[]], expected: {} },
          { id: 'h2', args: [['solo']], expected: { solo: 1 } },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: Working with Objects', bn: 'MDN: অবজেক্ট ও Key-Value গাইড' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects',
      },
      {
        title: { en: 'JavaScript.info: Objects Basics', bn: 'JavaScript.info: অবজেক্টের মৌলিক ধারণা' },
        source: 'JavaScript.info',
        type: 'article',
        url: 'https://javascript.info/object',
      },
      {
        title: { en: 'YouTube: JavaScript Objects Key-Value Pairs', bn: 'YouTube: JavaScript অবজেক্ট টিউটোরিয়াল' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+objects+key+value+pairs+tutorial',
      },
    ],
  },

  'obj-access-modify': {
    extraQuizzes: [
      {
        question: {
          en: 'When MUST you use bracket notation `obj[key]` instead of dot notation `obj.key`?',
          bn: 'কখন ডট নোটেশন (`obj.key`)-এর বদলে অবশ্যই ব্র্যাকেট নোটেশন (`obj[key]`) ব্যবহার করতে হয়?',
        },
        options: {
          en: [
            'When the property name is stored in a variable or contains spaces/hyphens',
            'Whenever the value is a number',
            'Only inside `for` loops',
            'Never, dot notation always works for variables',
          ],
          bn: [
            'যখন কী-এর নাম কোনো ভেরিয়েবলে থাকে বা নামে স্পেস/হাইফেন থাকে',
            'মান সংখ্যা হলে',
            'শুধু লুপের ভেতরে',
            'কখনোই না, ডট সবসময় কাজ করে',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Dot notation looks up the literal key name; bracket notation evaluates variables/expressions like `obj[dynamicKey]`.',
          bn: 'ভেরিয়েবলের মান দিয়ে প্রপার্টি পড়তে বা স্পেসযুক্ত কী-তে অবশ্যই `obj[key]` লাগে।',
        },
      },
      {
        question: {
          en: 'What does `delete user.tempToken;` do?',
          bn: '`delete user.tempToken;` চালালে কী ঘটে?',
        },
        options: {
          en: [
            'Removes the `tempToken` property completely from `user`',
            'Sets `tempToken` to `null` while keeping the key',
            'Deletes the whole `user` object',
            'Throws a TypeError',
          ],
          bn: [
            '`user` অবজেক্ট থেকে `tempToken` প্রপার্টিটি সম্পূর্ণভাবে মুছে দেয়',
            'মান `null` করে রাখে',
            'পুরো `user` অবজেক্ট মুছে ফেলে',
            'TypeError দেয়',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: '`delete obj.prop` removes the key from the object.',
          bn: '`delete` অপারেটর অবজেক্ট থেকে ওই কী-টি একেবারে সরিয়ে ফেলে।',
        },
      },
      {
        question: {
          en: 'How do you create an updated copy of `user` with `role: "admin"` without mutating the original object?',
          bn: 'মূল `user` অবজেক্ট পরিবর্তন না করে `role: "admin"` যুক্ত নতুন কপি তৈরি করার আধুনিক উপায় কোনটি?',
        },
        options: {
          en: ['const next = { ...user, role: "admin" };', 'const next = user; next.role = "admin";', 'user.push({ role: "admin" })', 'delete user.role'],
          bn: ['const next = { ...user, role: "admin" };', 'const next = user; next.role = "admin";', 'user.push({ role: "admin" })', 'delete user.role'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Object spread `{ ...user, role: "admin" }` creates a shallow copy with updated properties.',
          bn: 'স্প্রেড অপারেটর `{ ...user, role: "admin" }` মূল অবজেক্ট না বদলে নতুন কপি দেয়।',
        },
      },
      {
        question: {
          en: 'Given `const key = "score"; const obj = { score: 10, key: 99 };`, what is `obj[key]`?',
          bn: '`const key = "score"; const obj = { score: 10, key: 99 };` হলে `obj[key]`-এর মান কত?',
        },
        options: {
          en: ['10', '99', 'undefined', '"score"'],
          bn: ['10', '99', 'undefined', '"score"'],
        },
        correctIndex: 0,
        explanation: {
          en: '`obj[key]` evaluates variable `key` ("score") -> 10, while `obj.key` reads literal "key" -> 99.',
          bn: '`obj[key]` ভেরিয়েবল `key`-এর মান `"score"` পড়ে ১০ দেয়, আর `obj.key` দিলে ৯৯ আসতো।',
        },
      },
      {
        question: {
          en: 'How do you use a variable `field` as a computed key while creating an object literal?',
          bn: 'অবজেক্ট লিটারেল তৈরির সময় `field` ভেরিয়েবলের মানকে কী (key) হিসেবে বসাতে কী ব্যবহার করা হয়?',
        },
        options: {
          en: ['{ [field]: value }', '{ field: value }', '{ (field): value }', '{ $field: value }'],
          bn: ['{ [field]: value }', '{ field: value }', '{ (field): value }', '{ $field: value }'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Computed property names `[expression]` evaluate the key dynamically.',
          bn: 'ডায়নামিক কী বসাতে `{ [field]: value }` সিনট্যাক্স ব্যবহৃত হয়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'obj-access-modify-exam-1',
        title: { en: 'Exam 1: Immutable Property Update', bn: 'পরীক্ষা ১: মূল অবজেক্ট না বদলে আপডেট' },
        prompt: {
          en: 'Write `setProp(obj, key, value)` returning a NEW object copy with `[key]: value` set, leaving the input `obj` untouched.',
          bn: '`setProp(obj, key, value)` ফাংশন লিখুন যা মূল `obj` না বদলে `[key]: value` যুক্ত/আপডেট করা একটি নতুন অবজেক্ট রিটার্ন করবে।',
        },
        functionName: 'setProp',
        starterCode: `function setProp(obj, key, value) {\n  // Return updated shallow copy\n  \n}`,
        hint: {
          en: 'Use spread & computed property: `return { ...obj, [key]: value };`.',
          bn: '`return { ...obj, [key]: value };` ব্যবহার করুন।',
        },
        visibleTests: [
          { id: 'v1', args: [{ a: 1, b: 2 }, 'b', 99], expected: { a: 1, b: 99 } },
          { id: 'v2', args: [{ name: 'Ali' }, 'role', 'student'], expected: { name: 'Ali', role: 'student' } },
        ],
        hiddenTests: [
          { id: 'h1', args: [{}, 'x', 10], expected: { x: 10 } },
          { id: 'h2', args: [{ k: true }, 'k', false], expected: { k: false } },
        ],
      },
      {
        id: 'obj-access-modify-exam-2',
        title: { en: 'Exam 2: Omit Keys Safely', bn: 'পরীক্ষা ২: নির্দিষ্ট কী বাদ দিয়ে নতুন অবজেক্ট' },
        prompt: {
          en: 'Write `omitKey(obj, keyToRemove)` returning a NEW shallow copy of `obj` without `keyToRemove` (without mutating `obj`).',
          bn: '`omitKey(obj, keyToRemove)` ফাংশন লিখুন যা মূল `obj` ঠিক রেখে `keyToRemove` বাদ দিয়ে নতুন অবজেক্ট রিটার্ন করবে।',
        },
        functionName: 'omitKey',
        starterCode: `function omitKey(obj, keyToRemove) {\n  // Copy obj and delete keyToRemove on the copy\n  \n}`,
        hint: {
          en: 'Make `const copy = { ...obj }; delete copy[keyToRemove]; return copy;`.',
          bn: '`const copy = { ...obj }; delete copy[keyToRemove]; return copy;` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', args: [{ name: 'Ali', password: 'secret' }, 'password'], expected: { name: 'Ali' } },
          { id: 'v2', args: [{ a: 1, b: 2 }, 'c'], expected: { a: 1, b: 2 } },
        ],
        hiddenTests: [
          { id: 'h1', args: [{ x: 5 }, 'x'], expected: {} },
          { id: 'h2', args: [{}, 'y'], expected: {} },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: Property Accessors (Dot vs Bracket)', bn: 'MDN: ডট বনাম ব্র্যাকেট অ্যাক্সেস' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors',
      },
      {
        title: { en: 'Google Search: JavaScript Computed Properties & Spread', bn: 'Google: ডায়নামিক প্রপার্টি ও স্প্রেড' },
        source: 'Google',
        type: 'article',
        url: 'https://www.google.com/search?q=javascript+object+bracket+notation+and+spread+operator',
      },
      {
        title: { en: 'YouTube: Accessing & Modifying JS Objects', bn: 'YouTube: অবজেক্ট পড়া ও পরিবর্তন টিউটোরিয়াল' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+object+dot+vs+bracket+notation',
      },
    ],
  },

  'obj-nested': {
    extraQuizzes: [
      {
        question: {
          en: 'What does optional chaining `user?.address?.city` return if `address` is `undefined`?',
          bn: '`address` যদি `undefined` হয়, তবে `user?.address?.city` কী রিটার্ন করবে?',
        },
        options: {
          en: ['undefined (without crashing)', 'Throws TypeError', 'null', '""'],
          bn: ['undefined (কোনো এরর ছাড়াই)', 'TypeError ছোড়ে', 'null', '""'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Optional chaining `?.` short-circuits and returns `undefined` instead of throwing when the left side is nullish.',
          bn: '`?.` বাম পাশ null বা undefined হলে প্রোগ্রাম ক্র্যাশ না করে নিরাপদে undefined দেয়।',
        },
      },
      {
        question: {
          en: 'What is the pitfall of shallow copying `{ ...user }` when `user.scores` is a nested object or array?',
          bn: 'নেস্টেড অবজেক্ট বা অ্যারের ক্ষেত্রে সাধারণ স্প্রেড কপি (`{ ...user }`) করলে কী সমস্যা হতে পারে?',
        },
        options: {
          en: [
            'Nested objects still share the same inner reference between copy and original',
            'Nested properties are deleted automatically',
            'It throws a SyntaxError',
            'Strings turn into numbers',
          ],
          bn: [
            'ভেতরের নেস্টেড অবজেক্ট/অ্যারের রেফারেন্স আগেরটিই থেকে যায়, তাই ভেতরে বদলালে মূলটিতেও বদলায়',
            'নেস্টেড প্রপার্টি মুছে যায়',
            'SyntaxError হয়',
            'স্ট্রিং সংখ্যা হয়ে যায়',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Spread creates a shallow copy; use `structuredClone(user)` or spread each nested level when deep independence is needed.',
          bn: 'স্প্রেড শুধু ওপরের স্তর কপি করে; গভীর কপির জন্য `structuredClone()` বা ভেতরের স্তরও স্প্রেড করতে হয়।',
        },
      },
      {
        question: {
          en: 'Which built-in function creates a true deep clone of nested plain objects and arrays?',
          bn: 'নেস্টেড অবজেক্ট ও অ্যারের সম্পূর্ণ গভীর কপি (deep clone) তৈরি করে কোন বিল্ট-ইন ফাংশন?',
        },
        options: {
          en: ['structuredClone(obj)', 'Object.keys(obj)', 'Array.isArray(obj)', 'Object.freeze(obj)'],
          bn: ['structuredClone(obj)', 'Object.keys(obj)', 'Array.isArray(obj)', 'Object.freeze(obj)'],
        },
        correctIndex: 0,
        explanation: {
          en: '`structuredClone()` recursively clones nested objects, arrays, Dates, Maps, and Sets cleanly.',
          bn: '`structuredClone()` নেস্টেড সব স্তর সম্পূর্ণ আলাদা মেমোরিতে কপি করে।',
        },
      },
      {
        question: {
          en: 'How do you access `"Dhaka"` inside `const student = { profile: { contact: { city: "Dhaka" } } };`?',
          bn: '`const student = { profile: { contact: { city: "Dhaka" } } };` থেকে `"Dhaka"` পাওয়ার উপায় কী?',
        },
        options: {
          en: ['student.profile.contact.city', 'student.city', 'student[0][0]', 'student.profile[city]'],
          bn: ['student.profile.contact.city', 'student.city', 'student[0][0]', 'student.profile[city]'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Chain property accessors step by step through each nested level.',
          bn: 'প্রতিটি নেস্টেড ধাপের নাম পরপর ডট দিয়ে লিখতে হয়।',
        },
      },
      {
        question: {
          en: 'What does `user?.profile?.city ?? "Unknown"` return when `user = {}`?',
          bn: '`user = {}` হলে `user?.profile?.city ?? "Unknown"`-এর ফলাফল কী?',
        },
        options: {
          en: ['"Unknown"', 'undefined', 'TypeError', 'null'],
          bn: ['"Unknown"', 'undefined', 'TypeError', 'null'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Optional chaining yields `undefined`, which `??` replaces with `"Unknown"`.',
          bn: '`?.` থেকে `undefined` আসায় `??` ডান পাশের `"Unknown"` রিটার্ন করবে।',
        },
      },
    ],
    codeExams: [
      {
        id: 'obj-nested-exam-1',
        title: { en: 'Exam 1: Safe Nested City Lookup', bn: 'পরীক্ষা ১: নিরাপদে নেস্টেড তথ্য পড়া' },
        prompt: {
          en: 'Write `getLearnerCity(student)` that safely reads `student?.profile?.address?.city` and returns `"Unknown"` if missing or empty.',
          bn: '`getLearnerCity(student)` ফাংশন লিখুন যা ক্র্যাশ না করে `student?.profile?.address?.city` পড়বে এবং না থাকলে `"Unknown"` রিটার্ন করবে।',
        },
        functionName: 'getLearnerCity',
        starterCode: `function getLearnerCity(student) {\n  // Use optional chaining and fallback\n  \n}`,
        hint: {
          en: 'Return `student?.profile?.address?.city || "Unknown"`.',
          bn: '`student?.profile?.address?.city || "Unknown"` রিটার্ন করুন।',
        },
        visibleTests: [
          { id: 'v1', args: [{ profile: { address: { city: 'Dhaka' } } }], expected: 'Dhaka' },
          { id: 'v2', args: [{ profile: {} }], expected: 'Unknown' },
        ],
        hiddenTests: [
          { id: 'h1', args: [null], expected: 'Unknown' },
          { id: 'h2', args: [{ profile: { address: { city: '' } } }], expected: 'Unknown' },
        ],
      },
      {
        id: 'obj-nested-exam-2',
        title: { en: 'Exam 2: Deep Update Nested Preference', bn: 'পরীক্ষা ২: নেস্টেড প্রপার্টি ইমিউটেবল আপডেট' },
        prompt: {
          en: 'Write `updateTheme(state, newTheme)` given `state = { settings: { ui: { theme: "dark", fontSize: 14 } } }`. Return a NEW object with updated `theme` without mutating `state` or `state.settings.ui`.',
          bn: '`updateTheme(state, newTheme)` লিখুন যা মূল `state` বা `state.settings.ui` পরিবর্তন না করে নতুন নেস্টেড কপিতে `theme` আপডেট করে রিটার্ন করবে।',
        },
        functionName: 'updateTheme',
        starterCode: `function updateTheme(state, newTheme) {\n  // Return nested copy with theme updated\n  \n}`,
        hint: {
          en: 'Spread each nested object level: `{ ...state, settings: { ...state.settings, ui: { ...state.settings.ui, theme: newTheme } } }`.',
          bn: 'প্রতিটি নেস্টেড স্তর `{ ... }` স্প্রেড করে `theme: newTheme` সেট করুন।',
        },
        visibleTests: [
          {
            id: 'v1',
            args: [{ settings: { ui: { theme: 'dark', fontSize: 14 } } }, 'light'],
            expected: { settings: { ui: { theme: 'light', fontSize: 14 } } },
          },
        ],
        hiddenTests: [
          {
            id: 'h1',
            args: [{ settings: { lang: 'bn', ui: { theme: 'light', fontSize: 16 } } }, 'dark'],
            expected: { settings: { lang: 'bn', ui: { theme: 'dark', fontSize: 16 } } },
          },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: Optional Chaining (?.)', bn: 'MDN: অপশনাল চেইনিং (?.) গাইড' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining',
      },
      {
        title: { en: 'MDN: structuredClone() Deep Copy', bn: 'MDN: structuredClone() ডিপ কপি' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone',
      },
      {
        title: { en: 'YouTube: Nested Objects & Optional Chaining', bn: 'YouTube: নেস্টেড অবজেক্ট ও ?.' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+nested+objects+optional+chaining+tutorial',
      },
    ],
  },

  'obj-methods': {
    extraQuizzes: [
      {
        question: {
          en: 'What is a "method" on a JavaScript object?',
          bn: 'JavaScript অবজেক্টের "মেথড" বলতে কী বোঝায়?',
        },
        options: {
          en: [
            'A function stored as a property value on the object',
            'Any numeric property',
            'A comment inside an object',
            'A JSON file on disk',
          ],
          bn: [
            'অবজেক্টের প্রপার্টি হিসেবে সংরক্ষিত একটি ফাংশন',
            'যেকোনো সংখ্যাসূচক প্রপার্টি',
            'অবজেক্টের কমেন্ট',
            'ডিস্কের JSON ফাইল',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'When an object property holds a function, invoking it via `obj.fn()` is a method call.',
          bn: 'অবজেক্টের ভেতরে থাকা ফাংশনকেই মেথড বলে।',
        },
      },
      {
        question: {
          en: 'Inside `const user = { name: "Nadia", greet() { return this.name; } };`, what does `this` refer to when calling `user.greet()`?',
          bn: '`user.greet()` কল করলে মেথডের ভেতরের `this` কাকে নির্দেশ করে?',
        },
        options: {
          en: ['The `user` object before the dot', 'The global `window` always', 'The string "Nadia"', 'undefined always'],
          bn: ['ডটের আগের `user` অবজেক্টকে', 'সবসময় window-কে', '"Nadia" স্ট্রিংকে', 'সবসময় undefined'],
        },
        correctIndex: 0,
        explanation: {
          en: 'In a regular method call `obj.method()`, `this` binds to `obj`.',
          bn: 'রেগুলার মেথড কল করার সময় ডটের বামের অবজেক্টই `this` হয়।',
        },
      },
      {
        question: {
          en: 'Why should you avoid defining an object method as an arrow function `greet: () => this.name`?',
          bn: 'অবজেক্টের মেথড হিসেবে অ্যারো ফাংশন (`greet: () => this.name`) ব্যবহার না করার পরামর্শ দেওয়া হয় কেন?',
        },
        options: {
          en: [
            'Arrow functions do not have their own `this`; they inherit outer `this` instead of the object',
            'Arrow functions cannot return strings',
            'Arrow functions cause SyntaxError in objects',
            'Arrow functions delete properties',
          ],
          bn: [
            'অ্যারো ফাংশনের নিজস্ব `this` নেই; এটি বাইরের স্কোপ থেকে `this` নেয়, অবজেক্ট থেকে নয়',
            'অ্যারো ফাংশন স্ট্রিং রিটার্ন করতে পারে না',
            'SyntaxError হয়',
            'প্রপার্টি মুছে দেয়',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Use ES6 shorthand method syntax `greet() { ... }` so `this` properly refers to the enclosing object.',
          bn: 'মেথডে `this` ঠিক রাখতে `greet() { ... }` শর্টহ্যান্ড বা রেগুলার ফাংশন ব্যবহার করতে হয়।',
        },
      },
      {
        question: {
          en: 'Which static method returns an array of an object’s own enumerable property names?',
          bn: 'অবজেক্টের নিজস্ব সব কী (keys) অ্যারে হিসেবে পাওয়া যায় কোন মেথডে?',
        },
        options: {
          en: ['Object.keys(obj)', 'Object.values(obj)', 'obj.keys()', 'Array.keys(obj)'],
          bn: ['Object.keys(obj)', 'Object.values(obj)', 'obj.keys()', 'Array.keys(obj)'],
        },
        correctIndex: 0,
        explanation: {
          en: '`Object.keys(obj)` returns keys, `Object.values(obj)` returns values, and `Object.entries(obj)` returns `[key, value]` pairs.',
          bn: '`Object.keys()` কী-এর অ্যারে, `Object.values()` মানের অ্যারে এবং `Object.entries()` জোড়া দেয়।',
        },
      },
      {
        question: {
          en: 'What does `Object.freeze(config)` do?',
          bn: '`Object.freeze(config)` কী কাজ করে?',
        },
        options: {
          en: [
            'Prevents adding, deleting, or modifying top-level properties on `config`',
            'Pauses JavaScript execution for 1 second',
            'Deletes all keys from `config`',
            'Converts `config` to JSON text',
          ],
          bn: [
            '`config`-এ নতুন প্রপার্টি যোগ, বাদ বা পরিবর্তন করা আটকে দেয়',
            'কোড ১ সেকেন্ড থামিয়ে দেয়',
            'সব কী মুছে দেয়',
            'JSON টেক্সটে বদলে দেয়',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: '`Object.freeze()` makes an object shallowly immutable.',
          bn: '`Object.freeze()` অবজেক্টের টপ-লেভেল প্রপার্টি পরিবর্তন অযোগ্য করে।',
        },
      },
    ],
    codeExams: [
      {
        id: 'obj-methods-exam-1',
        title: { en: 'Exam 1: Counter Object with Methods', bn: 'পরীক্ষা ১: মেথডসহ কাউন্টার অবজেক্ট' },
        prompt: {
          en: 'Write `runCounterOps(start, ops)` that creates an object with `value: start`, `inc()` (+1), `dec()` (-1), and `get()` returning `this.value`. Execute each op string in `ops` (`"inc"` or `"dec"`) and return `counter.get()`.',
          bn: '`runCounterOps(start, ops)` লিখুন যেখানে `value`, `inc()`, `dec()`, `get()` মেথডসহ একটি অবজেক্ট তৈরি করে `ops` অনুযায়ী চালিয়ে `counter.get()` রিটার্ন করতে হবে।',
        },
        functionName: 'runCounterOps',
        starterCode: `function runCounterOps(start, ops) {\n  const counter = {\n    value: start,\n    inc() { this.value += 1; },\n    dec() { this.value -= 1; },\n    get() { return this.value; }\n  };\n  // Apply each op in ops and return counter.get()\n  \n}`,
        hint: {
          en: 'Loop `for (const op of ops)` and call `if (op === "inc") counter.inc(); else if (op === "dec") counter.dec();`.',
          bn: '`for (const op of ops)` চালিয়ে `"inc"` হলে `counter.inc()`, `"dec"` হলে `counter.dec()` কল করে `counter.get()` দিন।',
        },
        visibleTests: [
          { id: 'v1', args: [10, ['inc', 'inc', 'dec']], expected: 11 },
          { id: 'v2', args: [0, ['dec', 'dec']], expected: -2 },
        ],
        hiddenTests: [
          { id: 'h1', args: [5, []], expected: 5 },
          { id: 'h2', args: [1, ['inc', 'inc', 'inc']], expected: 4 },
        ],
      },
      {
        id: 'obj-methods-exam-2',
        title: { en: 'Exam 2: Summarize Object with Object.values', bn: 'পরীক্ষা ২: Object.values দিয়ে পরিসংখ্যান' },
        prompt: {
          en: 'Write `summarizeMarks(marksObj)` using `Object.values()` and `Object.keys()` to return `{ subjects: count, total: sum }`.',
          bn: '`Object.keys()` এবং `Object.values()` ব্যবহার করে `summarizeMarks(marksObj)` লিখুন যা `{ subjects, total }` অবজেক্ট রিটার্ন করবে।',
        },
        functionName: 'summarizeMarks',
        starterCode: `function summarizeMarks(marksObj) {\n  // Return { subjects, total }\n  \n}`,
        hint: {
          en: 'Use `const vals = Object.values(marksObj);` to compute length and sum.',
          bn: '`const vals = Object.values(marksObj);` থেকে মোট বিষয় ও যোগফল বের করুন।',
        },
        visibleTests: [
          { id: 'v1', args: [{ math: 80, js: 95, algo: 85 }], expected: { subjects: 3, total: 260 } },
          { id: 'v2', args: [{ js: 100 }], expected: { subjects: 1, total: 100 } },
        ],
        hiddenTests: [
          { id: 'h1', args: [{}], expected: { subjects: 0, total: 0 } },
          { id: 'h2', args: [{ a: 10, b: 20 }], expected: { subjects: 2, total: 30 } },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: Method Definitions & Object Static Methods', bn: 'MDN: অবজেক্ট মেথড ও this' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Method_definitions',
      },
      {
        title: { en: 'JavaScript.info: Object Methods and "this"', bn: 'JavaScript.info: অবজেক্ট মেথড ও "this"' },
        source: 'JavaScript.info',
        type: 'article',
        url: 'https://javascript.info/object-methods',
      },
      {
        title: { en: 'YouTube: Object Methods & this Keyword in JS', bn: 'YouTube: অবজেক্ট মেথড ও this কীওয়ার্ড' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+object+methods+this+keyword+tutorial',
      },
    ],
  },

  'obj-iteration': {
    extraQuizzes: [
      {
        question: {
          en: 'What does `Object.entries({ a: 1, b: 2 })` return?',
          bn: '`Object.entries({ a: 1, b: 2 })` কী রিটার্ন করে?',
        },
        options: {
          en: ['[["a", 1], ["b", 2]]', '["a", "b"]', '[1, 2]', '{ a: 1, b: 2 }'],
          bn: ['[["a", 1], ["b", 2]]', '["a", "b"]', '[1, 2]', '{ a: 1, b: 2 }'],
        },
        correctIndex: 0,
        explanation: {
          en: '`Object.entries()` returns an array of `[key, value]` tuples, ideal for `for (const [k, v] of Object.entries(obj))`.',
          bn: '`Object.entries()` প্রতিটি প্রপার্টিকে `[key, value]` জোড়ার অ্যারে হিসেবে দেয়।',
        },
      },
      {
        question: {
          en: 'Which static method turns an array of `[key, value]` pairs back into an object?',
          bn: '`[key, value]` জোড়ার অ্যারে থেকে পুনরায় অবজেক্ট তৈরি করে কোন মেথড?',
        },
        options: {
          en: ['Object.fromEntries(entries)', 'Object.values(entries)', 'Array.toObject(entries)', 'JSON.stringify(entries)'],
          bn: ['Object.fromEntries(entries)', 'Object.values(entries)', 'Array.toObject(entries)', 'JSON.stringify(entries)'],
        },
        correctIndex: 0,
        explanation: {
          en: '`Object.fromEntries()` is the inverse of `Object.entries()`.',
          bn: '`Object.fromEntries()` হলো `Object.entries()`-এর ঠিক বিপরীত মেথড।',
        },
      },
      {
        question: {
          en: 'When iterating an object with `for (const key in obj)`, why is `Object.hasOwn(obj, key)` useful?',
          bn: '`for...in` দিয়ে অবজেক্ট ঘোরার সময় `Object.hasOwn(obj, key)` যাচাই করা ভালো কেন?',
        },
        options: {
          en: [
            'It ensures inherited prototype properties are skipped and only own properties are processed',
            'It sorts keys alphabetically',
            'It converts keys to numbers',
            'It freezes the object',
          ],
          bn: [
            'প্রোটোটাইপ থেকে আসা বাড়তি প্রপার্টি বাদ দিয়ে কেবল নিজস্ব প্রপার্টি নিশ্চিত করে',
            'কী-গুলো বর্ণানুক্রমে সাজায়',
            'সংখ্যায় রূপান্তর করে',
            'অবজেক্ট ফ্রিজ করে',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: '`Object.keys()` / `Object.entries()` already restrict to own enumerable properties automatically.',
          bn: 'Object.keys() ও Object.entries() এমনিতেই কেবল নিজস্ব প্রপার্টি দেয়।',
        },
      },
      {
        question: {
          en: 'How can you transform every value of an object `{ a: 1, b: 2 }` into `{ a: 2, b: 4 }`?',
          bn: 'একটি অবজেক্টের সব মান দ্বিগুণ করে নতুন অবজেক্ট বানানোর পরিষ্কার উপায় কোনটি?',
        },
        options: {
          en: [
            'Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, v * 2]))',
            'obj.map(v => v * 2)',
            'Object.keys(obj) * 2',
            'JSON.parse(obj)',
          ],
          bn: [
            'Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, v * 2]))',
            'obj.map(v => v * 2)',
            'Object.keys(obj) * 2',
            'JSON.parse(obj)',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Convert to entries, `.map()` the pairs, and convert back with `Object.fromEntries()`.',
          bn: 'Object.entries() দিয়ে অ্যারেতে নিয়ে `.map()` করে আবার `Object.fromEntries()` দিয়ে অবজেক্ট করা যায়।',
        },
      },
      {
        question: {
          en: 'How do you find how many own keys an object `obj` has?',
          bn: 'একটি অবজেক্ট `obj`-এ মোট কয়টি প্রপার্টি আছে তা জানার সঠিক উপায় কী?',
        },
        options: {
          en: ['Object.keys(obj).length', 'obj.length', 'obj.size', 'Object.length(obj)'],
          bn: ['Object.keys(obj).length', 'obj.length', 'obj.size', 'Object.length(obj)'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Plain objects do not have a `.length` property; use `Object.keys(obj).length`.',
          bn: 'সাধারণ অবজেক্টের `.length` থাকে না, তাই `Object.keys(obj).length` ব্যবহার করতে হয়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'obj-iteration-exam-1',
        title: { en: 'Exam 1: Find Key With Highest Score', bn: 'পরীক্ষা ১: সর্বোচ্চ স্কোরের কী খোঁজা' },
        prompt: {
          en: 'Write `topScorer(scores)` using `Object.entries(scores)` to return the key (name) with the highest numeric value (return `null` if empty).',
          bn: '`Object.entries(scores)` ব্যবহার করে `topScorer(scores)` লিখুন যা সর্বোচ্চ মানধারী কী (নাম) রিটার্ন করবে (খালি হলে `null`)।',
        },
        functionName: 'topScorer',
        starterCode: `function topScorer(scores) {\n  // Iterate Object.entries(scores)\n  \n}`,
        hint: {
          en: 'Track `bestKey = null` and `bestVal = -Infinity`, updating whenever `val > bestVal`.',
          bn: '`bestVal = -Infinity` ধরে লুপে তুলনা করে সেরা কী আপডেট করুন।',
        },
        visibleTests: [
          { id: 'v1', args: [{ Amina: 92, Tariq: 88, Nadia: 97 }], expected: 'Nadia' },
          { id: 'v2', args: [{}], expected: null },
        ],
        hiddenTests: [
          { id: 'h1', args: [{ solo: -5 }], expected: 'solo' },
          { id: 'h2', args: [{ a: 10, b: 25, c: 20 }], expected: 'b' },
        ],
      },
      {
        id: 'obj-iteration-exam-2',
        title: { en: 'Exam 2: Filter Object Entries', bn: 'পরীক্ষা ২: অবজেক্টের প্রপার্টি ফিল্টার করা' },
        prompt: {
          en: 'Write `filterByMinValue(obj, minVal)` using `Object.entries()` and `Object.fromEntries()` to return a new object keeping only entries whose value is `>= minVal`.',
          bn: '`Object.entries()` ও `Object.fromEntries()` দিয়ে `filterByMinValue(obj, minVal)` লিখুন যা কেবল `>= minVal` মানের প্রপার্টিগুলো রেখে নতুন অবজেক্ট দেবে।',
        },
        functionName: 'filterByMinValue',
        starterCode: `function filterByMinValue(obj, minVal) {\n  // Filter entries >= minVal and rebuild object\n  \n}`,
        hint: {
          en: 'Return `Object.fromEntries(Object.entries(obj).filter(([, v]) => v >= minVal))`.',
          bn: '`Object.fromEntries(Object.entries(obj).filter(([, v]) => v >= minVal))` রিটার্ন করুন।',
        },
        visibleTests: [
          { id: 'v1', args: [{ math: 80, eng: 45, js: 95 }, 60], expected: { math: 80, js: 95 } },
          { id: 'v2', args: [{ a: 10, b: 20 }, 50], expected: {} },
        ],
        hiddenTests: [
          { id: 'h1', args: [{ x: 5, y: 5 }, 5], expected: { x: 5, y: 5 } },
          { id: 'h2', args: [{}, 10], expected: {} },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: Object.entries() & Object.fromEntries()', bn: 'MDN: Object.entries() নির্দেশিকা' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries',
      },
      {
        title: { en: 'JavaScript.info: Object.keys, values, entries', bn: 'JavaScript.info: অবজেক্ট ইটারেশন' },
        source: 'JavaScript.info',
        type: 'article',
        url: 'https://javascript.info/keys-values-entries',
      },
      {
        title: { en: 'YouTube: Iterating Objects in JavaScript', bn: 'YouTube: JavaScript অবজেক্ট ইটারেশন' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+iterate+object+entries+keys+values',
      },
    ],
  },
};
