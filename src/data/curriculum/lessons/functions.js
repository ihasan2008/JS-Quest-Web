export const FUNCTIONS_LESSONS = {
  'fn-parameters': {
    objectives: {
      en: [
        'Define named parameters inside a function signature to accept dynamic inputs.',
        'Provide default parameter values (=) cleanly when an argument is omitted or undefined.',
        'Use destructuring parameters to extract properties directly from object or array inputs.',
      ],
      bn: [
        'ডাইনামিক ইনপুট গ্রহণের জন্য ফাংশনের প্যারামিটার নির্ধারণ করা।',
        'কোনো মান না পাঠালে বা undefined পাঠালে ডিফল্ট প্যারামিটার মান (=) ব্যবহার করা।',
        'প্যারামিটারের ভেতর ডিস্ট্রাকচারিং ব্যবহার করে সহজে অবজেক্ট ডাটা পড়া।',
      ],
    },
    concept: {
      en: 'Parameters are the named local variables listed inside a function’s parentheses that act as placeholders for the input data the function receives when invoked.',
      bn: 'প্যারামিটার হলো ফাংশন তৈরি করার সময় বন্ধনীর ভেতরে লেখা ভেরিয়েবলের নাম—যা ফাংশন কল করার সময় পাঠানো ইনপুট গ্রহণ করার জন্য অপেক্ষা করে।',
    },
    explanation: {
      en: `A function becomes truly reusable when it operates on inputs rather than hardcoded constants. Parameters listed between the parentheses of function greet(name, role) behave just like local variables initialized automatically each time the function is called. Changing the inputs produces different outputs without rewriting the internal algorithm.

If a caller invokes a function with fewer arguments than parameters, any missing parameter automatically receives the value undefined. In modern JavaScript (ES6+), you can assign a default parameter value directly in the signature—such as function greet(name = "Learner"). Notice that defaults trigger ONLY when the argument is omitted or explicitly undefined (passing null keeps null!).

Parameters are evaluated fresh on every call, and later parameters can even reference earlier ones (e.g., function rect(width, height = width)). Keeping parameter lists concise (ideally 1–3 parameters, or grouping options into a single configuration object) makes functions easy to call and maintain.`,
      bn: `একটি ফাংশন তখনই সত্যিকার অর্থে পুনঃব্যবহারযোগ্য হয় যখন সেটি নির্দিষ্ট মানের বদলে প্যারামিটারের মাধ্যমে আসা যেকোনো ইনপুটের ওপর কাজ করে। function greet(name, role)-এর বন্ধনীর ভেতরে লেখা name ও role মূলত লোকাল ভেরিয়েবল, যা ফাংশনটি প্রতিবার কল হওয়ার সময় নতুন মান পায়।

কল করার সময় প্রয়োজনীয় সংখ্যক মান না পাঠালে বাকি প্যারামিটারের মান স্বয়ংক্রিয়ভাবে undefined হয়ে যায়। আধুনিক JavaScript-এ প্যারামিটারের সাথে = চিহ্ন দিয়ে ডিফল্ট মান দেওয়া যায়, যেমন function greet(name = "Learner")। মনে রাখবেন, কেবল কোনো মান না পাঠালে বা undefined পাঠালেই ডিফল্ট মান কাজ করে (null পাঠালে null-ই থাকে)।

প্রতিবার ফাংশন কলের সময় ডিফল্ট মান নতুনভাবে হিসাব হয় এবং পরবর্তী প্যারামিটার চাইলে আগের প্যারামিটার ব্যবহারও করতে পারে (যেমন function box(w, h = w))। ফাংশনে প্যারামিটার সংখ্যা ১-৩টির মধ্যে রাখলে এবং বেশি অপশন থাকলে একটি অবজেক্ট আকারে নিলে কোড খুব পরিচ্ছন্ন থাকে।`,
    },
    keyPoints: {
      en: [
        'Local Lifetime: Parameters exist only inside the function execution and do not pollute outer variables.',
        'ES6 Defaults: = assigns a fallback only when the incoming argument is omitted or undefined.',
        'Pass-by-Value vs. Reference: Reassigning a primitive parameter inside a function does NOT modify the caller’s variable, though mutating a passed object/array DOES affect the original.',
        'Clean Signatures: Prefer a single options object ({ min = 0, max = 100 } = {}) when a function needs more than 3 settings.',
      ],
      bn: [
        'লোকাল সীমানা: প্যারামিটার কেবল ফাংশনের ভেতরেই কাজ করে, বাইরের ভেরিয়েবলের সাথে সংঘর্ষ ঘটায় না।',
        'ডিফল্ট মান (=): কেবল আর্গুমেন্ট বাদ পড়লে বা undefined হলেই ডিফল্ট মান ব্যবহৃত হয়।',
        'ভ্যালু বনাম রেফারেন্স: সাধারণ সংখ্যা/স্ট্রিং প্যারামিটার ভেতরে বদলালে বাইরের মান বদলায় না, কিন্তু অবজেক্ট বা অ্যারের ভেতরের ডাটা বদলালে আসলটিও বদলে যায়।',
        'ছোট সিগনেচার: ৩টির বেশি প্যারামিটার হলে অপশনগুলো একটি অবজেক্টে নেওয়া ভালো।',
      ],
    },
    commonMistakes: {
      en: [
        'Putting a required parameter AFTER an optional parameter with a default (e.g., fn(a = 1, b)), forcing callers to pass undefined for a.',
        'Expecting default parameters to trigger when null is passed (null suppresses the default value!).',
        'Accidentally mutating an array or object passed as a parameter instead of creating a shallow copy first.',
      ],
      bn: [
        'ডিফল্ট মানওয়ালা প্যারামিটারের পরে বাধ্যতামূলক প্যারামিটার লেখা—যেমন fn(a = 1, b)।',
        'null পাঠালেও ডিফল্ট মান কাজ করবে এমন আশা করা (null দিলে ডিফল্ট কাজ করে না)।',
        'প্যারামিটারে আসা অ্যারে বা অবজেক্টকে কপি না করে সরাসরি পরিবর্তন করে ফেলা।',
      ],
    },
    realWorldUse: {
      en: 'API helpers (fetchPage(page = 1, limit = 20)), tax/discount calculators, and formatting utilities rely on clear parameters with sensible defaults.',
      bn: 'API রিকোয়েস্ট ফাংশন (fetchPage(page = 1, limit = 20)), ডিসকাউন্ট ক্যালকুলেটর এবং টেক্সট ফরম্যাটারে ডিফল্ট প্যারামিটার ব্যবহৃত হয়।',
    },
    syntax: `function greet(name = "Learner") {
  console.log("Welcome, " + name);
}`,
    examples: [
      {
        title: { en: 'Default Parameters', bn: 'ডিফল্ট প্যারামিটার' },
        code: `function multiply(a, b = 2) {
  return a * b;
}
console.log(multiply(5));    // 10
console.log(multiply(5, 3)); // 15`,
        explanation: {
          en: 'When b is omitted, it defaults to 2; when 3 is passed, 3 overrides the default.',
          bn: 'b না পাঠালে ডিফল্ট 2 ব্যবহার হয়, আর 3 পাঠালে 3 ব্যবহার হয়।',
        },
      },
      {
        title: { en: 'Destructured Options Parameter', bn: 'অবজেক্ট প্যারামিটার ও ডিফল্ট মান' },
        code: `function createBadge({ title, xp = 10 } = {}) {
  return title + " (+" + xp + " XP)";
}
console.log(createBadge({ title: "JS Starter" })); // "JS Starter (+10 XP)"`,
        explanation: {
          en: 'Destructuring extracts properties cleanly regardless of order, while = 10 and = {} keep missing values safe.',
          bn: 'অবজেক্ট প্যারামিটার ডিস্ট্রাকচারিং করলে আর্গুমেন্টের ক্রম মনে রাখতে হয় না এবং = {} থাকায় খালি কল করলেও এরর হয় না।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What is printed?', bn: 'কী প্রিন্ট হবে?' },
      code: `function area(w, h = 10) {
  return w * h;
}
console.log(area(4));`,
      options: ['40', '4', 'NaN', 'undefined'],
      correctIndex: 0,
      explanation: {
        en: 'w receives 4 and h uses its default 10, so 4 * 10 = 40.',
        bn: 'w পায় 4 এবং h ডিফল্ট 10 নেয়; তাই 4 * 10 = 40।',
      },
    },
    guidedPractice: {
      title: { en: 'Price Calculator with Default Tax', bn: 'ডিফল্ট ভ্যাটসহ মূল্য হিসাব' },
      instructions: {
        en: 'Write finalPrice(amount, taxRate = 0.05) and test calling it with 1 and 2 arguments.',
        bn: 'finalPrice(amount, taxRate = 0.05) ফাংশন লিখে ১টি ও ২টি আর্গুমেন্ট দিয়ে পরীক্ষা করুন।',
      },
      starterCode: `function finalPrice(amount, taxRate = 0.05) {\n  return amount + amount * taxRate;\n}\nconsole.log(finalPrice(100));\nconsole.log(finalPrice(100, 0.15));`,
      solutionHint: {
        en: 'Calling finalPrice(100) uses taxRate = 0.05 (105), while 0.15 overrides it (115).',
        bn: 'প্রথম কলে 0.05 ধরে 105 এবং দ্বিতীয় কলে 0.15 ধরে 115 প্রিন্ট হবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What is the value of a parameter without a default if no argument is passed for it?',
          bn: 'ডিফল্ট মান ছাড়া কোনো প্যারামিটারে আর্গুমেন্ট না পাঠালে তার মান কী হয়?',
        },
        options: {
          en: ['undefined', 'null', '0', '""'],
          bn: ['undefined', 'null', '0', '""'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Omitted parameters without defaults receive undefined in JavaScript.',
          bn: 'মান না পাঠালে প্যারামিটারের মান স্বয়ংক্রিয়ভাবে undefined হয়।',
        },
      },
    ],
  },

  'fn-arguments': {
    objectives: {
      en: [
        'Distinguish arguments (concrete values passed at call time) from parameters (named variables in definition).',
        'Use rest parameters (...args) to accept an arbitrary number of arguments cleanly as an Array.',
        'Use the spread syntax (...arr) to pass an array’s items as individual arguments.',
      ],
      bn: [
        'আর্গুমেন্ট (কল করার সময় পাঠানো মান) এবং প্যারামিটারের (সংজ্ঞায় লেখা নাম) পার্থক্য বোঝা।',
        'যেকোনো সংখ্যক আর্গুমেন্ট অ্যারে হিসেবে নিতে rest প্যারামিটার (...args) ব্যবহার করা।',
        'স্প্রেড অপারেটর (...arr) দিয়ে অ্যারের মানগুলো আলাদা আর্গুমেন্ট হিসেবে পাঠানো।',
      ],
    },
    concept: {
      en: 'Arguments are the actual values supplied when invoking a function, matched positionally to parameters or gathered via rest syntax (...args).',
      bn: 'আর্গুমেন্ট হলো ফাংশন কল করার সময় বন্ধনীর ভেতরে পাঠানো প্রকৃত মানসমূহ, যা ক্রমানুসারে প্যারামিটারে বসে অথবা ...args-এ জমা হয়।',
    },
    explanation: {
      en: `While "parameter" and "argument" are often used loosely in conversation, they describe two sides of a function call: parameters are the variables declared in the function header, and arguments are the real values you pass when calling the function (e.g., in add(4, 9), 4 and 9 are the arguments).

Unlike stricter languages, JavaScript does not throw an error if you pass too many or too few arguments. Positional arguments fill parameters from left to right, extra unmatched arguments are ignored unless captured, and missing ones become undefined.

When a function needs to handle an unknown number of inputs—such as summing any list of numbers or logging tags—use a rest parameter (...numbers) as the LAST parameter in the signature. JavaScript packs all remaining arguments into a true Array so you can immediately call .reduce(), .map(), or .length on it. Conversely, spread syntax fn(...myArray) unpacks an array into individual positional arguments when calling a function.`,
      bn: `কথাবার্তায় প্যারামিটার ও আর্গুমেন্ট অনেক সময় একই অর্থে বলা হলেও কাজের দিক থেকে এরা দুটি ভিন্ন অংশ: ফাংশন লেখার সময় বন্ধনীতে যে নাম দেওয়া হয় তা প্যারামিটার, আর ফাংশন কল করার সময় ভেতরে যে বাস্তব মান পাঠানো হয় তা হলো আর্গুমেন্ট (যেমন add(4, 9) কলে 4 ও 9 হলো আর্গুমেন্ট)।

অন্যান্য কঠোর ভাষার মতো JavaScript-এ কম বা বেশি আর্গুমেন্ট পাঠালে এরর হয় না। বাম থেকে ডান ক্রমে মানগুলো প্যারামিটারে বসে; বাড়তি আর্গুমেন্টগুলো উপেক্ষিত হয় (যদি না rest প্যারামিটার থাকে) এবং বাদ পড়াগুলো undefined হয়।

যখন আগে থেকে জানা থাকে না কয়টি আর্গুমেন্ট আসবে (যেমন যেকোনো সংখ্যক সংখ্যার যোগফল বের করা), তখন ফাংশনের একদম শেষ প্যারামিটার হিসেবে ...numbers (rest parameter) ব্যবহার করা হয়। এটি বাকি সব আর্গুমেন্টকে একটি পূর্ণাঙ্গ Array-তে রূপান্তর করে দেয়। অন্যদিকে ফাংশন কল করার সময় ...array লিখলে অ্যারের উপাদানগুলো ভেঙে আলাদা আলাদা আর্গুমেন্ট হয়ে যায়।`,
    },
    keyPoints: {
      en: [
        'Positional Matching: Passing arguments in the wrong order swaps values silently (subtract(3, 10) vs subtract(10, 3)).',
        'Rest Must Be Last: function fn(a, ...rest) is valid; function fn(...rest, a) causes a SyntaxError.',
        'Rest Creates a Real Array: Prefer ...args over the legacy array-like arguments object (which lacks .map/.reduce and fails in arrow functions).',
        'Spread on Call Site: Math.max(...[3, 9, 2]) expands the array into Math.max(3, 9, 2).',
      ],
      bn: [
        'ক্রমের গুরুত্ব: আর্গুমেন্টের ক্রম উল্টে গেলে মান ভুল প্যারামিটারে চলে যায়।',
        'Rest সবসময় শেষে: ...rest অবশ্যই প্যারামিটার তালিকার সর্বশেষ নাম হতে হবে।',
        'আধুনিক পদ্ধতি: পুরোনো arguments অবজেক্টের বদলে সবসময় ...args ব্যবহার করুন, কারণ এটি পূর্ণাঙ্গ Array এবং অ্যারো ফাংশনেও চলে।',
        'স্প্রেড সিনট্যাক্স: Math.max(...scores) লিখলে পুরো অ্যারের সব সংখ্যা আলাদা আর্গুমেন্ট হিসেবে চলে যায়।',
      ],
    },
    commonMistakes: {
      en: [
        'Placing another parameter after a rest parameter, e.g. function test(...items, last).',
        'Passing an array directly to Math.max([1, 5, 3]) without spreading (...), resulting in NaN.',
        'Trying to use the legacy arguments object inside an arrow function (arrow functions do not bind arguments).',
      ],
      bn: [
        '...rest প্যারামিটারের পরে আরেকটি প্যারামিটার লেখা (SyntaxError হয়)।',
        'Math.max()-এ সরাসরি অ্যারে পাঠানো (... ছাড়া), যার ফলে NaN আসে।',
        'অ্যারো ফাংশনের ভেতর পুরোনো arguments কিওয়ার্ড ব্যবহার করার চেষ্টা করা।',
      ],
    },
    realWorldUse: {
      en: 'Variadic utilities like Math.max(...scores), custom logger wrappers (log(level, ...messages)), and sum/average helpers use rest and spread arguments daily.',
      bn: 'অজানা সংখ্যক সংখ্যার গড় বা সর্বোচ্চ মান বের করা (Math.max(...list)) ও লগার ফাংশনে ...args এবং স্প্রেড সিনট্যাক্স ব্যবহৃত হয়।',
    },
    syntax: `function sumAll(...numbers) {
  let total = 0;
  for (const n of numbers) total += n;
  return total;
}`,
    examples: [
      {
        title: { en: 'Passing Arguments in Order', bn: 'ক্রমানুসারে আর্গুমেন্ট পাঠানো' },
        code: `function subtract(a, b) {
  return a - b;
}
console.log(subtract(10, 3)); // 7
console.log(subtract(3, 10)); // -7`,
        explanation: {
          en: 'Argument order determines which parameter receives each value.',
          bn: 'কোন মান কোন প্যারামিটারে যাবে তা আর্গুমেন্টের ক্রম অনুযায়ী নির্ধারিত হয়।',
        },
      },
      {
        title: { en: 'Spreading an Array as Arguments', bn: 'অ্যারে স্প্রেড করে আর্গুমেন্ট পাঠানো' },
        code: `const scores = [42, 88, 75, 91];
console.log("Highest:", Math.max(...scores)); // 91`,
        explanation: {
          en: 'The ...scores spread syntax expands the array elements into separate arguments for Math.max.',
          bn: '...scores স্প্রেড সিনট্যাক্স অ্যারের মানগুলোকে আলাদা আলাদা আর্গুমেন্ট হিসেবে Math.max-এ পাঠায়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What is logged?', bn: 'কনসোলে কী প্রিন্ট হবে?' },
      code: `function countArgs(first, ...rest) {
  return rest.length;
}
console.log(countArgs("a", "b", "c", "d"));`,
      options: ['3', '4', '1', '2'],
      correctIndex: 0,
      explanation: {
        en: 'first gets "a", and rest collects ["b", "c", "d"] which has length 3.',
        bn: 'first পায় "a" এবং বাকি ["b", "c", "d"] জমা হয় rest-এ, যার দৈর্ঘ্য 3।',
      },
    },
    guidedPractice: {
      title: { en: 'Sum Any Number of Scores', bn: 'যেকোনো সংখ্যক নম্বরের যোগফল' },
      instructions: {
        en: 'Use ...nums in totalScore to sum all passed numbers regardless of how many arguments are given.',
        bn: '...nums ব্যবহার করে যতগুলো আর্গুমেন্ট পাঠানো হয় সবগুলোর যোগফল রিটার্ন করুন।',
      },
      starterCode: `function totalScore(...nums) {\n  return nums.reduce((sum, n) => sum + n, 0);\n}\nconsole.log(totalScore(10, 20, 30));`,
      solutionHint: {
        en: '...nums collects 10, 20, 30 into [10, 20, 30] and reduce sums them to 60.',
        bn: '...nums সব মানকে একটি অ্যারেতে নিয়ে 60 যোগফল দেয়।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What syntax collects an indefinite number of arguments into an Array inside a function?',
          bn: 'ফাংশনের ভেতর অনির্দিষ্ট সংখ্যক আর্গুমেন্টকে একটি অ্যারেতে নিতে কোন সিনট্যাক্স ব্যবহৃত হয়?',
        },
        options: {
          en: ['Rest parameters (...args)', 'Template literals (` `)', 'Bitwise shift (<<)', 'Switch case'],
          bn: ['Rest parameters (...args)', 'Template literals (` `)', 'Bitwise shift (<<)', 'Switch case'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Rest parameters (...args) gather remaining arguments into a real JavaScript Array.',
          bn: 'Rest প্যারামিটার (...args) অবশিষ্ট সব আর্গুমেন্টকে একটি অ্যারেতে সংগ্রহ করে।',
        },
      },
    ],
  },

  'fn-return-value': {
    objectives: {
      en: [
        'Send a computed result back to the caller using the return keyword.',
        'Distinguish returning a value (data flow) from printing with console.log() (display side effect).',
        'Apply early returns (guard clauses) to simplify validation logic and exit functions cleanly.',
      ],
      bn: [
        'return কীওয়ার্ড দিয়ে হিসাবকৃত ফলাফল কলারের কাছে ফেরত পাঠানো।',
        'console.log() (শুধু প্রদর্শন) এবং return (মান ফেরত দেওয়া)-এর পার্থক্য বোঝা।',
        'কোড পরিচ্ছন্ন রাখতে আর্লি রিটার্ন (গার্ড ক্লজ) ব্যবহার করা।',
      ],
    },
    concept: {
      en: 'A return value is the data a function hands back to its call site via the return keyword, ending execution of that function immediately.',
      bn: 'রিটার্ন ভ্যালু হলো সেই ফলাফল যা একটি ফাংশন তার কাজ শেষে return কীওয়ার্ডের মাধ্যমে কলারের কাছে ফেরত দেয় এবং সাথে সাথে ফাংশনের চলা বন্ধ করে দেয়।',
    },
    explanation: {
      en: `One of the biggest beginner misconceptions is confusing console.log() with return. console.log() writes text to the developer console for human eyes, but it does NOT hand a value back to the calling expression—so a function that only calls console.log() actually returns undefined, meaning you cannot store its result in a variable or pass it into another formula.

Using return hands a computed value back to the caller: const result = square(6) replaces the call square(6) with 36. You can return any JavaScript value—a number, string, boolean, array, object, or even another function. Once JavaScript executes return, the function exits immediately; any lines written after return in that execution path are completely ignored (unreachable code).

This immediate-exit property enables the clean "guard clause" (early return) pattern: check invalid edge cases at the top of a function (e.g., if (b === 0) return null;) so the main happy-path logic stays flat and readable instead of buried inside nested else blocks.`,
      bn: `শুরুর দিকের একটি বড় ভুল ধারণা হলো console.log() এবং return-কে এক মনে করা। console.log() কেবল মানুষের দেখার জন্য কনসোলে প্রিন্ট করে—কিন্তু প্রোগ্রামের পরের লাইনে ব্যবহারের জন্য কোনো মান ফেরত দেয় না। তাই কোনো ফাংশনে return না থাকলে তা স্বয়ংক্রিয়ভাবে undefined রিটার্ন করে।

return ব্যবহার করলে ফাংশনের ফলাফল ভেরিয়েবলে রাখা যায় বা অন্য হিসাবের ভেতর ব্যবহার করা যায় (যেমন const area = square(6) + 10)। একটি ফাংশন নাম্বার, স্ট্রিং, বুলিয়ান, অ্যারে, অবজেক্ট—যেকোনো ডাটা রিটার্ন করতে পারে। return লাইনটি চলার সাথে সাথেই ফাংশন শেষ হয়ে যায়; ওই পথে এর নিচের কোনো লাইন আর কাজ করে না।

এই দ্রুত বেরিয়ে যাওয়ার সুবিধা কাজে লাগিয়ে "গার্ড ক্লজ" (Early Return) লেখা হয়: ফাংশনের একদম শুরুতেই ভুল বা অবৈধ ইনপুট হলে return করে দিলে মূল লজিক নেস্টেড if-else ছাড়াই সোজা ও সুন্দর থাকে।`,
    },
    keyPoints: {
      en: [
        'return Ends Execution: No statement after a reached return runs in that call.',
        'Implicit undefined: Reaching the closing brace } without a return produces undefined.',
        'Single Value Return: To return multiple values together, wrap them in an array [min, max] or an object { sum, avg }.',
        'Watch Line Breaks (ASI!): Never put a newline between return and the returned expression (return\n{ a: 1 } returns undefined because JS inserts a semicolon after return!).',
      ],
      bn: [
        'return-এ সমাপ্তি: একটি return কার্যকর হওয়ার পর ফাংশনের নিচের কোড আর চলে না।',
        'ডিফল্ট undefined: কোনো ফাংশনে return না থাকলে ফলাফল হবে undefined।',
        'একাধিক মান ফেরত: একাধিক ডাটা ফেরত দিতে চাইলে অ্যারে [a, b] বা অবজেক্ট { sum, avg } হিসেবে রিটার্ন করুন।',
        'নতুন লাইন সতর্কতা: return লিখেই Enter চেপে পরের লাইনে মান লিখবেন না—JS সেমিকোলন বসিয়ে undefined রিটার্ন করবে!',
      ],
    },
    commonMistakes: {
      en: [
        'Using console.log(sum) instead of return sum inside a problem-solving function, causing tests to receive undefined.',
        'Putting a newline right after return before an object literal (return\n{ ok: true }), which silently returns undefined due to Automatic Semicolon Insertion.',
        'Writing a return statement inside an if branch without handling the fallback return path.',
      ],
      bn: [
        'সমস্যা সমাধানের ফাংশনে return না লিখে শুধু console.log() লিখে দেওয়া, ফলে টেস্ট ফাংশন undefined পায়।',
        'return লেখার পর নিচের লাইনে { } অবজেক্ট শুরু করা—এতে undefined রিটার্ন হয়।',
        'শর্তের ভেতরে return দিয়ে বাকি পথে কী রিটার্ন হবে তা ভুলে যাওয়া।',
      ],
    },
    realWorldUse: {
      en: 'Pure calculation functions, validators (isValidEmail(str) -> boolean), search helpers, and every coding challenge function depend on accurate return values.',
      bn: 'যেকোনো ক্যালকুলেশন, ফর্ম ভ্যালিডেশন (isValidPassword -> true/false), সার্চ হেল্পার এবং প্রবলেম সলভিং টেস্ট কেস সবই return ভ্যালুর ওপর নির্ভর করে।',
    },
    syntax: `function square(n) {
  return n * n;
}
const result = square(6); // 36`,
    examples: [
      {
        title: { en: 'Early Return Pattern', bn: 'আর্লি রিটার্ন প্যাটার্ন' },
        code: `function divide(a, b) {
  if (b === 0) return null;
  return a / b;
}
console.log(divide(10, 0)); // null`,
        explanation: {
          en: 'Returning early on invalid input avoids deep nesting and stops division by zero.',
          bn: 'ভুল ইনপুটে শুরুতেই return করে দিলে কোড সহজ ও নিরাপদ থাকে।',
        },
      },
      {
        title: { en: 'Returning Multiple Results via Object', bn: 'অবজেক্টের মাধ্যমে একাধিক ফলাফল রিটার্ন' },
        code: `function minMax(nums) {
  return { min: Math.min(...nums), max: Math.max(...nums) };
}
const bounds = minMax([4, 19, 7]);
console.log(bounds.min, bounds.max); // 4 19`,
        explanation: {
          en: 'Grouping multiple outputs in an object lets callers access each returned property by name.',
          bn: 'একাধিক মান একসাথে অবজেক্ট আকারে রিটার্ন করলে নাম ধরে প্রতিটি মান সহজে ব্যবহার করা যায়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does test() return?', bn: 'test() কী রিটার্ন করবে?' },
      code: `function test() {
  return 10;
  return 20;
}
console.log(test());`,
      options: ['10', '20', '30', 'undefined'],
      correctIndex: 0,
      explanation: {
        en: 'The first return 10; immediately terminates the function, so return 20; never runs.',
        bn: 'প্রথম return 10; চলার সাথে সাথে ফাংশন শেষ হয়ে যায়, তাই পরের লাইন আর কাজ করে না।',
      },
    },
    guidedPractice: {
      title: { en: 'Return vs Log Practice', bn: 'return বনাম console.log অনুশীলন' },
      instructions: {
        en: 'Complete getDiscountedPrice(price, percent) so it returns the final price rather than only logging it.',
        bn: 'getDiscountedPrice ফাংশন থেকে চূড়ান্ত মূল্য return করুন যেন বাইরে ব্যবহার করা যায়।',
      },
      starterCode: `function getDiscountedPrice(price, percent) {\n  return price - (price * percent) / 100;\n}\nconst finalBill = getDiscountedPrice(500, 20) + 50;\nconsole.log(finalBill);`,
      solutionHint: {
        en: 'Because the function returns 400, adding 50 yields 450.',
        bn: 'ফাংশন 400 রিটার্ন করায় তার সাথে 50 যোগ হয়ে 450 প্রিন্ট হবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What does a function return if it has no return statement?',
          bn: 'কোনো ফাংশনে return স্টেটমেন্ট না থাকলে সেটি কী রিটার্ন করে?',
        },
        options: {
          en: ['undefined', 'null', '0', 'false'],
          bn: ['undefined', 'null', '0', 'false'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Functions without a return statement implicitly return undefined.',
          bn: 'return না থাকলে ফাংশন স্বয়ংক্রিয়ভাবে undefined রিটার্ন করে।',
        },
      },
    ],
  },

  'fn-regular': {
    objectives: {
      en: [
        'Write named function declarations using the function keyword.',
        'Understand function hoisting—why declarations can be invoked before their line of definition.',
        'Organize top-level helper routines cleanly into readable function declarations.',
      ],
      bn: [
        'function কীওয়ার্ড দিয়ে নামযুক্ত ফাংশন ডিক্লারেশন লেখা।',
        'ফাংশন হোইস্টিংয়ের কারণে কীভাবে কোডের ওপর থেকেও ডিক্লারেশন কল করা যায় তা বোঝা।',
        'জটিল কাজকে ছোট ছোট হেল্পার ফাংশনে ভাগ করে পরিচ্ছন্ন প্রোগ্রাম সাজানো।',
      ],
    },
    concept: {
      en: 'A Regular Function (function declaration) uses the function keyword followed by an explicit identifier, parameter list, and body block, and is hoisted within its scope.',
      bn: 'রেগুলার ফাংশন (ফাংশন ডিক্লারেশন) function কীওয়ার্ড, একটি নির্দিষ্ট নাম, প্যারামিটার ও কোড ব্লক দিয়ে তৈরি হয় এবং এটি পুরো স্কোপে হোইস্টেড থাকে।',
    },
    explanation: {
      en: `A function declaration is the classic way to define a named routine in JavaScript: function calculateArea(w, h) { return w * h; }. Every function declaration has a clear name that shows up helpfully in stack traces when debugging errors.

One defining trait of regular function declarations is hoisting. Before executing the first line of code in a file or block, the JavaScript engine scans and registers function declarations in memory. That means you can place your main high-level orchestration logic near the top of a file and keep helper function declarations neatly organized underneath—and still call those helpers from the top!

Regular functions also create their own dynamic this binding depending on how they are called, and they provide access to the arguments object. For top-level named utilities and reusable algorithms, function declarations remain a clean, idiomatic choice.`,
      bn: `JavaScript-এ নামযুক্ত ফাংশন লেখার সবচেয়ে প্রচলিত ও পরিচ্ছন্ন উপায় হলো ফাংশন ডিক্লারেশন: function calculateArea(w, h) { return w * h; }। নির্দিষ্ট নাম থাকায় কোনো এরর ঘটলে কনসোলের স্ট্যাক ট্রেসে সহজেই ফাংশনের নাম দেখে ভুল ধরা যায়।

রেগুলার ফাংশন ডিক্লারেশনের বিশেষ বৈশিষ্ট্য হলো হোইস্টিং (Hoisting)। কোডের প্রথম লাইন চালানোর আগেই JavaScript ইঞ্জিন ফাংশন ডিক্লারেশনগুলো মেমোরিতে রেজিস্টার করে নেয়। ফলে আপনি ফাইলের ওপরের দিকে মূল কোড লিখে নিচের দিকে হেল্পার ফাংশনগুলো গুছিয়ে রাখলেও ওপর থেকে সেগুলো কল করতে পারবেন।

এছাড়া রেগুলার ফাংশনের নিজস্ব this বাইন্ডিং থাকে (যা কল করার ধরনের ওপর নির্ভর করে)। বড় ফাইলের মূল হেল্পার বা অ্যালগরিদমিক ফাংশন লিখতে রেগুলার ফাংশন ডিক্লারেশন খুবই উপযোগী।`,
    },
    keyPoints: {
      en: [
        'Hoisted Ready-to-Call: Function declarations are fully initialized before execution begins.',
        'Clear Stack Traces: Named declarations display meaningful function names in error messages and debuggers.',
        'Block Scoping in Strict Mode: Inside { } blocks (like if), declarations stay scoped to that block in modern ES6+ strict code.',
        'No Trailing Semicolon Needed: Unlike const fn = function() {};, function declarations do not require a semicolon after }.',
      ],
      bn: [
        'হোইস্টিং সুবিধা: ডিক্লেয়ার করার উপরের লাইন থেকেও ফাংশনটি কল করা যায়।',
        'স্পষ্ট ডিবাগিং: এরর হলে স্ট্যাক ট্রেসে ফাংশনের স্পষ্ট নাম দেখা যায়।',
        'আধুনিক ব্লক স্কোপ: strict mode-এ { } ব্লকের ভেতরের ফাংশন সেই ব্লকেই সীমাবদ্ধ থাকে।',
        'সেমিকোলন লাগে না: ফাংশন ডিক্লারেশনের } শেষে সেমিকোলন দেওয়ার প্রয়োজন নেই।',
      ],
    },
    commonMistakes: {
      en: [
        'Omitting parentheses () when calling a function: console.log(isEven) prints the function code itself instead of invoking it as isEven(8).',
        'Assuming function expressions (const f = function() {}) are hoisted like declarations—they are NOT!',
        'Defining two function declarations with the exact same name in the same scope, causing the second one to silently overwrite the first.',
      ],
      bn: [
        'কল করার সময় () দিতে ভুলে যাওয়া (isEven লিখলে ফাংশন না চলে পুরো কোডটাই প্রিন্ট হয়; কল করতে isEven(8) লিখতে হয়)।',
        'ফাংশন এক্সপ্রেশনকেও (const f = function(){}) হোইস্টেড ভেবে আগে কল করা।',
        'একই স্কোপে একই নামে দুটি ফাংশন ডিক্লেয়ার করা—দ্বিতীয়টি প্রথমটিকে ঢেকে দেয়।',
      ],
    },
    realWorldUse: {
      en: 'Top-level module helpers, recursive algorithms, and readable "step-down" code organization where main logic reads like a table of contents above helper declarations.',
      bn: 'বড় প্রজেক্টের হেল্পার ফাংশন, রিকার্সিভ অ্যালগরিদম এবং পরিচ্ছন্ন টপ-ডাউন কোড গঠনে রেগুলার ফাংশন ডিক্লারেশন ব্যবহৃত হয়।',
    },
    syntax: `function add(x, y) {
  return x + y;
}`,
    examples: [
      {
        title: { en: 'Reusable Helper Function', bn: 'পুনঃব্যবহারযোগ্য ফাংশন' },
        code: `console.log(isEven(8)); // true

function isEven(n) {
  return n % 2 === 0;
}`,
        explanation: {
          en: 'Because isEven is a function declaration, calling it above its definition still works.',
          bn: 'ফাংশন ডিক্লারেশন হওয়ায় সংজ্ঞার ওপর থেকেও isEven কল করা গেছে।',
        },
      },
      {
        title: { en: 'Top-Down Modular Organization', bn: 'মডিউলার হেল্পার সাজানো' },
        code: `function formatReport(name, score) {
  return name + ": " + gradeLabel(score);
}

function gradeLabel(score) {
  return score >= 80 ? "Distinction" : "Pass";
}

console.log(formatReport("Rafi", 86));`,
        explanation: {
          en: 'formatReport reads naturally at the top and delegates grading logic to the helper declared below.',
          bn: 'মূল ফাংশন ওপরে রেখে নিচের হেল্পার ফাংশনকে সহজেই ব্যবহার করা হয়েছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What will this hoisted call output?', bn: 'হোইস্টিংয়ের কারণে আউটপুট কী হবে?' },
      code: `console.log(double(7));
function double(n) {
  return n * 2;
}`,
      options: ['14', 'ReferenceError', 'undefined', 'NaN'],
      correctIndex: 0,
      explanation: {
        en: 'Function declarations are hoisted, so double(7) executes cleanly and returns 14.',
        bn: 'ফাংশন ডিক্লারেশন হোইস্টেড হওয়ায় double(7) নির্ভুলভাবে 14 রিটার্ন করে।',
      },
    },
    guidedPractice: {
      title: { en: 'Declare & Call a Helper', bn: 'হেল্পার ফাংশন ডিক্লেয়ার ও কল করুন' },
      instructions: {
        en: 'Create a regular function celsiusToFahrenheit(c) returning (c * 9) / 5 + 32 and call it for 25.',
        bn: 'celsiusToFahrenheit(c) নামের একটি রেগুলার ফাংশন তৈরি করে 25 ডিগ্রির মান প্রিন্ট করুন।',
      },
      starterCode: `console.log(celsiusToFahrenheit(25));\n\nfunction celsiusToFahrenheit(c) {\n  return (c * 9) / 5 + 32;\n}`,
      solutionHint: {
        en: '(25 * 9) / 5 + 32 evaluates to 77.',
        bn: '(25 * 9) / 5 + 32 হিসাব করলে 77 পাওয়া যাবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which keyword starts a regular function declaration?',
          bn: 'রেগুলার ফাংশন ডিক্লারেশন কোন কীওয়ার্ড দিয়ে শুরু হয়?',
        },
        options: {
          en: ['function', 'def', 'fn', 'proc'],
          bn: ['function', 'def', 'fn', 'proc'],
        },
        correctIndex: 0,
        explanation: {
          en: 'JavaScript uses the function keyword for regular function declarations.',
          bn: 'JavaScript-এ function কীওয়ার্ড দিয়ে রেগুলার ফাংশন লেখা হয়।',
        },
      },
    ],
  },

  'fn-anonymous': {
    objectives: {
      en: [
        'Create unnamed functions assigned to variables (function expressions) or passed inline as callbacks.',
        'Understand why function expressions stored in const/let cannot be called before their initialization line.',
        'Recognize JavaScript’s first-class functions capability.',
      ],
      bn: [
        'নামবিহীন ফাংশন তৈরি করে ভেরিয়েবলে রাখা বা কলব্যাক হিসেবে পাঠানো।',
        'const/let-এ রাখা ফাংশন এক্সপ্রেশন কেন আগে থেকে কল করা যায় না তা বোঝা।',
        'JavaScript-এ ফাংশন যে ফার্স্ট-ক্লাস ভ্যালু তা উপলব্ধি করা।',
      ],
    },
    concept: {
      en: 'An Anonymous Function is a function literal defined without an external declaration name, commonly stored in a variable (function expression) or passed directly as a callback argument.',
      bn: 'অ্যানোনিমাস ফাংশন হলো এমন নামহীন ফাংশন—যা সাধারণত একটি ভেরিয়েবলে সংরক্ষণ করা হয় (ফাংশন এক্সপ্রেশন) অথবা সরাসরি অন্য ফাংশনে কলব্যাক আর্গুমেন্ট হিসেবে পাঠানো হয়।',
    },
    explanation: {
      en: `In JavaScript, functions are "first-class citizens"—just like numbers or strings, functions can be stored inside variables, placed inside arrays or objects, passed as arguments into other functions, and returned from functions. Because a function stored in const double = function (n) { return n * 2; } gets its name from the variable holding it, the function literal itself does not need a name (making it anonymous).

Unlike regular function declarations, function expressions are NOT hoisted as callable functions. When stored in const or let, calling double(5) above the const double = ... line throws a ReferenceError (Temporal Dead Zone). This strict top-down order can actually prevent accidental calls before setup completes.

Anonymous functions shine brightest as short-lived inline callbacks—for example inside nums.map(function (n) { ... }), array.sort(...), or DOM event listeners where naming a one-off function would clutter the surrounding scope.`,
      bn: `JavaScript-এ ফাংশন হলো "ফার্স্ট-ক্লাস ভ্যালু"—অর্থাৎ সংখ্যা বা স্ট্রিংয়ের মতোই ফাংশনকেও ভেরিয়েবলে রাখা যায়, অ্যারেতে জমা রাখা যায়, এবং অন্য ফাংশনের আর্গুমেন্ট হিসেবে পাঠানো যায়। যখন const double = function (n) { ... } লেখা হয়, তখন function-এর পরে নাম না থাকায় এটিই অ্যানোনিমাস ফাংশন এক্সপ্রেশন।

রেগুলার ফাংশন ডিক্লারেশনের বিপরীতে ফাংশন এক্সপ্রেশন হোইস্টেড হয় না। অর্থাৎ const বা let দিয়ে তৈরি ফাংশন এক্সপ্রেশনকে তার ডিক্লারেশনের উপরের লাইন থেকে কল করলে ReferenceError দেখা দেবে। এর ফলে কোডের ক্রম সবসময় ওপর থেকে নিচে সুশৃঙ্খল থাকে।

তাৎক্ষণিক এককালীন কাজের জন্য কলব্যাক হিসেবে অ্যানোনিমাস ফাংশন সবচেয়ে বেশি ব্যবহৃত হয়—যেমন array.map(), array.filter(), টাইমার বা বাটন ক্লিক ইভেন্ট হ্যান্ডলারে আলাদা নাম তৈরি না করেই সরাসরি ফাংশন লিখে দেওয়া যায়।`,
    },
    keyPoints: {
      en: [
        'First-Class Functions: Functions are values that can be assigned, passed, and returned.',
        'Not Hoisted Before Initialization: const fn = function() {}; must be defined before it is called.',
        'Ideal for Callbacks: Pass anonymous functions directly into .map(), .filter(), .sort(), and setTimeout().',
        'Semicolon Convention: End function expressions assigned to variables with a semicolon ; just like any variable assignment.',
      ],
      bn: [
        'ফার্স্ট-ক্লাস ভ্যালু: ফাংশনকে সাধারণ ডাটার মতোই ভেরিয়েবলে রাখা ও পাঠানো যায়।',
        'হোইস্টেড নয়: ভেরিয়েবলে রাখা ফাংশন অবশ্যই ডিক্লারেশনের পরে কল করতে হবে।',
        'কলব্যাকের সেরা মাধ্যম: .map(), .filter(), .sort() বা ইভেন্ট হ্যান্ডলারে অপ্রয়োজনীয় নাম না বাড়িয়ে সরাসরি ব্যবহার করা যায়।',
        'সেমিকোলন রীতি: যেহেতু এটি একটি ভেরিয়েবল অ্যাসাইনমেন্ট, তাই } শেষে ; দেওয়া নিয়ম।',
      ],
    },
    commonMistakes: {
      en: [
        'Trying to invoke a const/let function expression before the line where it is defined.',
        'Passing the result of calling a callback instead of the function itself (e.g., setTimeout(greet(), 1000) runs immediately instead of passing greet!).',
        'Writing a standalone anonymous function() {} on a line by itself without assigning or wrapping it—causes a SyntaxError.',
      ],
      bn: [
        'const দিয়ে তৈরি ফাংশন এক্সপ্রেশনকে তার আগের লাইনে কল করা।',
        'কলব্যাক হিসেবে ফাংশনের রেফারেন্স না দিয়ে () দিয়ে তখনই কল করে ফেলা।',
        'ভেরিয়েবলে না রেখে বা প্যারামিটারে না পাঠিয়ে খালি জায়গায় একা function() {} লেখা (SyntaxError হয়)।',
      ],
    },
    realWorldUse: {
      en: 'Custom sorting comparators (items.sort(function(a, b) { return a.price - b.price; })), DOM click handlers, and array transformations rely on anonymous functions.',
      bn: 'দাম অনুযায়ী পণ্য সাজানো (items.sort), বাটন ক্লিক ইভেন্ট লিসেনার এবং অ্যারে প্রসেসিংয়ে কলব্যাক হিসেবে অ্যানোনিমাস ফাংশন ব্যবহৃত হয়।',
    },
    syntax: `const double = function (n) {
  return n * 2;
};`,
    examples: [
      {
        title: { en: 'Passing an Anonymous Callback', bn: 'কলব্যাক হিসেবে অ্যানোনিমাস ফাংশন' },
        code: `const nums = [1, 2, 3];
const doubled = nums.map(function (n) {
  return n * 2;
});
console.log(doubled); // [2, 4, 6]`,
        explanation: {
          en: 'nums.map receives an anonymous function and runs it once for each element.',
          bn: 'nums.map প্রতিটি উপাদানের জন্য অ্যানোনিমাস ফাংশনটিকে একবার করে চালায়।',
        },
      },
      {
        title: { en: 'Custom Action Runner (Callback Pattern)', bn: 'কাস্টম কলব্যাক রানার' },
        code: `function applyTwice(value, operation) {
  return operation(operation(value));
}

const result = applyTwice(3, function (x) {
  return x + 5;
});
console.log(result); // 13`,
        explanation: {
          en: 'An anonymous function is passed straight into applyTwice without declaring a separate top-level function.',
          bn: 'বাইরে আলাদা নাম না দিয়েই সরাসরি applyTwice-এর ভেতরে অ্যানোনিমাস ফাংশন পাঠানো হয়েছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What will be logged?', bn: 'কনসোলে কী প্রিন্ট হবে?' },
      code: `const greet = function (user) {
  return "Hi, " + user;
};
console.log(greet("Nila"));`,
      options: ['Hi, Nila', 'undefined', 'ReferenceError', 'function'],
      correctIndex: 0,
      explanation: {
        en: 'greet holds a function expression, and calling greet("Nila") after its definition returns "Hi, Nila".',
        bn: 'ডিক্লারেশনের পরে greet("Nila") কল করায় এটি "Hi, Nila" রিটার্ন করে।',
      },
    },
    guidedPractice: {
      title: { en: 'Filter Passing Scores', bn: 'পাস করা নম্বর ফিল্টার করুন' },
      instructions: {
        en: 'Pass an anonymous function to scores.filter(...) that keeps scores >= 60.',
        bn: 'scores.filter()-এর ভেতর অ্যানোনিমাস ফাংশন দিয়ে ৬০ বা তার বেশি নম্বরগুলো আলাদা করুন।',
      },
      starterCode: `const scores = [45, 72, 58, 90];\nconst passed = scores.filter(function (s) {\n  return s >= 60;\n});\nconsole.log(passed);`,
      solutionHint: {
        en: 'filter keeps every score where the callback returns true -> [72, 90].',
        bn: '৬০ বা বেশি নম্বরগুলো [72, 90] হিসেবে নতুন অ্যারেতে আসবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Where are anonymous functions most commonly used?',
          bn: 'অ্যানোনিমাস ফাংশন সবচেয়ে বেশি কোথায় ব্যবহৃত হয়?',
        },
        options: {
          en: ['Assigned to variables or passed as callbacks', 'Only as variable names', 'Inside CSS stylesheets', 'To declare numbers'],
          bn: ['ভেরিয়েবলে সংরক্ষণ ও কলব্যাক হিসেবে', 'শুধুমাত্র ভেরিয়েবলের নাম হিসেবে', 'CSS-এর ভেতর', 'সংখ্যা ডিক্লেয়ার করতে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Anonymous functions are widely used as callbacks for array methods, timers, and event listeners.',
          bn: 'অ্যারে মেথড, টাইমার ও ইভেন্ট লিসেনারে কলব্যাক হিসেবে অ্যানোনিমাস ফাংশন ব্যাপকভাবে ব্যবহৃত হয়।',
        },
      },
    ],
  },

  'fn-arrow': {
    objectives: {
      en: [
        'Write concise arrow functions using the => fat-arrow syntax.',
        'Use implicit return for single-expression arrow functions and wrap returned object literals in ({ }).',
        'Understand lexical "this" inheritance and why arrow functions excel in callbacks.',
      ],
      bn: [
        '=> সিনট্যাক্স ব্যবহার করে সংক্ষিপ্ত অ্যারো ফাংশন লেখা।',
        'এক লাইনের অ্যারো ফাংশনে ইমপ্লিসিট রিটার্ন এবং অবজেক্ট রিটার্নে ({ }) ব্যবহার করা।',
        'লেক্সিক্যাল this আচরণ ও কলব্যাকে অ্যারো ফাংশনের সুবিধা বোঝা।',
      ],
    },
    concept: {
      en: 'An Arrow Function provides a compact => syntax for function expressions with optional implicit return and lexical "this" binding.',
      bn: 'অ্যারো ফাংশন (=>) হলো ফাংশন এক্সপ্রেশন লেখার একটি আধুনিক ও সংক্ষিপ্ত পদ্ধতি, যেখানে এক লাইনে স্বয়ংক্রিয় রিটার্ন ও লেক্সিক্যাল this সুবিধা পাওয়া যায়।',
    },
    explanation: {
      en: `Introduced in ES6, arrow functions streamline function expressions by replacing the function keyword with => after the parameter list. When the body contains only a single expression and you omit the curly braces { }, JavaScript automatically returns that expression (implicit return): const add = (a, b) => a + b;.

However, as soon as you add curly braces { }—for multi-line statements or loops—the implicit return turns off and you must write return explicitly. Also, if you want an implicit return to return an object literal { key: val }, wrap the braces in parentheses: (name) => ({ name, active: true }), otherwise JavaScript mistakes { for a function body block!

Unlike regular functions, arrow functions do NOT create their own this value; instead they inherit this lexically from their surrounding scope. This makes arrow functions unbeatable inside array callbacks (.map, .filter) and timers inside methods or classes, while regular method shorthand is preferred directly on objects.`,
      bn: `ES6-এ যুক্ত হওয়া অ্যারো ফাংশন (=>) কোডকে অনেক ছোট ও পঠনযোগ্য করে। এখানে function কীওয়ার্ডের বদলে প্যারামিটারের পরে => চিহ্ন বসে। ফাংশন বডিতে যদি মাত্র একটি এক্সপ্রেশন থাকে এবং আপনি কার্লি ব্রেস { } না দেন, তবে return না লিখেই মানটি স্বয়ংক্রিয়ভাবে রিটার্ন হয় (Implicit Return): const add = (a, b) => a + b;।

তবে একাধিক লাইনের কাজের জন্য কার্লি ব্রেস { } দিলে স্বয়ংক্রিয় রিটার্ন আর কাজ করবে না—তখন অবশ্যই return লিখতে হবে। আবার এক লাইনেই যদি একটি অবজেক্ট রিটার্ন করতে চান, তবে অবজেক্টটিকে প্রথম বন্ধনীতে ঘিরে দিতে হবে: (id) => ({ id: id })—নইলে JavaScript কার্লি ব্রেসকে ফাংশন ব্লক ভেবে ভুল করবে।

রেগুলার ফাংশনের মতো অ্যারো ফাংশনের নিজস্ব this থাকে না; এটি বাইরের স্কোপ থেকে this ধার করে (lexical this)। তাই অ্যারে মেথড (.map, .filter) ও টাইমারে অ্যারো ফাংশন সেরা, তবে অবজেক্টের নিজস্ব মেথড হিসেবে রেগুলার মেথড ব্যবহার করা উচিত।`,
    },
    keyPoints: {
      en: [
        'Implicit Return Rule: No { } -> returns automatically. With { } -> must write return.',
        'Returning Objects Implicitly: Always wrap in parentheses: () => ({ ok: true }).',
        'Parameter Parentheses: Optional for exactly 1 parameter (x => x * 2), required for 0 () => 1 or 2+ (a, b) => a + b.',
        'Lexical this: Arrow functions inherit this from the enclosing scope—never use them as object methods that rely on dynamic this.',
      ],
      bn: [
        'ইমপ্লিসিট রিটার্ন নিয়ম: { } না থাকলে অটো রিটার্ন; { } থাকলে অবশ্যই return লিখতে হবে।',
        'অবজেক্ট রিটার্ন: সরাসরি অবজেক্ট ফেরত দিতে () => ({ key: val }) লিখুন।',
        'প্যারামিটার বন্ধনী: ০টি বা ২+ প্যারামিটারে () বাধ্যতামূলক; ১টিতে ঐচ্ছিক (n => n * 2)।',
        'লেক্সিক্যাল this: বাইরের this ধরে রাখে বলে কলব্যাকে দারুণ, কিন্তু অবজেক্ট মেথডে এড়িয়ে চলুন।',
      ],
    },
    commonMistakes: {
      en: [
        'Writing const getObj = () => { id: 1 }; — returns undefined because { } is parsed as a block with a label, not an object! Fix: () => ({ id: 1 }).',
        'Adding { } around a single line and forgetting return, resulting in undefined everywhere in .map().',
        'Using an arrow function as an object method and trying to read this.score (this becomes outer scope/undefined).',
      ],
      bn: [
        '() => { id: 1 } লিখে অবজেক্ট রিটার্ন আশা করা (এটি undefined দেয়; সঠিক হলো () => ({ id: 1 }))।',
        '{ } দিয়ে return লিখতে ভুলে যাওয়া, ফলে .map()-এর সব মান undefined হয়ে যায়।',
        'অবজেক্টের মেথড হিসেবে অ্যারো ফাংশন লিখে ভেতরে this ব্যবহার করার চেষ্টা করা।',
      ],
    },
    realWorldUse: {
      en: 'Data pipelines (users.filter(u => u.active).map(u => u.name)), React component event handlers, and async promise chains rely heavily on arrow functions.',
      bn: 'অ্যারে ডাটা পাইপলাইন (filter/map), React-এর ইভেন্ট হ্যান্ডলার এবং প্রমিজ চেইনে অ্যারো ফাংশন সবচেয়ে বেশি ব্যবহৃত হয়।',
    },
    syntax: `const add = (a, b) => a + b;
const greet = (name) => {
  return \`Hello, \${name}\`;
};`,
    examples: [
      {
        title: { en: 'Concise Array Mapping', bn: 'সংক্ষিপ্ত অ্যারে ম্যাপিং' },
        code: `const prices = [10, 20, 30];
const withTax = prices.map((p) => p * 1.1);
console.log(withTax); // [11, 22, 33]`,
        explanation: {
          en: '(p) => p * 1.1 implicitly returns the product for every item.',
          bn: '(p) => p * 1.1 সরাসরি প্রতিটি মানের সাথে 1.1 গুণ করে রিটার্ন করে।',
        },
      },
      {
        title: { en: 'Implicitly Returning an Object', bn: 'ইমপ্লিসিটভাবে অবজেক্ট রিটার্ন' },
        code: `const names = ["Amina", "Rafi"];
const learners = names.map((name, i) => ({ id: i + 1, name }));
console.log(learners);`,
        explanation: {
          en: 'Wrapping ({ id: i + 1, name }) in parentheses tells JavaScript it is an object literal expression, not a code block.',
          bn: 'অবজেক্ট লিটারেলকে ({ ... }) বন্ধনীতে রাখায় JavaScript সেটিকে কোড ব্লক না ভেবে অবজেক্ট হিসেবে রিটার্ন করে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does square(5) return?', bn: 'square(5) কী রিটার্ন করবে?' },
      code: `const square = (n) => n * n;
console.log(square(5));`,
      options: ['25', 'undefined', '10', 'SyntaxError'],
      correctIndex: 0,
      explanation: {
        en: 'Without braces, n * n is implicitly returned, yielding 25.',
        bn: 'কার্লি ব্রেস না থাকায় n * n সরাসরি রিটার্ন হয়ে 25 পাওয়া যায়।',
      },
    },
    guidedPractice: {
      title: { en: 'Arrow Function Pipeline', bn: 'অ্যারো ফাংশন পাইপলাইন' },
      instructions: {
        en: 'Use arrow functions with filter and map to double only even numbers from [1, 2, 3, 4].',
        bn: 'অ্যারো ফাংশন ব্যবহার করে [1, 2, 3, 4] থেকে শুধু জোড় সংখ্যাগুলোকে দ্বিগুণ করুন।',
      },
      starterCode: `const nums = [1, 2, 3, 4];\nconst result = nums.filter((n) => n % 2 === 0).map((n) => n * 2);\nconsole.log(result);`,
      solutionHint: {
        en: 'filter keeps [2, 4] and map doubles them to [4, 8].',
        bn: 'filter-এ [2, 4] থাকবে এবং map-এ [4, 8] তৈরি হবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What happens if you add curly braces { } around an arrow function body without writing "return"?',
          bn: 'অ্যারো ফাংশনে { } দিলে কিন্তু return না লিখলে কী রিটার্ন হবে?',
        },
        options: {
          en: ['undefined', 'The last expression automatically', '0', 'SyntaxError'],
          bn: ['undefined', 'শেষ লাইন স্বয়ংক্রিয়ভাবে রিটার্ন হবে', '0', 'SyntaxError'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Once curly braces { } are used, you must explicitly write return; otherwise it returns undefined.',
          bn: '{ } ব্যবহার করলে অবশ্যই return লিখতে হয়, নইলে undefined পাওয়া যায়।',
        },
      },
    ],
  },

  'fn-local-scope': {
    objectives: {
      en: [
        'Understand function scope and block scope (let/const inside { }).',
        'Explain variable shadowing when a local variable shares a name with an outer variable.',
        'Prevent unintended side effects and name collisions by keeping temporary state local.',
      ],
      bn: [
        'ফাংশন স্কোপ ও ব্লক স্কোপ ({ }-এর ভেতরে let/const)-এর আচরণ বোঝা।',
        'ভেতরের লোকাল ভেরিয়েবলের নাম বাইরের সাথে মিলে গেলে কী ঘটে (Shadowing) তা জানা।',
        'বাগ কমাতে অস্থায়ী ভেরিয়েবলগুলোকে লোকাল স্কোপে সীমাবদ্ধ রাখা।',
      ],
    },
    concept: {
      en: 'Local Scope restricts variables declared inside a function or { } block (with let/const) so they exist and are accessible only inside that region.',
      bn: 'লোকাল স্কোপ মানে হলো কোনো ফাংশন বা { } ব্লকের ভেতরে তৈরি করা ভেরিয়েবল শুধুমাত্র সেই ফাংশন বা ব্লকের ভেতরেই সীমাবদ্ধ থাকে এবং বাইরে থেকে অ্যাক্সেস করা যায় না।',
    },
    explanation: {
      en: `Scope answers a fundamental question: "Where in my program is a variable visible and alive?" Variables declared with let or const inside a function—or inside any { } block such as an if statement or for loop—live in local scope. As soon as the function returns or the block closes, those local bindings go out of scope and cannot be read from outside.

Even better, every single invocation of a function receives a brand-new isolated local scope. That means two consecutive calls to compute() never interfere with each other’s temporary variables, and two completely different functions can safely both use a local variable named total or i without colliding.

If a local variable uses the same name as an outer variable, the inner one "shadows" the outer one while inside the inner block—leaving the outer variable completely untouched afterward. Always declare variables in the tightest local scope possible.`,
      bn: `স্কোপ আমাদের জানায় একটি ভেরিয়েবল কোডের কোন কোন জায়গা থেকে দেখা ও ব্যবহার করা যাবে। কোনো ফাংশনের ভেতর—অথবা if বা for লুপের { } ব্লকের ভেতর—let বা const দিয়ে তৈরি ভেরিয়েবলগুলো লোকাল স্কোপে থাকে। ফাংশন বা ব্লক শেষ হওয়ার সাথে সাথে বাইরে থেকে আর সেগুলোর অস্তিত্ব পাওয়া যায় না।

প্রতিবার একটি ফাংশন কল হলে সম্পূর্ণ নতুন ও আলাদা একটি লোকাল স্কোপ তৈরি হয়। ফলে দুটি ভিন্ন ফাংশনেই আপনি নিশ্চিন্তে i বা total নামের ভেরিয়েবল ব্যবহার করতে পারেন—একটির সাথে আরেকটির কোনো সংঘর্ষ হবে না।

যদি ভেতরের লোকাল ভেরিয়েবলের নাম বাইরের কোনো ভেরিয়েবলের মতোই হয়, তবে ভেতরের ব্লকে কাজ করার সময় ভেতরের মানটি প্রাধান্য পায় (যাকে Shadowing বলে), কিন্তু বাইরের মূল ভেরিয়েবলটি একেবারেই অক্ষত থাকে।`,
    },
    keyPoints: {
      en: [
        'Block Scope for let & const: Even an if (true) { const a = 1; } keeps a local to that block.',
        'Why var Is Avoided: Legacy var ignores { } block boundaries (only respects function scope), causing subtle loop bugs.',
        'Lexical Lookup Direction: Inner scopes can read outer scopes, but outer scopes NEVER read inner scopes.',
        'Variable Shadowing: Declaring const x inside a function creates a separate local x rather than overwriting the outer x.',
      ],
      bn: [
        'ব্লক স্কোপ: let ও const কেবল ফাংশন নয়, যেকোনো { } ব্লকের ভেতরেও লোকাল থাকে।',
        'var বর্জনের কারণ: পুরোনো var ব্লক স্কোপ মানে না, তাই আধুনিক কোডে সবসময় let ও const ব্যবহার করুন।',
        'ভেতর থেকে বাইরে দেখা যায়: ভেতরের ফাংশন বাইরের ভেরিয়েবল পড়তে পারে, কিন্তু বাইরে থেকে ভেতরের ভেরিয়েবল দেখা যায় না।',
        'শ্যাডোইং (Shadowing): ভেতরে const দিয়ে একই নামে নতুন ভেরিয়েবল বানালে বাইরেরটি বদলায় না।',
      ],
    },
    commonMistakes: {
      en: [
        'Declaring a variable inside an if { const msg = "Hi"; } block and then trying to console.log(msg) right after the closing } (ReferenceError).',
        'Forgetting const/let before an assignment (e.g., total = 5 instead of let total = 5), accidentally creating or mutating a global variable!',
        'Confusing shadowing (const x = 99) with reassignment (x = 99)—reassignment DOES mutate the outer variable if x was declared with let.',
      ],
      bn: [
        'if ব্লকের ভেতরে const msg তৈরি করে ব্লকের বাইরে থেকে console.log(msg) করা (ReferenceError হয়)।',
        'let বা const লিখতে ভুলে শুধু total = 5 লেখা, যা গ্লোবাল স্কোপ দূষিত করে।',
        'ভেতরে const x = 99 (নতুন লোকাল) এবং শুধু x = 99 (বাইরের মান পরিবর্তন)—এই দুটির পার্থক্য গুলিয়ে ফেলা।',
      ],
    },
    realWorldUse: {
      en: 'Keeping loop counters, temporary arrays, and helper state local ensures functions remain predictable, modular, and safe to test independently.',
      bn: 'লুপ কাউন্টার, অস্থায়ী অ্যারে ও ফাংশনের হিসাব লোকাল রাখলে বড় প্রজেক্টে অপ্রত্যাশিত বাগ তৈরি হয় না এবং ফাংশনগুলো আলাদাভাবে টেস্ট করা সহজ হয়।',
    },
    syntax: `function compute() {
  const secret = 42; // local scope
  return secret;
}
// console.log(secret); // ReferenceError`,
    examples: [
      {
        title: { en: 'Shadowing in Local Scope', bn: 'লোকাল স্কোপে একই নামের ভেরিয়েবল' },
        code: `const x = 10;
function demo() {
  const x = 99;
  return x;
}
console.log(demo(), x); // 99 10`,
        explanation: {
          en: 'The local x inside demo() does not overwrite the outer x.',
          bn: 'demo()-এর ভেতরের লোকাল x বাইরের x-কে পরিবর্তন করে না।',
        },
      },
      {
        title: { en: 'Declaring Before an if Block When Needed Outside', bn: 'ব্লকের বাইরে ব্যবহার করতে চাইলে আগে ডিক্লেয়ার করা' },
        code: `const score = 88;
let status = "Pending";
if (score >= 60) {
  status = "Passed";
}
console.log(status); // "Passed"`,
        explanation: {
          en: 'Declaring status outside the if block lets the block update it and the outer scope read it afterward.',
          bn: 'status ভেরিয়েবলটি if ব্লকের বাইরে ডিক্লেয়ার করায় ভেতরে আপডেট করে বাইরে পড়া সম্ভব হয়েছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What will this snippet print?', bn: 'এই কোডটি কী প্রিন্ট করবে?' },
      code: `let a = 5;
{
  let a = 20;
  console.log(a);
}
console.log(a);`,
      options: ['20 then 5', '20 then 20', '5 then 5', 'ReferenceError'],
      correctIndex: 0,
      explanation: {
        en: 'let a = 20 creates a separate block-scoped variable inside { }, leaving outer a = 5 intact.',
        bn: '{ }-এর ভেতরের let a = 20 একটি আলাদা লোকাল ভেরিয়েবল, তাই ভেতরে 20 ও বাইরে 5 প্রিন্ট হবে।',
      },
    },
    guidedPractice: {
      title: { en: 'Isolate Loop Variables', bn: 'লোকাল স্কোপ অনুশীলন' },
      instructions: {
        en: 'Verify that two separate functions can each declare a local result variable without affecting each other.',
        bn: 'দুটি আলাদা ফাংশনেই একই নামে local ভেরিয়েবল রেখে পরীক্ষা করুন যে মান আলাদা থাকে।',
      },
      starterCode: `function first() {\n  const result = 10;\n  return result;\n}\nfunction second() {\n  const result = 25;\n  return result;\n}\nconsole.log(first(), second());`,
      solutionHint: {
        en: 'Each function owns its own local scope, printing 10 and 25.',
        bn: 'প্রতিটি ফাংশনের লোকাল স্কোপ আলাদা হওয়ায় 10 ও 25 প্রিন্ট হবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What happens if you try to access a const variable declared inside a function from outside it?',
          bn: 'ফাংশনের ভেতর ঘোষিত const ভেরিয়েবল বাইরে থেকে ব্যবহার করতে চাইলে কী হবে?',
        },
        options: {
          en: ['ReferenceError', 'Returns 0', 'Returns null', 'Works normally'],
          bn: ['ReferenceError হবে', '0 দেখাবে', 'null দেখাবে', 'স্বাভাবিকভাবে চলবে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Local variables do not exist outside their function scope, causing a ReferenceError.',
          bn: 'লোকাল ভেরিয়েবল ফাংশনের বাইরে অস্তিত্ব রাখে না, তাই ReferenceError ঘটে।',
        },
      },
    ],
  },

  'fn-global-scope': {
    objectives: {
      en: [
        'Recognize top-level global or module-scoped bindings outside all functions.',
        'Distinguish safe immutable global constants from risky mutable global state.',
        'Design pure functions that communicate through parameters and return values instead of shared globals.',
      ],
      bn: [
        'সব ফাংশনের বাইরে টপ-লেভেলে ঘোষিত গ্লোবাল/মডিউল স্কোপ ভেরিয়েবল চেনা।',
        'নিরাপদ অপরিবর্তনীয় কনস্ট্যান্ট ও ঝুঁকিপূর্ণ পরিবর্তনশীল গ্লোবাল স্টেটের পার্থক্য বোঝা।',
        'গ্লোবাল ভেরিয়েবলের বদলে প্যারামিটার ও return ব্যবহার করে পিওর ফাংশন লেখা।',
      ],
    },
    concept: {
      en: 'Global Scope refers to variables declared outside every function and block, making them readable and reachable from anywhere within that module or script.',
      bn: 'গ্লোবাল স্কোপ হলো ফাইলের সবচেয়ে বাইরের স্তর—যেখানে ঘোষিত ভেরিয়েবল সেই ফাইলের ভেতরের যেকোনো ফাংশন বা ব্লক থেকে অ্যাক্সেস করা যায়।',
    },
    explanation: {
      en: `Any variable declared at the very top level of a JavaScript file (outside all functions and curly blocks) lives in the outermost scope. In classic browser <script> tags, top-level globals attach to the global window object; in modern ES modules, top-level bindings are scoped cleanly to that module file rather than polluting every script across the entire app.

Immutable global constants—such as const TAX_RATE = 0.1 or const MAX_ATTEMPTS = 3—are completely fine and helpful when multiple functions share the same fixed configuration. Reading a constant never introduces surprises because its value cannot change.

Mutable global variables (let count = 0 shared and modified by five different functions) are a very common source of bugs. When any function can silently alter a shared variable, calling functions in a slightly different order breaks behavior. Whenever possible, pass inputs explicitly as parameters and return the updated output.`,
      bn: `যেকোনো ফাংশন বা { } ব্লকের বাইরে ফাইলের একেবারে শুরুর স্তরে যেসব ভেরিয়েবল লেখা হয় সেগুলো গ্লোবাল বা টপ-লেভেল স্কোপে থাকে। ফাইলের নিচের যেকোনো ফাংশন ভেতর থেকে এই ভেরিয়েবলগুলো দেখতে ও ব্যবহার করতে পারে। (আধুনিক ES মডিউলে এগুলো ওই ফাইলের মধ্যেই সীমাবদ্ধ থাকে)।

একাধিক ফাংশনে একই স্থির কনফিগারেশন দরকার হলে অপরিবর্তনীয় const গ্লোবাল রাখা নিরাপদ ও ভালো অভ্যাস (যেমন const TAX_RATE = 0.1 বা const APP_NAME = "JS Quest")। কারণ কোনো ফাংশনই সেটির মান বদলাতে পারবে না।

তবে পরিবর্তনশীল let ভেরিয়েবল গ্লোবাল রাখা বিপজ্জনক। যদি একাধিক ফাংশন মিলে একই গ্লোবাল ভেরিয়েবলের মান বদলায়, তবে কোন ফাংশন কখন মান বদলে দিয়েছে তা খুঁজে বের করা খুব কঠিন হয়ে পড়ে। তাই সবসময় প্যারামিটারে ডাটা পাঠিয়ে return দিয়ে ফলাফল নেওয়াই পেশাদার নিয়ম।`,
    },
    keyPoints: {
      en: [
        'Read-Only Globals Are Safe: Use UPPER_SNAKE_CASE constants for fixed app configuration.',
        'Avoid Mutable Globals: Functions that mutate shared global variables are harder to test and reuse.',
        'Pure Functions Win: Given the same arguments, a pure function always returns the same output without touching global state.',
        'ES Modules Isolate Files: Modern import/export modules prevent global name clashes across files.',
      ],
      bn: [
        'স্থির কনস্ট্যান্ট নিরাপদ: অপরিবর্তনীয় সেটিংস const দিয়ে টপ-লেভেলে রাখা যায়।',
        'পরিবর্তনশীল গ্লোবাল এড়িয়ে চলুন: একাধিক ফাংশন একই গ্লোবাল বদলালে অপ্রত্যাশিত বাগ তৈরি হয়।',
        'পিওর ফাংশন (Pure Function): গ্লোবাল ডাটার ওপর নির্ভর না করে প্যারামিটার ও রিটার্ন নিয়ে কাজ করা ফাংশন সবচেয়ে নির্ভরযোগ্য।',
        'মডিউল নিরাপত্তা: আধুনিক JavaScript মডিউলে এক ফাইলের টপ-লেভেল ভেরিয়েবল অন্য ফাইলে ছড়ায় না।',
      ],
    },
    commonMistakes: {
      en: [
        'Forgetting let/const when assigning a variable inside a function—in non-strict scripts this leaks an accidental global variable!',
        'Writing a problem-solving function that pushes results into a global array outside the function (later test calls still contain old items!).',
        'Letting a local parameter name shadow a global constant unexpectedly when debugging.',
      ],
      bn: [
        'সমস্যা সমাধানের ফাংশনে ফলাফল রাখার অ্যারে ফাংশনের ভেতর না নিয়ে বাইরে গ্লোবাল হিসেবে নেওয়া (ফলে দ্বিতীয় টেস্টে পুরোনো ডাটা থেকে যায়!)।',
        'ফাংশনের ভেতর let/const ছাড়া ভেরিয়েবল অ্যাসাইন করা।',
        'একই গ্লোবাল স্টেটের ওপর নির্ভর করে এমন ফাংশন লেখা যা শুধু নির্দিষ্ট ক্রমে কল করলেই কাজ করে।',
      ],
    },
    realWorldUse: {
      en: 'Global configuration constants (API timeouts, grading thresholds, currency symbols) live cleanly at module top level while business logic stays pure inside functions.',
      bn: 'অ্যাপের নির্দিষ্ট সীমা (MAX_RETRIES), ভ্যাট হার, বা কনফিগারেশন কনস্ট্যান্ট ফাইলের ওপরে রাখা হয় এবং মূল হিসাবগুলো ফাংশনের ভেতর প্যারামিটারের মাধ্যমে করা হয়।',
    },
    syntax: `const APP_NAME = "JS Quest"; // global / module top-level
function showTitle() {
  console.log(APP_NAME);
}`,
    examples: [
      {
        title: { en: 'Reading Global Constants Safely', bn: 'নিরাপদ গ্লোবাল কনস্ট্যান্ট ব্যবহার' },
        code: `const TAX_RATE = 0.1;
function calcTax(amount) {
  return amount * TAX_RATE;
}
console.log(calcTax(200)); // 20`,
        explanation: {
          en: 'calcTax reads the constant TAX_RATE without mutating shared global state.',
          bn: 'calcTax ফাংশনটি TAX_RATE পরিবর্তন না করে শুধু পড়ছে, যা নিরাপদ অভ্যাস।',
        },
      },
      {
        title: { en: 'Pure Parameter Approach vs. Mutable Global', bn: 'গ্লোবালের বদলে পিওর ফাংশন পদ্ধতি' },
        code: `// Clean: no mutable global needed
function addItem(cart, item) {
  return [...cart, item];
}
const c1 = addItem([], "Book");
const c2 = addItem(c1, "Pen");
console.log(c2); // ["Book", "Pen"]`,
        explanation: {
          en: 'Passing state as an argument and returning a new array avoids global side effects completely.',
          bn: 'গ্লোবাল অ্যারে না বদলে প্যারামিটার হিসেবে নিয়ে নতুন অ্যারে রিটার্ন করায় কোডটি অনেক বেশি নিরাপদ।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What will be logged?', bn: 'কনসোলে কী প্রিন্ট হবে?' },
      code: `const BONUS = 5;
function addBonus(score) {
  return score + BONUS;
}
console.log(addBonus(15), BONUS);`,
      options: ['20 5', '20 20', '15 5', 'ReferenceError'],
      correctIndex: 0,
      explanation: {
        en: 'addBonus reads the global constant BONUS (5) and returns 20 without changing BONUS.',
        bn: 'addBonus শুধু BONUS পড়ে 20 রিটার্ন করে এবং BONUS-এর মান 5-ই থাকে।',
      },
    },
    guidedPractice: {
      title: { en: 'Refactor to Pure Function', bn: 'পিওর ফাংশন অনুশীলন' },
      instructions: {
        en: 'Use a top-level constant PI = 3.14159 inside circleArea(r) without modifying any global variable.',
        bn: 'টপ-লেভেল কনস্ট্যান্ট PI ব্যবহার করে বৃত্তের ক্ষেত্রফল নির্ণয়ের ফাংশন চালান।',
      },
      starterCode: `const PI = 3.14159;\nfunction circleArea(r) {\n  return Number((PI * r * r).toFixed(2));\n}\nconsole.log(circleArea(5));`,
      solutionHint: {
        en: 'PI * 25 rounded to 2 decimal places is 78.54.',
        bn: 'PI * 5 * 5 হিসাব করে দুই দশমিক স্থান পর্যন্ত 78.54 পাওয়া যাবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Why should developers avoid relying heavily on mutable global variables?',
          bn: 'ডেভেলপারদের কেন পরিবর্তনশীল গ্লোবাল ভেরিয়েবল অতিরিক্ত ব্যবহার এড়িয়ে চলা উচিত?',
        },
        options: {
          en: ['Any function can change them unexpectedly, causing hard-to-trace bugs', 'Global variables cannot hold numbers', 'JavaScript deletes globals after 1 second', 'They prevent syntax highlighting'],
          bn: ['যেকোনো ফাংশন সেগুলোর মান বদলে দিতে পারে, ফলে বাগ ধরা কঠিন হয়', 'গ্লোবাল ভেরিয়েবলে সংখ্যা রাখা যায় না', '১ সেকেন্ড পর মুছে যায়', 'সিনট্যাক্স হাইলাইট বন্ধ হয়ে যায়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Shared mutable global state creates hidden dependencies between unrelated functions.',
          bn: 'অতিরিক্ত গ্লোবাল স্টেট কোডের বিভিন্ন অংশের মধ্যে অদৃশ্য নির্ভরতা তৈরি করে বাগ বাড়ায়।',
        },
      },
    ],
  },

  'fn-recursive-call': {
    objectives: {
      en: [
        'Understand how recursion solves a problem by having a function invoke itself.',
        'Visualize the JavaScript Call Stack as recursive frames are pushed and popped.',
        'Trace recursive execution cleanly from initial call down to return.',
      ],
      bn: [
        'একটি ফাংশন নিজেকেই কল করে কীভাবে সমস্যা সমাধান করে (Recursion) তা বোঝা।',
        'রিকার্সিভ কলের সময় JavaScript Call Stack কীভাবে কাজ করে তা কল্পনা ও ট্রেস করা।',
        'শুরু থেকে শেষ পর্যন্ত প্রতিটি রিকার্সিভ ধাপ অনুসরণ করা।',
      ],
    },
    concept: {
      en: 'A Recursive Call occurs when a function invokes itself within its own body, pushing a fresh stack frame onto the Call Stack for each smaller sub-problem.',
      bn: 'রিকার্সিভ কল হলো যখন কোনো ফাংশন নিজের ভেতর থেকেই নিজেকে কল করে একই সমস্যার ছোট একটি অংশ সমাধান করে এবং প্রতিটি কলের জন্য কল স্ট্যাকে নতুন ফ্রেম তৈরি হয়।',
    },
    explanation: {
      en: `Recursion is a problem-solving technique where a function breaks a large problem down by calling itself on a smaller piece of the same problem. Every recursive call pauses the current function execution, pushes a brand-new frame (with its own local parameters) onto the JavaScript Call Stack, and starts running the new call.

When the innermost call finally reaches a stopping point and returns, its frame is popped off the Call Stack, and the paused caller resumes right where it left off. Notice that code placed BEFORE the recursive call runs on the way "down" the stack, while code placed AFTER the recursive call runs on the way back "up" as calls unwind!

Because each pending call occupies memory on the Call Stack, unbounded recursion that never hits a stopping condition eventually exhausts stack space and crashes with RangeError: Maximum call stack size exceeded (commonly called a Stack Overflow).`,
      bn: `রিকার্সন হলো সমস্যা সমাধানের এমন একটি কৌশল যেখানে একটি ফাংশন বড় সমস্যাকে ছোট অংশে ভাগ করে নিজেকেই পুনরায় কল করে। প্রতিটি রিকার্সিভ কলের সময় আগের ফাংশনটি সাময়িকভাবে থেমে থাকে এবং নতুন প্যারামিটারসহ কল স্ট্যাকে (Call Stack) একটি নতুন ফ্রেম যুক্ত হয়।

যখন সবচেয়ে ভেতরের কলটি শেষ হয়ে মান রিটার্ন করে, তখন সেটি স্ট্যাক থেকে বেরিয়ে যায় এবং তার আগের অপেক্ষমাণ ফাংশনটি বাকি কাজ শেষ করে। মজার বিষয় হলো: রিকার্সিভ কলের আগের কোডগুলো স্ট্যাকে ঢোকার সময় (নামার পথে) চলে, আর পরের কোডগুলো ফেরত আসার সময় (ওঠার পথে) চলে!

প্রতিটি অসম্পূর্ণ কল যেহেতু মেমোরিতে জায়গা নেয়, তাই থামার শর্ত না থাকলে বা ভুল হলে কল স্ট্যাক পূর্ণ হয়ে RangeError: Maximum call stack size exceeded (Stack Overflow) ঘটে।`,
    },
    keyPoints: {
      en: [
        'Independent Stack Frames: Each recursive call has its own isolated parameters and local variables.',
        'LIFO Unwinding: The last call pushed onto the stack is the first one to finish and return (Last-In, First-Out).',
        'Pre-Call vs Post-Call Work: Logging before recurse() prints descending order (3, 2, 1); logging after recurse() prints ascending order (1, 2, 3)!',
        'Stack Limit Awareness: Very deep linear recursion (e.g., depth > 10,000) should be written as a loop instead.',
      ],
      bn: [
        'স্বতন্ত্র ফ্রেম: প্রতিটি রিকার্সিভ কলের নিজস্ব আলাদা প্যারামিটার ও লোকাল ভেরিয়েবল থাকে।',
        'LIFO ক্রম: সবার শেষে শুরু হওয়া কলটিই সবার আগে শেষ হয়ে রিটার্ন করে।',
        'আগে বনাম পরে কাজ: রিকার্সিভ কলের আগে প্রিন্ট করলে ৩, ২, ১ এবং পরে প্রিন্ট করলে ১, ২, ৩ পাওয়া যায়!',
        'গভীরতার সীমা: ১০,০০০-এর বেশি ধাপের রিকার্সনের বদলে লুপ ব্যবহার করা নিরাপদ।',
      ],
    },
    commonMistakes: {
      en: [
        'Forgetting the stopping condition, causing an immediate Maximum call stack size exceeded crash.',
        'Forgetting the return keyword before a recursive call when expecting a returned value (e.g., writing factorial(n - 1); instead of return n * factorial(n - 1);).',
        'Calling the function with the exact same argument (countdown(n) instead of countdown(n - 1)).',
      ],
      bn: [
        'থামার শর্ত না দেওয়া (স্ট্যাক ওভারফ্লো হয়)।',
        'মান ফেরত পাওয়ার দরকার থাকলেও রিকার্সিভ কলের সামনে return লিখতে ভুলে যাওয়া।',
        'আর্গুমেন্ট ছোট না করে একই মান দিয়ে নিজেকে কল করা (countdown(n))।',
      ],
    },
    realWorldUse: {
      en: 'Traversing nested folder trees, deep JSON objects, HTML DOM trees, binary trees, and divide-and-conquer sorting (MergeSort/QuickSort) rely naturally on recursive calls.',
      bn: 'নেস্টেড ফোল্ডার বা মেনু ট্রি, গভীর JSON অবজেক্ট খোঁজা, ট্রি/গ্রাফ অ্যালগরিদম এবং MergeSort-এ রিকার্সন অত্যন্ত স্বাভাবিক ও শক্তিশালী সমাধান।',
    },
    syntax: `function countdown(n) {
  if (n <= 0) return;
  console.log(n);
  countdown(n - 1); // recursive call
}`,
    examples: [
      {
        title: { en: 'Tracing countdown(3)', bn: 'countdown(3) ট্রেস করা' },
        code: `function countdown(n) {
  if (n <= 0) return;
  console.log(n);
  countdown(n - 1);
}
countdown(3); // prints 3, then 2, then 1`,
        explanation: {
          en: 'countdown(3) calls countdown(2), which calls countdown(1), which calls countdown(0) and stops.',
          bn: 'countdown(3) কল করে (2)-কে, সেটি (1)-কে এবং (0)-এ গিয়ে থেমে যায়।',
        },
      },
      {
        title: { en: 'Unwinding Order (Count Up After Recursive Call)', bn: 'স্ট্যাক ফেরার পথে কাজ (Count Up)' },
        code: `function countUp(n) {
  if (n <= 0) return;
  countUp(n - 1);
  console.log(n); // runs while unwinding!
}
countUp(3); // prints 1, then 2, then 3`,
        explanation: {
          en: 'Because console.log(n) sits AFTER countUp(n - 1), countUp(1) finishes first and logs 1, then 2, then 3.',
          bn: 'console.log(n) রিকার্সিভ কলের পরে থাকায় সবার শেষের কল (1) আগে প্রিন্ট হয়, তারপর 2 এবং শেষে 3।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does echo(2) print?', bn: 'echo(2) কী প্রিন্ট করবে?' },
      code: `function echo(n) {
  if (n === 0) return;
  console.log("Down", n);
  echo(n - 1);
  console.log("Up", n);
}
echo(2);`,
      options: ['Down 2, Down 1, Up 1, Up 2', 'Down 2, Up 2, Down 1, Up 1', 'Down 1, Down 2, Up 1, Up 2', 'Down 2, Down 1'],
      correctIndex: 0,
      explanation: {
        en: 'Descending phase prints Down 2 then Down 1; unwinding phase prints Up 1 then Up 2.',
        bn: 'ভেতরে ঢোকার সময় Down 2 ও Down 1 প্রিন্ট হয়, আর ফেরত আসার সময় Up 1 ও Up 2 প্রিন্ট হয়।',
      },
    },
    guidedPractice: {
      title: { en: 'Trace Recursive Calls', bn: 'রিকার্সিভ কল অনুশীলন' },
      instructions: {
        en: 'Run repeatText("JS", 3) to see how recursive calls print a message 3 times.',
        bn: 'repeatText("JS", 3) চালিয়ে দেখুন কীভাবে রিকার্সন দিয়ে বার্তা ৩ বার প্রিন্ট হয়।',
      },
      starterCode: `function repeatText(msg, times) {\n  if (times <= 0) return;\n  console.log(times + ":", msg);\n  repeatText(msg, times - 1);\n}\nrepeatText("JS", 3);`,
      solutionHint: {
        en: 'Each call prints and delegates times - 1 down to 0.',
        bn: 'প্রতি ধাপে প্রিন্ট করে times - 1 পাঠিয়ে 0-তে গিয়ে থেমে যায়।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What error occurs if a recursive function calls itself endlessly without stopping?',
          bn: 'রিকার্সিভ ফাংশন থামার শর্ত ছাড়া নিজেকে কল করতেই থাকলে কী এরর হয়?',
        },
        options: {
          en: ['Maximum call stack size exceeded (Stack Overflow)', 'Division by zero', 'JSON parse error', 'Network timeout'],
          bn: ['Maximum call stack size exceeded (স্ট্যাক ওভারফ্লো)', 'শূন্য দিয়ে ভাগ এরর', 'JSON পার্স এরর', 'নেটওয়ার্ক টাইমআউট'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Every call consumes stack memory; unbounded recursion exhausts the call stack.',
          bn: 'প্রতিটি কল স্ট্যাক মেমোরি নেয়, তাই সীমাহীন রিকার্সনে কল স্ট্যাক পূর্ণ হয়ে যায়।',
        },
      },
    ],
  },

  'fn-base-condition': {
    objectives: {
      en: [
        'Identify and write a clear base condition (base case) that terminates recursion immediately.',
        'Guard against edge inputs (such as 0 or negative numbers) using defensive base conditions (<= rather than ===).',
        'Verify mathematically that every input reaches the base case.',
      ],
      bn: [
        'রিকার্সন নিরাপদে থামানোর জন্য স্পষ্ট বেস কন্ডিশন (Base Case) লেখা।',
        'নিরাপত্তার জন্য ===-এর বদলে <= ব্যবহার করে শূন্য ও নেতিবাচক মান সামলানো।',
        'প্রতিটি ইনপুট অবশ্যই বেস কন্ডিশনে পৌঁছাবে কিনা তা যাচাই করা।',
      ],
    },
    concept: {
      en: 'The Base Condition is the termination rule at the top of a recursive function that returns a known answer directly without making another recursive call.',
      bn: 'বেস কন্ডিশন হলো রিকার্সিভ ফাংশনের শুরুতে থাকা সেই থামার শর্ত, যেখানে পৌঁছালে ফাংশন আর নিজেকে কল না করে সরাসরি উত্তর রিটার্ন করে।',
    },
    explanation: {
      en: `Every valid recursive function requires two essential halves: a Base Condition (when to stop) and a Recursive Case (how to shrink and continue). Without a well-designed base condition, recursion cannot terminate and crashes the program.

Think of the base condition as the simplest possible version of the problem whose answer is immediately obvious: What is the sum of numbers up to 0? It is 0. What is 0! (zero factorial)? It is 1. What is the reverse of a 1-character or empty string? It is the string itself.

Place the base condition check at the very top of your function before any recursive call. Whenever writing numeric base conditions, prefer defensive inequalities like if (n <= 0) over exact checks like if (n === 0): if a caller accidentally passes -3, n <= 0 safely catches it immediately instead of counting downward forever toward negative infinity.`,
      bn: `প্রতিটি সঠিক রিকার্সিভ ফাংশনের দুটি অপরিহার্য অংশ থাকে: একটি বেস কন্ডিশন (কখন থামবে) এবং একটি রিকার্সিভ কেস (কীভাবে ছোট হয়ে এগোবে)। সঠিক বেস কন্ডিশন না থাকলে রিকার্সন কখনোই থামবে না এবং প্রোগ্রাম ক্র্যাশ করবে।

বেস কন্ডিশন মানে হলো সমস্যাটির এমন একটি ক্ষুদ্রতম ও সহজতম রূপ যার উত্তর সরাসরি জানা আছে। যেমন: ০ পর্যন্ত সংখ্যার যোগফল = ০; ০! (ফ্যাক্টোরিয়াল) = ১; খালি বা ১ অক্ষরের স্ট্রিং উল্টালে সেই স্ট্রিং-ই পাওয়া যায়।

সবসময় ফাংশনের একদম প্রথম লাইনে বেস কন্ডিশন লিখুন যাতে রিকার্সিভ কলের আগেই থামার সুযোগ থাকে। সংখ্যার ক্ষেত্রে if (n === 0)-এর বদলে if (n <= 0) লেখা বেশি নিরাপদ, কারণ কেউ ভুল করে ঋণাত্মক সংখ্যা (-২) পাঠালেও সেটি অসীম লুপে না আটকে সাথে সাথে থেমে যাবে।`,
    },
    keyPoints: {
      en: [
        'Base Case First: Always evaluate the base condition at the top of the recursive function.',
        'Defensive Comparison (<=): Using n <= 0 instead of n === 0 protects against negative inputs.',
        'Multiple Base Cases: Some problems (like Fibonacci: n === 0 returns 0, n === 1 returns 1) need two base conditions.',
        'Direct Return: A base condition must NEVER invoke the function again.',
      ],
      bn: [
        'সবার আগে বেস কেস: ফাংশনের প্রথম লাইনেই বেস কন্ডিশন যাচাই করুন।',
        'সতর্ক শর্ত (<=): n === 0 না লিখে n <= 0 লিখলে নেতিবাচক ইনপুটেও ক্র্যাশ এড়ানো যায়।',
        'একাধিক বেস কেস: ফিবোনাচ্চির মতো সমস্যায় n === 0 এবং n === 1—দুটি বেস কন্ডিশন থাকতে পারে।',
        'সরাসরি উত্তর: বেস কন্ডিশনের ভেতর থেকে কখনোই ফাংশনটিকে পুনরায় কল করা যাবে না।',
      ],
    },
    commonMistakes: {
      en: [
        'Using strict n === 0 when stepping by 2 (n - 2): starting from an odd number like 5 jumps over 0 (5 -> 3 -> 1 -> -1 -> -3...) forever! Using n <= 0 fixes it.',
        'Putting the base condition AFTER the recursive call—it is never reached until the stack overflows.',
        'Returning undefined from a mathematical base condition (e.g., if (n <= 0) return; instead of return 0;), turning the whole sum into NaN.',
      ],
      bn: [
        '২ করে কমাতে গিয়ে n === 0 বেস কেস লেখা (৫ -> ৩ -> ১ -> -১ হয়ে ০ এড়িয়ে যাবে; n <= 0 নিরাপদ)।',
        'রিকার্সিভ কলের নিচে বেস কন্ডিশন লেখা।',
        'যোগ বা গুণের রিকার্সনে বেস কেসে শুধু return; লিখে দেওয়া (যাতে undefined যোগ হয়ে NaN আসে; সঠিক হলো return 0; বা return 1;)।',
      ],
    },
    realWorldUse: {
      en: 'Directory search stops at files (not folders); JSON deep-cloning stops at primitive values; tree searches stop at null leaf nodes.',
      bn: 'ফোল্ডার সার্চে ফাইল পাওয়া গেলে থামা, অবজেক্ট ডিপ-কপিতে প্রিমিটিভ মানে পৌঁছে থামা এবং বাইনারি ট্রিতে null নোডে থামা—সবই বেস কন্ডিশন।',
    },
    syntax: `function factorial(n) {
  if (n <= 1) return 1; // base condition
  return n * factorial(n - 1);
}`,
    examples: [
      {
        title: { en: 'Base Case for Sum of 1..n', bn: '১ থেকে n যোগফলের বেস কেস' },
        code: `function sumTo(n) {
  if (n <= 0) return 0; // base condition
  return n + sumTo(n - 1);
}
console.log(sumTo(4)); // 10`,
        explanation: {
          en: 'When n reaches 0, sumTo(0) returns 0 and unwinds the stack: 0 + 1 + 2 + 3 + 4 = 10.',
          bn: 'n শূন্যে পৌঁছালে 0 রিটার্ন হয় এবং ধাপে ধাপে 4+3+2+1+0 = 10 পাওয়া যায়।',
        },
      },
      {
        title: { en: 'Identity Element Matters (0 vs 1)', bn: 'সঠিক বেস ভ্যালু (যোগে 0, গুণে 1)' },
        code: `function sumArr(arr, i = 0) {
  if (i >= arr.length) return 0; // 0 for addition
  return arr[i] + sumArr(arr, i + 1);
}
console.log(sumArr([5, 10, 15])); // 30`,
        explanation: {
          en: 'Returning 0 at the end of the array acts as the neutral additive identity; returning 1 would skew the sum by +1.',
          bn: 'অ্যারের শেষে পৌঁছাতেই যোগফলের জন্য 0 রিটার্ন করা হয়েছে (গুণের ক্ষেত্রে 1 দিতে হয়)।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does sumEven(5) return with this defensive base case?', bn: 'ডিফেন্সিভ বেস কেসসহ sumEven(5) কী দেবে?' },
      code: `function sumEven(n) {
  if (n <= 0) return 0;
  return n + sumEven(n - 2);
}
console.log(sumEven(5));`,
      options: ['9', '6', 'Stack Overflow', 'NaN'],
      correctIndex: 0,
      explanation: {
        en: '5 + 3 + 1 + sumEven(-1) -> 5 + 3 + 1 + 0 = 9. Because the base case checks n <= 0, -1 safely returns 0!',
        bn: '5 + 3 + 1 + 0 = 9। n <= 0 থাকায় -1 নিরাপদেই থেমে 0 রিটার্ন করেছে।',
      },
    },
    guidedPractice: {
      title: { en: 'Add the Missing Base Condition', bn: 'সঠিক বেস কন্ডিশন যোগ করুন' },
      instructions: {
        en: 'Observe how if (n <= 1) return 1; safely terminates factorial for 0, 1, and positive integers.',
        bn: 'factorial ফাংশনে if (n <= 1) return 1; কীভাবে 0 ও 1-এর জন্য নিরাপদে থামে তা পরীক্ষা করুন।',
      },
      starterCode: `function factorial(n) {\n  if (n <= 1) return 1;\n  return n * factorial(n - 1);\n}\nconsole.log(factorial(0), factorial(5));`,
      solutionHint: {
        en: 'factorial(0) is 1 and factorial(5) is 120.',
        bn: 'factorial(0) হবে 1 এবং factorial(5) হবে 120।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What is the purpose of the base condition in a recursive function?',
          bn: 'রিকার্সিভ ফাংশনে বেস কন্ডিশনের কাজ কী?',
        },
        options: {
          en: ['To stop recursion when the simplest case is reached', 'To double the number of recursive calls', 'To declare global variables', 'To loop forever'],
          bn: ['সহজতম অবস্থায় পৌঁছে রিকার্সন থামানো', 'কল সংখ্যা দ্বিগুণ করা', 'গ্লোবাল ভেরিয়েবল তৈরি', 'অসীম লুপ চালানো'],
        },
        correctIndex: 0,
        explanation: {
          en: 'The base condition prevents infinite recursion by returning directly without another self-call.',
          bn: 'বেস কন্ডিশন নিজেকে আর কল না করে সরাসরি মান ফিরিয়ে রিকার্সন থামায়।',
        },
      },
    ],
  },

  'fn-recursive-case': {
    objectives: {
      en: [
        'Design the recursive case so every step strictly reduces the problem size toward the base condition.',
        'Combine the current step’s work with the returned value from the smaller recursive call.',
        'Verify convergence for numbers, strings, and nested arrays.',
      ],
      bn: [
        'প্রতিটি ধাপে সমস্যাটি ছোট হয়ে বেস কন্ডিশনের দিকে এগিয়ে যাওয়ার মতো রিকার্সিভ কেস তৈরি করা।',
        'ছোট রিকার্সিভ কলের ফলাফলের সাথে বর্তমান ধাপের হিসাব যুক্ত করা।',
        'সংখ্যা, স্ট্রিং ও নেস্টেড অ্যারেতে রিকার্সন চালানো।',
      ],
    },
    concept: {
      en: 'The Recursive Case breaks the current problem into one or more strictly smaller instances of itself, delegates them via a recursive call, and combines the results.',
      bn: 'রিকার্সিভ কেস হলো সেই অংশ যেখানে মূল সমস্যাটিকে আরও ছোট অংশে ভেঙে নিজেকে পুনরায় কল করা হয় এবং ফিরে আসা ফলাফলের সাথে বর্তমান ধাপের হিসাব যোগ বা গুণ করা হয়।',
    },
    explanation: {
      en: `Once your base condition handles the trivial endpoint, the Recursive Case is the engine that carries every larger input toward that endpoint. Designing a recursive case follows a clean "leap of faith": assume your function already works correctly on any smaller input (like n - 1 or arr.slice(1)), and write how to combine that smaller answer with the current piece.

For example, to compute power(base, exp), assume power(base, exp - 1) already computes base^(exp - 1). Then the full answer is simply base * power(base, exp - 1). Because exp shrinks by 1 on each step, every non-negative exponent is guaranteed to reach exp === 0.

The same principle works on strings (shrink with s.slice(1)), arrays (advance index i + 1 or check Array.isArray(item) to flatten nested arrays), and Fibonacci numbers (fib(n - 1) + fib(n - 2)).`,
      bn: `বেস কন্ডিশন ঠিক হয়ে গেলে, রিকার্সিভ কেস প্রতিটি বড় ইনপুটকে ধাপে ধাপে সেই শেষ সীমায় নিয়ে যায়। রিকার্সিভ কেস লেখার সহজ নিয়ম হলো: ধরে নিন আপনার ফাংশনটি ছোট ইনপুটের (যেমন n - 1 বা s.slice(1)) জন্য ঠিকমতো উত্তর দেবে—এখন শুধু ভাবুন সেই ছোট উত্তরের সাথে বর্তমান ধাপটি কীভাবে মেলাবেন!

যেমন power(base, exp) নির্ণয়ে ধরে নিন power(base, exp - 1) সঠিক উত্তর দেয়। তাহলে বর্তমান উত্তর হবে কেবল base * power(base, exp - 1)। যেহেতু প্রতিটি ধাপে exp ১ করে কমছে, তাই এটি অবশ্যই বেস কেস exp === 0-তে পৌঁছাবে।

একই নিয়মে স্ট্রিং (s.slice(1) দিয়ে ছোট করা), অ্যারে (ইনডেক্স i + 1 বাড়ানো) কিংবা নেস্টেড অ্যারে ফ্ল্যাট করার মতো জটিল সমস্যাও অল্প কয়েক লাইনে সমাধান করা যায়।`,
    },
    keyPoints: {
      en: [
        'Strict Shrinkage: Numbers must decrease (or increase toward an upper limit); strings/arrays must get shorter or advance their index.',
        'Combine & Return: Always return the combined expression (return base * power(...), never omit return!).',
        'Leap of Faith: Trust the recursive call on the smaller input rather than manually unrolling 10 levels in your head.',
        'Branching Recursion: Some algorithms (Fibonacci, tree traversal) make two or more recursive calls inside the recursive case.',
      ],
      bn: [
        'অবশ্যই ছোট হতে হবে: সংখ্যা কমবে বা সীমার দিকে যাবে, আর স্ট্রিং/অ্যারের দৈর্ঘ্য কমবে বা ইনডেক্স বাড়বে।',
        'return ভুলবেন না: ছোট কলের উত্তরের সাথে হিসাব করে ফলাফল অবশ্যই return করতে হবে।',
        'সহজ চিন্তা: মনে মনে ১০ ধাপ না খুলে কেবল "n-1 সঠিক উত্তর দেবে" ধরে নিয়ে সমীকরণ লিখুন।',
        'একাধিক শাখা: ফিবোনাচ্চি বা ট্রি সার্চে একটি রিকার্সিভ কেস থেকে দুবারও নিজেকে কল করা যায়।',
      ],
    },
    commonMistakes: {
      en: [
        'Using post-decrement inside the call: power(base, exp--) passes the OLD value of exp forever! Always write exp - 1.',
        'Calling the recursive function without returning its combined result (return is missing).',
        'Forgetting to change the argument so it never gets smaller.',
      ],
      bn: [
        'রিকার্সিভ কলের ভেতর exp - 1-এর বদলে exp-- লেখা (এতে পুরোনো exp চলে যায় এবং অসীম রিকার্সন হয়!)।',
        'রিকার্সিভ কলের ফলাফল return না করা।',
        'আর্গুমেন্ট ছোট করতে ভুলে যাওয়া।',
      ],
    },
    realWorldUse: {
      en: 'Flattening arbitrarily nested comment threads or arrays, computing powers/combinations, and walking JSON configuration trees.',
      bn: 'গভীর নেস্টেড কমেন্ট থ্রেড বা অ্যারে ফ্ল্যাট করা, পাওয়ার/কম্বিনেশন গণনা এবং JSON ট্রি প্রসেসিংয়ে রিকার্সিভ কেস ব্যবহৃত হয়।',
    },
    syntax: `function power(base, exp) {
  if (exp === 0) return 1;              // base condition
  return base * power(base, exp - 1);   // recursive case
}`,
    examples: [
      {
        title: { en: 'Recursive String Reversal', bn: 'রিকার্সিভ স্ট্রিং রিভার্স' },
        code: `function reverseStr(s) {
  if (s.length <= 1) return s;
  return reverseStr(s.slice(1)) + s[0];
}
console.log(reverseStr("JS")); // "SJ"`,
        explanation: {
          en: 'Each step strips the first character (s[0]) and recurses on the shorter substring s.slice(1).',
          bn: 'প্রতি ধাপে প্রথম অক্ষর আলাদা করে বাকি ছোট অংশের ওপর রিকার্সিভ কল চলে।',
        },
      },
      {
        title: { en: 'Summing Nested Arrays Recursively', bn: 'রিকার্সনে নেস্টেড অ্যারের যোগফল' },
        code: `function deepSum(arr) {
  let total = 0;
  for (const item of arr) {
    total += Array.isArray(item) ? deepSum(item) : item;
  }
  return total;
}
console.log(deepSum([1, [2, [3, 4]], 5])); // 15`,
        explanation: {
          en: 'Whenever an item is itself an array, the recursive case calls deepSum(item) on that smaller nested array.',
          bn: 'যখন কোনো উপাদান নিজেই একটি অ্যারে হয়, তখন রিকার্সিভ কেস সেটির ওপর deepSum(item) চালায়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does power(2, 3) return?', bn: 'power(2, 3) কী রিটার্ন করবে?' },
      code: `function power(base, exp) {
  if (exp === 0) return 1;
  return base * power(base, exp - 1);
}
console.log(power(2, 3));`,
      options: ['8', '6', '9', '1'],
      correctIndex: 0,
      explanation: {
        en: '2 * power(2, 2) -> 2 * 2 * power(2, 1) -> 2 * 2 * 2 * 1 = 8.',
        bn: '2 * 2 * 2 * 1 = 8।',
      },
    },
    guidedPractice: {
      title: { en: 'Recursive Array Length', bn: 'রিকার্সনে স্ট্রিংয়ের অক্ষর গণনা' },
      instructions: {
        en: 'Count how many times "a" appears in a string using a base case and recursive case.',
        bn: 'বেস কেস ও রিকার্সিভ কেস ব্যবহার করে একটি স্ট্রিংয়ে "a" কতবার আছে গণনা করুন।',
      },
      starterCode: `function countA(str) {\n  if (str.length === 0) return 0;\n  const match = str[0] === "a" ? 1 : 0;\n  return match + countA(str.slice(1));\n}\nconsole.log(countA("banana"));`,
      solutionHint: {
        en: '"banana" has 3 occurrences of "a".',
        bn: '"banana" শব্দে "a" মোট 3 বার রয়েছে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What must the recursive case always do to the input?',
          bn: 'রিকার্সিভ কেসে ইনপুটের ক্ষেত্রে কোনটি নিশ্চিত করতে হয়?',
        },
        options: {
          en: ['Move it closer to the base condition', 'Keep it identical forever', 'Convert it to null', 'Delete the function'],
          bn: ['ইনপুটকে বেস কন্ডিশনের আরও কাছে নিয়ে যাওয়া', 'একই মান রাখা', 'null-এ রূপান্তর করা', 'ফাংশন মুছে ফেলা'],
        },
        correctIndex: 0,
        explanation: {
          en: 'If the input does not shrink toward the base case, recursion will never terminate.',
          bn: 'ইনপুট ছোট না হলে রিকার্সন কখনোই বেস কেসে পৌঁছাবে না।',
        },
      },
    ],
  },

  'fn-advanced': {
    objectives: {
      en: [
        'Build higher-order functions that accept callback functions or return customized functions.',
        'Understand closures—how an inner function retains live access to its outer lexical environment.',
        'Apply closures for private state encapsulation, function factories, and memoization.',
      ],
      bn: [
        'হায়ার-অর্ডার ফাংশন (যে ফাংশন অন্য ফাংশন ইনপুট নেয় বা রিটার্ন করে) তৈরি করা।',
        'ক্লোজার (Closure)—ভেতরের ফাংশন কীভাবে বাইরের লেক্সিক্যাল স্কোপের ভেরিয়েবল জীবন্ত রাখে তা বোঝা।',
        'প্রাইভেট স্টেট, ফাংশন ফ্যাক্টরি ও মেমোইজেশনে ক্লোজার ব্যবহার করা।',
      ],
    },
    concept: {
      en: 'Higher-order functions treat functions as inputs or outputs, and closures allow an inner function to remember and update variables from its outer lexical scope even after the outer function has returned.',
      bn: 'হায়ার-অর্ডার ফাংশন অন্য ফাংশনকে আর্গুমেন্ট বা রিটার্ন ভ্যালু হিসেবে ব্যবহার করে, আর ক্লোজার হলো এমন ক্ষমতা যেখানে ভেতরের ফাংশন বাইরের ফাংশন শেষ হয়ে যাওয়ার পরও তার ভেরিয়েবল মনে রাখতে ও পরিবর্তন করতে পারে।',
    },
    explanation: {
      en: `Because JavaScript treats functions as first-class values, you can write Higher-Order Functions—functions that take another function as an argument (like Array.prototype.map or filter) or return a brand-new function as their result. This unlocks remarkably expressive, reusable abstractions instead of repeating similar loops.

When a function creates and returns an inner function, something extraordinary happens: a Closure is formed. Even after the outer function finishes executing and its stack frame disappears, the returned inner function keeps a live backpack (reference) to the variables that were in its outer lexical scope when it was created.

This gives JavaScript true private state without classes or global variables: in createCounter(), count cannot be tampered with directly from outside, yet calling next() reads and increments that exact count across calls. Closures power function factories (makeMultiplier(3)), debouncing/throttling, React hooks, and caching (memoization).`,
      bn: `JavaScript-এ ফাংশন ফার্স্ট-ক্লাস ভ্যালু হওয়ায় আপনি Higher-Order Function তৈরি করতে পারেন—অর্থাৎ এমন ফাংশন যা অন্য ফাংশনকে আর্গুমেন্ট হিসেবে গ্রহণ করে (যেমন map, filter) অথবা ফলাফল হিসেবে একটি নতুন ফাংশন তৈরি করে রিটার্ন দেয়।

যখন কোনো ফাংশনের ভেতর আরেকটি ফাংশন তৈরি করে রিটার্ন করা হয়, তখনই একটি ক্লোজার (Closure) গঠিত হয়। বাইরের ফাংশনটির কাজ শেষ হয়ে স্ট্যাক থেকে চলে যাওয়ার পরও ভেতরের রিটার্ন করা ফাংশনটি বাইরের ফাংশনের ভেরিয়েবলগুলোর সাথে একটি জীবন্ত সংযোগ ধরে রাখে!

ক্লোজার ব্যবহার করে গ্লোবাল ভেরিয়েবল ছাড়াই সম্পূর্ণ প্রাইভেট ডাটা (encapsulation) তৈরি করা যায়—যেমন createCounter()-এর ভেতরের count বাইরে থেকে সরাসরি বদলানো সম্ভব নয়, কিন্তু রিটার্ন করা ফাংশনটি যতবার কল হবে ততবার সেই count মনে রেখে ১ করে বাড়াবে। ফাংশন ফ্যাক্টরি, মেমোইজেশন (ক্যাশিং), ডিবাউন্স ও React হুক—সবকিছুর মূল ভিত্তি হলো ক্লোজার।`,
    },
    keyPoints: {
      en: [
        'Lexical Scope Rules: Closures capture variables based on WHERE the inner function is written in code, not where it is called.',
        'Live Reference, Not a Snapshot: Updating a closed-over let variable persists across future calls.',
        'Independent Instances: Calling createCounter() twice produces two completely separate private count variables.',
        'Higher-Order Composition: Passing callbacks lets one generic function perform dozens of different behaviors.',
      ],
      bn: [
        'লেক্সিক্যাল স্কোপ: ফাংশনটি কোথায় কল হয়েছে তা নয়, কোডের কোথায় তৈরি হয়েছে সেই অনুযায়ী ক্লোজার স্কোপ ধরে রাখে।',
        'জীবন্ত রেফারেন্স: ক্লোজারের ভেতরের ভেরিয়েবলের মান স্থির কপি নয়, বরং জীবন্ত—পরিবর্তন করলে পরের কলে নতুন মান পাওয়া যায়।',
        'আলাদা ইনস্ট্যান্স: createCounter() দুবার কল করলে দুটি সম্পূর্ণ আলাদা ও স্বাধীন কাউন্টার তৈরি হবে।',
        'পুনঃব্যবহারযোগ্যতা: কলব্যাক ও ফ্যাক্টরি ফাংশনের মাধ্যমে কম কোডে অনেক রকম আচরণ তৈরি করা যায়।',
      ],
    },
    commonMistakes: {
      en: [
        'Thinking two calls to createCounter() share the same count (each call creates a fresh closure scope!).',
        'Using legacy var inside a for loop with callbacks—all callbacks end up sharing the same final loop value! Always use let inside loops.',
        'Forgetting to invoke the returned outer function when calling a factory (e.g., calling makeMultiplier(3) returns a function, so you must call makeMultiplier(3)(7)).',
      ],
      bn: [
        'createCounter() দুবার কল করলে দুটিই একই মান ব্যবহার করবে মনে করা (আসলে প্রতি কলে আলাদা ক্লোজার তৈরি হয়)।',
        'লুপে let-এর বদলে var ব্যবহার করে কলব্যাকে ভুল মান পাওয়া।',
        'ফাংশন ফ্যাক্টরি কল করার পর রিটার্ন পাওয়া ফাংশনটিকে দ্বিতীয়বার () দিয়ে কল করতে ভুলে যাওয়া।',
      ],
    },
    realWorldUse: {
      en: 'Event handler factories, API rate limiters/debouncers, private module state, React hooks/selectors, and memoized recursive caches all run on closures and higher-order functions.',
      bn: 'সার্চ বারের ডিবাউন্স, প্রাইভেট স্টেট ম্যানেজমেন্ট, মেমোইজেশন ক্যাশ এবং ফ্রেমওয়ার্কের হুক তৈরিতে হায়ার-অর্ডার ফাংশন ও ক্লোজার অপরিহার্য।',
    },
    syntax: `function createCounter() {
  let count = 0; // private via closure
  return () => {
    count++;
    return count;
  };
}`,
    examples: [
      {
        title: { en: 'Closure Counter Factory', bn: 'ক্লোজার কাউন্টার ফ্যাক্টরি' },
        code: `function makeMultiplier(factor) {
  return (value) => value * factor;
}
const triple = makeMultiplier(3);
console.log(triple(7)); // 21`,
        explanation: {
          en: 'The returned arrow function remembers factor = 3 through a closure.',
          bn: 'রিটার্ন করা অ্যারো ফাংশনটি ক্লোজারের মাধ্যমে factor = 3 মনে রাখে।',
        },
      },
      {
        title: { en: 'Higher-Order Function with Private Cache', bn: 'হায়ার-অর্ডার ফাংশন ও ক্লোজার' },
        code: `function once(fn) {
  let called = false;
  let result;
  return (...args) => {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
}
const init = once(() => "Initialized!");
console.log(init(), init());`,
        explanation: {
          en: 'once() combines a higher-order callback parameter with a closure (called, result) so fn runs at most once.',
          bn: 'once() ফাংশনটি প্যারামিটার হিসেবে আরেকটি ফাংশন নিয়ে ক্লোজারের সাহায্যে নিশ্চিত করে যে সেটি মাত্র একবারই চলবে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What is logged?', bn: 'কনসোলে কী প্রিন্ট হবে?' },
      code: `function createCounter() {
  let n = 0;
  return () => ++n;
}
const next = createCounter();
console.log(next(), next());`,
      options: ['1 2', '1 1', '0 1', 'undefined'],
      correctIndex: 0,
      explanation: {
        en: 'next() shares the closed-over variable n across calls: first call returns 1, second returns 2.',
        bn: 'next() প্রতিবার একই n ভেরিয়েবল বাড়ায়; তাই প্রথমবার 1 ও দ্বিতীয়বার 2 পাওয়া যায়।',
      },
    },
    guidedPractice: {
      title: { en: 'Build a Greeting Factory', bn: 'গ্রিটিং ফ্যাক্টরি তৈরি করুন' },
      instructions: {
        en: 'Create makeGreeter(prefix) that returns a function taking name and returning prefix + ", " + name.',
        bn: 'makeGreeter(prefix) তৈরি করুন যা একটি ফাংশন রিটার্ন করবে এবং কল করলে গ্রিটিং মেসেজ দেবে।',
      },
      starterCode: `function makeGreeter(prefix) {\n  return (name) => prefix + ", " + name;\n}\nconst salam = makeGreeter("Assalamu Alaikum");\nconsole.log(salam("HaSaN"));`,
      solutionHint: {
        en: 'salam remembers prefix through closure and prints "Assalamu Alaikum, HaSaN".',
        bn: 'salam ক্লোজারের মাধ্যমে prefix মনে রেখে "Assalamu Alaikum, HaSaN" প্রিন্ট করবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What is a closure in JavaScript?',
          bn: 'JavaScript-এ ক্লোজার (Closure) কী?',
        },
        options: {
          en: ['A function bundled with references to its surrounding lexical scope', 'A syntax error at the end of a file', 'A loop without a body', 'A CSS border property'],
          bn: ['একটি ফাংশন এবং তার বাইরের লেক্সিক্যাল স্কোপ মনে রাখার ক্ষমতা', 'ফাইলের শেষের সিনট্যাক্স এরর', 'বডি ছাড়া লুপ', 'CSS বর্ডার'],
        },
        correctIndex: 0,
        explanation: {
          en: 'A closure gives a function continued access to variables from its outer scope even after the outer function returns.',
          bn: 'বাইরের ফাংশন শেষ হয়ে গেলেও ক্লোজারের কারণে ভেতরের ফাংশন তার ভেরিয়েবলগুলো ব্যবহার করতে পারে।',
        },
      },
    ],
  },
};
