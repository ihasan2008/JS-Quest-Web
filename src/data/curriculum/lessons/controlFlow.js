export const CONTROL_FLOW_LESSONS = {
  'cf-if-else': {
    objectives: {
      en: [
        'Execute code conditionally using if and else blocks.',
        'Understand truthy and falsy evaluation inside condition parentheses.',
        'Use the concise ternary operator (? :) appropriately for simple two-way expressions.',
      ],
      bn: [
        'if ও else ব্লক ব্যবহার করে শর্তসাপেক্ষ কোড চালানো।',
        'প্রথম বন্ধনীর ভেতরে truthy ও falsy মান কীভাবে কাজ করে তা বোঝা।',
        'সহজ দুই পথের সিদ্ধান্তে সংক্ষিপ্ত টার্নারি অপারেটর (? :) ব্যবহার করা।',
      ],
    },
    concept: {
      en: 'An if / else statement creates a binary branch in program execution, running the first block when a condition is truthy and the else block otherwise.',
      bn: 'if / else স্টেটমেন্ট কোনো শর্ত সত্য নাকি মিথ্যা তার ওপর ভিত্তি করে প্রোগ্রামের দুটি ভিন্ন পথের মধ্যে ঠিক একটিকে বেছে নিয়ে চালায়।',
    },
    explanation: {
      en: `Without control flow, a JavaScript file simply runs every line from top to bottom. The if statement introduces decision-making: JavaScript evaluates the expression inside if (...) and converts it to a Boolean. If the result is true (or any truthy value), the code inside the curly braces executes; if it is false (or falsy: false, 0, -0, "", null, undefined, NaN), the if block is skipped.

Adding an else clause provides a guaranteed fallback branch when the if condition fails. Because if and else are mutually exclusive, exactly one of the two blocks will run—never both, and never neither. This makes if / else ideal for binary checks such as pass vs. fail, even vs. odd, or authenticated vs. guest.

For simple value selection (like choosing between two labels or numbers), JavaScript also offers the ternary conditional operator: condition ? valueIfTrue : valueIfFalse. Reserve ternary expressions for short single-line assignments, and always use full if / else blocks when executing multi-line statements.`,
      bn: `কন্ট্রোল ফ্লো ছাড়া কোড কেবল ওপর থেকে নিচে সরলরেখায় চলে। if স্টেটমেন্ট প্রোগ্রামে সিদ্ধান্ত নেওয়ার ক্ষমতা দেয়: JavaScript প্রথমে if (...) বন্ধনীর ভেতরের শর্তটি পরীক্ষা করে। শর্তটি true (বা truthy) হলে এর ভেতরের কোড ব্লক চলে; আর মিথ্যা (বা falsy: false, 0, "", null, undefined, NaN) হলে প্রথম ব্লক বাদ পড়ে।

এর সাথে else যুক্ত করলে শর্ত মিথ্যা হলে কী কাজ হবে তা নির্ধারণ করা যায়। একটি if / else জোড়ায় দুটি ব্লকের মধ্যে ঠিক একটিই চলবে—কখনোই দুটি একসাথে চলবে না বা দুটিই বাদ পড়বে না। তাই পাস-ফেল, জোড়-বিজোড় বা লগইন যাচাইয়ের মতো দুই-মুখী সিদ্ধান্তে এটি ব্যবহৃত হয়।

ছোটখাটো এক-লাইনের মান নির্বাচনের জন্য সংক্ষিপ্ত টার্নারি অপারেটর (condition ? trueVal : falseVal) ব্যবহার করা যায়। তবে একাধিক কাজের স্টেটমেন্ট থাকলে সবসময় পূর্ণাঙ্গ if / else ব্লক লেখাই উত্তম।`,
    },
    keyPoints: {
      en: [
        'Mutually Exclusive Paths: In an if / else pair, either the if body runs or the else body runs—never both.',
        'Always Use Braces { }: Even for single-line bodies, wrapping blocks in { } prevents accidental indentation bugs.',
        'Early Return Pattern: Inside functions, checking invalid input with if (!valid) return; avoids deep nested if/else pyramids.',
        'Falsy Values Awareness: Remember there are exactly 7 falsy values in JS (false, 0, -0, 0n, "", null, undefined, NaN).',
      ],
      bn: [
        'একটি মাত্র পথ: if / else-এ সবসময় ঠিক একটি ব্লকই কার্যকর হবে।',
        'সর্বদা কার্লি ব্রেস { } ব্যবহার: এক লাইনের কোড হলেও { } দিলে ভবিষ্যতে কোড যোগ করলে বাগ হয় না।',
        'আর্লি রিটার্ন কৌশল: ফাংশনের ভেতরে শুরুতেই ভুল শর্ত যাচাই করে return করলে অতিরিক্ত নেস্টেড if/else এড়ানো যায়।',
        'Falsy মান মনে রাখা: false, 0, "", null, undefined ও NaN শর্তে মিথ্যা হিসেবে গণ্য হয়।',
      ],
    },
    commonMistakes: {
      en: [
        'Putting a semicolon right after if (condition); — this creates an empty statement so the following block always runs unconditionally!',
        'Writing assignment (=) instead of strict equality (===) inside the condition.',
        'Repeating redundant comparisons like if (isReady === true) instead of simply if (isReady).',
      ],
      bn: [
        'if (condition); এভাবে শেষে ভুল করে সেমিকোলন দেওয়া—এতে শর্ত ছাড়াই পরের ব্লকটি সবসময় চলে যাবে!',
        'তুলনা করার জায়গায় === না লিখে = লেখা।',
        'বুলিয়ান ভেরিয়েবল থাকতেও অকারণে if (isReady === true) লেখা (if (isReady) যথেষ্ট)।',
      ],
    },
    realWorldUse: {
      en: 'Every login gate, form error check, age restriction validator, and shopping cart free-shipping threshold relies on if / else branching.',
      bn: 'লগইন অনুমোদন, ফর্ম ভ্যালিডেশন, বয়স যাচাই এবং শপিং কার্টে ফ্রি-ডেলিভারি পাওয়ার শর্ত সবই if / else দিয়ে তৈরি হয়।',
    },
    syntax: `if (condition) {
  // runs when condition is truthy
} else {
  // runs when condition is falsy
}`,
    examples: [
      {
        title: { en: 'Pass or Retry Decision', bn: 'পাস বা পুনরায় চেষ্টার সিদ্ধান্ত' },
        code: `const score = 72;
if (score >= 60) {
  console.log("Passed");
} else {
  console.log("Try again");
}`,
        explanation: {
          en: 'Because 72 >= 60 is true, "Passed" is logged and the else branch is skipped.',
          bn: '72 >= 60 সত্য হওয়ায় "Passed" প্রিন্ট হবে এবং else অংশটি চলবে না।',
        },
      },
      {
        title: { en: 'Concise Ternary Expression', bn: 'টার্নারি অপারেটরে সংক্ষিপ্ত সিদ্ধান্ত' },
        code: `const cartTotal = 1200;
const shippingFee = cartTotal >= 1000 ? 0 : 60;
console.log("Shipping:", shippingFee); // 0`,
        explanation: {
          en: 'When assigning one of two values based on a simple condition, ? : keeps code concise without a multi-line if/else.',
          bn: 'সহজ শর্তে দুটি মানের একটি বেছে নিতে টার্নারি অপারেটর (? :) কোডকে ছোট ও স্পষ্ট রাখে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What will be printed?', bn: 'কী প্রিন্ট হবে?' },
      code: `const temp = 18;
if (temp > 25) {
  console.log("Warm");
} else {
  console.log("Cool");
}`,
      options: ['Cool', 'Warm', 'WarmCool', 'Nothing'],
      correctIndex: 0,
      explanation: {
        en: '18 > 25 is false, so execution enters the else block and logs "Cool".',
        bn: '18 > 25 মিথ্যা হওয়ায় else ব্লকের "Cool" প্রিন্ট হবে।',
      },
    },
    guidedPractice: {
      title: { en: 'Even or Odd Checker', bn: 'জোড় বা বিজোড় নির্ণয়' },
      instructions: {
        en: 'Use num % 2 === 0 inside an if / else statement to log "Even" or "Odd".',
        bn: 'if / else-এ num % 2 === 0 শর্ত দিয়ে "Even" বা "Odd" প্রিন্ট করুন।',
      },
      starterCode: `const num = 9;\nif (num % 2 === 0) {\n  console.log("Even");\n} else {\n  console.log("Odd");\n}`,
      solutionHint: {
        en: '9 % 2 is 1, so the else branch prints "Odd".',
        bn: '9 % 2 = 1 হওয়ায় else ব্লক "Odd" প্রিন্ট করবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'When does the else block execute?',
          bn: 'else ব্লকের কোড কখন রান হয়?',
        },
        options: {
          en: ['Only when the if condition is falsy', 'Always after the if block', 'Only before the if block', 'Whenever a loop ends'],
          bn: ['শুধুমাত্র যখন if শর্তটি মিথ্যা হয়', 'সবসময় if ব্লকের পরে', 'if ব্লকের আগে', 'যখন লুপ শেষ হয়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'The else branch is an alternative path that executes only if the if condition evaluates to falsy.',
          bn: 'if শর্তটি মিথ্যা হলেই কেবল else ব্লকের কোড কার্যকর হয়।',
        },
      },
    ],
  },

  'cf-else-if': {
    objectives: {
      en: [
        'Handle three or more mutually exclusive conditions using else if chains.',
        'Order overlapping numeric thresholds from strictest to broadest.',
        'Include a clean final else fallback for unexpected values.',
      ],
      bn: [
        'তিন বা ততোধিক শর্তের জন্য else if চেইন ব্যবহার করা।',
        'একাধিক সংখ্যার সীমা যাচাইয়ে শর্তগুলোর সঠিক ক্রম বজায় রাখা।',
        'সব শেষে অনাকাঙ্ক্ষিত ইনপুটের জন্য else ফলব্যাক রাখা।',
      ],
    },
    concept: {
      en: 'An else if ladder tests multiple conditions sequentially from top to bottom and executes only the first matching branch.',
      bn: 'else if চেইন একাধিক শর্তকে ওপর থেকে নিচে একে একে পরীক্ষা করে এবং প্রথম যে শর্তটি সত্য হয় শুধুমাত্র সেটিই চালায়।',
    },
    explanation: {
      en: `Many problems have more than two outcomes—such as letter grades (A, B, C, D, F), tax brackets, or shipping tiers. Chaining else if blocks lets you evaluate any number of sequential conditions cleanly.

Execution moves strictly top to bottom: JavaScript checks the first if; if false, it checks the first else if; and so on until one matches or the final else fallback runs. Crucially, the moment ONE condition succeeds, JavaScript runs that block and immediately exits the entire ladder—ignoring all subsequent branches even if their conditions would also be true.

Because of this first-match rule, condition order is critical whenever ranges overlap. For example, if you check score >= 60 before score >= 90, a score of 95 will trigger the >= 60 branch and never reach the >= 90 branch! Always order descending thresholds from highest to lowest (90, 80, 70, 60) or ascending thresholds from lowest to highest.`,
      bn: `অনেক সমস্যায় দুটি নয় বরং একাধিক ফলাফল থাকে—যেমন পরীক্ষার গ্রেড (A+, A, B, C), আয়করের স্তর বা ডিসকাউন্ট ক্যাটাগরি। এ ধরনের বহু-মুখী সিদ্ধান্তের জন্য else if চেইন ব্যবহৃত হয়।

JavaScript শর্তগুলো ওপর থেকে নিচে একে একে পরীক্ষা করে। যে শর্তটি প্রথম সত্য হয়, কেবল সেই ব্লকের কোডটিই চলে এবং চেইনের নিচের বাকি সব else if ও else অংশ সম্পূর্ণ বাদ পড়ে—এমনকি নিচের কোনো শর্ত সত্য হতে পারলেও সেটি আর দেখা হয় না।

এই "প্রথম মিল" নিয়মের কারণে শর্তের ক্রম সাজানো খুবই গুরুত্বপূর্ণ। যেমন গ্রেড নির্ণয়ে যদি score >= 60 আগে এবং score >= 90 পরে লেখেন, তবে 95 নম্বর পেলেও প্রথম শর্তে আটকে গিয়ে ভুল গ্রেড আসবে! তাই সবসময় সর্বোচ্চ সীমা (90, তারপর 80, তারপর 70) থেকে শুরু করে নিচে নামতে হয়।`,
    },
    keyPoints: {
      en: [
        'First Match Wins: At most one branch executes per run through an if / else if / else ladder.',
        'Order Overlapping Ranges Carefully: Put the strictest/highest threshold first (e.g., >= 90 before >= 80).',
        'Write Independent Checks for Non-Exclusive Rules: If multiple branches should trigger simultaneously, use separate if statements instead of else if.',
        'Catch-All else: Ending with an else clause guarantees edge cases or invalid inputs are handled gracefully.',
      ],
      bn: [
        'প্রথম সত্য শর্তই চূড়ান্ত: পুরো চেইনে একবারে সর্বোচ্চ একটি ব্লকই চলে।',
        'সীমার ক্রম সাজানো: বড় সীমা (>= 90) আগে এবং ছোট সীমা (>= 70) পরে রাখুন।',
        'একাধিক ফলাফল চাইলে আলাদা if: যদি একসাথে একাধিক শর্তই চালানো দরকার হয়, তবে else if না লিখে আলাদা আলাদা if ব্যবহার করুন।',
        'শেষ else ব্লক: অপ্রত্যাশিত মান সামলাতে শেষে একটি else রাখা ভালো অভ্যাস।',
      ],
    },
    commonMistakes: {
      en: [
        'Putting a broad condition like n > 10 before a narrower condition like n > 50, making the second branch unreachable dead code.',
        'Writing two separate if statements when only one outcome should apply—causing both branches to print.',
        'Typing elseif as one word (valid in PHP/Python elif, but a SyntaxError in JavaScript—always write else if with a space).',
      ],
      bn: [
        'বড় শর্ত আগে না দিয়ে ছোট বা সাধারণ শর্ত আগে লেখা (যেমন >= 60 আগে লেখা), ফলে পরের শাখাটি কখনোই কাজ করে না।',
        'else if-এর বদলে আলাদা আলাদা if লিখে একই সাথে দুটি ফলাফল প্রিন্ট হয়ে যাওয়া।',
        'JavaScript-এ else এবং if-এর মাঝে স্পেস না দিয়ে elseif লেখা (এটি SyntaxError দেবে)।',
      ],
    },
    realWorldUse: {
      en: 'Grading systems, progressive tax/fee calculators, HTTP status category handlers, and FizzBuzz algorithmic problems all depend on well-ordered else if chains.',
      bn: 'রেজাল্ট গ্রেডিং, ট্যাক্স বা ডেলিভারি চার্জ স্ল্যাব নির্ণয় এবং FizzBuzz-এর মতো প্রোগ্রামিং সমস্যা সমাধানে else if ব্যবহৃত হয়।',
    },
    syntax: `if (score >= 90) {
  console.log("A");
} else if (score >= 80) {
  console.log("B");
} else {
  console.log("C");
}`,
    examples: [
      {
        title: { en: 'Grading Scale', bn: 'গ্রেড নির্ণয়' },
        code: `const marks = 85;
if (marks >= 90) {
  console.log("A+");
} else if (marks >= 80) {
  console.log("A");
} else if (marks >= 70) {
  console.log("B");
} else {
  console.log("Keep Practicing");
}`,
        explanation: {
          en: '85 fails >= 90, matches >= 80, prints "A", and skips >= 70 and else.',
          bn: '85 >= 90 মিথ্যা, তবে 85 >= 80 সত্য হওয়ায় "A" প্রিন্ট হবে এবং পরের শর্তগুলো বাদ পড়বে।',
        },
      },
      {
        title: { en: 'FizzBuzz Divisibility Order', bn: 'FizzBuzz-এ শর্তের সঠিক ক্রম' },
        code: `const n = 15;
if (n % 3 === 0 && n % 5 === 0) {
  console.log("FizzBuzz");
} else if (n % 3 === 0) {
  console.log("Fizz");
} else if (n % 5 === 0) {
  console.log("Buzz");
} else {
  console.log(n);
}`,
        explanation: {
          en: 'Checking divisibility by both 3 and 5 FIRST ensures 15 logs "FizzBuzz" instead of stopping early at "Fizz".',
          bn: '৩ ও ৫ উভয় দিয়ে ভাগ যায় কিনা তা সবার আগে পরীক্ষা করায় ১৫-এর জন্য "FizzBuzz" প্রিন্ট হয়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What is printed for n = 15?', bn: 'n = 15 হলে কী প্রিন্ট হবে?' },
      code: `const n = 15;
if (n > 5) {
  console.log("Above 5");
} else if (n > 10) {
  console.log("Above 10");
}`,
      options: ['Above 5', 'Above 10', 'Above 5 and Above 10', 'Nothing'],
      correctIndex: 0,
      explanation: {
        en: 'Because n > 5 is tested first and is true, "Above 5" runs and "Above 10" is never checked!',
        bn: 'প্রথমেই n > 5 সত্য হওয়ায় "Above 5" প্রিন্ট হবে এবং পরের শর্ত আর পরীক্ষা হবে না।',
      },
    },
    guidedPractice: {
      title: { en: 'Classify Number Sign', bn: 'সংখ্যার চিহ্ন নির্ণয় করুন' },
      instructions: {
        en: 'Print "Positive", "Negative", or "Zero" using if / else if / else.',
        bn: 'if / else if / else দিয়ে সংখ্যাটি "Positive", "Negative" নাকি "Zero" তা নির্ণয় করুন।',
      },
      starterCode: `const num = 0;\nif (num > 0) {\n  console.log("Positive");\n} else if (num < 0) {\n  console.log("Negative");\n} else {\n  console.log("Zero");\n}`,
      solutionHint: {
        en: 'Zero is neither > 0 nor < 0, so it reaches the final else.',
        bn: '0 শূন্য হওয়ায় প্রথম দুটি শর্ত মিথ্যা হবে এবং else ব্লক চলবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'In an if / else if / else chain, how many branches can execute in a single run?',
          bn: 'একটি if / else if / else চেইনে একবারে সর্বোচ্চ কয়টি ব্লক রান হতে পারে?',
        },
        options: {
          en: ['At most one', 'All matching branches', 'Always two', 'Zero only'],
          bn: ['সর্বোচ্চ একটি', 'সব মিল হওয়া ব্লকগুলো', 'সবসময় দুটি', 'কোনোটিই নয়'],
        },
        correctIndex: 0,
        explanation: {
          en: 'As soon as one branch condition is truthy, the rest of the chain is bypassed.',
          bn: 'যেকোনো একটি শাখা সত্য হলেই পুরো চেইনের কাজ শেষ হয়ে যায়।',
        },
      },
    ],
  },

  'cf-switch': {
    objectives: {
      en: [
        'Compare a single expression against multiple exact cases using switch.',
        'Prevent accidental fall-through bugs using break (or return inside functions).',
        'Group multiple cases cleanly and provide a default fallback.',
      ],
      bn: [
        'একটি নির্দিষ্ট মানের সাথে একাধিক কেস মেলাতে switch ব্যবহার করা।',
        'break (বা ফাংশনের ভেতর return) ব্যবহার করে fall-through বাগ প্রতিরোধ করা।',
        'একাধিক কেস একসাথে গ্রুপ করা ও default ব্যবহার করা।',
      ],
    },
    concept: {
      en: 'A switch statement dispatches execution to a matching case clause by comparing a single expression using strict equality (===).',
      bn: 'switch স্টেটমেন্ট একটি নির্দিষ্ট মানকে স্ট্রিক্ট ইকুয়ালিটি (===) দিয়ে একাধিক case-এর সাথে মিলিয়ে সঠিক কোড ব্লকটি চালায়।',
    },
    explanation: {
      en: `When you are comparing the same variable against many exact values—such as menu commands, user roles, or days of the week—a switch statement is often cleaner and easier to scan than a long else if chain. JavaScript evaluates the switch (expr) once and jumps directly to the first case whose value matches with ===.

One famous rule in switch statements is fall-through: once a case matches, execution keeps flowing downward through every subsequent case until JavaScript hits a break statement, a return statement, or the end of the switch block. Forgetting break causes the next case's code to run unexpectedly! On the other hand, intentional empty case stacking (like case "Sat": case "Sun":) lets multiple inputs share the exact same block.

Note also that all cases inside one switch share a single block scope unless you wrap an individual case in { } curly braces. Always include a default clause at the bottom to handle unexpected inputs safely.`,
      bn: `যখন একই ভেরিয়েবলকে অনেকগুলো নির্দিষ্ট মানের সাথে মেলাতে হয়—যেমন মেনু কমান্ড, ইউজার রোল, বা সপ্তাহের দিন—তখন লম্বা else if চেইনের বদলে switch ব্যবহার করা অনেক বেশি পরিচ্ছন্ন। JavaScript প্রথমে switch-এর মানটি বের করে এবং === নিয়মে মিল থাকা case-এ সরাসরি চলে যায়।

switch স্টেটমেন্টের একটি অত্যন্ত গুরুত্বপূর্ণ আচরণ হলো fall-through: কোনো একটি case মিলে গেলে সেখান থেকে কোড নিচের দিকে চলতেই থাকে যতক্ষণ না break বা return পায়! তাই প্রতিটি case-এর শেষে break না দিলে পরের case-এর কোডও অকারণে চলে যাবে। তবে একাধিক কেসে একই কাজ করাতে চাইলে ইচ্ছাকৃতভাবে পরপর case লিখে একটি সাধারণ ব্লক ব্যবহার করা যায় (যেমন case "Sat": case "Sun":)।

কোনো case-এর ভেতরেই নতুন let বা const ডিক্লেয়ার করতে হলে সেই case-কে { } ব্লকের ভেতর রাখা ভালো, কারণ পুরো switch-এর স্কোপ একটিই। সবশেষে অপ্রত্যাশিত মান সামলাতে default রাখা উচিত।`,
    },
    keyPoints: {
      en: [
        'Strict Matching (===): case "1": will NOT match the number 1.',
        'Break Prevents Fall-Through: End every non-empty case with break (or return inside a function).',
        'Intentional Grouping: Stack empty cases (case "a": case "e":) when several values share one handler.',
        'Switch vs. If/Else: Use switch for exact discrete values, and if / else if for numeric ranges (score >= 80).',
      ],
      bn: [
        'স্ট্রিক্ট মিল (===): case "1": এবং সংখ্যা 1 কখনোই মিলবে না।',
        'break বাধ্যতামূলক: পরের কেসে পড়া আটকাতে প্রতিটি কেসের শেষে break; বা ফাংশনে return দিন।',
        'গ্রুপিং সুবিধা: একাধিক কেসের কাজ এক হলে পরপর case লিখে শেষে একটি সাধারণ কোড লেখা যায়।',
        'কখন কোনটি ব্যবহার: নির্দিষ্ট মানের জন্য switch এবং সংখ্যার সীমার (> বা <) জন্য if / else if ব্যবহার করুন।',
      ],
    },
    commonMistakes: {
      en: [
        'Omitting break; at the end of a case and wondering why two or three cases execute together.',
        'Trying to write range conditions like case score >= 80: inside switch (score)—because score >= 80 evaluates to a Boolean, it does not match numeric score!',
        'Declaring const x inside two different cases without wrapping each case in { }, causing a "Identifier has already been declared" SyntaxError.',
      ],
      bn: [
        'case-এর শেষে break; দিতে ভুলে যাওয়া, যার ফলে নিচের case-ও রান হয়ে যায়।',
        'switch (score)-এ case score >= 80: লেখার চেষ্টা করা—এভাবে রেঞ্জ পরীক্ষা করা যায় না।',
        'আলাদা আলাদা case-এ { } ছাড়াই একই নামে const বা let ভেরিয়েবল ডিক্লেয়ার করা।',
      ],
    },
    realWorldUse: {
      en: 'State machines, Redux/useReducer action dispatchers, keyboard shortcut handlers (key === "ArrowUp"), and CLI command routers frequently use switch.',
      bn: 'গেমের স্টেট মেশিন, কীবোর্ড শর্টকাট হ্যান্ডলার (ArrowUp/ArrowDown), এবং মেনু বা রিডিউসার অ্যাকশন রাউটিংয়ে switch ব্যাপকভাবে ব্যবহৃত হয়।',
    },
    syntax: `switch (day) {
  case "Mon":
    console.log("Start of week");
    break;
  default:
    console.log("Regular day");
}`,
    examples: [
      {
        title: { en: 'Command Dispatcher', bn: 'কমান্ড ডিসপ্যাচার' },
        code: `const role = "editor";
switch (role) {
  case "admin":
    console.log("Full access");
    break;
  case "editor":
    console.log("Can edit content");
    break;
  default:
    console.log("Read only");
}`,
        explanation: {
          en: 'Matches "editor", prints "Can edit content", and exits at break.',
          bn: '"editor" কেসের সাথে মিলে যাওয়ায় "Can edit content" প্রিন্ট করে break-এ থেমে যায়।',
        },
      },
      {
        title: { en: 'Grouped Cases for Weekends', bn: 'একাধিক কেস একসাথে গ্রুপ করা' },
        code: `const day = "Sat";
switch (day) {
  case "Fri":
  case "Sat":
    console.log("Weekend!");
    break;
  default:
    console.log("Workday");
}`,
        explanation: {
          en: 'Stacking case "Fri": and case "Sat": without a break between them handles both days with one shared block.',
          bn: 'Fri ও Sat-কে পরপর সাজিয়ে দুটি দিনের জন্যই একই "Weekend!" কোড চালানো হয়েছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What prints when break is omitted in case 1?', bn: 'case 1-এ break না থাকলে কী প্রিন্ট হবে?' },
      code: `const level = 1;
switch (level) {
  case 1:
    console.log("One");
  case 2:
    console.log("Two");
    break;
  default:
    console.log("Other");
}`,
      options: ['One and Two', 'One only', 'Two only', 'Other'],
      correctIndex: 0,
      explanation: {
        en: 'Without break in case 1, execution falls straight through into case 2 and prints both "One" and "Two".',
        bn: 'case 1-এ break না থাকায় কোড সরাসরি case 2-এর ভেতরেও ঢুকে পড়ে এবং One ও Two দুটিই প্রিন্ট করে।',
      },
    },
    guidedPractice: {
      title: { en: 'Traffic Signal Switch', bn: 'ট্রাফিক সিগন্যাল সুইচ লিখুন' },
      instructions: {
        en: 'Write a switch statement for color ("red", "yellow", "green") with break on each case.',
        bn: 'color-এর মান অনুযায়ী সঠিক বার্তা প্রিন্ট করতে switch ব্যবহার করুন।',
      },
      starterCode: `const color = "green";\nswitch (color) {\n  case "red":\n    console.log("Stop");\n    break;\n  case "green":\n    console.log("Go");\n    break;\n  default:\n    console.log("Caution");\n}`,
      solutionHint: {
        en: 'Each case ends with break; to stop fall-through.',
        bn: 'প্রতিটি case-এর শেষে break; লিখতে ভুলবেন না।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'How does switch compare the expression against each case value?',
          bn: 'switch স্টেটমেন্ট কোন অপারেটরের মতো করে case-এর মান মেলায়?',
        },
        options: {
          en: ['Strict equality (===)', 'Loose equality (==)', 'Greater than (>)', 'Assignment (=)'],
          bn: ['স্ট্রিক্ট ইকুয়ালিটি (===)', 'লুজ ইকুয়ালিটি (==)', 'বৃহত্তর চিহ্ন (>)', 'অ্যাসাইনমেন্ট (=)'],
        },
        correctIndex: 0,
        explanation: {
          en: 'JavaScript switch statements use strict equality (===), meaning types must match.',
          bn: 'switch স্টেটমেন্ট === নিয়মে মান এবং টাইপ উভয়ই মেলায়।',
        },
      },
    ],
  },

  'cf-for': {
    objectives: {
      en: [
        'Write a standard for loop with initializer, condition, and update step.',
        'Trace loop counters forward, backward, and with custom steps.',
        'Control loop flow cleanly using break and continue.',
      ],
      bn: [
        'ইনিশিয়ালাইজার, শর্ত ও আপডেটসহ আদর্শ for লুপ লেখা।',
        'সামনে, পেছনে এবং নির্দিষ্ট ধাপে লুপের মান ট্রেস করা।',
        'লুপের ভেতর break ও continue ব্যবহার করে প্রবাহ নিয়ন্ত্রণ করা।',
      ],
    },
    concept: {
      en: 'A for loop repeats a block of code a known or countable number of times using a dedicated counter variable declared in its header.',
      bn: 'কোনো কাজ নির্দিষ্ট সংখ্যক বার পুনরাবৃত্তি করতে একটি কাউন্টার ভেরিয়েবলসহ for লুপ ব্যবহৃত হয়।',
    },
    explanation: {
      en: `The classic for loop header brings three loop-control pieces together in one compact line: for (initialization; condition; update). First, initialization (let i = 0) runs once before the loop starts. Second, JavaScript tests condition (i < 5); if true, the loop body runs. Third, after the body finishes, update (i++) runs, and the condition is checked again.

Notice that the counter variable declared with let belongs strictly to the loop scope—it cannot accidentally leak outside the loop. By adjusting the three parts, you can count up (i++), count down (i--), skip by steps (i += 2), or walk through array indices from 0 to arr.length - 1.

Inside any loop, two keywords give fine-grained control: continue skips the rest of the current iteration and jumps straight to the update step, while break exits the loop immediately—very useful when searching for a target item and stopping as soon as it is found.`,
      bn: `আদর্শ for লুপের হেডারে তিনটি অংশ থাকে: for (শুরু; শর্ত; পরিবর্তন)। প্রথম অংশে (let i = 0) কাউন্টারটি একবার সেট হয়। দ্বিতীয় অংশে প্রতি ধাপের শুরুতে শর্ত (i < 5) পরীক্ষা হয়; সত্য হলে লুপের মূল বডি চলে। বডির কাজ শেষে তৃতীয় অংশ (i++) কাউন্টারের মান আপডেট করে এবং আবার শর্ত যাচাইয়ে ফিরে যায়।

লুপের ভেতর let দিয়ে তৈরি কাউন্টার কেবল ওই লুপের মধ্যেই সীমাবদ্ধ থাকে, বাইরে থেকে তা অ্যাক্সেস করা যায় না। এই তিনটি অংশ বদলে আপনি সামনের দিকে (i++), উল্টো দিকে (i--), কিংবা ২ ঘর করে লাফিয়ে (i += 2) গুনতে পারেন—অথবা অ্যারের ০ থেকে length - 1 ইনডেক্স পর্যন্ত ঘুরতে পারেন।

লুপের ভেতর দুটি বিশেষ কীওয়ার্ড রয়েছে: continue বর্তমান ধাপের বাকি কোড বাদ দিয়ে সরাসরি পরের ধাপে চলে যায়, আর break পুরো লুপকে তৎক্ষণাৎ থামিয়ে বাইরে বেরিয়ে আসে (যেমন অ্যারেতে কিছু খুঁজে পাওয়া মাত্রই লুপ থামানো)।`,
    },
    keyPoints: {
      en: [
        'Execution Cycle: Init (once) -> Condition -> Body -> Update -> Condition -> ...',
        'Off-by-One Caution: Looping an array of length N runs from i = 0 while i < N (NOT i <= N, which accesses undefined at arr[N]).',
        'break vs. continue: break exits the loop entirely; continue skips only the current pass.',
        'Declare Counter with let, Never const: The counter is reassigned on every iteration, so const i = 0 fails.',
      ],
      bn: [
        'কাজের ক্রম: শুরু (একবার) -> শর্ত -> বডি -> আপডেট -> শর্ত ...।',
        'Off-by-One সতর্কতা: N দৈর্ঘ্যের অ্যারের জন্য i = 0 থেকে i < N পর্যন্ত চালাতে হয়; i <= N দিলে শেষ ধাপে undefined আসবে।',
        'break বনাম continue: break পুরো লুপ থামিয়ে দেয়, আর continue শুধু বর্তমান ধাপটি এড়িয়ে পরের ধাপে যায়।',
        'const নয়, let ব্যবহার করুন: যেহেতু i-এর মান প্রতিবার বদলায়, তাই let i = 0 লিখতে হবে।',
      ],
    },
    commonMistakes: {
      en: [
        'Writing i <= arr.length instead of i < arr.length, going one element past the end of the array.',
        'Creating an infinite loop by decrementing instead of incrementing (for (let i = 0; i < 5; i--)).',
        'Using commas instead of semicolons inside the header (for (let i = 0, i < 5, i++) causes a SyntaxError).',
      ],
      bn: [
        'অ্যারে লুপ করার সময় i < arr.length-এর বদলে ভুল করে i <= arr.length লেখা।',
        'শর্তের বিপরীত দিকে আপডেট লিখে ফেলা (যেমন i < 5 রেখে i-- দেওয়া), যা অসীম লুপ তৈরি করে।',
        'লুপের তিনটি অংশের মাঝে সেমিকোলন (;) না দিয়ে কমা (,) দেওয়া।',
      ],
    },
    realWorldUse: {
      en: 'Classic for loops power array index algorithms (two-pointer scans, reversing arrays, dynamic programming tables), multiplication tables, and fixed-count simulations.',
      bn: 'অ্যারের ইনডেক্সভিত্তিক অ্যালগরিদম, নামতা তৈরি, গ্রিড বা ম্যাট্রিক্স প্রসেসিং এবং নির্দিষ্ট সংখ্যক বার কোনো হিসাব চালানোর কাজে for লুপ ব্যবহৃত হয়।',
    },
    syntax: `for (let i = 1; i <= 5; i++) {
  console.log(i);
}`,
    examples: [
      {
        title: { en: 'Summing 1 to 5', bn: '১ থেকে ৫ পর্যন্ত যোগফল' },
        code: `let sum = 0;
for (let i = 1; i <= 5; i++) {
  sum += i;
}
console.log(sum); // 15`,
        explanation: {
          en: 'Each iteration adds i (1, 2, 3, 4, 5) into sum, yielding 15.',
          bn: 'লুপের প্রতিটি ধাপে i-এর মান (১ থেকে ৫) sum-এর সাথে যোগ হয়ে ১৫ হয়।',
        },
      },
      {
        title: { en: 'Skipping Even Numbers with continue', bn: 'continue দিয়ে জোড় সংখ্যা বাদ দেওয়া' },
        code: `for (let i = 1; i <= 6; i++) {
  if (i % 2 === 0) continue;
  console.log("Odd:", i);
}`,
        explanation: {
          en: 'Whenever i is even, continue skips console.log and jumps to i++ for the next iteration.',
          bn: 'i জোড় হলে continue পরের লাইনটি বাদ দিয়ে সরাসরি পরবর্তী ধাপে চলে যায়, ফলে কেবল বিজোড় সংখ্যা প্রিন্ট হয়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'How many times does console.log run?', bn: 'console.log মোট কতবার চলবে?' },
      code: `for (let i = 0; i < 4; i += 2) {
  console.log(i);
}`,
      options: ['2 times (0, 2)', '4 times (0, 1, 2, 3)', '3 times (0, 2, 4)', '1 time'],
      correctIndex: 0,
      explanation: {
        en: 'i starts at 0 (prints 0), becomes 2 (prints 2), then becomes 4 which fails 4 < 4.',
        bn: 'প্রথমে i=0, পরে i=2 প্রিন্ট হয়; এরপর i=4 হলে শর্ত 4 < 4 মিথ্যা হওয়ায় লুপ থেমে যায়।',
      },
    },
    guidedPractice: {
      title: { en: 'Countdown Loop', bn: 'উল্টো গণনার লুপ লিখুন' },
      instructions: {
        en: 'Write a for loop that counts down from 3 to 1.',
        bn: '3 থেকে 1 পর্যন্ত উল্টো গণনা করে প্রিন্ট করার জন্য for লুপ লিখুন।',
      },
      starterCode: `for (let i = 3; i >= 1; i--) {\n  console.log(i);\n}`,
      solutionHint: {
        en: 'Initialize i = 3, keep looping while i >= 1, and decrement with i--.',
        bn: 'i = 3 দিয়ে শুরু করুন, শর্ত দিন i >= 1 এবং শেষে i-- ব্যবহার করুন।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which part of a for loop runs only once before iterations begin?',
          bn: 'for লুপের কোন অংশটি লুপ শুরু হওয়ার আগে মাত্র একবার চলে?',
        },
        options: {
          en: ['Initialization (let i = 0)', 'Condition (i < 5)', 'Update (i++)', 'Loop body'],
          bn: ['ইনিশিয়ালাইজেশন (let i = 0)', 'শর্ত (i < 5)', 'আপডেট (i++)', 'লুপের মূল বডি'],
        },
        correctIndex: 0,
        explanation: {
          en: 'The initialization expression runs once at the start of the for loop.',
          bn: 'ইনিশিয়ালাইজেশন অংশটি লুপের শুরুতে একবারই কার্যকর হয়।',
        },
      },
    ],
  },

  'cf-while': {
    objectives: {
      en: [
        'Repeat a code block as long as a condition remains truthy using while.',
        'Recognize when while is cleaner than a counted for loop.',
        'Prevent infinite loops by ensuring state progresses toward termination.',
      ],
      bn: [
        'শর্ত সত্য থাকা পর্যন্ত while লুপ ব্যবহার করে কোড চালানো।',
        'কখন for-এর বদলে while লুপ বেশি উপযোগী তা বোঝা।',
        'লুপের ভেতরে শর্ত পরিবর্তন করে অসীম লুপ (infinite loop) এড়ানো।',
      ],
    },
    concept: {
      en: 'A while loop repeats as long as a pre-checked condition evaluates to true, making it ideal when the required number of iterations is unknown ahead of time.',
      bn: 'কতবার লুপ ঘুরবে তা আগে থেকে জানা না থাকলে while লুপ ব্যবহার করা হয়—যতক্ষণ প্রদত্ত শর্ত সত্য থাকে, লুপ চলতেই থাকে।',
    },
    explanation: {
      en: `Whereas a for loop excels when you know the exact count or range beforehand, a while loop shines when repetition depends on a dynamic condition—such as dividing a number until it reaches 0, walking linked nodes until null, or retrying until success.

while is a pre-test loop: JavaScript checks the condition BEFORE entering the body on every pass. If the condition is false on the very first check, the body executes zero times. Every time the body finishes, JavaScript returns to the top and tests the condition again.

Because the update step is written manually inside the loop body rather than in a dedicated header, your most important responsibility with a while loop is guaranteeing progress toward termination. If the condition variable never changes—or moves in the wrong direction—the browser tab or script will hang in an infinite loop.`,
      bn: `আগে থেকে ঠিক কতবার লুপ ঘুরবে তা জানা থাকলে for লুপ ভালো, কিন্তু যখন পুনরাবৃত্তি নির্ভর করে কোনো চলমান অবস্থার ওপর (যেমন সংখ্যাটিকে ০ না হওয়া পর্যন্ত ভাগ করা, বা নির্দিষ্ট সীমায় পৌঁছানো পর্যন্ত অপেক্ষা করা), তখন while লুপ সবচেয়ে উপযোগী।

while একটি প্রি-টেস্ট (pre-test) লুপ: অর্থাৎ প্রতিটি ধাপে ঢোকার আগেই শর্ত পরীক্ষা করা হয়। ফলে শুরুতেই শর্ত মিথ্যা হলে লুপের ভেতরের কোড একবারও চলবে না। আর সত্য হলে বডি শেষ করে আবার ওপরের শর্তে ফিরে যাবে।

for লুপের মতো হেডারে আপডেট অংশ আলাদা না থাকায় while লুপের ভেতরে নিজেকেই নিশ্চিত করতে হবে যে শর্তটি একসময় মিথ্যা হবে। ভেতরে মান আপডেট করতে ভুলে গেলে কোড অসীম লুপে (infinite loop) আটকে যাবে এবং অ্যাপ হ্যাং হয়ে পড়বে।`,
    },
    keyPoints: {
      en: [
        'Pre-Test Behavior: Condition is evaluated before every pass—may run 0 times.',
        'Digit & Mathematical Algorithms: Classic while (num > 0) lets you extract digits with num % 10 and shrink with Math.floor(num / 10).',
        'Progress Guarantee: Every branch inside a while loop (especially before continue) must advance toward stopping.',
        'Guard against Infinite Loops: Double-check that your condition can actually become false.',
      ],
      bn: [
        'শুরুতেই শর্ত যাচাই: শুরুতেই শর্ত মিথ্যা হলে while লুপ ০ বার চলবে।',
        'অঙ্ক বিশ্লেষণ অ্যালগরিদম: while (num > 0) দিয়ে যেকোনো সংখ্যার প্রতিটি অঙ্ক আলাদা করা ও যোগফল বের করা সহজ।',
        'থামার নিশ্চয়তা: লুপের ভেতরে এমন পরিবর্তন থাকতে হবে যা একসময় শর্তকে মিথ্যা করবে।',
        'continue-এর আগে আপডেট: while-এ continue ব্যবহার করলে তার আগেই কাউন্টার বাড়াতে ভুলবেন না।',
      ],
    },
    commonMistakes: {
      en: [
        'Forgetting to update the loop variable inside the body, causing an infinite loop.',
        'Putting continue before the counter update (n++), which skips the update forever and locks the loop.',
        'Writing while (n = 1) instead of while (n === 1), which assigns 1 (truthy) on every check.',
      ],
      bn: [
        'লুপ বডির ভেতর ভেরিয়েবলের মান পরিবর্তন করতে ভুলে যাওয়া (অসীম লুপ)।',
        'কাউন্টার বাড়ানোর আগেই continue লিখে ফেলা, ফলে কাউন্টার আর বাড়ে না।',
        'শর্তের জায়গায় === না লিখে = বসিয়ে দেওয়া।',
      ],
    },
    realWorldUse: {
      en: 'Binary search (while (left <= right)), GCD/Euclidean division, digit-sum algorithms, and draining queues (while (queue.length > 0)) all rely on while loops.',
      bn: 'বাইনারি সার্চ (while (left <= right)), গসাগু (GCD) নির্ণয়, সংখ্যার অঙ্কগুলোর যোগফল বের করা এবং কিউ খালি করার কাজে while লুপ ব্যবহৃত হয়।',
    },
    syntax: `let n = 1;
while (n <= 3) {
  console.log(n);
  n++;
}`,
    examples: [
      {
        title: { en: 'Halving Until Threshold', bn: 'নির্দিষ্ট সীমা পর্যন্ত অর্ধেক করা' },
        code: `let value = 32;
let steps = 0;
while (value > 4) {
  value /= 2;
  steps++;
}
console.log(steps); // 3 (16 -> 8 -> 4)`,
        explanation: {
          en: 'value halves 3 times (16, 8, 4) before value > 4 becomes false.',
          bn: '৩ ধাপে value ১৬, ৮ ও ৪ হয়; এরপর 4 > 4 মিথ্যা হওয়ায় লুপ থামে।',
        },
      },
      {
        title: { en: 'Sum of Digits Using while', bn: 'while দিয়ে সংখ্যার অঙ্কগুলোর যোগফল' },
        code: `let num = 472;
let digitSum = 0;
while (num > 0) {
  digitSum += num % 10;
  num = Math.floor(num / 10);
}
console.log(digitSum); // 4 + 7 + 2 = 13`,
        explanation: {
          en: 'We do not need to know how many digits num has in advance: % 10 grabs the last digit and Math.floor(num / 10) removes it until num reaches 0.',
          bn: 'সংখ্যাটিতে কয়টি অঙ্ক আছে তা না জেনেই % 10 ও Math.floor(num / 10) ব্যবহার করে num === 0 হওয়া পর্যন্ত সব অঙ্ক যোগ করা হয়েছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What is printed?', bn: 'কী প্রিন্ট হবে?' },
      code: `let count = 5;
while (count < 3) {
  console.log(count);
  count++;
}
console.log("Done");`,
      options: ['Done', '5 Done', 'Infinite loop', '3 Done'],
      correctIndex: 0,
      explanation: {
        en: '5 < 3 is immediately false, so the while loop runs 0 times and only "Done" prints.',
        bn: 'শুরুতেই 5 < 3 মিথ্যা হওয়ায় লুপের ভেতর ঢুকবে না; সরাসরি "Done" প্রিন্ট হবে।',
      },
    },
    guidedPractice: {
      title: { en: 'Sum Until Limit', bn: 'সীমা পর্যন্ত যোগফল' },
      instructions: {
        en: 'Keep doubling num starting from 1 while num < 20.',
        bn: 'num = 1 থেকে শুরু করে num < 20 থাকা পর্যন্ত মান দ্বিগুণ করে প্রিন্ট করুন।',
      },
      starterCode: `let num = 1;\nwhile (num < 20) {\n  console.log(num);\n  num *= 2;\n}`,
      solutionHint: {
        en: 'Prints 1, 2, 4, 8, 16 then stops when num becomes 32.',
        bn: '1, 2, 4, 8, 16 প্রিন্ট করে num = 32 হলে থেমে যাবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'How many times will a while loop run if its condition is false at the very start?',
          bn: 'শুরুতেই শর্ত মিথ্যা হলে while লুপ কতবার চলবে?',
        },
        options: {
          en: ['0 times', '1 time', 'Infinite times', 'Throws an error'],
          bn: ['০ বার', '১ বার', 'অসীম বার', 'এরর দেখাবে'],
        },
        correctIndex: 0,
        explanation: {
          en: 'while checks its condition before entering the body, so it executes 0 times when initially false.',
          bn: 'while লুপ শুরুতেই শর্ত যাচাই করে, তাই শর্ত মিথ্যা হলে একবারও চলে না।',
        },
      },
    ],
  },

  'cf-do-while': {
    objectives: {
      en: [
        'Use do...while when a loop body must execute at least once before checking the condition.',
        'Compare pre-test loops (for, while) against post-test loops (do...while).',
        'Remember the trailing semicolon required after while (condition);.',
      ],
      bn: [
        'অন্তত একবার কোড চালাতে চাইলে do...while লুপ ব্যবহার করা।',
        'প্রি-টেস্ট (while) ও পোস্ট-টেস্ট (do...while) লুপের মূল পার্থক্য বোঝা।',
        'while (condition);-এর শেষে সেমিকোলন ব্যবহারের নিয়ম জানা।',
      ],
    },
    concept: {
      en: 'A do...while loop is a post-test loop that executes its body first and evaluates the continuation condition afterward—guaranteeing at least one execution.',
      bn: 'do...while হলো একটি পোস্ট-টেস্ট লুপ—যেখানে আগে কোড ব্লকটি চলে এবং শেষে শর্ত পরীক্ষা করা হয়; ফলে শর্ত মিথ্যা হলেও কোডটি অন্তত একবার চলবেই।',
    },
    explanation: {
      en: `Sometimes an action must happen at least once before you even have data to test a condition—for example, prompting a user for a valid password, rolling dice until a 6 appears, or attempting a network request before deciding whether to retry.

In a do...while loop, JavaScript enters the do { ... } block unconditionally on the first pass. Only AFTER the body finishes does JavaScript evaluate while (condition);. If the condition is true, execution jumps back to the top of do; if false, the loop exits cleanly.

Notice one small syntax detail unique to do...while: you should end the closing while (condition); line with a semicolon. Keep in mind that if a variable is declared inside the do { ... } block with let or const, it is NOT visible inside the while (...) condition—so declare condition variables outside before do.`,
      bn: `অনেক সময় শর্ত যাচাই করার আগেই কাজটি অন্তত একবার করা প্রয়োজন হয়—যেমন প্রথমে একটি পাসওয়ার্ড বা সংখ্যা নেওয়া, অথবা ছক্কা চালিয়ে ৬ না আসা পর্যন্ত অপেক্ষা করা।

do...while লুপে প্রথমবার কোনো শর্ত ছাড়াই সরাসরি do { ... } ব্লকের কোড চলে যায়। ব্লকটির কাজ শেষ হওয়ার পর একদম শেষে while (condition); পরীক্ষা করা হয়। শর্তটি সত্য হলে আবার do-তে ফিরে যায়, আর মিথ্যা হলে লুপ থেকে বেরিয়ে আসে।

দুটি ছোট কিন্তু গুরুত্বপূর্ণ নিয়ম মনে রাখুন: প্রথমত, while (condition);-এর শেষে সেমিকোলন দিতে হয়। দ্বিতীয়ত, যে ভেরিয়েবলটি শর্তে ব্যবহার করবেন, সেটি অবশ্যই do { ... } ব্লকের বাইরে আগে থেকেই ডিক্লেয়ার করে নিতে হবে; ব্লকের ভেতরে তৈরি let ভেরিয়েবল নিচের while শর্তে পাওয়া যাবে না।`,
    },
    keyPoints: {
      en: [
        'Guaranteed First Run: Minimum execution count is always 1, even if the condition starts false.',
        'Scope Rule: Declare condition variables BEFORE do { ... }, not inside the braces.',
        'Trailing Semicolon: Always terminate the header with while (condition);.',
        'Use Sparingly: Prefer for or while unless "run at least once" truly matches the problem.',
      ],
      bn: [
        'ন্যূনতম ১ বার চালনা: শর্ত মিথ্যা হলেও কোড অন্তত ১ বার চলবে।',
        'স্কোপ সতর্কতা: শর্তে ব্যবহৃত ভেরিয়েবল do ব্লকের বাইরে আগে ডিক্লেয়ার করুন।',
        'শেষে সেমিকোলন: while (condition); দিয়ে স্টেটমেন্ট শেষ করুন।',
        'সঠিক ক্ষেত্র: যেখানে কাজটি অন্তত একবার করতেই হবে কেবল সেখানেই do...while ব্যবহার করুন।',
      ],
    },
    commonMistakes: {
      en: [
        'Declaring let input; inside the do { } block and then referencing input inside while (input !== "ok"), causing a ReferenceError.',
        'Assuming do...while skips the body when the initial condition is false (it runs once first!).',
        'Forgetting to update the condition inside do { }, causing an infinite loop.',
      ],
      bn: [
        'do { } ব্লকের ভেতর let ভেরিয়েবল তৈরি করে সেটি নিচের while শর্তে ব্যবহার করা (ReferenceError হয়)।',
        'শুরুতে শর্ত মিথ্যা থাকলে কোড চলবে না ভেবে ভুল করা (আগে একবার চলবেই)।',
        'লুপের ভেতরে শর্ত বদলানোর কোড লিখতে ভুলে যাওয়া।',
      ],
    },
    realWorldUse: {
      en: 'Interactive prompt validation loops, retry-with-backoff utilities, and simulation steps that must advance at least once before checking convergence use do...while.',
      bn: 'সঠিক ইনপুট না পাওয়া পর্যন্ত প্রম্পট করা, নেটওয়ার্ক রিট্রাই লজিক এবং ডাইস বা সিমুলেশন স্টেপ চালাতে do...while ব্যবহৃত হয়।',
    },
    syntax: `let attempt = 1;
do {
  console.log("Attempt:", attempt);
  attempt++;
} while (attempt <= 3);`,
    examples: [
      {
        title: { en: 'Runs Once Even When False', bn: 'শর্ত মিথ্যা হলেও একবার চলা' },
        code: `let x = 10;
do {
  console.log(x);
  x++;
} while (x < 5);`,
        explanation: {
          en: 'Even though 10 < 5 is false, 10 is printed once before the condition is checked.',
          bn: '10 < 5 মিথ্যা হওয়া সত্ত্বেও শর্ত শেষে থাকায় 10 একবার প্রিন্ট হবে।',
        },
      },
      {
        title: { en: 'Retrying Until Target Reached', bn: 'লক্ষ্যে না পৌঁছানো পর্যন্ত চেষ্টা' },
        code: `let rolls = 0;
let value = 0;
do {
  rolls++;
  value += 2;
} while (value < 5);

console.log("Rolls:", rolls, "Final:", value); // Rolls: 3 Final: 6`,
        explanation: {
          en: 'The body runs unconditionally on pass 1 and keeps repeating until value reaches 6.',
          bn: 'প্রথমবার শর্ত ছাড়াই চলে এবং value >= 5 না হওয়া পর্যন্ত পুনরাবৃত্তি হতে থাকে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What is logged?', bn: 'কনসোলে কী প্রিন্ট হবে?' },
      code: `let n = 0;
do {
  n += 2;
} while (n < 5);
console.log(n);`,
      options: ['6', '4', '5', '2'],
      correctIndex: 0,
      explanation: {
        en: 'n becomes 2 (<5), then 4 (<5), then 6 (6 < 5 is false), so 6 is logged.',
        bn: 'ধাপে ধাপে n হবে 2, তারপর 4, তারপর 6; এরপর 6 < 5 মিথ্যা হওয়ায় 6 প্রিন্ট হবে।',
      },
    },
    guidedPractice: {
      title: { en: 'Post-Test Counter', bn: 'do...while কাউন্টার' },
      instructions: {
        en: 'Use do...while to print "Running" once when shouldRepeat is false.',
        bn: 'shouldRepeat = false হলেও একবার "Running" প্রিন্ট করতে do...while লিখুন।',
      },
      starterCode: `const shouldRepeat = false;\ndo {\n  console.log("Running");\n} while (shouldRepeat);`,
      solutionHint: {
        en: 'Notice the semicolon after while (shouldRepeat);.',
        bn: 'while (shouldRepeat)-এর পরে সেমিকোলন (;) ব্যবহার করুন।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What is the minimum number of times a do...while loop executes?',
          bn: 'একটি do...while লুপ ন্যূনতম কতবার চলে?',
        },
        options: {
          en: ['1 time', '0 times', '2 times', 'Depends on the condition'],
          bn: ['১ বার', '০ বার', '২ বার', 'শর্তের ওপর নির্ভরশীল'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Because the condition is tested after the body, do...while always runs at least once.',
          bn: 'শর্ত ব্লকের শেষে যাচাই হওয়ায় do...while সর্বদা অন্তত একবার চলে।',
        },
      },
    ],
  },

  'cf-for-in-of': {
    objectives: {
      en: [
        'Use for...of to iterate cleanly over values of iterables (Arrays, Strings, Sets, Maps).',
        'Use for...in to iterate over enumerable property keys of plain Objects.',
        'Avoid common bugs caused by mixing up for...in (keys) and for...of (values).',
      ],
      bn: [
        'অ্যারে, স্ট্রিং, সেট ও ম্যাপের মানগুলোর ওপর সরাসরি ঘুরতে for...of ব্যবহার করা।',
        'অবজেক্টের কী (key)-গুলোর ওপর ঘুরতে for...in ব্যবহার করা।',
        'for...in (কী) ও for...of (মান)-এর মধ্যে পার্থক্য সঠিকভাবে মেনে চলা।',
      ],
    },
    concept: {
      en: 'JavaScript offers two specialized loops: for...of reads values directly from iterable collections (Arrays, Strings), while for...in reads enumerable property keys from plain Objects.',
      bn: 'for...of লুপ অ্যারে বা স্ট্রিংয়ের মতো ইটারেবল ডাটার সরাসরি মান (value) পড়ে, আর for...in অবজেক্টের প্রতিটি প্রপার্টির নাম বা কী (key) পড়ে।',
    },
    explanation: {
      en: `When you do not need a numeric index counter, writing for (let i = 0; i < arr.length; i++) adds extra boilerplate. Modern JavaScript (ES6+) introduced for...of to iterate directly over the elements of any iterable—including Arrays, Strings, Sets, and Maps. Inside for (const item of items), item is the actual element value, and you can still use break or continue (unlike Array.forEach).

In contrast, plain Objects ({ a: 1, b: 2 }) are not directly iterable with for...of. Instead, for...in visits each enumerable string property key of an object: inside for (const key in obj), key is the property name ("a", "b") and you read its value using bracket notation obj[key].

A classic JavaScript trap is using for...in on an Array. On an array, for...in yields string indices ("0", "1", "2") instead of values, may visit custom or inherited properties, and is slower. Remember the rule of thumb: of = Objects/Iterables? No—O(f) = Values of arrays/strings; in = Keys inside objects (or prefer Object.entries(obj) with for...of!).`,
      bn: `সবসময় ইনডেক্স নম্বর i দরকার না হলে প্রচলিত for লুপের বদলে আধুনিক ES6-এর for...of ব্যবহার করা অনেক পরিচ্ছন্ন। অ্যারে, স্ট্রিং, Set বা Map-এর প্রতিটি উপাদানের সরাসরি মান পেতে for (const item of items) লেখা হয়। Array.forEach-এর মতো সীমাবদ্ধতা না থাকায় for...of-এর ভেতরে break ও continue অনায়াসে ব্যবহার করা যায়।

অন্যদিকে সাধারণ JavaScript অবজেক্ট ({ a: 1, b: 2 }) সরাসরি for...of দিয়ে চালানো যায় না (TypeError দেয়)। অবজেক্টের প্রতিটি প্রপার্টির নাম বা কী (key) পেতে for...in ব্যবহার করা হয়: for (const key in obj) লুপে key-তে আসে প্রপার্টির নাম এবং ব্র্যাকেট নোটেশন obj[key] দিয়ে মান পড়া হয়।

কখনোই অ্যারেতে for...in ব্যবহার করবেন না, কারণ এটি মানের বদলে স্ট্রিং ইনডেক্স ("0", "1") দেয় এবং প্রোটোটাইপের প্রপার্টিও চলে আসতে পারে। সহজ মনে রাখার সূত্র: অ্যারে ও স্ট্রিংয়ের জন্য for...of (মান), আর অবজেক্টের জন্য for...in বা Object.entries(obj)-এর সাথে for...of।`,
    },
    keyPoints: {
      en: [
        'for...of -> Values: Works on Arrays, Strings, Sets, Maps, and supports break/continue.',
        'for...in -> Keys: Works on plain Objects; read values via obj[key] (never obj.key!).',
        'Never Use for...in on Arrays: It iterates string indices and inherited keys in unreliable order.',
        'Modern Alternative for Objects: Object.entries(obj) lets you use for (const [key, val] of Object.entries(obj)).',
      ],
      bn: [
        'for...of -> সরাসরি মান: অ্যারে ও স্ট্রিংয়ে ব্যবহার করুন; ভেতরে break/continue চলে।',
        'for...in -> প্রপার্টির নাম (Key): অবজেক্টে ব্যবহার করুন এবং মান পেতে obj[key] লিখুন (obj.key নয়)।',
        'অ্যারেতে for...in নিষিদ্ধ: এটি স্ট্রিং ইনডেক্স দেয় এবং অনির্ভরযোগ্য ক্রমে চলে।',
        'আধুনিক বিকল্প: অবজেক্টের জন্য for (const [k, v] of Object.entries(obj)) ব্যবহার করা আরও নিরাপদ।',
      ],
    },
    commonMistakes: {
      en: [
        'Using for...of directly on a plain object (for (const x of {a: 1}))—throws TypeError: obj is not iterable.',
        'Writing obj.key inside for (const key in obj)—that literally looks up a property named "key" instead of the variable key! Always write obj[key].',
        'Using for...in on an array expecting numbers, then getting string indices like "0" + 1 === "01".',
      ],
      bn: [
        'সাধারণ অবজেক্টে সরাসরি for...of চালানো (TypeError: obj is not iterable)।',
        'for...in লুপের ভেতরে obj[key]-এর বদলে obj.key লেখা—এতে ভেরিয়েবল key-এর মানের বদলে "key" নামের প্রপার্টি খোঁজা হয়।',
        'অ্যারেতে for...in ব্যবহার করে সংখ্যার বদলে "0", "1" স্ট্রিং পাওয়া।',
      ],
    },
    realWorldUse: {
      en: 'Processing JSON API lists with for...of, counting character frequencies in strings, and inspecting configuration dictionaries with Object.entries / for...in.',
      bn: 'সার্ভার থেকে আসা JSON তালিকা প্রসেসিংয়ে for...of, স্ট্রিংয়ের অক্ষর গণনায় এবং সেটিংস অবজেক্টের কী-ভ্যালু যাচাইয়ে for...in ব্যবহৃত হয়।',
    },
    syntax: `const colors = ["white", "black", "gold"];
for (const color of colors) {
  console.log(color);
}

const user = { name: "HaSaN", role: "Creator" };
for (const key in user) {
  console.log(key, user[key]);
}`,
    examples: [
      {
        title: { en: 'Counting Vowels with for...of', bn: 'for...of দিয়ে স্বরবর্ণ গণনা' },
        code: `const word = "JavaScript";
let count = 0;
for (const ch of word.toLowerCase()) {
  if ("aeiou".includes(ch)) count++;
}
console.log(count); // 3`,
        explanation: {
          en: 'for...of visits each character of the string cleanly without needing an index variable.',
          bn: 'ইনডেক্স ছাড়াই for...of স্ট্রিংয়ের প্রতিটি অক্ষর এক এক করে নিয়ে আসে।',
        },
      },
      {
        title: { en: 'Iterating Both Keys & Values with Object.entries', bn: 'Object.entries দিয়ে কী ও মান একসাথে দেখা' },
        code: `const scores = { JS: 95, Logic: 90 };
for (const [subject, mark] of Object.entries(scores)) {
  console.log(subject + ": " + mark);
}`,
        explanation: {
          en: 'Object.entries turns an object into an array of [key, value] pairs so you can use for...of safely without prototype issues.',
          bn: 'Object.entries অবজেক্টকে [key, value] জোড়ার অ্যারেতে রূপান্তর করে, যা দিয়ে নিরাপদে for...of চালানো যায়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does this loop output?', bn: 'এই লুপের আউটপুট কী?' },
      code: `const nums = [10, 20];
let total = 0;
for (const n of nums) {
  total += n;
}
console.log(total);`,
      options: ['30', '1', '01', '1020'],
      correctIndex: 0,
      explanation: {
        en: 'for...of yields the numeric values 10 and 20, so total becomes 30.',
        bn: 'for...of সরাসরি 10 ও 20 মান দুটি দেয়, তাই যোগফল হবে 30।',
      },
    },
    guidedPractice: {
      title: { en: 'Inspect Object Keys with for...in', bn: 'for...in দিয়ে অবজেক্ট কী দেখুন' },
      instructions: {
        en: 'Loop over settings using for...in and log each key.',
        bn: 'settings অবজেক্টের প্রতিটি key প্রিন্ট করতে for...in ব্যবহার করুন।',
      },
      starterCode: `const settings = { theme: "dark", lang: "bn" };\nfor (const key in settings) {\n  console.log(key, settings[key]);\n}`,
      solutionHint: {
        en: 'Use settings[key] to read the value for the current key.',
        bn: 'বর্তমান কী-এর মান পেতে settings[key] লিখুন।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which loop is designed specifically to iterate over the values of an Array?',
          bn: 'অ্যারের ভেতরের মানগুলোর ওপর লুপ চালানোর জন্য কোনটি সবচেয়ে উপযুক্ত?',
        },
        options: {
          en: ['for...of', 'for...in', 'switch', 'do...while'],
          bn: ['for...of', 'for...in', 'switch', 'do...while'],
        },
        correctIndex: 0,
        explanation: {
          en: 'for...of iterates over iterable values (arrays, strings, sets, maps).',
          bn: 'for...of অ্যারে ও স্ট্রিংয়ের মতো ইটারেবল ডাটার মানগুলোর ওপর সরাসরি কাজ করে।',
        },
      },
    ],
  },
};
