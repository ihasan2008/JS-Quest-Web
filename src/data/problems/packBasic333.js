import { buildBasicExtraProblems } from './packBasicExtra.js';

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
  timeComplexity = 'O(1)',
  spaceComplexity = 'O(1)',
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
    difficulty: 'Easy',
    category,
    linkedTopicId,
    xpReward: 25,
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

export function buildBasicProblemsPack() {
  const problems = [];

  // 1. 30 Distinct Real-World Unit, Geometry & Math Formula Problems
  const formulaSpecs = [
    ['km-to-meters', 'kmToMeters', 'km', 'Kilometers to Meters', 'কিলোমিটার থেকে মিটার', 'Return km * 1000.', 'km * 1000 রিটার্ন করুন।', 'return km * 1000;', [[1], [2.5], [0], [10], [0.4]]],
    ['hours-to-minutes', 'hoursToMinutes', 'hours', 'Hours to Minutes', 'ঘণ্টা থেকে মিনিট', 'Return hours * 60.', 'hours * 60 রিটার্ন করুন।', 'return hours * 60;', [[1], [2.5], [0], [8], [0.5]]],
    ['days-to-hours', 'daysToHours', 'days', 'Days to Hours', 'দিন থেকে ঘণ্টা', 'Return days * 24.', 'days * 24 রিটার্ন করুন।', 'return days * 24;', [[1], [3], [0], [7], [10]]],
    ['mb-to-kb', 'megabytesToKb', 'mb', 'Megabytes to Kilobytes', 'মেগাবাইট থেকে কিলোবাইট', 'Return mb * 1024.', 'mb * 1024 রিটার্ন করুন।', 'return mb * 1024;', [[1], [4], [0], [16], [0.5]]],
    ['celsius-to-kelvin', 'celsiusToKelvin', 'c', 'Celsius to Kelvin', 'সেলসিয়াস থেকে কেলভিন', 'Return Math.round((c + 273.15) * 100) / 100.', 'c + 273.15 রিটার্ন করুন (২ দশমিক)।', 'return Math.round((c + 273.15) * 100) / 100;', [[0], [100], [-273.15], [25], [-40]]],
    ['rect-perimeter', 'rectPerimeter', 'w, h', 'Rectangle Perimeter', 'আয়তক্ষেত্রের পরিসীমা', 'Return 2 * (w + h).', '2 * (w + h) রিটার্ন করুন।', 'return 2 * (w + h);', [[4, 5], [10, 3], [1, 1], [6, 2], [12, 8]]],
    ['triangle-area', 'triangleArea', 'base, height', 'Triangle Area', 'ত্রিভুজের ক্ষেত্রফল', 'Return 0.5 * base * height.', '0.5 * base * height রিটার্ন করুন।', 'return 0.5 * base * height;', [[6, 4], [10, 5], [0, 8], [7, 3], [12, 10]]],
    ['square-area', 'squareArea', 'side', 'Square Area', 'বর্গক্ষেত্রের ক্ষেত্রফল', 'Return side * side.', 'side * side রিটার্ন করুন।', 'return side * side;', [[5], [12], [0], [1], [2.5]]],
    ['square-perimeter', 'squarePerimeter', 'side', 'Square Perimeter', 'বর্গক্ষেত্রের পরিসীমা', 'Return side * 4.', 'side * 4 রিটার্ন করুন।', 'return side * 4;', [[5], [12], [0], [1], [3.5]]],
    ['cube-volume', 'cubeVolume', 'edge', 'Cube Volume', 'ঘনকের আয়তন', 'Return edge ** 3.', 'edge ** 3 রিটার্ন করুন।', 'return edge ** 3;', [[2], [3], [0], [1], [5]]],
    ['circle-diameter', 'circleDiameter', 'radius', 'Circle Diameter', 'বৃত্তের ব্যাস', 'Return radius * 2.', 'radius * 2 রিটার্ন করুন।', 'return radius * 2;', [[5], [12.5], [0], [1], [30]]],
    ['simple-interest', 'simpleInterest', 'p, r, t', 'Simple Interest Amount', 'সরল মুনাফা হিসাব', 'Return (p * r * t) / 100.', '(p * r * t) / 100 রিটার্ন করুন।', 'return (p * r * t) / 100;', [[1000, 5, 2], [500, 10, 3], [0, 8, 5], [2000, 4.5, 1], [1200, 6, 4]]],
    ['discounted-price', 'discountedPrice', 'price, pct', 'Price After Discount', 'ছাড়ের পর মূল্য', 'Return Math.round(price * (1 - pct / 100) * 100) / 100.', 'ছাড় বাদ দিয়ে মূল্য রিটার্ন করুন।', 'return Math.round(price * (1 - pct / 100) * 100) / 100;', [[100, 20], [250, 10], [80, 0], [50, 50], [120, 15]]],
    ['bill-with-tip', 'billWithTip', 'bill, tipPct', 'Restaurant Bill With Tip', 'টিপসহ বিল হিসাব', 'Return Math.round(bill * (1 + tipPct / 100) * 100) / 100.', 'টিপসসহ মোট বিল রিটার্ন করুন।', 'return Math.round(bill * (1 + tipPct / 100) * 100) / 100;', [[100, 15], [50, 20], [40, 0], [80, 10], [125, 12]]],
    ['salary-with-bonus', 'salaryWithBonus', 'base, bonus', 'Total Pay With Bonus', 'বোনাসসহ মোট বেতন', 'Return base + bonus.', 'base + bonus রিটার্ন করুন।', 'return base + bonus;', [[3000, 500], [1500, 0], [4200, 800], [0, 200], [5000, 1250]]],
    ['travel-distance', 'travelDistance', 'speed, time', 'Distance From Speed & Time', 'বেগ ও সময় থেকে দূরত্ব', 'Return speed * time.', 'speed * time রিটার্ন করুন।', 'return speed * time;', [[60, 2], [45, 3], [0, 5], [80, 1.5], [100, 4]]],
    ['average-of-three', 'averageOfThree', 'a, b, c', 'Average of Three Numbers', 'তিনটি সংখ্যার গড়', 'Return Math.round(((a + b + c) / 3) * 100) / 100.', 'তিনটির গড় ২ দশমিক স্থান পর্যন্ত রিটার্ন করুন।', 'return Math.round(((a + b + c) / 3) * 100) / 100;', [[3, 6, 9], [10, 20, 30], [0, 0, 0], [-3, 0, 3], [1, 2, 4]]],
    ['weighted-quiz-score', 'weightedQuizScore', 'quiz, exam', 'Weighted Course Score', 'ওজনযুক্ত কোর্স নম্বর', 'Return Math.round((quiz * 0.4 + exam * 0.6) * 100) / 100.', 'quiz * 0.4 + exam * 0.6 রিটার্ন করুন।', 'return Math.round((quiz * 0.4 + exam * 0.6) * 100) / 100;', [[80, 90], [100, 50], [0, 0], [75, 85], [60, 70]]],
    ['leftover-cookies', 'leftoverCookies', 'cookies, kids', 'Leftover Cookies Remainder', 'অবশিষ্ট কুকি ভাগশেষ', 'Return kids === 0 ? cookies : cookies % kids.', 'cookies % kids রিটার্ন করুন।', 'return kids === 0 ? cookies : cookies % kids;', [[17, 5], [20, 4], [5, 0], [9, 10], [100, 7]]],
    ['inches-to-cm', 'inchesToCentimeters', 'inches', 'Inches to Centimeters', 'ইঞ্চি থেকে সেন্টিমিটার', 'Return Math.round(inches * 2.54 * 100) / 100.', 'inches * 2.54 রিটার্ন করুন।', 'return Math.round(inches * 2.54 * 100) / 100;', [[1], [10], [0], [5], [12]]],
    ['liters-to-ml', 'litersToMilliliters', 'liters', 'Liters to Milliliters', 'লিটার থেকে মিলিলিটার', 'Return liters * 1000.', 'liters * 1000 রিটার্ন করুন।', 'return liters * 1000;', [[1], [2.5], [0], [0.25], [10]]],
    ['kg-to-grams', 'kilogramsToGrams', 'kg', 'Kilograms to Grams', 'কেজি থেকে গ্রাম', 'Return kg * 1000.', 'kg * 1000 রিটার্ন করুন।', 'return kg * 1000;', [[1], [3.5], [0], [0.5], [12]]],
    ['weekly-earnings', 'weeklyEarnings', 'hourlyRate, hrs', 'Weekly Wage Calculator', 'সাপ্তাহিক মজুরি হিসাব', 'Return hourlyRate * hrs.', 'hourlyRate * hrs রিটার্ন করুন।', 'return hourlyRate * hrs;', [[20, 40], [15, 10], [25, 0], [18.5, 20], [50, 35]]],
    ['fuel-trip-cost', 'fuelTripCost', 'km, kmPerLiter, pricePerLiter', 'Trip Fuel Cost', 'ভ্রমণে জ্বালানি খরচ', 'Return Math.round((km / kmPerLiter) * pricePerLiter * 100) / 100.', 'ভ্রমণের মোট জ্বালানি খরচ রিটার্ন করুন।', 'return Math.round((km / kmPerLiter) * pricePerLiter * 100) / 100;', [[100, 10, 1.5], [200, 20, 2], [0, 15, 2], [150, 15, 1.8], [300, 12, 1.2]]],
    ['fahrenheit-to-celsius', 'fahrenheitToCelsius', 'f', 'Fahrenheit to Celsius', 'ফারেনহাইট থেকে সেলসিয়াস', 'Return Math.round(((f - 32) * 5 / 9) * 100) / 100.', '((f - 32) * 5 / 9) রিটার্ন করুন।', 'return Math.round(((f - 32) * 5 / 9) * 100) / 100;', [[32], [212], [-40], [98.6], [68]]],
    ['meters-to-cm', 'metersToCentimeters', 'm', 'Meters to Centimeters', 'মিটার থেকে সেন্টিমিটার', 'Return m * 100.', 'm * 100 রিটার্ন করুন।', 'return m * 100;', [[1], [3.2], [0], [10], [0.05]]],
    ['years-to-months', 'yearsToMonths', 'years', 'Years to Months', 'বছর থেকে মাস', 'Return years * 12.', 'years * 12 রিটার্ন করুন।', 'return years * 12;', [[1], [5], [0], [10], [2.5]]],
    ['weeks-to-days', 'weeksToDays', 'weeks', 'Weeks to Days', 'সপ্তাহ থেকে দিন', 'Return weeks * 7.', 'weeks * 7 রিটার্ন করুন।', 'return weeks * 7;', [[1], [4], [0], [52], [10]]],
  ];

  for (const [id, fn, params, titleEn, titleBn, descEn, descBn, body, tests] of formulaSpecs) {
    problems.push(
      makeProblem({
        id: `basic-${id}`,
        category: 'operators-math',
        linkedTopicId: 'op-arithmetic',
        titleEn,
        titleBn,
        descEn: `Write a function ${fn}(${params}). ${descEn}`,
        descBn: `${fn}(${params}) ফাংশন লিখুন। ${descBn}`,
        functionName: fn,
        params,
        starterComment: descEn,
        testArgsList: tests,
        hintEn: 'Apply direct arithmetic operators and return the result.',
        hintBn: 'সরাসরি গাণিতিক অপারেটর ব্যবহার করে মান রিটার্ন করুন।',
        solutionCode: `function ${fn}(${params}) {\n  ${body}\n}`,
        explanationEn: 'Direct arithmetic evaluation runs in O(1) constant time.',
        explanationBn: 'সরাসরি গাণিতিক গণনা O(1) সময়ে সম্পন্ন হয়।',
      })
    );
  }

  // 2. 25 Distinct Numeric Predicate & Range Checks
  const predicateSpecs = [
    ['is-negative', 'isNegativeNumber', 'n', 'Check Negative Number', 'ঋণাত্মক সংখ্যা যাচাই', 'Return true if n < 0, otherwise false.', 'n < 0 হলে true রিটার্ন করুন।', 'return n < 0;', [[-5], [0], [12], [-0.5], [100]]],
    ['is-zero', 'isExactlyZero', 'n', 'Check Zero Equality', 'শূন্যের সমতা যাচাই', 'Return true if n === 0, otherwise false.', 'n === 0 হলে true রিটার্ন করুন।', 'return n === 0;', [[0], [1], [-1], [0.0], [42]]],
    ['is-pos-even', 'isPositiveEven', 'n', 'Check Positive Even Integer', 'ধনাত্মক জোড় সংখ্যা যাচাই', 'Return true if n > 0 and n % 2 === 0.', 'n > 0 এবং জোড় হলে true রিটার্ন করুন।', 'return n > 0 && n % 2 === 0;', [[4], [-4], [0], [7], [18]]],
    ['is-pos-odd', 'isPositiveOdd', 'n', 'Check Positive Odd Integer', 'ধনাত্মক বিজোড় সংখ্যা যাচাই', 'Return true if n > 0 and n % 2 === 1.', 'n > 0 এবং বিজোড় হলে true রিটার্ন করুন।', 'return n > 0 && n % 2 === 1;', [[5], [-5], [0], [8], [13]]],
    ['in-10-20', 'isBetween10And20', 'n', 'Check Inclusive Range 10..20', '১০ থেকে ২০ সীমা যাচাই', 'Return true if 10 <= n <= 20.', '10 <= n <= 20 হলে true রিটার্ন করুন।', 'return n >= 10 && n <= 20;', [[15], [10], [20], [9], [21]]],
    ['out-0-100', 'isOutside0And100', 'n', 'Check Outside 0..100 Range', '০..১০০ সীমার বাইরে যাচাই', 'Return true if n < 0 or n > 100.', 'n < 0 বা n > 100 হলে true রিটার্ন করুন।', 'return n < 0 || n > 100;', [[-1], [101], [50], [0], [100]]],
    ['single-digit', 'isSingleDigitInt', 'n', 'Check Single-Digit Non-Negative', 'এক অঙ্কের অ-ঋণাত্মক সংখ্যা', 'Return true if integer n is between 0 and 9 inclusive.', 'n ০ থেকে ৯-এর মধ্যে হলে true।', 'return Number.isInteger(n) && n >= 0 && n <= 9;', [[0], [9], [10], [-1], [5]]],
    ['two-digit', 'isTwoDigitInt', 'n', 'Check Two-Digit Positive Integer', 'দুই অঙ্কের ধনাত্মক সংখ্যা', 'Return true if integer n is between 10 and 99 inclusive.', 'n ১০ থেকে ৯৯-এর মধ্যে হলে true।', 'return Number.isInteger(n) && n >= 10 && n <= 99;', [[10], [99], [9], [100], [45]]],
    ['three-digit', 'isThreeDigitInt', 'n', 'Check Three-Digit Positive Integer', 'তিন অঙ্কের ধনাত্মক সংখ্যা', 'Return true if integer n is between 100 and 999 inclusive.', 'n ১০০ থেকে ৯৯৯-এর মধ্যে হলে true।', 'return Number.isInteger(n) && n >= 100 && n <= 999;', [[100], [999], [99], [1000], [512]]],
    ['ends-zero', 'endsInDigitZero', 'n', 'Check Ends With Zero Digit', 'শেষ অঙ্ক শূন্য যাচাই', 'Return true if integer n ends in digit 0.', 'পূর্ণসংখ্যা n-এর শেষ অঙ্ক ০ হলে true।', 'return n % 10 === 0;', [[20], [0], [25], [-30], [101]]],
    ['ends-five', 'endsInDigitFive', 'n', 'Check Ends With Digit 5', 'শেষ অঙ্ক ৫ যাচাই', 'Return true if integer n ends in digit 5 (positive or negative).', 'পূর্ণসংখ্যা n-এর শেষ অঙ্ক ৫ হলে true।', 'return Math.abs(n) % 10 === 5;', [[25], [-15], [50], [5], [14]]],
    ['perfect-square', 'isPerfectSquareInt', 'n', 'Check Perfect Square Integer', 'পূর্ণবর্গ সংখ্যা যাচাই', 'Return true if n >= 0 and Math.sqrt(n) is an integer.', 'n পূর্ণবর্গ হলে true রিটার্ন করুন।', 'return n >= 0 && Number.isInteger(Math.sqrt(n));', [[16], [0], [1], [15], [-9]]],
    ['century-year', 'isCenturyYear', 'year', 'Check Century Year', 'শতাব্দী বছর যাচাই', 'Return true if year > 0 and year % 100 === 0.', 'year > 0 এবং ১০০ দ্বারা বিভাজ্য হলে true।', 'return year > 0 && year % 100 === 0;', [[2000], [1900], [2024], [0], [2100]]],
    ['leap-year', 'isLeapYearSimple', 'year', 'Gregorian Leap Year Check', 'লিপ ইয়ার যাচাই', 'Return true if year is a valid Gregorian leap year.', 'গ্রেগোরিয়ান নিয়মে লিপ ইয়ার হলে true।', 'return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;', [[2024], [1900], [2000], [2023], [2020]]],
    ['teen-age', 'isTeenAge', 'age', 'Check Teenage Range (13..19)', 'কিশোর বয়স (১৩..১৯) যাচাই', 'Return true if 13 <= age <= 19.', '১৩ থেকে ১৯-এর মধ্যে হলে true।', 'return age >= 13 && age <= 19;', [[13], [19], [12], [20], [16]]],
    ['valid-month', 'isValidMonthNum', 'm', 'Check Valid Month (1..12)', 'বৈধ মাস (১..১২) যাচাই', 'Return true if integer m is between 1 and 12.', '১ থেকে ১২ পূর্ণসংখ্যা হলে true।', 'return Number.isInteger(m) && m >= 1 && m <= 12;', [[1], [12], [0], [13], [6]]],
    ['valid-pct', 'isValidPercentage', 'p', 'Check Valid Percentage (0..100)', 'বৈধ শতাংশ (০..১০০) যাচাই', 'Return true if 0 <= p <= 100.', '০ থেকে ১০০-এর মধ্যে হলে true।', 'return p >= 0 && p <= 100;', [[0], [100], [-1], [101], [72.5]]],
    ['boiling-water', 'isBoilingWaterC', 'tempC', 'Check Boiling Point (>= 100°C)', 'পানির স্ফুটনাঙ্ক যাচাই', 'Return true if tempC >= 100.', 'tempC >= 100 হলে true।', 'return tempC >= 100;', [[100], [120], [99.9], [0], [-10]]],
    ['freezing-water', 'isFreezingWaterC', 'tempC', 'Check Freezing Point (<= 0°C)', 'পানির হিমাঙ্ক যাচাই', 'Return true if tempC <= 0.', 'tempC <= 0 হলে true।', 'return tempC <= 0;', [[0], [-5], [0.1], [25], [-40]]],
    ['same-sign', 'areSameSign', 'a, b', 'Check Two Non-Zero Numbers Same Sign', 'দুটি সংখ্যার একই চিহ্ন যাচাই', 'Return true if both a and b are > 0 or both are < 0.', 'a ও b উভয়ই ধনাত্মক বা উভয়ই ঋণাত্মক হলে true।', 'return (a > 0 && b > 0) || (a < 0 && b < 0);', [[3, 9], [-2, -7], [0, 5], [-3, 4], [0, 0]]],
    ['opp-sign', 'areOppositeSigns', 'a, b', 'Check Two Non-Zero Numbers Opposite Signs', 'বিপরীত চিহ্ন যাচাই', 'Return true if one is > 0 and the other is < 0.', 'একটি ধনাত্মক ও অন্যটি ঋণাত্মক হলে true।', 'return (a > 0 && b < 0) || (a < 0 && b > 0);', [[-3, 5], [7, -1], [0, 4], [2, 8], [-5, -6]]],
    ['strict-inc-3', 'isStrictlyIncreasing3', 'a, b, c', 'Check 3 Numbers Strictly Increasing', '৩টি সংখ্যা ক্রমবর্ধমান যাচাই', 'Return true if a < b && b < c.', 'a < b < c হলে true।', 'return a < b && b < c;', [[1, 2, 3], [1, 2, 2], [5, 3, 8], [-10, 0, 10], [3, 2, 1]]],
    ['valid-triangle', 'canFormTriangle', 'a, b, c', 'Triangle Inequality Check', 'ত্রিভুজ গঠন যোগ্যতা যাচাই', 'Return true if positive sides a, b, c satisfy the triangle inequality.', 'তিন বাহু দিয়ে ত্রিভুজ আঁকা গেলে true।', 'return a > 0 && b > 0 && c > 0 && a + b > c && a + c > b && b + c > a;', [[3, 4, 5], [1, 2, 3], [0, 4, 5], [5, 5, 5], [2, 2, 10]]],
    ['sq-equal', 'isSquareNumbersEqual', 'a, b', 'Compare Squared Magnitudes', 'বর্গের সমতা যাচাই', 'Return true if a * a === b * b.', 'a * a === b * b হলে true।', 'return a * a === b * b;', [[4, -4], [5, 5], [3, 4], [0, 0], [-7, 6]]],
  ];

  for (const [id, fn, params, titleEn, titleBn, descEn, descBn, body, tests] of predicateSpecs) {
    problems.push(
      makeProblem({
        id: `basic-pred-${id}`,
        category: 'operators-math',
        linkedTopicId: 'op-comparison',
        titleEn,
        titleBn,
        descEn: `Write a function ${fn}(${params}). ${descEn}`,
        descBn: `${fn}(${params}) ফাংশন লিখুন। ${descBn}`,
        functionName: fn,
        params,
        starterComment: descEn,
        testArgsList: tests,
        hintEn: 'Combine comparison and logical operators cleanly.',
        hintBn: 'তুলনামূলক ও লজিক্যাল অপারেটর একসাথে ব্যবহার করুন।',
        solutionCode: `function ${fn}(${params}) {\n  ${body}\n}`,
        explanationEn: 'Evaluates boolean predicate in O(1) time.',
        explanationBn: 'O(1) সময়ে বুলিয়ান শর্ত যাচাই করা হয়েছে।',
      })
    );
  }

  // 3. 20 Distinct Named Conditional Tier Classifiers
  const classifierSpecs = [
    ['age-group', 'classifyAgeGroup', 'age', 'Age Group Classifier', 'বয়স শ্রেণিবিভাগ', 'Return "Child" (<13), "Teen" (<20), "Adult" (<65), or "Senior".', 'বয়স অনুযায়ী শ্রেণি রিটার্ন করুন।', "if (age < 13) return 'Child';\n  if (age < 20) return 'Teen';\n  if (age < 65) return 'Adult';\n  return 'Senior';", [[8], [16], [30], [70], [13]]],
    ['battery-status', 'classifyBatteryStatus', 'pct', 'Battery Level Classifier', 'ব্যাটারি স্তর নির্ণয়', 'Return "Critical" (<15), "Low" (<40), "Normal" (<85), or "Full".', 'শতাংশ অনুযায়ী ব্যাটারির অবস্থা রিটার্ন করুন।', "if (pct < 15) return 'Critical';\n  if (pct < 40) return 'Low';\n  if (pct < 85) return 'Normal';\n  return 'Full';", [[10], [25], [60], [95], [15]]],
    ['shipping-tier', 'classifyShippingTier', 'total', 'Shipping Fee Tier', 'ডেলিভারি চার্জ স্তর', 'Return 0 if total >= 100, 5 if total >= 50, else 12.', 'মোট মূল্য অনুযায়ী ডেলিভারি ফি রিটার্ন করুন।', 'if (total >= 100) return 0;\n  if (total >= 50) return 5;\n  return 12;', [[120], [50], [30], [99], [0]]],
    ['wind-speed', 'classifyWindSpeed', 'kmh', 'Wind Strength Classifier', 'বাতাসের গতি শ্রেণি', 'Return "Calm" (<10), "Breeze" (<35), "Gale" (<75), or "Storm".', 'গতি অনুযায়ী বাতাসের ধরন রিটার্ন করুন।', "if (kmh < 10) return 'Calm';\n  if (kmh < 35) return 'Breeze';\n  if (kmh < 75) return 'Gale';\n  return 'Storm';", [[5], [20], [50], [90], [10]]],
    ['body-temp', 'classifyBodyTemp', 'tempC', 'Body Temperature Alert', 'শরীরের তাপমাত্রা যাচাই', 'Return "Low" (<36), "Normal" (<=37.5), "Mild Fever" (<=39), or "High Fever".', 'তাপমাত্রা অনুযায়ী অবস্থা রিটার্ন করুন।', "if (tempC < 36) return 'Low';\n  if (tempC <= 37.5) return 'Normal';\n  if (tempC <= 39) return 'Mild Fever';\n  return 'High Fever';", [[35], [36.8], [38.2], [40], [37.5]]],
    ['traffic-speed', 'classifyTrafficSpeed', 'speed', 'Speed Limit Zone Alert', 'গতিসীমা সতর্কতা', 'Return "Ok" (<=60), "Warning" (<=80), or "Ticket".', 'গতি অনুযায়ী সতর্কতা রিটার্ন করুন।', "if (speed <= 60) return 'Ok';\n  if (speed <= 80) return 'Warning';\n  return 'Ticket';", [[50], [60], [75], [95], [0]]],
    ['water-phase', 'classifyWaterPhase', 'tempC', 'Water Physical State', 'পানির ভৌত অবস্থা', 'Return "Ice" (<=0), "Liquid" (<100), or "Steam".', 'তাপমাত্রা অনুযায়ী পানির অবস্থা রিটার্ন করুন।', "if (tempC <= 0) return 'Ice';\n  if (tempC < 100) return 'Liquid';\n  return 'Steam';", [[-5], [0], [25], [100], [99]]],
    ['bmi-range', 'classifyBmiRange', 'bmi', 'BMI Category Tag', 'বিএমআই শ্রেণি', 'Return "Underweight" (<18.5), "Normal" (<25), "Overweight" (<30), or "Obese".', 'BMI অনুযায়ী শ্রেণি রিটার্ন করুন।', "if (bmi < 18.5) return 'Underweight';\n  if (bmi < 25) return 'Normal';\n  if (bmi < 30) return 'Overweight';\n  return 'Obese';", [[17], [22], [27], [33], [18.5]]],
    ['credit-band', 'classifyCreditBand', 'pts', 'Credit Score Band', 'ক্রেডিট স্কোর স্তর', 'Return "Excellent" (>=750), "Good" (>=680), "Fair" (>=600), or "Poor".', 'স্কোর অনুযায়ী স্তর রিটার্ন করুন।', "if (pts >= 750) return 'Excellent';\n  if (pts >= 680) return 'Good';\n  if (pts >= 600) return 'Fair';\n  return 'Poor';", [[780], [700], [620], [540], [750]]],
    ['password-len', 'classifyPasswordLen', 'str', 'Password Length Strength', 'পাসওয়ার্ড দৈর্ঘ্য শক্তি', 'Return "Weak" (<6), "Medium" (<10), or "Strong".', 'দৈর্ঘ্য অনুযায়ী পাসওয়ার্ড শক্তি রিটার্ন করুন।', "if (str.length < 6) return 'Weak';\n  if (str.length < 10) return 'Medium';\n  return 'Strong';", [['abc'], ['abcdef'], ['abcdefghij'], [''], ['123456789']]],
    ['loyalty-tier', 'classifyLoyaltyTier', 'points', 'Loyalty Membership Tier', 'মেম্বারশিপ স্তর', 'Return "Gold" (>=1000), "Silver" (>=300), or "Bronze".', 'পয়েন্ট অনুযায়ী মেম্বারশিপ স্তর রিটার্ন করুন।', "if (points >= 1000) return 'Gold';\n  if (points >= 300) return 'Silver';\n  return 'Bronze';", [[1200], [300], [150], [999], [0]]],
    ['weather-temp', 'classifyWeatherTemp', 'c', 'Weather Comfort Label', 'আবহাওয়া আরামদায়কতা', 'Return "Cold" (<12), "Mild" (<26), or "Hot".', 'তাপমাত্রা অনুযায়ী আবহাওয়া লেবেল রিটার্ন করুন।', "if (c < 12) return 'Cold';\n  if (c < 26) return 'Mild';\n  return 'Hot';", [[5], [20], [34], [12], [26]]],
    ['stock-alert', 'classifyStockAlert', 'qty', 'Inventory Stock Status', 'স্টক সতর্কতা অবস্থা', 'Return "Out" (<=0), "Reorder" (<=5), or "Healthy".', 'পরিমাণ অনুযায়ী স্টক অবস্থা রিটার্ন করুন।', "if (qty <= 0) return 'Out';\n  if (qty <= 5) return 'Reorder';\n  return 'Healthy';", [[0], [3], [5], [20], [-1]]],
    ['humidity-level', 'classifyHumidityLevel', 'h', 'Humidity Comfort Zone', 'আর্দ্রতা স্তর', 'Return "Dry" (<30), "Comfortable" (<=60), or "Humid".', 'আর্দ্রতা অনুযায়ী অবস্থা রিটার্ন করুন।', "if (h < 30) return 'Dry';\n  if (h <= 60) return 'Comfortable';\n  return 'Humid';", [[20], [45], [60], [80], [30]]],
    ['noise-db', 'classifyNoiseDecibels', 'db', 'Noise Level Classifier', 'শব্দের মাত্রা নির্ণয়', 'Return "Quiet" (<40), "Moderate" (<75), or "Loud".', 'ডেসিবেল অনুযায়ী শব্দের স্তর রিটার্ন করুন।', "if (db < 40) return 'Quiet';\n  if (db < 75) return 'Moderate';\n  return 'Loud';", [[25], [55], [90], [40], [75]]],
    ['uv-risk', 'classifyUvRisk', 'uv', 'UV Index Risk Rating', 'ইউভি ঝুঁকি নির্ণয়', 'Return "Low" (<3), "Moderate" (<6), "High" (<8), or "Extreme".', 'UV সূচক অনুযায়ী ঝুঁকি রিটার্ন করুন।', "if (uv < 3) return 'Low';\n  if (uv < 6) return 'Moderate';\n  if (uv < 8) return 'High';\n  return 'Extreme';", [[1], [4], [7], [10], [3]]],
    ['air-quality', 'classifyAirQuality', 'aqi', 'Air Quality Rating', 'বায়ুমান স্তর', 'Return "Good" (<=50), "Fair" (<=100), "Unhealthy" (<=200), or "Hazardous".', 'AQI অনুযায়ী বায়ুমান রিটার্ন করুন।', "if (aqi <= 50) return 'Good';\n  if (aqi <= 100) return 'Fair';\n  if (aqi <= 200) return 'Unhealthy';\n  return 'Hazardous';", [[30], [80], [150], [260], [50]]],
    ['ping-latency', 'classifyPingLatency', 'ms', 'Network Ping Quality', 'নেটওয়ার্ক পিং মান', 'Return "Fast" (<50), "Okay" (<150), or "Lag".', 'পিং সময় অনুযায়ী নেটওয়ার্ক মান রিটার্ন করুন।', "if (ms < 50) return 'Fast';\n  if (ms < 150) return 'Okay';\n  return 'Lag';", [[20], [100], [220], [50], [149]]],
    ['tax-bracket', 'classifyTaxBracket', 'income', 'Simple Tax Rate Percent', 'আয়কর হার নির্ণয়', 'Return 0 (<=10000), 10 (<=50000), or 20.', 'আয় অনুযায়ী করের হার রিটার্ন করুন।', 'if (income <= 10000) return 0;\n  if (income <= 50000) return 10;\n  return 20;', [[8000], [10000], [35000], [80000], [50000]]],
  ];

  for (const [id, fn, params, titleEn, titleBn, descEn, descBn, body, tests] of classifierSpecs) {
    problems.push(
      makeProblem({
        id: `basic-cls-${id}`,
        category: 'control-flow',
        linkedTopicId: 'cf-else-if',
        titleEn,
        titleBn,
        descEn: `Write a function ${fn}(${params}). ${descEn}`,
        descBn: `${fn}(${params}) ফাংশন লিখুন। ${descBn}`,
        functionName: fn,
        params,
        starterComment: descEn,
        testArgsList: tests,
        hintEn: 'Order threshold checks from one boundary to the next using if/else if.',
        hintBn: 'সীমা অনুযায়ী ধারাবাহিক if/else if ব্যবহার করুন।',
        solutionCode: `function ${fn}(${params}) {\n  ${body}\n}`,
        explanationEn: 'Cascading conditional branches classify input ranges in O(1) time.',
        explanationBn: 'ধারাবাহিক কন্ডিশনের মাধ্যমে O(1) সময়ে শ্রেণি নির্ধারণ করা হয়েছে।',
      })
    );
  }

  // 4. 30 Distinct Named String Formatting & Inspection Problems
  const stringSpecs = [
    ['first-char', 'getFirstCharacter', 's', 'First Character or Empty', 'প্রথম অক্ষর বা খালি', 'Return the first character of s, or "" if empty.', 'প্রথম অক্ষর বা খালি স্ট্রিং রিটার্ন করুন।', "return s.length ? s[0] : '';", [['JavaScript'], [''], ['A'], [' hello'], ['123']]],
    ['last-char', 'getLastCharacter', 's', 'Last Character or Empty', 'শেষ অক্ষর বা খালি', 'Return the last character of s, or "" if empty.', 'শেষ অক্ষর বা খালি স্ট্রিং রিটার্ন করুন।', "return s.length ? s[s.length - 1] : '';", [['JavaScript'], [''], ['Z'], ['hi!'], ['99']]],
    ['trim-upper', 'trimToUppercase', 's', 'Trim & Convert to Uppercase', 'ট্রিম ও বড় হাতের অক্ষর', 'Trim s and return it in uppercase.', 'দুই পাশের স্পেস সরিয়ে বড় হাতের অক্ষরে রিটার্ন করুন।', 'return s.trim().toUpperCase();', [['  js quest  '], ['hello'], [''], ['  AbC '], ['123']]],
    ['trim-lower', 'trimToLowercase', 's', 'Trim & Convert to Lowercase', 'ট্রিম ও ছোট হাতের অক্ষর', 'Trim s and return it in lowercase.', 'দুই পাশের স্পেস সরিয়ে ছোট হাতের অক্ষরে রিটার্ন করুন।', 'return s.trim().toLowerCase();', [['  JS QUEST  '], ['Hello'], [''], ['  AbC '], ['XYZ']]],
    ['count-spaces', 'countSpaceChars', 's', 'Count Space Characters', 'স্পেস অক্ষর গণনা', 'Count how many " " space characters appear in s.', 'স্ট্রিংয়ে মোট কতটি স্পেস আছে গণনা করুন।', "let c = 0;\n  for (const ch of s) if (ch === ' ') c += 1;\n  return c;", [['a b c'], [''], ['   '], ['nospaces'], ['hi there! ']]],
    ['count-consonants', 'countConsonantChars', 's', 'Count English Consonants', 'ব্যঞ্জনবর্ণ গণনা', 'Count ASCII letters a-z in s that are NOT vowels (a, e, i, o, u), case-insensitive.', 'স্বরবর্ণ বাদে ইংরেজি অক্ষরগুলো গণনা করুন।', "let c = 0;\n  for (const ch of s.toLowerCase()) {\n    if (ch >= 'a' && ch <= 'z' && !'aeiou'.includes(ch)) c += 1;\n  }\n  return c;", [['JavaScript'], ['aeiou'], [''], ['123!'], ['Rhythm']]],
    ['count-digits', 'countDigitChars', 's', 'Count Digit Characters (0-9)', 'অঙ্ক অক্ষর গণনা', 'Count how many characters in s are digits between "0" and "9".', 'স্ট্রিংয়ে ০ থেকে ৯ পর্যন্ত কয়টি অঙ্ক আছে গণনা করুন।', "let c = 0;\n  for (const ch of s) if (ch >= '0' && ch <= '9') c += 1;\n  return c;", [['Room 402B'], ['no digits'], [''], ['2026-12-03'], ['007']]],
    ['has-https', 'hasHttpsPrefix', 'url', 'Check HTTPS URL Prefix', 'HTTPS প্রিফিক্স যাচাই', 'Return true if trimmed url starts with "https://".', 'url "https://" দিয়ে শুরু হলে true রিটার্ন করুন।', "return url.trim().startsWith('https://');", [['https://js.dev'], ['http://js.dev'], ['  https://a.b  '], [''], ['ftp://x']]],
    ['has-js-ext', 'hasJsExtension', 'file', 'Check .js File Extension', '.js ফাইল এক্সটেনশন যাচাই', 'Return true if lowercase file ends with ".js".', 'ফাইলের নাম .js দিয়ে শেষ হলে true রিটার্ন করুন।', "return file.trim().toLowerCase().endsWith('.js');", [['app.js'], ['index.JS'], ['styles.css'], [''], ['main.ts']]],
    ['spaces-hyphens', 'spacesToHyphens', 's', 'Replace Spaces With Hyphens', 'স্পেসকে হাইফেনে রূপান্তর', 'Trim s and collapse any whitespace runs into single hyphens "-".', 'স্পেসগুলোকে "-" দিয়ে পরিবর্তন করুন।', "return s.trim() ? s.trim().replace(/\\s+/g, '-') : '';", [['hello world'], ['  one   two  '], [''], ['js'], ['a b c']]],
    ['strip-spaces', 'stripAllSpaces', 's', 'Remove All Whitespace', 'সব স্পেস অপসারণ', 'Remove all whitespace characters from s.', 'স্ট্রিংয়ের সব স্পেস মুছে ফেলুন।', "return s.replace(/\\s+/g, '');", [['a b  c'], ['   '], ['js'], ['\thello\n'], ['1 2 3']]],
    ['double-space', 'doubleTextWithSpace', 's', 'Duplicate Trimmed Text With Space', 'স্পেসসহ টেক্সট দ্বিগুণ', 'Trim s; if empty return "", else return "<s> <s>".', 'ট্রিম করে খালি না হলে "<s> <s>" রিটার্ন করুন।', "const t = s.trim();\n  return t ? `${t} ${t}` : '';", [['go'], ['  js  '], [''], ['hi!'], ['  ']]],
    ['wrap-parens', 'wrapInParentheses', 's', 'Wrap Text in Parentheses', 'প্রথম বন্ধনীতে আবদ্ধ করা', 'Return `(${s})`.', '(${s}) আকারে রিটার্ন করুন।', 'return `(${s})`;', [['ok'], [''], ['42'], ['a+b'], ['x']]],
    ['wrap-angles', 'wrapInAngleBrackets', 's', 'Wrap Text in Angle Brackets', 'অ্যাঙ্গেল ব্র্যাকেটে আবদ্ধ করা', 'Return `<${s}>`.', '<${s}> আকারে রিটার্ন করুন।', 'return `<${s}>`;', [['div'], [''], ['tag'], ['br'], ['span']]],
    ['first-word', 'getFirstWord', 's', 'Extract First Word', 'প্রথম শব্দ বের করা', 'Trim s and return the first whitespace-separated word ("" if empty).', 'বাক্যের প্রথম শব্দটি রিটার্ন করুন।', "const t = s.trim();\n  return t ? t.split(/\\s+/)[0] : '';", [['  hello world  '], ['single'], [''], ['one two three'], ['   ']]],
    ['last-word', 'getLastWord', 's', 'Extract Last Word', 'শেষ শব্দ বের করা', 'Trim s and return the last whitespace-separated word ("" if empty).', 'বাক্যের শেষ শব্দটি রিটার্ন করুন।', "const t = s.trim();\n  if (!t) return '';\n  const parts = t.split(/\\s+/);\n  return parts[parts.length - 1];", [['  hello world  '], ['single'], [''], ['one two three'], ['   ']]],
    ['mask-user', 'maskUsername', 'name', 'Mask Middle Characters of Name', 'নামের মাঝের অক্ষর মাস্কিং', 'If name.length <= 2 return name; else keep first and last char with "*" in between.', 'প্রথম ও শেষ অক্ষর রেখে মাঝের অক্ষর "*" দিন।', "if (name.length <= 2) return name;\n  return name[0] + '*'.repeat(name.length - 2) + name[name.length - 1];", [['Nadia'], ['ab'], [''], ['Rafi'], ['JavaScript']]],
    ['two-initials', 'extractTwoInitials', 'fullName', 'Extract Uppercase Initials', 'নামের আদ্যক্ষর বের করা', 'Return uppercase initials of up to first two words in fullName.', 'নামের প্রথম দুটি শব্দের বড় হাতের আদ্যক্ষর রিটার্ন করুন।', "const parts = fullName.trim().split(/\\s+/).filter(Boolean);\n  return parts.slice(0, 2).map((w) => w[0].toUpperCase()).join('');", [['Ada Lovelace'], ['  alan   turing '], ['grace'], [''], ['A B C']]],
    ['all-upper', 'checkAllUppercase', 's', 'Check All Uppercase String', 'সব বড় হাতের অক্ষর যাচাই', 'Return true if s is non-empty and equals s.toUpperCase() while differing from s.toLowerCase().', 'স্ট্রিংয়ের সব অক্ষর বড় হাতের হলে true।', 'return s.length > 0 && s === s.toUpperCase() && s !== s.toLowerCase();', [['HELLO'], ['Hello'], ['123'], [''], ['JS!']]],
    ['all-lower', 'checkAllLowercase', 's', 'Check All Lowercase String', 'সব ছোট হাতের অক্ষর যাচাই', 'Return true if s is non-empty and equals s.toLowerCase() while differing from s.toUpperCase().', 'স্ট্রিংয়ের সব অক্ষর ছোট হাতের হলে true।', 'return s.length > 0 && s === s.toLowerCase() && s !== s.toUpperCase();', [['hello'], ['Hello'], ['123'], [''], ['js!']]],
    ['has-exclaim', 'hasExclamationEnd', 's', 'Check Ends With Exclamation', 'বিস্ময়চিহ্ন সমাপ্তি যাচাই', 'Return true if trimmed s ends with "!".', 'ট্রিম করা স্ট্রিং "!" দিয়ে শেষ হলে true।', "return s.trim().endsWith('!');", [['Great!  '], ['Hello?'], [''], ['!'], ['wow! now']]],
    ['pad-two', 'padTwoDigits', 'n', 'Zero-Pad Two Digits', 'দুই অঙ্কে শূন্য প্যাডিং', 'Convert non-negative integer n to string and padStart(2, "0").', 'কমপক্ষে ২ অঙ্কে "0" প্যাডিং করুন।', "return String(n).padStart(2, '0');", [[5], [12], [0], [9], [105]]],
    ['strip-dots', 'stripTrailingDots', 's', 'Remove Trailing Periods', 'শেষের ডট অপসারণ', 'Remove all trailing "." characters from s.', 'স্ট্রিংয়ের শেষের সব "." মুছে ফেলুন।', "return s.replace(/\\.+$/, '');", [['hello...'], ['a.b.c'], ['...'], [''], ['done.']]],
    ['swap-ends', 'swapFirstLastChars', 's', 'Swap First & Last Characters', 'প্রথম ও শেষ অক্ষর অদলবদল', 'If s.length < 2 return s; otherwise swap first and last characters.', 'দৈর্ঘ্য >= ২ হলে প্রথম ও শেষ অক্ষর অদলবদল করুন।', 'if (s.length < 2) return s;\n  return s[s.length - 1] + s.slice(1, -1) + s[0];', [['code'], ['a'], [''], ['ab'], ['hello']]],
    ['join-colon', 'joinPairWithColon', 'a, b', 'Join Two Labels With Colon', 'কোলন দিয়ে দুটি টেক্সট যুক্ত করা', 'Return `${String(a).trim()}: ${String(b).trim()}`.', 'দুটি মানকে ": " দিয়ে যুক্ত করে রিটার্ন করুন।', 'return `${String(a).trim()}: ${String(b).trim()}`;', [['id', 42], [' role ', ' admin '], ['x', 'y'], ['', ''], ['port', 3000]]],
    ['reverse-label', 'reverseShortLabel', 's', 'Reverse Non-Space Characters', 'স্পেস বাদে উল্টো স্ট্রিং', 'Strip spaces from s and return the characters in reverse order.', 'স্পেস সরিয়ে স্ট্রিং উল্টে দিন।', "return s.replace(/\\s+/g, '').split('').reverse().join('');", [['a b c'], ['js'], [''], ['hello world'], ['12 34']]],
    ['has-at-sign', 'checkContainsAtSymbol', 's', 'Check Single @ Symbol Presence', 'একটি @ চিহ্ন যাচাই', 'Return true if s contains "@" exactly once.', 'স্ট্রিংয়ে "@" ঠিক একবার থাকলে true।', "return s.split('@').length === 2;", [['user@mail.com'], ['no-at'], ['a@b@c'], [''], ['@']]],
    ['trim-length', 'trimAndMeasureLength', 's', 'Measure Trimmed String Length', 'ট্রিম করা দৈর্ঘ্য নির্ণয়', 'Return s.trim().length.', 'দুই পাশের স্পেস বাদ দিয়ে দৈর্ঘ্য রিটার্ন করুন।', 'return s.trim().length;', [['  hello  '], ['   '], [''], ['JavaScript'], [' x ']]],
  ];

  for (const [id, fn, params, titleEn, titleBn, descEn, descBn, body, tests] of stringSpecs) {
    problems.push(
      makeProblem({
        id: `basic-str-${id}`,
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
        hintEn: 'Use built-in String methods like trim(), slice(), startsWith(), or character loops.',
        hintBn: 'trim(), slice(), startsWith() বা লুপ ব্যবহার করুন।',
        solutionCode: `function ${fn}(${params}) {\n  ${body}\n}`,
        explanationEn: 'Processes string characters in linear time.',
        explanationBn: 'রৈখিক সময়ে স্ট্রিং প্রক্রিয়াকরণ করা হয়েছে।',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      })
    );
  }

  // 5. 28 Distinct Named Loop & Number Sequence Problems
  const numberLoopSpecs = [
    ['sum-evens-to-n', 'sumEvensUpToN', 'n', 'Sum of Even Numbers 1..N', '১ থেকে N জোড় সংখ্যার যোগফল', 'Return sum of all even integers from 1 to n (0 if n < 2).', '১ থেকে n পর্যন্ত সব জোড় সংখ্যার যোগফল রিটার্ন করুন।', 'let s = 0;\n  for (let i = 2; i <= n; i += 2) s += i;\n  return s;', [[6], [5], [0], [-4], [10]]],
    ['sum-odds-to-n', 'sumOddsUpToN', 'n', 'Sum of Odd Numbers 1..N', '১ থেকে N বিজোড় সংখ্যার যোগফল', 'Return sum of all odd integers from 1 to n (0 if n < 1).', '১ থেকে n পর্যন্ত সব বিজোড় সংখ্যার যোগফল রিটার্ন করুন।', 'let s = 0;\n  for (let i = 1; i <= n; i += 2) s += i;\n  return s;', [[5], [6], [0], [-3], [9]]],
    ['sum-mult-3-or-5', 'sumMultiples3Or5ToN', 'n', 'Sum Multiples of 3 or 5 Up to N', 'N পর্যন্ত ৩ বা ৫-এর গুণিতক যোগফল', 'Return the sum of all positive integers <= n that are divisible by 3 or 5 (0 if n < 3).', '১ থেকে n পর্যন্ত ৩ বা ৫ দ্বারা বিভাজ্য সব পূর্ণসংখ্যার যোগফল রিটার্ন করুন।', 'let s = 0;\n  for (let i = 1; i <= n; i += 1) if (i % 3 === 0 || i % 5 === 0) s += i;\n  return s;', [[10], [15], [2], [0], [20]]],
    ['power-of-two', 'powerOfTwoN', 'n', 'Compute 2 to the Power N', '২-এর ঘাত N হিসাব', 'Return 2 ** n for non-negative integer n.', 'অ-ঋণাত্মক n-এর জন্য 2 ** n রিটার্ন করুন।', 'let res = 1;\n  for (let i = 0; i < n; i += 1) res *= 2;\n  return res;', [[0], [5], [10], [1], [8]]],
    ['count-digits-int', 'countIntegerDigits', 'n', 'Count Digits in Integer', 'পূর্ণসংখ্যায় অঙ্ক গণনা', 'Return number of digits in integer n (0 has 1 digit; ignore negative sign).', 'পূর্ণসংখ্যা n-এ মোট কয়টি অঙ্ক আছে রিটার্ন করুন।', 'return String(Math.abs(Math.trunc(n))).length;', [[12345], [0], [-987], [7], [100000]]],
    ['product-digits', 'productOfDigits', 'n', 'Product of Integer Digits', 'অঙ্কগুলোর গুণফল', 'Return the product of all digits of non-negative integer n.', 'অ-ঋণাত্মক সংখ্যা n-এর অঙ্কগুলোর গুণফল রিটার্ন করুন।', 'const s = String(Math.abs(Math.trunc(n)));\n  let prod = 1;\n  for (const ch of s) prod *= Number(ch);\n  return prod;', [[234], [0], [105], [9], [1111]]],
    ['reverse-digits', 'reverseIntegerDigits', 'n', 'Reverse Digits of Integer', 'সংখ্যার অঙ্ক উল্টানো', 'Reverse the digits of integer n, preserving a negative sign if n < 0.', 'n-এর অঙ্কগুলো উল্টে দিন (ঋণাত্মক চিহ্ন বজায় রেখে)।', "const sign = n < 0 ? -1 : 1;\n  const rev = Number(String(Math.abs(Math.trunc(n))).split('').reverse().join(''));\n  return sign * rev;", [[1234], [-560], [0], [7], [9001]]],
    ['first-digit', 'getFirstDigit', 'n', 'Leading Digit of Integer', 'সংখ্যার প্রথম অঙ্ক', 'Return the first numeric digit (0-9) of integer n.', 'n-এর প্রথম অঙ্কটি রিটার্ন করুন।', 'return Number(String(Math.abs(Math.trunc(n)))[0]);', [[489], [-712], [0], [5], [90]]],
    ['last-digit', 'getLastDigit', 'n', 'Trailing Digit of Integer', 'সংখ্যার শেষ অঙ্ক', 'Return the last digit (0-9) of integer n.', 'n-এর শেষ অঙ্কটি রিটার্ন করুন।', 'return Math.abs(Math.trunc(n)) % 10;', [[489], [-712], [0], [5], [90]]],
    ['lcm-two', 'lcmOfTwo', 'a, b', 'Least Common Multiple (LCM)', 'ল.সা.গু (LCM) নির্ণয়', 'Return the LCM of two non-negative integers (0 if either is 0).', 'দুটি সংখ্যার ল.সা.গু রিটার্ন করুন।', 'if (a === 0 || b === 0) return 0;\n  let x = Math.abs(a);\n  let y = Math.abs(b);\n  while (y !== 0) {\n    const t = y;\n    y = x % y;\n    x = t;\n  }\n  return Math.abs(a * b) / x;', [[4, 6], [5, 7], [0, 8], [12, 18], [9, 9]]],
    ['armstrong-num', 'isArmstrongNumber', 'n', 'Check Armstrong Number', 'আর্মস্ট্রং সংখ্যা যাচাই', 'Return true if n >= 0 equals the sum of its digits each raised to the digit count.', 'অঙ্কগুলোর ঘাতের যোগফল মূল সংখ্যার সমান হলে true।', 'if (n < 0) return false;\n  const s = String(n);\n  const p = s.length;\n  let sum = 0;\n  for (const ch of s) sum += Number(ch) ** p;\n  return sum === n;', [[153], [370], [123], [9], [9474]]],
    ['triangular-num', 'nthTriangularNum', 'n', 'Nth Triangular Number', 'N-তম ত্রিভুজ সংখ্যা', 'Return 0 for n <= 0, else n * (n + 1) / 2.', 'n-তম ত্রিভুজ সংখ্যা রিটার্ন করুন।', 'return n <= 0 ? 0 : (n * (n + 1)) / 2;', [[1], [4], [0], [10], [-3]]],
    ['sum-squares-n', 'sumSquaresToN', 'n', 'Sum of Squares 1..N', '১ থেকে N পর্যন্ত বর্গের যোগফল', 'Return 1^2 + 2^2 + ... + n^2 (0 if n <= 0).', '১ থেকে n পর্যন্ত বর্গের যোগফল রিটার্ন করুন।', 'let s = 0;\n  for (let i = 1; i <= n; i += 1) s += i * i;\n  return s;', [[3], [5], [0], [1], [-2]]],
    ['sum-cubes-n', 'sumCubesToN', 'n', 'Sum of Cubes 1..N', '১ থেকে N পর্যন্ত ঘনের যোগফল', 'Return 1^3 + 2^3 + ... + n^3 (0 if n <= 0).', '১ থেকে n পর্যন্ত ঘনের যোগফল রিটার্ন করুন।', 'let s = 0;\n  for (let i = 1; i <= n; i += 1) s += i * i * i;\n  return s;', [[3], [4], [0], [1], [-1]]],
    ['count-divisors', 'countAllDivisors', 'n', 'Count Positive Divisors', 'মোট ভাজক গণনা', 'Return how many positive integers divide positive integer n (0 if n <= 0).', 'n-এর মোট কয়টি ধনাত্মক ভাজক আছে গণনা করুন।', 'if (n <= 0) return 0;\n  let c = 0;\n  for (let i = 1; i <= n; i += 1) if (n % i === 0) c += 1;\n  return c;', [[12], [7], [1], [0], [36]]],
    ['sum-divisors', 'sumAllDivisors', 'n', 'Sum Positive Divisors', 'সব ভাজকের যোগফল', 'Return the sum of all positive divisors of n (0 if n <= 0).', 'n-এর সব ধনাত্মক ভাজকের যোগফল রিটার্ন করুন।', 'if (n <= 0) return 0;\n  let s = 0;\n  for (let i = 1; i <= n; i += 1) if (n % i === 0) s += i;\n  return s;', [[6], [12], [1], [0], [7]]],
    ['digital-root', 'computeDigitalRoot', 'n', 'Single-Digit Digital Root', 'ডিজিটাল রুট নির্ণয়', 'Repeatedly sum digits of non-negative integer n until one digit remains.', 'এক অঙ্কে না আসা পর্যন্ত অঙ্কগুলো যোগ করতে থাকুন।', 'let x = Math.abs(Math.trunc(n));\n  while (x >= 10) {\n    let s = 0;\n    for (const ch of String(x)) s += Number(ch);\n    x = s;\n  }\n  return x;', [[9875], [38], [0], [9], [999]]],
    ['round-up-ten', 'roundUpToTen', 'n', 'Round Up to Next Multiple of 10', 'পরবর্তী ১০-এর গুণিতকে উন্নীত', 'Return the smallest multiple of 10 that is >= n.', 'n-এর চেয়ে বড় বা সমান ১০-এর ক্ষুদ্রতম গুণিতক রিটার্ন করুন।', 'return Math.ceil(n / 10) * 10 || 0;', [[23], [20], [0], [1], [-4]]],
    ['round-down-ten', 'roundDownToTen', 'n', 'Round Down to Previous Multiple of 10', 'পূর্ববর্তী ১০-এর গুণিতকে অবনমন', 'Return the largest multiple of 10 that is <= n.', 'n-এর চেয়ে ছোট বা সমান ১০-এর বৃহত্তম গুণিতক রিটার্ন করুন।', 'return Math.floor(n / 10) * 10 || 0;', [[29], [20], [0], [9], [-3]]],
    ['steps-to-zero', 'countStepsToZero', 'n', 'Steps to Reduce Number to Zero', 'শূন্যে নামাতে ধাপ গণনা', 'For n >= 0: if even divide by 2, else subtract 1. Return step count to reach 0.', 'জোড় হলে ২ দিয়ে ভাগ, বিজোড় হলে ১ বিয়োগ করে ০-তে পৌঁছানোর ধাপ গণনা করুন।', 'let steps = 0;\n  let x = Math.max(0, Math.trunc(n));\n  while (x > 0) {\n    x = x % 2 === 0 ? x / 2 : x - 1;\n    steps += 1;\n  }\n  return steps;', [[14], [8], [0], [1], [123]]],
    ['odd-factorial', 'factorialOddOnly', 'n', 'Double Factorial of Odd Numbers <= N', 'N পর্যন্ত বিজোড় সংখ্যার গুণফল', 'Multiply all odd integers from 1 up to n (return 1 for n < 1).', '১ থেকে n পর্যন্ত বিজোড় পূর্ণসংখ্যাগুলোর গুণফল রিটার্ন করুন।', 'let res = 1;\n  for (let i = 1; i <= n; i += 2) res *= i;\n  return res;', [[5], [6], [1], [0], [7]]],
    ['sum-range', 'sumBetweenRange', 'a, b', 'Sum Inclusive Range [a, b]', 'সীমার মধ্যবর্তী সংখ্যার যোগফল', 'Return sum of all integers from Math.min(a, b) to Math.max(a, b).', 'a থেকে b পর্যন্ত সব পূর্ণসংখ্যার যোগফল রিটার্ন করুন।', 'const lo = Math.min(a, b);\n  const hi = Math.max(a, b);\n  let s = 0;\n  for (let i = lo; i <= hi; i += 1) s += i;\n  return s;', [[1, 5], [5, 1], [3, 3], [-2, 2], [10, 12]]],
    ['prod-range', 'productBetweenRange', 'a, b', 'Product of Inclusive Range [a, b]', 'সীমার মধ্যবর্তী সংখ্যার গুণফল', 'Return product of all integers from Math.min(a, b) to Math.max(a, b).', 'a থেকে b পর্যন্ত সব পূর্ণসংখ্যার গুণফল রিটার্ন করুন।', 'const lo = Math.min(a, b);\n  const hi = Math.max(a, b);\n  let p = 1;\n  for (let i = lo; i <= hi; i += 1) p *= i;\n  return p || 0;', [[2, 4], [5, 3], [0, 5], [7, 7], [-2, -1]]],
    ['power-loop', 'powerBaseExp', 'base, exp', 'Integer Power Without Math.pow', 'লুপ দিয়ে ঘাত নির্ণয়', 'Compute base ** exp for integer exp >= 0.', 'অ-ঋণাত্মক ঘাতের জন্য base^exp রিটার্ন করুন।', 'let res = 1;\n  for (let i = 0; i < exp; i += 1) res *= base;\n  return res;', [[3, 4], [5, 0], [2, 10], [-2, 3], [1, 50]]],
    ['trailing-zeros-fact', 'countTrailingZerosFact', 'n', 'Trailing Zeros in N Factorial', 'N! এর শেষের শূন্য গণনা', 'Return how many trailing zeros n! ends with for n >= 0.', 'n! এর শেষে কয়টি শূন্য আছে তা নির্ণয় করুন।', 'let c = 0;\n  for (let d = 5; d <= n; d *= 5) c += Math.floor(n / d);\n  return c;', [[5], [10], [25], [4], [100]]],
    ['first-k-mult-3', 'sumFirstKMultiplesOf3', 'k', 'Sum First K Multiples of 3', '৩-এর প্রথম K গুণিতকের যোগফল', 'Return sum of the first k positive multiples of 3 (0 if k <= 0).', '৩-এর প্রথম kটি ধনাত্মক গুণিতকের যোগফল রিটার্ন করুন।', 'if (k <= 0) return 0;\n  return 3 * ((k * (k + 1)) / 2);', [[3], [1], [0], [5], [-2]]],
    ['smallest-divisor', 'findSmallestDivisor', 'n', 'Smallest Divisor > 1', '১-এর চেয়ে বড় ক্ষুদ্রতম ভাজক', 'For integer n > 1, return its smallest divisor > 1 (or null if n <= 1).', 'n > 1 হলে ১-এর বড় ক্ষুদ্রতম ভাজক রিটার্ন করুন।', 'if (n <= 1) return null;\n  for (let i = 2; i * i <= n; i += 1) if (n % i === 0) return i;\n  return n;', [[15], [17], [1], [49], [2]]],
    ['harshad-num', 'isHarshadNumber', 'n', 'Check Harshad (Niven) Number', 'হর্ষদ সংখ্যা যাচাই', 'Return true if positive integer n is divisible by the sum of its digits.', 'n তার অঙ্কগুলোর যোগফল দ্বারা বিভাজ্য হলে true।', 'if (n <= 0) return false;\n  let sum = 0;\n  for (const ch of String(n)) sum += Number(ch);\n  return n % sum === 0;', [[18], [19], [1729], [0], [12]]],
  ];

  for (const [id, fn, params, titleEn, titleBn, descEn, descBn, body, tests] of numberLoopSpecs) {
    problems.push(
      makeProblem({
        id: `basic-num-${id}`,
        category: 'control-flow',
        linkedTopicId: 'cf-for',
        titleEn,
        titleBn,
        descEn: `Write a function ${fn}(${params}). ${descEn}`,
        descBn: `${fn}(${params}) ফাংশন লিখুন। ${descBn}`,
        functionName: fn,
        params,
        starterComment: descEn,
        testArgsList: tests,
        hintEn: 'Handle base or non-positive cases first, then iterate with a for or while loop.',
        hintBn: 'প্রথমে প্রান্তিক অবস্থা যাচাই করে লুপ ব্যবহার করুন।',
        solutionCode: `function ${fn}(${params}) {\n  ${body}\n}`,
        explanationEn: 'Computes numeric property iteratively.',
        explanationBn: 'ধাপে ধাপে লুপ চালিয়ে সংখ্যার বৈশিষ্ট্য নির্ণয় করা হয়েছে।',
        timeComplexity: 'O(n)',
      })
    );
  }

  // 6. 32 Distinct Named Array Aggregations & Transformations
  const arraySpecs = [
    ['sum-all', 'sumArrayNums', 'nums', 'Sum All Array Numbers', 'অ্যারের সব সংখ্যার যোগফল', 'Return the sum of all numbers in nums (0 if empty).', 'সব সংখ্যার যোগফল রিটার্ন করুন।', 'return nums.reduce((acc, n) => acc + n, 0);', [[[1, 2, 3, 4]], [[]], [[-5, 5, 10]], [[42]], [[1.5, 2.5]]]],
    ['prod-all', 'productArrayNums', 'nums', 'Product of Array Numbers', 'অ্যারের সংখ্যার গুণফল', 'Return the product of all numbers in non-empty nums (0 if empty).', 'সব সংখ্যার গুণফল রিটার্ন করুন (খালি হলে ০)।', 'if (nums.length === 0) return 0;\n  return nums.reduce((acc, n) => acc * n, 1);', [[[2, 3, 4]], [[]], [[5, 0, 9]], [[-2, 3]], [[10]]]],
    ['find-min', 'findMinInArray', 'nums', 'Find Smallest Number', 'অ্যারের ক্ষুদ্রতম সংখ্যা', 'Return the minimum number in nums, or null if empty.', 'সর্বনিম্ন সংখ্যা বা খালি হলে null রিটার্ন করুন।', 'if (nums.length === 0) return null;\n  let m = nums[0];\n  for (const n of nums) if (n < m) m = n;\n  return m;', [[[4, 1, 9, -3]], [[]], [[7]], [[-10, -2, -50]], [[0, 1]]]],
    ['count-pos', 'countPositivesArr', 'nums', 'Count Positive Elements', 'ধনাত্মক উপাদান গণনা', 'Return how many elements in nums are strictly > 0.', 'শূন্যের চেয়ে বড় কয়টি সংখ্যা আছে গণনা করুন।', 'return nums.filter((n) => n > 0).length;', [[[-2, 0, 3, 7]], [[]], [[-1, -5]], [[1, 2, 3]], [[0, 0, 1]]]],
    ['count-neg', 'countNegativesArr', 'nums', 'Count Negative Elements', 'ঋণাত্মক উপাদান গণনা', 'Return how many elements in nums are strictly < 0.', 'শূন্যের চেয়ে ছোট কয়টি সংখ্যা আছে গণনা করুন।', 'return nums.filter((n) => n < 0).length;', [[[-2, 0, 3, -7]], [[]], [[1, 5]], [[-1, -2, -3]], [[0]]]],
    ['count-zeros', 'countZerosArr', 'nums', 'Count Zero Elements', 'শূন্য উপাদান গণনা', 'Return how many elements in nums equal 0.', 'অ্যারেতে কয়টি ০ আছে গণনা করুন।', 'return nums.filter((n) => n === 0).length;', [[[0, 1, 0, 2, 0]], [[]], [[1, 2, 3]], [[0]], [[-0, 0]]]],
    ['count-odds', 'countOddsArr', 'nums', 'Count Odd Integers', 'বিজোড় সংখ্যা গণনা', 'Return how many integers in nums are odd.', 'অ্যারেতে মোট কয়টি বিজোড় সংখ্যা আছে গণনা করুন।', 'return nums.filter((n) => n % 2 !== 0).length;', [[[1, 2, 3, 4, 5]], [[]], [[2, 4, 6]], [[-3, -7, 0]], [[9]]]],
    ['sum-pos', 'sumPositivesArr', 'nums', 'Sum Positive Elements', 'ধনাত্মক সংখ্যার যোগফল', 'Return the sum of all numbers > 0 in nums.', 'ধনাত্মক সংখ্যাগুলোর যোগফল রিটার্ন করুন।', 'return nums.filter((n) => n > 0).reduce((a, b) => a + b, 0);', [[[-4, 2, 5, 0, -1]], [[]], [[-1, -2]], [[10, 20]], [[0]]]],
    ['sum-neg', 'sumNegativesArr', 'nums', 'Sum Negative Elements', 'ঋণাত্মক সংখ্যার যোগফল', 'Return the sum of all numbers < 0 in nums.', 'ঋণাত্মক সংখ্যাগুলোর যোগফল রিটার্ন করুন।', 'return nums.filter((n) => n < 0).reduce((a, b) => a + b, 0);', [[[-4, 2, -5, 0, -1]], [[]], [[1, 2]], [[-10, -20]], [[0]]]],
    ['sum-evens', 'sumEvensArr', 'nums', 'Sum Even Array Integers', 'অ্যারের জোড় সংখ্যার যোগফল', 'Return the sum of all even integers in nums.', 'অ্যারের জোড় সংখ্যাগুলোর যোগফল রিটার্ন করুন।', 'return nums.filter((n) => n % 2 === 0).reduce((a, b) => a + b, 0);', [[[1, 2, 3, 4, 6]], [[]], [[1, 3, 5]], [[-2, 4, 5]], [[0, 8]]]],
    ['sum-odds', 'sumOddsArr', 'nums', 'Sum Odd Array Integers', 'অ্যারের বিজোড় সংখ্যার যোগফল', 'Return the sum of all odd integers in nums.', 'অ্যারের বিজোড় সংখ্যাগুলোর যোগফল রিটার্ন করুন।', 'return nums.filter((n) => n % 2 !== 0).reduce((a, b) => a + b, 0);', [[[1, 2, 3, 4, 5]], [[]], [[2, 4, 6]], [[-3, 1, 2]], [[7]]]],
    ['first-neg-idx', 'findIndexFirstNeg', 'nums', 'Index of First Negative Number', 'প্রথম ঋণাত্মক সংখ্যার ইনডেক্স', 'Return the index of the first number < 0 in nums, or -1 if none.', 'প্রথম ঋণাত্মক সংখ্যার ইনডেক্স (না থাকলে -১) রিটার্ন করুন।', 'return nums.findIndex((n) => n < 0);', [[[3, 0, -4, -9]], [[]], [[1, 2, 3]], [[-1, 2]], [[5, 6, -1]]]],
    ['max-idx', 'findIndexOfMax', 'nums', 'Index of Maximum Element', 'সর্বোচ্চ সংখ্যার ইনডেক্স', 'Return the first index of the largest element in nums (-1 if empty).', 'সবচেয়ে বড় সংখ্যার প্রথম ইনডেক্স (-১ যদি খালি) রিটার্ন করুন।', 'if (nums.length === 0) return -1;\n  let bestIdx = 0;\n  for (let i = 1; i < nums.length; i += 1) if (nums[i] > nums[bestIdx]) bestIdx = i;\n  return bestIdx;', [[[3, 9, 2, 9]], [[]], [[-5, -1, -9]], [[42]], [[1, 2, 3]]]],
    ['min-idx', 'findIndexOfMin', 'nums', 'Index of Minimum Element', 'সর্বনিম্ন সংখ্যার ইনডেক্স', 'Return the first index of the smallest element in nums (-1 if empty).', 'সবচেয়ে ছোট সংখ্যার প্রথম ইনডেক্স (-১ যদি খালি) রিটার্ন করুন।', 'if (nums.length === 0) return -1;\n  let bestIdx = 0;\n  for (let i = 1; i < nums.length; i += 1) if (nums[i] < nums[bestIdx]) bestIdx = i;\n  return bestIdx;', [[[3, 1, 9, 1]], [[]], [[-5, -10, -2]], [[42]], [[3, 2, 1]]]],
    ['max-min-diff', 'maxMinusMinDiff', 'nums', 'Range Between Max and Min', 'সর্বোচ্চ ও সর্বনিম্নের ব্যবধান', 'Return (max - min) for non-empty nums, or 0 if empty.', 'সর্বোচ্চ ও সর্বনিম্ন সংখ্যার পার্থক্য রিটার্ন করুন।', 'if (nums.length === 0) return 0;\n  return Math.max(...nums) - Math.min(...nums);', [[[4, 10, 2, 8]], [[]], [[5]], [[-5, 5]], [[7, 7, 7]]]],
    ['all-pos', 'checkAllPositive', 'nums', 'Check All Elements Positive', 'সব উপাদান ধনাত্মক যাচাই', 'Return true if every element in non-empty nums is > 0 (true for empty array).', 'সব উপাদান ধনাত্মক (> 0) হলে true রিটার্ন করুন।', 'return nums.every((n) => n > 0);', [[[1, 2, 3]], [[1, 0, 3]], [[-1, 2]], [[]], [[42]]]],
    ['any-neg', 'checkAnyNegative', 'nums', 'Check Any Negative Element', 'কোনো ঋণাত্মক উপাদান যাচাই', 'Return true if at least one number in nums is < 0.', 'অন্তত একটি সংখ্যা ঋণাত্মক হলে true রিটার্ন করুন।', 'return nums.some((n) => n < 0);', [[[1, -2, 3]], [[0, 1, 2]], [[]], [[-5]], [[10, 20]]]],
    ['all-even', 'checkAllEven', 'nums', 'Check Every Element Even', 'সব উপাদান জোড় যাচাই', 'Return true if every integer in nums is even.', 'সব উপাদান জোড় হলে true রিটার্ন করুন।', 'return nums.every((n) => n % 2 === 0);', [[[2, 4, 6]], [[2, 3, 4]], [[]], [[-4, 0, 8]], [[1]]]],
    ['any-zero', 'checkAnyZero', 'nums', 'Check Array Contains Zero', 'অ্যারেতে শূন্য আছে কিনা', 'Return true if 0 is present in nums.', 'অ্যারেতে ০ থাকলে true রিটার্ন করুন।', 'return nums.includes(0);', [[[1, 0, 2]], [[1, 2, 3]], [[]], [[0]], [[-1, -2]]]],
    ['double-items', 'doubleEachItem', 'nums', 'Double Every Element', 'প্রতিটি উপাদান দ্বিগুণ করা', 'Return a new array with each element multiplied by 2.', 'প্রতিটি সংখ্যাকে ২ দিয়ে গুণ করে নতুন অ্যারে দিন।', 'return nums.map((n) => n * 2);', [[[1, 2, 3]], [[]], [[-4, 0, 5]], [[10]], [[2.5]]]],
    ['square-items', 'squareEachItem', 'nums', 'Square Every Element', 'প্রতিটি উপাদান বর্গ করা', 'Return a new array containing n * n for each element.', 'প্রতিটি সংখ্যার বর্গ নিয়ে নতুন অ্যারে রিটার্ন করুন।', 'return nums.map((n) => n * n);', [[[2, -3, 4]], [[]], [[0, 1]], [[5]], [[-10]]]],
    ['abs-items', 'absEachItem', 'nums', 'Absolute Value of Every Element', 'প্রতিটির পরম মান নির্ণয়', 'Return a new array with Math.abs(n) for every number.', 'প্রতিটি সংখ্যার পরম মান নিয়ে নতুন অ্যারে দিন।', 'return nums.map((n) => Math.abs(n));', [[[-2, 3, -5]], [[]], [[0]], [[-1, -1]], [[7]]]],
    ['only-evens', 'filterEvenItems', 'nums', 'Keep Only Even Integers', 'শুধু জোড় সংখ্যা রাখা', 'Return a new array containing only even integers from nums.', 'শুধু জোড় সংখ্যাগুলো ফিল্টার করে নতুন অ্যারে দিন।', 'return nums.filter((n) => n % 2 === 0);', [[[1, 2, 3, 4, 5, 6]], [[]], [[1, 3, 5]], [[-2, 0, 3]], [[8]]]],
    ['only-odds', 'filterOddItems', 'nums', 'Keep Only Odd Integers', 'শুধু বিজোড় সংখ্যা রাখা', 'Return a new array containing only odd integers from nums.', 'শুধু বিজোড় সংখ্যাগুলো ফিল্টার করে নতুন অ্যারে দিন।', 'return nums.filter((n) => n % 2 !== 0);', [[[1, 2, 3, 4, 5, 6]], [[]], [[2, 4]], [[-3, 0, 7]], [[9]]]],
    ['only-strings', 'filterStringItems', 'arr', 'Keep Only String Elements', 'শুধু স্ট্রিং উপাদান রাখা', 'Return a new array keeping only elements where typeof item === "string".', 'শুধু স্ট্রিং টাইপের উপাদানগুলো রাখুন।', "return arr.filter((x) => typeof x === 'string');", [[[1, 'a', true, 'b']], [[]], [[1, 2, 3]], [['x', '', 'y']], [[null, 'ok']]]],
    ['only-numbers', 'filterNumberItems', 'arr', 'Keep Finite Numbers Only', 'শুধু সসীম সংখ্যা রাখা', 'Return a new array keeping only elements where Number.isFinite(item).', 'শুধু বৈধ সসীম সংখ্যাগুলো ফিল্টার করে রাখুন।', 'return arr.filter((x) => Number.isFinite(x));', [[[1, '2', null, 5, true]], [[]], [[0, -3, 'x']], [['a', 'b']], [[10]]]],
    ['join-comma', 'joinItemsComma', 'arr', 'Join Elements With Comma Space', 'কমা ও স্পেস দিয়ে যুক্ত করা', 'Join elements of arr using ", " separator.', '", " দিয়ে অ্যারের উপাদান যুক্ত করুন।', "return arr.join(', ');", [[['a', 'b', 'c']], [[]], [['one']], [[1, 2, 3]], [['x', 'y']]]],
    ['reverse-copy', 'reverseCopyArray', 'arr', 'Non-Mutating Array Reverse', 'মূল অ্যারে ঠিক রেখে উল্টানো', 'Return a reversed copy of arr without mutating arr.', 'মূল অ্যারে পরিবর্তন না করে উল্টানো কপি রিটার্ন করুন।', 'return [...arr].reverse();', [[[1, 2, 3]], [[]], [['a', 'b']], [[42]], [[true, false, true]]]],
    ['merge-two', 'mergeTwoArrays', 'a, b', 'Concatenate Two Arrays', 'দুটি অ্যারে একত্রিত করা', 'Return a new array containing all items from a followed by all items from b.', 'a ও b অ্যারে দুটি জোড়া দিয়ে নতুন অ্যারে রিটার্ন করুন।', 'return [...a, ...b];', [[[1, 2], [3, 4]], [[], [5]], [[1], []], [[], []], [['a'], ['b', 'c']]]],
    ['alt-signs', 'sumAlternatingSigns', 'nums', 'Alternating Sign Array Sum', 'বিকল্প চিহ্নে অ্যারে যোগফল', 'Return nums[0] - nums[1] + nums[2] - nums[3] + ... (0 if empty).', 'জোড় ইনডেক্স যোগ ও বিজোড় ইনডেক্স বিয়োগ করে মোট মান রিটার্ন করুন।', 'return nums.reduce((acc, n, i) => (i % 2 === 0 ? acc + n : acc - n), 0);', [[[10, 3, 5, 2]], [[]], [[7]], [[1, 2, 3]], [[5, 5, 5, 5]]]],
  ];

  for (const [id, fn, params, titleEn, titleBn, descEn, descBn, body, tests] of arraySpecs) {
    problems.push(
      makeProblem({
        id: `basic-arr-${id}`,
        category: 'arrays',
        linkedTopicId: 'arr-methods',
        titleEn,
        titleBn,
        descEn: `Write a function ${fn}(${params}). ${descEn}`,
        descBn: `${fn}(${params}) ফাংশন লিখুন। ${descBn}`,
        functionName: fn,
        params,
        starterComment: descEn,
        testArgsList: tests,
        hintEn: 'Use array iteration or non-mutating methods such as map, filter, or reduce.',
        hintBn: 'লুপ অথবা map, filter, reduce মেথড ব্যবহার করুন।',
        solutionCode: `function ${fn}(${params}) {\n  ${body}\n}`,
        explanationEn: 'Iterates array elements once in O(n) time.',
        explanationBn: 'O(n) সময়ে অ্যারের সব উপাদান প্রক্রিয়াজাত করা হয়েছে।',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      })
    );
  }

  // 7. 28 Distinct Named Object & Record Basics
  const objectSpecs = [
    ['count-keys', 'countObjectKeys', 'obj', 'Count Own Keys of Object', 'অবজেক্টের কী গণনা', 'Return the number of own enumerable keys on obj.', 'অবজেক্টে মোট কয়টি কী আছে রিটার্ন করুন।', 'return Object.keys(obj).length;', [[{ a: 1, b: 2 }], [{}], [{ x: 1, y: 2, z: 3 }], [{ k: null }], [{ only: true }]]],
    ['sorted-keys', 'getSortedKeysList', 'obj', 'Sorted Object Keys', 'সাজানো অবজেক্ট কী তালিকা', 'Return Object.keys(obj) sorted alphabetically.', 'অবজেক্টের কীগুলো বর্ণানুক্রমে সাজিয়ে রিটার্ন করুন।', 'return Object.keys(obj).sort();', [[{ c: 3, a: 1, b: 2 }], [{}], [{ z: 0, m: 1 }], [{ one: 1 }], [{ b: 2, a: 1 }]]],
    ['has-active', 'checkHasActiveKey', 'obj', 'Check Truthy Active Flag', 'Active ফ্ল্যাগ যাচাই', 'Return true if obj && obj.active === true.', 'obj.active === true হলে true রিটার্ন করুন।', 'return Boolean(obj && obj.active === true);', [[{ active: true }], [{ active: false }], [{}], [null], [{ active: 1 }]]],
    ['merge-records', 'mergeTwoRecords', 'a, b', 'Shallow Merge Two Objects', 'দুটি অবজেক্ট মার্জ করা', 'Return a new object combining a and b (keys in b override a).', 'a ও b একত্রিত করে নতুন অবজেক্ট রিটার্ন করুন।', 'return { ...a, ...b };', [[{ x: 1, y: 2 }, { y: 9, z: 3 }], [{}, { a: 1 }], [{ a: 1 }, {}], [{}, {}], [{ name: 'A' }, { name: 'B' }]]],
    ['pick-numbers', 'pickOnlyNumbers', 'obj', 'Filter Numeric Object Properties', 'শুধু সংখ্যাসূচক প্রপার্টি রাখা', 'Return a new object keeping only properties whose values are finite numbers.', 'শুধু সসীম সংখ্যার প্রপার্টিগুলো রেখে নতুন অবজেক্ট রিটার্ন করুন।', 'const out = {};\n  for (const [k, v] of Object.entries(obj)) {\n    if (typeof v === "number" && Number.isFinite(v)) out[k] = v;\n  }\n  return out;', [[{ a: 10, b: 'no', c: 0 }], [{}], [{ x: null, y: 5 }], [{ p: 1, q: 2 }], [{ flag: true }]]],
    ['read-username', 'readUserName', 'user', 'Read Username With Guest Fallback', 'ইউজারনেম পড়া (Guest ফলব্যাক)', 'Return trimmed user.name if non-empty string, otherwise "Guest".', 'বৈধ নাম না থাকলে "Guest" রিটার্ন করুন।', "const n = user && typeof user.name === 'string' ? user.name.trim() : '';\n  return n || 'Guest';", [[{ name: '  Tariq ' }], [{}], [null], [{ name: '   ' }], [{ name: 'Mina' }]]],
    ['build-fullname', 'buildFullName', 'person', 'Format Full Name From Object', 'অবজেক্ট থেকে পূর্ণ নাম তৈরি', 'Return `${person.first} ${person.last}`.trim().', 'person.first ও person.last জোড়া দিয়ে পূর্ণ নাম রিটার্ন করুন।', "return `${person.first || ''} ${person.last || ''}`.trim();", [[{ first: 'Ada', last: 'Lovelace' }], [{ first: 'Grace', last: '' }], [{ first: '', last: 'Hopper' }], [{}], [{ first: 'Linus', last: 'Torvalds' }]]],
    ['order-subtotal', 'computeOrderSubtotal', 'item', 'Compute Item Subtotal', 'পণ্যের মোট দাম হিসাব', 'Return (item.price || 0) * (item.qty || 0).', 'item.price * item.qty রিটার্ন করুন।', 'return (item.price || 0) * (item.qty || 0);', [[{ price: 25, qty: 3 }], [{ price: 10, qty: 0 }], [{}], [{ price: 12.5, qty: 4 }], [{ price: 100, qty: 1 }]]],
    ['cart-discount', 'applyTenPercentDiscount', 'order', 'Apply 10% Discount to Order Total', 'অর্ডারে ১০% ছাড় প্রয়োগ', 'Return a new object with total reduced by 10% (rounded to 2 decimals).', 'total ১০% কমিয়ে নতুন অবজেক্ট রিটার্ন করুন।', 'return { ...order, total: Math.round(order.total * 0.9 * 100) / 100 };', [[{ id: 1, total: 100 }], [{ id: 2, total: 55 }], [{ total: 0 }], [{ total: 200, vip: true }], [{ total: 19.9 }]]],
    ['count-trues', 'countBooleanTrues', 'flags', 'Count True Boolean Flags', 'True ফ্ল্যাগ গণনা', 'Count how many property values in flags equal boolean true.', 'অবজেক্টে মোট কয়টি মান === true আছে গণনা করুন।', 'return Object.values(flags).filter((v) => v === true).length;', [[{ a: true, b: false, c: true }], [{}], [{ x: 1, y: true }], [{ a: false }], [{ p: true, q: true }]]],
    ['top-subject', 'findTopScoringSubject', 'scores', 'Highest Scoring Subject Key', 'সর্বোচ্চ নম্বরপ্রাপ্ত বিষয়ের নাম', 'Return the key with the highest numeric value in scores (null if empty).', 'সবচেয়ে বেশি মানের কী-টি রিটার্ন করুন (খালি হলে null)।', 'const entries = Object.entries(scores);\n  if (entries.length === 0) return null;\n  let best = entries[0];\n  for (const e of entries) if (e[1] > best[1]) best = e;\n  return best[0];', [[{ math: 88, js: 96, css: 81 }], [{}], [{ solo: 50 }], [{ a: -5, b: -1 }], [{ x: 10, y: 10 }]]],
    ['low-subject', 'findLowestScoringSubject', 'scores', 'Lowest Scoring Subject Key', 'সর্বনিম্ন নম্বরপ্রাপ্ত বিষয়ের নাম', 'Return the key with the lowest numeric value in scores (null if empty).', 'সবচেয়ে কম মানের কী-টি রিটার্ন করুন (খালি হলে null)।', 'const entries = Object.entries(scores);\n  if (entries.length === 0) return null;\n  let low = entries[0];\n  for (const e of entries) if (e[1] < low[1]) low = e;\n  return low[0];', [[{ math: 88, js: 96, css: 81 }], [{}], [{ solo: 50 }], [{ a: -5, b: -1 }], [{ x: 10, y: 10 }]]],
    ['invert-kv', 'invertKeyValues', 'obj', 'Swap Keys and String Values', 'কী ও ভ্যালু অদলবদল', 'Return a new object swapping each key and stringified value.', 'প্রতিটি কী ও ভ্যালু অদলবদল করে নতুন অবজেক্ট রিটার্ন করুন।', 'const res = {};\n  for (const [k, v] of Object.entries(obj)) res[String(v)] = k;\n  return res;', [[{ a: '1', b: '2' }], [{}], [{ x: 'apple' }], [{ en: 'English', bn: 'Bengali' }], [{ k: 99 }]]],
    ['drop-nulls', 'dropNullProperties', 'obj', 'Remove Null & Undefined Properties', 'Null ও Undefined প্রপার্টি অপসারণ', 'Return a shallow copy of obj omitting properties whose value is null or undefined.', 'null বা undefined মানের প্রপার্টি বাদ দিয়ে নতুন অবজেক্ট দিন।', 'const out = {};\n  for (const [k, v] of Object.entries(obj)) if (v !== null && v !== undefined) out[k] = v;\n  return out;', [[{ a: 1, b: null, c: 0, d: undefined }], [{}], [{ x: false, y: '' }], [{ n: null }], [{ ok: 'yes' }]]],
    ['rename-key', 'renameOldKeyToNew', 'obj, oldKey, newKey', 'Rename Object Property Safely', 'নিরাপদভাবে প্রপার্টির নাম বদলানো', 'Return a copy of obj where oldKey (if present) is renamed to newKey.', 'oldKey থাকলে তা newKey নামে রূপান্তর করে নতুন অবজেক্ট দিন।', 'const out = { ...obj };\n  if (Object.hasOwn(out, oldKey)) {\n    out[newKey] = out[oldKey];\n    delete out[oldKey];\n  }\n  return out;', [[{ a: 1, b: 2 }, 'a', 'alpha'], [{ b: 2 }, 'a', 'alpha'], [{}, 'x', 'y'], [{ k: 10 }, 'k', 'k'], [{ p: null }, 'p', 'q']]],
    ['omit-password', 'omitPasswordField', 'user', 'Redact Password Field', 'পাসওয়ার্ড ফিল্ড বাদ দেওয়া', 'Return a shallow copy of user without the "password" property.', '"password" প্রপার্টি বাদ দিয়ে নতুন অবজেক্ট রিটার্ন করুন।', 'const { password: _, ...rest } = user;\n  return rest;', [[{ name: 'Rafi', password: 'secret' }], [{ name: 'Nila' }], [{ password: '123' }], [{}], [{ id: 1, role: 'user', password: 'abc' }]]],
    ['boost-prices', 'boostPricesByTen', 'catalog', 'Increase All Prices by 10', 'সব পণ্যের দাম ১০ বাড়ানো', 'Return a new object with every numeric value in catalog increased by 10.', 'প্রতিটি পণ্যের মূল্য ১০ বাড়িয়ে নতুন অবজেক্ট দিন।', 'const out = {};\n  for (const [k, v] of Object.entries(catalog)) out[k] = v + 10;\n  return out;', [[{ pen: 5, book: 50 }], [{}], [{ bag: 0 }], [{ a: 10, b: 20 }], [{ item: -5 }]]],
    ['avg-obj-scores', 'averageScoreValues', 'scores', 'Average of Numeric Object Values', 'অবজেক্ট মানগুলোর গড়', 'Return the arithmetic mean of all values in scores rounded to 2 decimals (0 if empty).', 'সব সংখ্যাসূচক মানের গড় (২ দশমিক) রিটার্ন করুন।', 'const vals = Object.values(scores);\n  if (!vals.length) return 0;\n  const avg = vals.reduce((a, b) => a + b, 0) / vals.length;\n  return Math.round(avg * 100) / 100;', [[{ a: 80, b: 90, c: 100 }], [{}], [{ x: 10, y: 15 }], [{ one: 7 }], [{ p: 1, q: 2 }]]],
    ['active-names', 'listActiveUserNames', 'users', 'Names of Active Users', 'সক্রিয় ব্যবহারকারীদের নাম তালিকা', 'Return names of users where user.active is true.', 'active === true এমন ব্যবহারকারীদের নামের অ্যারে রিটার্ন করুন।', 'return users.filter((u) => u.active).map((u) => u.name);', [[[{ name: 'A', active: true }, { name: 'B', active: false }]], [[]], [[{ name: 'C', active: true }]], [[{ name: 'D', active: false }]], [[{ name: 'E', active: true }, { name: 'F', active: true }]]]],
    ['count-instock', 'countInStockProducts', 'items', 'Count In-Stock Products', 'স্টকে থাকা পণ্য গণনা', 'Return count of items where item.stock > 0.', 'stock > 0 এমন পণ্যের সংখ্যা গণনা করুন।', 'return items.filter((it) => it.stock > 0).length;', [[[{ stock: 5 }, { stock: 0 }, { stock: 2 }]], [[]], [[{ stock: 0 }]], [[{ stock: 10 }]], [[{ stock: -1 }, { stock: 1 }]]]],
    ['total-cart-qty', 'totalCartQuantity', 'cart', 'Total Quantity Across Cart Items', 'কার্টের মোট পণ্য সংখ্যা', 'Sum item.qty across all objects in cart.', 'কার্টের সব আইটেমের মোট qty যোগ করুন।', 'return cart.reduce((sum, it) => sum + (it.qty || 0), 0);', [[[{ qty: 2 }, { qty: 5 }]], [[]], [[{ qty: 1 }]], [[{ qty: 0 }, { qty: 3 }]], [[{ qty: 10 }]]]],
    ['priciest-product', 'findPriciestProduct', 'items', 'Name of Most Expensive Product', 'সবচেয়ে দামি পণ্যের নাম', 'Return item.name of the highest-priced item (null if empty).', 'সবচেয়ে বেশি দামের পণ্যের নাম রিটার্ন করুন (খালি হলে null)।', 'if (!items.length) return null;\n  let best = items[0];\n  for (const it of items) if (it.price > best.price) best = it;\n  return best.name;', [[[{ name: 'Pen', price: 2 }, { name: 'Laptop', price: 900 }]], [[]], [[{ name: 'Book', price: 15 }]], [[{ name: 'A', price: 5 }, { name: 'B', price: 5 }]], [[{ name: 'Mouse', price: 25 }, { name: 'Pad', price: 10 }]]]],
    ['format-sku', 'formatSkuLabel', 'product', 'Format Product SKU Tag', 'প্রোডাক্ট SKU লেবেল তৈরি', 'Return `${String(product.code).toUpperCase()}-$${product.price}`.', 'বড় হাতের কোড ও দাম দিয়ে SKU লেবেল রিটার্ন করুন।', 'return `${String(product.code).toUpperCase()}-$${product.price}`;', [[{ code: 'js1', price: 29 }], [{ code: 'book', price: 0 }], [{ code: 'ab', price: 15.5 }], [{ code: 'x', price: 99 }], [{ code: 'kit', price: 10 }]]],
    ['obj-empty', 'checkObjectIsEmpty', 'obj', 'Check Empty Plain Object', 'খালি অবজেক্ট যাচাই', 'Return true if obj has zero own keys.', 'অবজেক্টে কোনো কী না থাকলে true রিটার্ন করুন।', 'return Object.keys(obj).length === 0;', [[{}], [{ a: 1 }], [{ k: false }], [{ a: null }], [{ 0: 0 }]]],
    ['entries-dash', 'entriesToDashStrings', 'obj', 'Convert Entries to Key=Value Array', 'এন্ট্রি থেকে Key=Value তালিকা', 'Return array of `${k}=${v}` strings for each entry in obj.', 'প্রতিটি এন্ট্রিকে `${k}=${v}` স্ট্রিং অ্যারেতে রূপান্তর করুন।', 'return Object.entries(obj).map(([k, v]) => `${k}=${v}`);', [[{ a: 1, b: 2 }], [{}], [{ host: 'localhost' }], [{ x: true }], [{ port: 3000, ssl: false }]]],
    ['pairs-to-obj', 'pairsArrayToObject', 'pairs', 'Convert [key, val] Pairs to Object', '[key, val] জোড়া থেকে অবজেক্ট', 'Convert array of [key, value] pairs into a plain object.', '[key, val] জোড়ার অ্যারে থেকে অবজেক্ট তৈরি করুন।', 'return Object.fromEntries(pairs);', [[[['a', 1], ['b', 2]]], [[]], [[['x', true]]], [[['k', 'v'], ['k', 'w']]], [[['n', 0]]]]],
    ['toggle-flag', 'toggleBooleanProp', 'state, key', 'Toggle Boolean Object Property', 'অবজেক্টের বুলিয়ান প্রপার্টি উল্টানো', 'Return a new object with state[key] negated as Boolean.', 'state[key] বুলিয়ান মান উল্টে দিয়ে নতুন অবজেক্ট দিন।', 'return { ...state, [key]: !state[key] };', [[{ open: false }, 'open'], [{ dark: true }, 'dark'], [{}, 'active'], [{ a: 1, b: 2 }, 'a'], [{ ok: false }, 'ok']]],
    ['inc-counter', 'incrementVisitCount', 'stats', 'Increment Visit Counter Safely', 'ভিজিট কাউন্টার নিরাপদে বাড়ানো', 'Return a new object with stats.visits incremented by 1 (start from 0 if missing).', 'stats.visits ১ বাড়িয়ে নতুন অবজেক্ট রিটার্ন করুন।', 'return { ...stats, visits: (stats.visits || 0) + 1 };', [[{ visits: 3 }], [{}], [{ visits: 0, user: 'A' }], [{ visits: 99 }], [{ name: 'home' }]]],
  ];

  for (const [id, fn, params, titleEn, titleBn, descEn, descBn, body, tests] of objectSpecs) {
    problems.push(
      makeProblem({
        id: `basic-obj-${id}`,
        category: 'objects-maps',
        linkedTopicId: 'obj-key-value',
        titleEn,
        titleBn,
        descEn: `Write a function ${fn}(${params}). ${descEn}`,
        descBn: `${fn}(${params}) ফাংশন লিখুন। ${descBn}`,
        functionName: fn,
        params,
        starterComment: descEn,
        testArgsList: tests,
        hintEn: 'Use Object.keys, Object.entries, or spread copies to avoid mutating inputs.',
        hintBn: 'মূল অবজেক্ট অপরিবর্তিত রাখতে Object.keys, Object.entries বা স্প্রেড ব্যবহার করুন।',
        solutionCode: `function ${fn}(${params}) {\n  ${body}\n}`,
        explanationEn: 'Processes plain object properties cleanly without side effects.',
        explanationBn: 'মূল অবজেক্ট পরিবর্তন না করে প্রপার্টি প্রক্রিয়াকরণ করা হয়েছে।',
        timeComplexity: 'O(n)',
        spaceComplexity: 'O(n)',
      })
    );
  }

  // 8. 5 Generalized Non-Overlapping Utility Problems
  const generalSpecs = [
    ['divisible-target', 'isDivisibleByTarget', 'n, divisor', 'control-flow', 'cf-if-else',
      'Exact Divisibility Checker', 'নিঃশেষে বিভাজ্যতা যাচাই',
      'Return true if divisor !== 0 and integer n is evenly divisible by divisor.',
      'divisor !== 0 এবং n সংখ্যাটি divisor দ্বারা নিঃশেষে বিভাজ্য হলে true রিটার্ন করুন।',
      'return divisor !== 0 && n % divisor === 0;', [[18, 6], [19, 6], [10, 0], [0, 5], [-21, 7]]],
    ['clamp-range', 'clampToRange', 'n, minVal, maxVal', 'control-flow', 'cf-if-else',
      'Clamp Number to Inclusive Range', 'সীমার মধ্যে মান আটকে রাখা (Clamp)',
      'Clamp n into the inclusive range [minVal, maxVal].',
      'n-কে [minVal, maxVal] সীমার মধ্যে আবদ্ধ করে রিটার্ন করুন।',
      'if (n < minVal) return minVal;\n  if (n > maxVal) return maxVal;\n  return n;', [[15, 0, 10], [-3, 0, 10], [7, 0, 10], [50, 50, 100], [10, -20, 5]]],
    ['truncate-ellipsis', 'truncateWithEllipsis', 'str, maxLen', 'strings', 'data-type-string',
      'Truncate String With Ellipsis', 'নির্দিষ্ট দৈর্ঘ্যে স্ট্রিং সংক্ষেপণ',
      'If str.length <= maxLen return str; else return str.slice(0, Math.max(0, maxLen)) + "...".',
      'দৈর্ঘ্য <= maxLen হলে অপরিবর্তিত এবং বেশি হলে "..." যুক্ত করে রিটার্ন করুন।',
      "if (str.length <= maxLen) return str;\n  return str.slice(0, Math.max(0, maxLen)) + '...';", [['JavaScript Quest', 10], ['Hello', 10], ['', 4], ['Coding', 0], ['Abcdef', 3]]],
    ['filter-above', 'filterGreaterThan', 'nums, threshold', 'arrays', 'arr-methods',
      'Filter Numbers Above Threshold', 'সীমার চেয়ে বড় সংখ্যা ফিল্টার',
      'Return a new array of numbers in nums strictly greater than threshold.',
      'nums থেকে threshold-এর চেয়ে বড় সংখ্যাগুলো ফিল্টার করে নতুন অ্যারে দিন।',
      'return nums.filter((n) => n > threshold);', [[[3, 12, 8, 25], 10], [[], 5], [[-5, 0, 1], -1], [[10, 20], 20], [[5, 6, 7], 0]]],
    ['sum-divisible', 'sumDivisibleBy', 'nums, k', 'arrays', 'arr-iteration',
      'Sum Array Numbers Divisible by K', 'K দ্বারা বিভাজ্য সংখ্যার যোগফল',
      'Return the sum of numbers in nums divisible by non-zero integer k (0 if k === 0).',
      'nums-এর যেসব সংখ্যা k দ্বারা নিঃশেষে বিভাজ্য তাদের যোগফল রিটার্ন করুন।',
      'if (k === 0) return 0;\n  let total = 0;\n  for (const n of nums) if (n % k === 0) total += n;\n  return total;', [[[3, 6, 7, 9], 3], [[10, 20, 25], 5], [[], 4], [[5, 10], 0], [[-4, 2, 8], 4]]],
  ];

  for (const [id, fn, params, category, linkedTopicId, titleEn, titleBn, descEn, descBn, body, tests] of generalSpecs) {
    problems.push(
      makeProblem({
        id: `basic-gen-${id}`,
        category,
        linkedTopicId,
        titleEn,
        titleBn,
        descEn: `Write a function ${fn}(${params}). ${descEn}`,
        descBn: `${fn}(${params}) ফাংশন লিখুন। ${descBn}`,
        functionName: fn,
        params,
        starterComment: descEn,
        testArgsList: tests,
        hintEn: 'Accept the target parameter directly and avoid mutating inputs.',
        hintBn: 'প্যারামিটারটি সরাসরি ব্যবহার করুন এবং ইনপুট পরিবর্তন করবেন না।',
        solutionCode: `function ${fn}(${params}) {\n  ${body}\n}`,
        explanationEn: 'Handles arbitrary parameter bounds cleanly in a single pass.',
        explanationBn: 'যেকোনো প্যারামিটার সীমার জন্য সঠিকভাবে কাজ করে।',
      })
    );
  }

  // 9. 103 Additional Completely Distinct Easy Problems
  problems.push(...buildBasicExtraProblems(makeProblem));

  return problems;
}
