export const ARRAYS_AND_OBJECTS_LESSONS = {
  'arr-access-modify': {
    objectives: {
      en: [
        'Create ordered lists with square brackets [ ] and inspect their .length property.',
        'Read and modify array elements cleanly using zero-based indices (0 to length - 1).',
        'Understand const array binding vs. mutating elements inside an array, plus .at(-1) for reading from the end.',
      ],
      bn: [
        'স্কয়ার ব্র্যাকেট [ ] দিয়ে ক্রমবদ্ধ তালিকা (Array) তৈরি ও .length প্রপার্টি ব্যবহার করা।',
        '০-ভিত্তিক ইনডেক্স (0 থেকে length - 1) দিয়ে উপাদান পড়া ও পরিবর্তন করা।',
        'const দিয়ে তৈরি অ্যারের উপাদান পরিবর্তন এবং .at(-1) দিয়ে শেষ উপাদান পড়ার নিয়ম বোঝা।',
      ],
    },
    concept: {
      en: 'An Array is an ordered, index-based collection of values where elements sit at consecutive integer positions starting from index 0.',
      bn: 'অ্যারে (Array) হলো একাধিক মানের একটি ক্রমবদ্ধ তালিকা, যেখানে প্রতিটি মান ০ থেকে শুরু হওয়া ধারাবাহিক ইনডেক্স নম্বর দিয়ে পড়া ও পরিবর্তন করা যায়।',
    },
    explanation: {
      en: `Whenever you need to store an ordered sequence of items—such as quiz scores, a list of filenames, or steps in a path—an Array is your primary data structure. You create one using square brackets [item0, item1, item2], and JavaScript arrays can hold numbers, strings, booleans, objects, or even other arrays.

Array indexing is zero-based: the very first item sits at index 0, the second at index 1, and the last item at arr.length - 1. Accessing an out-of-bounds index (such as arr[99] or arr[-1]) does not throw an error; instead bracket access returns undefined (though modern arr.at(-1) cleanly returns the last element!).

A frequent point of confusion is const with arrays: declaring const scores = [10, 20]; prevents reassigning the variable scores = [30, 40], because the reference is constant. However, you CAN still mutate the contents inside that array—for example, scores[0] = 99 or scores.push(30).`,
      bn: `যখন একাধিক তথ্যকে একটি নির্দিষ্ট ক্রমে সাজিয়ে রাখতে হয়—যেমন পরীক্ষার নম্বর, পণ্যের তালিকা বা করণীয় কাজের তালিকা—তখন Array ব্যবহৃত হয়। স্কয়ার ব্র্যাকেট [item0, item1] দিয়ে অ্যারে তৈরি করা হয় এবং এতে সংখ্যা, টেক্সট, বুলিয়ান এমনকি অন্য অবজেক্ট বা অ্যারেও রাখা যায়।

অ্যারের ইনডেক্সিং ০ থেকে শুরু হয়: প্রথম উপাদানের ইনডেক্স 0, দ্বিতীয়টির 1 এবং শেষ উপাদানের ইনডেক্স হলো arr.length - 1। সীমার বাইরের ইনডেক্স (যেমন arr[99] বা arr[-1]) দিলে এরর না দিয়ে undefined আসে; তবে আধুনিক arr.at(-1) ব্যবহার করে সহজেই শেষ উপাদান পড়া যায়!

মনে রাখবেন, const scores = [10, 20]; লিখলে আপনি পুরো scores ভেরিয়েবলটিকে নতুন অ্যারেতে বদলাতে পারবেন না (scores = [] দিলে TypeError হবে), কিন্তু অ্যারের ভেতরের উপাদানগুলো (scores[0] = 99) অনায়াসে পরিবর্তন করতে পারবেন।`,
    },
    keyPoints: {
      en: [
        'Zero-Based Indexing: First element is arr[0]; final element is arr[arr.length - 1] (or arr.at(-1)).',
        'Dynamic Length: Reading arr.length always tells you how many items currently exist.',
        'const Protects the Binding, Not Contents: Use const by default for arrays unless you plan to reassign the whole variable.',
        'Avoid Sparse Holes: Never assign way past the end like arr[10] = "x" on a 2-item array—it leaves empty undefined slots.',
      ],
      bn: [
        '০ থেকে শুরু: প্রথম উপাদান arr[0] এবং শেষ উপাদান arr[arr.length - 1] বা arr.at(-1)।',
        'ডাইনামিক দৈর্ঘ্য: arr.length সবসময় বর্তমান উপাদানের সংখ্যা বলে দেয়।',
        'const ও মিউটেশন: const অ্যারেতে উপাদান বদলানো যায়, শুধু ভেরিয়েবলটি নতুন করে অ্যাসাইন করা যায় না।',
        'ফাঁকা ঘর এড়ানো: ছোট অ্যারেতে অনেক দূরের ইনডেক্সে (arr[10] = 5) মান বসালে মাঝে ফাঁকা (empty) ঘর তৈরি হয়।',
      ],
    },
    commonMistakes: {
      en: [
        'Accessing arr[arr.length] expecting the last item—it is off by one and always returns undefined!',
        'Trying arr[-1] to get the last element (works in Python, returns undefined in JS; use arr[arr.length - 1] or arr.at(-1)).',
        'Checking if an array is empty with if (arr === []) — two separate array literals never satisfy === because they are different object references! Always check if (arr.length === 0).',
      ],
      bn: [
        'শেষ উপাদান পেতে arr[arr.length] লেখা—এতে সবসময় undefined আসে (সঠিক হলো arr.length - 1)।',
        'Python-এর মতো arr[-1] দিয়ে শেষ উপাদান খোঁজা (JS-এ arr.at(-1) ব্যবহার করুন)।',
        'অ্যারে খালি কিনা বুঝতে arr === [] লেখা—JavaScript-এ দুটি আলাদা [] কখনো === হয় না! সবসময় arr.length === 0 দিয়ে পরীক্ষা করুন।',
      ],
    },
    realWorldUse: {
      en: 'Leaderboards, shopping cart lists, daily streak logs, and ordered algorithmic inputs are all stored and updated via arrays.',
      bn: 'লিডারবোর্ড, শপিং কার্টের পণ্যের তালিকা, এবং প্রোগ্রামিং সমস্যার ইনপুট তালিকা সংরক্ষণে অ্যারে ব্যবহৃত হয়।',
    },
    syntax: `const items = ["JS", "Arrays", "Logic"];
console.log(items[0]); // "JS"
items[1] = "Objects";
console.log(items.length); // 3`,
    examples: [
      {
        title: { en: 'Updating First and Last Items', bn: 'প্রথম ও শেষ উপাদান আপডেট' },
        code: `const scores = [10, 20, 30];
scores[0] = 15;
scores[scores.length - 1] += 5;
console.log(scores); // [15, 20, 35]`,
        explanation: {
          en: 'scores.length - 1 dynamically targets the final element regardless of array size.',
          bn: 'scores.length - 1 সবসময় অ্যারের শেষ উপাদানটিকে নির্দেশ করে।',
        },
      },
      {
        title: { en: 'Swapping Two Array Elements', bn: 'অ্যারের দুটি উপাদানের স্থান বদল (Swap)' },
        code: `const letters = ["A", "B", "C"];
[letters[0], letters[2]] = [letters[2], letters[0]];
console.log(letters); // ["C", "B", "A"]`,
        explanation: {
          en: 'Array destructuring swaps two indices cleanly in a single line without a temporary variable.',
          bn: 'অ্যারে ডিস্ট্রাকচারিং ব্যবহার করে অতিরিক্ত ভেরিয়েবল ছাড়াই এক লাইনে দুটি উপাদান অদল-বদল করা যায়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What is logged?', bn: 'কনসোলে কী প্রিন্ট হবে?' },
      code: `const arr = [5, 10, 15];
arr[1] = arr[0] + arr[2];
console.log(arr[1]);`,
      options: ['20', '10', '25', '15'],
      correctIndex: 0,
      explanation: {
        en: 'arr[0] is 5 and arr[2] is 15, so arr[1] becomes 20.',
        bn: 'arr[0] = 5 ও arr[2] = 15, তাই arr[1]-এর নতুন মান হবে 20।',
      },
    },
    guidedPractice: {
      title: { en: 'Read & Update Middle Item', bn: 'মাঝের উপাদান আপডেট করুন' },
      instructions: {
        en: 'Update the middle element of tasks to "Solve Problems" and print the last item using .at(-1).',
        bn: 'tasks অ্যারের মাঝের উপাদানটি পরিবর্তন করে শেষ উপাদানটি .at(-1) দিয়ে প্রিন্ট করুন।',
      },
      starterCode: `const tasks = ["Learn", "Practice", "Deploy"];\ntasks[1] = "Solve Problems";\nconsole.log(tasks, "Last:", tasks.at(-1));`,
      solutionHint: {
        en: 'Index 1 updates "Practice" to "Solve Problems", and tasks.at(-1) returns "Deploy".',
        bn: 'ইনডেক্স ১-এ নতুন মান বসবে এবং .at(-1) শেষ মান "Deploy" দেখাবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What is the index of the last element in an array of length 5?',
          bn: '৫টি উপাদানের একটি অ্যারের শেষ উপাদানের ইনডেক্স কত?',
        },
        options: {
          en: ['4', '5', '1', '-1'],
          bn: ['4', '5', '1', '-1'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Because indices start at 0, a 5-item array has indices 0, 1, 2, 3, 4.',
          bn: 'ইনডেক্স ০ থেকে শুরু হওয়ায় ৫টি উপাদানের ইনডেক্স হয় ০, ১, ২, ৩, ৪।',
        },
      },
    ],
  },

  'arr-methods': {
    objectives: {
      en: [
        'Add and remove elements using push, pop, shift, unshift, slice, and splice.',
        'Transform, filter, search, and aggregate arrays cleanly with map, filter, find, includes, and reduce.',
        'Distinguish mutating methods (sort, push, splice) from non-mutating methods (map, filter, slice).',
      ],
      bn: [
        'push, pop, shift, unshift, slice ও splice দিয়ে অ্যারেতে উপাদান যোগ-বিয়োগ করা।',
        'map, filter, find, includes ও reduce দিয়ে অ্যারের ডাটা রূপান্তর, ফিল্টার ও হিসাব করা।',
        'কোন মেথড মূল অ্যারে বদলে দেয় (mutating) আর কোনটি নতুন অ্যারে বানায় (non-mutating) তা চেনা।',
      ],
    },
    concept: {
      en: 'Array Methods are built-in operations for adding, removing, searching, sorting, transforming, and summarizing array data.',
      bn: 'অ্যারে মেথড হলো JavaScript-এর তৈরি করা বিল্ট-ইন ফাংশন যা দিয়ে সহজেই অ্যারেতে ডাটা যোগ, বাদ, খোঁজা, ফিল্টার, রূপান্তর ও সারসংক্ষেপ করা যায়।',
    },
    explanation: {
      en: `JavaScript arrays include rich built-in methods that replace tedious boilerplate loops. At the ends of an array, push()/pop() add or remove from the back (fast O(1) operations), while unshift()/shift() add or remove from the front. Use slice(start, end) to extract a sub-array safely without touching the original, or includes(val)/find(fn) to search.

Modern JavaScript favors non-mutating transformation pipelines: map(fn) creates a new array of the same length by transforming every element; filter(fn) creates a new array keeping only elements that pass a Boolean test; and reduce((acc, cur) => ..., initial) collapses the whole array into a single value (sum, max, frequency map).

Always know whether a method mutates the original array! push, pop, shift, unshift, splice, reverse, and sort MODIFY the array in place (so call [...nums].sort((a, b) => a - b) when you want a sorted copy). Meanwhile map, filter, slice, concat, and reduce leave the original array untouched.`,
      bn: `অ্যারের সাধারণ কাজগুলোর জন্য বারবার লম্বা লুপ না লিখে JavaScript-এর বিল্ট-ইন মেথড ব্যবহার করা অনেক পরিচ্ছন্ন। অ্যারের শেষে যোগ-বাদ করতে push() ও pop() এবং শুরুতে যোগ-বাদ করতে unshift() ও shift() ব্যবহৃত হয়। মূল অ্যারে না বদলে অংশবিশেষ কপি করতে slice(start, end) এবং নির্দিষ্ট উপাদান খুঁজতে includes() বা find() ব্যবহৃত হয়।

আধুনিক কোডে নন-মিউটেটিং (মূল অ্যারে অপরিবর্তিত রাখা) মেথডগুলো অত্যন্ত জনপ্রিয়: map() প্রতিটি উপাদানকে রূপান্তর করে একই দৈর্ঘ্যের নতুন অ্যারে বানায়; filter() শর্ত পূরণ করা উপাদানগুলো দিয়ে নতুন অ্যারে বানায়; আর reduce((acc, cur) => ..., initial) পুরো অ্যারে থেকে একটি একক ফলাফল (যেমন মোট যোগফল বা কাউন্ট ম্যাপ) তৈরি করে।

মনে রাখা জরুরি কোন মেথড মূল অ্যারে বদলে দেয়: push, pop, splice, reverse এবং sort মূল অ্যারে সরাসরি বদলে দেয়। তাই মূল অ্যারে বাঁচাতে চাইলে [...arr].sort((a, b) => a - b) এভাবে কপি করে sort করুন।`,
    },
    keyPoints: {
      en: [
        'Mutating vs. Non-Mutating: map/filter/slice/reduce return NEW values; push/pop/splice/sort/reverse modify in place.',
        'Numeric Sort Trap: [10, 2, 1].sort() sorts alphabetically as ["1", "10", "2"]! Always pass (a, b) => a - b for numbers.',
        'slice vs. splice: slice(start, end) is non-mutating copy; splice(start, deleteCount) mutates the original array.',
        'Always Pass Initial Value to reduce: prices.reduce((a, b) => a + b, 0) avoids errors on empty arrays.',
      ],
      bn: [
        'মূল অ্যারে বদল বনাম নতুন কপি: map, filter, slice, reduce নতুন ফলাফল দেয়; push, pop, splice, sort আসল অ্যারে বদলায়।',
        'সংখ্যা সাজানোর ফাঁদ: সাধারণ .sort() অক্ষরক্রমে সাজায় ([10, 2].sort() দেয় [10, 2])! সংখ্যার জন্য সবসময় .sort((a, b) => a - b) লিখুন।',
        'slice বনাম splice: slice কপি করে (নিরাপদ), আর splice আসল অ্যারে কেটে পরিবর্তন করে।',
        'reduce-এ শুরু মান (0): খালি অ্যারেতে ক্র্যাশ এড়াতে সবসময় ২য় আর্গুমেন্ট (যেমন 0 বা {}) দিন।',
      ],
    },
    commonMistakes: {
      en: [
        'Calling nums.sort() without a comparator callback (a, b) => a - b, causing 100 to sort before 20.',
        'Expecting arr.push(5) to return the updated array (it returns the NEW LENGTH, not the array!).',
        'Using map() when you meant filter()—map always keeps the same array length (producing undefined when no branch returns).',
      ],
      bn: [
        'কম্প্যারেটর (a, b) => a - b ছাড়াই সংখ্যার অ্যারেতে .sort() চালানো।',
        'arr.push(5) নতুন অ্যারে রিটার্ন করবে মনে করা (আসলে এটি অ্যারের নতুন length সংখ্যাটি রিটার্ন করে!)।',
        'ফিল্টার করার জায়গায় map() ব্যবহার করে অ্যারের ভেতর অপ্রয়োজনীয় undefined ভরে ফেলা।',
      ],
    },
    realWorldUse: {
      en: 'Every modern dashboard filters lists (.filter), formats cards (.map), calculates totals (.reduce), and sorts leaderboards (.sort((a, b) => b.xp - a.xp)).',
      bn: 'সার্চ রেজাল্ট ফিল্টার (.filter), ডাটা ডিসপ্লে ফরম্যাট (.map), শপিং কার্টের মোট বিল (.reduce) ও স্কোরবোর্ড সাজাতে (.sort) এই মেথডগুলো প্রতিদিন ব্যবহৃত হয়।',
    },
    syntax: `const nums = [1, 2, 3, 4];
const evens = nums.filter((n) => n % 2 === 0); // [2, 4]
const doubled = evens.map((n) => n * 2);       // [4, 8]`,
    examples: [
      {
        title: { en: 'Summing Values with reduce', bn: 'reduce দিয়ে যোগফল নির্ণয়' },
        code: `const prices = [10, 25, 15];
const total = prices.reduce((acc, price) => acc + price, 0);
console.log(total); // 50`,
        explanation: {
          en: 'reduce() accumulates each element into a single summary value starting from initial value 0.',
          bn: 'reduce() ০ থেকে শুরু করে প্রতিটি মানকে একসাথে যোগ করে একটি চূড়ান্ত মান তৈরি করে।',
        },
      },
      {
        title: { en: 'Numeric Sorting Without Mutating Original', bn: 'মূল অ্যারে অক্ষত রেখে সংখ্যা সাজানো' },
        code: `const raw = [40, 5, 100, 12];
const sorted = [...raw].sort((a, b) => a - b);
console.log("Raw:", raw);       // [40, 5, 100, 12]
console.log("Sorted:", sorted); // [5, 12, 40, 100]`,
        explanation: {
          en: 'Copying with [...raw] preserves raw while (a, b) => a - b sorts numbers numerically instead of alphabetically.',
          bn: '[...raw] দিয়ে কপি করে (a, b) => a - b ব্যবহার করায় আসল অ্যারে ঠিক আছে এবং সংখ্যাগুলো ছোট থেকে বড় ক্রমে সেজেছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does console.log print?', bn: 'কনসোলে কী প্রিন্ট হবে?' },
      code: `const list = [10, 20, 30];
list.push(40);
list.shift();
console.log(list);`,
      options: ['[20, 30, 40]', '[10, 20, 30]', '[40, 20, 30]', '[10, 20, 40]'],
      correctIndex: 0,
      explanation: {
        en: 'push(40) appends 40 -> [10, 20, 30, 40]. shift() removes the first element 10 -> [20, 30, 40].',
        bn: 'push(40) শেষে 40 যোগ করে এবং shift() শুরুর 10 সরিয়ে দেয়, ফলে থাকে [20, 30, 40]।',
      },
    },
    guidedPractice: {
      title: { en: 'Filter & Sum Passing Scores', bn: 'ফিল্টার ও রিডিউস অনুশীলন' },
      instructions: {
        en: 'Filter scores >= 50 and use reduce to compute their sum.',
        bn: '৫০ বা তার বেশি নম্বরগুলো filter করে reduce দিয়ে যোগফল বের করুন।',
      },
      starterCode: `const scores = [35, 60, 48, 80, 90];\nconst passingSum = scores\n  .filter((s) => s >= 50)\n  .reduce((sum, s) => sum + s, 0);\nconsole.log(passingSum);`,
      solutionHint: {
        en: '60 + 80 + 90 equals 230.',
        bn: '৬০ + ৮০ + ৯০ মিলে যোগফল হবে 230।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which method returns a new array containing only elements that pass a test function?',
          bn: 'শর্ত পূরণ করা উপাদানগুলো নিয়ে নতুন অ্যারে তৈরি করে কোন মেথড?',
        },
        options: {
          en: ['filter()', 'push()', 'pop()', 'join()'],
          bn: ['filter()', 'push()', 'pop()', 'join()'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Array.prototype.filter() keeps every element for which the callback returns truthy.',
          bn: 'filter() কেবল সেই উপাদানগুলো নিয়েই নতুন অ্যারে বানায় যেগুলোর জন্য কলব্যাক true রিটার্ন করে।',
        },
      },
    ],
  },

  'arr-iteration': {
    objectives: {
      en: [
        'Traverse arrays using classic index-based for, clean for...of, and Array.prototype.forEach().',
        'Choose the right iteration style when you need numeric indices, early exit (break/return), or index comparisons.',
        'Avoid common pitfalls such as mutating an array’s length while iterating forward over it.',
      ],
      bn: [
        'সাধারণ ইনডেক্সভিত্তিক for, পরিচ্ছন্ন for...of এবং forEach() দিয়ে অ্যারে ভ্রমণ করা।',
        'কখন ইনডেক্স দরকার বা কখন মাঝপথে break দরকার সেই অনুযায়ী সঠিক লুপ বেছে নেওয়া।',
        'লুপ চলাকালীন অ্যারের দৈর্ঘ্য বদলে যাওয়ার মতো বাগ এড়ানো।',
      ],
    },
    concept: {
      en: 'Array Iteration visits elements of an array one by one using an index loop, for...of, or callback method to inspect, search, or aggregate values.',
      bn: 'অ্যারে ইটারেশন হলো অ্যারের শুরু থেকে শেষ পর্যন্ত প্রতিটি উপাদান একে একে পরিদর্শন করে খোঁজা, যাচাই বা গণনার কাজ সম্পন্ন করা।',
    },
    explanation: {
      en: `JavaScript gives you three primary ways to iterate over an array, each suited to a different problem:

1. for...of (const item of arr): The cleanest everyday loop when you simply need each value in order. Unlike forEach, you can exit early at any time with break, skip steps with continue, or return directly from an enclosing function.
2. Classic for (let i = 0; i < arr.length; i++): Essential whenever you need the numeric index—for example, iterating backward (i = arr.length - 1; i >= 0; i--), comparing neighbors (arr[i] and arr[i + 1]), or jumping in steps of 2.
3. arr.forEach((item, index) => ...): Convenient for simple side effects like logging, when you intend to visit every element unconditionally. Note that return inside a forEach callback only skips that single step (like continue)—it does NOT break out of the loop or return from the outer function!`,
      bn: `অ্যারের সব উপাদান ঘোরার জন্য JavaScript-এ তিনটি প্রধান পদ্ধতি রয়েছে, যেগুলোর প্রতিটির নিজস্ব ব্যবহার ক্ষেত্র আছে:

১. for...of লুপ: যখন শুধু মানগুলো নিয়ে কাজ করতে হয় তখন এটি সবচেয়ে পরিচ্ছন্ন। এতে প্রয়োজনে যেকোনো সময় break দিয়ে বের হয়ে যাওয়া বা continue ব্যবহার করা যায়।
২. প্রচলিত ইনডেক্স for লুপ: যখন ইনডেক্স নম্বর i দরকার হয়—যেমন উল্টো দিক থেকে আসা (i = arr.length - 1), পাশাপাশি দুটি উপাদান তুলনা করা (arr[i] ও arr[i + 1]), বা ২ ঘর করে লাফানো—তখন এটি অপরিহার্য।
৩. forEach() মেথড: প্রতিটি উপাদানের জন্য সাধারণ কোনো কাজ (যেমন প্রিন্ট) করতে এটি সহজ। তবে সতর্কতা: forEach()-এর ভেতর break কাজ করে না এবং return লিখলে বাইরের মূল ফাংশন থামে না, কেবল ওই ধাপটি বাদ পড়ে!`,
    },
    keyPoints: {
      en: [
        'Early Exit Support: Use for or for...of whenever break or early return is needed (searching, validation).',
        'Both Value & Index with entries(): for (const [i, item] of arr.entries()) gives both index and break support.',
        'forEach Cannot Break: Calling return inside forEach only exits the callback for that one item.',
        'Reverse Iteration: Classic for (let i = arr.length - 1; i >= 0; i--) walks cleanly from last to first.',
      ],
      bn: [
        'মাঝপথে থামা: কিছু খুঁজে পাওয়ামাত্র থামতে হলে (break/return) সবসময় for বা for...of ব্যবহার করুন।',
        'ইনডেক্স ও মান একসাথে: for (const [i, val] of arr.entries()) লিখলে ইনডেক্সও পাবেন আবার break-ও চলবে।',
        'forEach সীমাবদ্ধতা: forEach-এর ভেতর break ব্যবহার করা যায় না (SyntaxError দেয়)।',
        'উল্টো লুপ: পেছন থেকে সামনে যেতে হলে for (let i = arr.length - 1; i >= 0; i--) লিখুন।',
      ],
    },
    commonMistakes: {
      en: [
        'Writing return true; inside items.forEach(...) inside a search function expecting the outer function to return true—it does nothing to the outer function!',
        'Trying to use break inside arr.forEach() (throws Illegal break statement SyntaxError).',
        'Removing elements with splice() during a forward for loop—shifting indices causes the next element to be skipped!',
      ],
      bn: [
        'একটি সার্চ ফাংশনের ভেতর forEach লিখে সেখান থেকে return true আশা করা (মূল ফাংশন undefined রিটার্ন করবে!)।',
        'forEach()-এর ভেতর break লেখা।',
        'সামনের দিকের লুপ চলাকালীন splice() দিয়ে উপাদান মুছে ফেলা—ফলে ইনডেক্স সরে গিয়ে পরের উপাদানটি বাদ পড়ে যায়।',
      ],
    },
    realWorldUse: {
      en: 'Finding minimum/maximum values, counting occurrences, scanning adjacent pairs for sortedness, and rendering UI lists.',
      bn: 'সর্বোচ্চ/সর্বনিম্ন মান নির্ণয়, কোন উপাদান কতবার আছে গণনা এবং পাশাপাশি মান তুলনা করে অ্যারে সর্টেড কিনা তা যাচাইয়ে অ্যারে ইটারেশন ব্যবহৃত হয়।',
    },
    syntax: `const items = ["a", "b", "c"];
for (const item of items) {
  console.log(item);
}
items.forEach((item, index) => console.log(index, item));`,
    examples: [
      {
        title: { en: 'Finding Maximum Value', bn: 'সর্বোচ্চ মান খুঁজে বের করা' },
        code: `const nums = [14, 92, 37, 65];
let max = nums[0];
for (const n of nums) {
  if (n > max) max = n;
}
console.log(max); // 92`,
        explanation: {
          en: 'Iterating once compares every element against the running maximum.',
          bn: 'একবার লুপ ঘুরিয়ে প্রতিটি মানের সাথে তুলনা করে সর্বোচ্চ মান 92 পাওয়া গেছে।',
        },
      },
      {
        title: { en: 'Early Exit Search with Index', bn: 'খুঁজে পাওয়া মাত্র break দিয়ে বের হওয়া' },
        code: `const tasks = ["Login", "BugFix", "Deploy"];
let foundAt = -1;
for (let i = 0; i < tasks.length; i++) {
  if (tasks[i] === "BugFix") {
    foundAt = i;
    break;
  }
}
console.log("Found at index:", foundAt); // 1`,
        explanation: {
          en: 'Once "BugFix" is found at index 1, break stops the loop immediately without inspecting "Deploy".',
          bn: 'ইনডেক্স ১-এ "BugFix" পাওয়া মাত্র break লুপটি থামিয়ে দেয়, ফলে অপ্রয়োজনীয় পরের ধাপগুলো আর চলে না।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What will be printed?', bn: 'কী প্রিন্ট হবে?' },
      code: `const nums = [3, 6, 9, 12];
let sum = 0;
for (const n of nums) {
  if (n > 8) break;
  sum += n;
}
console.log(sum);`,
      options: ['9', '30', '18', '3'],
      correctIndex: 0,
      explanation: {
        en: 'Adds 3 and 6 (sum = 9); when n = 9 (> 8), break exits the loop before adding 9 or 12.',
        bn: '3 ও 6 যোগ হয়ে sum = 9 হয়; এরপর n = 9 (> 8) হওয়ায় break লুপ থামিয়ে দেয়।',
      },
    },
    guidedPractice: {
      title: { en: 'Check If Array Is Sorted', bn: 'অ্যারে ছোট থেকে বড় সাজানো কিনা দেখুন' },
      instructions: {
        en: 'Use an index-based for loop comparing arr[i] > arr[i + 1] to verify ascending order.',
        bn: 'ইনডেক্সভিত্তিক for লুপে arr[i] ও arr[i + 1] তুলনা করে অ্যারে সাজানো কিনা পরীক্ষা করুন।',
      },
      starterCode: `const arr = [2, 5, 8, 12];\nlet isSorted = true;\nfor (let i = 0; i < arr.length - 1; i++) {\n  if (arr[i] > arr[i + 1]) {\n    isSorted = false;\n    break;\n  }\n}\nconsole.log(isSorted);`,
      solutionHint: {
        en: 'Notice the loop stops at arr.length - 1 so arr[i + 1] never goes out of bounds.',
        bn: 'arr[i + 1] যেন সীমার বাইরে না যায় তাই শর্তে i < arr.length - 1 দেওয়া হয়েছে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which array iteration approach allows you to exit the loop early with the "break" statement?',
          bn: 'নিচের কোনটিতে প্রয়োজনে "break" দিয়ে লুপ মাঝপথে থামানো যায়?',
        },
        options: {
          en: ['for...of loop', 'forEach() method', 'map() method', 'filter() method'],
          bn: ['for...of লুপ', 'forEach() মেথড', 'map() মেথড', 'filter() মেথড'],
        },
        correctIndex: 0,
        explanation: {
          en: 'break works inside for, for...of, and while loops, but not inside forEach callbacks.',
          bn: 'for ও for...of লুপে break কাজ করে, কিন্তু forEach()-এর কলব্যাকে কাজ করে না।',
        },
      },
    ],
  },

  'arr-multidimensional': {
    objectives: {
      en: [
        'Model 2D tables, game boards, and matrices as arrays of arrays.',
        'Read and update cells using two indices: matrix[row][col].',
        'Traverse rows and columns cleanly using nested loops or Array.prototype.flat().',
      ],
      bn: [
        'টেবিল, গেম বোর্ড ও ম্যাট্রিক্স বোঝাতে অ্যারের ভেতরে অ্যারে ব্যবহার করা।',
        'দুটি ইনডেক্স matrix[row][col] দিয়ে নির্দিষ্ট ঘর পড়া ও আপডেট করা।',
        'নেস্টেড লুপ বা .flat() দিয়ে ২ডি গ্রিডের ওপর কাজ করা।',
      ],
    },
    concept: {
      en: 'A Multi-dimensional Array is an array whose elements are other arrays—most commonly a 2D grid indexed by [row][column].',
      bn: 'বহুমাত্রিক অ্যারে (Multi-dimensional Array) হলো এমন অ্যারে যার প্রতিটি উপাদান নিজেই একটি করে অ্যারে—যেমন ২ডি সারি [row] ও কলাম [column]-এর গ্রিড বা ম্যাট্রিক্স।',
    },
    explanation: {
      en: `Spreadsheets, chessboards, pixel grids, and math matrices all organize data into two dimensions: rows and columns. In JavaScript, you represent a 2D array as an outer array where every element is a row array.

To access an element inside a 2D matrix, chain two bracket pairs: matrix[row][col]. The first index selects which inner row array to grab, and the second index picks the column item inside that row. For a matrix with R rows and C columns, valid row indices run 0..R-1 and column indices run 0..C-1.

Traversing every cell typically uses a nested loop: an outer loop iterates through each row, and an inner loop iterates through every cell in that row. When you simply want to collapse a nested array by one level into a single flat list, ES2019’s matrix.flat() does it cleanly in one call.`,
      bn: `স্প্রেডশিট, দাবার বোর্ড, পিক্সেল গ্রিড বা ম্যাট্রিক্সের মতো তথ্যকে সারি (row) ও কলাম (column)—এই দুই মাত্রায় সাজাতে হয়। JavaScript-এ একটি মূল অ্যারের ভেতর প্রতিটি সারিকে আলাদা আলাদা অ্যারে হিসেবে রেখে ২ডি অ্যারে তৈরি করা হয়।

২ডি অ্যারের কোনো নির্দিষ্ট ঘরের মান পড়তে হলে দুটি স্কয়ার ব্র্যাকেট পরপর লিখতে হয়: matrix[row][col]। প্রথম ব্র্যাকেটটি কোন সারিতে যাবেন তা বলে এবং দ্বিতীয় ব্র্যাকেটটি ওই সারির কোন কলামের মান নেবেন তা নির্ধারণ করে।

পুরো টেবিলের সব ঘরে ঘোরার জন্য নেস্টেড লুপ (লুপের ভেতর লুপ) ব্যবহার করা হয়: বাইরের লুপ প্রতিটি সারি আনে এবং ভেতরের লুপ ওই সারির প্রতিটি উপাদান পড়ে। আর ২ডি অ্যারে-কে সহজ ১ডি অ্যারেতে নামিয়ে আনতে চাইলে .flat() মেথড ব্যবহার করা যায়।`,
    },
    keyPoints: {
      en: [
        'Row First, Column Second: matrix[row][col]—always check matrix[row] exists before reading [col].',
        'Jagged Arrays Supported: Rows in JS do not even need to have equal lengths.',
        'Avoid Shared-Row Reference Trap: Never build an empty 2D grid with Array(3).fill([0, 0, 0])—all 3 rows would point to the SAME array! Use Array.from({ length: 3 }, () => [0, 0, 0]).',
        'Flattening: matrix.flat() merges 1 level of nested arrays into a flat 1D array.',
      ],
      bn: [
        'প্রথমে সারি, পরে কলাম: matrix[row][col] ক্রম সবসময় মনে রাখবেন।',
        'অসমান সারি সম্ভব: প্রতিটি সারির দৈর্ঘ্য সমান হতেই হবে এমন কোনো বাধ্যবাধকতা নেই।',
        'খালি গ্রিড তৈরির ফাঁদ: Array(3).fill([0, 0]) লিখলে ৩টি সারিই একই অ্যারের রেফারেন্স শেয়ার করে! সঠিক উপায় Array.from({ length: 3 }, () => [0, 0])।',
        '.flat() মেথড: ২ডি অ্যারের সব সারি মিশিয়ে এক লাইনের ১ডি অ্যারে বানাতে .flat() ব্যবহার করুন।',
      ],
    },
    commonMistakes: {
      en: [
        'Swapping row and column indices (matrix[col][row]), reading the wrong cell or crashing with undefined.',
        'Using Array(rows).fill(Array(cols).fill(0)) so modifying grid[0][0] unexpectedly changes grid[1][0] and grid[2][0] too!',
        'Trying to read matrix[0, 1] with a comma inside single brackets—JS evaluates the comma operator and reads matrix[1]!',
      ],
      bn: [
        'সারি ও কলামের ইনডেক্স উল্টে ফেলা (matrix[col][row])।',
        'fill() দিয়ে একই রেফারেন্সের একাধিক সারি তৈরি করে ফেলা, যাতে এক সারি বদলালে সব সারি বদলে যায়।',
        'matrix[0][1]-এর বদলে matrix[0, 1] লেখা।',
      ],
    },
    realWorldUse: {
      en: 'Game boards (Tic-Tac-Toe, Sudoku, Minesweeper), seating charts, image pixel buffers, and dynamic programming grids use 2D arrays.',
      bn: 'টিকিট সিট ম্যাপ, গেম বোর্ড (Tic-Tac-Toe, সুডোকু), এবং ডাইনামিক প্রোগ্রামিং বা ম্যাট্রিক্স হিসাবের অ্যালগরিদমে ২ডি অ্যারে ব্যবহৃত হয়।',
    },
    syntax: `const matrix = [
  [1, 2, 3],
  [4, 5, 6],
];
console.log(matrix[1][2]); // 6`,
    examples: [
      {
        title: { en: 'Summing a 2D Grid', bn: '২ডি গ্রিডের সব সংখ্যার যোগফল' },
        code: `const grid = [[1, 2], [3, 4]];
let sum = 0;
for (const row of grid) {
  for (const cell of row) {
    sum += cell;
  }
}
console.log(sum); // 10`,
        explanation: {
          en: 'The outer loop visits each row array, and the inner loop adds each number inside that row.',
          bn: 'বাইরের লুপ প্রতিটি সারি আনে ও ভেতরের লুপ সেই সারির প্রতিটি সংখ্যা যোগ করে।',
        },
      },
      {
        title: { en: 'Reading Diagonal Elements & Flattening', bn: 'কর্ণের (Diagonal) মান পড়া ও ফ্ল্যাট করা' },
        code: `const square = [
  [10, 20, 30],
  [40, 50, 60],
  [70, 80, 90],
];
for (let i = 0; i < square.length; i++) {
  console.log("Diagonal:", square[i][i]); // 10, 50, 90
}
console.log("Flat:", square.flat());`,
        explanation: {
          en: 'Main diagonal cells share identical row and column indices (square[i][i]), and .flat() produces [10..90].',
          bn: 'মূল কর্ণের উপাদানগুলোর সারি ও কলাম ইনডেক্স সমান হয় (square[i][i]), আর .flat() সব উপাদানকে এক অ্যারেতে আনে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What is logged?', bn: 'কনসোলে কী প্রিন্ট হবে?' },
      code: `const board = [
  ["X", "O"],
  ["O", "X"],
];
console.log(board[0][1] + board[1][1]);`,
      options: ['OX', 'XO', 'XX', 'OO'],
      correctIndex: 0,
      explanation: {
        en: 'board[0][1] is "O" and board[1][1] is "X", giving "OX".',
        bn: 'board[0][1] হলো "O" এবং board[1][1] হলো "X", তাই ফলাফল "OX"।',
      },
    },
    guidedPractice: {
      title: { en: 'Find Row Totals in a Matrix', bn: 'প্রতি সারির যোগফল বের করুন' },
      instructions: {
        en: 'Use nested loops (or map + reduce) to print the sum of each row in scoresMatrix.',
        bn: 'scoresMatrix-এর প্রতিটি সারির সংখ্যার যোগফল বের করে প্রিন্ট করুন।',
      },
      starterCode: `const scoresMatrix = [\n  [10, 20, 30],\n  [5, 15, 25],\n];\nfor (const row of scoresMatrix) {\n  let rowSum = 0;\n  for (const val of row) rowSum += val;\n  console.log("Row sum:", rowSum);\n}`,
      solutionHint: {
        en: 'Row 0 sums to 60 and Row 1 sums to 45.',
        bn: 'প্রথম সারির যোগফল 60 এবং দ্বিতীয় সারির যোগফল 45 প্রিন্ট হবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'How do you access the 2nd column (index 1) of the 1st row (index 0) in a 2D array named grid?',
          bn: 'grid নামক ২ডি অ্যারের প্রথম সারির (ইনডেক্স 0) দ্বিতীয় কলামের (ইনডেক্স 1) মান কীভাবে পড়বেন?',
        },
        options: {
          en: ['grid[0][1]', 'grid[1][0]', 'grid(0, 1)', 'grid[0, 1]'],
          bn: ['grid[0][1]', 'grid[1][0]', 'grid(0, 1)', 'grid[0, 1]'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Each dimension uses its own bracket pair: grid[row][col].',
          bn: 'প্রতিটি মাত্রার জন্য আলাদা স্কয়ার ব্র্যাকেট লাগে: grid[row][col]।',
        },
      },
    ],
  },

  'obj-key-value': {
    objectives: {
      en: [
        'Model structured real-world entities using JavaScript object literals { key: value }.',
        'Understand property keys, shorthand property syntax ({ name, xp }), and arbitrary value types.',
        'Use object destructuring to unpack properties cleanly into local variables.',
      ],
      bn: [
        '{ key: value } ফরম্যাটে বাস্তবসম্মত ডাটা অবজেক্ট তৈরি করা।',
        'প্রপার্টি কী, শর্টহ্যান্ড সিনট্যাক্স ({ name, xp }) ও বিভিন্ন ধরনের ভ্যালু সম্পর্কে জানা।',
        'অবজেক্ট ডিস্ট্রাকচারিং ব্যবহার করে সহজে প্রপার্টির মান বের করে আনা।',
      ],
    },
    concept: {
      en: 'An Object is a structured collection of key-value pairs (properties) that bundles related attributes describing a single entity under named labels.',
      bn: 'অবজেক্ট (Object) হলো নামের জোড়ায় (key-value pairs) সাজানো ডাটার সংগ্রহ, যা কোনো বিষয় বা সত্তার বিভিন্ন বৈশিষ্ট্য একসাথে অর্থপূর্ণ নামে সংরক্ষণ করে।',
    },
    explanation: {
      en: `While an Array organizes items by numeric order (0, 1, 2), an Object organizes information by meaningful names (keys). If you represent a learner profile as ["Sadia", 2, true], someone reading learner[1] has to guess what 2 means. Writing { name: "Sadia", level: 2, active: true } makes every field self-explanatory.

Inside { }, each property consists of a key (stored internally as a string, or a Symbol) followed by a colon : and any JavaScript value—strings, numbers, booleans, arrays, functions, or even nested objects. When your variable name matches the desired key name, ES6 lets you use shorthand syntax: { name, level } instead of { name: name, level: level }.

You can also unpack object properties cleanly using object destructuring: const { name, level } = learner; creates local variables name and level in a single concise statement.`,
      bn: `অ্যারে ডাটা রাখে সংখ্যার ক্রম অনুযায়ী (0, 1, 2), কিন্তু অবজেক্ট ডাটা রাখে অর্থপূর্ণ নামের (Key) বিপরীতে। যেমন ["Sadia", 2, true] লিখলে 2 দিয়ে কী বোঝাচ্ছে তা পরিষ্কার নয়; কিন্তু { name: "Sadia", level: 2, active: true } লিখলে প্রতিটি তথ্যের পরিচয় স্পষ্ট থাকে।

কার্লি ব্রেস { }-এর ভেতরে প্রতিটি প্রপার্টিতে একটি কী (key), একটি কোলন (:) এবং যেকোনো মান (value) থাকে। মান হিসেবে সংখ্যা, স্ট্রিং, বুলিয়ান, অ্যারে, ফাংশন এমনকি আরেকটি অবজেক্টও রাখা যায়। ভেরিয়েবলের নাম ও অবজেক্টের কী একই হলে সংক্ষেপে { name, level } লেখা যায়।

অবজেক্ট থেকে একসাথে একাধিক মান আলাদা ভেরিয়েবলে বের করে আনতে ডিস্ট্রাকচারিং ব্যবহার করা হয়: const { name, level } = learner; লিখলে সহজেই name ও level পাওয়া যায়।`,
    },
    keyPoints: {
      en: [
        'Self-Documenting Records: Prefer objects over raw arrays when each position has a distinct meaning.',
        'Shorthand Properties: const user = { name, xp }; is identical to { name: name, xp: xp }.',
        'Object Destructuring: const { title, xp = 0 } = lesson; extracts properties with optional defaults.',
        'Check Key Existence: Use Object.hasOwn(obj, "key") or "key" in obj rather than just truthiness when values can be 0 or false.',
      ],
      bn: [
        'স্ব-ব্যাখ্যামূলক ডাটা: প্রতিটি মানের আলাদা পরিচয় থাকলে অ্যারের বদলে অবজেক্ট ব্যবহার করুন।',
        'শর্টহ্যান্ড সিনট্যাক্স: ভেরিয়েবল ও কী-এর নাম এক হলে { name, xp } লেখা যায়।',
        'ডিস্ট্রাকচারিং: const { title, xp = 0 } = lesson; দিয়ে দ্রুত ডাটা বের করা যায়।',
        'প্রপার্টি যাচাই: প্রপার্টির মান 0 বা false হতে পারলে Object.hasOwn(obj, "key") দিয়ে অস্তিত্ব পরীক্ষা করুন।',
      ],
    },
    commonMistakes: {
      en: [
        'Using = instead of : between keys and values inside { } ({ name = "Sadia" } causes a SyntaxError).',
        'Forgetting commas between consecutive properties in an object literal.',
        'Treating { a: 1 } === { a: 1 } as true—every object literal allocates a distinct reference in memory!',
      ],
      bn: [
        'অবজেক্টের ভেতর :-এর বদলে ভুল করে = লেখা ({ name = "Sadia" } দিলে SyntaxError হবে)।',
        'দুটি প্রপার্টির মাঝে কমা (,) দিতে ভুলে যাওয়া।',
        '{ a: 1 } === { a: 1 } সত্য হবে মনে করা (দুটি আলাদা অবজেক্টের মেমোরি রেফারেন্স আলাদা তাই ফলাফল false হয়)।',
      ],
    },
    realWorldUse: {
      en: 'JSON API responses, user profiles, quiz questions, configuration objects, and hash-map frequency counters all rely on key-value objects.',
      bn: 'সার্ভারের JSON ডাটা, ইউজার প্রোফাইল, কুইজের প্রশ্ন, সেটিংস এবং ফ্রিকোয়েন্সি কাউন্টার তৈরিতে অবজেক্ট ব্যবহৃত হয়।',
    },
    syntax: `const lesson = {
  title: "Key-Value Pairs",
  completed: true,
  xp: 25,
};`,
    examples: [
      {
        title: { en: 'Modeling a Learner Record', bn: 'শিক্ষার্থীর রেকর্ড মডেলিং' },
        code: `const learner = {
  name: "Sadia",
  level: 2,
  active: true,
};
console.log(learner);`,
        explanation: {
          en: 'One object groups strings, numbers, and booleans describing a single entity.',
          bn: 'একটি অবজেক্টের ভেতর স্ট্রিং, নাম্বার ও বুলিয়ান একসাথে রাখা যায়।',
        },
      },
      {
        title: { en: 'Shorthand & Destructuring', bn: 'শর্টহ্যান্ড ও ডিস্ট্রাকচারিং' },
        code: `const title = "JS Quest";
const xp = 50;
const badge = { title, xp }; // shorthand

const { title: badgeName, xp: points } = badge; // destructuring
console.log(badgeName, points); // "JS Quest" 50`,
        explanation: {
          en: 'Shorthand creates { title: "JS Quest", xp: 50 }, and destructuring extracts fields with optional renamed local variables.',
          bn: 'শর্টহ্যান্ড দিয়ে সহজে অবজেক্ট তৈরি করে ডিস্ট্রাকচারিংয়ের মাধ্যমে মান বের করে নেওয়া হয়েছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What will be logged?', bn: 'কনসোলে কী প্রিন্ট হবে?' },
      code: `const course = { name: "JS", topics: 68 };
const { name, level = 1 } = course;
console.log(name, level);`,
      options: ['JS 1', 'JS undefined', 'undefined 1', 'SyntaxError'],
      correctIndex: 0,
      explanation: {
        en: 'name extracts "JS", and because course has no level property, destructuring uses the default 1.',
        bn: 'course অবজেক্টে level না থাকায় ডিস্ট্রাকচারিংয়ের ডিফল্ট 1 ব্যবহৃত হয়েছে।',
      },
    },
    guidedPractice: {
      title: { en: 'Create & Destructure a Book Object', bn: 'বইয়ের অবজেক্ট তৈরি ও ডিস্ট্রাকচার' },
      instructions: {
        en: 'Create a book object with title, author, and pages, then destructure title and pages.',
        bn: 'title, author ও pages প্রপার্টিসহ একটি book অবজেক্ট তৈরি করে title ও pages ডিস্ট্রাকচার করুন।',
      },
      starterCode: `const book = {\n  title: "Eloquent JS",\n  author: "Marijn Haverbeke",\n  pages: 472,\n};\nconst { title, pages } = book;\nconsole.log(title, "-", pages, "pages");`,
      solutionHint: {
        en: 'Use { key: value } with colons and commas, then extract via const { title, pages } = book;.',
        bn: 'কোলন ও কমা দিয়ে অবজেক্ট তৈরি করে const { title, pages } = book; লিখুন।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which syntax creates an object literal in JavaScript?',
          bn: 'JavaScript-এ অবজেক্ট লিটারেল তৈরি করতে কোন বন্ধনী ব্যবহৃত হয়?',
        },
        options: {
          en: ['Curly braces { key: value }', 'Square brackets [ key, value ]', 'Angle brackets <key>', 'Quotes "key: value"'],
          bn: ['কার্লি ব্রেস { key: value }', 'স্কয়ার ব্র্যাকেট [ key, value ]', 'অ্যাঙ্গেল ব্র্যাকেট <key>', 'কোটেশন "key: value"'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Object literals are enclosed in curly braces { } containing comma-separated key: value pairs.',
          bn: 'অবজেক্ট লিটারেল কার্লি ব্রেস { }-এর ভেতরে key: value আকারে লেখা হয়।',
        },
      },
    ],
  },

  'obj-access-modify': {
    objectives: {
      en: [
        'Read, add, update, and delete object properties using dot (.) and bracket ([ ]) notation.',
        'Choose bracket notation when keys come from variables or contain spaces/hyphens/numbers.',
        'Clone or merge objects non-destructively using spread syntax ({ ...obj, updated: true }).',
      ],
      bn: [
        'ডট (.) ও ব্র্যাকেট ([ ]) নোটেশন দিয়ে অবজেক্টের প্রপার্টি পড়া, যোগ, আপডেট ও ডিলিট করা।',
        'ভেরিয়েবলে থাকা ডাইনামিক কী বা স্পেস/হাইফেনযুক্ত কী-তে ব্র্যাকেট নোটেশন ব্যবহার করা।',
        'স্প্রেড সিনট্যাক্স ({ ...obj }) দিয়ে মূল অবজেক্ট না বদলে কপি ও মার্জ করা।',
      ],
    },
    concept: {
      en: 'JavaScript provides two property access syntaxes: dot notation (obj.key) for static valid identifiers, and bracket notation (obj[expr]) for dynamic variables or non-identifier key strings.',
      bn: 'অবজেক্টের প্রপার্টি ব্যবহার করার দুটি উপায় আছে: নির্দিষ্ট নামের জন্য ডট নোটেশন (obj.key) এবং ভেরিয়েবলে থাকা বা বিশেষ অক্ষরযুক্ত নামের জন্য ব্র্যাকেট নোটেশন (obj[expr])।',
    },
    explanation: {
      en: `Dot notation (user.xp) is concise and readable, making it the default choice whenever you know the exact property name at coding time and it follows standard identifier rules. Assigning to an existing key overwrites its value, while assigning to a non-existent key automatically adds that property to the object (even if the object variable is declared with const!). To remove a property altogether, use delete obj.key.

However, dot notation fails in two key situations: (1) when the key name contains spaces, hyphens, or starts with a digit—e.g. headers["Content-Type"]—and (2) when the key name is stored dynamically inside a variable! Writing obj.prop ALWAYS looks for a property literally named "prop"; to look up the value stored inside variable prop, you MUST write obj[prop].

When updating state cleanly in modern applications, you can also produce an updated shallow copy without mutating the original object using object spread: const updated = { ...user, xp: user.xp + 10 };.`,
      bn: `যখন প্রপার্টির নাম আগে থেকেই নির্দিষ্ট জানা থাকে (এবং নামে স্পেস বা হাইফেন না থাকে), তখন ডট নোটেশন (user.xp) সবচেয়ে সহজ ও সুন্দর উপায়। পুরোনো প্রপার্টিতে নতুন মান দিলে তা আপডেট হয়, আর নতুন প্রপার্টিতে মান দিলে তা স্বয়ংক্রিয়ভাবে অবজেক্টে যুক্ত হয় (const অবজেক্ট হলেও ভেতরের প্রপার্টি বদলানো যায়)। কোনো প্রপার্টি বাদ দিতে delete obj.key ব্যবহৃত হয়।

তবে দুটি ক্ষেত্রে ডট নোটেশন কাজ করে না: (১) প্রপার্টির নামে স্পেস বা হাইফেন থাকলে—যেমন headers["Content-Type"], এবং (২) প্রপার্টির নাম যখন কোনো ভেরিয়েবলের ভেতর ডাইনামিক অবস্থায় থাকে! যদি prop = "theme" হয়, তবে obj.prop লিখলে JS "prop" নামের প্রপার্টি খুঁজবে; ভেরিয়েবলের মান ব্যবহার করতে অবশ্যই obj[prop] লিখতে হবে।

আধুনিক অ্যাপে মূল অবজেক্ট পরিবর্তন না করে আপডেটেড কপি বানাতে স্প্রেড সিনট্যাক্স ব্যবহৃত হয়: const next = { ...user, xp: 20 };।`,
    },
    keyPoints: {
      en: [
        'Dot Is Literal, Bracket Evaluates: obj.key reads "key"; obj[key] evaluates the variable key.',
        'Frequency Counting Pattern: counts[ch] = (counts[ch] || 0) + 1; builds a dynamic character/word map in one line.',
        'Spread Copying: { ...obj, role: "admin" } creates a shallow copy with overridden or new properties.',
        'Reading Missing Keys: Accessing a nonexistent key returns undefined (never crashes unless chaining deeper).',
      ],
      bn: [
        'ডট নির্দিষ্ট, ব্র্যাকেট ডাইনামিক: obj.key মানে "key" প্রপার্টি, আর obj[key] মানে key ভেরিয়েবলের মান।',
        'ফ্রিকোয়েন্সি কাউন্টার: counts[ch] = (counts[ch] || 0) + 1 লিখে অক্ষর বা শব্দের হিসাব বের করা যায়।',
        'স্প্রেড কপি: { ...obj, active: true } মূল অবজেক্ট ঠিক রেখে নতুন কপি বানায়।',
        'অজানা প্রপার্টি: যে প্রপার্টি অবজেক্টে নেই সেটি পড়তে চাইলে undefined আসে।',
      ],
    },
    commonMistakes: {
      en: [
        'Using obj.key inside a loop where key is a variable (always reads undefined instead of obj[key]).',
        'Forgetting quotes inside bracket notation for literal strings: user[name] looks for variable name instead of user["name"].',
        'Incrementing an uninitialized counter key with counts[ch]++ directly (undefined++ becomes NaN!). Initialize first: counts[ch] = (counts[ch] || 0) + 1.',
      ],
      bn: [
        'ডাইনামিক ভেরিয়েবল থাকা সত্ত্বেও obj[key]-এর বদলে obj.key লেখা।',
        'স্ট্রিং নাম সরাসরি ব্র্যাকেটে লিখতে গিয়ে কোটেশন বাদ দেওয়া (user["name"] লিখতে হবে)।',
        'আগে ০ সেট না করে সরাসরি counts[ch]++ করা—এতে undefined++ হয়ে NaN চলে আসে!',
      ],
    },
    realWorldUse: {
      en: 'Building character/word frequency hash maps, reading HTTP headers, and updating immutable app settings via spread syntax.',
      bn: 'অক্ষর/শব্দের ফ্রিকোয়েন্সি গণনা, HTTP হেডার পড়া এবং সেটিংস আপডেটে ডাইনামিক ব্র্যাকেট নোটেশন ও স্প্রেড সিনট্যাক্স ব্যবহৃত হয়।',
    },
    syntax: `const user = { name: "Nabil", xp: 10 };
user.xp += 20;           // update via dot
const field = "name";
console.log(user[field]); // dynamic access via bracket`,
    examples: [
      {
        title: { en: 'Dynamic Key Lookup', bn: 'ডাইনামিক কী লুকআপ' },
        code: `const stats = { easy: 4, medium: 2 };
const tier = "medium";
stats[tier] += 1;
console.log(stats.medium); // 3`,
        explanation: {
          en: 'stats[tier] looks up the property named "medium", whereas stats.tier would look for a literal key called "tier".',
          bn: 'stats[tier] ভেরিয়েবলের মান "medium" দিয়ে প্রপার্টি খোঁজে, কিন্তু stats.tier দিলে "tier" নামের প্রপার্টি খুঁজত।',
        },
      },
      {
        title: { en: 'Character Frequency Counter', bn: 'ব্র্যাকেট নোটেশনে অক্ষর গণনা' },
        code: `const word = "level";
const freq = {};
for (const ch of word) {
  freq[ch] = (freq[ch] || 0) + 1;
}
console.log(freq); // { l: 2, e: 1, v: 1 }`,
        explanation: {
          en: 'Bracket notation lets every character ch become a dynamic key inside freq, safely initializing missing keys to 0.',
          bn: 'ব্র্যাকেট নোটেশন দিয়ে প্রতিটি অক্ষরকে ডাইনামিক কী বানিয়ে (freq[ch] || 0) + 1 নিয়মে গণনা করা হয়েছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does console.log output?', bn: 'console.log কী দেখাবে?' },
      code: `const config = { theme: "dark" };
const prop = "theme";
config[prop] = "light";
console.log(config.theme);`,
      options: ['light', 'dark', 'undefined', 'theme'],
      correctIndex: 0,
      explanation: {
        en: 'config[prop] modifies config.theme to "light".',
        bn: 'config[prop] মূলত config.theme-এর মান পরিবর্তন করে "light" করে দিয়েছে।',
      },
    },
    guidedPractice: {
      title: { en: 'Add, Update, and Delete Properties', bn: 'প্রপার্টি যোগ, আপডেট ও মুছে ফেলা' },
      instructions: {
        en: 'Add xp: 50 to profile, increment it via bracket key, and delete tempFlag.',
        bn: 'profile অবজেক্টে xp যোগ করুন, ডাইনামিক কী দিয়ে মান বাড়ান এবং tempFlag মুছে ফেলুন।',
      },
      starterCode: `const profile = { name: "Tariq", tempFlag: true };\nprofile.xp = 50;\nconst key = "xp";\nprofile[key] += 25;\ndelete profile.tempFlag;\nconsole.log(profile);`,
      solutionHint: {
        en: 'Resulting object is { name: "Tariq", xp: 75 }.',
        bn: 'চূড়ান্ত অবজেক্ট হবে { name: "Tariq", xp: 75 }।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'When MUST you use bracket notation (obj[key]) instead of dot notation?',
          bn: 'ডট নোটেশনের বদলে কখন অবশ্যই ব্র্যাকেট নোটেশন (obj[key]) ব্যবহার করতে হয়?',
        },
        options: {
          en: ['When the property name is stored in a variable or contains spaces/hyphens', 'Whenever the value is a number', 'Only inside loops', 'Never'],
          bn: ['যখন প্রপার্টির নাম কোনো ভেরিয়েবলে থাকে বা নামে স্পেস/হাইফেন থাকে', 'যখন মান সংখ্যা হয়', 'শুধু লুপের ভেতর', 'কখনোই নয়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Dot notation treats the identifier literally; bracket notation evaluates variables and special key strings.',
          bn: 'ভেরিয়েবলে থাকা ডাইনামিক নাম বা স্পেসযুক্ত কী ব্যবহার করতে ব্র্যাকেট নোটেশন আবশ্যক।',
        },
      },
    ],
  },

  'obj-nested': {
    objectives: {
      en: [
        'Structure complex hierarchical data by nesting objects inside objects and arrays.',
        'Safely read deeply nested properties without crashes using optional chaining (?.).',
        'Combine optional chaining (?.) with nullish coalescing (??) for clean default fallbacks.',
      ],
      bn: [
        'অবজেক্টের ভেতর অবজেক্ট ও অ্যারে রেখে স্তরভিত্তিক (Hierarchical) ডাটা গঠন করা।',
        'অপশনাল চেইনিং (?.) ব্যবহার করে ক্র্যাশ ছাড়া গভীরের প্রপার্টি নিরাপদে পড়া।',
        'অপশনাল চেইনিং (?.)-এর সাথে ?? মিলিয়ে ডিফল্ট মান নির্ধারণ করা।',
      ],
    },
    concept: {
      en: 'Nested Objects embed objects and arrays inside parent properties to model hierarchical records, while optional chaining (?.) prevents TypeErrors when intermediate nodes are missing.',
      bn: 'নেস্টেড অবজেক্ট হলো একটি অবজেক্টের ভেতরে আরেকটি অবজেক্ট বা অ্যারে রাখা—এবং মাঝের কোনো অংশ না থাকলে প্রোগ্রাম যেন ক্র্যাশ না করে সেজন্য অপশনাল চেইনিং (?.) ব্যবহৃত হয়।',
    },
    explanation: {
      en: `Real-world entities rarely stay flat: a learner profile contains a nested progress object, a list (array) of earned badge objects, and optional social links. Nesting objects inside objects lets you group related fields cleanly under logical namespaces such as user.profile.github or order.shipping.address.city.

The main hazard with deep nesting is missing intermediate data: if learner.settings is undefined or null, reading learner.settings.theme throws a fatal runtime crash: TypeError: Cannot read properties of undefined (reading 'theme'). Checking every level manually with && (learner && learner.settings && learner.settings.theme) quickly becomes verbose.

Modern JavaScript solves this with Optional Chaining (?.): writing learner.settings?.theme tells JavaScript, "If learner.settings is null or undefined, stop immediately and evaluate to undefined instead of crashing." Optional chaining also works with bracket keys (obj?.[key]) and arrays (items?.[0]). Pair it with ?? to supply a default value cleanly: learner.settings?.theme ?? "light".`,
      bn: `বাস্তব অ্যাপ্লিকেশনে ডাটা সাধারণত এক স্তরের হয় না: একজন শিক্ষার্থীর তথ্যের ভেতর progress অবজেক্ট, অর্জিত ব্যাজের অ্যারে, এবং ঐচ্ছিক সোশ্যাল লিংক থাকতে পারে। অবজেক্টের ভেতর অবজেক্ট রেখে এই স্তরগুলোকে সুশৃঙ্খলভাবে সাজানো হয়।

গভীর নেস্টেড ডাটার বড় ঝুঁকি হলো মাঝের কোনো প্রপার্টি অনুপস্থিত (null বা undefined) থাকা। যদি user.settings না থাকে এবং আপনি user.settings.theme পড়তে যান, তবে সাথে সাথে TypeError ক্র্যাশ ঘটবে! আগে এটি ঠেকাতে বারবার && দিয়ে পরীক্ষা করতে হতো।

আধুনিক JavaScript-এর অপশনাল চেইনিং (?.) এই সমস্যা চিরতরে দূর করেছে: user.settings?.theme লিখলে যদি settings না থাকে তবে ক্র্যাশ না করে নিরাপদে undefined রিটার্ন করবে। ব্র্যাকেট বা অ্যারেতেও এটি চলে (list?.[0]) এবং শেষে ?? দিয়ে ডিফল্ট মান বসানো যায় (user.settings?.theme ?? "light")।`,
    },
    keyPoints: {
      en: [
        'Short-Circuiting on Nullish Only: ?. stops ONLY when the left side is null or undefined.',
        'Works on Brackets & Calls Too: obj?.[dynamicKey], arr?.[0], and obj.method?.() are all valid.',
        'Combine with ??: user.profile?.bio ?? "No bio yet" safely provides a readable fallback.',
        'Shallow Copy Caution: { ...obj } only copies the top level; nested inner objects are still shared by reference unless copied too (or use structuredClone(obj)).',
      ],
      bn: [
        'কখন থামে: কেবল বাম পাশের মান null বা undefined হলেই ?. নিরাপদে undefined ফেরত দেয়।',
        'সব ক্ষেত্রে ব্যবহার: obj?.[key], arr?.[0] ও obj.fn?.() সব জায়গায় ?. কাজ করে।',
        '??-এর সাথে জুটি: user.profile?.city ?? "Dhaka" লিখলে ডাটা না থাকলে সুন্দর ডিফল্ট মান বসে।',
        'ডিপ কপি সতর্কতা: { ...obj } কেবল ওপরের স্তর কপি করে; ভেতরের নেস্টেড অবজেক্টসহ পুরো কপি চাইলে structuredClone(obj) ব্যবহার করুন।',
      ],
    },
    commonMistakes: {
      en: [
        'Putting ?. on the left side of an assignment (user.settings?.theme = "dark" is a SyntaxError—?. is for reading/calling only).',
        'Mutating a nested property after a shallow spread copy ({ ...user }), accidentally modifying the original nested object too.',
        'Accessing deep API fields without ?. and crashing on empty/guest records.',
      ],
      bn: [
        'সমান চিহ্নের বাম পাশে ?. দিয়ে মান বসানোর চেষ্টা করা (user.a?.b = 1 একটি SyntaxError)।',
        '{ ...user } দিয়ে শ্যালো কপি করে ভেতরের নেস্টেড অবজেক্ট পরিবর্তন করে আসলটিও বদলে ফেলা।',
        'মাঝের অংশ থাকতেও পারে না-ও পারে এমন জায়গায় ?. ছাড়া সরাসরি ডট চেইন লেখা।',
      ],
    },
    realWorldUse: {
      en: 'Safely reading optional JSON API payloads, nested user preferences, quiz data structures, and multi-level category trees.',
      bn: 'সার্ভারের JSON রেসপন্স পড়া, ইউজার প্রোফাইল সেটিংস, এবং নেস্টেড ক্যাটাগরি বা কমেন্ট ডাটা নিরাপদভাবে প্রদর্শনে এটি অপরিহার্য।',
    },
    syntax: `const learner = {
  name: "Farhan",
  progress: { completed: 12, streak: 4 },
};
console.log(learner.progress?.streak); // 4`,
    examples: [
      {
        title: { en: 'Safe Optional Chaining', bn: 'নিরাপদ অপশনাল চেইনিং' },
        code: `const record = { user: { name: "Mina" } };
console.log(record.user?.name);          // "Mina"
console.log(record.settings?.theme);     // undefined (no crash)`,
        explanation: {
          en: '?. short-circuits to undefined if the left side is null or undefined.',
          bn: '?. বাম পাশের মান না থাকলে ক্র্যাশ না করে undefined রিটার্ন করে।',
        },
      },
      {
        title: { en: 'Nested Arrays Inside Objects + Default Fallback', bn: 'নেস্টেড অ্যারে ও ?? দিয়ে ডিফল্ট মান' },
        code: `const course = {
  title: "JS Quest",
  modules: [{ name: "Basics" }, { name: "Functions" }],
};
const firstMod = course.modules?.[0]?.name ?? "Untitled";
const thirdMod = course.modules?.[2]?.name ?? "Coming Soon";
console.log(firstMod, "|", thirdMod);`,
        explanation: {
          en: 'Chaining ?.[index]?.name safely accesses array items that may not exist, and ?? supplies a friendly fallback.',
          bn: '?.[2]?.name থাকায় তৃতীয় মডিউল না থাকলেও ক্র্যাশ না হয়ে ??-এর মাধ্যমে "Coming Soon" দেখানো হয়েছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What will be printed?', bn: 'কনসোলে কী প্রিন্ট হবে?' },
      code: `const data = { profile: { city: "Dhaka" } };
const zip = data.profile?.address?.zip ?? "N/A";
console.log(zip);`,
      options: ['N/A', 'undefined', 'TypeError', 'Dhaka'],
      correctIndex: 0,
      explanation: {
        en: 'data.profile.address is undefined, so ?. evaluates to undefined without crashing, and ?? returns "N/A".',
        bn: 'address না থাকায় ?. নিরাপদে undefined দিয়েছে এবং ?? ডিফল্ট হিসেবে "N/A" বসিয়েছে।',
      },
    },
    guidedPractice: {
      title: { en: 'Safely Read Nested Preferences', bn: 'নিরাপদে নেস্টেড ডাটা পড়ুন' },
      instructions: {
        en: 'Read user.prefs?.language ?? "bn" so missing prefs never crash.',
        bn: 'prefs অনুপস্থিত থাকলেও যেন ক্র্যাশ না হয় সেজন্য ?. ও ?? ব্যবহার করে ভাষা নির্ণয় করুন।',
      },
      starterCode: `const user = { name: "Sumaiya" };\nconst lang = user.prefs?.language ?? "bn";\nconsole.log(user.name, "Language:", lang);`,
      solutionHint: {
        en: 'Because user.prefs is undefined, lang safely defaults to "bn".',
        bn: 'prefs না থাকায় ক্র্যাশ ছাড়াই ডিফল্ট মান "bn" প্রিন্ট হবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What does optional chaining (?.) return if an intermediate property is undefined?',
          bn: 'মাঝখানের কোনো প্রপার্টি undefined হলে অপশনাল চেইনিং (?.) কী রিটার্ন করে?',
        },
        options: {
          en: ['undefined without throwing an error', 'TypeError', 'null', '0'],
          bn: ['কোনো এরর ছাড়াই undefined', 'TypeError', 'null', '0'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Optional chaining short-circuits safely and evaluates to undefined.',
          bn: 'অপশনাল চেইনিং নিরাপদে থেমে গিয়ে undefined রিটার্ন করে।',
        },
      },
    ],
  },

  'obj-methods': {
    objectives: {
      en: [
        'Attach functions as object properties (methods) using concise ES6 method shorthand.',
        'Understand how "this" binds dynamically to the owning object before the dot at call time.',
        'Avoid losing "this" context by never using arrow functions for methods needing "this" and never detaching methods blindly.',
      ],
      bn: [
        'আধুনিক শর্টহ্যান্ড সিনট্যাক্সে অবজেক্টের ভেতর মেথড (ফাংশন) যুক্ত করা।',
        'কল করার সময় ডটের আগের অবজেক্টের সাথে "this" কীভাবে যুক্ত হয় তা বোঝা।',
        'this দরকার এমন মেথডে অ্যারো ফাংশন না ব্যবহার করার কারণ জানা।',
      ],
    },
    concept: {
      en: 'An Object Method is a function stored as a property on an object, allowing the object to encapsulate both state (data) and behavior (actions via "this").',
      bn: 'অবজেক্ট মেথড হলো অবজেক্টের ভেতরে থাকা ফাংশন—যা ওই অবজেক্টকে নিজের ডাটা এবং কাজ (behavior) একসাথে ধারণ করতে ও "this" দিয়ে নিজের প্রপার্টি ব্যবহার করতে দেয়।',
    },
    explanation: {
      en: `Objects do not just hold passive data—they can also hold functions that operate on that data. When a function is attached as an object property, we call it a Method (for instance, console.log or arr.push are methods!). ES6 lets you write methods concisely without the function keyword: addXp(amount) { ... }.

Inside a regular method, the special keyword this dynamically points to whichever object appears to the left of the dot when the method is called. So when you call wallet.spend(30), this inside spend refers to wallet, letting you read and update this.balance without hardcoding the variable name wallet.

Two critical pitfalls surround this: first, do NOT define object methods using arrow functions (addXp: (n) => { this.xp += n }) because arrow functions inherit outer lexical this instead of binding to the object. Second, if you extract a method into a standalone variable (const fn = wallet.spend; fn(10);), it loses the object before the dot—so bind it or call it on the object directly.`,
      bn: `অবজেক্ট শুধু তথ্য জমা রাখে না, সেই তথ্যের ওপর কাজ করার ক্ষমতাও রাখতে পারে। অবজেক্টের ভেতর প্রপার্টি হিসেবে থাকা ফাংশনকে মেথড (Method) বলে—যেমন console.log বা arr.push মূলত মেথড! ES6 শর্টহ্যান্ডে function শব্দটি বাদ দিয়েই addXp(amount) { ... } লেখা যায়।

রেগুলার মেথডের ভেতরে থাকা বিশেষ কীওয়ার্ড this সবসময় ডটের বাম পাশের অবজেক্টটিকে নির্দেশ করে। যেমন wallet.spend(30) কল করলে spend-এর ভেতরের this সরাসরি wallet-কে বোঝাবে; ফলে অবজেক্টের ভেরিয়েবল নাম মুখস্থ না করেই this.balance আপডেট করা যায়।

মেথড লেখায় দুটি সতর্কতা জরুরি: প্রথমত, this ব্যবহার করতে হলে কখনোই অ্যারো ফাংশন দিয়ে মেথড লিখবেন না (কারণ অ্যারো ফাংশন বাইরের this ধরে নেয়)। দ্বিতীয়ত, মেথডকে অবজেক্ট থেকে আলাদা ভেরিয়েবলে বের করে কল করলে (const f = wallet.spend; f(10);) ডটের আগের অবজেক্ট হারিয়ে গিয়ে this নষ্ট হয়ে যায়।`,
    },
    keyPoints: {
      en: [
        'Method Shorthand: write greet() { ... } instead of greet: function() { ... }.',
        'Call-Site Binding: In obj.doWork(), "this" is obj. Look to the left of the dot at the moment of the call.',
        'Avoid Arrow Functions for Methods: Arrow functions do NOT bind their own "this" to the object.',
        'Chainable Methods: Returning "this" at the end of a method enables fluent chaining like counter.inc().inc().value().',
      ],
      bn: [
        'সংক্ষিপ্ত মেথড: greet: function() {} না লিখে সরাসরি greet() {} লিখুন।',
        'ডটের বামের অবজেক্টই this: obj.method() কল করলে this হবে obj।',
        'অ্যারো ফাংশন নয়: অবজেক্ট মেথডে this লাগলে সবসময় রেগুলার মেথড ব্যবহার করুন।',
        'মেথড চেইনিং: মেথডের শেষে return this; লিখলে পরপর .inc().inc() কল করা যায়।',
      ],
    },
    commonMistakes: {
      en: [
        'Using an arrow method (inc: () => { this.count++; })—this.count is undefined and becomes NaN.',
        'Forgetting "this." when reading a sibling property inside a method (writing balance instead of this.balance throws ReferenceError).',
        'Passing an object method directly as a callback (setTimeout(user.greet, 500)) without wrapping it in () => user.greet(), losing "this".',
      ],
      bn: [
        'অবজেক্ট মেথড অ্যারো ফাংশন হিসেবে লিখে this.count বাড়াতে গিয়ে NaN পাওয়া।',
        'মেথডের ভেতরে this. লিখতে ভুলে শুধু প্রপার্টির নাম লেখা (ReferenceError হয়)।',
        'কলব্যাক হিসেবে সরাসরি obj.method পাঠানোয় this হারিয়ে যাওয়া।',
      ],
    },
    realWorldUse: {
      en: 'Stateful controllers, game entities (player.takeDamage(15)), shopping cart models (cart.addItem(item)), and fluent builder APIs.',
      bn: 'গেম ক্যারেক্টার কন্ট্রোলার (player.takeDamage), শপিং কার্ট মডেল (cart.addItem) এবং স্টেটফুল উইজেটে অবজেক্ট মেথড ব্যবহৃত হয়।',
    },
    syntax: `const tracker = {
  xp: 0,
  addXp(amount) {
    this.xp += amount;
    return this.xp;
  },
};`,
    examples: [
      {
        title: { en: 'Method Updating Object State', bn: 'মেথড দিয়ে অবজেক্ট স্টেট আপডেট' },
        code: `const wallet = {
  balance: 100,
  spend(amount) {
    if (amount <= this.balance) {
      this.balance -= amount;
    }
    return this.balance;
  },
};
console.log(wallet.spend(30)); // 70`,
        explanation: {
          en: 'this.balance reads and updates wallet.balance.',
          bn: 'this.balance মূলত wallet.balance-কে পড়ে এবং আপডেট করে।',
        },
      },
      {
        title: { en: 'Method Chaining with return this', bn: 'return this দিয়ে মেথড চেইনিং' },
        code: `const counter = {
  value: 0,
  inc(step = 1) {
    this.value += step;
    return this;
  },
};
console.log(counter.inc().inc(5).value); // 6`,
        explanation: {
          en: 'Returning this from inc() returns the counter object itself so another .inc() can be chained immediately.',
          bn: 'প্রতিটি মেথড শেষে return this দেওয়ায় একই লাইনে পরপর .inc().inc(5) কল করা সম্ভব হয়েছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What will be logged?', bn: 'কনসোলে কী প্রিন্ট হবে?' },
      code: `const hero = {
  hp: 50,
  heal(pts) {
    this.hp += pts;
    return this.hp;
  },
};
console.log(hero.heal(20));`,
      options: ['70', '50', '20', 'NaN'],
      correctIndex: 0,
      explanation: {
        en: 'Calling hero.heal(20) binds this to hero, adding 20 to 50 and returning 70.',
        bn: 'hero.heal(20) কলে this হলো hero; তাই 50 + 20 = 70 রিটার্ন হবে।',
      },
    },
    guidedPractice: {
      title: { en: 'Build a Score Tracker Object', bn: 'স্কোর ট্র্যাকার অবজেক্ট তৈরি করুন' },
      instructions: {
        en: 'Add a reset() method to board that sets this.points back to 0.',
        bn: 'board অবজেক্টে reset() মেথড চালিয়ে this.points শূন্য করে পরীক্ষা করুন।',
      },
      starterCode: `const board = {\n  points: 45,\n  add(p) {\n    this.points += p;\n  },\n  reset() {\n    this.points = 0;\n  },\n};\nboard.add(15);\nconsole.log("Before reset:", board.points);\nboard.reset();\nconsole.log("After reset:", board.points);`,
      solutionHint: {
        en: 'add(15) brings points to 60, and reset() sets it back to 0.',
        bn: 'add(15)-এ 60 এবং reset()-এ 0 প্রিন্ট হবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Inside a regular method call "account.deposit(50)", what does "this" refer to?',
          bn: '"account.deposit(50)" কল করার সময় রেগুলার মেথডের ভেতর "this" কাকে নির্দেশ করে?',
        },
        options: {
          en: ['The account object', 'The number 50', 'undefined always', 'The Math object'],
          bn: ['account অবজেক্টকে', '50 সংখ্যাকে', 'সবসময় undefined', 'Math অবজেক্টকে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'When called as account.deposit(), this inside deposit binds to account.',
          bn: 'account.deposit() হিসেবে কল করায় this সরাসরি account অবজেক্টকে নির্দেশ করে।',
        },
      },
    ],
  },

  'obj-iteration': {
    objectives: {
      en: [
        'Extract keys, values, or [key, value] pairs from objects using Object.keys(), Object.values(), and Object.entries().',
        'Combine Object.entries(obj) cleanly with for...of destructuring and array methods.',
        'Transform objects dynamically using Object.fromEntries().',
      ],
      bn: [
        'Object.keys(), Object.values() এবং Object.entries() দিয়ে অবজেক্টের তথ্য অ্যারে আকারে পাওয়া।',
        'Object.entries()-এর সাথে for...of ডিস্ট্রাকচারিং ও অ্যারে মেথড ব্যবহার করা।',
        'Object.fromEntries() দিয়ে ফিল্টার বা রূপান্তরিত জোড়া থেকে নতুন অবজেক্ট তৈরি করা।',
      ],
    },
    concept: {
      en: 'Object Iteration inspects all own enumerable properties of an object using static helpers—Object.keys(), Object.values(), and Object.entries()—or for...in.',
      bn: 'অবজেক্ট ইটারেশন হলো Object.keys(), Object.values(), Object.entries() অথবা for...in ব্যবহার করে একটি অবজেক্টের প্রতিটি প্রপার্টি ও মান ক্রমান্বয়ে প্রক্রিয়াজাত করা।',
    },
    explanation: {
      en: `Unlike Arrays or Strings, plain JavaScript objects do not work directly with for...of (writing for (const x of obj) throws TypeError: obj is not iterable). Instead, JavaScript provides three clean static methods on the global Object constructor that convert an object’s own enumerable properties into standard Arrays:

1. Object.keys(obj) returns an array of property name strings (e.g. ["js", "logic"]).
2. Object.values(obj) returns an array of property values (e.g. [95, 88]).
3. Object.entries(obj) returns an array of two-element [key, value] pairs (e.g. [["js", 95], ["logic", 88]]).

Once converted into an array via Object.entries(obj), you unlock the full power of for (const [key, value] of Object.entries(obj)), as well as .filter(), .map(), and .reduce()! And if you want to turn transformed [key, value] pairs back into an object, pass them to Object.fromEntries(pairs).`,
      bn: `অ্যারে বা স্ট্রিংয়ের মতো সাধারণ অবজেক্ট সরাসরি for...of লুপে চালানো যায় না। তাই অবজেক্টের সব প্রপার্টি ঘুরে দেখার জন্য JavaScript-এ তিনটি অত্যন্ত শক্তিশালী বিল্ট-ইন মেথড রয়েছে যেগুলো অবজেক্টকে অ্যারেতে রূপান্তর করে দেয়:

১. Object.keys(obj): কেবল প্রপার্টির নামগুলোর (key) একটি অ্যারে দেয়।
২. Object.values(obj): কেবল মানগুলোর (value) একটি অ্যারে দেয়।
৩. Object.entries(obj): প্রতিটি প্রপার্টির [key, value] জোড়ার একটি ২ডি অ্যারে দেয়।

একবার Object.entries(obj) দিয়ে অ্যারে পেয়ে গেলে আপনি খুব সুন্দরভাবে for (const [key, value] of Object.entries(obj)) চালাতে পারবেন, এমনকি .filter(), .map() বা .reduce()-ও ব্যবহার করতে পারবেন! আর পরিবর্তিত [key, value] জোড়াগুলো থেকে আবার অবজেক্ট বানাতে চাইলে Object.fromEntries(pairs) ব্যবহার করা যায়।`,
    },
    keyPoints: {
      en: [
        'Count Object Properties: Object.keys(obj).length tells you how many own keys an object has.',
        'Clean Key+Value Loop: for (const [k, v] of Object.entries(obj)) avoids prototype pollution issues of for...in.',
        'Transform Objects Pipeline: Object.fromEntries(Object.entries(obj).filter(...)) filters an object cleanly!',
        'Order Guarantees: Non-integer string keys preserve insertion order; integer-like keys ("0", "2") appear first in ascending numeric order.',
      ],
      bn: [
        'প্রপার্টি সংখ্যা গণনা: Object.keys(obj).length দিয়ে অবজেক্টে কয়টি কী আছে জানা যায়।',
        'সবচেয়ে নিরাপদ লুপ: for...in-এর বদলে for (const [k, v] of Object.entries(obj)) ব্যবহার করা আধুনিক ও নিরাপদ।',
        'অবজেক্ট ফিল্টারিং: Object.entries দিয়ে ফিল্টার করে Object.fromEntries দিয়ে আবার অবজেক্ট বানানো যায়।',
        'ক্রমের নিয়ম: সাধারণ স্ট্রিং কী-গুলো যে ক্রমে যোগ করা হয় সেই ক্রমেই থাকে।',
      ],
    },
    commonMistakes: {
      en: [
        'Calling obj.keys() as a method on the object instead of the static call Object.keys(obj) (throws TypeError: obj.keys is not a function).',
        'Trying for (const item of plainObject) directly without Object.entries/keys/values.',
        'Forgetting to check Object.hasOwn(obj, key) inside legacy for...in loops if inherited properties exist.',
      ],
      bn: [
        'Object.keys(obj) না লিখে ভুল করে obj.keys() লেখা (TypeError: obj.keys is not a function)।',
        'Object.entries ছাড়াই সরাসরি অবজেক্টের ওপর for...of চালানো।',
        'ভ্যালু বা এন্ট্রি পরিবর্তন করলে মূল অবজেক্টও বদলে যাবে ভেবে শুধু অ্যারে বদলানো।',
      ],
    },
    realWorldUse: {
      en: 'Finding the highest-frequency character in a dictionary, summing category totals, filtering config flags, and rendering key-value summary tables.',
      bn: 'ফ্রিকোয়েন্সি ম্যাপ থেকে সর্বোচ্চ বার আসা অক্ষর খুঁজে বের করা, ক্যাটাগরি অনুযায়ী মোট হিসাব ও ডাটা টেবিল প্রদর্শনে অবজেক্ট ইটারেশন ব্যবহৃত হয়।',
    },
    syntax: `const scores = { js: 95, logic: 88 };
for (const [skill, value] of Object.entries(scores)) {
  console.log(skill, value);
}`,
    examples: [
      {
        title: { en: 'Summing Object Values', bn: 'অবজেক্টের মানগুলোর যোগফল' },
        code: `const counts = { easy: 3, medium: 5, hard: 2 };
const total = Object.values(counts).reduce((a, b) => a + b, 0);
console.log(total); // 10`,
        explanation: {
          en: 'Object.values(counts) extracts [3, 5, 2], which reduce() sums to 10.',
          bn: 'Object.values(counts) থেকে পাওয়া [3, 5, 2] অ্যারেটি যোগ হয়ে 10 হয়।',
        },
      },
      {
        title: { en: 'Finding Most Frequent Character from a Map', bn: 'ফ্রিকোয়েন্সি অবজেক্ট থেকে সর্বোচ্চ মান খোঁজা' },
        code: `const freq = { a: 2, b: 5, c: 1 };
let topChar = "";
let maxCount = 0;

for (const [ch, count] of Object.entries(freq)) {
  if (count > maxCount) {
    maxCount = count;
    topChar = ch;
  }
}
console.log(topChar, maxCount); // "b" 5`,
        explanation: {
          en: 'Object.entries(freq) lets us inspect each character alongside its count cleanly.',
          bn: 'Object.entries(freq) দিয়ে প্রতিটি অক্ষর ও তার সংখ্যা একসাথে যাচাই করে সর্বোচ্চটি বের করা হয়েছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does Object.keys(user).length print?', bn: 'Object.keys(user).length কী প্রিন্ট করবে?' },
      code: `const user = { name: "Nila", level: 3, streak: 7 };
console.log(Object.keys(user).length);`,
      options: ['3', '1', 'undefined', 'TypeError'],
      correctIndex: 0,
      explanation: {
        en: 'Object.keys(user) returns ["name", "level", "streak"], whose length is 3.',
        bn: 'Object.keys(user) ৩টি কী-এর অ্যারে দেয়, তাই .length হলো 3।',
      },
    },
    guidedPractice: {
      title: { en: 'Filter High-Scoring Subjects', bn: 'বেশি নম্বরের বিষয়গুলো ফিল্টার করুন' },
      instructions: {
        en: 'Use Object.entries(marks) and Object.fromEntries() to keep only subjects with marks >= 80.',
        bn: 'Object.entries ও Object.fromEntries ব্যবহার করে ৮০ বা বেশি পাওয়া বিষয়গুলো আলাদা অবজেক্টে নিন।',
      },
      starterCode: `const marks = { js: 92, math: 74, logic: 85 };\nconst highMarks = Object.fromEntries(\n  Object.entries(marks).filter(([subject, score]) => score >= 80)\n);\nconsole.log(highMarks);`,
      solutionHint: {
        en: 'Result will be { js: 92, logic: 85 }.',
        bn: 'ফলাফল হবে { js: 92, logic: 85 }।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What does Object.entries({ a: 1, b: 2 }) return?',
          bn: 'Object.entries({ a: 1, b: 2 }) কী রিটার্ন করে?',
        },
        options: {
          en: ['[["a", 1], ["b", 2]]', '["a", "b"]', '[1, 2]', '{ a: 1, b: 2 }'],
          bn: ['[["a", 1], ["b", 2]]', '["a", "b"]', '[1, 2]', '{ a: 1, b: 2 }'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Object.entries() returns an array of [key, value] pairs.',
          bn: 'Object.entries() প্রতিটি প্রপার্টির [key, value] জোড়ার একটি অ্যারে রিটার্ন করে।',
        },
      },
    ],
  },
};
