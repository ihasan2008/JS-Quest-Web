export const VARIABLES_AND_TYPES_LESSONS = {
  'data-type-string': {
    objectives: {
      en: [
        'Create text values using single quotes, double quotes, and backtick template literals.',
        'Measure string length, read characters by index, and use common string methods (.trim, .slice, .includes).',
        'Understand why strings are immutable in JavaScript.',
      ],
      bn: [
        'সিঙ্গেল কোট, ডাবল কোট ও ব্যাকটিক টেমপ্লেট লিটারেল ব্যবহার করে String তৈরি করা।',
        'স্ট্রিংয়ের দৈর্ঘ্য (.length), ইনডেক্স দিয়ে অক্ষর পড়া এবং .trim(), .slice(), .includes() মেথড ব্যবহার করা।',
        'JavaScript-এ String যে immutable (মূল স্ট্রিং অপরিবর্তনীয়) তা বোঝা।',
      ],
    },
    concept: {
      en: 'A String represents textual data—such as names, messages, or sentences—stored internally as an ordered sequence of UTF-16 characters.',
      bn: 'String হলো টেক্সট বা অক্ষরভিত্তিক ডাটা (যেমন নাম, বাক্য, ইমেইল বা বার্তা), যা ০-ভিত্তিক ইনডেক্স অনুযায়ী অক্ষরের ধারাবাহিক ক্রম হিসেবে সংরক্ষিত হয়।',
    },
    explanation: {
      en: `Strings are how JavaScript represents human-readable text. You can enclose string literals in single quotes ('...'), double quotes ("..."), or backticks (\`...\`). Single and double quotes behave identically; choose one style consistently or use the opposite quote inside a string to avoid escaping.

Backticks create Template Literals (introduced in ES6). Template literals solve two huge ergonomics problems: they allow clean multi-line strings without \\n escape characters, and they support expression interpolation via \${expression}, evaluating JavaScript expressions right inside the text.

Every string is zero-indexed: the first character lives at index 0 and the last character lives at str.length - 1. Importantly, strings are immutable primitives—methods like str.toUpperCase() or str.trim() never mutate the original string in place; they always return a brand-new string.`,
      bn: `প্রোগ্রামে যেকোনো লেখা বা টেক্সট প্রকাশের জন্য String ব্যবহার করা হয়। JavaScript-এ তিনভাবে String লেখা যায়: সিঙ্গেল কোট ('...'), ডাবল কোট ("...") এবং ব্যাকটিক (\`...\`)। সিঙ্গেল ও ডাবল কোটের কাজে কোনো পার্থক্য নেই।

ব্যাকটিক (\`...\`) দিয়ে তৈরি করা স্ট্রিংকে Template Literal বলা হয়। এর দুটি বড় সুবিধা রয়েছে: (১) এন্টার চেপে সরাসরি একাধিক লাইনের টেক্সট লেখা যায়, এবং (২) \${variable} সিনট্যাক্স ব্যবহার করে লেখার ভেতরেই যেকোনো ভেরিয়েবল বা গাণিতিক হিসাবের মান বসিয়ে দেওয়া যায়।

স্ট্রিংয়ের প্রতিটি অক্ষরের অবস্থান ০ থেকে গণনা করা হয় (প্রথম অক্ষর ইনডেক্স ০, শেষ অক্ষর length - 1)। মনে রাখা জরুরি যে স্ট্রিং হলো immutable—অর্থাৎ .toUpperCase(), .toLowerCase() বা .trim() কল করলে মূল স্ট্রিংটি বদলে যায় না, বরং পরিবর্তিত একটি নতুন স্ট্রিং রিটার্ন হয়।`,
    },
    keyPoints: {
      en: [
        'Three Quote Styles: Single (\' \'), Double (" "), and Backtick (\` \`). Prefer template literals whenever embedding variables.',
        'Zero-Based Indexing: "JS"[0] is "J", and "JS"[1] is "S". Accessing past length - 1 returns undefined.',
        'Immutability: str[0] = "X" silently fails or throws in strict mode; create a new string instead.',
        'Essential Methods: .trim() removes outer whitespace, .includes(sub) checks presence, .slice(start, end) extracts substrings.',
      ],
      bn: [
        'তিন ধরনের কোটেশন: সিঙ্গেল, ডাবল ও ব্যাকটিক। ভেরিয়েবল যুক্ত করতে ব্যাকটিক সবচেয়ে পরিষ্কার উপায়।',
        '০-ভিত্তিক ইনডেক্স: "JS"[0] হলো "J" এবং মোট দৈর্ঘ্য .length হলো 2। সীমার বাইরের ইনডেক্স দিলে undefined আসে।',
        'অপরিবর্তনীয়তা (Immutability): স্ট্রিংয়ের কোনো অক্ষর সরাসরি str[0] = "X" লিখে বদলানো যায় না; নতুন স্ট্রিং তৈরি করতে হয়।',
        'গুরুত্বপূর্ণ মেথড: .trim() বাড়তি স্পেস কাটে, .includes() শব্দ খোঁজে, .slice() নির্দিষ্ট অংশ কেটে নেয়।',
      ],
    },
    commonMistakes: {
      en: [
        'Forgetting that + performs string concatenation when either side is a string ("5" + 3 === "53", not 8).',
        'Assuming .trim() or .toLowerCase() modifies the variable in place without assigning the returned value back.',
        'Mixing opening and closing quote styles (e.g., "Hello\').',
      ],
      bn: [
        'সংখ্যা ও স্ট্রিং + করলে যোগ না হয়ে পাশাপাশি জোড়া লেগে যাওয়া ("5" + 3 = "53")।',
        'word.toUpperCase() কল করার পর রিটার্ন করা মান নতুন ভেরিয়েবলে না রেখেই মূল ভেরিয়েবল বদলে গেছে বলে ধরে নেওয়া।',
        'শুরুতে ডাবল কোট (") দিয়ে শেষে সিঙ্গেল কোট (\') দেওয়া।',
      ],
    },
    realWorldUse: {
      en: 'Formatting user names, validating email addresses, sanitizing search queries with .trim().toLowerCase(), and parsing CSV or JSON text payloads.',
      bn: 'ইউজার ইনপুট পরিষ্কার করা (.trim()), সার্চ ফিল্টার তৈরি (.toLowerCase().includes()), ইমেইল যাচাই ও ডায়নামিক মেসেজ তৈরিতে String অপরিহার্য।',
    },
    syntax: `const greeting = "Hello";
const language = 'JavaScript';
const summary = \`\${greeting}, \${language}!\`;
console.log(summary.length); // 19`,
    examples: [
      {
        title: { en: 'String Properties and Immutability', bn: 'স্ট্রিংয়ের প্রপার্টি, মেথড ও অপরিবর্তনীয়তা' },
        code: `const word = "  Quest  ";
const clean = word.trim();
console.log(clean.length);        // 5
console.log(clean[0]);            // "Q"
console.log(clean.toUpperCase()); // "QUEST"
console.log(word);                // still "  Quest  "`,
        explanation: {
          en: 'Notice that calling .trim() and .toUpperCase() produces new strings while the original variable word remains unchanged.',
          bn: 'এখানে .trim() ও .toUpperCase() নতুন স্ট্রিং তৈরি করেছে, কিন্তু মূল word ভেরিয়েবলের মান অপরিবর্তিত রয়েছে।',
        },
      },
      {
        title: { en: 'Template Literals with Expressions', bn: 'টেমপ্লেট লিটারেলে এক্সপ্রেশন ব্যবহার' },
        code: `const price = 150;
const qty = 2;
const receipt = \`Items: \${qty}, Total: \${price * qty} BDT\`;
console.log(receipt);`,
        explanation: {
          en: 'Anything valid inside ${...} is evaluated and automatically converted into text inside the template string.',
          bn: '${...}-এর ভেতরে সরাসরি গাণিতিক হিসাব (price * qty) করে ফলাফল টেক্সটে বসানো যায়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does console.log output?', bn: 'console.log কী আউটপুট দেখাবে?' },
      code: `const name = "HaSaN";
console.log(name[1] + name.length);`,
      options: ['a5', 'H5', 'a4', 'HaSaN5'],
      correctIndex: 0,
      explanation: {
        en: 'Index 1 of "HaSaN" is "a" (since index 0 is "H"), and length is 5. Concatenating gives "a5".',
        bn: '"HaSaN"-এর ইনডেক্স ১-এ আছে "a" এবং মোট দৈর্ঘ্য ৫। তাই ফলাফল হবে "a5"।',
      },
    },
    guidedPractice: {
      title: { en: 'Build a Template Literal Greeting', bn: 'টেমপ্লেট লিটারেল দিয়ে সম্ভাষণ তৈরি করুন' },
      instructions: {
        en: 'Combine firstName and topic using backticks (`) inside console.log.',
        bn: 'ব্যাকটিক (`) ও ${} ব্যবহার করে firstName ও topic একসাথে প্রিন্ট করুন।',
      },
      starterCode: `const firstName = "Nadia";\nconst topic = "Strings";\nconst line = \`\${firstName} is learning \${topic}\`;\nconsole.log(line);`,
      solutionHint: {
        en: 'Wrap the text in backticks (`) and embed variables with ${variable}.',
        bn: 'ব্যাকটিকের ভেতর ${variable} লিখে ভেরিয়েবলের মান বসান।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which quotation style supports embedded expressions like ${name}?',
          bn: 'কোন কোটেশন চিহ্নের ভেতর ${name} এভাবে ভেরিয়েবল বসানো যায়?',
        },
        options: {
          en: ['Backticks (` `)', 'Single quotes (\' \')', 'Double quotes (" ")', 'Parentheses ( )'],
          bn: ['ব্যাকটিক (` `)', 'সিঙ্গেল কোট (\' \')', 'ডাবল কোট (" ")', 'প্রথম বন্ধনী ( )'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Template literals enclosed in backticks (` `) support string interpolation with ${...}.',
          bn: 'ব্যাকটিক (` `) দিয়ে তৈরি টেমপ্লেট লিটারেলেই ${...} ইন্টারপোলেশন কাজ করে।',
        },
      },
    ],
  },

  'data-type-number': {
    objectives: {
      en: [
        'Represent integers and floating-point decimals using JavaScript\'s IEEE 754 Number type.',
        'Understand special numeric values: Infinity, -Infinity, and NaN.',
        'Avoid floating-point precision traps (like 0.1 + 0.2) and convert user input safely with Number().',
      ],
      bn: [
        'Number টাইপ ব্যবহার করে পূর্ণসংখ্যা (integer) ও দশমিক সংখ্যা (float) প্রকাশ করা।',
        'বিশেষ মান Infinity, -Infinity এবং NaN (Not a Number) কেন তৈরি হয় তা বোঝা।',
        'দশমিকের সূক্ষ্ম ত্রুটি (0.1 + 0.2) সামলানো এবং Number() দিয়ে নিরাপদ রূপান্তর শেখা।',
      ],
    },
    concept: {
      en: 'JavaScript uses a single primary numeric type—Number (64-bit IEEE 754 double-precision floating point)—to represent both whole integers and fractional decimals.',
      bn: 'JavaScript-এ পূর্ণসংখ্যা ও দশমিক উভয় ধরনের সংখ্যার জন্য একটিই মূল টাইপ রয়েছে—Number (৬৪-বিট IEEE 754 ফ্লোটিং-পয়েন্ট ফরম্যাট)।',
    },
    explanation: {
      en: `Many programming languages separate integers (int) from decimals (float or double). JavaScript unifies them under the Number type: 42, -7, and 3.14159 all report typeof value === "number". Integers are exact up to Number.MAX_SAFE_INTEGER (9,007,199,254,740,991).

JavaScript also defines three special numeric values: Infinity (e.g., 1 / 0), -Infinity (-1 / 0), and NaN (Not-a-Number), which results from impossible arithmetic such as 0 / 0 or Number("hello"). Uniquely, NaN !== NaN is true! Always use Number.isNaN(x) or Number.isFinite(x) when validating numbers.

Because binary floating-point numbers cannot represent base-10 fractions like 0.1 and 0.2 exactly, 0.1 + 0.2 produces 0.30000000000000004. For currency or exact decimal math, calculate in integer cents or round cleanly using Math.round(val * 100) / 100.`,
      bn: `C বা Java-তে পূর্ণসংখ্যা (int) ও দশমিক (float) আলাদা ডাটা টাইপ হলেও JavaScript-এ 42, -7 এবং 3.14 সবই "number" টাইপের অন্তর্ভুক্ত। বড় পূর্ণসংখ্যা নির্ভুলভাবে Number.MAX_SAFE_INTEGER পর্যন্ত সংরক্ষণ করা যায়।

অন্যান্য ভাষায় শূন্য দিয়ে ভাগ করলে প্রোগ্রাম ক্র্যাশ করলেও JavaScript-এ 1 / 0 দিলে Infinity এবং অসংজ্ঞায়িত গাণিতিক অপারেশনে (যেমন 0 / 0 বা "abc" * 2) NaN (Not-a-Number) পাওয়া যায়। একটি মজার বিষয় হলো, NaN কখনো নিজের সমানও নয় (NaN === NaN হয় false), তাই কোনো মান NaN কিনা তা পরীক্ষা করতে সবসময় Number.isNaN(x) ব্যবহার করতে হয়।

কম্পিউটার বাইনারিতে কাজ করে বলে 0.1 + 0.2 যোগ করলে ঠিক 0.3 না হয়ে 0.30000000000000004 আসে। টাকার হিসাব বা নির্ভুল দশমিকের কাজে Math.round() বা পয়সায় রূপান্তর করে হিসাব করা উত্তম।`,
    },
    keyPoints: {
      en: [
        'Unified Numeric Type: Both 10 and 10.5 have typeof === "number".',
        'Safe Conversion: Number("42") returns 42, whereas Number("42px") returns NaN (while parseInt("42px", 10) returns 42).',
        'Checking Validity: Use Number.isFinite(x) to confirm x is a real, usable number (excludes NaN and Infinity).',
        'Math Helper Object: Use Math.floor, Math.ceil, Math.round, Math.max, Math.min, and Math.abs for numeric operations.',
      ],
      bn: [
        'একক টাইপ: পূর্ণসংখ্যা ও দশমিক উভয়েরই typeof হলো "number"।',
        'Number() বনাম parseInt(): Number("42px") দেয় NaN, কিন্তু parseInt("42px", 10) শুরু থেকে 42 বের করে আনে।',
        'নিরাপদ যাচাই: কোনো মান আসল সংখ্যা কিনা বুঝতে Number.isFinite(x) ব্যবহার করুন (এটি NaN ও Infinity বাদ দেয়)।',
        'Math অবজেক্ট: Math.round(), Math.floor(), Math.ceil(), Math.max(), Math.abs() দিয়ে জটিল হিসাব সহজ হয়।',
      ],
    },
    commonMistakes: {
      en: [
        'Testing x === NaN (always false!) instead of Number.isNaN(x).',
        'Comparing floating-point decimals directly with === (0.1 + 0.2 === 0.3 is false).',
        'Using global isNaN("hello") vs Number.isNaN("hello"): global isNaN coerces strings first, whereas Number.isNaN checks strictly.',
      ],
      bn: [
        'x === NaN লিখে যাচাই করার চেষ্টা করা (এটি সবসময় false দেয়; সঠিক হলো Number.isNaN(x))।',
        'সরাসরি 0.1 + 0.2 === 0.3 পরীক্ষা করা (বাইনারি প্রিসিশনের কারণে এটি false হয়)।',
        'ইনপুট টেক্সটকে Number() দিয়ে রূপান্তর না করেই যোগ করা।',
      ],
    },
    realWorldUse: {
      en: 'Calculating shopping cart totals, analytics averages, pagination offsets, physics/coordinates, and validating numeric API payloads.',
      bn: 'ই-কমার্স বিলিং, গড় নির্ণয়, পেজিনেশন গণনা ও যেকোনো গাণিতিক অ্যালগরিদমে Number ও Math মেথড অপরিহার্য।',
    },
    syntax: `const count = 42;
const price = 19.95;
const parsed = Number("100");
console.log(Number.isFinite(parsed), parsed + 5);`,
    examples: [
      {
        title: { en: 'Integers, Decimals, and NaN', bn: 'পূর্ণসংখ্যা, দশমিক ও NaN' },
        code: `const a = 10;
const b = 2.5;
const invalid = "hello" * 3;
console.log(a / b);                  // 4
console.log(Number.isNaN(invalid));  // true
console.log(Number.isFinite(1 / 0)); // false (Infinity)`,
        explanation: {
          en: 'Dividing 10 by 2.5 yields 4, invalid text multiplication produces NaN, and division by zero produces Infinity.',
          bn: '10 কে 2.5 দিয়ে ভাগ করলে 4 হয়, টেক্সট গুণ করলে NaN হয় এবং 1 / 0 দিলে Infinity হয়।',
        },
      },
      {
        title: { en: 'Handling Decimal Precision Safely', bn: 'দশমিকের নির্ভুলতা বজায় রাখা' },
        code: `const rawSum = 0.1 + 0.2;
const rounded = Math.round(rawSum * 100) / 100;
console.log(rawSum);  // 0.30000000000000004
console.log(rounded); // 0.3`,
        explanation: {
          en: 'Multiplying by 100, rounding with Math.round, and dividing by 100 eliminates floating-point rounding drift.',
          bn: '১০০ দিয়ে গুণ করে Math.round করার পর আবার ১০০ দিয়ে ভাগ করলে নির্ভুল 0.3 পাওয়া যায়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What is printed by typeof NaN?', bn: 'typeof NaN প্রিন্ট করলে কী দেখাবে?' },
      code: `const result = 0 / 0;
console.log(typeof result);`,
      options: ['number', 'NaN', 'undefined', 'string'],
      correctIndex: 0,
      explanation: {
        en: 'Historically in JavaScript, NaN is a special numeric value, so typeof NaN returns "number".',
        bn: 'JavaScript-এ NaN একটি বিশেষ সংখ্যাসূচক মান হওয়ায় typeof NaN-এর ফলাফল হয় "number"।',
      },
    },
    guidedPractice: {
      title: { en: 'Convert Input Text to Number', bn: 'টেক্সটকে সংখ্যায় রূপান্তর করুন' },
      instructions: {
        en: 'Convert rawPrice ("25") to a Number before adding tax (5).',
        bn: 'rawPrice ("25") কে Number() দিয়ে রূপান্তর করে তার সাথে 5 যোগ করুন।',
      },
      starterCode: `const rawPrice = "25";\nconst total = Number(rawPrice) + 5;\nconsole.log(total);`,
      solutionHint: {
        en: 'Without Number(), "25" + 5 would concatenate to "255" instead of 30.',
        bn: 'Number() না দিলে "25" + 5 যোগ হয়ে 30 না হয়ে "255" হয়ে যেত।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What is the output of Number("12") + 8 in JavaScript?',
          bn: 'JavaScript-এ Number("12") + 8 এর ফলাফল কী?',
        },
        options: {
          en: ['20', '"128"', 'NaN', '128'],
          bn: ['20', '"128"', 'NaN', '128'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Number("12") converts the string to the number 12, so 12 + 8 equals 20.',
          bn: 'Number("12") স্ট্রিংকে 12 সংখ্যায় রূপান্তর করে, ফলে 12 + 8 = 20 হয়।',
        },
      },
    ],
  },

  'data-type-boolean': {
    objectives: {
      en: [
        'Use true and false Boolean literals to represent binary logical states.',
        'Understand how comparison and logical expressions evaluate to Booleans.',
        'Master JavaScript’s complete list of falsy vs truthy values.',
      ],
      bn: [
        'যৌক্তিক অবস্থা বোঝাতে true ও false বুলিয়ান মান ব্যবহার করা।',
        'তুলনামূলক ও লজিক্যাল এক্সপ্রেশন কীভাবে Boolean ফলাফল দেয় তা বোঝা।',
        'JavaScript-এর সম্পূর্ণ falsy ও truthy মানের তালিকা ভালোভাবে আয়ত্ত করা।',
      ],
    },
    concept: {
      en: 'A Boolean represents one of two logical truth values: true or false. Every conditional branch, filter, and loop termination rule relies on Boolean evaluation.',
      bn: 'Boolean হলো একটি যৌক্তিক ডাটা টাইপ যার মাত্র দুটি মান হতে পারে: true (সত্য) অথবা false (মিথ্যা)। প্রোগ্রামের প্রতিটি সিদ্ধান্ত (if/else) ও লুপ থামার শর্ত এই Boolean মানের ওপর দাঁড়িয়ে আছে।',
    },
    explanation: {
      en: `Booleans are written as bare keywords true and false—never wrapped in quotes ("false" is a non-empty string, which is actually truthy!). Most Booleans arise naturally from comparisons like score >= 60 or role === "admin".

In JavaScript, whenever a non-Boolean value appears inside an if (...) condition or logical operator, JavaScript coerces it to either truthy or falsy. You only need to memorize the exact 7 falsy values: false, 0, -0, 0n (BigInt zero), "" (empty string), null, undefined, and NaN.

Every other value in JavaScript—including "0", "false", empty arrays [], and empty objects {}—is truthy! Understanding this distinction prevents classic bugs when checking whether an array has items (use arr.length > 0, not Boolean(arr)).`,
      bn: `বুলিয়ান মান লেখার সময় কখনোই কোটেশন দেওয়া যাবে না; true হলো Boolean কিন্তু "true" বা "false" হলো String। সাধারণত তুলনামূলক শর্ত (যেমন score >= 60) থেকেই Boolean তৈরি হয়।

যখন কোনো শর্তের ভেতর সরাসরি কোনো সংখ্যা, স্ট্রিং বা অবজেক্ট দেওয়া হয়, JavaScript সেটিকে সত্য (truthy) বা মিথ্যা (falsy) হিসেবে রূপান্তর করে নেয়। JavaScript-এ মনে রাখার মতো falsy মান মাত্র কয়েকটি: false, 0, -0, 0n, "" (খালি স্ট্রিং), null, undefined এবং NaN।

এই তালিকা বাদে বাকি সবকিছুই—যেমন "0", "false", খালি অ্যারে [] এমনকি খালি অবজেক্ট {}-ও truthy! তাই অ্যারে খালি কিনা তা বুঝতে if (arr) না লিখে if (arr.length > 0) লিখতে হয়।`,
    },
    keyPoints: {
      en: [
        'Exact Falsy List: false, 0, -0, 0n, "", null, undefined, NaN.',
        'Everything Else Is Truthy: "false", " ", [], {}, and -1 all evaluate to true in Boolean(...).',
        'Double Negation (!!): !!value converts any value cleanly into its strict Boolean equivalent.',
        'Explicit Checks Are Clearer: Write if (count > 0) rather than if (count) when 0 might have a special meaning.',
      ],
      bn: [
        'Falsy মানের তালিকা: false, 0, -0, 0n, "", null, undefined, NaN।',
        'বাকি সব Truthy: "false", " " (স্পেস), [] এবং {} বুলিয়ান হিসেবে সত্য (true) হয়।',
        '!! অপারেটর: !!value লিখলে যেকোনো মান তার আসল true বা false রূপে পরিণত হয়।',
        'স্পষ্ট শর্ত: সংখ্যা 0 বৈধ ইনপুট হলে if (val) না লিখে if (val !== undefined) লেখা নিরাপদ।',
      ],
    },
    commonMistakes: {
      en: [
        'Checking if (items) expecting an empty array [] to be falsy—[] is truthy! Always check items.length > 0.',
        'Comparing booleans redundantly (e.g., if (isReady === true)) instead of clean if (isReady).',
        'Treating the string "false" from URL/localStorage as a boolean false.',
      ],
      bn: [
        'খালি অ্যারে [] কে falsy মনে করা—আসলে [] truthy, তাই items.length > 0 পরীক্ষা করতে হয়।',
        'ভেরিয়েবলে স্ট্রিং "false" থাকলে তা বুলিয়ান হিসেবে true হয়ে যাওয়া।',
        'অকারণে if (isValid === true) লেখা, যেখানে সরাসরি if (isValid) লেখা যথেষ্ট।',
      ],
    },
    realWorldUse: {
      en: 'Feature flags, authentication state (isLoggedIn), form validation rules, array filtering (.filter(Boolean)), and loop termination conditions.',
      bn: 'ফর্ম ভ্যালিডেশন, অ্যাক্সেস কন্ট্রোল (isEligible), সার্চ ফিল্টারিং এবং গেম বা লার্নিংয়ের শর্ত নির্ধারণে Boolean ব্যবহৃত হয়।',
    },
    syntax: `const isReady = true;
const hasFinished = false;
console.log(10 > 3);      // true
console.log(Boolean([])); // true`,
    examples: [
      {
        title: { en: 'Truthy vs Falsy Conversion', bn: 'Truthy বনাম Falsy রূপান্তর' },
        code: `console.log(Boolean(1));       // true
console.log(Boolean(0));       // false
console.log(Boolean("JS"));    // true
console.log(Boolean(""));      // false
console.log(Boolean("false")); // true (non-empty string!)`,
        explanation: {
          en: 'Any non-empty string—even "false"—is truthy; only "" (length 0) is falsy.',
          bn: 'যেকোনো অ-শূন্য দৈর্ঘ্যের স্ট্রিং truthy; শুধুমাত্র খালি স্ট্রিং "" falsy।',
        },
      },
      {
        title: { en: 'Practical Array Check', bn: 'অ্যারে খালি কিনা সঠিক যাচাই' },
        code: `const errors = [];
console.log(Boolean(errors));     // true (dangerous trap!)
console.log(errors.length === 0); // true (correct check)`,
        explanation: {
          en: 'Always inspect .length when checking whether an array is empty.',
          bn: 'অ্যারেতে উপাদান আছে কিনা বুঝতে সবসময় .length প্রপার্টি ব্যবহার করুন।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What is logged?', bn: 'নিচের কোডের আউটপুট কী?' },
      code: `const passed = 75 >= 50;
console.log(typeof passed, passed);`,
      options: ['boolean true', 'string true', 'number 75', 'boolean false'],
      correctIndex: 0,
      explanation: {
        en: '75 >= 50 evaluates to the boolean value true, whose typeof is "boolean".',
        bn: '75 >= 50 সত্য হওয়ায় এর মান true এবং typeof হলো "boolean"।',
      },
    },
    guidedPractice: {
      title: { en: 'Check Eligibility Flag', bn: 'যোগ্যতা যাচাইয়ের ফ্ল্যাগ তৈরি করুন' },
      instructions: {
        en: 'Create a boolean variable canVote that checks if age >= 18.',
        bn: 'age >= 18 কিনা তা যাচাই করে canVote নামে একটি boolean ভেরিয়েবল তৈরি করুন।',
      },
      starterCode: `const age = 19;\nconst canVote = age >= 18;\nconsole.log(canVote);`,
      solutionHint: {
        en: 'Comparison expressions automatically evaluate to true or false.',
        bn: 'তুলনামূলক এক্সপ্রেশন স্বয়ংক্রিয়ভাবে true বা false মান দেয়।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which of these values is falsy in JavaScript?',
          bn: 'নিচের কোন মানটি JavaScript-এ falsy?',
        },
        options: {
          en: ['"" (empty string)', '"false"', '[]', '1'],
          bn: ['"" (খালি স্ট্রিং)', '"false"', '[]', '1'],
        },
        correctIndex: 0,
        explanation: {
          en: 'An empty string "" is falsy. Non-empty strings like "false" and arrays like [] are truthy.',
          bn: 'খালি স্ট্রিং "" একটি falsy মান। অন্যদিকে "false" স্ট্রিং বা [] খালি অ্যারে truthy।',
        },
      },
    ],
  },

  'data-type-null': {
    objectives: {
      en: [
        'Use null as an explicit, intentional marker for "no value" or "cleared state".',
        'Distinguish null from 0, false, and empty string "".',
        'Test safely for null with === and guard property reads with optional chaining (?.).',
      ],
      bn: [
        'ইচ্ছাকৃতভাবে "কোনো মান নেই" বা খালি অবস্থা বোঝাতে null ব্যবহার করা।',
        'null-এর সাথে 0, false বা খালি স্ট্রিং ""-এর পার্থক্য বোঝা।',
        '=== দিয়ে নিরাপদে null যাচাই এবং অপশনাল চেইনিং (?.) দিয়ে ক্র্যাশ প্রতিরোধ করা।',
      ],
    },
    concept: {
      en: 'null is a primitive value assigned explicitly by a programmer to represent the intentional absence of a value or object reference.',
      bn: 'null হলো একটি প্রিমিটিভ মান যা প্রোগ্রামার ইচ্ছাকৃতভাবে ভেরিয়েবলে বসান—বর্তমানে সেখানে কোনো তথ্য বা অবজেক্ট নেই তা স্পষ্টভাবে জানাতে।',
    },
    explanation: {
      en: `In real programs, you often need to represent "nothing selected" or "not found"—such as a search returning no matching user, or resetting an active selection. Assigning 0 or "" can be ambiguous (0 might be a valid score), whereas null unambiguously means "no value".

Because of a famous 1995 implementation quirk in the very first version of JavaScript, typeof null returns "object" rather than "null". Changing it later would have broken existing websites, so it remains in the language specification. Therefore, never check typeof x === "null"—always use strict equality x === null.

Accessing a property on null (like user.name when user is null) immediately throws a TypeError and crashes your function. Modern JavaScript solves this cleanly with optional chaining (user?.name) and nullish coalescing (??).`,
      bn: `বাস্তব অ্যাপ্লিকেশনে প্রায়ই এমন অবস্থা আসে যখন কোনো তথ্য পাওয়া যায়নি বা ব্যবহারকারী কিছু নির্বাচন করেননি। এমন অবস্থায় 0 বা "" রাখলে বিভ্রান্তি হতে পারে (যেমন তাপমাত্রা 0 হতে পারে); তাই স্পষ্টভাবে "কিছুই নেই" বোঝাতে null ব্যবহার করা হয়।

১৯৯৫ সালে JavaScript তৈরির প্রথম সংস্করণের একটি ঐতিহাসিক ত্রুটির কারণে typeof null-এর উত্তর "null" না এসে "object" আসে। পুরোনো ওয়েবসাইট ভেঙে যাওয়ার ভয়ে এটি আর বদলানো হয়নি। তাই কোনো ভেরিয়েবলে null আছে কিনা বুঝতে কখনো typeof ব্যবহার করবেন না—সরাসরি value === null লিখুন।

যদি কোনো ভেরিয়েবলের মান null হয় এবং আপনি user.name এভাবে প্রপার্টি পড়তে চান, তবে প্রোগ্রাম TypeError দিয়ে ক্র্যাশ করবে। এটি এড়াতে অপশনাল চেইনিং (user?.name) ও নালিশ কোয়ালেসিং (??) ব্যবহার করা নিরাপদ।`,
    },
    keyPoints: {
      en: [
        'Intentional Empty Value: Developers assign null explicitly (e.g., let selectedItem = null).',
        'typeof Quirk: typeof null === "object", so always check val === null.',
        'Nullish Coalescing (??): value ?? "Fallback" returns "Fallback" only when value is null or undefined (preserving 0 and "").',
        'Optional Chaining (?.): obj?.prop safely returns undefined instead of throwing if obj is null.',
      ],
      bn: [
        'ইচ্ছাকৃত খালি মান: প্রোগ্রামার নিজেই let selected = null লিখে মান শূন্য বা খালি ঘোষণা করেন।',
        'typeof-এর ব্যতিক্রম: typeof null === "object" হয়, তাই সর্বদা val === null দিয়ে যাচাই করুন।',
        '?? অপারেটর: val ?? "Default" শুধুমাত্র val যদি null বা undefined হয় তবেই ডিফল্ট মান দেয় (0 বা ""-কে বাদ দেয় না)।',
        '?. অপারেটর: user?.name দিলে user null হলেও প্রোগ্রাম ক্র্যাশ না করে undefined রিটার্ন করে।',
      ],
    },
    commonMistakes: {
      en: [
        'Checking typeof data === "null" (always false because typeof null is "object").',
        'Using loose equality x == null without realizing it matches BOTH null and undefined.',
        'Calling methods like result.trim() before checking whether result is null.',
      ],
      bn: [
        'typeof data === "null" দিয়ে পরীক্ষা করা (এটি সবসময় মিথ্যা হয়)।',
        'null যাচাই না করেই তার ভেতর থেকে প্রপার্টি বা মেথড (.length, .trim()) কল করে TypeError ঘটানো।',
        'অসাবধানতাবশত == null ব্যবহার করে null এবং undefined গুলিয়ে ফেলা।',
      ],
    },
    realWorldUse: {
      en: 'Returning null from find/lookup helpers when a record is missing, resetting form state, or clearing selected items in UI state.',
      bn: 'ডাটাবেস বা অ্যারেতে কোনো রেকর্ড খুঁজে না পেলে null রিটার্ন করা এবং UI-তে নির্বাচিত আইটেম রিসেট করা।',
    },
    syntax: `let currentTopic = null;
console.log(currentTopic === null); // true
console.log(currentTopic ?? "None"); // "None"`,
    examples: [
      {
        title: { en: 'Clearing a Selection with null', bn: 'null দিয়ে নির্বাচন খালি করা' },
        code: `let activeUser = "Rafiq";
activeUser = null;
console.log(activeUser);          // null
console.log(activeUser === null); // true`,
        explanation: {
          en: 'Assigning null clears the previous value explicitly without deleting the variable.',
          bn: 'ভেরিয়েবলে null বসালে পূর্বের মান স্পষ্টভাবে খালি হয়।',
        },
      },
      {
        title: { en: 'Safe Lookup with Optional Chaining', bn: '?. ও ?? দিয়ে নিরাপদ লুকআপ' },
        code: `function findStudent(id) {
  return id === 1 ? { name: "Sadia" } : null;
}
const student = findStudent(99);
console.log(student?.name ?? "Not Found"); // "Not Found"`,
        explanation: {
          en: 'Because student is null, student?.name evaluates cleanly to undefined and ?? provides "Not Found".',
          bn: 'student null হওয়ায় student?.name ক্র্যাশ না করে undefined দেয় এবং ?? অপারেটর "Not Found" দেখায়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What will console.log print?', bn: 'console.log কী প্রিন্ট করবে?' },
      code: `const item = null;
console.log(item === null, typeof item);`,
      options: ['true object', 'true null', 'false object', 'false undefined'],
      correctIndex: 0,
      explanation: {
        en: 'item === null is true, and typeof null returns "object" due to a legacy specification quirk.',
        bn: 'item === null সত্য, আর পুরোনো নিয়মের কারণে typeof null-এর মান "object" দেখায়।',
      },
    },
    guidedPractice: {
      title: { en: 'Reset Active Selection Safely', bn: 'নির্বাচিত মান নিরাপদে খালি করুন' },
      instructions: {
        en: 'Initialize selectedProblem to null and check if it equals null.',
        bn: 'selectedProblem-এর মান null দিয়ে শুরু করুন এবং === null দিয়ে যাচাই করুন।',
      },
      starterCode: `let selectedProblem = null;\nconsole.log(selectedProblem === null);`,
      solutionHint: {
        en: 'Always use === null rather than == null to avoid matching undefined accidentally.',
        bn: 'undefined-এর সাথে মিশে যাওয়া এড়াতে সবসময় === null ব্যবহার করুন।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What is the recommended way to test if a variable x holds null?',
          bn: 'x ভেরিয়েবলে null আছে কিনা যাচাই করার সঠিক উপায় কোনটি?',
        },
        options: {
          en: ['x === null', 'typeof x === "null"', 'x == false', 'x === 0'],
          bn: ['x === null', 'typeof x === "null"', 'x == false', 'x === 0'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Strict equality (x === null) checks specifically for null without type coercion.',
          bn: 'x === null কোনো টাইপ পরিবর্তন ছাড়াই সরাসরি null যাচাই করে।',
        },
      },
    ],
  },

  'data-type-undefined': {
    objectives: {
      en: [
        'Recognize the 4 places JavaScript produces undefined automatically (uninitialized variables, missing properties, omitted arguments, void functions).',
        'Contrast undefined ("not yet assigned") with null ("intentionally empty").',
        'Check for undefined safely using === undefined or typeof x === "undefined".',
      ],
      bn: [
        'কখন JavaScript নিজে থেকেই undefined দেয় (মান না দেওয়া ভেরিয়েবল, অনুপস্থিত প্রপার্টি, বাদ পড়া আর্গুমেন্ট, রিটার্নবিহীন ফাংশন) তা জানা।',
        'undefined ও null-এর ধারণাগত পার্থক্য বোঝা।',
        '=== undefined বা typeof ব্যবহার করে নিরাপদ যাচাই শেখা।',
      ],
    },
    concept: {
      en: 'undefined is the built-in primitive value JavaScript assigns automatically whenever a variable, property, parameter, or return value has not been given a value.',
      bn: 'undefined হলো JavaScript-এর স্বয়ংক্রিয় ডিফল্ট মান, যা কোনো ভেরিয়েবলে মান না দিলে, অবজেক্টে প্রপার্টি না থাকলে বা ফাংশন কিছু return না করলে নিজে থেকেই বসে যায়।',
    },
    explanation: {
      en: `Unlike null—which you intentionally assign—undefined usually appears automatically in four situations: (1) declaring a variable with let score; without an initial value; (2) reading an object property or array index that does not exist (arr[99]); (3) calling a function without passing one of its parameters; (4) calling a function that has no return statement (or an empty return;).

Notice the rule difference between let and const: let draft; is completely valid and starts as undefined, whereas const draft; causes a SyntaxError because constants must be initialized immediately.

Using typeof undeclaredVar === "undefined" will not crash even if the variable was never declared at all, whereas reading an undeclared variable directly throws a ReferenceError.`,
      bn: `null প্রোগ্রামার নিজে বসান, কিন্তু undefined সাধারণত ৪টি ক্ষেত্রে JavaScript নিজেই দেয়: (১) মান ছাড়া let score; ডিক্লেয়ার করলে; (২) অবজেক্টে নেই এমন প্রপার্টি বা অ্যারের সীমার বাইরের ইনডেক্স (arr[99]) পড়লে; (৩) ফাংশনে কোনো প্যারামিটারের মান না পাঠালে; (৪) ফাংশনের ভেতরে return না থাকলে।

মনে রাখবেন, let x; মান ছাড়া লেখা যায় এবং এর মান হয় undefined, কিন্তু const x; মান ছাড়া লিখলে SyntaxError হয়—কারণ const-এ সাথে সাথেই মান দিতে হয়।

কখনো কোনো ভেরিয়েবল আদৌ ডিক্লেয়ার হয়েছে কিনা জানতে চাইলে typeof myVar === "undefined" ব্যবহার করা যায়; এতে ভেরিয়েবলটি অঘোষিত হলেও ReferenceError হয় না।`,
    },
    keyPoints: {
      en: [
        'Automatic Default: JavaScript sets uninitialized let/var variables and empty returns to undefined.',
        'typeof undefined === "undefined": Unlike null, typeof reports undefined accurately.',
        'Default Parameters: Function parameters that receive undefined fall back to default values (function greet(name = "Guest")).',
        'Avoid Manual Assignment: Prefer assigning null rather than undefined when intentionally clearing a variable.',
      ],
      bn: [
        'স্বয়ংক্রিয় মান: মান না দিলে বা return না থাকলে JavaScript নিজেই undefined দেয়।',
        'সঠিক typeof: typeof undefined-এর মান সঠিকভাবেই "undefined" আসে।',
        'ডিফল্ট প্যারামিটার: ফাংশনের আর্গুমেন্ট undefined হলে ডিফল্ট মান (name = "Guest") কার্যকর হয়।',
        'null বনাম undefined: নিজে কোনো মান খালি করতে চাইলে undefined না দিয়ে null দিন।',
      ],
    },
    commonMistakes: {
      en: [
        'Forgetting the return keyword inside a function—resulting in undefined when the caller uses the output.',
        'Writing const x; without an initial value.',
        'Trying to read properties of an undefined value (e.g., user.profile.age when profile is missing).',
      ],
      bn: [
        'ফাংশনের ভেতর return লিখতে ভুলে যাওয়া, যার ফলে ফাংশনটি undefined রিটার্ন করে।',
        'মান না দিয়ে const x; ঘোষণা করা।',
        'undefined কোনো মানের ওপর .length বা প্রপার্টি পড়তে গিয়ে TypeError ঘটানো।',
      ],
    },
    realWorldUse: {
      en: 'Detecting optional function arguments, providing fallback configuration defaults, and catching missing fields in parsed API objects.',
      bn: 'অপশনাল ফাংশন আর্গুমেন্ট শনাক্ত করা, ডিফল্ট সেটিংস বসানো এবং API ডাটায় অনুপস্থিত ফিল্ড ধরা।',
    },
    syntax: `let draftCode;
console.log(draftCode);        // undefined
console.log(typeof draftCode); // "undefined"

function noReturn() {}
console.log(noReturn());       // undefined`,
    examples: [
      {
        title: { en: 'Comparing undefined and null', bn: 'undefined এবং null-এর তুলনা' },
        code: `let a;
let b = null;
console.log(a === undefined); // true
console.log(a === b);         // false
console.log(a == b);          // true`,
        explanation: {
          en: 'Strict equality (===) distinguishes undefined from null because they are different types, whereas loose equality (==) treats them as loosely equal.',
          bn: '=== অপারেটর undefined এবং null-কে আলাদা হিসেবে দেখে (false), কিন্তু == অপারেটর true দেখায়।',
        },
      },
      {
        title: { en: 'Missing Property & Missing Return', bn: 'অনুপস্থিত প্রপার্টি ও রিটার্ন ছাড়া ফাংশন' },
        code: `const config = { theme: "dark" };
function logTheme(cfg) {
  console.log(cfg.language); // undefined (missing key)
}
const result = logTheme(config);
console.log(result);         // undefined (no return)`,
        explanation: {
          en: 'Both accessing an absent object property and calling a function without a return statement produce undefined.',
          bn: 'অবজেক্টে না থাকা কী পড়লে এবং return বিহীন ফাংশন কল করলে উভয় ক্ষেত্রেই undefined পাওয়া যায়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What is logged to the console?', bn: 'কনসোলে কী প্রিন্ট হবে?' },
      code: `let score;
console.log(typeof score);`,
      options: ['undefined', 'null', 'object', 'ReferenceError'],
      correctIndex: 0,
      explanation: {
        en: 'score is declared with let without an initial value, so its value and typeof are both "undefined".',
        bn: 'score ঘোষণা করা হলেও মান দেওয়া হয়নি, তাই এর মান ও typeof উভয়ই "undefined"।',
      },
    },
    guidedPractice: {
      title: { en: 'Detect Uninitialized Variables', bn: 'মানহীন ভেরিয়েবল শনাক্ত করুন' },
      instructions: {
        en: 'Declare let pendingHint; and check whether pendingHint === undefined.',
        bn: 'let pendingHint; ঘোষণা করুন এবং তা === undefined কিনা যাচাই করুন।',
      },
      starterCode: `let pendingHint;\nconsole.log(pendingHint === undefined);`,
      solutionHint: {
        en: 'pendingHint holds undefined until you assign a string or another value to it.',
        bn: 'কোনো মান না বসানো পর্যন্ত pendingHint-এর মান undefined থাকবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What is the initial value of a variable declared with "let score;"?',
          bn: '"let score;" এভাবে ডিক্লেয়ার করা ভেরিয়েবলের প্রাথমিক মান কী থাকে?',
        },
        options: {
          en: ['undefined', 'null', '0', '""'],
          bn: ['undefined', 'null', '0', '""'],
        },
        correctIndex: 0,
        explanation: {
          en: 'JavaScript initializes uninitialized let/var variables to undefined.',
          bn: 'মান ছাড়া ঘোষিত let ভেরিয়েবলের প্রাথমিক মান JavaScript-এ undefined হয়।',
        },
      },
    ],
  },
};
