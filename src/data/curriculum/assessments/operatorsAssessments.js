export const OPERATORS_ASSESSMENTS = {
  'op-arithmetic': {
    extraQuizzes: [
      {
        question: {
          en: 'What does `17 % 5` evaluate to in JavaScript?',
          bn: 'JavaScript-এ `17 % 5`-এর ফলাফল কত?',
        },
        options: {
          en: ['2', '3', '5', '3.4'],
          bn: ['2', '3', '5', '3.4'],
        },
        correctIndex: 0,
        explanation: {
          en: 'The remainder operator `%` returns what is left after integer division: 17 = 5 * 3 + 2, so remainder is 2.',
          bn: '১৭-কে ৫ দিয়ে ভাগ করলে ভাগশেষ থাকে ২, তাই 17 % 5 = 2।',
        },
      },
      {
        question: {
          en: 'What is the value of `2 ** 4`?',
          bn: '`2 ** 4`-এর মান কত?',
        },
        options: {
          en: ['16', '8', '6', '12'],
          bn: ['16', '8', '6', '12'],
        },
        correctIndex: 0,
        explanation: {
          en: '`**` is the exponentiation operator: 2 raised to the power 4 equals 16.',
          bn: '** হলো ঘাত (power) অপারেটর; ২-এর পাওয়ার ৪ হলে ১৬ হয়।',
        },
      },
      {
        question: {
          en: 'What does `2 + 3 * 4` evaluate to due to operator precedence?',
          bn: 'অপারেটরের অগ্রাধিকার নিয়মে `2 + 3 * 4`-এর মান কত?',
        },
        options: {
          en: ['14', '20', '24', '9'],
          bn: ['14', '20', '24', '9'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Multiplication (*) has higher precedence than addition (+), so 3 * 4 runs first (12), then + 2 = 14.',
          bn: 'যোগের আগে গুণের কাজ হয়, তাই 3 * 4 = 12, এরপর 2 + 12 = 14।',
        },
      },
      {
        question: {
          en: 'If `let x = 5; let y = x++;`, what are `y` and `x` afterwards?',
          bn: '`let x = 5; let y = x++;` চালালে `y` ও `x`-এর মান কী হবে?',
        },
        options: {
          en: ['y is 5, x is 6', 'y is 6, x is 6', 'y is 5, x is 5', 'y is 4, x is 5'],
          bn: ['y হবে 5, x হবে 6', 'y হবে 6, x হবে 6', 'y হবে 5, x হবে 5', 'y হবে 4, x হবে 5'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Post-increment `x++` returns the original value (5) first, then increments x to 6.',
          bn: 'পোস্ট-ইনক্রিমেন্ট x++ আগে পুরোনো মান (5) দেয় এবং পরে x-কে ১ বাড়িয়ে 6 করে।',
        },
      },
      {
        question: {
          en: 'Which expression checks whether integer `n` is odd?',
          bn: 'কোন এক্সপ্রেশন দিয়ে পূর্ণসংখ্যা `n` বিজোড় (odd) কিনা যাচাই করা যায়?',
        },
        options: {
          en: ['n % 2 !== 0', 'n / 2 === 0', 'n ** 2 === 1', 'n * 2 === 0'],
          bn: ['n % 2 !== 0', 'n / 2 === 0', 'n ** 2 === 1', 'n * 2 === 0'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Odd numbers leave a non-zero remainder when divided by 2.',
          bn: 'বিজোড় সংখ্যাকে ২ দিয়ে ভাগ করলে ভাগশেষ ০ হয় না।',
        },
      },
    ],
    codeExams: [
      {
        id: 'op-arithmetic-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: Division Quotient & Remainder', bn: 'পরীক্ষা ১: ভাগফল ও ভাগশেষ নির্ণয়' },
        prompt: {
          en: 'Variables `total` and `divisor` are in scope. Compute integer quotient (`Math.floor(total / divisor)`) and remainder (`total % divisor`) and store `{ quotient, remainder }` in `result`.',
          bn: '`total` ও `divisor` ভেরিয়েবল দেওয়া আছে। পূর্ণভাগফল (`Math.floor(total / divisor)`) ও ভাগশেষ (`total % divisor`) বের করে `{ quotient, remainder }` অবজেক্টটি `result`-এ রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { total: 17, divisor: 5 },
        starterCode: `// Variables in scope: total, divisor\nlet result;\n`,
        hint: {
          en: 'Assign `result = { quotient: Math.floor(total / divisor), remainder: total % divisor };`.',
          bn: '`result = { quotient: Math.floor(total / divisor), remainder: total % divisor };` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { total: 17, divisor: 5 }, expected: { quotient: 3, remainder: 2 } },
          { id: 'v2', vars: { total: 20, divisor: 4 }, expected: { quotient: 5, remainder: 0 } },
        ],
        hiddenTests: [
          { id: 'h1', vars: { total: 7, divisor: 10 }, expected: { quotient: 0, remainder: 7 } },
          { id: 'h2', vars: { total: 100, divisor: 9 }, expected: { quotient: 11, remainder: 1 } },
        ],
      },
      {
        id: 'op-arithmetic-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Even or Odd Check', bn: 'পরীক্ষা ২: জোড় না বিজোড় নির্ণয়' },
        prompt: {
          en: 'Variable `n` is in scope. Using `%`, store `"even"` in `result` if `n` is divisible by 2, and `"odd"` otherwise.',
          bn: '`n` ভেরিয়েবলটি জোড় হলে `"even"` এবং বিজোড় হলে `"odd"` মান `result`-এ রাখুন (`%` অপারেটর ব্যবহার করুন)।',
        },
        outputVar: 'result',
        sampleVars: { n: 14 },
        starterCode: `// Variable in scope: n\nlet result;\n`,
        hint: {
          en: 'Assign `result = n % 2 === 0 ? "even" : "odd";`.',
          bn: '`result = n % 2 === 0 ? "even" : "odd";` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { n: 14 }, expected: 'even' },
          { id: 'v2', vars: { n: 7 }, expected: 'odd' },
        ],
        hiddenTests: [
          { id: 'h1', vars: { n: 0 }, expected: 'even' },
          { id: 'h2', vars: { n: -9 }, expected: 'odd' },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: Arithmetic Operators', bn: 'MDN: গাণিতিক অপারেটরসমূহ' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators#arithmetic_operators',
      },
      {
        title: { en: 'JavaScript.info: Basic Operators & Maths', bn: 'JavaScript.info: মৌলিক অপারেটর' },
        source: 'JavaScript.info',
        type: 'article',
        url: 'https://javascript.info/operators',
      },
      {
        title: { en: 'YouTube: JavaScript Arithmetic Operators', bn: 'YouTube: JavaScript গাণিতিক অপারেটর' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+arithmetic+operators+modulo+exponentiation',
      },
    ],
  },

  'op-assignment': {
    extraQuizzes: [
      {
        question: {
          en: 'What is `score += 10` shorthand for?',
          bn: '`score += 10` কোন কোডের সংক্ষিপ্ত রূপ?',
        },
        options: {
          en: ['score = score + 10', 'score = 10', 'score == 10', 'score = score * 10'],
          bn: ['score = score + 10', 'score = 10', 'score == 10', 'score = score * 10'],
        },
        correctIndex: 0,
        explanation: {
          en: '+= adds the right value to the existing variable and assigns the result back.',
          bn: '+= অপারেটর ভেরিয়েবলের আগের মানের সাথে ডানের মান যোগ করে আবার সেটিতেই সংরক্ষণ করে।',
        },
      },
      {
        question: {
          en: 'Which keyword prevents reassigning a variable after initialization?',
          bn: 'কোন কীওয়ার্ড দিয়ে তৈরি ভেরিয়েবলে পরবর্তীতে নতুন মান অ্যাসাইন করা যায় না?',
        },
        options: {
          en: ['const', 'let', 'var', 'function'],
          bn: ['const', 'let', 'var', 'function'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Trying to reassign a `const` binding throws a TypeError.',
          bn: 'const ভেরিয়েবলে নতুন মান দেওয়ার চেষ্টা করলে TypeError হয়।',
        },
      },
      {
        question: {
          en: 'After `let x = 20; x %= 6;`, what is `x`?',
          bn: '`let x = 20; x %= 6;` চালানোর পর `x`-এর মান কত?',
        },
        options: {
          en: ['2', '3', '14', '6'],
          bn: ['2', '3', '14', '6'],
        },
        correctIndex: 0,
        explanation: {
          en: 'x %= 6 computes 20 % 6 = 2 and assigns 2 back to x.',
          bn: '২০ কে ৬ দিয়ে ভাগ করলে ভাগশেষ ২ হয়, তাই x-এর মান হয় 2।',
        },
      },
      {
        question: {
          en: 'What does `x ??= 10` do when `x` is `0`?',
          bn: '`x`-এর মান `0` হলে `x ??= 10` কী করবে?',
        },
        options: {
          en: [
            'Keeps x as 0 because 0 is neither null nor undefined',
            'Overwrites x with 10',
            'Sets x to null',
            'Throws a SyntaxError',
          ],
          bn: [
            'x-কে 0-ই রাখবে কারণ 0 null বা undefined নয়',
            'x-কে 10 করে দেবে',
            'x-কে null করবে',
            'SyntaxError দেখাবে',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Nullish assignment `??=` only assigns when the left-hand side is null or undefined.',
          bn: '??= অপারেটর শুধুমাত্র মান null বা undefined হলেই নতুন মান বসায়।',
        },
      },
      {
        question: {
          en: 'What is `let a = 3; a *= 4; a -= 2;` final value of `a`?',
          bn: '`let a = 3; a *= 4; a -= 2;` শেষে `a`-এর মান কত?',
        },
        options: {
          en: ['10', '12', '5', '14'],
          bn: ['10', '12', '5', '14'],
        },
        correctIndex: 0,
        explanation: {
          en: '3 * 4 = 12, then 12 - 2 = 10.',
          bn: '৩ গুণ ৪ = ১২, তারপর ১২ থেকে ২ বিয়োগ করলে ১০।',
        },
      },
    ],
    codeExams: [
      {
        id: 'op-assignment-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: Compound Score Tracker', bn: 'পরীক্ষা ১: কম্পাউন্ড অ্যাসাইনমেন্ট স্কোর' },
        prompt: {
          en: 'Variables `initial`, `bonus`, and `multiplier` are in scope. Start with `let score = initial;`, add `bonus` using `+=`, multiply by `multiplier` using `*=`, and store the final `score` in `result`.',
          bn: '`initial`, `bonus`, `multiplier` দেওয়া আছে। `let score = initial;` নিয়ে `+=` দিয়ে `bonus` যোগ করুন এবং `*=` দিয়ে `multiplier` গুণ করে ফলাফল `result`-এ রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { initial: 10, bonus: 5, multiplier: 2 },
        starterCode: `// Variables in scope: initial, bonus, multiplier\nlet score = initial;\n// Apply += and *=, then store in result\nlet result;\n`,
        hint: {
          en: 'Write `score += bonus; score *= multiplier; result = score;`.',
          bn: '`score += bonus; score *= multiplier; result = score;` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { initial: 10, bonus: 5, multiplier: 2 }, expected: 30 },
          { id: 'v2', vars: { initial: 0, bonus: 25, multiplier: 3 }, expected: 75 },
        ],
        hiddenTests: [
          { id: 'h1', vars: { initial: 50, bonus: -10, multiplier: 2 }, expected: 80 },
          { id: 'h2', vars: { initial: 4, bonus: 6, multiplier: 0 }, expected: 0 },
        ],
      },
      {
        id: 'op-assignment-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Nullish Default Assignment', bn: 'পরীক্ষা ২: নালিশ ডিফল্ট অ্যাসাইনমেন্ট' },
        prompt: {
          en: 'Variables `limit` and `fallback` are in scope. Using `??=`, assign `fallback` to `value` ONLY if `limit` is `null` or `undefined`, and store the outcome in `result`.',
          bn: '`limit` কেবল `null` বা `undefined` হলেই `??=` ব্যবহার করে `fallback` বসান এবং ফলাফল `result`-এ রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { limit: undefined, fallback: 100 },
        starterCode: `// Variables in scope: limit, fallback\nlet result = limit;\n// Apply ??= to result\n`,
        hint: {
          en: 'Simply write `result ??= fallback;`.',
          bn: 'সরাসরি `result ??= fallback;` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { limit: undefined, fallback: 100 }, expected: 100 },
          { id: 'v2', vars: { limit: 0, fallback: 100 }, expected: 0 },
        ],
        hiddenTests: [
          { id: 'h1', vars: { limit: null, fallback: 50 }, expected: 50 },
          { id: 'h2', vars: { limit: 25, fallback: 50 }, expected: 25 },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: Assignment Operators', bn: 'MDN: অ্যাসাইনমেন্ট অপারেটরসমূহ' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators#assignment_operators',
      },
      {
        title: { en: 'Google Search: Compound Assignment Operators JS', bn: 'Google: JavaScript অ্যাসাইনমেন্ট অপারেটর' },
        source: 'Google',
        type: 'article',
        url: 'https://www.google.com/search?q=javascript+compound+assignment+operators+examples',
      },
      {
        title: { en: 'YouTube: Assignment Operators in JS', bn: 'YouTube: অ্যাসাইনমেন্ট অপারেটর ভিডিও টিউটোরিয়াল' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+assignment+operators+tutorial',
      },
    ],
  },

  'op-comparison': {
    extraQuizzes: [
      {
        question: {
          en: 'What is the difference between `==` and `===` in JavaScript?',
          bn: 'JavaScript-এ `==` এবং `===`-এর মধ্যে পার্থক্য কী?',
        },
        options: {
          en: [
            '=== checks value AND type without coercion; == converts types first',
            '== is faster than ===',
            '=== only works on numbers',
            'They behave identically',
          ],
          bn: [
            '=== মান ও ডাটা টাইপ উভয়ই কঠোরভাবে যাচাই করে; == টাইপ বদলে তুলনা করে',
            '== সবসময় দ্রুত কাজ করে',
            '=== কেবল সংখ্যায় কাজ করে',
            'দুটির মধ্যে কোনো পার্থক্য নেই',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Always prefer `===` and `!==` to avoid surprising type coercion bugs like `"0" == false` being true.',
          bn: 'ভুল টাইপ রূপান্তর এড়াতে সবসময় === এবং !== ব্যবহার করা উচিত।',
        },
      },
      {
        question: {
          en: 'What does `5 === "5"` evaluate to?',
          bn: '`5 === "5"`-এর ফলাফল কী?',
        },
        options: {
          en: ['false', 'true', 'NaN', 'TypeError'],
          bn: ['false', 'true', 'NaN', 'TypeError'],
        },
        correctIndex: 0,
        explanation: {
          en: '5 is a number while "5" is a string, so strict equality returns false.',
          bn: '5 সংখ্যা এবং "5" স্ট্রিং হওয়ায় === তুলনায় false আসবে।',
        },
      },
      {
        question: {
          en: 'What does `"apple" < "banana"` evaluate to?',
          bn: '`"apple" < "banana"` তুলনা করলে কী পাওয়া যায়?',
        },
        options: {
          en: ['true', 'false', 'NaN', 'TypeError'],
          bn: ['true', 'false', 'NaN', 'TypeError'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Strings compare lexicographically (alphabetically by Unicode code point): "a" precedes "b".',
          bn: 'স্ট্রিং বর্ণানুক্রমে তুলনা হয়; "a" অক্ষর "b"-এর আগে আসে বলে ফলাফল true।',
        },
      },
      {
        question: {
          en: 'Which operator checks "greater than or equal to"?',
          bn: '"বড় অথবা সমান" যাচাই করতে কোন অপারেটর ব্যবহৃত হয়?',
        },
        options: {
          en: ['>=', '=>', '<=', '==='],
          bn: ['>=', '=>', '<=', '==='],
        },
        correctIndex: 0,
        explanation: {
          en: '`>=` means greater than or equal to (whereas `=>` is arrow function syntax).',
          bn: '>= অর্থ বড় বা সমান; আর => হলো অ্যারো ফাংশনের চিহ্ন।',
        },
      },
      {
        question: {
          en: 'What does `10 !== 10` return?',
          bn: '`10 !== 10` কী রিটার্ন করে?',
        },
        options: {
          en: ['false', 'true', '0', 'undefined'],
          bn: ['false', 'true', '0', 'undefined'],
        },
        correctIndex: 0,
        explanation: {
          en: '10 is strictly equal to 10, so "not strictly equal" (`!==`) is false.',
          bn: '১০ এবং ১০ সমান হওয়ায় "সমান নয়" (!==) শর্তটি false হবে।',
        },
      },
    ],
    codeExams: [
      {
        id: 'op-comparison-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: Inclusive Range Checker', bn: 'পরীক্ষা ১: সীমার ভেতর সংখ্যা যাচাই' },
        prompt: {
          en: 'Variables `value`, `min`, and `max` are in scope. Store `true` in `result` if `value` is greater than or equal to `min` AND less than or equal to `max`.',
          bn: '`value` যদি `min` থেকে `max`-এর মধ্যে (সমানসহ) থাকে তবে `result`-এ `true`, নাহলে `false` রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { value: 5, min: 1, max: 10 },
        starterCode: `// Variables in scope: value, min, max\nlet result;\n`,
        hint: {
          en: 'Assign `result = value >= min && value <= max;`.',
          bn: '`result = value >= min && value <= max;` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { value: 5, min: 1, max: 10 }, expected: true },
          { id: 'v2', vars: { value: 12, min: 1, max: 10 }, expected: false },
        ],
        hiddenTests: [
          { id: 'h1', vars: { value: 1, min: 1, max: 10 }, expected: true },
          { id: 'h2', vars: { value: 10, min: 1, max: 10 }, expected: true },
        ],
      },
      {
        id: 'op-comparison-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Strict Value & Type Match', bn: 'পরীক্ষা ২: মান ও টাইপ যাচাই' },
        prompt: {
          en: 'Variables `a` and `b` are in scope. Store `"strict"` in `result` if `a === b`, `"loose"` if `a == b` (but not `===`), and `"different"` otherwise.',
          bn: '`a === b` হলে `result`-এ `"strict"`, কেবল `a == b` হলে `"loose"`, আর দুটোই না মিললে `"different"` রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { a: 5, b: 5 },
        starterCode: `// Variables in scope: a, b\nlet result;\n`,
        hint: {
          en: 'Write `result = a === b ? "strict" : a == b ? "loose" : "different";`.',
          bn: 'প্রথমে `===` চেক করুন, তারপর `==`, নাহলে `"different"` বসান।',
        },
        visibleTests: [
          { id: 'v1', vars: { a: 5, b: 5 }, expected: 'strict' },
          { id: 'v2', vars: { a: 5, b: '5' }, expected: 'loose' },
        ],
        hiddenTests: [
          { id: 'h1', vars: { a: 5, b: 6 }, expected: 'different' },
          { id: 'h2', vars: { a: 0, b: false }, expected: 'loose' },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: Equality Comparisons & Sameness', bn: 'MDN: == বনাম === তুলনা নির্দেশিকা' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness',
      },
      {
        title: { en: 'JavaScript.info: Comparisons', bn: 'JavaScript.info: তুলনামূলক অপারেটর' },
        source: 'JavaScript.info',
        type: 'article',
        url: 'https://javascript.info/comparison',
      },
      {
        title: { en: 'YouTube: == vs === in JavaScript', bn: 'YouTube: == এবং ===-এর পার্থক্য' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+comparison+operators+double+vs+triple+equals',
      },
    ],
  },

  'op-logical': {
    extraQuizzes: [
      {
        question: {
          en: 'When does `A && B` evaluate to `true`?',
          bn: '`A && B` কখন `true` হয়?',
        },
        options: {
          en: ['Only when BOTH A and B are truthy', 'When either A or B is truthy', 'Only when both are false', 'Never'],
          bn: ['শুধুমাত্র যখন A এবং B উভয়ই সত্য হয়', 'যেকোনো একটি সত্য হলে', 'উভয়ই মিথ্যা হলে', 'কখনোই না'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Logical AND (`&&`) requires every condition to hold.',
          bn: '&& (AND) অপারেটরে সবগুলো শর্ত সত্য হতে হয়।',
        },
      },
      {
        question: {
          en: 'What is "short-circuiting" in `false && expensiveCall()`?',
          bn: '`false && expensiveCall()` কোডে short-circuiting কীভাবে কাজ করে?',
        },
        options: {
          en: [
            'expensiveCall() is NOT called because the left side is already false',
            'expensiveCall() runs twice',
            'JavaScript throws an error',
            'Both sides always run before deciding',
          ],
          bn: [
            'বাম পাশ false হওয়ায় expensiveCall() মোটেও রান হয় না',
            'ফাংশনটি দুইবার চলে',
            'JavaScript এরর দেয়',
            'উভয় পাশ আগে রান হয়',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: '&& stops immediately if the left operand is falsy; || stops immediately if the left operand is truthy.',
          bn: '&&-এ বাম পাশ মিথ্যা হলে ডান পাশ আর চেকই করা হয় না; একেই short-circuiting বলে।',
        },
      },
      {
        question: {
          en: 'What does `0 || "Default"` return?',
          bn: '`0 || "Default"` কী রিটার্ন করে?',
        },
        options: {
          en: ['"Default"', '0', 'true', 'false'],
          bn: ['"Default"', '0', 'true', 'false'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Because 0 is falsy, `||` moves to and returns the right-hand operand `"Default"`.',
          bn: '0 falsy হওয়ায় || অপারেটর ডান পাশের "Default" রিটার্ন করে।',
        },
      },
      {
        question: {
          en: 'What does `!!("hello")` convert `"hello"` into?',
          bn: '`!!("hello")` লিখলে `"hello"` কোন মানে রূপান্তরিত হয়?',
        },
        options: {
          en: ['true (explicit Boolean)', 'false', '"hello"', 'undefined'],
          bn: ['true (বুলিয়ান)', 'false', '"hello"', 'undefined'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Double negation `!!value` coerces any value into its strict Boolean equivalent.',
          bn: 'দুইবার ! দিলে যেকোনো মান true অথবা false বুলিয়ানে রূপান্তরিত হয়।',
        },
      },
      {
        question: {
          en: 'Which operator returns `true` if AT LEAST ONE of two conditions is true?',
          bn: 'দুটি শর্তের অন্তত একটি সত্য হলেই `true` দেয় কোন অপারেটর?',
        },
        options: {
          en: ['|| (Logical OR)', '&& (Logical AND)', '! (Logical NOT)', '=== (Strict Equal)'],
          bn: ['|| (Logical OR)', '&& (Logical AND)', '! (Logical NOT)', '=== (Strict Equal)'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Logical OR (`||`) succeeds if either operand is truthy.',
          bn: '|| (OR) অপারেটরে যেকোনো এক পাশ সত্য হলেই ফলাফল সত্য হয়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'op-logical-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: Exam Eligibility Gate', bn: 'পরীক্ষা ১: লজিক্যাল যোগ্যতা যাচাই' },
        prompt: {
          en: 'Variables `isRegistered`, `hasPaid`, and `isSuspended` are in scope. Store `true` in `result` only when `isRegistered` is true AND `hasPaid` is true AND `isSuspended` is false.',
          bn: 'নিবন্ধিত (`isRegistered`) ও ফি পরিশোধিত (`hasPaid`) এবং সাসপেন্ড না হলে (`!isSuspended`) `result`-এ `true`, নাহলে `false` রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { isRegistered: true, hasPaid: true, isSuspended: false },
        starterCode: `// Variables in scope: isRegistered, hasPaid, isSuspended\nlet result;\n`,
        hint: {
          en: 'Assign `result = Boolean(isRegistered && hasPaid && !isSuspended);`.',
          bn: '`result = Boolean(isRegistered && hasPaid && !isSuspended);` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { isRegistered: true, hasPaid: true, isSuspended: false }, expected: true },
          { id: 'v2', vars: { isRegistered: true, hasPaid: true, isSuspended: true }, expected: false },
        ],
        hiddenTests: [
          { id: 'h1', vars: { isRegistered: true, hasPaid: false, isSuspended: false }, expected: false },
          { id: 'h2', vars: { isRegistered: false, hasPaid: true, isSuspended: false }, expected: false },
        ],
      },
      {
        id: 'op-logical-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Fallback Priority Chain', bn: 'পরীক্ষা ২: শর্ট-সার্কিট ডিফল্ট নাম' },
        prompt: {
          en: 'Variables `nickname` and `fullName` are in scope. Store trimmed `nickname` in `result` if non-empty, else trimmed `fullName` if non-empty, else `"Learner"`.',
          bn: '`nickname` খালি না হলে সেটি, নাহলে `fullName`, আর দুটোই খালি হলে `"Learner"` মান `result`-এ রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { nickname: '  ', fullName: 'Nadia Islam' },
        starterCode: `// Variables in scope: nickname, fullName\nlet result;\n`,
        hint: {
          en: 'Trim safely (`(nickname || "").trim()`) then combine with `||`: `result = (nickname || "").trim() || (fullName || "").trim() || "Learner";`.',
          bn: 'উভয় ইনপুট trim করে `||` অপারেটর দিয়ে পরপর সাজিয়ে `result`-এ রাখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { nickname: '  ', fullName: 'Nadia Islam' }, expected: 'Nadia Islam' },
          { id: 'v2', vars: { nickname: 'Tariq', fullName: 'Tariqul Hasan' }, expected: 'Tariq' },
        ],
        hiddenTests: [
          { id: 'h1', vars: { nickname: '', fullName: '' }, expected: 'Learner' },
          { id: 'h2', vars: { nickname: null, fullName: undefined }, expected: 'Learner' },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: Logical Operators (&&, ||, !)', bn: 'MDN: লজিক্যাল অপারেটরসমূহ' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators#logical_operators',
      },
      {
        title: { en: 'JavaScript.info: Logical Operators', bn: 'JavaScript.info: লজিক্যাল অপারেটর ও শর্ট-সার্কিট' },
        source: 'JavaScript.info',
        type: 'article',
        url: 'https://javascript.info/logical-operators',
      },
      {
        title: { en: 'YouTube: Logical Operators & Short-Circuiting', bn: 'YouTube: লজিক্যাল অপারেটর ও শর্ট-সার্কিট' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+logical+operators+short+circuiting',
      },
    ],
  },

  'op-bitwise': {
    extraQuizzes: [
      {
        question: {
          en: 'In binary, what is `5 & 3` (5 = `0101`, 3 = `0011`)?',
          bn: 'বাইনারিতে `5 & 3`-এর মান কত (5 = `0101`, 3 = `0011`)?',
        },
        options: {
          en: ['1', '7', '6', '2'],
          bn: ['1', '7', '6', '2'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Bitwise AND sets a bit to 1 only where both inputs have 1: 0101 & 0011 = 0001 (1).',
          bn: 'দুটি বিট ১ হলেই ফলাফল ১ হয়; তাই 0101 & 0011 = 0001 (১)।',
        },
      },
      {
        question: {
          en: 'What does `5 | 3` evaluate to?',
          bn: '`5 | 3`-এর মান কত?',
        },
        options: {
          en: ['7', '1', '6', '8'],
          bn: ['7', '1', '6', '8'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Bitwise OR sets a bit to 1 if either input bit is 1: 0101 | 0011 = 0111 (7).',
          bn: 'যেকোনো একটি বিট ১ হলেই ফলাফল ১ হয়; তাই 0101 | 0011 = 0111 (৭)।',
        },
      },
      {
        question: {
          en: 'What property makes XOR (`^`) useful in coding problems: `x ^ x` equals?',
          bn: 'অ্যালগরিদম সমস্যায় `x ^ x` (XOR)-এর মান সবসময় কত হয়?',
        },
        options: {
          en: ['0', 'x', '1', '-1'],
          bn: ['0', 'x', '1', '-1'],
        },
        correctIndex: 0,
        explanation: {
          en: 'XORing any integer with itself cancels all matching bits to 0 (`a ^ a === 0`).',
          bn: 'একই সংখ্যাকে নিজের সাথে XOR করলে ফলাফল সবসময় 0 হয়।',
        },
      },
      {
        question: {
          en: 'What does left shift `3 << 2` compute?',
          bn: 'লেফট শিফট `3 << 2`-এর ফলাফল কত?',
        },
        options: {
          en: ['12', '6', '1', '9'],
          bn: ['12', '6', '1', '9'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Shifting bits left by k positions multiplies by 2^k: 3 * 4 = 12.',
          bn: 'k ঘর বামে সরালে ২^k দিয়ে গুণ হয়: ৩ * ৪ = ১২।',
        },
      },
      {
        question: {
          en: 'How wide are integers when JavaScript performs bitwise operations?',
          bn: 'JavaScript বিটওয়াইজ অপারেশনের সময় সংখ্যাকে কত বিটের পূর্ণসংখ্যায় রূপান্তর করে?',
        },
        options: {
          en: ['32-bit signed integers', '8-bit integers', '128-bit floats', '16-bit strings'],
          bn: ['৩২-বিট signed পূর্ণসংখ্যা', '৮-বিট পূর্ণসংখ্যা', '১২৮-বিট দশমিক', '১৬-বিট স্ট্রিং'],
        },
        correctIndex: 0,
        explanation: {
          en: 'JavaScript converts operands to 32-bit signed integers before bitwise operators execute.',
          bn: 'বিটওয়াইজ অপারেটর চালানোর আগে JavaScript সংখ্যাকে ৩২-বিট পূর্ণসংখ্যায় নেয়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'op-bitwise-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: Check Odd Number via Bitwise AND', bn: 'পরীক্ষা ১: বিটওয়াইজ AND দিয়ে বিজোড় যাচাই' },
        prompt: {
          en: 'Variable `n` is in scope. Using bitwise AND (`&`), store `true` in `result` if integer `n` is odd, or `false` if even.',
          bn: 'বিটওয়াইজ AND (`&`) ব্যবহার করে সংখ্যা `n` বিজোড় হলে `result`-এ `true` এবং জোড় হলে `false` রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { n: 7 },
        starterCode: `// Variable in scope: n\nlet result;\n`,
        hint: {
          en: 'Assign `result = (n & 1) === 1;`.',
          bn: '`result = (n & 1) === 1;` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { n: 7 }, expected: true },
          { id: 'v2', vars: { n: 12 }, expected: false },
        ],
        hiddenTests: [
          { id: 'h1', vars: { n: 0 }, expected: false },
          { id: 'h2', vars: { n: 99 }, expected: true },
        ],
      },
      {
        id: 'op-bitwise-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Fast Power-of-Two Multiply', bn: 'পরীক্ষা ২: বিট শিফট দিয়ে গুণ' },
        prompt: {
          en: 'Variables `n` and `power` are in scope. Using bitwise left-shift (`<<`), compute `n * (2 ** power)` and store it in `result`.',
          bn: 'বিটওয়াইজ লেফট-শিফট (`<<`) ব্যবহার করে `n * (2 ** power)` হিসাব করে `result`-এ রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { n: 3, power: 2 },
        starterCode: `// Variables in scope: n, power\nlet result;\n`,
        hint: {
          en: 'Assign `result = n << power;`.',
          bn: '`result = n << power;` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { n: 3, power: 2 }, expected: 12 },
          { id: 'v2', vars: { n: 5, power: 3 }, expected: 40 },
        ],
        hiddenTests: [
          { id: 'h1', vars: { n: 7, power: 0 }, expected: 7 },
          { id: 'h2', vars: { n: 1, power: 5 }, expected: 32 },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: Bitwise Operators', bn: 'MDN: বিটওয়াইজ অপারেটর নির্দেশিকা' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators#bitwise_shift_operators',
      },
      {
        title: { en: 'Google Search: Bitwise Tricks in JavaScript', bn: 'Google: JavaScript বিটওয়াইজ কৌশল' },
        source: 'Google',
        type: 'article',
        url: 'https://www.google.com/search?q=javascript+bitwise+operators+and+xor+tricks',
      },
      {
        title: { en: 'YouTube: Bitwise Operators Explained Simply', bn: 'YouTube: বিটওয়াইজ অপারেটর সহজ ব্যাখ্যা' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+bitwise+operators+explained',
      },
    ],
  },
};
