export const OPERATORS_LESSONS = {
  'op-arithmetic': {
    objectives: {
      en: [
        'Perform math with +, -, *, /, % (remainder), and ** (exponentiation).',
        'Use increment (++) and decrement (--) operators properly, including prefix vs. postfix behavior.',
        'Understand operator precedence (parentheses, exponents, multiplication/division, then addition/subtraction).',
      ],
      bn: [
        '+, -, *, /, % (ভাগশেষ) ও ** (সূচক) দিয়ে গাণিতিক হিসাব করা।',
        '++ (ইনক্রিমেন্ট) ও -- (ডিক্রিমেন্ট)-এর প্রিফিক্স ও পোস্টফিক্স আচরণ বোঝা।',
        'অপারেটরের অগ্রাধিকার (precedence) অনুযায়ী হিসাবের সঠিক ক্রম নিয়ন্ত্রণ করা।',
      ],
    },
    concept: {
      en: 'Arithmetic operators take numeric operands and compute a single numerical result, following standard mathematical precedence rules unless explicitly grouped with parentheses.',
      bn: 'গাণিতিক বা অ্যারিথমেটিক অপারেটর সংখ্যার ওপর যোগ, বিয়োগ, গুণ, ভাগ, ভাগশেষ ও সূচকের হিসাব সম্পন্ন করে একটি একক সংখ্যাত্মক ফলাফল দেয়।',
    },
    explanation: {
      en: `JavaScript provides six core binary arithmetic operators: addition (+), subtraction (-), multiplication (*), division (/), remainder (%), and exponentiation (**). Unlike languages such as C or Python's // operator, standard division (/) in JavaScript always produces a floating-point number (for example, 7 / 2 evaluates to 3.5, not 3). When you need an integer quotient, wrap the division with Math.floor(7 / 2) or Math.trunc(7 / 2).

The remainder operator (%)—often called modulo—returns whatever is left over after dividing one number by another (10 % 3 evaluates to 1). It is one of the most useful tools in problem solving: you use n % 2 === 0 to test if a number is even, n % 10 to extract the last digit of an integer, and index % length to wrap cleanly around circular arrays. Exponentiation (**) raises a base to a power (2 ** 3 === 8).

Unary increment (++) and decrement (--) add or subtract 1 from a mutable variable. Pay close attention to operator precedence: ** runs first (right-to-left), followed by *, /, and %, and finally + and -. Whenever an expression mixes multiple operators, using parentheses () guarantees both the exact evaluation order you want and clear readability for anyone reviewing your code.`,
      bn: `JavaScript-এ ছয়টি মূল গাণিতিক অপারেটর রয়েছে: যোগ (+), বিয়োগ (-), গুণ (*), ভাগ (/), ভাগশেষ (%) এবং ঘাত বা সূচক (**)। C বা Java-এর ইন্টিজার ভাগের মতো না হয়ে JavaScript-এর ভাগ (/) সবসময় দশমিকসহ ফলাফল দেয় (যেমন 7 / 2 হলে ফলাফল 3.5, 3 নয়)। পূর্ণসংখ্যার ভাগফল চাইলে Math.floor(7 / 2) বা Math.trunc(7 / 2) ব্যবহার করতে হয়।

মডুলাস বা ভাগশেষ অপারেটর (%) ভাগের পর অবশিষ্ট অংশ ফিরিয়ে দেয় (যেমন 10 % 3 === 1)। সমস্যা সমাধানে এটি অত্যন্ত শক্তিশালী: n % 2 === 0 দিয়ে সংখ্যা জোড় নাকি বিজোড় যাচাই করা যায়, n % 10 দিয়ে যেকোনো সংখ্যার শেষ অঙ্ক বের করা যায় এবং index % length দিয়ে চক্রাকার অ্যারেতে ঘোরানো যায়। আর ** দিয়ে ঘাত বা পাওয়ার হিসাব করা হয় (2 ** 3 === 8)।

একটি ভেরিয়েবলের মান ১ বাড়াতে ++ এবং ১ কমাতে -- ব্যবহার করা হয়। হিসাবের সময় অপারেটরের অগ্রাধিকার (Precedence) মনে রাখা জরুরি: প্রথমে বন্ধনী (), তারপর **, এরপর *, /, % এবং সবশেষে + ও - কাজ করে। জটিল সমীকরণে স্পষ্টতা বজায় রাখতে প্রথম বন্ধনী () ব্যবহার করা সবচেয়ে নিরাপদ।`,
    },
    keyPoints: {
      en: [
        'True Division: 5 / 2 produces 2.5 in JavaScript; use Math.trunc(5 / 2) or Math.floor(5 / 2) when integer division is required.',
        'Remainder Power: % is indispensable for even/odd checks, digit extraction (n % 10), and time conversions (seconds % 60).',
        'Precedence Order: () -> ** -> *, /, % -> +, -. When in doubt, add parentheses.',
        'Watch Out for + with Strings: If either operand of + is a string, JavaScript concatenates text instead of adding numbers.',
      ],
      bn: [
        'দশমিক ভাগ: 5 / 2 দিলে 2.5 আসে; পূর্ণ ভাগফল চাইলে Math.floor(5 / 2) বা Math.trunc(5 / 2) ব্যবহার করুন।',
        '% অপারেটরের বহুমুখী কাজ: জোড়-বিজোড় যাচাই, শেষ অঙ্ক বের করা (n % 10), এবং সেকেন্ডকে মিনিট-সেকেন্ডে রূপান্তর করা।',
        'অগ্রাধিকারের ক্রম: () -> ** -> *, /, % -> +, -। জটিল হিসাবে সবসময় () ব্যবহার করুন।',
        '+ এর সাথে স্ট্রিং সতর্কতা: + এর এক পাশে স্ট্রিং থাকলে যোগের বদলে দুটি মান জোড়া লেগে টেক্সট হয়ে যায়।',
      ],
    },
    commonMistakes: {
      en: [
        'Writing a + b / 2 instead of (a + b) / 2 when computing an average—division executes before addition.',
        'Using ^ for exponentiation: in JavaScript, ^ is bitwise XOR, whereas ** is exponentiation (2 ** 3 === 8).',
        'Mixing prefix (++x, increments before returning) and postfix (x++, returns old value then increments) inside larger expressions.',
      ],
      bn: [
        'গড় বের করার সময় (a + b) / 2 না লিখে a + b / 2 লেখা—ফলে কেবল b-কে ২ দিয়ে ভাগ করা হয়।',
        'পাওয়ার বা সূচকের জন্য **-এর বদলে ^ ব্যবহার করা; JavaScript-এ ^ হলো bitwise XOR।',
        'একই এক্সপ্রেশনে ++x ও x++ মিশিয়ে বিভ্রান্তিকর কোড লেখা।',
      ],
    },
    realWorldUse: {
      en: 'Arithmetic operators drive e-commerce price/tax/discount formulas, pagination offsets, countdown timers (minutes = Math.floor(sec / 60), rem = sec % 60), and physics/game coordinates.',
      bn: 'ই-কমার্সের ডিসকাউন্ট ও ভ্যাট হিসাব, পেজিনেশন, টাইমারে মিনিট-সেকেন্ড বের করা এবং গেমের স্কোর বা পজিশন গণনায় গাণিতিক অপারেটর ব্যবহৃত হয়।',
    },
    syntax: `const sum = 12 + 8;
const remainder = 17 % 5; // 2
const power = 2 ** 4;     // 16`,
    examples: [
      {
        title: { en: 'Even Check & Precedence', bn: 'জোড় সংখ্যা যাচাই ও অগ্রাধিকার' },
        code: `console.log(14 % 2 === 0); // true (even)
console.log(2 + 3 * 4);    // 14
console.log((2 + 3) * 4);  // 20`,
        explanation: {
          en: 'Multiplication has higher precedence than addition unless grouped with parentheses.',
          bn: 'প্রথম বন্ধনী () না থাকলে যোগের আগে গুণের কাজ সম্পন্ন হয়।',
        },
      },
      {
        title: { en: 'Converting Seconds into Minutes & Seconds', bn: 'মোট সেকেন্ডকে মিনিট ও সেকেন্ডে রূপান্তর' },
        code: `const totalSeconds = 185;
const minutes = Math.floor(totalSeconds / 60);
const seconds = totalSeconds % 60;

console.log(minutes + "m " + seconds + "s"); // "3m 5s"`,
        explanation: {
          en: 'Combining Math.floor(x / 60) with x % 60 cleanly splits total seconds into whole minutes and leftover seconds.',
          bn: 'Math.floor(x / 60) দিয়ে পূর্ণ মিনিট এবং x % 60 দিয়ে অবশিষ্ট সেকেন্ড বের করা হয়েছে।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What is the output?', bn: 'আউটপুট কী হবে?' },
      code: `console.log(15 % 4 + 2 ** 3);`,
      options: ['11', '10', '9', '14'],
      correctIndex: 0,
      explanation: {
        en: '2 ** 3 is 8, 15 % 4 is 3, and 3 + 8 equals 11.',
        bn: '2 ** 3 = 8 এবং 15 % 4 = 3; দুটোর যোগফল 3 + 8 = 11।',
      },
    },
    guidedPractice: {
      title: { en: 'Calculate Remainder & Average', bn: 'ভাগশেষ ও গড় হিসাব করুন' },
      instructions: {
        en: 'Compute the average of 10, 20, and 30 using parentheses so addition runs before division.',
        bn: 'প্রথম বন্ধনী ব্যবহার করে 10, 20 ও 30-এর গড় হিসাব করুন।',
      },
      starterCode: `const avg = (10 + 20 + 30) / 3;\nconsole.log(avg);`,
      solutionHint: {
        en: 'Group 10 + 20 + 30 inside parentheses before dividing by 3.',
        bn: '৩ দিয়ে ভাগ করার আগে যোগফলকে (10 + 20 + 30) বন্ধনীর ভেতরে রাখুন।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which operator returns the remainder of integer division?',
          bn: 'ভাগের পর ভাগশেষ বের করতে কোন অপারেটর ব্যবহৃত হয়?',
        },
        options: {
          en: ['%', '/', '**', '//'],
          bn: ['%', '/', '**', '//'],
        },
        correctIndex: 0,
        explanation: {
          en: 'The modulo/remainder operator % computes the remainder left after division.',
          bn: '% অপারেটর ভাগের পর অবশিষ্ট ভাগশেষ নির্ণয় করে।',
        },
      },
    ],
  },

  'op-assignment': {
    objectives: {
      en: [
        'Assign values using = and update mutable variables concisely with +=, -=, *=, /=, %=.',
        'Understand why const bindings cannot be reassigned with = or compound operators.',
        'Evaluate chained or compound updates accurately step by step.',
      ],
      bn: [
        '= দিয়ে মান বসানো এবং +=, -=, *=, /=, %= দিয়ে সংক্ষেপে মান পরিবর্তন করা।',
        'কেন const ভেরিয়েবলে পুনরায় মান বসানো বা += ব্যবহার করা যায় না তা বোঝা।',
        'ধারাবাহিক অ্যাসাইনমেন্ট ধাপে ধাপে নির্ভুলভাবে ট্রেস করা।',
      ],
    },
    concept: {
      en: 'Assignment operators bind or update values inside variables. Compound assignment operators (+=, -=, *=, /=, %=) perform an arithmetic operation on the current value and store the result back in one concise step.',
      bn: 'অ্যাসাইনমেন্ট অপারেটর ভেরিয়েবলের ভেতর মান সংরক্ষণ বা পরিবর্তন করে। কম্পাউন্ড অ্যাসাইনমেন্ট অপারেটর (+=, -=, *=, /=, %=) একসাথে হিসাব করে সেই ভেরিয়েবলেই নতুন মান রেখে দেয়।',
    },
    explanation: {
      en: `The single equals sign (=) in programming does not mean "is equal to" like in algebra—it is a command meaning "evaluate the right-hand side and store the result in the left-hand variable." That is why x = x + 1 is completely valid in JavaScript: first JavaScript reads the current value of x, adds 1, and then writes the new value back into x.

Because updating a variable relative to its previous value happens constantly in loops, accumulators, and counters, JavaScript provides compound assignment shortcuts: +=, -=, *=, /=, %=, and **=. Writing total += price is both shorter and cleaner than writing total = total + price, and += also works with strings to append text (greeting += "!" ).

Notice that every assignment operator mutates the variable binding itself. Therefore, any variable modified with =, +=, or ++ must be declared with let rather than const; attempting total += 5 on a const variable immediately throws a TypeError.`,
      bn: `প্রোগ্রামিংয়ে সমান চিহ্ন (=) গণিতের সমীকরণের মতো নয়; এটি একটি নির্দেশনা যার অর্থ "ডান পাশের হিসাব শেষ করে ফলাফল বাম পাশের ভেরিয়েবলে রাখো"। তাই প্রোগ্রামিংয়ে x = x + 1 লেখা সম্পূর্ণ বৈধ—প্রথমে ডান দিকে x-এর বর্তমান মানের সাথে ১ যোগ হয়, তারপর নতুন মানটি x-এ সংরক্ষিত হয়।

লুপ বা হিসাব-নিকাশে ভেরিয়েবলের মান এভাবে বারবার আপডেট করতে হয় বলেই JavaScript-এ সংক্ষিপ্ত কম্পাউন্ড অপারেটর রয়েছে: +=, -=, *=, /=, %= এবং **=। যেমন score = score + 10 না লিখে score += 10 লেখা অনেক পরিচ্ছন্ন। স্ট্রিংয়ের সাথে += ব্যবহার করে টেক্সটও যুক্ত করা যায়।

মনে রাখা জরুরি যে অ্যাসাইনমেন্ট অপারেটর ভেরিয়েবলের মান বদলে দেয়। তাই যেসব ভেরিয়েবলে +=, -= বা ++ ব্যবহার করা হবে, সেগুলো অবশ্যই let দিয়ে ডিক্লেয়ার করতে হবে। const ভেরিয়েবলে পুনরায় মান বসাতে গেলে TypeError ঘটে।`,
    },
    keyPoints: {
      en: [
        '= Is Assignment, Not Comparison: Always use = to assign a value and === to compare two values.',
        'Accumulator Pattern: Initialize let sum = 0; before a loop, then accumulate inside with sum += item;.',
        'Works with Strings Too: let msg = "Hi"; msg += " HaSaN"; yields "Hi HaSaN".',
        'Requires Mutable Binding: Compound operators fail with TypeError if applied to const variables.',
      ],
      bn: [
        '= হলো মান বসানো, === হলো তুলনা: মান সংরক্ষণে = এবং দুটি মান সমান কিনা দেখতে === ব্যবহার করুন।',
        'অ্যাকিউমুলেটর প্যাটার্ন: লুপের আগে let sum = 0 নিয়ে ভেতরে sum += value লিখে যোগফল বের করা হয়।',
        'স্ট্রিংয়ের সাথেও কাজ করে: let text = "JS"; text += " Quest"; ফলাফল দেয় "JS Quest"।',
        'let আবশ্যক: const ভেরিয়েবলে += বা = ব্যবহার করলে TypeError দেখা দেবে।',
      ],
    },
    commonMistakes: {
      en: [
        'Writing = instead of === inside an if condition (e.g., if (x = 5)), which overwrites x instead of comparing it.',
        'Reversing the symbols into =+ or =- (e.g., x =+ 5 sets x to positive 5 instead of adding 5!).',
        'Trying to use += or ++ on a variable declared with const.',
      ],
      bn: [
        'if শর্তের ভেতর ===-এর বদলে ভুল করে = লেখা, যা তুলনা না করে মান পরিবর্তন করে দেয়।',
        '+= এর বদলে উল্টো করে =+ লেখা (x =+ 5 মানে x-এ +5 বসানো, ৫ যোগ করা নয়)।',
        'const দিয়ে তৈরি ভেরিয়েবলে += বা ++ ব্যবহারের চেষ্টা করা।',
      ],
    },
    realWorldUse: {
      en: 'Compound assignment powers shopping cart subtotals (total += price), game HP/XP bars (xp += 50), bank balance updates, and loop accumulators.',
      bn: 'শপিং কার্টের মোট বিল হিসাব (total += itemPrice), গেমের XP ও স্কোর বাড়ানো, এবং লুপের ভেতর ডাটা গণনায় কম্পাউন্ড অ্যাসাইনমেন্ট প্রতিনিয়ত ব্যবহৃত হয়।',
    },
    syntax: `let xp = 100;
xp += 25; // 125
xp -= 10; // 115
xp *= 2;  // 230`,
    examples: [
      {
        title: { en: 'Updating Counters', bn: 'কাউন্টার আপডেট করা' },
        code: `let coins = 50;
coins += 30;
coins /= 2;
console.log(coins); // 40`,
        explanation: {
          en: '50 + 30 becomes 80, then 80 / 2 becomes 40.',
          bn: 'প্রথমে 50 + 30 = 80 এবং পরে 80 / 2 = 40 হয়।',
        },
      },
      {
        title: { en: 'Building Text with +=', bn: '+= দিয়ে ধাপে ধাপে টেক্সট তৈরি' },
        code: `let logLine = "Steps: ";
logLine += "1";
logLine += " -> 2";
logLine += " -> 3";
console.log(logLine); // "Steps: 1 -> 2 -> 3"`,
        explanation: {
          en: 'The += operator works on strings as well, appending each new piece onto the existing string.',
          bn: 'স্ট্রিংয়ের ক্ষেত্রে += আগের লেখার সাথে নতুন অংশগুলো ধারাবাহিকভাবে জোড়া লাগিয়ে দেয়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What is the final value of x?', bn: 'x-এর চূড়ান্ত মান কত হবে?' },
      code: `let x = 10;
x *= 3;
x %= 7;
console.log(x);`,
      options: ['2', '3', '30', '4'],
      correctIndex: 0,
      explanation: {
        en: '10 * 3 is 30. Then 30 % 7 leaves remainder 2 (since 7 * 4 = 28).',
        bn: '10 * 3 = 30, এবং 30 কে 7 দিয়ে ভাগ করলে ভাগশেষ থাকে 2।',
      },
    },
    guidedPractice: {
      title: { en: 'Track Score Changes', bn: 'স্কোরের পরিবর্তন হিসাব করুন' },
      instructions: {
        en: 'Start total at 20, add 15 with +=, and subtract 5 with -=.',
        bn: 'total = 20 দিয়ে শুরু করে += দিয়ে 15 যোগ এবং -= দিয়ে 5 বিয়োগ করুন।',
      },
      starterCode: `let total = 20;\ntotal += 15;\ntotal -= 5;\nconsole.log(total);`,
      solutionHint: {
        en: 'The output should be 30.',
        bn: 'ফলাফল হবে 30।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What is the expression "count += 4" equivalent to?',
          bn: '"count += 4" নিচের কোনটির সমতুল্য?',
        },
        options: {
          en: ['count = count + 4', 'count == 4', 'count = 4', 'count + 4'],
          bn: ['count = count + 4', 'count == 4', 'count = 4', 'count + 4'],
        },
        correctIndex: 0,
        explanation: {
          en: '+= adds the right operand to the variable and assigns the sum back to the variable.',
          bn: '+= অপারেটর ডান পাশের মানটি যোগ করে পুনরায় সেই ভেরিয়েবলেই সংরক্ষণ করে।',
        },
      },
    ],
  },

  'op-comparison': {
    objectives: {
      en: [
        'Compare values using ===, !==, >, <, >=, <=.',
        'Understand why strict equality (=== / !==) is dramatically safer than loose equality (== / !=).',
        'Compare numbers and strings predictably.',
      ],
      bn: [
        '===, !==, >, <, >=, <= দিয়ে দুটি মানের সঠিক তুলনা করা।',
        'লুজ ইকুয়ালিটি (==)-এর চেয়ে স্ট্রিক্ট ইকুয়ালিটি (===) কেন নিরাপদ তা বোঝা।',
        'সংখ্যা ও টেক্সটের তুলনার আচরণ সঠিকভাবে জানা।',
      ],
    },
    concept: {
      en: 'Comparison operators test relationships between two values and always evaluate to a Boolean (true or false) that drives conditional decisions.',
      bn: 'তুলনামূলক অপারেটর দুটি মানের মধ্যকার সম্পর্ক পরীক্ষা করে এবং সবসময় true অথবা false (Boolean) ফলাফল দেয়, যার ওপর ভিত্তি করে প্রোগ্রাম সিদ্ধান্ত নেয়।',
    },
    explanation: {
      en: `Every conditional branch (if/else) and loop condition depends on comparison operators: strictly equal (===), strictly not equal (!==), greater than (>), less than (<), greater than or equal (>=), and less than or equal (<=). Regardless of whether you compare numbers or strings, the result is always either true or false.

JavaScript has two equality styles: loose (==, !=) and strict (===, !==). Loose equality performs hidden type coercion before comparing—for instance, "5" == 5 evaluates to true, "" == 0 is true, and null == undefined is true. Those implicit conversions can cause baffling bugs when user input arrives as a string from a form.

Strict equality (===) and strict inequality (!==) never convert types behind your back. Both the data type AND the value must match for === to return true ("5" === 5 is false). As a professional rule in modern JavaScript, always default to === and !== and explicitly convert strings to numbers (Number(input)) when numeric comparison is needed.`,
      bn: `প্রোগ্রামের প্রতিটি সিদ্ধান্ত (if/else) ও লুপ চলে তুলনামূলক অপারেটরের ওপর ভিত্তি করে। প্রধান অপারেটরগুলো হলো: === (সমান), !== (অসমান), > (বড়), < (ছোট), >= (বড় বা সমান) এবং <= (ছোট বা সমান)। তুলনার ফলাফল সবসময়ই true অথবা false হয়।

JavaScript-এ সমান যাচাই করার দুটি উপায় আছে: লুজ (==) ও স্ট্রিক্ট (===)। লুজ ইকুয়ালিটি (==) তুলনা করার আগে গোপনে মানের টাইপ বদলে নেয়—ফলে "5" == 5 এবং 0 == false উভয়ই true হয়ে যায়! ফর্ম বা ইনপুট থেকে আসা ডাটার ক্ষেত্রে এটি মারাত্মক বাগ তৈরি করে।

অন্যদিকে স্ট্রিক্ট ইকুয়ালিটি (===) এবং স্ট্রিক্ট নট-ইকুয়াল (!==) কোনো গোপন টাইপ পরিবর্তন করে না; মান এবং ডাটা টাইপ দুটোই এক হতে হয় ("5" === 5 হয় false)। তাই আধুনিক JavaScript-এ সবসময় === ও !== ব্যবহার করা উচিত।`,
    },
    keyPoints: {
      en: [
        'Always Prefer === and !==: Avoid == and != to prevent unexpected automatic type coercion.',
        'Result Is Always Boolean: Even complex comparisons like price >= discountLimit collapse to true or false.',
        'Relational Operators Coerce Strings: Be careful—comparing "10" > 2 converts "10" to 10, whereas "10" > "2" compares alphabetically ("1" < "2" is true, so "10" > "2" is false!).',
        'NaN Never Equals Anything: NaN === NaN is false; use Number.isNaN(val) instead.',
      ],
      bn: [
        'সবসময় === ও !== ব্যবহার করুন: == বা != ব্যবহার করলে অনাকাঙ্ক্ষিত টাইপ কনভার্শন হয়ে ভুল ফলাফল আসতে পারে।',
        'ফলাফল সর্বদা বুলিয়ান: প্রতিটি তুলনা শেষ পর্যন্ত true বা false দেয়।',
        'স্ট্রিং তুলনায় সতর্কতা: দুটি স্ট্রিং তুলনা করলে ("10" > "2") বর্ণমালা অনুযায়ী প্রথম অক্ষর মিলানো হয়, সংখ্যার মান অনুযায়ী নয়!',
        'NaN-এর বিশেষ আচরণ: NaN === NaN ফলাফল false দেয়; এটি পরীক্ষা করতে Number.isNaN() ব্যবহার করতে হয়।',
      ],
    },
    commonMistakes: {
      en: [
        'Chaining comparisons like 10 < x < 20 (JavaScript evaluates 10 < x to a boolean true/false, then compares 1/0 < 20—always true!). Use 10 < x && x < 20.',
        'Using == instead of === and accidentally treating empty strings "" or 0 as equal to false.',
        'Comparing numeric strings directly ("20" < "3") without converting them with Number() first.',
      ],
      bn: [
        'একসাথে 10 < x < 20 লেখা; JavaScript এটিকে গণিতের মতো না পড়ে প্রথমে 10 < x-এর বুলিয়ান মানের সাথে 20-এর তুলনা করে ভুল ফল দেয়। সঠিক নিয়ম হলো 10 < x && x < 20।',
        '=== এর জায়গায় == ব্যবহার করে "" বা 0 কে false-এর সমান ধরে নেওয়া।',
        'ইনপুট স্ট্রিংকে Number() না করেই সরাসরি ছোট-বড় তুলনা করা।',
      ],
    },
    realWorldUse: {
      en: 'Comparison operators validate form thresholds (password.length >= 8), enforce access control (user.role === "admin"), and sort numeric leaderboards or search results.',
      bn: 'পাসওয়ার্ডের দৈর্ঘ্য যাচাই (length >= 8), লগইন রোল চেক (role === "admin") এবং লিডারবোর্ড বা দামের তালিকা সাজাতে তুলনামূলক অপারেটর অপরিহার্য।',
    },
    syntax: `console.log(5 === 5);   // true
console.log("5" === 5); // false
console.log(10 !== 5);  // true
console.log(8 >= 8);    // true`,
    examples: [
      {
        title: { en: 'Strict vs Loose Equality', bn: 'স্ট্রিক্ট বনাম লুজ ইকুয়ালিটি' },
        code: `console.log(0 == false);  // true (coerced)
console.log(0 === false); // false (different types)`,
        explanation: {
          en: '0 is a number and false is a boolean, so strict equality correctly identifies them as distinct.',
          bn: '0 একটি নাম্বার এবং false একটি বুলিয়ান; তাই === তাদের আলাদা হিসেবে শনাক্ত করে।',
        },
      },
      {
        title: { en: 'Avoiding String Comparison Traps', bn: 'স্ট্রিং বনাম সংখ্যার তুলনা' },
        code: `console.log("10" > "2");         // false ("1" comes before "2" alphabetically)
console.log(Number("10") > 2);   // true (numeric comparison)`,
        explanation: {
          en: 'Comparing two strings compares character codes lexicographically; convert user input with Number() before comparing magnitudes.',
          bn: 'দুটি স্ট্রিং তুলনা করলে অক্ষরক্রমে হয়, কিন্তু Number() দিয়ে রূপান্তর করলে সঠিক গাণিতিক তুলনা হয়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What will be logged?', bn: 'কনসোলে কী প্রিন্ট হবে?' },
      code: `console.log("10" !== 10, 10 <= 10);`,
      options: ['true true', 'false true', 'true false', 'false false'],
      correctIndex: 0,
      explanation: {
        en: '"10" and 10 have different types so !== is true, and 10 <= 10 is also true.',
        bn: '"10" ও 10-এর টাইপ ভিন্ন হওয়ায় !== true এবং 10 <= 10-ও true।',
      },
    },
    guidedPractice: {
      title: { en: 'Verify Age Range', bn: 'বয়স সীমা যাচাই করুন' },
      instructions: {
        en: 'Compare userAge against minimumAge (18) using >= and strict equality.',
        bn: '>= এবং === ব্যবহার করে userAge যাচাই করুন।',
      },
      starterCode: `const userAge = 18;\nconst isAdult = userAge >= 18;\nconsole.log(isAdult);`,
      solutionHint: {
        en: '18 >= 18 evaluates to true.',
        bn: '18 >= 18 শর্তটি সত্য (true) হয়।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What does "7" === 7 evaluate to?',
          bn: '"7" === 7 এক্সপ্রেশনটির মান কী?',
        },
        options: {
          en: ['false', 'true', 'undefined', 'NaN'],
          bn: ['false', 'true', 'undefined', 'NaN'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Strict equality checks both type and value; string "7" is not equal to number 7.',
          bn: '=== টাইপও পরীক্ষা করে; তাই স্ট্রিং "7" এবং সংখ্যা 7 সমান নয় (false)।',
        },
      },
    ],
  },

  'op-logical': {
    objectives: {
      en: [
        'Combine multiple conditions cleanly using && (AND), || (OR), and ! (NOT).',
        'Understand short-circuit evaluation and fallback defaults with || vs. nullish coalescing (??).',
        'Apply parentheses to group complex Boolean logic safely.',
      ],
      bn: [
        '&& (AND), || (OR) ও ! (NOT) দিয়ে একাধিক শর্ত যুক্ত করা।',
        'শর্ট-সার্কিট ইভ্যালুয়েশন এবং || বনাম ?? (Nullish Coalescing) ব্যবহার বোঝা।',
        'জটিল শর্তে প্রথম বন্ধনী ব্যবহার করে সঠিক লজিক তৈরি করা।',
      ],
    },
    concept: {
      en: 'Logical operators combine or invert Boolean conditions so programs can express multi-rule decisions and safe fallback values.',
      bn: 'লজিক্যাল অপারেটর একাধিক শর্তকে একত্রিত করে অথবা কোনো শর্তের বিপরীত মান তৈরি করে প্রোগ্রামকে জটিল সিদ্ধান্ত নিতে সাহায্য করে।',
    },
    explanation: {
      en: `Real-world logic rarely relies on a single condition. Logical AND (&&) evaluates to true only when every condition is true; if any condition is false, the whole expression is false. Logical OR (||) evaluates to true when at least one condition is true. Logical NOT (!) flips true into false and false into true.

JavaScript evaluates && and || from left to right using short-circuit evaluation: as soon as the final outcome is certain, JavaScript stops evaluating. With A && B, if A is falsy, B is never run—useful for safely guarding property access like user && user.name. With A || B, if A is truthy, B is skipped.

In modern JavaScript, keep operator precedence in mind: ! runs first, then &&, and finally ||. Because && binds tighter than ||, always wrap mixed expressions in parentheses—for instance, (isAdmin || isModerator) && isActive—so your intent is crystal clear.`,
      bn: `বাস্তব সমস্যায় সাধারণত একটি নয়, একাধিক শর্ত একসাথে যাচাই করতে হয়। লজিক্যাল AND (&&) তখনই true হয় যখন সব শর্ত সত্য থাকে। লজিক্যাল OR (||) তখনই true হয় যখন অন্তত একটি শর্ত সত্য হয়। আর লজিক্যাল NOT (!) যেকোনো সত্য মানকে মিথ্যা এবং মিথ্যা মানকে সত্যে উল্টে দেয়।

JavaScript-এ && ও || বাম থেকে ডানে শর্ট-সার্কিট (short-circuit) নিয়মে কাজ করে: অর্থাৎ বাম পাশ দেখেই ফলাফল নিশ্চিত হয়ে গেলে ডান পাশের অংশ আর চালানো হয় না। যেমন user && user.isActive কোডে user না থাকলে ডান পাশের কোড চালিয়ে ক্র্যাশ ঘটাবে না।

অগ্রাধিকারের দিক থেকে ! সবার আগে, তারপর && এবং সবশেষে || কাজ করে। যেহেতু ||-এর চেয়ে &&-এর জোর বেশি, তাই && ও || একসাথে লিখলে সবসময় প্রথম বন্ধনী () দিয়ে শর্তগুলো আলাদা করে দেওয়া উচিত—যেমন (isAdmin || isEditor) && isVerified।`,
    },
    keyPoints: {
      en: [
        'Short-Circuit Guarding: user && user.email prevents accessing a property when user is null or undefined.',
        'Precedence Rule: ! has highest precedence, followed by &&, then ||. Use () whenever mixing && and ||.',
        'Nullish Fallback (??): Unlike || (which treats 0 and "" as falsy), ?? only falls back when the left value is null or undefined.',
        'De Morgan’s Insight: !(a && b) equals !a || !b, and !(a || b) equals !a && !b.',
      ],
      bn: [
        'শর্ট-সার্কিট সুরক্ষা: data && data.length লিখলে data খালি (null) থাকলেও প্রোগ্রাম এরর দিয়ে থেমে যাবে না।',
        'অগ্রাধিকার নিয়ম: ! -> && -> ||। একসাথে && ও || ব্যবহার করলে অবশ্যই বন্ধনী () দিন।',
        'ডিফল্ট মানের জন্য ??: || অপারেটর 0 বা ""-কেও মিথ্যা ধরে নেয়, কিন্তু ?? কেবল null ও undefined হলেই বিকল্প মান নেয়।',
        'ডি-মরগান সূত্র: !(a && b) এবং !a || !b যুক্তিগতভাবে সমান।',
      ],
    },
    commonMistakes: {
      en: [
        'Writing a === 1 || 2 intending "a is 1 or 2"—JavaScript parses it as (a === 1) || 2, which is always truthy! Write a === 1 || a === 2.',
        'Forgetting parentheses when mixing && and ||, causing && to bind more tightly than expected.',
        'Using score || 100 as a default when score can legitimately be 0 (0 is falsy, so 0 || 100 becomes 100!). Use score ?? 100 instead.',
      ],
      bn: [
        '"a-এর মান 1 অথবা 2" বোঝাতে a === 1 || 2 লেখা; সঠিক নিয়ম হলো a === 1 || a === 2।',
        '&& ও || একসাথে লেখার সময় বন্ধনী না দেওয়া।',
        'শূন্য (0) বৈধ মান হতে পারা সত্ত্বেও score || 100 লিখে ফেলা; এখানে 0-কে falsy ভেবে 100 বসে যাবে। সঠিক উপায় score ?? 100।',
      ],
    },
    realWorldUse: {
      en: 'Logical operators power authentication checks (isLoggedIn && !isBanned), search filters (matchesCategory && price <= maxPrice), and safe configuration defaults.',
      bn: 'অথেনটিকেশন যাচাই (isLoggedIn && hasToken), ই-কমার্স সার্চ ফিল্টার এবং সেটিংসের ডিফল্ট মান নির্ধারণে লজিক্যাল অপারেটর ব্যবহৃত হয়।',
    },
    syntax: `const hasKey = true;
const isAdmin = false;
console.log(hasKey && !isAdmin); // true
console.log(hasKey || isAdmin);  // true`,
    examples: [
      {
        title: { en: 'Range Checking with &&', bn: '&& দিয়ে সীমা যাচাই' },
        code: `const score = 82;
const validGrade = score >= 0 && score <= 100;
console.log(validGrade); // true`,
        explanation: {
          en: 'In JavaScript you cannot write 0 <= score <= 100 directly; instead combine two comparisons with &&.',
          bn: 'JavaScript-এ 0 <= score <= 100 এভাবে না লিখে && দিয়ে দুটি শর্ত যুক্ত করতে হয়।',
        },
      },
      {
        title: { en: 'Safe Default with ?? vs ||', bn: '|| এবং ?? দিয়ে ডিফল্ট মান নির্ধারণ' },
        code: `const userScore = 0;
console.log(userScore || 50); // 50 (0 is falsy!)
console.log(userScore ?? 50); // 0  (only null/undefined fall back)`,
        explanation: {
          en: 'When 0 or "" is a valid value, ?? preserves it instead of falling back to the default.',
          bn: 'যখন 0 বা "" বৈধ মান হতে পারে, তখন ||-এর বদলে ?? ব্যবহার করা নিরাপদ।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What is printed?', bn: 'ফলাফল কী প্রিন্ট হবে?' },
      code: `const a = true;
const b = false;
console.log(!b && (a || b));`,
      options: ['true', 'false', 'undefined', 'NaN'],
      correctIndex: 0,
      explanation: {
        en: '!b is true and (a || b) is true, so true && true evaluates to true.',
        bn: '!b হলো true এবং (a || b) হলো true; তাই true && true = true।',
      },
    },
    guidedPractice: {
      title: { en: 'Access Control Logic', bn: 'প্রবেশাধিকার যুক্তি লিখুন' },
      instructions: {
        en: 'Check if a learner can unlock the certificate: completedAll && passedFinal.',
        bn: 'completedAll && passedFinal ব্যবহার করে সার্টিফিকেটের যোগ্যতা যাচাই করুন।',
      },
      starterCode: `const completedAll = true;\nconst passedFinal = false;\nconst canEarn = completedAll && passedFinal;\nconsole.log(canEarn);`,
      solutionHint: {
        en: 'Since passedFinal is false, && evaluates to false.',
        bn: 'passedFinal মিথ্যা হওয়ায় &&-এর ফলাফল হবে false।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'Which operator returns true if at least one of two conditions is true?',
          bn: 'দুটি শর্তের মধ্যে অন্তত একটি সত্য হলেই কোন অপারেটর true দেয়?',
        },
        options: {
          en: ['|| (Logical OR)', '&& (Logical AND)', '! (Logical NOT)', '=== (Strict Equal)'],
          bn: ['|| (Logical OR)', '&& (Logical AND)', '! (Logical NOT)', '=== (Strict Equal)'],
        },
        correctIndex: 0,
        explanation: {
          en: 'Logical OR (||) returns true when either operand is truthy.',
          bn: 'লজিক্যাল OR (||) যেকোনো একটি শর্ত সত্য হলেই true রিটার্ন করে।',
        },
      },
    ],
  },

  'op-bitwise': {
    objectives: {
      en: [
        'Understand how JavaScript converts numbers into 32-bit signed integers for bitwise operations.',
        'Use & (AND), | (OR), ^ (XOR), ~ (NOT), << (left shift), and >> (right shift).',
        'Apply classic bitwise techniques such as parity checking (n & 1) and permission bitmasks.',
      ],
      bn: [
        'বিটওয়াইজ অপারেশনে সংখ্যা কীভাবে ৩২-বিট বাইনারিতে রূপান্তরিত হয় তা বোঝা।',
        '&, |, ^, ~, << এবং >> অপারেটরগুলোর কাজ জানা।',
        'বিটওয়াইজ দিয়ে জোড়-বিজোড় যাচাই (n & 1) ও বিটমাস্ক কৌশল ব্যবহার করা।',
      ],
    },
    concept: {
      en: 'Bitwise operators manipulate individual binary bits (0s and 1s) of 32-bit signed integers rather than decimal digits.',
      bn: 'বিটওয়াইজ অপারেটর সম্পূর্ণ দশমিক সংখ্যার বদলে সংখ্যার ভেতরের প্রতিটি বাইনারি বিট (0 এবং 1)-এর ওপর সরাসরি কাজ করে।',
    },
    explanation: {
      en: `Although JavaScript stores regular numbers as 64-bit floating-point values, whenever you apply a bitwise operator, JavaScript converts the operands into 32-bit signed integers, performs the operation bit-by-bit, and converts the result back into a standard number.

Each operator aligns the bits vertically: & (AND) outputs 1 only when both bits are 1; | (OR) outputs 1 if at least one bit is 1; ^ (XOR) outputs 1 when the two bits differ; and ~ (NOT) flips every bit (resulting in -(n + 1) in two's complement). For instance, 5 (0101) & 3 (0011) produces 1 (0001), while 5 | 3 produces 7 (0111).

Shift operators slide bits left or right: left shift (<< k) multiplies an integer by 2^k, and sign-preserving right shift (>> k) divides by 2^k while rounding down. Bitwise operations are extremely fast and are commonly used for compact permission flags, color channel packing (RGB), and low-level competitive programming tricks.`,
      bn: `JavaScript সাধারণত সংখ্যাকে ৬৪-বিট ফ্লোটিং-পয়েন্ট হিসেবে রাখে, কিন্তু কোনো বিটওয়াইজ অপারেটর ব্যবহার করলে ইঞ্জিন সংখ্যাটিকে ৩২-বিট পূর্ণসংখ্যায় (binary 0 ও 1) রূপান্তর করে প্রতিটি বিটে আলাদা আলাদা অপারেশন চালায় এবং ফলাফল ফিরিয়ে দেয়।

বিটওয়াইজ অপারেটরগুলোর মূল কাজ: & (AND) দুটি বিটই ১ হলে ১ দেয়; | (OR) যেকোনো একটি ১ হলেই ১ দেয়; ^ (XOR) দুটি বিট ভিন্ন হলে ১ দেয়; এবং ~ (NOT) প্রতিটি বিট উল্টে দেয়। উদাহরণস্বরূপ, 5 (0101) ও 3 (0011)-এর ক্ষেত্রে 5 & 3 = 1 (0001) এবং 5 | 3 = 7 (0111)।

শিফট অপারেটর বিটগুলোকে ডানে বা বামে সরায়: বামে k ঘর শিফট (<< k) করলে সংখ্যাটি 2^k দিয়ে গুণ হয়, আর ডানে k ঘর শিফট (>> k) করলে 2^k দিয়ে ভাগ হয়। বিটওয়াইজ কৌশল ব্যবহার করে অতি দ্রুত জোড়-বিজোড় পরীক্ষা (n & 1), পারমিশন ফ্ল্যাগ এবং RGB কালার প্রসেসিং করা যায়।`,
    },
    keyPoints: {
      en: [
        '32-Bit Limit: Bitwise operators truncate numbers beyond 32 bits; do not use them on huge integers (> 2^31 - 1) or decimals.',
        'XOR Self-Cancellation: x ^ x is always 0, and x ^ 0 is always x—useful for finding a unique unpaired element in an array.',
        'Fast Powers of Two: 1 << k computes 2^k quickly for 0 <= k <= 30.',
        'Do Not Confuse & with &&: & is bitwise AND on numbers; && is logical AND for Boolean control flow.',
      ],
      bn: [
        '৩২-বিট সীমা: বিটওয়াইজ অপারেটর কেবল ৩২-বিট পূর্ণসংখ্যার ওপর কাজ করে; দশমিক বা অতি বড় সংখ্যার ক্ষেত্রে সঠিক ফল দেয় না।',
        'XOR-এর চমৎকার বৈশিষ্ট্য: x ^ x = 0 এবং x ^ 0 = x; এটি দিয়ে অ্যারেতে জোড়াবিহীন একক সংখ্যা খুঁজে বের করা যায়।',
        '২-এর ঘাত নির্ণয়: 1 << k সহজেই 2^k তৈরি করে।',
        '& এবং && এক নয়: & হলো সংখ্যার বিটওয়াইজ অপারেশন, আর && হলো লজিক্যাল শর্ত যুক্ত করার অপারেটর।',
      ],
    },
    commonMistakes: {
      en: [
        'Using ^ thinking it calculates exponentiation (power). Use ** for exponents.',
        'Using bitwise & or | inside if conditions instead of logical && or ||—bitwise does not short-circuit.',
        'Applying bitwise shifts to numbers larger than 2,147,483,647 and encountering 32-bit signed overflow.',
      ],
      bn: [
        'সূচকের জন্য ** না লিখে ^ লেখা; JavaScript-এ ^ মানে bitwise XOR।',
        'শর্ত যাচাইয়ের জায়গায় && বা ||-এর বদলে ভুল করে & বা | ব্যবহার করা।',
        '৩২-বিট সীমার বাইরের বড় সংখ্যায় বিটওয়াইজ অপারেশন চালিয়ে নেতিবাচক মান পেয়ে যাওয়া।',
      ],
    },
    realWorldUse: {
      en: 'Bitwise operators power permission bitmasks (READ = 1, WRITE = 2, EXEC = 4), RGB/RGBA pixel manipulation on HTML5 Canvas, hashing, and fast algorithmic parity checks.',
      bn: 'অ্যাক্সেস পারমিশন ফ্ল্যাগ (READ | WRITE), ক্যানভাস ইমেজের RGB কালার প্রসেসিং, ক্রিপ্টোগ্রাফি এবং দ্রুত অ্যালগরিদম সমাধানে বিটওয়াইজ ব্যবহৃত হয়।',
    },
    syntax: `console.log(5 & 3);  // 1  (0101 & 0011 = 0001)
console.log(5 | 3);  // 7  (0101 | 0011 = 0111)
console.log(5 ^ 3);  // 6  (0101 ^ 0011 = 0110)
console.log(4 << 1); // 8`,
    examples: [
      {
        title: { en: 'Bitwise Even/Odd Check', bn: 'বিটওয়াইজ দিয়ে জোড়-বিজোড় যাচাই' },
        code: `const n = 7;
console.log((n & 1) === 1); // true (odd because lowest bit is 1)`,
        explanation: {
          en: 'Every odd integer ends with bit 1 in binary, so n & 1 equals 1 for odd numbers and 0 for even numbers.',
          bn: 'প্রতিটি বিজোড় সংখ্যার শেষ বাইনারি বিট 1 হয়, তাই n & 1-এর মান 1 হলে সংখ্যাটি বিজোড়।',
        },
      },
      {
        title: { en: 'Permission Flags with Bitmasks', bn: 'বিটমাস্ক দিয়ে পারমিশন নিয়ন্ত্রণ' },
        code: `const READ = 1;  // 001
const WRITE = 2; // 010
const userPerms = READ | WRITE; // 011 (3)

console.log("Can write:", (userPerms & WRITE) !== 0); // true`,
        explanation: {
          en: 'Combining flags with | packs multiple booleans into a single integer, and testing with & checks whether a specific flag is active.',
          bn: '| দিয়ে একাধিক পারমিশন একত্রে রাখা যায় এবং & দিয়ে নির্দিষ্ট পারমিশন আছে কিনা যাচাই করা যায়।',
        },
      },
    ],
    outputPrediction: {
      prompt: { en: 'What does 6 | 3 print?', bn: '6 | 3-এর ফলাফল কী?' },
      code: `// 6 is 0110, 3 is 0011
console.log(6 | 3);`,
      options: ['7', '2', '5', '9'],
      correctIndex: 0,
      explanation: {
        en: '0110 | 0011 equals 0111 in binary, which is 7 in decimal.',
        bn: '0110 এবং 0011-এর বিটওয়াইজ OR করলে 0111 পাওয়া যায়, যার দশমিক মান 7।',
      },
    },
    guidedPractice: {
      title: { en: 'Multiply by 4 Using Bit Shift', bn: 'বিট শিফট দিয়ে ৪ গুণ করুন' },
      instructions: {
        en: 'Use << 2 on the number 3 to shift its bits two places left.',
        bn: '3 সংখ্যাটির বিট বাম দিকে ২ ঘর সরাতে << 2 ব্যবহার করুন।',
      },
      starterCode: `const result = 3 << 2;\nconsole.log(result);`,
      solutionHint: {
        en: 'Shifting left by 2 multiplies by 2^2 = 4, yielding 12.',
        bn: '২ ঘর বামে সরালে সংখ্যাটি 2^2 = 4 দিয়ে গুণ হয়ে 12 হবে।',
      },
    },
    knowledgeCheck: [
      {
        question: {
          en: 'What is the result of 5 & 1 in JavaScript?',
          bn: 'JavaScript-এ 5 & 1-এর ফলাফল কত?',
        },
        options: {
          en: ['1', '0', '5', '6'],
          bn: ['1', '0', '5', '6'],
        },
        correctIndex: 0,
        explanation: {
          en: '5 in binary is 101 and 1 is 001. Bitwise AND produces 001, which is 1.',
          bn: '5 (101) ও 1 (001)-এর বিটওয়াইজ AND করলে পাওয়া যায় 001 অর্থাৎ 1।',
        },
      },
    ],
  },
};
