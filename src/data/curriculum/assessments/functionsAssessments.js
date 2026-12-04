export const FUNCTIONS_ASSESSMENTS = {
  'fn-parameters': {
    extraQuizzes: [
      {
        question: {
          en: 'When is a JavaScript default parameter evaluated?',
          bn: 'JavaScript-এ ডিফল্ট প্যারামিটার কখন evaluate হয়?',
        },
        options: {
          en: ['At call time, each time the argument is omitted or undefined', 'Only once when the script first loads', 'Only if null is passed', 'Never inside arrow functions'],
          bn: ['ফাংশন কল করার সময়, যখন আর্গুমেন্ট বাদ থাকে বা undefined হয়', 'স্ক্রিপ্ট লোড হওয়ার সময় মাত্র একবার', 'শুধুমাত্র null পাঠালে', 'অ্যারো ফাংশনে কাজ করে না'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Default parameter expressions run freshly at each function call whenever the corresponding argument is undefined.',
          bn: 'প্রতিবার ফাংশন কলের সময় আর্গুমেন্ট undefined হলে ডিফল্ট প্যারামিটার নতুন করে কার্যকর হয়।',
        },
      },
      {
        question: {
          en: 'What happens if you pass `null` to `function greet(name = "Guest")`?',
          bn: '`function greet(name = "Guest")`-এ `null` পাঠালে `name`-এর মান কী হবে?',
        },
        options: {
          en: ['`name` becomes `null` (default is NOT used)', '`name` becomes `"Guest"`', 'A TypeError is thrown', '`name` becomes `""`'],
          bn: ['`name` এর মান `null` হবে (ডিফল্ট কাজ করবে না)', '`name` হবে `"Guest"`', 'TypeError দেখাবে', '`name` হবে `""`'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Default parameters only trigger on `undefined`, whereas `null` is treated as an intentional passed value.',
          bn: 'ডিফল্ট প্যারামিটার কেবল `undefined` পেলে চালু হয়; `null` পাঠালে সেটিকে বৈধ মান ধরা হয়।',
        },
      },
      {
        question: {
          en: 'Which syntax gives a parameter `taxRate` a default of `0.15`?',
          bn: '`taxRate` প্যারামিটারকে ডিফল্ট `0.15` দেওয়ার সঠিক সিনট্যাক্স কোনটি?',
        },
        options: {
          en: ['`function total(price, taxRate = 0.15) {}`', '`function total(price, taxRate : 0.15) {}`', '`function total(price, default taxRate 0.15) {}`', '`function total(price, taxRate => 0.15) {}`'],
          bn: ['`function total(price, taxRate = 0.15) {}`', '`function total(price, taxRate : 0.15) {}`', '`function total(price, default taxRate 0.15) {}`', '`function total(price, taxRate => 0.15) {}`'],
        },
        correctIndex: 0,
        explanation: {
          en: 'The assignment operator `=` inside the parameter list sets a default parameter value.',
          bn: 'প্যারামিটার তালিকায় `=` চিহ্ন দিয়ে ডিফল্ট মান নির্ধারণ করা হয়।',
        },
      },
      {
        question: {
          en: 'Can you safely destructure an object parameter in a function header like `({ name, age })`?',
          bn: 'ফাংশন হেডারে `({ name, age })` এভাবে অবজেক্ট প্যারামিটার destructure করা যায় কি?',
        },
        options: {
          en: ['Yes, and adding `= {}` avoids errors if no object is passed', 'No, destructuring only works inside `const`', 'Only in class constructors', 'Only when using `var`'],
          bn: ['হ্যাঁ, এবং `= {}` যোগ করলে আর্গুমেন্ট ছাড়াও এরর এড়ানো যায়', 'না, শুধু `const`-এর সাথে কাজ করে', 'শুধুমাত্র ক্লাসে কাজ করে', 'শুধুমাত্র `var`-এ কাজ করে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Object destructuring with `= {}` default prevents TypeError when the caller omits the options object.',
          bn: '`= {}` ডিফল্টসহ অবজেক্ট destructuring ব্যবহার করলে অপশন অবজেক্ট না দিলেও এরর হয় না।',
        },
      },
      {
        question: {
          en: 'Where must a rest parameter (`...rest`) appear in a function parameter list?',
          bn: 'ফাংশনের প্যারামিটার তালিকায় rest parameter (`...rest`) কোথায় বসতে হয়?',
        },
        options: {
          en: ['Always as the very last parameter', 'Always first', 'Anywhere in the list', 'Inside curly braces'],
          bn: ['সবসময় সবার শেষ প্যারামিটার হিসেবে', 'সবার প্রথমে', 'যেকোনো স্থানে', 'কার্লি ব্রেসের ভেতরে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'JavaScript allows only one rest parameter and requires it at the end of the parameter list.',
          bn: 'JavaScript-এ কেবল একটিই rest প্যারামিটার নেওয়া যায় এবং তা সবার শেষে থাকতে হয়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'fn-parameters-exam-1',
        title: { en: 'Exam 1: Invoice Total with Default Tax & Discount', bn: 'পরীক্ষা ১: ডিফল্ট ট্যাক্স ও ডিসকাউন্ট হিসাব' },
        prompt: {
          en: 'Write `calcFinalPrice(price, taxRate = 0.1, discount = 0)` returning `Number(((price - discount) * (1 + taxRate)).toFixed(2))`.',
          bn: '`calcFinalPrice(price, taxRate = 0.1, discount = 0)` লিখুন যা `Number(((price - discount) * (1 + taxRate)).toFixed(2))` রিটার্ন করবে।',
        },
        functionName: 'calcFinalPrice',
        starterCode: `function calcFinalPrice(price, taxRate = 0.1, discount = 0) {\n  // Compute price after discount plus tax, rounded to 2 decimals\n  \n}`,
        hint: {
          en: 'Use the default parameter values directly in the formula and round with `.toFixed(2)`.',
          bn: 'ডিফল্ট প্যারামিটার ব্যবহার করে `(price - discount) * (1 + taxRate)` কে `Number(...toFixed(2))` করুন।',
        },
        visibleTests: [
          { id: 't1', args: [100], expected: 110 },
          { id: 't2', args: [100, 0.2, 10], expected: 108 },
        ],
        hiddenTests: [
          { id: 't3', args: [50, undefined, 5], expected: 49.5 },
        ],
      },
      {
        id: 'fn-parameters-exam-2',
        title: { en: 'Exam 2: Safe Profile Formatter', bn: 'পরীক্ষা ২: সেফ প্রোফাইল ফরম্যাটার' },
        prompt: {
          en: 'Write `formatBadge({ name = "Learner", level = 1 } = {})` that returns `"<name> (L<level>)"`.',
          bn: '`formatBadge({ name = "Learner", level = 1 } = {})` লিখুন যা `"<name> (L<level>)"` রিটার্ন করবে।',
        },
        functionName: 'formatBadge',
        starterCode: `function formatBadge({ name = "Learner", level = 1 } = {}) {\n  // Return formatted badge string\n  \n}`,
        hint: {
          en: 'Return `` `${name} (L${level})` ``.',
          bn: '`` `${name} (L${level})` `` রিটার্ন করুন।',
        },
        visibleTests: [
          { id: 't1', args: [{ name: 'Hasan', level: 4 }], expected: 'Hasan (L4)' },
          { id: 't2', args: [{}], expected: 'Learner (L1)' },
        ],
        hiddenTests: [
          { id: 't3', args: [], expected: 'Learner (L1)' },
        ],
      },
    ],
    resources: [
      { title: { en: 'MDN: Default parameters', bn: 'MDN: Default parameters গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters' },
      { title: { en: 'JavaScript.info: Functions', bn: 'JavaScript.info: Functions টিউটোরিয়াল' }, source: 'JavaScript.info', type: 'article', url: 'https://javascript.info/function-basics' },
      { title: { en: 'YouTube: JavaScript Function Parameters & Defaults', bn: 'YouTube: JavaScript প্যারামিটার ও ডিফল্ট মান' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=JavaScript+default+parameters+tutorial' },
    ],
  },
  'fn-arguments': {
    extraQuizzes: [
      {
        question: {
          en: 'What is the difference between parameters and arguments?',
          bn: 'প্যারামিটার (parameter) ও আর্গুমেন্ট (argument)-এর পার্থক্য কী?',
        },
        options: {
          en: ['Parameters are variable names in the definition; arguments are real values passed at call time', 'Arguments are only strings; parameters are only numbers', 'They mean the exact same thing inside V8 only', 'Parameters cannot be inside arrow functions'],
          bn: ['ফাংশন ডিক্লেয়ার করার সময় নামগুলো প্যারামিটার, আর কল করার সময় পাঠানো আসল মানগুলো আর্গুমেন্ট', 'আর্গুমেন্ট শুধু স্ট্রিং আর প্যারামিটার শুধু সংখ্যা', 'দুটো একদমই একই জিনিস', 'অ্যারো ফাংশনে প্যারামিটার থাকে না'],
        },
        correctIndex: 0,
        explanation: {
          en: 'You define parameters in the function signature and pass arguments when invoking the function.',
          bn: 'ফাংশন তৈরির সময় প্যারামিটার লেখা হয় এবং কল করার সময় যে ভ্যালু দেওয়া হয় তাকে আর্গুমেন্ট বলে।',
        },
      },
      {
        question: {
          en: 'Does an arrow function have its own `arguments` object?',
          bn: 'অ্যারো ফাংশনের নিজস্ব `arguments` অবজেক্ট কি থাকে?',
        },
        options: {
          en: ['No — use rest parameters (`...args`) instead', 'Yes, always as a real Array', 'Only in strict mode', 'Only if it has zero parameters'],
          bn: ['না — এর বদলে rest প্যারামিটার (`...args`) ব্যবহার করতে হয়', 'হ্যাঁ, সবসময় Array হিসেবে থাকে', 'শুধুমাত্র strict mode-এ থাকে', 'প্যারামিটার না থাকলে থাকে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Arrow functions do not bind `arguments`; modern JS always prefers `(...args)` which gives a true Array.',
          bn: 'অ্যারো ফাংশনের নিজস্ব `arguments` থাকে না; আধুনিক JS-এ `(...args)` ব্যবহার করা উত্তম।',
        },
      },
      {
        question: {
          en: 'How are primitive values (numbers, strings, booleans) passed into JavaScript functions?',
          bn: 'প্রিমিটিভ মান (number, string, boolean) ফাংশনে কীভাবে পাস হয়?',
        },
        options: {
          en: ['By value (copying the value into the parameter)', 'By pointer mutation', 'They automatically convert to arrays', 'They cannot be passed without `new`'],
          bn: ['Pass by value (মানের একটি কপি ফাংশনে যায়)', 'পয়েন্টার মিউটেশন হিসেবে', 'স্বয়ংক্রিয়ভাবে অ্যারে হয়ে যায়', '`new` ছাড়া পাস করা যায় না'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Reassigning a primitive parameter inside a function never alters the caller’s outer variable.',
          bn: 'ফাংশনের ভেতরে প্রিমিটিভ প্যারামিটার পরিবর্তন করলেও বাইরের মূল ভেরিয়েবল বদলায় না।',
        },
      },
      {
        question: {
          en: 'How does the spread syntax `fn(...nums)` help when passing arguments?',
          bn: 'আর্গুমেন্ট পাঠানোর সময় spread সিনট্যাক্স `fn(...nums)` কীভাবে সাহায্য করে?',
        },
        options: {
          en: ['It expands elements of an array into separate function arguments', 'It deletes negative items from `nums`', 'It converts arguments into JSON text', 'It turns a function synchronous'],
          bn: ['অ্যারের প্রতিটি উপাদানকে আলাদা আলাদা আর্গুমেন্ট হিসেবে ফাংশনে পাঠায়', 'নেগেটিভ সংখ্যা মুছে দেয়', 'আর্গুমেন্টকে JSON-এ রূপান্তর করে', 'ফাংশনকে সিঙ্ক্রোনাস করে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Spread expands iterables at the call site, e.g., `Math.max(...[3, 9, 2])` becomes `Math.max(3, 9, 2)`.',
          bn: 'Spread দিয়ে অ্যারের মানগুলো আলাদা আর্গুমেন্ট আকারে পাঠানো যায়, যেমন `Math.max(...arr)`।',
        },
      },
      {
        question: {
          en: 'Inside `function logAll(first, ...others) {}`, if called with `logAll("a", "b", "c")`, what is `others`?',
          bn: '`function logAll(first, ...others) {}`-কে `logAll("a", "b", "c")` দিয়ে কল করলে `others`-এর মান কী?',
        },
        options: {
          en: ['`["b", "c"]`', '`["a", "b", "c"]`', '`"b"`', '`{ b: "c" }`'],
          bn: ['`["b", "c"]`', '`["a", "b", "c"]`', '`"b"`', '`{ b: "c" }`'],
        },
        correctIndex: 0,
        explanation: {
          en: '`first` receives `"a"`, and `...others` gathers all remaining arguments into `["b", "c"]`.',
          bn: '`first` পাবে `"a"`, আর বাকিগুলো `...others` অ্যারে `["b", "c"]`-তে জমা হবে।',
        },
      },
    ],
    codeExams: [
      {
        id: 'fn-arguments-exam-1',
        title: { en: 'Exam 1: Sum Variable Arguments', bn: 'পরীক্ষা ১: অসংখ্য আর্গুমেন্টের যোগফল' },
        prompt: {
          en: 'Write `sumAll(...nums)` using rest parameters that sums any number of numeric arguments (return `0` if none are given).',
          bn: 'Rest parameter ব্যবহার করে `sumAll(...nums)` লিখুন যা যতগুলো সংখ্যা পাঠানো হোক তার যোগফল রিটার্ন করবে (কিছু না দিলে `0`)।',
        },
        functionName: 'sumAll',
        starterCode: `function sumAll(...nums) {\n  // Sum all arguments\n  \n}`,
        hint: {
          en: 'Use `nums.reduce((acc, n) => acc + n, 0)`.',
          bn: '`nums.reduce((acc, n) => acc + n, 0)` ব্যবহার করুন।',
        },
        visibleTests: [
          { id: 't1', args: [1, 2, 3, 4], expected: 10 },
          { id: 't2', args: [], expected: 0 },
        ],
        hiddenTests: [
          { id: 't3', args: [-5, 10, 5], expected: 10 },
        ],
      },
      {
        id: 'fn-arguments-exam-2',
        title: { en: 'Exam 2: Separate First & Remaining Tags', bn: 'পরীক্ষা ২: প্রথম ও বাকি আর্গুমেন্ট আলাদা করা' },
        prompt: {
          en: 'Write `tagList(primary, ...extra)` returning `{ primary, extraCount: extra.length, all: [primary, ...extra] }`.',
          bn: '`tagList(primary, ...extra)` লিখুন যা `{ primary, extraCount: extra.length, all: [primary, ...extra] }` অবজেক্ট রিটার্ন করবে।',
        },
        functionName: 'tagList',
        starterCode: `function tagList(primary, ...extra) {\n  // Return { primary, extraCount, all }\n  \n}`,
        hint: {
          en: 'Combine rest `...extra` with array spread `[primary, ...extra]`.',
          bn: '`extraCount: extra.length` এবং `all: [primary, ...extra]` সেট করুন।',
        },
        visibleTests: [
          { id: 't1', args: ['js', 'arrays', 'loops'], expected: { primary: 'js', extraCount: 2, all: ['js', 'arrays', 'loops'] } },
        ],
        hiddenTests: [
          { id: 't2', args: ['core'], expected: { primary: 'core', extraCount: 0, all: ['core'] } },
        ],
      },
    ],
    resources: [
      { title: { en: 'MDN: Rest parameters', bn: 'MDN: Rest parameters গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters' },
      { title: { en: 'JavaScript.info: Rest parameters & Spread', bn: 'JavaScript.info: Rest ও Spread' }, source: 'JavaScript.info', type: 'article', url: 'https://javascript.info/rest-parameters-spread' },
      { title: { en: 'YouTube: Rest vs Spread & Arguments in JS', bn: 'YouTube: JS Rest ও Spread আর্গুমেন্ট' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=JavaScript+rest+parameters+arguments' },
    ],
  },
  'fn-return-value': {
    extraQuizzes: [
      {
        question: {
          en: 'What happens inside a function immediately after a `return` statement executes?',
          bn: 'ফাংশনের ভেতর `return` স্টেটমেন্ট চালানোর সাথে সাথে কী ঘটে?',
        },
        options: {
          en: ['The function exits immediately and sends the value back to the caller', 'The remaining lines still execute afterwards', 'It restarts the function from line 1', 'It logs the value to console automatically'],
          bn: ['ফাংশনটি সাথে সাথে থেমে যায় এবং কলারের কাছে মান ফিরিয়ে দেয়', 'বাকি লাইনগুলো পরেও চলতে থাকে', 'লাইন ১ থেকে আবার শুরু হয়', 'মানটি নিজেই console.log করে'],
        },
        correctIndex: 0,
        explanation: {
          en: '`return` terminates execution of the current function call and hands back the returned value.',
          bn: '`return` চলার সাথে সাথে ফাংশনের কাজ শেষ হয় এবং কলারের কাছে ফলাফল ফেরত আসে।',
        },
      },
      {
        question: {
          en: 'What is an "early return" (guard clause) pattern?',
          bn: '"Early return" বা গার্ড ক্লজ প্যাটার্ন বলতে কী বোঝায়?',
        },
        options: {
          en: ['Returning early at the top of a function when invalid or edge inputs are detected', 'Using `return` outside any function', 'Writing multiple `return` statements on one line', 'Omitting `return` to improve speed'],
          bn: ['শুরুতেই অকার্যকর বা বিশেষ ইনপুট পেলে ফাংশন থেকে তাড়াতাড়ি রিটার্ন করে বের হয়ে যাওয়া', 'ফাংশনের বাইরে `return` লেখা', 'একই লাইনে একাধিক `return` লেখা', '`return` বাদ দেওয়া'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Guard clauses avoid deeply nested `if/else` blocks by returning early for edge cases.',
          bn: 'গার্ড ক্লজ শুরুতেই বিশেষ কেস হ্যান্ডেল করে রিটার্ন করে দেয়, ফলে নেস্টেড `if/else` কমে ও কোড পরিষ্কার থাকে।',
        },
      },
      {
        question: {
          en: 'How can a JavaScript function return multiple related values cleanly?',
          bn: 'একটি JavaScript ফাংশন কীভাবে একসাথে একাধিক মান পরিষ্কারভাবে রিটার্ন করতে পারে?',
        },
        options: {
          en: ['Return an object `{ a, b }` or array `[a, b]`', 'Write `return a, b` expecting two variables', 'Use two `return` statements back-to-back', 'Only by storing into global variables'],
          bn: ['একটি অবজেক্ট `{ a, b }` বা অ্যারে `[a, b]` রিটার্ন করে', '`return a, b` লিখে', 'পরপর দুটি `return` লিখে', 'গ্লোবাল ভেরিয়েবল দিয়ে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Returning `{ min, max }` or `[min, max]` bundles multiple outputs into a single structured return value.',
          bn: 'অবজেক্ট বা অ্যারে রিটার্ন করে সহজে একাধিক মান একসাথে পাঠানো যায় এবং destructure করা যায়।',
        },
      },
      {
        question: {
          en: 'What bug does JavaScript Automatic Semicolon Insertion (ASI) cause if you put a newline right after `return`?',
          bn: '`return` লেখার পর নতুন লাইনে `{` শুরু করলে ASI কী সমস্যা তৈরি করে?',
        },
        options: {
          en: ['`return` inserts a semicolon and returns `undefined` instead of the object on the next line', 'It causes an infinite loop', 'It converts the object to a Map', 'Nothing; JavaScript ignores newlines'],
          bn: ['`return;` ধরে নিয়ে ফাংশন `undefined` রিটার্ন করে, পরের লাইনের অবজেক্ট নয়', 'ইনফিনিট লুপ তৈরি হয়', 'অবজেক্টকে Map বানায়', 'কোনো সমস্যা হয় না'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Always place the opening `{` or `(` on the same line as `return`.',
          bn: '`return`-এর পরে একই লাইনে `{` বা `(` শুরু করতে হবে, নইলে ASI সেখানে `;` বসিয়ে দেয়।',
        },
      },
      {
        question: {
          en: 'What is the key difference between `console.log(x)` and `return x`?',
          bn: '`console.log(x)` এবং `return x`-এর মূল পার্থক্য কী?',
        },
        options: {
          en: ['`console.log` prints for humans to see; `return` passes data back to the program for reuse', 'Both send data into variables', '`return` prints to the terminal automatically', 'They are interchangeable in unit tests'],
          bn: ['`console.log` শুধু স্ক্রিনে দেখায়; `return` প্রোগ্রামের অন্য অংশে ব্যবহারের জন্য মান ফিরিয়ে দেয়', 'দুটোই ভেরিয়েবলে মান রাখে', '`return` নিজেই প্রিন্ট করে', 'ইউনিট টেস্টে দুটো একই কাজ করে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Unit tests inspect return values; logging alone leaves a function returning `undefined`.',
          bn: 'টেস্ট ও কলার কেবল রিটার্ন করা মানই পায়; শুধু `console.log` করলে ফাংশন `undefined` দেয়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'fn-return-value-exam-1',
        title: { en: 'Exam 1: Safe Division with Guard Clause', bn: 'পরীক্ষা ১: গার্ড ক্লজসহ নিরাপদ ভাগ' },
        prompt: {
          en: 'Write `safeDivide(a, b)` that returns `null` early if `b === 0`, otherwise returns `a / b`.',
          bn: '`safeDivide(a, b)` লিখুন যা `b === 0` হলে শুরুতেই `null` রিটার্ন করবে, নাহলে `a / b` রিটার্ন করবে।',
        },
        functionName: 'safeDivide',
        starterCode: `function safeDivide(a, b) {\n  // Early return null if b is 0, else return a / b\n  \n}`,
        hint: {
          en: 'Check `if (b === 0) return null;` at the very top of the function.',
          bn: 'শুরুতেই `if (b === 0) return null;` লিখে পরের লাইনে `return a / b;` দিন।',
        },
        visibleTests: [
          { id: 't1', args: [10, 2], expected: 5 },
          { id: 't2', args: [10, 0], expected: null },
        ],
        hiddenTests: [
          { id: 't3', args: [-9, 3], expected: -3 },
        ],
      },
      {
        id: 'fn-return-value-exam-2',
        title: { en: 'Exam 2: Return Min & Max Summary', bn: 'পরীক্ষা ২: একাধিক মান রিটার্ন' },
        prompt: {
          en: 'Write `getBounds(nums)` returning `{ min, max }` for a non-empty array of numbers, or `null` if the array is empty.',
          bn: '`getBounds(nums)` লিখুন যা সংখ্যার অ্যারে খালি হলে `null` এবং অন্যথায় `{ min, max }` অবজেক্ট রিটার্ন করবে।',
        },
        functionName: 'getBounds',
        starterCode: `function getBounds(nums) {\n  // Return null if empty, otherwise { min, max }\n  \n}`,
        hint: {
          en: 'Use `if (!nums.length) return null;` then `{ min: Math.min(...nums), max: Math.max(...nums) }`.',
          bn: 'খালি হলে `null`, আর নাহলে `{ min: Math.min(...nums), max: Math.max(...nums) }` রিটার্ন করুন।',
        },
        visibleTests: [
          { id: 't1', args: [[4, 9, 2, 7]], expected: { min: 2, max: 9 } },
          { id: 't2', args: [[]], expected: null },
        ],
        hiddenTests: [
          { id: 't3', args: [[-10, -3]], expected: { min: -10, max: -3 } },
        ],
      },
    ],
    resources: [
      { title: { en: 'MDN: return statement', bn: 'MDN: return স্টেটমেন্ট গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return' },
      { title: { en: 'Google Search: JavaScript Guard Clauses Early Return', bn: 'Google: JS Early Return প্যাটার্ন' }, source: 'Google Search', type: 'article', url: 'https://www.google.com/search?q=javascript+early+return+guard+clause' },
      { title: { en: 'YouTube: Return Values in JavaScript Explained', bn: 'YouTube: JavaScript রিটার্ন ভ্যালু টিউটোরিয়াল' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+function+return+statement+explained' },
    ],
  },
  'fn-regular': {
    extraQuizzes: [
      {
        question: {
          en: 'What makes a function declaration (`function add(a, b) {}`) different regarding hoisting?',
          bn: 'Hoisting-এর ক্ষেত্রে `function add(a, b) {}` ডিক্লারেশনের বিশেষত্ব কী?',
        },
        options: {
          en: ['Its entire definition is hoisted, so it can be called earlier in the same scope', 'It throws ReferenceError if called before its line', 'It can only be called once', 'It is hoisted only inside `if` blocks as `const`'],
          bn: ['সম্পূর্ণ ফাংশনটি hoist হয়, তাই একই স্কোপে নিচে লেখা থাকলেও উপরে কল করা যায়', 'উপরে কল করলে ReferenceError হয়', 'মাত্র একবার কল করা যায়', 'শুধু `if`-এর ভেতরে hoist হয়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Function declarations are hoisted with their body during the creation phase of their scope.',
          bn: 'Function declaration-এর সম্পূর্ণ বডি স্কোপের শুরুতে hoist হয়, তাই ডিক্লেয়ার করার আগেই কল করা যায়।',
        },
      },
      {
        question: {
          en: 'Which rule applies to function names in JavaScript?',
          bn: 'JavaScript-এ ফাংশনের নামের ক্ষেত্রে কোন নিয়মটি প্রযোজ্য?',
        },
        options: {
          en: ['They follow identifier rules and should usually use descriptive camelCase verbs', 'They must begin with a capital letter always', 'They may contain spaces', 'They cannot contain numbers'],
          bn: ['আইডেন্টিফায়ারের নিয়ম মেনে চলে এবং সাধারণত অর্থবহ camelCase ভার্ব ব্যবহার করা হয়', 'সবসময় বড় হাতের অক্ষর দিয়ে শুরু করতে হয়', 'মাঝে স্পেস রাখা যায়', 'সংখ্যা থাকা যাবে না'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Verbs like `calculateTotal`, `getUser`, or `isValid` make function purpose clear at a glance.',
          bn: '`calculateTotal` বা `isValid`-এর মতো ক্রিয়াপদভিত্তিক camelCase নাম কোড পড়া সহজ করে।',
        },
      },
      {
        question: {
          en: 'What is `sum.name` for `function sum(a, b) { return a + b; }`?',
          bn: '`function sum(a, b) { return a + b; }`-এর জন্য `sum.name`-এর মান কী?',
        },
        options: {
          en: ['`"sum"`', '`undefined`', '`"function"`', '`2`'],
          bn: ['`"sum"`', '`undefined`', '`"function"`', '`2`'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Functions in JavaScript are first-class objects and have a `.name` property and `.length` parameter count.',
          bn: 'JavaScript-এ ফাংশন একটি অবজেক্ট, যার `.name` প্রপার্টিতে ফাংশনের নাম সংরক্ষিত থাকে।',
        },
      },
      {
        question: {
          en: 'Can a regular function be passed as an argument into another function?',
          bn: 'একটি সাধারণ ফাংশনকে কি অন্য ফাংশনের আর্গুমেন্ট হিসেবে পাঠানো যায়?',
        },
        options: {
          en: ['Yes, because functions are first-class values in JavaScript', 'No, only arrow functions can be callbacks', 'Only if converted with `JSON.stringify`', 'Only in Node.js'],
          bn: ['হ্যাঁ, কারণ JavaScript-এ ফাংশন হলো first-class value', 'না, শুধু অ্যারো ফাংশন পাঠানো যায়', 'শুধু `JSON.stringify` করে', 'শুধুমাত্র Node.js-এ'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Passing the function reference without parentheses (`process(handler)`) passes the function itself as a value.',
          bn: 'প্যারেন্থেসিস ছাড়া ফাংশনের নাম পাস করলে ফাংশন নিজেই মান হিসেবে অন্য ফাংশনে যায়।',
        },
      },
      {
        question: {
          en: 'Do you put a semicolon after the closing brace `}` of a function declaration?',
          bn: 'Function declaration-এর শেষ `}`-এর পরে কি সেমিকোলন দিতে হয়?',
        },
        options: {
          en: ['No, function declarations do not require a trailing semicolon', 'Yes, it causes a SyntaxError without one', 'Only if there are parameters', 'Only inside objects'],
          bn: ['না, function declaration-এর শেষে সেমিকোলন প্রয়োজন হয় না', 'হ্যাঁ, না দিলে SyntaxError হয়', 'প্যারামিটার থাকলে দিতে হয়', 'শুধুমাত্র অবজেক্টে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Function declarations are statements ending with `}`, whereas function expressions assigned with `const fn = function() {};` end with `;`.',
          bn: 'Function declaration-এ `}`-এর পর সেমিকোলন লাগে না, তবে ভেরিয়েবলে রাখা function expression-এর শেষে সেমিকোলন দেওয়া হয়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'fn-regular-exam-1',
        title: { en: 'Exam 1: Temperature Converter Function', bn: 'পরীক্ষা ১: তাপমাত্রা রূপান্তর ফাংশন' },
        prompt: {
          en: 'Write a regular function declaration `celsiusToFahrenheit(c)` that converts Celsius to Fahrenheit (`(c * 9) / 5 + 32`).',
          bn: 'একটি নিয়মিত function declaration `celsiusToFahrenheit(c)` লিখুন যা সেলসিয়াসকে ফারেনহাইটে (`(c * 9) / 5 + 32`) রূপান্তর করবে।',
        },
        functionName: 'celsiusToFahrenheit',
        starterCode: `function celsiusToFahrenheit(c) {\n  // Convert Celsius to Fahrenheit\n  \n}`,
        hint: {
          en: 'Return `(c * 9) / 5 + 32`.',
          bn: '`(c * 9) / 5 + 32` রিটার্ন করুন।',
        },
        visibleTests: [
          { id: 't1', args: [0], expected: 32 },
          { id: 't2', args: [100], expected: 212 },
        ],
        hiddenTests: [
          { id: 't3', args: [-40], expected: -40 },
        ],
      },
      {
        id: 'fn-regular-exam-2',
        title: { en: 'Exam 2: Reusable Even Checker', bn: 'পরীক্ষা ২: জোড় সংখ্যা যাচাই' },
        prompt: {
          en: 'Write a regular function `countEvens(arr)` that counts how many even integers exist in `arr`.',
          bn: 'একটি ফাংশন `countEvens(arr)` লিখুন যা অ্যারেতে মোট কয়টি জোড় পূর্ণসংখ্যা আছে তা গুনবে।',
        },
        functionName: 'countEvens',
        starterCode: `function countEvens(arr) {\n  // Count how many numbers in arr are even\n  \n}`,
        hint: {
          en: 'Check `n % 2 === 0` while iterating `arr`.',
          bn: 'লুপ চালিয়ে `n % 2 === 0` হলে কাউন্টার বাড়ান।',
        },
        visibleTests: [
          { id: 't1', args: [[1, 2, 4, 5, 6]], expected: 3 },
          { id: 't2', args: [[1, 3, 5]], expected: 0 },
        ],
        hiddenTests: [
          { id: 't3', args: [[0, -2, 8]], expected: 3 },
        ],
      },
    ],
    resources: [
      { title: { en: 'MDN: function declaration', bn: 'MDN: function declaration গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function' },
      { title: { en: 'JavaScript.info: Function expressions vs declarations', bn: 'JavaScript.info: Function ডিক্লারেশন' }, source: 'JavaScript.info', type: 'article', url: 'https://javascript.info/function-expressions' },
      { title: { en: 'YouTube: JavaScript Functions Full Guide', bn: 'YouTube: JavaScript ফাংশন সম্পূর্ণ গাইড' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+function+declaration+hoisting' },
    ],
  },
  'fn-anonymous': {
    extraQuizzes: [
      {
        question: {
          en: 'What defines an anonymous function in JavaScript?',
          bn: 'JavaScript-এ anonymous function-এর বৈশিষ্ট্য কী?',
        },
        options: {
          en: ['A function expression written without a name identifier after `function`', 'A function that cannot take parameters', 'A function hidden from the call stack permanently', 'A function that returns nothing'],
          bn: ['`function` কীওয়ার্ডের পরে কোনো নাম না দিয়ে তৈরি ফাংশন এক্সপ্রেশন', 'যার প্যারামিটার নেওয়া যায় না', 'যা কখনো রান হয় না', 'যা কিছু রিটার্ন করে না'],
        },
        correctIndex: 0,
        explanation: {
          en: 'An anonymous function expression omits the name, e.g. `setTimeout(function () { ... }, 500)`.',
          bn: '`function () {}` এভাবে নাম ছাড়া তৈরি ফাংশন এক্সপ্রেশনই অ্যানোনিমাস ফাংশন।',
        },
      },
      {
        question: {
          en: 'What is an IIFE (`(function () { ... })()`) used for?',
          bn: 'IIFE বা `(function () { ... })()` কী কাজে ব্যবহৃত হয়?',
        },
        options: {
          en: ['Creating a private scope that runs immediately once', 'Repeating a function infinitely', 'Exporting ES modules', 'Sorting numeric arrays'],
          bn: ['সাথে সাথেই একবার চালিয়ে নিজস্ব প্রাইভেট স্কোপ তৈরি করতে', 'অসীম লুপ চালাতে', 'মডিউল এক্সপোর্ট করতে', 'অ্যারে সাজাতে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Immediately Invoked Function Expressions isolate temporary variables so they do not pollute global scope.',
          bn: 'IIFE সাথে সাথে এক্সিকিউট হয়ে লোকাল ভেরিয়েবলগুলোকে গ্লোবাল স্কোপ থেকে আলাদা রাখে।',
        },
      },
      {
        question: {
          en: 'Are anonymous function expressions assigned to `const greet = function () {}` hoisted like declarations?',
          bn: '`const greet = function () {}` এভাবে ভেরিয়েবলে রাখা অ্যানোনিমাস ফাংশন কি উপরে থেকে কল করা যায়?',
        },
        options: {
          en: ['No — calling `greet()` before initialization throws ReferenceError (TDZ)', 'Yes, always', 'Only in Node.js', 'It silently returns `0`'],
          bn: ['না — লাইনটির আগে `greet()` কল করলে ReferenceError দেখাবে', 'হ্যাঁ, সবসময় যায়', 'শুধুমাত্র Node.js-এ', '`0` রিটার্ন করে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Because it is assigned to a `const` variable, it sits in the Temporal Dead Zone until that line executes.',
          bn: '`const` বা `let`-এ রাখা ফাংশন এক্সপ্রেশন TDZ-তে থাকে, তাই আগে কল করলে ReferenceError হয়।',
        },
      },
      {
        question: {
          en: 'When assigning an anonymous function to `const handler = function () {}`, what does `handler.name` become in modern JS?',
          bn: '`const handler = function () {}` লিখলে আধুনিক JS-এ `handler.name` কী হয়?',
        },
        options: {
          en: ['`"handler"` (inferred from the variable name)', '`""` always', '`undefined`', '`"anonymous"`'],
          bn: ['`"handler"` (ভেরিয়েবলের নাম থেকে স্বয়ংক্রিয়ভাবে নেয়)', 'সবসময় `""`', '`undefined`', '`"anonymous"`'],
        },
        correctIndex: 0,
        explanation: {
          en: 'ES6 infers `.name` from the bound variable to make stack traces and debugging easier.',
          bn: 'ES6 থেকে ডিবাগিং সহজ করতে ভেরিয়েবলের নাম থেকেই `.name` নির্ধারিত হয়।',
        },
      },
      {
        question: {
          en: 'Why do developers often pass anonymous callbacks to `arr.filter(...)` or `button.addEventListener(...)`?',
          bn: '`arr.filter(...)` বা `addEventListener`-এ কেন অ্যানোনিমাস কলব্যাক বেশি ব্যবহৃত হয়?',
        },
        options: {
          en: ['When the logic is short and needed in only that single place', 'Because named functions do not work in `filter`', 'To bypass syntax checking', 'To increase memory usage'],
          bn: ['যখন ছোট লজিক শুধু ওই একটি জায়গায়ই দরকার হয়', '`filter`-এ নামযুক্ত ফাংশন চলে না তাই', 'সিনট্যাক্স চেক এড়াতে', 'মেমোরি বাড়াতে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Inline anonymous callbacks keep one-off behavior concise right at the call site.',
          bn: 'একবার ব্যবহারের জন্য ছোট কলব্যাক সরাসরি ভেতরে লিখলে কোড সংক্ষিপ্ত ও পড়া সহজ হয়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'fn-anonymous-exam-1',
        title: { en: 'Exam 1: Anonymous Map Multiplier', bn: 'পরীক্ষা ১: অ্যানোনিমাস ফাংশন দিয়ে গুণ' },
        prompt: {
          en: 'Write `scaleNumbers(nums, factor)` using `.map(function (n) { ... })` with an anonymous function expression to return each number multiplied by `factor`.',
          bn: '`scaleNumbers(nums, factor)` লিখুন যেখানে `.map(function (n) { ... })` অ্যানোনিমাস ফাংশন ব্যবহার করে প্রতিটি সংখ্যাকে `factor` দিয়ে গুণ করবেন।',
        },
        functionName: 'scaleNumbers',
        starterCode: `function scaleNumbers(nums, factor) {\n  return nums.map(function (n) {\n    // Return n multiplied by factor\n    \n  });\n}`,
        hint: {
          en: 'Inside the anonymous callback, return `n * factor`.',
          bn: 'অ্যানোনিমাস ফাংশনের ভেতর `return n * factor;` লিখুন।',
        },
        visibleTests: [
          { id: 't1', args: [[1, 2, 3, 4], 3], expected: [3, 6, 9, 12] },
          { id: 't2', args: [[5, -2], 0], expected: [0, 0] },
        ],
        hiddenTests: [
          { id: 't3', args: [[-2, 4], -1], expected: [2, -4] },
        ],
      },
      {
        id: 'fn-anonymous-exam-2',
        title: { en: 'Exam 2: Filter Long Words via Anonymous Callback', bn: 'পরীক্ষা ২: বড় শব্দ বাছাই' },
        prompt: {
          en: 'Write `keepLongWords(words, minLen)` using `.filter(function(word) { ... })` to return only strings with `word.length >= minLen`.',
          bn: '`keepLongWords(words, minLen)` লিখুন যেখানে `.filter(function(word) { ... })` ব্যবহার করে কমপক্ষে `minLen` দৈর্ঘ্যের শব্দগুলো রিটার্ন করবেন।',
        },
        functionName: 'keepLongWords',
        starterCode: `function keepLongWords(words, minLen) {\n  return words.filter(function (word) {\n    // Return true if word length >= minLen\n    \n  });\n}`,
        hint: {
          en: 'Inside the anonymous callback, return `word.length >= minLen`.',
          bn: 'অ্যানোনিমাস কলব্যাকের ভেতর `return word.length >= minLen;` লিখুন।',
        },
        visibleTests: [
          { id: 't1', args: [['hi', 'code', 'javascript', 'js'], 4], expected: ['code', 'javascript'] },
        ],
        hiddenTests: [
          { id: 't2', args: [['a', 'bb'], 5], expected: [] },
        ],
      },
    ],
    resources: [
      { title: { en: 'MDN: Function expression', bn: 'MDN: Function expression ও অ্যানোনিমাস ফাংশন' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/function' },
      { title: { en: 'JavaScript.info: Callbacks & Function Expressions', bn: 'JavaScript.info: কলব্যাক ও এক্সপ্রেশন' }, source: 'JavaScript.info', type: 'article', url: 'https://javascript.info/function-expressions' },
      { title: { en: 'YouTube: Anonymous Functions & Callbacks in JS', bn: 'YouTube: অ্যানোনিমাস ফাংশন ও কলব্যাক' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+anonymous+functions+callbacks' },
    ],
  },
  'fn-arrow': {
    extraQuizzes: [
      {
        question: {
          en: 'How does an arrow function return an object literal implicitly in one expression?',
          bn: 'অ্যারো ফাংশন দিয়ে এক লাইনে (implicit return) অবজেক্ট লিটারেল রিটার্ন করতে হলে কীভাবে লিখতে হয়?',
        },
        options: {
          en: ['Wrap the object in parentheses: `x => ({ value: x })`', 'Write `x => { value: x }` without parentheses', 'Use `x => [ value: x ]`', 'Arrow functions cannot return objects'],
          bn: ['অবজেক্টটিকে প্রথম বন্ধনীতে ঘিরে: `x => ({ value: x })`', 'বন্ধনী ছাড়া `x => { value: x }`', '`x => [ value: x ]` লিখে', 'অ্যারো ফাংশন অবজেক্ট রিটার্ন করতে পারে না'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Parentheses tell JavaScript `{ ... }` is an object literal rather than a function block.',
          bn: 'প্রথম বন্ধনী দিলে JavaScript বোঝে `{ ... }` একটি অবজেক্ট লিটারেল, ফাংশনের ব্লক নয়।',
        },
      },
      {
        question: {
          en: 'How does `this` behave inside an arrow function compared to a regular function?',
          bn: 'সাধারণ ফাংশনের তুলনায় অ্যারো ফাংশনে `this` কীভাবে কাজ করে?',
        },
        options: {
          en: ['Arrow functions inherit `this` lexically from their enclosing outer scope', 'Arrow functions create their own dynamic `this`', 'Arrow functions always set `this` to `null`', 'Arrow functions forbid variables'],
          bn: ['অ্যারো ফাংশন নিজের `this` তৈরি না করে বাইরের (lexical) স্কোপের `this` ধরে রাখে', 'নিজস্ব ডাইনামিক `this` তৈরি করে', '`this` সবসময় `null` থাকে', 'ভেরিয়েবল ব্যবহার নিষিদ্ধ'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Lexical `this` makes arrow functions ideal for callbacks inside methods, though unsuitable as object methods themselves when dynamic `this` is needed.',
          bn: 'Lexical `this`-এর কারণে কলব্যাক ও টাইমারে অ্যারো ফাংশন দারুণ কাজ করে।',
        },
      },
      {
        question: {
          en: 'When can parentheses around parameters in an arrow function be omitted?',
          bn: 'অ্যারো ফাংশনের প্যারামিটারের চারপাশের `()` কখন বাদ দেওয়া যায়?',
        },
        options: {
          en: ['Only when there is a single simple identifier parameter (e.g., `x => x * 2`)', 'When there are zero parameters', 'When there are two or more parameters', 'Whenever you have a default parameter'],
          bn: ['কেবলমাত্র একটি সাধারণ প্যারামিটার থাকলে (যেমন `x => x * 2`)', 'শূন্যটি প্যারামিটার থাকলে', 'দুই বা ততোধিক থাকলে', 'ডিফল্ট প্যারামিটার থাকলে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Zero parameters `() => ...`, multiple `(a, b) => ...`, and defaults `(a = 1) => ...` all require parentheses.',
          bn: 'শূন্য, একাধিক, অথবা ডিফল্ট প্যারামিটারের ক্ষেত্রে `()` অবশ্যই দিতে হয়; কেবল একটি সাধারণ নামের জন্য বাদ দেওয়া যায়।',
        },
      },
      {
        question: {
          en: 'Can an arrow function be used as a constructor with the `new` keyword?',
          bn: 'অ্যারো ফাংশনকে কি `new` কীওয়ার্ড দিয়ে কনস্ট্রাক্টর হিসেবে ব্যবহার করা যায়?',
        },
        options: {
          en: ['No, calling `new arrowFn()` throws a TypeError', 'Yes, always', 'Only with one parameter', 'Only inside classes'],
          bn: ['না, `new arrowFn()` করলে TypeError হয়', 'হ্যাঁ, সবসময়', 'একটি প্যারামিটার থাকলে', 'শুধুমাত্র ক্লাসের ভেতরে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Arrow functions do not have `[[Construct]]` or a `.prototype` property.',
          bn: 'অ্যারো ফাংশনের নিজস্ব প্রোটোটাইপ বা কনস্ট্রাক্টর ক্ষমতা নেই।',
        },
      },
      {
        question: {
          en: 'What does `const double = n => n * 2; double(7)` return?',
          bn: '`const double = n => n * 2; double(7)` কী রিটার্ন করবে?',
        },
        options: {
          en: ['`14`', '`undefined`', '`7`', '`"n * 2"`'],
          bn: ['`14`', '`undefined`', '`7`', '`"n * 2"`'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Single-expression arrow functions without `{}` implicitly return the evaluated expression.',
          bn: '`{}` ছাড়া এক লাইনের অ্যারো ফাংশন স্বয়ংক্রিয়ভাবে মান রিটার্ন করে, তাই `14` পাওয়া যাবে।',
        },
      },
    ],
    codeExams: [
      {
        id: 'fn-arrow-exam-1',
        title: { en: 'Exam 1: Arrow Doubler & Squares', bn: 'পরীক্ষা ১: অ্যারো ফাংশনে বর্গ অ্যারে' },
        prompt: {
          en: 'Write `squareAll` as an arrow function `const squareAll = (nums) => ...` that returns a new array of each number squared.',
          bn: 'অ্যারো ফাংশন `const squareAll = (nums) => ...` লিখুন যা প্রতিটি সংখ্যার বর্গের নতুন অ্যারে রিটার্ন করবে।',
        },
        functionName: 'squareAll',
        starterCode: `const squareAll = (nums) => {\n  // Use .map with an arrow function\n  \n};`,
        hint: {
          en: 'Return `nums.map((n) => n * n)`.',
          bn: '`return nums.map((n) => n * n);` লিখুন।',
        },
        visibleTests: [
          { id: 't1', args: [[1, 2, 3, 4]], expected: [1, 4, 9, 16] },
        ],
        hiddenTests: [
          { id: 't2', args: [[-3, 0, 5]], expected: [9, 0, 25] },
        ],
      },
      {
        id: 'fn-arrow-exam-2',
        title: { en: 'Exam 2: Implicit Object Return', bn: 'পরীক্ষা ২: অবজেক্ট রিটার্ন করা অ্যারো ফাংশন' },
        prompt: {
          en: 'Write an arrow function `makePoint(x, y)` that returns `{ x, y, sum: x + y }`.',
          bn: 'অ্যারো ফাংশন `makePoint(x, y)` লিখুন যা `{ x, y, sum: x + y }` অবজেক্ট রিটার্ন করবে।',
        },
        functionName: 'makePoint',
        starterCode: `const makePoint = (x, y) => ({\n  // Return x, y, and sum\n  \n});`,
        hint: {
          en: 'Set `x, y, sum: x + y` inside the returned object literal.',
          bn: '`({ x, y, sum: x + y })` রিটার্ন করুন।',
        },
        visibleTests: [
          { id: 't1', args: [3, 4], expected: { x: 3, y: 4, sum: 7 } },
        ],
        hiddenTests: [
          { id: 't2', args: [-2, 10], expected: { x: -2, y: 10, sum: 8 } },
        ],
      },
    ],
    resources: [
      { title: { en: 'MDN: Arrow function expressions', bn: 'MDN: Arrow functions গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions' },
      { title: { en: 'JavaScript.info: Arrow functions revisited', bn: 'JavaScript.info: Arrow ফাংশন' }, source: 'JavaScript.info', type: 'article', url: 'https://javascript.info/arrow-functions-basics' },
      { title: { en: 'YouTube: Arrow Functions & "this" in JS', bn: 'YouTube: Arrow Function ও this টিউটোরিয়াল' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+arrow+functions+explained' },
    ],
  },
  'fn-local-scope': {
    extraQuizzes: [
      {
        question: {
          en: 'What is the scope of variables declared with `let` or `const` inside an `if` or `for` block?',
          bn: '`if` বা `for` ব্লকের ভেতরে `let` বা `const` দিয়ে তৈরি ভেরিয়েবলের স্কোপ কী?',
        },
        options: {
          en: ['Block scope — accessible only inside `{ ... }`', 'Global scope', 'Entire script file', 'Browser storage'],
          bn: ['ব্লক স্কোপ — কেবল ওই `{ ... }` ব্লকের ভেতরেই সীমাবদ্ধ', 'গ্লোবাল স্কোপ', 'সম্পূর্ণ ফাইল জুড়ে', 'ব্রাউজার স্টোরেজ'],
        },
        correctIndex: 0,
        explanation: {
          en: '`let` and `const` are block-scoped, whereas `var` ignores `if`/`for` block boundaries.',
          bn: '`let` এবং `const` ব্লক-স্কোপড, অর্থাৎ `{}` ব্লকের বাইরে থেকে এগুলো পাওয়া যায় না।',
        },
      },
      {
        question: {
          en: 'What is variable shadowing?',
          bn: 'Variable shadowing বলতে কী বোঝায়?',
        },
        options: {
          en: ['An inner scope declares a variable with the same name as an outer variable, hiding the outer one inside that inner block', 'Deleting an outer variable completely', 'Copying a variable to `window`', 'Renumbering array keys'],
          bn: ['ভেতরের স্কোপে বাইরের ভেরিয়েবলের একই নামে নতুন ভেরিয়েবল ডিক্লেয়ার করা, যা ভেতরে বাইরেরটিকে আড়াল করে', 'বাইরের ভেরিয়েবল মুছে ফেলা', '`window`-তে কপি করা', 'অ্যারে ইন্ডেক্স বদলানো'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Shadowing creates an independent inner binding; modifying the inner variable does not modify the outer one.',
          bn: 'ভেতরের ভেরিয়েবল পরিবর্তন করলে বাইরের একই নামের ভেরিয়েবলে কোনো প্রভাব পড়ে না।',
        },
      },
      {
        question: {
          en: 'Do local variables inside a function keep their old values across two separate calls?',
          bn: 'একটি ফাংশনের সাধারণ লোকাল ভেরিয়েবল কি পরের কলেও আগের মান ধরে রাখে?',
        },
        options: {
          en: ['No, each call creates fresh local variables that are cleaned up when the function finishes', 'Yes, they always remember previous values', 'Only numbers persist', 'Only inside `for` loops'],
          bn: ['না, প্রতিবার কল করলে নতুন লোকাল ভেরিয়েবল তৈরি হয় এবং ফাংশন শেষ হলে মুছে যায়', 'হ্যাঁ, সবসময় মনে রাখে', 'শুধুমাত্র সংখ্যা মনে রাখে', 'শুধু লুপের ভেতরে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Unless captured by a closure, a function’s local execution context is recreated fresh on every call.',
          bn: 'Closure না থাকলে প্রতিবার কলের সময় লোকাল স্কোপ নতুনভাবে তৈরি হয় ও কাজ শেষে মেমোরি মুক্ত হয়।',
        },
      },
      {
        question: {
          en: 'Why does `for (let i = 0; i < 3; i++) { setTimeout(() => log(i), 10); }` print `0, 1, 2` instead of `3, 3, 3`?',
          bn: '`for (let i = 0; ...)` ব্যবহার করলে `setTimeout`-এ `3, 3, 3`-এর বদলে `0, 1, 2` প্রিন্ট হয় কেন?',
        },
        options: {
          en: [
            '`let` creates a fresh per-iteration block binding for `i`',
            'Because `setTimeout` rewrites `for` loops',
            'Because `i++` runs backwards',
            'Because `var` is deprecated error',
          ],
          bn: ['`let` প্রতি ইটারেশনের জন্য `i`-এর আলাদা ব্লক বাইন্ডিং তৈরি করে', '`setTimeout` লুপ বদলে দেয়', '`i++` উল্টো দিকে চলে', '`var` নিষিদ্ধ তাই'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Unlike `var` (one shared function-scoped binding), `let` gives each iteration its own scoped copy.',
          bn: '`var`-এ একটিই শেয়ার্ড ভেরিয়েবল থাকে, কিন্তু `let` প্রতিটি ধাপের জন্য আলাদা লোকাল কপি রাখে।',
        },
      },
      {
        question: {
          en: 'What is "lexical scope"?',
          bn: 'Lexical scope কাকে বলে?',
        },
        options: {
          en: ['Scope is determined by where functions and blocks are written in the source code, not where they are called from', 'Scope changes randomly at runtime', 'Scope based on alphabetical order of variables', 'Scope only for JSON strings'],
          bn: ['কোড লেখার অবস্থানের ওপর ভিত্তি করে ভেরিয়েবলের স্কোপ নির্ধারিত হয়, কল করার স্থানের ওপর নয়', 'রানটাইমে র‍্যান্ডমলি ঠিক হয়', 'বর্ণমালার ক্রমে ঠিক হয়', 'শুধু JSON-এর জন্য প্রযোজ্য'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Inner functions can read variables from the scopes that physically surround them in source code.',
          bn: 'কোডে যেখানে ফাংশনটি লেখা হয়েছে তার বাইরের ব্লক ও ফাংশনের ভেরিয়েবলগুলোই সে অ্যাক্সেস করতে পারে।',
        },
      },
    ],
    codeExams: [
      {
        id: 'fn-local-scope-exam-1',
        title: { en: 'Exam 1: Safe Shadowing Test', bn: 'পরীক্ষা ১: লোকাল ও বাইরের স্কোপ' },
        prompt: {
          en: 'Write `computeWithLocalDiscount(price)` that keeps an outer `let result = price;`, checks inside an `if (price >= 100)` block using a local `const discount = 15`, updates `result = price - discount`, and returns `result`.',
          bn: '`computeWithLocalDiscount(price)` লিখুন যেখানে `price >= 100` হলে ব্লকের ভেতরে লোকাল `discount = 15` বিয়োগ করে `result` রিটার্ন করবে।',
        },
        functionName: 'computeWithLocalDiscount',
        starterCode: `function computeWithLocalDiscount(price) {\n  let result = price;\n  if (price >= 100) {\n    // Declare local const discount = 15 and update result\n    \n  }\n  return result;\n}`,
        hint: {
          en: 'Inside the `if` block write `const discount = 15; result = price - discount;`.',
          bn: '`if`-এর ভেতর `const discount = 15; result = price - discount;` লিখুন।',
        },
        visibleTests: [
          { id: 't1', args: [120], expected: 105 },
          { id: 't2', args: [80], expected: 80 },
        ],
        hiddenTests: [
          { id: 't3', args: [100], expected: 85 },
        ],
      },
      {
        id: 'fn-local-scope-exam-2',
        title: { en: 'Exam 2: Independent Helper Scope', bn: 'পরীক্ষা ২: ফাংশন স্কোপ আইসোলেশন' },
        prompt: {
          en: 'Write `sumSquaresUpTo(n)` that defines a local helper `square(x)` inside `sumSquaresUpTo` and returns the sum `1^2 + 2^2 + ... + n^2` (`0` if `n <= 0`).',
          bn: '`sumSquaresUpTo(n)`-এর ভেতরে একটি লোকাল `square(x)` হেল্পার ফাংশন লিখে `1` থেকে `n` পর্যন্ত বর্গের যোগফল রিটার্ন করুন।',
        },
        functionName: 'sumSquaresUpTo',
        starterCode: `function sumSquaresUpTo(n) {\n  function square(x) {\n    return x * x;\n  }\n  // Loop from 1 to n and sum square(i)\n  \n}`,
        hint: {
          en: 'Initialize `let total = 0;`, loop `i = 1..n`, add `square(i)`, and return `total`.',
          bn: '`let total = 0;` নিয়ে `1` থেকে `n` লুপে `total += square(i);` করে রিটার্ন করুন।',
        },
        visibleTests: [
          { id: 't1', args: [3], expected: 14 },
          { id: 't2', args: [0], expected: 0 },
        ],
        hiddenTests: [
          { id: 't3', args: [5], expected: 55 },
        ],
      },
    ],
    resources: [
      { title: { en: 'MDN: Scope glossary & closures', bn: 'MDN: Scope ও ব্লক স্কোপ গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Glossary/Scope' },
      { title: { en: 'JavaScript.info: Variable scope & closure', bn: 'JavaScript.info: ভেরিয়েবল স্কোপ' }, source: 'JavaScript.info', type: 'article', url: 'https://javascript.info/closure' },
      { title: { en: 'YouTube: Local vs Block vs Lexical Scope in JS', bn: 'YouTube: JS লোকাল ও ব্লক স্কোপ' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+local+scope+block+scope' },
    ],
  },
  'fn-global-scope': {
    extraQuizzes: [
      {
        question: {
          en: 'What is the global object called consistently across browsers, Node.js, and Web Workers?',
          bn: 'ব্রাউজার, Node.js ও Web Worker সব পরিবেশে গ্লোবাল অবজেক্টকে একভাবে কী নামে পাওয়া যায়?',
        },
        options: {
          en: ['`globalThis`', '`window`', '`process`', '`document`'],
          bn: ['`globalThis`', '`window`', '`process`', '`document`'],
        },
        correctIndex: 0,
        explanation: {
          en: 'ES2020 standardized `globalThis` across every JavaScript runtime environment.',
          bn: 'ES2020 থেকে `globalThis` ব্রাউজার ও Node.js সব পরিবেশেই কাজ করে।',
        },
      },
      {
        question: {
          en: 'What dangerous bug happens if you assign `total = 10` inside a function in non-strict mode without `let`/`const`?',
          bn: 'Non-strict mode-এ `let`/`const` ছাড়া ফাংশনের ভেতর `total = 10` লিখলে কী সমস্যা হয়?',
        },
        options: {
          en: ['It accidentally creates or overwrites a global variable', 'It throws a compile error', 'It freezes the browser tab', 'It creates a `const` variable'],
          bn: ['ভুলবশত একটি গ্লোবাল ভেরিয়েবল তৈরি বা ওভাররাইট হয়ে যায়', 'কম্পাইল এরর দেয়', 'ট্যাব ফ্রিজ হয়ে যায়', '`const` তৈরি হয়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Always enable strict mode (`"use strict"` or ES modules) so undeclared assignments throw ReferenceError.',
          bn: 'ES মডিউল বা `"use strict"` ব্যবহার করলে ডিক্লেয়ার ছাড়া অ্যাসাইনমেন্টে তাৎক্ষণিক এরর ধরা পড়ে।',
        },
      },
      {
        question: {
          en: 'How do ES Modules (`import`/`export`) reduce global scope pollution?',
          bn: 'ES Modules (`import`/`export`) কীভাবে গ্লোবাল স্কোপ দূষণ কমায়?',
        },
        options: {
          en: ['Top-level variables inside a module stay private to that module unless explicitly exported', 'Modules forbid all functions', 'Modules rename every variable automatically', 'Modules delete `Math` and `Array`'],
          bn: ['মডিউলের ভেতরের ভেরিয়েবল `export` না করলে বাইরে থেকে অ্যাক্সেস করা যায় না', 'মডিউলে ফাংশন লেখা যায় না', 'সব নাম বদলে দেয়', '`Math` মুছে দেয়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Each ES module has its own module scope instead of dumping top-level variables onto `window`.',
          bn: 'প্রতিটি ES মডিউলের নিজস্ব স্কোপ থাকে, ফলে অপ্রয়োজনীয় গ্লোবাল ভেরিয়েবল তৈরি হয় না।',
        },
      },
      {
        question: {
          en: 'When IS top-level/module-level declaration good practice?',
          bn: 'টপ-লেভেল বা মডিউল লেভেলে ভেরিয়েবল রাখা কখন ভালো অভ্যাস?',
        },
        options: {
          en: ['For immutable configuration constants like `const MAX_RETRIES = 3;`', 'For temporary loop counters `i`', 'For storing every user input without parameters', 'Instead of passing arguments'],
          bn: ['`const MAX_RETRIES = 3;` এর মতো অপরিবর্তনীয় কনফিগারেশন ধ্রুবকের জন্য', 'লুপের কাউন্টার `i` রাখার জন্য', 'আর্গুমেন্টের বদলে সব ডাটা রাখতে', 'প্রতিটি ফাংশনের সাময়িক মান রাখতে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Immutable `const` configuration constants are safe and clear, whereas shared mutable globals create hidden dependencies.',
          bn: 'অপরিবর্তনীয় `const` ধ্রুবক নিরাপদ, কিন্তু পরিবর্তনশীল গ্লোবাল স্টেট অপ্রত্যাশিত বাগ তৈরি করে।',
        },
      },
      {
        question: {
          en: 'What does declaring a top-level `const x = 5` do on `window` in a browser script vs `var y = 5`?',
          bn: 'ব্রাউজার স্ক্রিপ্টে টপ-লেভেল `const x = 5` বনাম `var y = 5`-এর পার্থক্য কী?',
        },
        options: {
          en: ['`var y` becomes `window.y`, while `const x` does NOT attach to `window`', 'Both attach to `window`', 'Neither is accessible in functions', '`const x` deletes `window.y`'],
          bn: ['`var y` `window.y` প্রপার্টি তৈরি করে, কিন্তু `const x` `window`-তে যুক্ত হয় না', 'দুটোই `window`-তে যুক্ত হয়', 'কোনোটাই ফাংশন থেকে পাওয়া যায় না', '`const x` সব মুছে দেয়'],
        },
        correctIndex: 0,
        explanation: {
          en: '`let` and `const` stay in the script lexical environment without polluting the `window` object.',
          bn: '`let` ও `const` `window` অবজেক্টকে ভারী বা দূষিত করে না।',
        },
      },
    ],
    codeExams: [
      {
        id: 'fn-global-scope-exam-1',
        title: { en: 'Exam 1: Read-Only Config Constant & Pure Function', bn: 'পরীক্ষা ১: অপরিবর্তনীয় ধ্রুবক ও পিওর ফাংশন' },
        prompt: {
          en: 'Declare `const TAX_RATE = 0.05;` outside and write a pure function `withTax(amount)` that returns `Number((amount * (1 + TAX_RATE)).toFixed(2))` without mutating any shared state.',
          bn: 'বাইরে `const TAX_RATE = 0.05;` রেখে `withTax(amount)` পিওর ফাংশন লিখুন যা `Number((amount * (1 + TAX_RATE)).toFixed(2))` রিটার্ন করবে।',
        },
        functionName: 'withTax',
        starterCode: `const TAX_RATE = 0.05;\n\nfunction withTax(amount) {\n  // Use TAX_RATE without mutating globals\n  \n}`,
        hint: {
          en: 'Return `Number((amount * (1 + TAX_RATE)).toFixed(2))`.',
          bn: '`return Number((amount * (1 + TAX_RATE)).toFixed(2));` লিখুন।',
        },
        visibleTests: [
          { id: 't1', args: [100], expected: 105 },
          { id: 't2', args: [200], expected: 210 },
        ],
        hiddenTests: [
          { id: 't3', args: [50], expected: 52.5 },
        ],
      },
      {
        id: 'fn-global-scope-exam-2',
        title: { en: 'Exam 2: Replace Global Mutation with Pure Return', bn: 'পরীক্ষা ২: গ্লোবাল ছাড়া কাউন্ট আপডেট' },
        prompt: {
          en: 'Write a pure function `incrementBy(state, step = 1)` that takes `{ count }` and returns a NEW object `{ count: state.count + step }` without mutating `state`.',
          bn: '`incrementBy(state, step = 1)` লিখুন যা মূল `state` পরিবর্তন না করে নতুন `{ count: state.count + step }` অবজেক্ট রিটার্ন করবে।',
        },
        functionName: 'incrementBy',
        starterCode: `function incrementBy(state, step = 1) {\n  // Return a new object without mutating state\n  \n}`,
        hint: {
          en: 'Return `{ count: state.count + step }`.',
          bn: '`return { count: state.count + step };` লিখুন।',
        },
        visibleTests: [
          { id: 't1', args: [{ count: 5 }, 2], expected: { count: 7 } },
          { id: 't2', args: [{ count: 0 }], expected: { count: 1 } },
        ],
        hiddenTests: [
          { id: 't3', args: [{ count: 10 }, -3], expected: { count: 7 } },
        ],
      },
    ],
    resources: [
      { title: { en: 'MDN: globalThis', bn: 'MDN: globalThis গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/globalThis' },
      { title: { en: 'Google Search: Why avoid global variables in JS', bn: 'Google: গ্লোবাল ভেরিয়েবল কেন এড়ানো উচিত' }, source: 'Google Search', type: 'article', url: 'https://www.google.com/search?q=why+avoid+global+variables+javascript' },
      { title: { en: 'YouTube: Global Scope vs Module Scope in JS', bn: 'YouTube: গ্লোবাল ও মডিউল স্কোপ' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+global+scope+best+practices' },
    ],
  },
  'fn-recursive-call': {
    extraQuizzes: [
      {
        question: {
          en: 'What data structure does JavaScript use behind the scenes to track active recursive calls?',
          bn: 'রিকার্সিভ ফাংশন কলগুলো ট্র্যাক করতে JavaScript পেছনে কোন ডেটা স্ট্রাকচার ব্যবহার করে?',
        },
        options: {
          en: ['The Call Stack (LIFO)', 'A hash table only', 'LocalStorage', 'A FIFO network queue'],
          bn: ['Call Stack (LIFO)', 'শুধুমাত্র হ্যাশ টেবিল', 'LocalStorage', 'নেটওয়ার্ক কিউ'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Each recursive call pushes a new stack frame onto the Call Stack until a base case returns.',
          bn: 'প্রতিটি রিকার্সিভ কল Call Stack-এ নতুন ফ্রেম যোগ করে এবং বেস কেস পৌঁছালে একে একে পপ হয়।',
        },
      },
      {
        question: {
          en: 'Roughly how deep can a JavaScript call stack grow before throwing `RangeError: Maximum call stack size exceeded`?',
          bn: 'Call stack কতটুকু গভীরে গেলে `Maximum call stack size exceeded` এরর আসে?',
        },
        options: {
          en: ['Around 10,000+ nested frames (engine dependent)', 'Exactly 5 calls', 'Exactly 100 calls', 'Unlimited; JavaScript never overflows'],
          bn: ['প্রায় ১০,০০০+ নেস্টেড কল (ইঞ্জিনের ওপর নির্ভরশীল)', 'ঠিক ৫ বার', 'ঠিক ১০০ বার', 'কখনো ওভারফ্লো হয় না'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Every call consumes stack memory; overly deep recursion (~10k+ frames) causes a stack overflow.',
          bn: 'প্রতিটি ফ্রেম মেমোরি নেয়, তাই ~১০ হাজারের বেশি গভীর রিকার্সন হলে স্ট্যাক ওভারফ্লো হয়।',
        },
      },
      {
        question: {
          en: 'In what order do recursive calls finish returning?',
          bn: 'রিকার্সিভ কলগুলো কোন ক্রমে শেষ হয়ে রিটার্ন করে?',
        },
        options: {
          en: ['Last-In, First-Out — deepest call finishes first and unwinds outward', 'First-In, First-Out', 'All finish simultaneously', 'Randomly'],
          bn: ['সবচেয়ে গভীর কলটি আগে শেষ হয় এবং উল্টো দিকে ফিরে আসে (LIFO)', 'প্রথমটি আগে শেষ হয়', 'সব একসাথে শেষ হয়', 'যেকোনো ক্রমে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Just like stacked plates, the innermost recursive call resolves before outer callers can resume.',
          bn: 'স্ট্যাকের নিয়ম অনুযায়ী সবচেয়ে ভেতরের কল আগে ফলাফল ফিরিয়ে দেয়, তারপর উপরের কলগুলো সমাধান হয়।',
        },
      },
      {
        question: {
          en: 'Can a recursive function call itself by another name or through mutual recursion (`a` calls `b`, `b` calls `a`)?',
          bn: 'দুটি ফাংশন কি একে অপরকে (mutual recursion) কল করে রিকার্সন তৈরি করতে পারে?',
        },
        options: {
          en: ['Yes, that is called indirect or mutual recursion', 'No, SyntaxError occurs', 'Only for arrays', 'Only with `class`'],
          bn: ['হ্যাঁ, একে indirect বা mutual recursion বলে', 'না, SyntaxError হয়', 'শুধুমাত্র অ্যারেতে', 'শুধুমাত্র ক্লাসে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Direct recursion calls itself; mutual recursion happens when two functions call each other toward a base case.',
          bn: 'নিজেকে সরাসরি কল করা যেমন রিকার্সন, দুটি ফাংশন একে অপরকে কল করাও রিকার্সনের একটি ধরন।',
        },
      },
      {
        question: {
          en: 'Which type of problems naturally fit recursive calls best?',
          bn: 'কোন ধরনের সমস্যায় রিকার্সন সবচেয়ে স্বাভাবিকভাবে মানানসই?',
        },
        options: {
          en: ['Tree/nested structures, factorials, divide-and-conquer', 'Adding two fixed numbers once', 'Reading `console.log("hi")` once', 'Declaring constants'],
          bn: ['ট্রি/নেস্টেড ডেটা, ফ্যাক্টোরিয়াল, এবং divide-and-conquer সমস্যা', 'দুটি স্থির সংখ্যা একবার যোগ করা', 'একবার টেক্সট প্রিন্ট করা', 'ধ্রুবক ডিক্লেয়ার করা'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Self-similar subproblems like nested JSON/folders or trees are cleanest with recursion.',
          bn: 'নেস্টেড ফোল্ডার, ট্রি বা নিজস্ব ছোট সংস্করণে ভাগ করা যায় এমন সমস্যায় রিকার্সন সবচেয়ে কার্যকর।',
        },
      },
    ],
    codeExams: [
      {
        id: 'fn-recursive-call-exam-1',
        title: { en: 'Exam 1: Recursive Countdown Array', bn: 'পরীক্ষা ১: রিকার্সিভ কাউন্টডাউন অ্যারে' },
        prompt: {
          en: 'Write a recursive function `countdown(n)` that returns an array from `n` down to `1` (return `[]` when `n <= 0`).',
          bn: 'রিকার্সিভ ফাংশন `countdown(n)` লিখুন যা `n` থেকে `1` পর্যন্ত সংখ্যার অ্যারে রিটার্ন করবে (`n <= 0` হলে `[]`)।',
        },
        functionName: 'countdown',
        starterCode: `function countdown(n) {\n  // Base case + recursive call\n  \n}`,
        hint: {
          en: 'If `n <= 0` return `[]`; else return `[n, ...countdown(n - 1)]`.',
          bn: '`if (n <= 0) return [];` এবং তারপর `return [n, ...countdown(n - 1)];` ব্যবহার করুন।',
        },
        visibleTests: [
          { id: 't1', args: [4], expected: [4, 3, 2, 1] },
          { id: 't2', args: [0], expected: [] },
        ],
        hiddenTests: [
          { id: 't3', args: [1], expected: [1] },
        ],
      },
      {
        id: 'fn-recursive-call-exam-2',
        title: { en: 'Exam 2: Recursive Array Sum', bn: 'পরীক্ষা ২: রিকার্সিভ অ্যারে যোগফল' },
        prompt: {
          en: 'Write a recursive function `sumRecursive(nums, index = 0)` that returns the sum of all numbers in `nums`.',
          bn: 'রিকার্সিভ ফাংশন `sumRecursive(nums, index = 0)` লিখুন যা অ্যারের সব সংখ্যার যোগফল বের করবে।',
        },
        functionName: 'sumRecursive',
        starterCode: `function sumRecursive(nums, index = 0) {\n  // Stop when index >= nums.length\n  \n}`,
        hint: {
          en: 'Return `0` when `index >= nums.length`, otherwise `nums[index] + sumRecursive(nums, index + 1)`.',
          bn: '`index >= nums.length` হলে `0`, নাহলে `nums[index] + sumRecursive(nums, index + 1)`।',
        },
        visibleTests: [
          { id: 't1', args: [[2, 5, 3]], expected: 10 },
          { id: 't2', args: [[]], expected: 0 },
        ],
        hiddenTests: [
          { id: 't3', args: [[-4, 10, 4]], expected: 10 },
        ],
      },
    ],
    resources: [
      { title: { en: 'MDN: Recursion glossary', bn: 'MDN: Recursion পরিচিতি' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Glossary/Recursion' },
      { title: { en: 'JavaScript.info: Recursion and stack', bn: 'JavaScript.info: রিকার্সন ও কল স্ট্যাক' }, source: 'JavaScript.info', type: 'article', url: 'https://javascript.info/recursion' },
      { title: { en: 'YouTube: Recursion & Call Stack Visualized', bn: 'YouTube: রিকার্সন ও কল স্ট্যাক ভিজ্যুয়ালাইজেশন' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+recursion+call+stack+visualized' },
    ],
  },
  'fn-base-condition': {
    extraQuizzes: [
      {
        question: {
          en: 'Where should the base condition usually be placed inside a recursive function?',
          bn: 'রিকার্সিভ ফাংশনে বেস কন্ডিশন সাধারণত কোথায় লেখা উচিত?',
        },
        options: {
          en: ['At the top, BEFORE the recursive self-call', 'After the recursive self-call', 'Outside the function', 'Inside `finally` only'],
          bn: ['একদম শুরুতে, রিকার্সিভ কলের আগে', 'রিকার্সিভ কলের পরে', 'ফাংশনের বাইরে', 'শুধু `finally` ব্লকে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Checking the base case first guarantees termination before making another stack call.',
          bn: 'শুরুতেই বেস কন্ডিশন চেক করলে থামার শর্ত পূরণ হওয়া মাত্র রিকার্সন নিরাপদে থেমে যায়।',
        },
      },
      {
        question: {
          en: 'What happens if `factorial(n)` writes `if (n === 0) return 1;` and is accidentally called with `-1`?',
          bn: '`factorial(n)`-এ বেস কন্ডিশন `n === 0` হলে এবং `-1` পাঠানো হলে কী ঘটবে?',
        },
        options: {
          en: ['Infinite recursion (`-1, -2, -3...`) causing a stack overflow', 'It returns `1` immediately', 'It converts `-1` to `1`', 'It returns `0`'],
          bn: ['অসীম রিকার্সনে পড়ে (`-1, -2, -3...`) স্ট্যাক ওভারফ্লো হবে', '`1` রিটার্ন করবে', '`-1` কে `1` বানাবে', '`0` রিটার্ন করবে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Writing `if (n <= 0) return 1;` is safer because it catches negative inputs instead of skipping past `0`.',
          bn: '`n === 0`-এর বদলে `n <= 0` লিখলে নেগেটিভ মান এলেও ফাংশনটি অসীম লুপে পড়বে না।',
        },
      },
      {
        question: {
          en: 'Can a recursive function have more than one base condition?',
          bn: 'একটি রিকার্সিভ ফাংশনে কি একাধিক বেস কন্ডিশন থাকতে পারে?',
        },
        options: {
          en: ['Yes — e.g. Fibonacci (`n === 0` and `n === 1`) or binary search (`low > high` and `mid === target`)', 'No, only one `if` is allowed', 'Only in switch statements', 'Never in JavaScript'],
          bn: ['হ্যাঁ — যেমন Fibonacci (`n === 0` ও `n === 1`) বা Binary Search-এ একাধিক থাকে', 'না, মাত্র একটিই থাকা সম্ভব', 'শুধু switch-এ', 'JavaScript-এ সম্ভব নয়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Multiple base cases cleanly handle multiple stopping conditions such as empty input or exact match.',
          bn: 'ফাঁকা ইনপুট বা সরাসরি ম্যাচ ইত্যাদি ভিন্ন থামার অবস্থার জন্য একাধিক বেস কন্ডিশন লেখা স্বাভাবিক।',
        },
      },
      {
        question: {
          en: 'For counting digits of a positive number `n`, what is a valid base condition?',
          bn: 'একটি ধনাত্মক সংখ্যার অঙ্ক গোনার রিকার্সিভ ফাংশনে সঠিক বেস কন্ডিশন কোনটি?',
        },
        options: {
          en: ['`if (n < 10) return 1;`', '`if (n > 10) return 0;`', '`if (n === 100) return 1;`', 'No base condition needed'],
          bn: ['`if (n < 10) return 1;`', '`if (n > 10) return 0;`', '`if (n === 100) return 1;`', 'কোনো বেস কন্ডিশন লাগে না'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Any single-digit non-negative number (`n < 10`) has exactly 1 digit, terminating recursion.',
          bn: '`n < 10` মানেই সংখ্যাটিতে ১টি মাত্র অঙ্ক বাকি আছে, যা থামার সঠিক শর্ত।',
        },
      },
      {
        question: {
          en: 'In `sumNested(item)`, what is the base condition when flattening nested arrays of numbers?',
          bn: 'নেস্টেড অ্যারের সব সংখ্যা যোগ করার `sumNested(item)`-এ বেস কন্ডিশন কী হবে?',
        },
        options: {
          en: ['When `!Array.isArray(item)`, return `typeof item === "number" ? item : 0`', 'When `item.length > 0`', 'When `item` is an Array', 'Loop forever'],
          bn: ['`!Array.isArray(item)` হলে অর্থাৎ উপাদানটি অ্যারে না হয়ে সংখ্যা হলে সরাসরি সংখ্যাটি রিটার্ন করা', '`item.length > 0` হলে', '`item` অ্যারে হলে', 'অসীম লুপ চালানো'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Non-array leaf numbers terminate recursion; array branches recurse into children.',
          bn: 'উপাদানটি আর অ্যারে না হয়ে সংখ্যায় পৌঁছালেই রিকার্সন থেমে মান ফেরত দেয়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'fn-base-condition-exam-1',
        title: { en: 'Exam 1: Defensive Factorial Base Case', bn: 'পরীক্ষা ১: নিরাপদ ফ্যাক্টোরিয়াল বেস কেস' },
        prompt: {
          en: 'Write `safeFactorial(n)` using recursion with a defensive base case `if (n <= 1) return 1;` so both `0`, `1`, and negative numbers safely terminate.',
          bn: '`safeFactorial(n)` রিকার্সিভ ফাংশন লিখুন যেখানে `if (n <= 1) return 1;` বেস কন্ডিশন থাকবে।',
        },
        functionName: 'safeFactorial',
        starterCode: `function safeFactorial(n) {\n  // Defensive base case for n <= 1\n  \n}`,
        hint: {
          en: 'Check `if (n <= 1) return 1;` then `return n * safeFactorial(n - 1);`.',
          bn: '`if (n <= 1) return 1;` এবং শেষে `return n * safeFactorial(n - 1);` লিখুন।',
        },
        visibleTests: [
          { id: 't1', args: [5], expected: 120 },
          { id: 't2', args: [0], expected: 1 },
          { id: 't3', args: [-3], expected: 1 },
        ],
        hiddenTests: [
          { id: 't4', args: [6], expected: 720 },
        ],
      },
      {
        id: 'fn-base-condition-exam-2',
        title: { en: 'Exam 2: Recursive Nested Array Sum', bn: 'পরীক্ষা ২: নেস্টেড অ্যারের যোগফল' },
        prompt: {
          en: 'Write `sumDeep(val)` that recursively sums all numbers inside arbitrarily nested arrays (base case: when `typeof val === "number"` return `val`).',
          bn: '`sumDeep(val)` লিখুন যা নেস্টেড অ্যারের ভেতরের সব সংখ্যার যোগফল বের করবে।',
        },
        functionName: 'sumDeep',
        starterCode: `function sumDeep(val) {\n  // Base case: single number\n  // Recursive case: sum elements of array\n  \n}`,
        hint: {
          en: 'If `typeof val === "number"` return `val`. If `Array.isArray(val)` sum `sumDeep(el)` for each element.',
          bn: '`typeof val === "number"` হলে `val`, আর অ্যারে হলে প্রতিটি উপাদানে `sumDeep` কল করে যোগ করুন।',
        },
        visibleTests: [
          { id: 't1', args: [[1, [2, [3, 4]], 5]], expected: 15 },
          { id: 't2', args: [[]], expected: 0 },
        ],
        hiddenTests: [
          { id: 't3', args: [[[[-2]], 10]], expected: 8 },
        ],
      },
    ],
    resources: [
      { title: { en: 'JavaScript.info: Base & recursive step', bn: 'JavaScript.info: বেস কেস ও রিকার্সন' }, source: 'JavaScript.info', type: 'article', url: 'https://javascript.info/recursion' },
      { title: { en: 'Google Search: Recursion Base Case JavaScript', bn: 'Google: Recursion Base Case উদাহরণ' }, source: 'Google Search', type: 'article', url: 'https://www.google.com/search?q=javascript+recursion+base+case+examples' },
      { title: { en: 'YouTube: Writing Base Cases in Recursion', bn: 'YouTube: রিকার্সনে বেস কন্ডিশন লেখার নিয়ম' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=recursion+base+case+javascript+tutorial' },
    ],
  },
  'fn-recursive-case': {
    extraQuizzes: [
      {
        question: {
          en: 'Why does `power(base, exp - 1)` work as the recursive step for `base^exp`?',
          bn: '`base^exp` নির্ণয়ে `power(base, exp - 1)` কীভাবে রিকার্সিভ ধাপ হিসেবে কাজ করে?',
        },
        options: {
          en: ['It shrinks `exp` by 1 each call so `exp` steadily approaches the base case `0`', 'It multiplies `exp` by 2', 'It replaces `base` with `0`', 'It skips the base case'],
          bn: ['প্রতি ধাপে `exp` ১ করে কমে বেস কেস `0`-এর দিকে এগোয়', '`exp` কে ২ দিয়ে গুণ করে', '`base` কে `0` বানায়', 'বেস কেস এড়িয়ে যায়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Every recursive call must make measurable progress toward the base condition.',
          bn: 'প্রতিটি রিকার্সিভ কলের মাধ্যমে ইনপুট ছোট হয়ে বেস কন্ডিশনের দিকে এগোতে হয়।',
        },
      },
      {
        question: {
          en: 'For reversing a string `"abc"` recursively, what recursive step brings it closer to `""`?',
          bn: 'রিকার্সন দিয়ে `"abc"` স্ট্রিং উল্টাতে ইনপুটকে কীভাবে ছোট করা হয়?',
        },
        options: {
          en: ['`reverse(str.slice(1)) + str[0]`', '`reverse(str) + str`', '`str.slice(0)`', '`reverse(str + "a")`'],
          bn: ['`reverse(str.slice(1)) + str[0]`', '`reverse(str) + str`', '`str.slice(0)`', '`reverse(str + "a")`'],
        },
        correctIndex: 0,
        explanation: {
          en: '`str.slice(1)` drops the first character so each call handles a 1-character shorter string.',
          bn: '`str.slice(1)` প্রথম অক্ষর বাদ দেয়, ফলে প্রতি ধাপে স্ট্রিং ছোট হয়ে খালি স্ট্রিংয়ে পৌঁছায়।',
        },
      },
      {
        question: {
          en: 'What happens if your recursive case passes `f(n)` instead of `f(n - 1)`?',
          bn: 'রিকার্সিভ কেসে `f(n - 1)`-এর বদলে ভুলে `f(n)` পাঠালে কী হবে?',
        },
        options: {
          en: ['Infinite recursion because the argument never moves toward the base case', 'It finishes faster', 'JavaScript auto-decrements `n`', 'It prints `true`'],
          bn: ['ইনপুট না কমায় অসীম রিকার্সন হয়ে স্ট্যাক ওভারফ্লো হবে', 'দ্রুত শেষ হবে', 'JavaScript নিজেই `n` কমাবে', '`true` প্রিন্ট হবে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Calling `f(n)` with unchanged state repeats identically until stack overflow.',
          bn: 'একই `n` বারবার পাস করলে বেস কেসে কখনোই পৌঁছাবে না এবং প্রোগ্রাম ক্র্যাশ করবে।',
        },
      },
      {
        question: {
          en: 'How does recursive `binarySearch(arr, target, low, high)` shrink the problem each step?',
          bn: 'রিকার্সিভ `binarySearch`-এ প্রতিটি ধাপে সমস্যা কীভাবে ছোট হয়?',
        },
        options: {
          en: ['It halves the `[low, high]` search range based on comparing `arr[mid]` with `target`', 'It copies the entire array twice', 'It deletes half the elements permanently', 'It checks only index 0'],
          bn: ['`arr[mid]`-এর সাথে তুলনা করে `[low, high]` রেঞ্জ অর্ধেক করে দেয়', 'অ্যারে দুবার কপি করে', 'অ্যারের অর্ধেক মুছে দেয়', 'শুধু ইন্ডেক্স ০ দেখে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Halving `[low, high]` guarantees termination in `O(log n)` steps.',
          bn: 'প্রতি ধাপে সার্চ রেঞ্জ অর্ধেক হওয়ায় দ্রুত বেস কেসে পৌঁছায়।',
        },
      },
      {
        question: {
          en: 'What must you remember to do with the return value of the recursive call in `n * factorial(n - 1)`?',
          bn: '`n * factorial(n - 1)` লেখার সময় রিকার্সিভ কলের রিটার্ন ভ্যালু নিয়ে কী করতে হয়?',
        },
        options: {
          en: ['Combine and `return` it — omitting `return` drops the result and returns `undefined`', 'Ignore the return value', 'Store it in a string only', 'Run `delete` on it'],
          bn: ['অবশ্যই `return` বা সমন্বয় করতে হয় — `return` বাদ দিলে ফাংশন `undefined` দেবে', 'উপেক্ষা করতে হয়', 'শুধু স্ট্রিংয়ে রাখতে হয়', '`delete` করতে হয়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'A classic beginner bug is calling `fn(n - 1)` without writing `return` in front of the combined expression.',
          bn: 'রিকার্সিভ কলের সামনে `return` না লিখলে ওপরের ধাপে `undefined` ফেরত আসে।',
        },
      },
    ],
    codeExams: [
      {
        id: 'fn-recursive-case-exam-1',
        title: { en: 'Exam 1: Recursive Power Function', bn: 'পরীক্ষা ১: রিকার্সিভ পাওয়ার ফাংশন' },
        prompt: {
          en: 'Write a recursive function `power(base, exp)` for non-negative integer `exp` where `exp === 0` returns `1` and recursive step returns `base * power(base, exp - 1)`.',
          bn: '`power(base, exp)` রিকার্সিভ ফাংশন লিখুন যেখানে `exp === 0` হলে `1` এবং অন্যথায় `base * power(base, exp - 1)` রিটার্ন করবে।',
        },
        functionName: 'power',
        starterCode: `function power(base, exp) {\n  // Base case + recursive reduction of exp\n  \n}`,
        hint: {
          en: '`if (exp <= 0) return 1; return base * power(base, exp - 1);`',
          bn: '`if (exp <= 0) return 1; return base * power(base, exp - 1);`',
        },
        visibleTests: [
          { id: 't1', args: [2, 5], expected: 32 },
          { id: 't2', args: [7, 0], expected: 1 },
        ],
        hiddenTests: [
          { id: 't3', args: [3, 4], expected: 81 },
        ],
      },
      {
        id: 'fn-recursive-case-exam-2',
        title: { en: 'Exam 2: Recursive String Reversal', bn: 'পরীক্ষা ২: রিকার্সিভ স্ট্রিং উল্টানো' },
        prompt: {
          en: 'Write a recursive function `reverseText(str)` that reverses a string without `.reverse()` or loops.',
          bn: 'লুপ বা `.reverse()` ছাড়াই রিকার্সন দিয়ে `reverseText(str)` লিখুন যা স্ট্রিংটি উল্টে রিটার্ন করবে।',
        },
        functionName: 'reverseText',
        starterCode: `function reverseText(str) {\n  // Base case: str.length <= 1\n  \n}`,
        hint: {
          en: 'If `str.length <= 1` return `str`; otherwise return `reverseText(str.slice(1)) + str[0]`.',
          bn: '`if (str.length <= 1) return str; return reverseText(str.slice(1)) + str[0];`',
        },
        visibleTests: [
          { id: 't1', args: ['hello'], expected: 'olleh' },
          { id: 't2', args: [''], expected: '' },
        ],
        hiddenTests: [
          { id: 't3', args: ['JS'], expected: 'SJ' },
        ],
      },
    ],
    resources: [
      { title: { en: 'JavaScript.info: Recursive traversals', bn: 'JavaScript.info: রিকার্সিভ ট্রাভার্সাল' }, source: 'JavaScript.info', type: 'article', url: 'https://javascript.info/recursion#recursive-traversals' },
      { title: { en: 'Google Search: Recursive Step Design JavaScript', bn: 'Google: রিকার্সিভ কেস ডিজাইন' }, source: 'Google Search', type: 'article', url: 'https://www.google.com/search?q=javascript+recursive+case+progress+toward+base+case' },
      { title: { en: 'YouTube: Thinking Recursively in JavaScript', bn: 'YouTube: JavaScript-এ রিকার্সিভ চিন্তা' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=thinking+recursively+javascript' },
    ],
  },
  'fn-advanced': {
    extraQuizzes: [
      {
        question: {
          en: 'What makes a function a "higher-order function"?',
          bn: 'কোন বৈশিষ্ট্যের কারণে একটি ফাংশনকে "Higher-Order Function" বলা হয়?',
        },
        options: {
          en: ['It takes another function as an argument and/or returns a function', 'It has more than 10 parameters', 'It runs only on servers', 'It always uses `async/await`'],
          bn: ['যে ফাংশন অন্য ফাংশনকে আর্গুমেন্ট হিসেবে নেয় অথবা ফলাফল হিসেবে আরেকটি ফাংশন রিটার্ন করে', 'যার ১০টির বেশি প্যারামিটার থাকে', 'যা শুধু সার্ভারে চলে', 'যা সবসময় async হয়'],
        },
        correctIndex: 0,
        explanation: {
          en: '`map`, `filter`, `reduce`, `debounce`, and `memoize` are all classic higher-order functions.',
          bn: '`map`, `filter`, `debounce` বা ফাংশন তৈরি করা ফ্যাক্টরি ফাংশনগুলো Higher-Order Function-এর উদাহরণ।',
        },
      },
      {
        question: {
          en: 'What practical problem does a closure solve in `createCounter()`?',
          bn: '`createCounter()`-এ ক্লোজার কীভাবে প্রাইভেট স্টেট সংরক্ষণ করে?',
        },
        options: {
          en: ['It keeps `count` private inside `createCounter` while returned inner functions can still read and update it', 'It stores `count` inside browser cookies automatically', 'It exposes `count` on `window`', 'It converts `count` into a constant'],
          bn: ['`count` বাইরে থেকে সরাসরি পরিবর্তন করা যায় না, কিন্তু রিটার্ন করা ভেতরের ফাংশন তা মনে রাখে ও আপডেট করে', 'কুকিতে সেভ করে', '`window`-তে রাখে', 'ধ্রুবক বানায়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Closures enable encapsulated private state without classes or global variables.',
          bn: 'ক্লোজার বাইরের স্কোপ থেকে নিরাপদ এনক্যাপসুলেটেড প্রাইভেট স্টেট তৈরি করে।',
        },
      },
      {
        question: {
          en: 'What is "currying" in functional JavaScript?',
          bn: 'ফাংশনাল JavaScript-এ Currying বলতে কী বোঝায়?',
        },
        options: {
          en: ['Transforming `f(a, b)` into nested single-argument calls `f(a)(b)`', 'Converting synchronous loops to `setTimeout`', 'Spicing variable names with underscores', 'Combining two JSON files'],
          bn: ['একাধিক প্যারামিটারের ফাংশন `f(a, b)`-কে `f(a)(b)` এভাবে ধাপে ধাপে কলযোগ্য ফাংশনে রূপান্তর করা', 'লুপকে `setTimeout` করা', 'ভেরিয়েবলে আন্ডারস্কোর দেওয়া', 'JSON জোড়া দেওয়া'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Currying (`const multiply = a => b => a * b`) lets you specialize functions like `const double = multiply(2)`.',
          bn: 'Currying দিয়ে সহজে পুনঃব্যবহারযোগ্য আংশিক ফাংশন তৈরি করা যায়।',
        },
      },
      {
        question: {
          en: 'What defines a "pure function"?',
          bn: 'একটি "Pure Function"-এর দুটি মূল শর্ত কী?',
        },
        options: {
          en: ['Same inputs always give the same output, and it causes zero side effects', 'It prints logs on every run and mutates globals', 'It uses `Math.random()` inside', 'It takes zero parameters always'],
          bn: ['একই ইনপুটে সবসময় একই আউটপুট দেয় এবং কোনো পার্শ্বপ্রতিক্রিয়া (side effect) ঘটায় না', 'গ্লোবাল ডাটা বদলায়', 'ভেতরে `Math.random()` ব্যবহার করে', 'কোনো প্যারামিটার নেয় না'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Pure functions are predictable, easy to test, and safe to memoize or compose.',
          bn: 'Pure function-এর ফলাফল নির্ভরযোগ্য এবং ইউনিট টেস্ট ও ক্যাশিং (memoization) করা খুব সহজ।',
        },
      },
      {
        question: {
          en: 'What does `memoize(fn)` do?',
          bn: '`memoize(fn)` কী কাজ করে?',
        },
        options: {
          en: ['Caches results by input arguments inside a closure so repeated calls return instantly', 'Deletes old functions from memory', 'Converts arrow functions to `var`', 'Blocks all network calls'],
          bn: ['ক্লোজারের ভেতর ইনপুট অনুযায়ী ফলাফল ক্যাশ করে রাখে যেন একই ইনপুটে দ্রুত উত্তর পাওয়া যায়', 'পুরনো ফাংশন মুছে দেয়', '`var`-এ রূপান্তর করে', 'নেটওয়ার্ক ব্লক করে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Memoization combines higher-order functions and closures to avoid recomputing expensive pure calculations.',
          bn: 'Memoization ব্যয়বহুল হিসাবের ফলাফল মনে রেখে পারফরম্যান্স অনেক বাড়িয়ে দেয়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'fn-advanced-exam-1',
        title: { en: 'Exam 1: Multiplier Closure Factory', bn: 'পরীক্ষা ১: ক্লোজার ফ্যাক্টরি ফাংশন' },
        prompt: {
          en: 'Write `runWithMultiplier(factor, values)` using the inner closure factory `createMultiplier(k)` so `values.map(createMultiplier(factor))` transforms every number.',
          bn: 'ক্লোজার ও হায়ার-অর্ডার প্যাটার্ন ব্যবহার করে `runWithMultiplier(factor, values)` লিখুন যেখানে ভেতরের `createMultiplier(factor)` ফাংশন ব্যবহার করে `values` রূপান্তর করবেন।',
        },
        functionName: 'runWithMultiplier',
        starterCode: `function runWithMultiplier(factor, values) {\n  const createMultiplier = (k) => (n) => n * k;\n  // Use createMultiplier(factor) to transform values\n  \n}`,
        hint: {
          en: 'Create `const multiply = createMultiplier(factor);` and return `values.map(multiply);`.',
          bn: '`const multiply = createMultiplier(factor); return values.map(multiply);` লিখুন।',
        },
        visibleTests: [
          { id: 't1', args: [3, [1, 2, 4]], expected: [3, 6, 12] },
          { id: 't2', args: [0, [5, 10]], expected: [0, 0] },
        ],
        hiddenTests: [
          { id: 't3', args: [-2, [3, -4]], expected: [-6, 8] },
        ],
      },
      {
        id: 'fn-advanced-exam-2',
        title: { en: 'Exam 2: Stateful Closure Counter Sequence', bn: 'পরীক্ষা ২: ক্লোজার কাউন্টার সিকুয়েন্স' },
        prompt: {
          en: 'Write `simulateCounter(start, ops)` where an inner closure `next` tracks private `count = start`; for each op in `ops` (`"inc"`, `"dec"`, `"reset"`), update private `count` and push its value into the returned array.',
          bn: '`simulateCounter(start, ops)` লিখুন যেখানে ভেতরের ক্লোজার প্রাইভেট `count = start` ধরে রাখবে এবং `ops` (`"inc"`, `"dec"`, `"reset"`) অনুযায়ী প্রতিটি ধাপের মানের অ্যারে রিটার্ন করবে।',
        },
        functionName: 'simulateCounter',
        starterCode: `function simulateCounter(start, ops) {\n  function createCounter(initial) {\n    let count = initial;\n    return function (op) {\n      if (op === 'inc') count += 1;\n      else if (op === 'dec') count -= 1;\n      else if (op === 'reset') count = initial;\n      return count;\n    };\n  }\n  const step = createCounter(start);\n  // Apply each op in ops using step(op) and return results\n  \n}`,
        hint: {
          en: 'Return `ops.map((op) => step(op))`.',
          bn: '`return ops.map((op) => step(op));` লিখুন।',
        },
        visibleTests: [
          { id: 't1', args: [10, ['inc', 'inc', 'dec', 'reset']], expected: [11, 12, 11, 10] },
        ],
        hiddenTests: [
          { id: 't2', args: [0, ['dec', 'inc']], expected: [-1, 0] },
        ],
      },
    ],
    resources: [
      { title: { en: 'MDN: Closures', bn: 'MDN: Closures বিস্তারিত গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures' },
      { title: { en: 'JavaScript.info: Decorators & Closures', bn: 'JavaScript.info: হায়ার-অর্ডার ফাংশন ও ক্লোজার' }, source: 'JavaScript.info', type: 'article', url: 'https://javascript.info/call-apply-decorators' },
      { title: { en: 'YouTube: Closures, Currying & Higher-Order Functions', bn: 'YouTube: JS ক্লোজার ও হায়ার-অর্ডার ফাংশন' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+closures+higher+order+functions' },
    ],
  },
};
