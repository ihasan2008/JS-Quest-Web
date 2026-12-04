export const CONTROL_FLOW_ASSESSMENTS = {
  'cf-if-else': {
    extraQuizzes: [
      {
        question: {
          en: 'When does the `else` block inside an `if / else` statement execute?',
          bn: '`if / else` স্টেটমেন্টের `else` ব্লক কখন চলে?',
        },
        options: {
          en: [
            'Only when the `if` condition evaluates to falsy',
            'Always after the `if` block runs',
            'Only when the condition is `true`',
            'Twice if the value is a number',
          ],
          bn: [
            'শুধুমাত্র যখন `if` শর্তটি falsy (মিথ্যা) হয়',
            '`if` ব্লকের পরে সবসময়ই',
            'শুধুমাত্র শর্ত সত্য হলে',
            'সংখ্যা হলে দুইবার',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'An `if / else` branches exclusively: `else` runs solely when `if` is false.',
          bn: 'if সত্য না হলেই কেবল else অংশটি কার্যকর হয়।',
        },
      },
      {
        question: {
          en: 'What is the output of `const pass = score >= 50 ? "Yes" : "No";` when `score = 65`?',
          bn: '`score = 65` হলে `const pass = score >= 50 ? "Yes" : "No";` কী দেবে?',
        },
        options: {
          en: ['"Yes"', '"No"', 'true', '65'],
          bn: ['"Yes"', '"No"', 'true', '65'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Since 65 >= 50 is true, the ternary operator returns `"Yes"`.',
          bn: '65 >= 50 সত্য হওয়ায় টার্নারি অপারেটর `"Yes"` রিটার্ন করবে।',
        },
      },
      {
        question: {
          en: 'What bug occurs if you accidentally write `if (x = 5)` instead of `if (x === 5)`?',
          bn: '`if (x === 5)`-এর বদলে ভুলে `if (x = 5)` লিখলে কী সমস্যা হয়?',
        },
        options: {
          en: [
            'It assigns 5 to x and always evaluates truthy (or fails if x is const)',
            'It compares x and 5 strictly',
            'It doubles the value of x',
            'It skips the condition cleanly',
          ],
          bn: [
            'x-এ 5 অ্যাসাইন হয়ে শর্তটি সবসময় সত্য হয়ে যায় (অথবা const হলে এরর দেয়)',
            'x এবং 5-কে কঠোরভাবে তুলনা করে',
            'x-এর মান দ্বিগুণ করে',
            'শর্তটি এড়িয়ে যায়',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Single `=` is assignment, whereas `===` is strict comparison.',
          bn: 'একটি = মানে মান বসানো, আর === মানে তুলনা করা।',
        },
      },
      {
        question: {
          en: 'Why are guard clauses (`if (!valid) return;`) preferred over deeply nested `if` blocks?',
          bn: 'গভীর নেস্টেড `if` ব্লকের চেয়ে শুরুতেই গার্ড ক্লজ (`if (!valid) return;`) কেন ভালো?',
        },
        options: {
          en: [
            'They exit early on invalid cases and keep the happy path flat and readable',
            'They run loops faster by 100x',
            'JavaScript forbids more than 2 nested ifs',
            'Guard clauses delete variables automatically',
          ],
          bn: [
            'অবৈধ কেসে দ্রুত বের হয়ে যাওয়ায় কোড পরিষ্কার ও সহজে পাঠযোগ্য থাকে',
            'লুপ ১০০ গুণ দ্রুত হয়',
            'JS-এ ২টির বেশি if লেখা নিষিদ্ধ',
            'গার্ড ক্লজ ভেরিয়েবল মুছে দেয়',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Early returns reduce indentation levels and make error paths obvious.',
          bn: 'শুরুতেই রিটার্ন করলে অপ্রয়োজনীয় ইন্ডেন্টেশন কমে এবং কোড স্পষ্ট হয়।',
        },
      },
      {
        question: {
          en: 'Can an `if` statement exist without an `else` block?',
          bn: '`else` ছাড়া কি শুধু `if` স্টেটমেন্ট লেখা যায়?',
        },
        options: {
          en: [
            'Yes, `else` is completely optional',
            'No, `else` is required by syntax',
            'Only inside `while` loops',
            'Only when checking booleans',
          ],
          bn: [
            'হ্যাঁ, `else` অংশটি সম্পূর্ণ ঐচ্ছিক',
            'না, `else` ছাড়া SyntaxError হয়',
            'শুধু while লুপের ভেতর',
            'শুধু বুলিয়ান যাচাইয়ে',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Use standalone `if` when nothing special needs to happen in the false branch.',
          bn: 'শর্ত মিথ্যা হলে আলাদা কিছু করার না থাকলে else দেওয়ার প্রয়োজন নেই।',
        },
      },
    ],
    codeExams: [
      {
        id: 'cf-if-else-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: Quiz Pass Status', bn: 'পরীক্ষা ১: পাস বা পুনরায় চেষ্টা নির্ণয়' },
        prompt: {
          en: 'Variable `score` is in scope. Using `if / else`, set `result` to `"Pass"` if `score >= 3`, and `"Retry"` otherwise.',
          bn: '`score` ভেরিয়েবল দেওয়া আছে। `if / else` ব্যবহার করে `score >= 3` হলে `result = "Pass"` এবং কম হলে `"Retry"` নির্ধারণ করুন।',
        },
        outputVar: 'result',
        sampleVars: { score: 3 },
        starterCode: `// Variable in scope: score\nlet result;\n`,
        hint: {
          en: 'Use `if (score >= 3) { result = "Pass"; } else { result = "Retry"; }`.',
          bn: '`if (score >= 3) { result = "Pass"; } else { result = "Retry"; }` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { score: 3 }, expected: 'Pass' },
          { id: 'v2', vars: { score: 2 }, expected: 'Retry' },
        ],
        hiddenTests: [
          { id: 'h1', vars: { score: 6 }, expected: 'Pass' },
          { id: 'h2', vars: { score: 0 }, expected: 'Retry' },
        ],
      },
      {
        id: 'cf-if-else-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Absolute Difference', bn: 'পরীক্ষা ২: পরম পার্থক্য নির্ণয়' },
        prompt: {
          en: 'Variables `a` and `b` are in scope. Using `if / else` (without Math.abs), store the positive difference between `a` and `b` in `result`.',
          bn: '`Math.abs` ছাড়া `if / else` ব্যবহার করে `a` ও `b`-এর ধনাত্মক পার্থক্য `result`-এ রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { a: 10, b: 4 },
        starterCode: `// Variables in scope: a, b\nlet result;\n`,
        hint: {
          en: 'Write `if (a >= b) { result = a - b; } else { result = b - a; }`.',
          bn: '`if (a >= b) { result = a - b; } else { result = b - a; }` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { a: 10, b: 4 }, expected: 6 },
          { id: 'v2', vars: { a: 4, b: 10 }, expected: 6 },
        ],
        hiddenTests: [
          { id: 'h1', vars: { a: 7, b: 7 }, expected: 0 },
          { id: 'h2', vars: { a: -3, b: 5 }, expected: 8 },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: if...else Statement', bn: 'MDN: if...else স্টেটমেন্ট গাইড' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else',
      },
      {
        title: { en: 'JavaScript.info: Conditional Branching', bn: 'JavaScript.info: শর্তসাপেক্ষ ব্রাঞ্চিং' },
        source: 'JavaScript.info',
        type: 'article',
        url: 'https://javascript.info/ifelse',
      },
      {
        title: { en: 'YouTube: JavaScript if / else Conditions', bn: 'YouTube: JavaScript if / else টিউটোরিয়াল' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+if+else+ternary+tutorial',
      },
    ],
  },

  'cf-else-if': {
    extraQuizzes: [
      {
        question: {
          en: 'In an `if / else if / else` chain, how many branches can execute during a single evaluation?',
          bn: 'একটি `if / else if / else` চেইনে একবারে সর্বোচ্চ কয়টি ব্লক চলতে পারে?',
        },
        options: {
          en: ['At most one (the first condition that matches)', 'All matching branches', 'Exactly two', 'Always the final else'],
          bn: ['সর্বোচ্চ একটি (যে শর্ত প্রথম সত্য হয়)', 'সবগুলো সত্য শাখা', 'ঠিক দুটি', 'সবসময় শেষের else'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Once a condition matches, its block executes and JavaScript skips all remaining else-if/else branches.',
          bn: 'প্রথম যে শর্ত সত্য হবে সেটি চলার পর বাকি সব শাখা বাদ পড়ে যায়।',
        },
      },
      {
        question: {
          en: 'Why must numeric threshold checks like grading (`>= 90`, `>= 80`, `>= 70`) be ordered from highest to lowest?',
          bn: 'গ্রেডিংয়ের (`>= 90`, `>= 80`, `>= 70`) মতো শর্তগুলো কেন বড় থেকে ছোট ক্রমে সাজাতে হয়?',
        },
        options: {
          en: [
            'Because if >= 70 came first, score 95 would match >= 70 and never reach >= 90',
            'JavaScript sorts numbers descending automatically',
            'Smaller numbers cause syntax errors first',
            'else if only compares >= 70',
          ],
          bn: [
            'আগে >= 70 লিখলে 95 নম্বরও প্রথমেই >= 70-এ মিলে যাবে এবং >= 90 পর্যন্ত পৌঁছাবে না',
            'JavaScript ছোট সংখ্যা আগে চালায় না',
            'ছোট সংখ্যা আগে লিখলে SyntaxError হয়',
            'else if কেবল 70 তুলনা করে',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Ordering from strictest/highest threshold downward prevents broader conditions from shadowing stricter ones.',
          bn: 'সবচেয়ে বড় বা কঠোর শর্তটি সবার ওপরে থাকলে সঠিক শাখা নির্বাচন হয়।',
        },
      },
      {
        question: {
          en: 'What role does the final `else` serve at the bottom of an `else if` ladder?',
          bn: '`else if` চেইনের একদম নিচের `else` ব্লকটির ভূমিকা কী?',
        },
        options: {
          en: [
            'It acts as a fallback when every preceding condition was false',
            'It always runs regardless of earlier matches',
            'It repeats the first `if` check',
            'It declares global constants',
          ],
          bn: [
            'ওপরের কোনো শর্তই না মিললে এটি ডিফল্ট বা ফলব্যাক হিসেবে কাজ করে',
            'ওপরের শর্ত মিললেও এটি চলে',
            'প্রথম if আবার চালায়',
            'গ্লোবাল ভেরিয়েবল তৈরি করে',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'The trailing `else` handles every remaining input that failed all earlier tests.',
          bn: 'কোনো শর্তই সত্য না হলে শেষের else ব্লক নিরাপদ সমাধান দেয়।',
        },
      },
      {
        question: {
          en: 'What does `classify(0)` return for: `if (n > 0) return "pos"; else if (n < 0) return "neg"; else return "zero";`?',
          bn: '`if (n > 0) return "pos"; else if (n < 0) return "neg"; else return "zero";` কোডে `n = 0` হলে কী ফিরবে?',
        },
        options: {
          en: ['"zero"', '"pos"', '"neg"', 'undefined'],
          bn: ['"zero"', '"pos"', '"neg"', 'undefined'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Both `0 > 0` and `0 < 0` are false, so execution falls into the final `else` returning `"zero"`.',
          bn: '0 > 0 ও 0 < 0 দুটিই মিথ্যা হওয়ায় শেষ else থেকে `"zero"` রিটার্ন হবে।',
        },
      },
      {
        question: {
          en: 'How many `else if` clauses can you chain between `if` and `else`?',
          bn: '`if` ও `else`-এর মাঝে কয়টি `else if` ব্যবহার করা যায়?',
        },
        options: {
          en: ['As many as needed (though switch or lookup objects suit long lists)', 'Maximum 2', 'Maximum 5', 'Only 1'],
          bn: ['প্রয়োজনমতো যতগুলো খুশি (বেশি হলে switch বা অবজেক্ট ম্যাপ ভালো)', 'সর্বোচ্চ ২টি', 'সর্বোচ্চ ৫টি', 'মাত্র ১টি'],
        },
        correctIndex: 0,
        explanation: {
          en: 'There is no hard syntax limit on `else if` branches.',
          bn: 'সিনট্যাক্সে `else if`-এর সংখ্যার কোনো বাধ্যবাধকতা নেই।',
        },
      },
    ],
    codeExams: [
      {
        id: 'cf-else-if-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: Letter Grade Calculator', bn: 'পরীক্ষা ১: নম্বর অনুযায়ী গ্রেড নির্ণয়' },
        prompt: {
          en: 'Variable `score` is in scope. Using `if / else if / else`, set `result` to `"A+"` (>=80), `"A"` (>=70), `"B"` (>=60), `"C"` (>=50), or `"F"` (<50).',
          bn: '`if / else if / else` দিয়ে `score` অনুযায়ী `result`-এ `"A+"` (>=80), `"A"` (>=70), `"B"` (>=60), `"C"` (>=50), বা `"F"` (<50) নির্ধারণ করুন।',
        },
        outputVar: 'result',
        sampleVars: { score: 85 },
        starterCode: `// Variable in scope: score\nlet result;\n`,
        hint: {
          en: 'Check thresholds from highest (`if (score >= 80) result = "A+";`) down to `else result = "F";`.',
          bn: '৮০ থেকে শুরু করে নিচের দিকে `else if` দিয়ে `result` নির্ধারণ করুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { score: 85 }, expected: 'A+' },
          { id: 'v2', vars: { score: 64 }, expected: 'B' },
        ],
        hiddenTests: [
          { id: 'h1', vars: { score: 70 }, expected: 'A' },
          { id: 'h2', vars: { score: 49 }, expected: 'F' },
          { id: 'h3', vars: { score: 50 }, expected: 'C' },
        ],
      },
      {
        id: 'cf-else-if-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Sign & Parity Classifier', bn: 'পরীক্ষা ২: সংখ্যার শ্রেণিবিভাগ' },
        prompt: {
          en: 'Variable `n` is in scope. Using `if / else if / else`, set `result` to `"zero"` if `n === 0`, `"negative"` if `n < 0`, `"positive-even"` if `n > 0 && n % 2 === 0`, or `"positive-odd"` otherwise.',
          bn: '`n` যদি 0 হয় `"zero"`, ঋণাত্মক হলে `"negative"`, ধনাত্মক জোড় হলে `"positive-even"` এবং ধনাত্মক বিজোড় হলে `"positive-odd"` মান `result`-এ রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { n: 14 },
        starterCode: `// Variable in scope: n\nlet result;\n`,
        hint: {
          en: 'Check `n === 0`, then `n < 0`, then `n % 2 === 0`, and assign to `result`.',
          bn: 'ধারাবাহিকভাবে 0, <0 এবং % 2 === 0 পরীক্ষা করে `result`-এ মান বসান।',
        },
        visibleTests: [
          { id: 'v1', vars: { n: 0 }, expected: 'zero' },
          { id: 'v2', vars: { n: 14 }, expected: 'positive-even' },
        ],
        hiddenTests: [
          { id: 'h1', vars: { n: -7 }, expected: 'negative' },
          { id: 'h2', vars: { n: 9 }, expected: 'positive-odd' },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: Chaining if / else if / else', bn: 'MDN: else if চেইনিং গাইড' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else#using_else_if',
      },
      {
        title: { en: 'Google Search: JavaScript else if Ladder Examples', bn: 'Google: else if উদাহরণ ও অনুশীলন' },
        source: 'Google',
        type: 'article',
        url: 'https://www.google.com/search?q=javascript+else+if+ladder+grading+examples',
      },
      {
        title: { en: 'YouTube: Multi-Branch Conditions in JS', bn: 'YouTube: else if মাল্টি-ব্রাঞ্চ টিউটোরিয়াল' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+else+if+conditions+tutorial',
      },
    ],
  },

  'cf-switch': {
    extraQuizzes: [
      {
        question: {
          en: 'What happens if you omit `break;` inside a `switch` case (when not returning)?',
          bn: '`switch` কেসের শেষে `break;` দিতে ভুলে গেলে (return না থাকলে) কী ঘটে?',
        },
        options: {
          en: [
            'Execution "falls through" into the next case block automatically',
            'JavaScript throws a SyntaxError',
            'The loop restarts from case 1',
            'The variable resets to null',
          ],
          bn: [
            'পরবর্তী কেসের কোডটিও পরপর চলতে থাকে (fall-through)',
            'SyntaxError হয়',
            'কোড আবার শুরু থেকে চলে',
            'ভেরিয়েবল null হয়ে যায়',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Without `break` or `return`, execution falls straight into subsequent cases until hitting a break or closing brace.',
          bn: 'break বা return না থাকলে নিচের কেসগুলোও অযথা কার্যকর হয়ে যায়।',
        },
      },
      {
        question: {
          en: 'What equality comparison does `switch` use to match `case` values?',
          bn: '`switch` স্টেটমেন্ট কোন ধরনের তুলনা ব্যবহার করে case মেলায়?',
        },
        options: {
          en: ['Strict equality (`===`)', 'Loose equality (`==`)', 'Greater-than (`>`)', 'Bitwise AND (`&`)'],
          bn: ['কঠোর সমতা (`===`)', 'সাধারণ সমতা (`==`)', 'বড়-ছোট (`>`)', 'বিটওয়াইজ AND (`&`)'],
        },
        correctIndex: 0,
        explanation: {
          en: 'switch compares the expression to each case using `===`, so `"1"` does NOT match `case 1:`.',
          bn: 'switch সবসময় === (টাইপসহ সমতা) ব্যবহার করে, তাই "1" ও 1 মিলবে না।',
        },
      },
      {
        question: {
          en: 'Which clause runs inside a `switch` when none of the `case` labels match?',
          bn: 'কোনো `case` না মিললে `switch`-এর ভেতর কোন অংশটি চলে?',
        },
        options: {
          en: ['default:', 'else:', 'catch:', 'finally:'],
          bn: ['default:', 'else:', 'catch:', 'finally:'],
        },
        correctIndex: 0,
        explanation: {
          en: 'The `default:` label handles unmatched values cleanly.',
          bn: 'কোনো case না মিললে default: অংশ কাজ করে।',
        },
      },
      {
        question: {
          en: 'How can multiple cases share the exact same block of code cleanly in `switch`?',
          bn: 'একাধিক `case`-এর জন্য একই কোড চালাতে চাইলে কীভাবে লেখা যায়?',
        },
        options: {
          en: [
            'Stack `case "Sat": case "Sun":` consecutively without a break between them',
            'Write `case "Sat" || "Sun":`',
            'Use `and` keyword between cases',
            'Write two separate switch statements',
          ],
          bn: [
            'মাঝে break না দিয়ে পরপর `case "Sat": case "Sun":` লিখতে হয়',
            '`case "Sat" || "Sun":` লিখতে হয়',
            'মাঝে and লিখতে হয়',
            'দুটি আলাদা switch বানাতে হয়',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Intentional fall-through across stacked case labels lets multiple inputs share one handler.',
          bn: 'পরপর case লেবেল সাজালে একাধিক মানের জন্য একটিই কোড ব্লক চালানো যায়।',
        },
      },
      {
        question: {
          en: 'Can `switch` directly check range comparisons like `case > 90:` without using `switch (true)`?',
          bn: 'সাধারণ `switch (score)`-এ কি সরাসরি `case >= 90:` লেখা যায়?',
        },
        options: {
          en: [
            'No, standard switch matches discrete values; use if/else if for ranges',
            'Yes, `case >= 90:` is valid syntax',
            'Only in Node.js',
            'Yes, using `switch [score]`',
          ],
          bn: [
            'না, switch নির্দিষ্ট মান মেলায়; রেঞ্জের জন্য if/else if ব্যবহার করা উত্তম',
            'হ্যাঁ, সরাসরি লেখা যায়',
            'শুধু Node.js-এ যায়',
            'হ্যাঁ, ব্র্যাকেট দিয়ে',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Switch compares exact equality (`===`), so `if / else if` is clearer for numeric ranges.',
          bn: 'switch নির্দিষ্ট মান === দিয়ে মেলায়, তাই রেঞ্জ যাচাইয়ে if/else if সহজতর।',
        },
      },
    ],
    codeExams: [
      {
        id: 'cf-switch-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: HTTP Status Message', bn: 'পরীক্ষা ১: Switch দিয়ে স্ট্যাটাস কোড বার্তা' },
        prompt: {
          en: 'Variable `code` is in scope. Using `switch`, assign `result`: `200` -> `"OK"`, `201` -> `"Created"`, `404` -> `"Not Found"`, `500` -> `"Server Error"`, and anything else -> `"Unknown"`.',
          bn: '`switch` ব্যবহার করে `code` অনুযায়ী `result` নির্ধারণ করুন: `200` -> `"OK"`, `201` -> `"Created"`, `404` -> `"Not Found"`, `500` -> `"Server Error"`, অন্য সব ক্ষেত্রে `"Unknown"`।',
        },
        outputVar: 'result',
        sampleVars: { code: 200 },
        starterCode: `// Variable in scope: code\nlet result;\n`,
        hint: {
          en: 'Match each status with `case 200: result = "OK"; break;` and finish with `default: result = "Unknown";`.',
          bn: 'প্রতিটি কোডের জন্য `case` ও `break;` এবং শেষে `default: result = "Unknown";` রাখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { code: 200 }, expected: 'OK' },
          { id: 'v2', vars: { code: 404 }, expected: 'Not Found' },
        ],
        hiddenTests: [
          { id: 'h1', vars: { code: 201 }, expected: 'Created' },
          { id: 'h2', vars: { code: 500 }, expected: 'Server Error' },
          { id: 'h3', vars: { code: 418 }, expected: 'Unknown' },
        ],
      },
      {
        id: 'cf-switch-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Grouped Day Classifier', bn: 'পরীক্ষা ২: সাপ্তাহিক দিন যাচাই' },
        prompt: {
          en: 'Variable `day` is in scope. Using grouped `switch` cases, set `result` to `"Weekend"` for `"Fri"`/`"Sat"`, `"Workday"` for `"Sun"` through `"Thu"`, and `"Invalid"` otherwise.',
          bn: 'grouped `switch` কেস দিয়ে `result` নির্ধারণ করুন: `"Fri"`/`"Sat"` -> `"Weekend"`, `"Sun"`–`"Thu"` -> `"Workday"`, বাকি সব `"Invalid"`।',
        },
        outputVar: 'result',
        sampleVars: { day: 'Fri' },
        starterCode: `// Variable in scope: day\nlet result;\n`,
        hint: {
          en: 'Stack `case "Fri": case "Sat": result = "Weekend"; break;` and group workdays before `default: result = "Invalid";`.',
          bn: '`case "Fri": case "Sat": result = "Weekend"; break;` এভাবে সাজিয়ে `break` ব্যবহার করুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { day: 'Fri' }, expected: 'Weekend' },
          { id: 'v2', vars: { day: 'Mon' }, expected: 'Workday' },
        ],
        hiddenTests: [
          { id: 'h1', vars: { day: 'Sat' }, expected: 'Weekend' },
          { id: 'h2', vars: { day: 'Sun' }, expected: 'Workday' },
          { id: 'h3', vars: { day: 'Funday' }, expected: 'Invalid' },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: switch Statement', bn: 'MDN: switch স্টেটমেন্ট ডকুমেন্টেশন' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch',
      },
      {
        title: { en: 'JavaScript.info: The "switch" statement', bn: 'JavaScript.info: switch ব্যবহারের নিয়ম' },
        source: 'JavaScript.info',
        type: 'article',
        url: 'https://javascript.info/switch',
      },
      {
        title: { en: 'YouTube: JavaScript Switch Case Explained', bn: 'YouTube: Switch কেস টিউটোরিয়াল' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+switch+statement+tutorial',
      },
    ],
  },

  'cf-for': {
    extraQuizzes: [
      {
        question: {
          en: 'What are the three clauses inside `for (A; B; C)`?',
          bn: '`for (A; B; C)` হেডারের তিনটি অংশ কী কী?',
        },
        options: {
          en: [
            'Initialization; Continuation Condition; Update/Increment',
            'Condition; Return; Break',
            'Start; Array; End',
            'Try; Catch; Finally',
          ],
          bn: [
            'শুরুর মান (Initialization); চলার শর্ত (Condition); মান পরিবর্তন (Update)',
            'শর্ত; রিটার্ন; ব্রেক',
            'শুরু; অ্যারে; শেষ',
            'ট্রাই; ক্যাচ; ফাইনালি',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Initialization runs once, condition is checked before each iteration, and update runs after each body execution.',
          bn: 'শুরুতে A একবার চলে, প্রতি ধাপের আগে B শর্ত যাচাই হয় এবং ধাপ শেষে C আপডেট হয়।',
        },
      },
      {
        question: {
          en: 'Why should loop counter variables inside `for (let i = 0; ...)` use `let` instead of `const`?',
          bn: '`for` লুপের কাউন্টার ভেরিয়েবলে `const`-এর বদলে `let` ব্যবহার করতে হয় কেন?',
        },
        options: {
          en: [
            'Because `i++` reassigns `i` on every iteration',
            'Because `const` is slower',
            'Because `let` works outside loops only',
            'Because `i` is always a string',
          ],
          bn: [
            'কারণ প্রতি ধাপে `i++` দ্বারা `i`-এর মান পরিবর্তন (reassign) হয়',
            '`const` ধীরগতির',
            '`let` কেবল লুপের বাইরে চলে',
            '`i` সবসময় স্ট্রিং হয়',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Reassigning a `const` variable throws a TypeError on the first increment.',
          bn: 'const দিলে প্রথম `i++` চালানোর সময়ই TypeError হবে।',
        },
      },
      {
        question: {
          en: 'How many times does `for (let i = 0; i < 5; i++)` execute its body?',
          bn: '`for (let i = 0; i < 5; i++)` লুপের ভেতরের কোড কয়বার চলবে?',
        },
        options: {
          en: ['5 times (i = 0, 1, 2, 3, 4)', '6 times', '4 times', 'Infinite times'],
          bn: ['৫ বার (i = 0, 1, 2, 3, 4)', '৬ বার', '৪ বার', 'অসীম বার'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Starting at 0 while i < 5 runs for i = 0, 1, 2, 3, 4 — exactly 5 iterations.',
          bn: '০ থেকে শুরু হয়ে ৫-এর কম পর্যন্ত চললে মোট ৫ বার ঘুরে থামবে।',
        },
      },
      {
        question: {
          en: 'What does the `continue` statement do inside a `for` loop?',
          bn: 'লুপের ভেতর `continue` স্টেটমেন্ট কী কাজ করে?',
        },
        options: {
          en: [
            'Skips the rest of the current iteration and jumps to the next loop step',
            'Stops the entire loop immediately',
            'Exits the enclosing function',
            'Restarts the whole program',
          ],
          bn: [
            'বর্তমান ধাপের বাকি অংশ বাদ দিয়ে পরের ধাপে চলে যায়',
            'পুরো লুপ সাথে সাথে থামিয়ে দেয়',
            'ফাংশন থেকে বের হয়ে যায়',
            'প্রোগ্রাম রিস্টার্ট করে',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: '`continue` skips to the next iteration (running the update clause), while `break` terminates the loop.',
          bn: 'continue শুধু ওই ধাপ স্কিপ করে পরের ধাপে যায়; আর break পুরো লুপ বন্ধ করে।',
        },
      },
      {
        question: {
          en: 'Which mistake causes an off-by-one bug when looping over an array `arr`?',
          bn: 'অ্যারে `arr`-এর ওপর লুপ চালানোর সময় কোন ভুলে `undefined` পড়ার বাগ (off-by-one) হয়?',
        },
        options: {
          en: ['Writing `i <= arr.length` instead of `i < arr.length`', 'Starting at `let i = 0`', 'Using `i++`', 'Checking `arr.length > 0`'],
          bn: ['`i < arr.length`-এর বদলে `i <= arr.length` লেখা', '`let i = 0` দিয়ে শুরু করা', '`i++` ব্যবহার করা', '`arr.length > 0` দেখা'],
        },
        correctIndex: 0,
        explanation: {
          en: 'The last valid index is `arr.length - 1`, so reading `arr[arr.length]` yields `undefined`.',
          bn: 'অ্যারের শেষ ইনডেক্স হলো `arr.length - 1`, তাই `<=` দিলে বাড়তি `undefined` আসে।',
        },
      },
    ],
    codeExams: [
      {
        id: 'cf-for-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: Sum of 1 to N', bn: 'পরীক্ষা ১: ১ থেকে N পর্যন্ত যোগফল' },
        prompt: {
          en: 'Variable `n` is in scope. Using a `for` loop, store the sum of integers from `1` through `n` in `result` (`0` if `n <= 0`).',
          bn: '`for` লুপ ব্যবহার করে ১ থেকে `n` পর্যন্ত পূর্ণসংখ্যাগুলোর যোগফল `result`-এ রাখুন (`n <= 0` হলে `0`)।',
        },
        outputVar: 'result',
        sampleVars: { n: 5 },
        starterCode: `// Variable in scope: n\nlet result = 0;\n`,
        hint: {
          en: 'Loop `for (let i = 1; i <= n; i += 1) { result += i; }`.',
          bn: '`for (let i = 1; i <= n; i += 1) { result += i; }` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { n: 5 }, expected: 15 },
          { id: 'v2', vars: { n: 10 }, expected: 55 },
        ],
        hiddenTests: [
          { id: 'h1', vars: { n: 1 }, expected: 1 },
          { id: 'h2', vars: { n: 0 }, expected: 0 },
          { id: 'h3', vars: { n: -4 }, expected: 0 },
        ],
      },
      {
        id: 'cf-for-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Sum Only Even Numbers in Array', bn: 'পরীক্ষা ২: অ্যারের জোড় সংখ্যাগুলোর যোগফল' },
        prompt: {
          en: 'Array `nums` is in scope. Using a `for` loop, store the sum of all even integers inside `nums` into `result`.',
          bn: '`for` লুপ ব্যবহার করে `nums` অ্যারের সব জোড় সংখ্যার যোগফল `result`-এ রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { nums: [1, 2, 3, 4, 6] },
        starterCode: `// Variable in scope: nums\nlet result = 0;\n`,
        hint: {
          en: 'Loop `for (let i = 0; i < nums.length; i += 1)` and add `if (nums[i] % 2 === 0) result += nums[i];`.',
          bn: 'লুপে `if (nums[i] % 2 === 0) result += nums[i];` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { nums: [1, 2, 3, 4, 6] }, expected: 12 },
          { id: 'v2', vars: { nums: [1, 3, 5] }, expected: 0 },
        ],
        hiddenTests: [
          { id: 'h1', vars: { nums: [] }, expected: 0 },
          { id: 'h2', vars: { nums: [-2, 5, 8] }, expected: 6 },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: for Loop Statement', bn: 'MDN: for লুপ নির্দেশিকা' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for',
      },
      {
        title: { en: 'JavaScript.info: Loops (while and for)', bn: 'JavaScript.info: while ও for লুপ' },
        source: 'JavaScript.info',
        type: 'article',
        url: 'https://javascript.info/while-for',
      },
      {
        title: { en: 'YouTube: JavaScript For Loops Tutorial', bn: 'YouTube: JavaScript for লুপ টিউটোরিয়াল' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+for+loop+break+continue+tutorial',
      },
    ],
  },

  'cf-while': {
    extraQuizzes: [
      {
        question: {
          en: 'When is a `while` loop usually chosen over a standard `for` loop?',
          bn: 'কখন `for` লুপের বদলে `while` লুপ ব্যবহার করা বেশি উপযোগী?',
        },
        options: {
          en: [
            'When you do not know the exact number of iterations beforehand and stop based on a condition',
            'Only when counting from 0 to 10',
            'When looping over object keys only',
            'When declaring constants',
          ],
          bn: [
            'যখন আগে থেকে জানা থাকে না লুপ ঠিক কতবার চলবে এবং শর্তের ওপর থামে',
            'কেবল ০ থেকে ১০ গুনতে',
            'শুধু অবজেক্ট কী-তে',
            'const ডিক্লেয়ার করতে',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: '`while` shines when repeating until a dynamic condition becomes false (e.g., halving a number or binary search).',
          bn: 'নির্দিষ্ট সংখ্যায় না বরং কোনো অবস্থা বা শর্ত পূরণ হওয়া পর্যন্ত চলতে while লুপ ব্যবহৃত হয়।',
        },
      },
      {
        question: {
          en: 'What causes an infinite loop inside a `while` loop?',
          bn: '`while` লুপ কেন অসীম লুপে (infinite loop) আটকে যেতে পারে?',
        },
        options: {
          en: [
            'Forgetting to update the condition variable inside the loop body',
            'Using `let` instead of `var`',
            'Having two `console.log` statements',
            'Using `===` in the condition',
          ],
          bn: [
            'লুপের ভেতর শর্তের ভেরিয়েবলের মান পরিবর্তন করতে ভুলে যাওয়া',
            '`var`-এর বদলে `let` ব্যবহার করলে',
            'দুটি `console.log` লিখলে',
            'শর্তে `===` দিলে',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'If the loop condition remains true forever, the program hangs until timed out.',
          bn: 'শর্ত কখনো false না হলে লুপ থামবেই না।',
        },
      },
      {
        question: {
          en: 'If the condition of a `while` loop is `false` on the very first check, how many times does the body run?',
          bn: '`while` লুপের শর্ত শুরুতেই `false` হলে ভেতরের কোড কয়বার চলবে?',
        },
        options: {
          en: ['0 times', '1 time', '2 times', 'Infinite times'],
          bn: ['০ বার (একবারও না)', '১ বার', '২ বার', 'অসীম বার'],
        },
        correctIndex: 0,
        explanation: {
          en: 'A `while` loop checks its condition BEFORE executing the body, so it may run zero times.',
          bn: 'while লুপ শুরুতেই শর্ত দেখে, তাই মিথ্যা হলে ০ বারই চলে।',
        },
      },
      {
        question: {
          en: 'How many times does `let n = 8; while (n > 1) { n = Math.floor(n / 2); }` execute?',
          bn: '`let n = 8; while (n > 1) { n = Math.floor(n / 2); }` লুপটি কয়বার চলবে?',
        },
        options: {
          en: ['3 times (8 -> 4 -> 2 -> 1)', '4 times', '8 times', '1 time'],
          bn: ['৩ বার (8 -> 4 -> 2 -> 1)', '৪ বার', '৮ বার', '১ বার'],
        },
        correctIndex: 0,
        explanation: {
          en: 'n transitions: 8->4 (1), 4->2 (2), 2->1 (3), then 1 > 1 is false and stops.',
          bn: '৮ থেকে ৪ (১), ৪ থেকে ২ (২), ২ থেকে ১ (৩)—মোট ৩ ধাপে থামে।',
        },
      },
      {
        question: {
          en: 'Which statement immediately exits a `while (true)` loop?',
          bn: '`while (true)` লুপ থেকে সাথে সাথে বেরিয়ে আসতে কোন স্টেটমেন্ট ব্যবহৃত হয়?',
        },
        options: {
          en: ['break;', 'continue;', 'skip;', 'next;'],
          bn: ['break;', 'continue;', 'skip;', 'next;'],
        },
        correctIndex: 0,
        explanation: {
          en: '`break` (or `return` inside a function) terminates a `while` loop right away.',
          bn: 'break দিয়ে যেকোনো মুহূর্তে while লুপ থামানো যায়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'cf-while-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: Count Digits Using While', bn: 'পরীক্ষা ১: While লুপে অঙ্ক সংখ্যা গণনা' },
        prompt: {
          en: 'Variable `num` is in scope. Using a `while` loop (without converting to a string), count how many decimal digits are in integer `num` and store the count in `result` (for `0`, store `1`).',
          bn: 'স্ট্রিংয়ে রূপান্তর না করে `while` লুপ দিয়ে `num` পূর্ণসংখ্যায় কয়টি অঙ্ক (digit) আছে তা গুনে `result`-এ রাখুন (`0`-এর জন্য `1`)।',
        },
        outputVar: 'result',
        sampleVars: { num: 12345 },
        starterCode: `// Variable in scope: num\nlet result = 0;\n`,
        hint: {
          en: 'If `num === 0` set `result = 1;`, else `let cur = Math.abs(num); while (cur > 0) { result += 1; cur = Math.floor(cur / 10); }`.',
          bn: '`num === 0` হলে `1`, নাহলে `Math.abs(num)` নিয়ে `while (cur > 0)` লুপে `10` দিয়ে ভাগ করে গুনুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { num: 12345 }, expected: 5 },
          { id: 'v2', vars: { num: 0 }, expected: 1 },
        ],
        hiddenTests: [
          { id: 'h1', vars: { num: 7 }, expected: 1 },
          { id: 'h2', vars: { num: -908 }, expected: 3 },
        ],
      },
      {
        id: 'cf-while-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Steps to Reach 1 (Halving)', bn: 'পরীক্ষা ২: ১-এ পৌঁছাতে কত ধাপ লাগে' },
        prompt: {
          en: 'Variable `n` is in scope. Using a `while` loop: while `current > 1`, replace `current` with `Math.floor(current / 2)` and count the steps into `result`.',
          bn: '`while` লুপ দিয়ে যতক্ষণ `current > 1`, `current`-কে `Math.floor(current / 2)` করে কয় ধাপে ১ বা তার নিচে আসে তা `result`-এ রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { n: 8 },
        starterCode: `// Variable in scope: n\nlet result = 0;\nlet current = n;\n`,
        hint: {
          en: 'Write `while (current > 1) { result += 1; current = Math.floor(current / 2); }`.',
          bn: '`while (current > 1) { result += 1; current = Math.floor(current / 2); }` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { n: 8 }, expected: 3 },
          { id: 'v2', vars: { n: 1 }, expected: 0 },
        ],
        hiddenTests: [
          { id: 'h1', vars: { n: 16 }, expected: 4 },
          { id: 'h2', vars: { n: 10 }, expected: 3 },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: while Loop Statement', bn: 'MDN: while লুপ ডকুমেন্টেশন' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/while',
      },
      {
        title: { en: 'Google Search: JavaScript while Loop Examples', bn: 'Google: JavaScript while লুপ অনুশীলন' },
        source: 'Google',
        type: 'article',
        url: 'https://www.google.com/search?q=javascript+while+loop+examples+and+exercises',
      },
      {
        title: { en: 'YouTube: While Loops in JavaScript', bn: 'YouTube: While লুপ ভিডিও টিউটোরিয়াল' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+while+loop+tutorial',
      },
    ],
  },

  'cf-do-while': {
    extraQuizzes: [
      {
        question: {
          en: 'What is the defining feature of a `do...while` loop compared to a `while` loop?',
          bn: '`while` লুপের তুলনায় `do...while` লুপের বিশেষ বৈশিষ্ট্য কী?',
        },
        options: {
          en: [
            'The loop body ALWAYS executes at least once before the condition is checked',
            'It never checks a condition',
            'It runs in reverse order',
            'It only works with arrays',
          ],
          bn: [
            'শর্ত যাচাই করার আগেই ভেতরের কোড অন্তত ১ বার অবশ্যই চলে',
            'এতে কোনো শর্তই থাকে না',
            'উল্টো দিক থেকে চলে',
            'শুধু অ্যারের জন্য কাজ করে',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Because the condition sits at the bottom of `do { ... } while (cond);`, the body runs once first.',
          bn: 'শর্ত নিচে থাকায় শর্ত মিথ্যা হলেও কোড ব্লক কমপক্ষে একবার চলবেই।',
        },
      },
      {
        question: {
          en: 'What will `logs` contain after: `let i = 10; const logs = []; do { logs.push(i); i++; } while (i < 5);`?',
          bn: '`let i = 10; const logs = []; do { logs.push(i); i++; } while (i < 5);` চালানোর পর `logs` কী হবে?',
        },
        options: {
          en: ['[10]', '[]', '[10, 11]', '[0, 1, 2, 3, 4]'],
          bn: ['[10]', '[]', '[10, 11]', '[0, 1, 2, 3, 4]'],
        },
        correctIndex: 0,
        explanation: {
          en: 'The `do` block runs once pushing 10, increments i to 11, then sees `11 < 5` is false and stops.',
          bn: 'প্রথমবার `10` push করার পর শর্ত `11 < 5` মিথ্যা হওয়ায় থেমে যায়।',
        },
      },
      {
        question: {
          en: 'Which punctuation marks the end of `do { ... } while (condition);`?',
          bn: '`do { ... } while (condition)`-এর শেষে কী দেওয়া প্রচলিত?',
        },
        options: {
          en: ['A semicolon `;`', 'A colon `:`', 'Another `do` keyword', 'Curly braces `{}`'],
          bn: ['সেমিকোলন `;`', 'কোলন `:`', 'আরেকটি `do`', 'কার্লি ব্রেস `{}`'],
        },
        correctIndex: 0,
        explanation: {
          en: 'A `do...while` statement terminates with a semicolon after the closing parenthesis.',
          bn: 'while (condition)-এর পর সেমিকোলন `;` দিয়ে শেষ করা হয়।',
        },
      },
      {
        question: {
          en: 'Which real-world scenario fits `do...while` best?',
          bn: 'বাস্তব প্রোগ্রামিংয়ে কোন কাজে `do...while` সবচেয়ে উপযোগী?',
        },
        options: {
          en: [
            'Displaying a menu or prompt at least once and repeating until valid input is received',
            'Summing numbers in an array that might be empty',
            'Reading object keys',
            'Declaring constants',
          ],
          bn: [
            'কমপক্ষে একবার মেনু/ইনপুট দেখিয়ে সঠিক মান না পাওয়া পর্যন্ত পুনরাবৃত্তি করা',
            'খালি হতে পারে এমন অ্যারের যোগফল',
            'অবজেক্টের কী পড়া',
            'const ডিক্লেয়ার করা',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Menu prompts and retry loops that must run at least one attempt map naturally to `do...while`.',
          bn: 'যেকোনো কাজ অন্তত একবার করে তারপর পুনরাবৃত্তির সিদ্ধান্ত নিতে হলে do...while সেরা।',
        },
      },
      {
        question: {
          en: 'In a `do...while` loop, where are variables declared INSIDE the `do { ... }` block visible?',
          bn: '`do { let x = 5; } while (...)`-এ ভেতরে `let` দিয়ে তৈরি `x` কি `while (...)` শর্তে দেখা যায়?',
        },
        options: {
          en: [
            'No, `let`/`const` declared inside `{ }` are block-scoped and not visible in `while (...)`',
            'Yes, they are global',
            'Yes, `while` shares the inner block scope',
            'Only if named `i`',
          ],
          bn: [
            'না, `{ }` ব্লকের ভেতরে `let`/`const` বাইরে `while (...)` শর্তে পাওয়া যায় না; লুপের বাইরে ডিক্লেয়ার করতে হয়',
            'হ্যাঁ, গ্লোবাল হয়',
            'হ্যাঁ, শর্তে পাওয়া যায়',
            'শুধু i নামে দিলে পাওয়া যায়',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Declare loop state variables outside `do { ... }` so the `while (condition)` clause can access them.',
          bn: 'শর্তে ব্যবহারের জন্য ভেরিয়েবলটি `do` ব্লকের বাইরে ডিক্লেয়ার করতে হয়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'cf-do-while-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: Minimum-One Sequence', bn: 'পরীক্ষা ১: অন্তত একবার চলা ধারাবাহিকতা' },
        prompt: {
          en: 'Variables `start` and `limit` are in scope. Using `do...while`, push `current` (starting at `start`) into `result`, increment `current` by 1, and repeat while `current <= limit`.',
          bn: '`do...while` ব্যবহার করে অন্তত একবার `start` মানটি `result` অ্যারেতে রাখুন এবং `current <= limit` থাকা পর্যন্ত ১ করে বাড়িয়ে যোগ করুন।',
        },
        outputVar: 'result',
        sampleVars: { start: 1, limit: 4 },
        starterCode: `// Variables in scope: start, limit\nconst result = [];\nlet current = start;\n`,
        hint: {
          en: 'Write `do { result.push(current); current += 1; } while (current <= limit);`.',
          bn: '`do { result.push(current); current += 1; } while (current <= limit);` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { start: 1, limit: 4 }, expected: [1, 2, 3, 4] },
          { id: 'v2', vars: { start: 10, limit: 5 }, expected: [10] },
        ],
        hiddenTests: [
          { id: 'h1', vars: { start: 3, limit: 3 }, expected: [3] },
          { id: 'h2', vars: { start: 0, limit: 2 }, expected: [0, 1, 2] },
        ],
      },
      {
        id: 'cf-do-while-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Double Until Threshold', bn: 'পরীক্ষা ২: সীমা ছাড়ানো পর্যন্ত দ্বিগুণ' },
        prompt: {
          en: 'Variables `value` and `target` are in scope. Using `do...while`, double `result` (initialized to `value`) at least once, continuing while `result < target`.',
          bn: '`do...while` দিয়ে `result` (`value` থেকে শুরু) কমপক্ষে একবার দ্বিগুণ করুন এবং `result < target` থাকা পর্যন্ত দ্বিগুণ করতে থাকুন।',
        },
        outputVar: 'result',
        sampleVars: { value: 3, target: 20 },
        starterCode: `// Variables in scope: value, target\nlet result = value;\n`,
        hint: {
          en: '`do { result *= 2; } while (result < target);`.',
          bn: '`do { result *= 2; } while (result < target);` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { value: 3, target: 20 }, expected: 24 },
          { id: 'v2', vars: { value: 50, target: 20 }, expected: 100 },
        ],
        hiddenTests: [
          { id: 'h1', vars: { value: 5, target: 10 }, expected: 10 },
          { id: 'h2', vars: { value: 2, target: 16 }, expected: 16 },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: do...while Statement', bn: 'MDN: do...while লুপ গাইড' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/do...while',
      },
      {
        title: { en: 'Google Search: do while vs while JavaScript', bn: 'Google: do...while বনাম while পার্থক্য' },
        source: 'Google',
        type: 'article',
        url: 'https://www.google.com/search?q=javascript+do+while+loop+vs+while+loop',
      },
      {
        title: { en: 'YouTube: JavaScript do...while Loop', bn: 'YouTube: do...while লুপ টিউটোরিয়াল' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+do+while+loop+tutorial',
      },
    ],
  },

  'cf-for-in-of': {
    extraQuizzes: [
      {
        question: {
          en: 'What does `for (const x of [10, 20, 30])` iterate over?',
          bn: '`for (const x of [10, 20, 30])` কিসের ওপর লুপ চালায়?',
        },
        options: {
          en: ['The values: 10, 20, 30', 'The string indexes: "0", "1", "2"', 'Only the length 3', 'Object prototypes'],
          bn: ['মানগুলোর ওপর: 10, 20, 30', 'ইনডেক্স স্ট্রিংয়ের ওপর: "0", "1", "2"', 'শুধু দৈর্ঘ্য 3', 'প্রোটোটাইপ'],
        },
        correctIndex: 0,
        explanation: {
          en: '`for...of` iterates directly over values of iterables like Arrays, Strings, Sets, and Maps.',
          bn: 'for...of সরাসরি অ্যারে বা স্ট্রিংয়ের প্রতিটি মান (value) বের করে আনে।',
        },
      },
      {
        question: {
          en: 'What does `for (const k in { a: 1, b: 2 })` assign to `k`?',
          bn: '`for (const k in { a: 1, b: 2 })` লুপে `k`-এর মান কী কী হয়?',
        },
        options: {
          en: ['Property keys: "a", "b"', 'Property values: 1, 2', 'Arrays ["a", 1]', 'Booleans'],
          bn: ['প্রপার্টির কী (keys): "a", "b"', 'ভ্যালু: 1, 2', 'জোড়া অ্যারে', 'বুলিয়ান'],
        },
        correctIndex: 0,
        explanation: {
          en: '`for...in` enumerates an object’s property keys (as strings).',
          bn: 'for...in অবজেক্টের কী-গুলোর (property names) ওপর ঘোরে।',
        },
      },
      {
        question: {
          en: 'Why is `for...of` recommended over `for...in` for iterating Arrays?',
          bn: 'অ্যারে চালানোর জন্য `for...in`-এর চেয়ে `for...of` কেন বেশি নিরাপদ ও উপযোগী?',
        },
        options: {
          en: [
            '`for...of` gives array values directly in guaranteed index order, whereas `for...in` gives string keys and inherited properties',
            '`for...in` throws an error on numbers',
            '`for...of` deletes elements automatically',
            'They behave identically',
          ],
          bn: [
            '`for...of` সঠিক ক্রমে সরাসরি অ্যারের মান দেয়, কিন্তু `for...in` স্ট্রিং কী ও প্রোটোটাইপ প্রপার্টিও আনতে পারে',
            '`for...in` সংখ্যায় এরর দেয়',
            '`for...of` উপাদান মুছে দেয়',
            'দুটি একদম এক',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Use `for...of` for arrays/strings and `for...in` (or `Object.keys()`) for plain objects.',
          bn: 'অ্যারে ও স্ট্রিংয়ের জন্য `for...of`, আর অবজেক্টের জন্য `for...in` বা `Object.keys()` ব্যবহার করুন।',
        },
      },
      {
        question: {
          en: 'Can `for (const ch of "JS")` iterate through characters of a string?',
          bn: '`for (const ch of "JS")` দিয়ে কি একটি স্ট্রিংয়ের প্রতিটি অক্ষর পড়া যায়?',
        },
        options: {
          en: ['Yes, strings are iterable and yield "J" then "S"', 'No, TypeError occurs', 'It yields index 0 and 1', 'It reverses the string'],
          bn: ['হ্যাঁ, স্ট্রিং iterable হওয়ায় প্রথমে "J" ও পরে "S" পাওয়া যাবে', 'না, TypeError হবে', '০ ও ১ পাওয়া যাবে', 'উল্টে যাবে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Strings implement the iterable protocol, so `for...of` yields each character cleanly.',
          bn: 'স্ট্রিং iterable বলে `for...of` দিয়ে সহজেই প্রতিটি অক্ষর পাওয়া যায়।',
        },
      },
      {
        question: {
          en: 'What happens if you use `for...of` directly on a plain object `{ a: 1, b: 2 }`?',
          bn: 'একটি সাধারণ অবজেক্ট `{ a: 1, b: 2 }` এর ওপর সরাসরি `for...of` চালালে কী হয়?',
        },
        options: {
          en: [
            'TypeError: object is not iterable (use Object.keys/entries or for...in instead)',
            'It logs 1 and 2',
            'It logs "a" and "b"',
            'It converts the object to JSON',
          ],
          bn: [
            'TypeError: অবজেক্ট সরাসরি iterable নয় (Object.entries বা for...in ব্যবহার করতে হয়)',
            '১ ও ২ প্রিন্ট হয়',
            '"a" ও "b" প্রিন্ট হয়',
            'JSON হয়ে যায়',
          ],
        },
        correctIndex: 0,
        explanation: {
          en: 'Plain objects are not directly iterable with `for...of`; iterate `Object.keys(obj)` or `Object.entries(obj)` instead.',
          bn: 'সাধারণ অবজেক্টে `for...of` চালাতে চাইলে `Object.keys(obj)` বা `Object.entries(obj)` ব্যবহার করতে হয়।',
        },
      },
    ],
    codeExams: [
      {
        id: 'cf-for-in-of-exam-1',
        mode: 'script',
        title: { en: 'Exam 1: Count Vowels with for...of', bn: 'পরীক্ষা ১: for...of দিয়ে স্বরবর্ণ গণনা' },
        prompt: {
          en: 'Variable `text` is in scope. Using `for...of`, count how many English vowels (`a, e, i, o, u`, case-insensitive) appear in `text` and store the count in `result`.',
          bn: '`for...of` ব্যবহার করে `text` স্ট্রিংয়ে মোট কয়টি ইংরেজি স্বরবর্ণ (`a, e, i, o, u` ছোট বা বড় হাতের) আছে তা গুনে `result`-এ রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { text: 'JavaScript' },
        starterCode: `// Variable in scope: text\nlet result = 0;\n`,
        hint: {
          en: 'Iterate `for (const ch of text.toLowerCase())` and check `if ("aeiou".includes(ch)) result += 1;`.',
          bn: '`for (const ch of text.toLowerCase())` চালিয়ে `if ("aeiou".includes(ch)) result += 1;` লিখুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { text: 'JavaScript' }, expected: 3 },
          { id: 'v2', vars: { text: 'HELLO' }, expected: 2 },
        ],
        hiddenTests: [
          { id: 'h1', vars: { text: 'rhythm' }, expected: 0 },
          { id: 'h2', vars: { text: 'AEIOUaeiou' }, expected: 10 },
        ],
      },
      {
        id: 'cf-for-in-of-exam-2',
        mode: 'script',
        title: { en: 'Exam 2: Sum Numeric Object Values via for...in', bn: 'পরীক্ষা ২: for...in দিয়ে অবজেক্টের মান যোগ' },
        prompt: {
          en: 'Object `scores` is in scope. Using `for...in`, sum all numeric property values in `scores` and store the total in `result`.',
          bn: '`for...in` ব্যবহার করে `scores` অবজেক্টের ভেতরের সব সংখ্যাসূচক মানের যোগফল `result`-এ রাখুন।',
        },
        outputVar: 'result',
        sampleVars: { scores: { math: 90, js: 95, note: 'good' } },
        starterCode: `// Object in scope: scores\nlet result = 0;\n`,
        hint: {
          en: 'Check `if (typeof scores[key] === "number") result += scores[key];` inside `for (const key in scores)`.',
          bn: '`for (const key in scores)`-এ `typeof scores[key] === "number"` হলে যোগ করুন।',
        },
        visibleTests: [
          { id: 'v1', vars: { scores: { math: 90, js: 95, note: 'good' } }, expected: 185 },
          { id: 'v2', vars: { scores: { a: 10, b: 20, c: 30 } }, expected: 60 },
        ],
        hiddenTests: [
          { id: 'h1', vars: { scores: {} }, expected: 0 },
          { id: 'h2', vars: { scores: { name: 'Ali', points: 42 } }, expected: 42 },
        ],
      },
    ],
    resources: [
      {
        title: { en: 'MDN: for...of Statement', bn: 'MDN: for...of লুপ নির্দেশিকা' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of',
      },
      {
        title: { en: 'MDN: for...in Statement', bn: 'MDN: for...in লুপ নির্দেশিকা' },
        source: 'MDN Web Docs',
        type: 'article',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in',
      },
      {
        title: { en: 'YouTube: for...in vs for...of in JS', bn: 'YouTube: for...in বনাম for...of পার্থক্য' },
        source: 'YouTube',
        type: 'video',
        url: 'https://www.youtube.com/results?search_query=javascript+for+in+vs+for+of+tutorial',
      },
    ],
  },
};
