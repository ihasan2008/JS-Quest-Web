export const INPUT_OUTPUT_ASSESSMENTS = {
  'input-console': {
    extraQuizzes: [
      {
        question: { en: 'What is "standard input" (stdin) in command-line programs?', bn: 'কমান্ড-লাইন প্রোগ্রামে Standard Input (stdin) বলতে কী বোঝায়?' },
        options: {
          en: ['The text stream where terminal or piped keyboard input enters a program', 'A browser CSS file', 'A hardware GPU port', 'Browser cookies'],
          bn: ['যে টেক্সট স্ট্রিমের মাধ্যমে টার্মিনাল বা পাইপ থেকে প্রোগ্রামে ইনপুট প্রবেশ করে', 'একটি CSS ফাইল', 'GPU পোর্ট', 'ব্রাউজার কুকি'],
        },
        correctIndex: 0,
        explanation: { en: 'Command-line Node.js tools read streamed lines from stdin.', bn: 'Node.js-এ টার্মিনাল ইনপুট stdin স্ট্রিম থেকে পড়া হয়।' },
      },
      {
        question: { en: 'Why are user inputs arriving from terminal stdin always strings initially?', bn: 'টার্মিনাল stdin থেকে আসা যেকোনো ইনপুট শুরুতে সবসময় স্ট্রিং হয় কেন?' },
        options: {
          en: ['Keyboard and stream input arrive as raw text bytes, so numbers must be parsed explicitly', 'JavaScript has no number type', 'Terminals delete digits', 'Browsers ban integers'],
          bn: ['কিবোর্ড বা টেক্সট স্ট্রিম থেকে কাঁচা টেক্সট হিসেবে আসে, তাই সংখ্যা চাইলে কনভার্ট করে নিতে হয়', 'JS-এ সংখ্যা টাইপ নেই', 'টার্মিনাল অঙ্ক মুছে দেয়', 'ব্রাউজার পূর্ণসংখ্যা মানে না'],
        },
        correctIndex: 0,
        explanation: { en: 'Always convert text lines with Number(line.trim()) before arithmetic.', bn: 'গাণিতিক কাজের আগে line.trim()-কে Number() বা parseInt()-এ রূপান্তর করতে হয়।' },
      },
      {
        question: { en: 'Why is rl.close() important when finished reading with Node.js readline?', bn: 'Node.js readline দিয়ে পড়া শেষ হলে rl.close() কল করা জরুরি কেন?' },
        options: {
          en: ['To release the stdin stream so the Node.js process can exit cleanly instead of hanging', 'To clear hard disk space', 'To compile TypeScript', 'To disable console.log'],
          bn: ['ইনপুট স্ট্রিম বন্ধ করতে যেন প্রোগ্রাম আটকে না থেকে সুন্দরভাবে শেষ হয়', 'ডিস্ক খালি করতে', 'TypeScript কম্পাইল করতে', 'console.log বন্ধ করতে'],
        },
        correctIndex: 0,
        explanation: { en: 'An unclosed readline interface keeps stdin open indefinitely.', bn: 'readline বন্ধ না করলে টার্মিনাল প্রসেস চালু হয়ে আটকে থাকে।' },
      },
      {
        question: { en: 'What happens if you try to access process.stdin directly in a browser webpage?', bn: 'ওয়েব ব্রাউজারের সাধারণ JavaScript-এ process.stdin ব্যবহার করলে কী হবে?' },
        options: {
          en: ['ReferenceError because Node.js process globals do not exist in browsers', 'It opens a terminal window', 'It prints "Hello"', 'It downloads Node.js'],
          bn: ['ReferenceError দেখাবে কারণ Node.js-এর process গ্লোবাল ব্রাউজারে নেই', 'টার্মিনাল খুলবে', 'হ্যালো প্রিন্ট করবে', 'Node.js নামবে'],
        },
        correctIndex: 0,
        explanation: { en: 'Browser apps gather input through DOM <input> elements or forms rather than process.stdin.', bn: 'ব্রাউজারে ইনপুটের জন্য DOM ইনপুট এলিমেন্ট বা ফর্ম ব্যবহৃত হয়।' },
      },
      {
        question: { en: 'Why trim console input lines with .trim() before parsing?', bn: 'কনসোল ইনপুট পার্স করার আগে .trim() করা ভালো অভ্যাস কেন?' },
        options: {
          en: ['To strip trailing newline (\\n, \\r\\n) and accidental leading/trailing spaces', 'To convert lowercase to uppercase', 'To multiply by 10', 'To reverse characters'],
          bn: ['লাইনের শেষের নিউলাইন (\\n) এবং অপ্রয়োজনীয় স্পেস সরাতে', 'বড় হাতের অক্ষর করতে', '১০ দিয়ে গুণ করতে', 'উল্টে দিতে'],
        },
        correctIndex: 0,
        explanation: { en: 'Terminal lines often include Enter newlines or stray whitespace.', bn: 'টার্মিনাল ইনপুটে এন্টার কী-এর নিউলাইন থাকতে পারে, যা .trim() পরিষ্কার করে।' },
      },
    ],
    codeExams: [
      {
        id: 'input-console-exam-1',
        title: { en: 'Exam 1: Parse Stdin Line Into a Number', bn: 'পরীক্ষা ১: স্ট্রিম লাইন থেকে সংখ্যা রূপান্তর' },
        prompt: {
          en: 'You are given `rawLine` (a console input string). Trim outer spaces/newlines and store a number in `result` using Number(...) (or null if trimmed text is empty).',
          bn: 'আপনাকে `rawLine` দেওয়া হয়েছে। বাড়তি স্পেস/নিউলাইন সরিয়ে Number(...) দিয়ে সংখ্যায় রূপান্তর করে `result`-এ রাখুন (খালি হলে null রাখুন)।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { rawLine: '  42 \n' },
        starterCode: `// Available: rawLine\nconst trimmed = rawLine.trim();\nlet result;\n`,
        hint: { en: 'const trimmed = rawLine.trim(); result = trimmed === "" ? null : Number(trimmed);', bn: 'trimmed খালি হলে result = null, নাহলে result = Number(trimmed) দিন।' },
        visibleTests: [
          { id: 't1', vars: { rawLine: '  42 \n' }, expected: 42 },
          { id: 't2', vars: { rawLine: '   ' }, expected: null },
        ],
        hiddenTests: [{ id: 't3', vars: { rawLine: ' -15\r\n' }, expected: -15 }],
      },
      {
        id: 'input-console-exam-2',
        title: { en: 'Exam 2: Clean Terminal Input Line', bn: 'পরীক্ষা ২: কনসোল ইনপুট লাইন পরিষ্কার করা' },
        prompt: {
          en: 'You are given `rawLine`. Trim spaces/newlines from `rawLine` and store "You entered: <trimmed>" in `result`.',
          bn: '`rawLine`-এর বাড়তি স্পেস ও নিউলাইন বাদ দিয়ে "You entered: <trimmed>" টেক্সটটি `result` ভেরিয়েবলে রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { rawLine: '  JavaScript\n' },
        starterCode: `// Available: rawLine\nlet result;\n`,
        hint: { en: 'result = "You entered: " + rawLine.trim();', bn: 'result = "You entered: " + rawLine.trim(); লিখুন।' },
        visibleTests: [{ id: 't1', vars: { rawLine: '  JavaScript\n' }, expected: 'You entered: JavaScript' }],
        hiddenTests: [{ id: 't2', vars: { rawLine: 'hello' }, expected: 'You entered: hello' }],
      },
    ],
    resources: [
      { title: { en: 'Node.js Docs: Readline API', bn: 'Node.js: Readline ইনপুট গাইড' }, source: 'Node.js Docs', type: 'article', url: 'https://nodejs.org/api/readline.html' },
      { title: { en: 'Google Search: Reading Terminal Input in Node.js', bn: 'Google: Node.js টার্মিনাল ইনপুট' }, source: 'Google Search', type: 'article', url: 'https://www.google.com/search?q=nodejs+read+console+input+readline' },
      { title: { en: 'YouTube: Node.js Readline Console Input', bn: 'YouTube: Node.js কনসোল ইনপুট' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=nodejs+readline+console+input+tutorial' },
    ],
  },
  'input-reading-user': {
    extraQuizzes: [
      {
        question: { en: 'Why is Number.isFinite(val) stronger than !isNaN(val) when validating numeric user input?', bn: 'ইউজার ইনপুট যাচাইয়ে !isNaN(val)-এর চেয়ে Number.isFinite(val) কেন বেশি নির্ভরযোগ্য?' },
        options: {
          en: ['Number.isFinite rejects NaN, Infinity, and strings like "12px" once checked with typeof', 'isNaN only checks negative numbers', 'Number.isFinite converts words to numbers', 'isNaN works only in Safari'],
          bn: ['Number.isFinite NaN এবং Infinity উভয়কেই বাতিল করে, আর স্ট্রিংকে চুপচাপ কোয়ার্স করে না', 'isNaN শুধু নেগেটিভ দেখে', 'Number.isFinite শব্দকে সংখ্যা বানায়', 'isNaN শুধু Safari-তে চলে'],
        },
        correctIndex: 0,
        explanation: { en: 'Pair num = Number(input.trim()) with input.trim() !== "" and Number.isFinite(num).', bn: 'ফাঁকা স্ট্রিং "" ও NaN/Infinity আটকাতে trim চেক ও Number.isFinite() সেরা।' },
      },
      {
        question: { en: 'What does Number("   ") evaluate to in JavaScript?', bn: 'JavaScript-এ Number("   ") (ফাঁকা স্পেসযুক্ত স্ট্রিং)-এর মান কী হয়?' },
        options: { en: ['0 (which can trick naive empty checks!)', 'NaN', 'undefined', 'null'], bn: ['0 (যা খালি ইনপুটে বিভ্রান্তি ঘটাতে পারে!)', 'NaN', 'undefined', 'null'], },
        correctIndex: 0,
        explanation: { en: 'Always check input.trim() !== "" before trusting Number(input).', bn: 'Number("   ") যেহেতু 0 হয়, তাই আগে অবশ্যই trim() করে খালি কিনা যাচাই করতে হয়।' },
      },
      {
        question: { en: 'How should you validate an email or username field defensively?', bn: 'ইমেইল বা ইউজারনেম ইনপুট সঠিকভাবে যাচাই করার সঠিক পদ্ধতি কী?' },
        options: {
          en: ['Trim outer spaces, verify non-empty length/pattern, and display helpful feedback without crashing', 'Ignore all validation', 'Throw unhandled crashes', 'Delete user profile on typo'],
          bn: ['বাড়তি স্পেস ছেঁটে, দৈর্ঘ্য/প্যাটার্ন যাচাই করে সুন্দর বার্তা দেখানো', 'কোনো যাচাই না করা', 'অ্যাপ ক্র্যাশ করানো', 'প্রোফাইল মুছে দেওয়া'],
        },
        correctIndex: 0,
        explanation: { en: 'Graceful validation guides learners instead of failing silently.', bn: 'সহজবোধ্য ভ্যালিডেশন ভুল ইনপুটেও অ্যাপকে সুরক্ষিত রাখে।' },
      },
      {
        question: { en: 'What is "sanitizing" user input?', bn: 'ইউজার ইনপুট "Sanitize" করা বলতে কী বোঝায়?' },
        options: {
          en: ['Cleaning or escaping unsafe/unexpected characters before storing or rendering input', 'Deleting every odd letter', 'Converting HTML into CSS', 'Compressing files into ZIP'],
          bn: ['সংরক্ষণ বা প্রদর্শনের আগে ক্ষতিকর বা অপ্রত্যাশিত ক্যারেক্টার পরিষ্কার বা এস্কেপ করা', 'বিজোড় অক্ষর মোছা', 'CSS বানানো', 'ZIP করা'],
        },
        correctIndex: 0,
        explanation: { en: 'Trimming, normalizing case, and escaping HTML/XSS protect applications from bad data.', bn: 'স্পেস ছাঁটা ও অনিরাপদ HTML/XSS এস্কেপ করা অ্যাপকে নিরাপদ রাখে।' },
      },
      {
        question: { en: 'Why validate user input on the server EVEN if client-side HTML/JS validation already exists?', bn: 'ক্লায়েন্ট-সাইডে ভ্যালিডেশন থাকার পরও সার্ভারে আবার যাচাই করা জরুরি কেন?' },
        options: {
          en: ['Client-side checks can be bypassed via DevTools or direct API requests', 'HTML attributes are slower', 'Servers cannot read JSON', 'Only to double network traffic'],
          bn: ['কারণ ব্রাউজারের কোড বা সরাসরি API রিকোয়েস্ট দিয়ে ক্লায়েন্ট-সাইড চেক এড়ানো সম্ভব', 'HTML ধীর তাই', 'সার্ভার JSON পড়ে না', 'ট্রাফিক বাড়াতে'],
        },
        correctIndex: 0,
        explanation: { en: 'Client validation aids UX; server validation enforces security and integrity.', bn: 'ক্লায়েন্ট ভ্যালিডেশন ইউজার সুবিধার জন্য, আর সার্ভার ভ্যালিডেশন নিরাপত্তার জন্য অপরিহার্য।' },
      },
    ],
    codeExams: [
      {
        id: 'input-reading-user-exam-1',
        title: { en: 'Exam 1: Strict Score Input Validator', bn: 'পরীক্ষা ১: কঠোর নম্বর ইনপুট যাচাই' },
        prompt: {
          en: 'You are given `raw`. Store { valid: true, score } in `result` if trimmed `raw` parses to a finite number between 0 and 100 inclusive (rejecting empty strings), else { valid: false, score: null }.',
          bn: '`raw` খালি না হয়ে 0 থেকে 100 এর মধ্যে বৈধ সংখ্যা হলে `result`-এ { valid: true, score }, নাহলে { valid: false, score: null } রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { raw: ' 85 ' },
        starterCode: `// Available: raw\nlet result;\n`,
        hint: { en: 'const s = String(raw || "").trim(); const n = Number(s); result = s !== "" && Number.isFinite(n) && n >= 0 && n <= 100 ? { valid: true, score: n } : { valid: false, score: null };', bn: 'ট্রিম করে খালি না হলে Number(s) এবং 0 <= n <= 100 যাচাই করে result সেট করুন।' },
        visibleTests: [
          { id: 't1', vars: { raw: ' 85 ' }, expected: { valid: true, score: 85 } },
          { id: 't2', vars: { raw: '   ' }, expected: { valid: false, score: null } },
          { id: 't3', vars: { raw: '120' }, expected: { valid: false, score: null } },
        ],
        hiddenTests: [{ id: 't4', vars: { raw: '0' }, expected: { valid: true, score: 0 } }],
      },
      {
        id: 'input-reading-user-exam-2',
        title: { en: 'Exam 2: Check Non-Empty Text Input', bn: 'পরীক্ষা ২: খালি নয় এমন ইউজার ইনপুট যাচাই' },
        prompt: {
          en: 'You are given `raw`. Store `true` in `result` if `raw` is a string with at least one non-whitespace character after `.trim()`, else `false`.',
          bn: '`raw` একটি স্ট্রিং হলে এবং `.trim()` করার পর খালি না থাকলে `result`-এ true, নাহলে false রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { raw: '  Hasan ' },
        starterCode: `// Available: raw\nlet result;\n`,
        hint: { en: 'result = typeof raw === "string" && raw.trim().length > 0;', bn: 'result = typeof raw === "string" && raw.trim().length > 0; লিখুন।' },
        visibleTests: [
          { id: 't1', vars: { raw: '  Hasan ' }, expected: true },
          { id: 't2', vars: { raw: '   ' }, expected: false },
        ],
        hiddenTests: [{ id: 't3', vars: { raw: null }, expected: false }],
      },
    ],
    resources: [
      { title: { en: 'MDN: Client-side form validation', bn: 'MDN: ফর্ম ইনপুট ভ্যালিডেশন' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation' },
      { title: { en: 'MDN: Number.isFinite()', bn: 'MDN: Number.isFinite() গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isFinite' },
      { title: { en: 'YouTube: JavaScript Input Validation Best Practices', bn: 'YouTube: JavaScript ইনপুট যাচাই পদ্ধতি' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+user+input+validation+tutorial' },
    ],
  },
  'input-file': {
    extraQuizzes: [
      {
        question: { en: 'In a browser, how can JavaScript read a user-selected File object as UTF-8 text cleanly in modern JS?', bn: 'আধুনিক ব্রাউজারে নির্বাচিত File অবজেক্ট থেকে টেক্সট পড়ার সবচেয়ে সহজ পদ্ধতি কোনটি?' },
        options: { en: ['await file.text()', 'fs.readFileSync(file)', 'window.open(file)', 'console.read(file)'], bn: ['await file.text()', 'fs.readFileSync(file)', 'window.open(file)', 'console.read(file)'], },
        correctIndex: 0,
        explanation: { en: 'Modern Blob/File objects provide Promise-based .text() and .arrayBuffer().', bn: 'আধুনিক ব্রাউজারে File.text() দিয়ে সরাসরি প্রমিস-ভিত্তিকভাবে টেক্সট পড়া যায়।' },
      },
      {
        question: { en: 'Why does Browser JS forbid silently reading "C:\\Users\\secret.txt" from disk by string path?', bn: 'ব্রাউজার JS-এ সরাসরি ফাইল পাথ দিয়ে ডিস্ক থেকে ফাইল পড়া নিষিদ্ধ কেন?' },
        options: {
          en: ['Sandbox security protects users so websites cannot steal arbitrary private files', 'Browsers do not support strings', 'Only PDF files exist', 'RAM cannot store text'],
          bn: ['নিরাপত্তা স্যান্ডবক্স ইউজারকে সুরক্ষা দেয় যেন কোনো ওয়েবসাইট অনুমতি ছাড়া গোপন ফাইল চুরি করতে না পারে', 'স্ট্রিং সাপোর্ট নেই', 'শুধু PDF চলে', 'RAM টেক্সট ধরে না'],
        },
        correctIndex: 0,
        explanation: { en: 'Users must explicitly pick a file via <input type="file">, drag-and-drop, or File System Access prompt.', bn: 'ইউজার নিজে ফাইল সিলেক্ট বা ড্রপ না করলে ওয়েবপেজ তা পড়তে পারে না।' },
      },
      {
        question: { en: 'In Node.js, which standard module reads files from the local disk?', bn: 'Node.js-এ লোকাল ডিস্ক থেকে ফাইল পড়ার জন্য কোন বিল্ট-ইন মডিউল ব্যবহৃত হয়?' },
        options: { en: ['fs / fs/promises', 'dom', 'canvas', 'clipboard'], bn: ['fs / fs/promises', 'dom', 'canvas', 'clipboard'], },
        correctIndex: 0,
        explanation: { en: 'import { readFile } from "node:fs/promises" reads local files asynchronously in Node.js.', bn: 'Node.js-এ fs বা fs/promises মডিউল দিয়ে ফাইল পড়া ও লেখা হয়।' },
      },
      {
        question: { en: 'What useful metadata properties does a browser File object expose before you even read its contents?', bn: 'কন্টেন্ট পড়ার আগেই ব্রাউজার File অবজেক্টে কোন তথ্যগুলো পাওয়া যায়?' },
        options: { en: ['file.name, file.size, and file.type', 'file.password and file.owner', 'file.cpuSpeed', 'file.color'], bn: ['file.name, file.size এবং file.type', 'পাসওয়ার্ড ও মালিক', 'CPU গতি', 'রং'], },
        correctIndex: 0,
        explanation: { en: 'Checking file.size and extension/MIME before parsing stops huge invalid uploads.', bn: 'ফাইল পড়ার আগেই name, size ও type যাচাই করে বড় বা ভুল ফাইল আটকানো যায়।' },
      },
      {
        question: { en: 'When parsing a JSON backup file selected by a user, what should wrap JSON.parse(text)?', bn: 'ইউজার-নির্বাচিত JSON ফাইল পার্স করার সময় JSON.parse(text)-কে কিসের ভেতর রাখা জরুরি?' },
        options: { en: ['A try/catch block plus structural schema checks', 'An infinite loop', 'document.write', 'setInterval'], bn: ['try/catch ব্লক এবং স্ট্রাকচার যাচাইয়ের ভেতরে', 'ইনফিনিট লুপে', 'document.write-এ', 'setInterval-এ'], },
        correctIndex: 0,
        explanation: { en: 'Corrupt or renamed files must be caught safely with clear error feedback.', bn: 'ভুল বা নষ্ট ফাইল দিলে try/catch দিয়ে ধরে সুন্দর বার্তা দেখাতে হবে।' },
      },
    ],
    codeExams: [
      {
        id: 'input-file-exam-1',
        title: { en: 'Exam 1: Validate Upload File Metadata', bn: 'পরীক্ষা ১: ফাইল মেটাডাটা যাচাই' },
        prompt: {
          en: 'You are given `file` and `maxBytes`. Check that `file` exists, `file.name` ends with ".json" (case-insensitive), and `file.size > 0 && file.size <= maxBytes`. Store true/false in `result`.',
          bn: '`file` ও `maxBytes` দেওয়া আছে। `.json` এক্সটেনশন এবং 0 < size <= maxBytes হলে `result`-এ true, নাহলে false রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { file: { name: 'backup.JSON', size: 1024 }, maxBytes: 5000 },
        starterCode: `// Available: file, maxBytes\nlet result;\n`,
        hint: { en: 'result = Boolean(file && typeof file.name === "string" && file.name.toLowerCase().endsWith(".json") && file.size > 0 && file.size <= maxBytes);', bn: 'name.toLowerCase().endsWith(".json") ও 0 < size <= maxBytes যাচাই করে result-এ রাখুন।' },
        visibleTests: [
          { id: 't1', vars: { file: { name: 'backup.JSON', size: 1024 }, maxBytes: 5000 }, expected: true },
          { id: 't2', vars: { file: { name: 'notes.txt', size: 500 }, maxBytes: 5000 }, expected: false },
          { id: 't3', vars: { file: { name: 'huge.json', size: 9000 }, maxBytes: 5000 }, expected: false },
        ],
        hiddenTests: [{ id: 't4', vars: { file: null, maxBytes: 5000 }, expected: false }],
      },
      {
        id: 'input-file-exam-2',
        title: { en: 'Exam 2: Parse Single CSV Line', bn: 'পরীক্ষা ২: একটি CSV লাইন পার্সিং' },
        prompt: {
          en: 'You are given `line` (a CSV row string). Split it into trimmed cells using `.trim().split(/\\s*,\\s*/)` (or `[]` if empty) and store the array in `result`.',
          bn: '`line` স্ট্রিংটিকে `.trim().split(/\\s*,\\s*/)` দিয়ে ভাগ করে সেলগুলোর অ্যারে `result`-এ রাখুন (খালি হলে `[]`)।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { line: 'Ali, 95, Dhaka' },
        starterCode: `// Available: line\nlet result;\n`,
        hint: { en: 'result = line.trim() === "" ? [] : line.trim().split(/\\s*,\\s*/);', bn: 'খালি হলে `[]`, নাহলে `line.trim().split(/\\s*,\\s*/)` লিখে result-এ রাখুন।' },
        visibleTests: [{ id: 't1', vars: { line: 'Ali, 95, Dhaka' }, expected: ['Ali', '95', 'Dhaka'] }],
        hiddenTests: [{ id: 't2', vars: { line: '' }, expected: [] }],
      },
    ],
    resources: [
      { title: { en: 'MDN: Using files from web applications', bn: 'MDN: ওয়েব অ্যাপে ফাইল ইনপুট' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/API/File_API/Using_files_from_web_applications' },
      { title: { en: 'Node.js Docs: fs/promises', bn: 'Node.js: fs/promises ফাইল পড়া' }, source: 'Node.js Docs', type: 'article', url: 'https://nodejs.org/api/fs.html#promises-api' },
      { title: { en: 'YouTube: Read Local Files with JS File API', bn: 'YouTube: JavaScript ফাইল রিডার টিউটোরিয়াল' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+read+local+file+input' },
    ],
  },
  'input-cli-args': {
    extraQuizzes: [
      {
        question: { en: 'What do process.argv[0] and process.argv[1] contain in Node.js?', bn: 'Node.js-এ process.argv[0] এবং process.argv[1]-এ কী থাকে?' },
        options: {
          en: ['The path to the node binary and the path to the executed script file', 'The first two user flags', 'Username and password', 'OS version and RAM'],
          bn: ['node প্রোগ্রামের পাথ এবং যে JS ফাইল চালানো হচ্ছে তার পাথ', 'প্রথম দুটি ফ্ল্যাগ', 'নাম ও পাসওয়ার্ড', 'OS ভার্সন'],
        },
        correctIndex: 0,
        explanation: { en: 'User CLI arguments start at index 2: process.argv.slice(2).', bn: 'ইউজার পাঠানো আসল আর্গুমেন্ট শুরু হয় process.argv[2] (অর্থাৎ slice(2)) থেকে।' },
      },
      {
        question: { en: 'What type are every item inside process.argv?', bn: 'process.argv অ্যারের প্রতিটি উপাদানের ডেটা টাইপ কী?' },
        options: { en: ['string', 'number', 'boolean', 'object'], bn: ['string', 'number', 'boolean', 'object'], },
        correctIndex: 0,
        explanation: { en: 'Shell arguments are always strings; flags or numbers must be parsed manually.', bn: 'টার্মিনাল থেকে আসা সব আর্গুমেন্ট স্ট্রিং হিসেবে আসে।' },
      },
      {
        question: { en: 'In browser JavaScript, how do you safely read "?topic=arrays&lang=bn" query parameters?', bn: 'ব্রাউজারে URL-এর "?topic=arrays&lang=bn" প্যারামিটার পড়ার স্ট্যান্ডার্ড উপায় কোনটি?' },
        options: { en: ['new URLSearchParams(window.location.search)', 'process.argv.slice(2)', 'document.title.split()', 'eval(location.href)'], bn: ['new URLSearchParams(window.location.search)', 'process.argv.slice(2)', 'document.title.split()', 'eval(location.href)'], },
        correctIndex: 0,
        explanation: { en: 'URLSearchParams cleanly decodes query parameters without brittle string splitting.', bn: 'URLSearchParams দিয়ে সহজে ও নিরাপদে URL প্যারামিটার পড়া যায়।' },
      },
      {
        question: { en: 'What built-in Node.js helper parses CLI flags without external libraries in modern Node?', bn: 'আধুনিক Node.js-এ এক্সটার্নাল প্যাকেজ ছাড়াই CLI ফ্ল্যাগ পার্স করতে কোন বিল্ট-ইন ফাংশন আছে?' },
        options: { en: ['util.parseArgs', 'fs.parseCli', 'path.flags', 'console.args'], bn: ['util.parseArgs', 'fs.parseCli', 'path.flags', 'console.args'], },
        correctIndex: 0,
        explanation: { en: 'node:util exports parseArgs({ options }) for clean built-in CLI parsing.', bn: 'আধুনিক Node.js-এ util.parseArgs দিয়ে সরাসরি ফ্ল্যাগ পার্স করা যায়।' },
      },
      {
        question: { en: 'Why are CLI flags like --port=3000 or --dry-run useful in developer scripts?', bn: 'স্ক্রিপ্টে --port=3000 বা --dry-run এর মতো CLI ফ্ল্যাগ ব্যবহার করলে কী সুবিধা হয়?' },
        options: {
          en: ['They let scripts run non-interactively in automation and CI pipelines', 'They delete package.json', 'They bypass Node.js syntax rules', 'They force dark mode'],
          bn: ['ইউজার প্রম্পট ছাড়াই অটোমেশন ও CI পাইপলাইনে স্ক্রিপ্ট চালানো যায়', 'package.json মুছে দেয়', 'সিনট্যাক্স এড়ায়', 'ডার্ক মোড করে'],
        },
        correctIndex: 0,
        explanation: { en: 'Non-interactive CLI flags make tools scriptable and repeatable.', bn: 'CLI ফ্ল্যাগের মাধ্যমে স্ক্রিপ্টগুলো অটোমেশনে বারবার চালানো সহজ হয়।' },
      },
    ],
    codeExams: [
      {
        id: 'input-cli-args-exam-1',
        title: { en: 'Exam 1: Extract User CLI Arguments', bn: 'পরীক্ষা ১: ইউজার CLI আর্গুমেন্ট বের করা' },
        prompt: {
          en: 'In Node.js, `argv[0]` is node and `argv[1]` is the script path. Given `argv`, store only the user-supplied arguments starting from index 2 in `result`.',
          bn: 'Node.js-এ `argv[0]` ও `[1]` হলো সিস্টেম পাথ। `argv` থেকে ইনডেক্স ২-এর পরের ইউজার আর্গুমেন্টগুলো `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { argv: ['node', 'app.js', 'build', '--port=3000'] },
        starterCode: `// Available: argv\nlet result;\n`,
        hint: { en: 'result = argv.slice(2);', bn: 'result = argv.slice(2); লিখুন।' },
        visibleTests: [{ id: 't1', vars: { argv: ['node', 'app.js', 'build', '--port=3000'] }, expected: ['build', '--port=3000'] }],
        hiddenTests: [{ id: 't2', vars: { argv: ['node', 'app.js'] }, expected: [] }],
      },
      {
        id: 'input-cli-args-exam-2',
        title: { en: 'Exam 2: Query String Parameter Reader', bn: 'পরীক্ষা ২: URL কুয়েরি প্যারামিটার রিডার' },
        prompt: {
          en: 'You are given `queryString`. Use `new URLSearchParams(queryString)` and store `{ page: Number(params.get("page") || 1), q: (params.get("q") || "").trim() }` in `result`.',
          bn: '`queryString` থেকে `new URLSearchParams(queryString)` ব্যবহার করে `{ page, q }` অবজেক্টটি `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { queryString: '?page=3&q=%20arrays%20' },
        starterCode: `// Available: queryString\nconst params = new URLSearchParams(queryString);\nlet result;\n`,
        hint: { en: 'result = { page: Number(params.get("page") || 1), q: (params.get("q") || "").trim() };', bn: 'params.get("page") ও params.get("q") ব্যবহার করে result সেট করুন।' },
        visibleTests: [{ id: 't1', vars: { queryString: '?page=3&q=%20arrays%20' }, expected: { page: 3, q: 'arrays' } }],
        hiddenTests: [{ id: 't2', vars: { queryString: '' }, expected: { page: 1, q: '' } }],
      },
    ],
    resources: [
      { title: { en: 'Node.js Docs: process.argv', bn: 'Node.js: process.argv ডকুমেন্টেশন' }, source: 'Node.js Docs', type: 'article', url: 'https://nodejs.org/api/process.html#processargv' },
      { title: { en: 'MDN: URLSearchParams', bn: 'MDN: URLSearchParams গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams' },
      { title: { en: 'YouTube: Parsing Command Line Arguments in Node.js', bn: 'YouTube: Node.js CLI আর্গুমেন্ট পার্সিং' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=nodejs+process+argv+command+line+arguments' },
    ],
  },
  'input-gui': {
    extraQuizzes: [
      {
        question: { en: 'What does event.preventDefault() do inside a form "submit" handler?', bn: 'ফর্মের "submit" হ্যান্ডলারে event.preventDefault() কী করে?' },
        options: {
          en: ['Stops the browser from reloading the page so JavaScript handles the form seamlessly', 'Deletes the form data', 'Turns off CSS', 'Locks keyboard keys'],
          bn: ['পেজ রিলোড হওয়া আটকায় যেন JavaScript নিজেই ফর্মের ডাটা প্রসেস করতে পারে', 'ডাটা মুছে দেয়', 'CSS বন্ধ করে', 'কিবোর্ড লক করে'],
        },
        correctIndex: 0,
        explanation: { en: 'SPAs rely on preventDefault() so submissions update UI and IndexedDB without page reload.', bn: 'আধুনিক ওয়েব অ্যাপে রিলোড ছাড়া ডেটা প্রসেস করতে এটি অপরিহার্য।' },
      },
      {
        question: { en: 'Which input event fires immediately on every keystroke vs only when focus leaves the field?', bn: 'প্রতিটি অক্ষর টাইপের সাথে সাথে কোন ইভেন্ট ফায়ার হয়?' },
        options: { en: ['input fires on every keystroke; change fires on commit/blur', 'blur fires on every key', 'resize fires on typing', 'unload fires on submit'], bn: ['প্রতিটি অক্ষরে input ফায়ার হয়; ফোকাস সরালে change ফায়ার হয়', 'প্রতি অক্ষরে blur', 'টাইপ করলে resize', 'সাবমিটে unload'], },
        correctIndex: 0,
        explanation: { en: 'Use the input event for live search filtering and instant character counters.', bn: 'লাইভ সার্চ ও তাৎক্ষণিক ফিডব্যাকের জন্য input ইভেন্ট ব্যবহার করা হয়।' },
      },
      {
        question: { en: 'What is "event delegation" in DOM UI programming?', bn: 'DOM UI প্রোগ্রামিংয়ে Event Delegation কী?' },
        options: {
          en: ['Attaching one listener to a parent container and inspecting event.target instead of attaching 100 listeners to child items', 'Blocking child clicks', 'Reloading every button', 'Running events in reverse'],
          bn: ['১০০টি চাইল্ড বাটনে আলাদা লিসেনার না দিয়ে প্যারেন্টে একটি লিসেনার বসিয়ে event.target দিয়ে শনাক্ত করা', 'চাইল্ড ক্লিক বন্ধ করা', 'বাটন রিলোড করা', 'উল্টো ইভেন্ট চালানো'],
        },
        correctIndex: 0,
        explanation: { en: 'Event delegation saves memory and automatically works for dynamically added list items.', bn: 'এতে মেমোরি বাঁচে এবং নতুন যোগ হওয়া আইটেমগুলোতেও কাজ করে।' },
      },
      {
        question: { en: 'What property reads whether a checkbox <input type="checkbox"> is ticked?', bn: 'চেকবক্স (<input type="checkbox">) টিক দেওয়া আছে কিনা তা কোন প্রপার্টি দিয়ে পড়া হয়?' },
        options: { en: ['checkbox.checked (boolean)', 'checkbox.value (boolean)', 'checkbox.ticked', 'checkbox.textContent'], bn: ['checkbox.checked (বুলিয়ান)', 'checkbox.value', 'checkbox.ticked', 'checkbox.textContent'], },
        correctIndex: 0,
        explanation: { en: '.value on a checkbox often stays "on"; .checked gives the true boolean state.', bn: 'চেকবক্সের আসল অবস্থা জানতে সবসময় .checked ব্যবহার করতে হয়।' },
      },
      {
        question: { en: 'Why is "debouncing" useful on a GUI search box?', bn: 'GUI সার্চ বক্সে Debouncing ব্যবহার করা উপকারী কেন?' },
        options: {
          en: ['It waits until the user pauses typing (e.g., 250ms) before running heavy filter/API work', 'It disables typing after 5 letters', 'It sorts results backwards', 'It clears input automatically'],
          bn: ['ইউজার টাইপ করা মুহূর্তের জন্য থামা পর্যন্ত অপেক্ষা করে ভারী সার্চ বা API কল চালায়', '৫ অক্ষর পর বন্ধ হয়', 'উল্টো সাজায়', 'ইনপুট মুছে দেয়'],
        },
        correctIndex: 0,
        explanation: { en: 'Debouncing prevents wasted work on every intermediate keystroke.', bn: 'প্রতিটি অক্ষরে অযথা বারবার সার্চ চালানো ঠেকায়।' },
      },
    ],
    codeExams: [
      {
        id: 'input-gui-exam-1',
        title: { en: 'Exam 1: Extract & Trim Form Fields', bn: 'পরীক্ষা ১: ফর্ম ডাটা পরিষ্কার ও ভ্যালিডেশন' },
        prompt: {
          en: 'Given `fields` ({ name, email, accepted }), trim strings, lowercase `email`, coerce `accepted` with Boolean(...), and store `{ name, email, accepted, ready: Boolean(name && email.includes("@") && accepted) }` in `result`.',
          bn: '`fields` থেকে `name` ও `email` ট্রিম ও lowercase করে এবং `accepted` বুলিয়ান করে `{ name, email, accepted, ready }` অবজেক্টটি `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { fields: { name: ' Ali ', email: ' ALI@Site.Com ', accepted: 1 } },
        starterCode: `// Available: fields\nlet result;\n`,
        hint: { en: 'const name = String(fields?.name || "").trim(); const email = String(fields?.email || "").trim().toLowerCase(); const accepted = Boolean(fields?.accepted); result = { name, email, accepted, ready: Boolean(name && email.includes("@") && accepted) };', bn: 'name ট্রিম, email ট্রিম+lowercase ও accepted বুলিয়ান করে ready নির্ণয় করে result সেট করুন।' },
        visibleTests: [{ id: 't1', vars: { fields: { name: ' Ali ', email: ' ALI@Site.Com ', accepted: 1 } }, expected: { name: 'Ali', email: 'ali@site.com', accepted: true, ready: true } }],
        hiddenTests: [{ id: 't2', vars: { fields: { name: 'Ali', email: 'invalid', accepted: true } }, expected: { name: 'Ali', email: 'invalid', accepted: true, ready: false } }],
      },
      {
        id: 'input-gui-exam-2',
        title: { en: 'Exam 2: Keyboard Shortcut Dispatcher', bn: 'পরীক্ষা ২: কিবোর্ড শর্টকাট হ্যান্ডলার' },
        prompt: {
          en: 'Given `eventObj` ({ key, ctrlKey, metaKey }), store "run" for (Ctrl/Meta + Enter), "save" for (Ctrl/Meta + s/S), or null otherwise in `result`.',
          bn: '`eventObj` অনুযায়ী Ctrl/Meta + Enter হলে "run", Ctrl/Meta + s হলে "save", অন্যথায় null মানটি `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { eventObj: { key: 'Enter', ctrlKey: true, metaKey: false } },
        starterCode: `// Available: eventObj\nconst mod = Boolean(eventObj?.ctrlKey || eventObj?.metaKey);\nconst key = String(eventObj?.key || '').toLowerCase();\nlet result = null;\n`,
        hint: { en: 'if (mod && key === "enter") result = "run"; else if (mod && key === "s") result = "save";', bn: 'mod সত্য হলে key === "enter"-এ "run" এবং "s"-এ "save" সেট করুন।' },
        visibleTests: [
          { id: 't1', vars: { eventObj: { key: 'Enter', ctrlKey: true, metaKey: false } }, expected: 'run' },
          { id: 't2', vars: { eventObj: { key: 'S', ctrlKey: false, metaKey: true } }, expected: 'save' },
          { id: 't3', vars: { eventObj: { key: 'Enter', ctrlKey: false, metaKey: false } }, expected: null },
        ],
        hiddenTests: [{ id: 't4', vars: { eventObj: { key: 'k', ctrlKey: true, metaKey: false } }, expected: null }],
      },
    ],
    resources: [
      { title: { en: 'MDN: Introduction to events', bn: 'MDN: DOM ইভেন্ট পরিচিতি' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events' },
      { title: { en: 'JavaScript.info: Forms, controls & events', bn: 'JavaScript.info: ফর্ম ও GUI ইনপুট' }, source: 'JavaScript.info', type: 'article', url: 'https://javascript.info/forms-controls' },
      { title: { en: 'YouTube: JavaScript DOM Events & Forms', bn: 'YouTube: JavaScript ফর্ম ও ইভেন্ট হ্যান্ডলিং' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+dom+events+form+input+tutorial' },
    ],
  },
  'input-database': {
    extraQuizzes: [
      {
        question: { en: 'Why are IndexedDB read and write operations asynchronous rather than synchronous?', bn: 'IndexedDB-তে পড়া ও লেখার অপারেশনগুলো সিনক্রোনাসের বদলে অ্যাসিঙ্ক্রোনাস হয় কেন?' },
        options: {
          en: ['So reading large datasets does not freeze the main UI thread or animations', 'Because IndexedDB has no keys', 'Because JS cannot store arrays', 'To forbid offline use'],
          bn: ['বড় ডাটা পড়ার সময় যেন মেইন UI থ্রেড বা অ্যানিমেশন আটকে (freeze) না যায়', 'কারণ কী নেই', 'JS অ্যারে রাখে না', 'অফলাইন বন্ধ রাখতে'],
        },
        correctIndex: 0,
        explanation: { en: 'Asynchronous transactions keep scrolling and typing responsive even with megabytes of stored records.', bn: 'অ্যাসিঙ্ক্রোনাস হওয়ায় বড় ডেটাবেস কাজ করার সময়ও UI স্মুথ থাকে।' },
      },
      {
        question: { en: 'Compared to localStorage (~5MB string-only), what advantages does IndexedDB offer?', bn: 'localStorage-এর তুলনায় IndexedDB-তে কী বড় সুবিধা পাওয়া যায়?' },
        options: {
          en: ['Structured objects, indexes for fast queries, transactions, and much larger storage quotas', 'Only 100 bytes allowed', 'Synchronous blocking only', 'Stores only CSS colors'],
          bn: ['স্ট্রাকচার্ড অবজেক্ট, দ্রুত খোঁজার জন্য ইন্ডেক্স, ট্রানজ্যাকশন এবং অনেক বেশি স্টোরেজ ক্ষমতা', 'মাত্র ১০০ বাইট', 'শুধু ব্লকিং', 'শুধু CSS রং'],
        },
        correctIndex: 0,
        explanation: { en: 'JS Quest uses IndexedDB to reliably store progress, notes, snippets, and code drafts offline.', bn: 'এই কারণেই JS Quest-এর সব অগ্রগতি ও নোট IndexedDB-তে সংরক্ষিত থাকে।' },
      },
      {
        question: { en: 'What is "parameterized SQL" (prepared statements) used for when querying relational databases?', bn: 'রিলেশনাল ডাটাবেস কুয়েরির সময় Parameterized Query ব্যবহার করা হয় কেন?' },
        options: {
          en: ['To prevent SQL injection vulnerabilities by separating query syntax from user values', 'To skip database indexes', 'To delete tables faster', 'To bypass schemas'],
          bn: ['কুয়েরির কাঠামো ও ইউজার ডাটা আলাদা রেখে SQL Injection আক্রমণ ঠেকাতে', 'ইন্ডেক্স এড়াতে', 'টেবিল মুছতে', 'স্কিমা বাদ দিতে'],
        },
        correctIndex: 0,
        explanation: { en: 'Never concatenate untrusted user input directly into SQL strings.', bn: 'কখনোই সরাসরি ইউজার ইনপুট স্ট্রিং জোড়া দিয়ে SQL কুয়েরি বানানো উচিত নয়।' },
      },
      {
        question: { en: 'In database terminology, what does an "index" (e.g., on email or problemId) improve?', bn: 'ডাটাবেসে কোনো ফিল্ডের ওপর "Index" তৈরি করলে কীসের উন্নতি হয়?' },
        options: {
          en: ['Lookup speed when searching or filtering by that field', 'HTML page colors', 'Screen brightness', 'Keyboard typing speed'],
          bn: ['ওই ফিল্ড অনুযায়ী ডেটা খুঁজে বের করা ও ফিল্টার করার গতি অনেক বেড়ে যায়', 'রং সুন্দর হয়', 'ব্রাইটনেস বাড়ে', 'টাইপিং গতি বাড়ে'],
        },
        correctIndex: 0,
        explanation: { en: 'Indexes allow fast lookups without scanning every record sequentially.', bn: 'ইন্ডেক্স পুরো ডাটাবেস স্ক্যান না করে দ্রুত রেকর্ড খুঁজে আনে।' },
      },
      {
        question: { en: 'When reading records that might not exist yet in a local store, what should your reader return cleanly?', bn: 'লোকাল স্টোরে কোনো রেকর্ড এখনো না থাকলে রিডার ফাংশনের কী করা উচিত?' },
        options: {
          en: ['Fall back gracefully to null or sensible default records instead of throwing', 'Crash the page', 'Delete the entire database', 'Show an alert forever'],
          bn: ['ক্র্যাশ না করে নিরাপদে null বা ডিফল্ট মান রিটার্ন করা', 'পেজ ক্র্যাশ করা', 'পুরো ডাটাবেস মোছা', 'অ্যালার্ট দেখানো'],
        },
        correctIndex: 0,
        explanation: { en: 'Fresh installs start empty, so reading defaults gracefully is essential.', bn: 'নতুন ডিভাইসে শুরুতে ডাটা থাকে না, তাই ডিফল্ট হ্যান্ডলিং জরুরি।' },
      },
    ],
    codeExams: [
      {
        id: 'input-database-exam-1',
        title: { en: 'Exam 1: Match Record by Topic ID', bn: 'পরীক্ষা ১: টপিক ID দিয়ে স্টোর রেকর্ড যাচাই' },
        prompt: {
          en: 'You are given a database `record` (which may be null) and `topicId`. Store `true` in `result` if `record` exists and `record.linkedTopicId === topicId`, else `false`.',
          bn: 'ডাটাবেস থেকে পাওয়া `record` (যা null-ও হতে পারে) এবং `topicId` দেওয়া আছে। `record` থাকলে এবং `linkedTopicId` মিলে গেলে `result`-এ true, নাহলে false রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { record: { id: '1', linkedTopicId: 't1' }, topicId: 't1' },
        starterCode: `// Available: record, topicId\nlet result;\n`,
        hint: { en: 'result = Boolean(record && record.linkedTopicId === topicId);', bn: 'result = Boolean(record && record.linkedTopicId === topicId); লিখুন।' },
        visibleTests: [
          { id: 't1', vars: { record: { id: '1', linkedTopicId: 't1' }, topicId: 't1' }, expected: true },
          { id: 't2', vars: { record: { id: '2', linkedTopicId: 't2' }, topicId: 't1' }, expected: false },
        ],
        hiddenTests: [{ id: 't3', vars: { record: null, topicId: 't1' }, expected: false }],
      },
      {
        id: 'input-database-exam-2',
        title: { en: 'Exam 2: Safe Record Hydrator with Defaults', bn: 'পরীক্ষা ২: ডিফল্টসহ ডাটাবেস রেকর্ড লোডার' },
        prompt: {
          en: 'Given `stored` (object or null), merge `defaults = { name: "Learner", language: "en", theme: "dark" }` with `stored` and store the merged object in `result`.',
          bn: '`stored` অবজেক্ট (বা null)-কে ডিফল্ট `{ name: "Learner", language: "en", theme: "dark" }` অবজেক্টের সাথে মার্জ করে `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { stored: { name: 'Hasan' } },
        starterCode: `// Available: stored\nconst defaults = { name: 'Learner', language: 'en', theme: 'dark' };\nlet result;\n`,
        hint: { en: 'result = { ...defaults, ...(stored || {}) };', bn: 'result = { ...defaults, ...(stored || {}) }; লিখুন।' },
        visibleTests: [
          { id: 't1', vars: { stored: { name: 'Hasan' } }, expected: { name: 'Hasan', language: 'en', theme: 'dark' } },
          { id: 't2', vars: { stored: null }, expected: { name: 'Learner', language: 'en', theme: 'dark' } },
        ],
        hiddenTests: [{ id: 't3', vars: { stored: { theme: 'light', language: 'bn' } }, expected: { name: 'Learner', language: 'bn', theme: 'light' } }],
      },
    ],
    resources: [
      { title: { en: 'MDN: Using IndexedDB', bn: 'MDN: IndexedDB ব্যবহার গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Using_IndexedDB' },
      { title: { en: 'JavaScript.info: IndexedDB', bn: 'JavaScript.info: IndexedDB টিউটোরিয়াল' }, source: 'JavaScript.info', type: 'article', url: 'https://javascript.info/indexeddb' },
      { title: { en: 'YouTube: IndexedDB Offline Storage Tutorial', bn: 'YouTube: IndexedDB অফলাইন ডাটাবেস' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+indexeddb+tutorial' },
    ],
  },
  'input-sensor-hardware': {
    extraQuizzes: [
      {
        question: { en: 'Which global object provides browser GPS geolocation (navigator.geolocation)?', bn: 'ব্রাউজারে GPS অবস্থান পড়ার API কোন অবজেক্টের অধীনে থাকে?' },
        options: { en: ['navigator.geolocation', 'window.gps', 'document.locationPin', 'math.coords'], bn: ['navigator.geolocation', 'window.gps', 'document.locationPin', 'math.coords'], },
        correctIndex: 0,
        explanation: { en: 'navigator.geolocation.getCurrentPosition requests coordinates after explicit user consent.', bn: 'ব্যবহারকারীর অনুমতি সাপেক্ষে navigator.geolocation থেকে অবস্থান পাওয়া যায়।' },
      },
      {
        question: { en: 'On modern web browsers, why do hardware/sensor APIs (camera, mic, GPS) require HTTPS?', bn: 'আধুনিক ব্রাউজারে ক্যামেরা, মাইক বা GPS ব্যবহারের জন্য HTTPS জরুরি কেন?' },
        options: {
          en: ['Browsers restrict sensitive sensors to Secure Contexts (HTTPS / localhost) to protect privacy', 'HTTPS runs JS 100x faster', 'HTTP cannot transmit integers', 'CSS requires TLS'],
          bn: ['ব্যবহারকারীর গোপনীয়তা রক্ষায় সেন্সর কেবল নিরাপদ HTTPS বা localhost পরিবেশেই অনুমোদিত', 'HTTPS কোড দ্রুত চালায়', 'HTTP সংখ্যা পাঠাতে পারে না', 'CSS-এর জন্য লাগে'],
        },
        correctIndex: 0,
        explanation: { en: 'Secure contexts ensure attackers cannot eavesdrop on or hijack permission prompts.', bn: 'নিরাপদ HTTPS সংযোগ ছাড়া সংবেদনশীল হার্ডওয়্যার সেন্সর চালু হয় না।' },
      },
      {
        question: { en: 'What should your app do if the user clicks "Deny" on the camera or location permission prompt?', bn: 'ইউজার ক্যামেরা বা লোকেশন পারমিশন "Deny" করলে অ্যাপের কী করা উচিত?' },
        options: {
          en: ['Handle the rejection gracefully, inform the user, and offer manual input fallback', 'Keep reloading in a loop', 'Crash with unhandled Promise error', 'Hide the entire UI'],
          bn: ['ক্র্যাশ না করে স্পষ্ট বার্তা দেওয়া এবং ম্যানুয়ালি তথ্য দেওয়ার বিকল্প রাখা', 'বারবার পেজ রিলোড করা', 'অ্যাপ ক্র্যাশ করানো', 'UI লুকানো'],
        },
        correctIndex: 0,
        explanation: { en: 'Users have full control over permissions; graceful fallbacks keep your app usable.', bn: 'পারমিশন না দিলেও অ্যাপ যেন চালু থাকে তার জন্য বিকল্প পথ রাখা জরুরি।' },
      },
      {
        question: { en: 'How do you read a barcode scanner or physical USB keyboard in web JavaScript?', bn: 'ওয়েব JavaScript-এ বাহ্যিক USB কিবোর্ড বা বারকোড স্ক্যানার ইনপুট কীভাবে পাওয়া যায়?' },
        options: {
          en: ['Through standard keydown/input DOM events, or specialized WebHID/WebUSB when raw packets are needed', 'Only via SQL', 'Through <canvas> pixels', 'It is impossible'],
          bn: ['সাধারণ keydown/input ইভেন্ট দিয়ে, অথবা বিশেষ ডিভাইসের জন্য WebHID/WebUSB API দিয়ে', 'শুধু SQL দিয়ে', 'Canvas দিয়ে', 'অসম্ভব'],
        },
        correctIndex: 0,
        explanation: { en: 'Most scanners emulate keyboard events, while custom hardware uses WebUSB/WebSerial/WebBluetooth.', bn: 'সাধারণ স্ক্যানার কিবোর্ডের মতো কাজ করে এবং বিশেষ হার্ডওয়্যার WebUSB/WebBluetooth ব্যবহার করে।' },
      },
      {
        question: { en: 'How can you safely detect whether Geolocation exists before calling it?', bn: 'কল করার আগে ব্রাউজারে Geolocation সাপোর্ট আছে কিনা কীভাবে নিরাপদে যাচাই করবেন?' },
        options: {
          en: ['if ("geolocation" in navigator)', 'if (navigator.geolocation() === true)', 'if (typeof HTML)', 'try { GPS() }'],
          bn: ['if ("geolocation" in navigator)', 'if (navigator.geolocation() === true)', 'if (typeof HTML)', 'try { GPS() }'],
        },
        correctIndex: 0,
        explanation: { en: 'Feature detection ("geolocation" in navigator) prevents TypeErrors on unsupported environments.', bn: 'Feature detection ব্যবহার করে পুরনো বা অ-সমর্থিত পরিবেশে ক্র্যাশ ঠেকানো যায়।' },
      },
    ],
    codeExams: [
      {
        id: 'input-sensor-hardware-exam-1',
        title: { en: 'Exam 1: Normalize GPS Coordinate Reading', bn: 'পরীক্ষা ১: GPS স্থানাঙ্ক যাচাই ও স্বাভাবিকীকরণ' },
        prompt: {
          en: 'Given `reading` ({ latitude, longitude, accuracy }), set `result` to `null` if latitude is outside [-90, 90] or longitude outside [-180, 180], else `{ lat, lng, accurate: accuracy <= 50 }` rounded to 4 decimals.',
          bn: '`reading` থেকে অক্ষাংশ [-90,90] ও দ্রাঘিমাংশ [-180,180] বৈধ হলে ৪ দশমিক স্থানে গোল করে `{ lat, lng, accurate: accuracy <= 50 }` অবজেক্টটি `result`-এ রাখুন, নাহলে `null`।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { reading: { latitude: 23.810331, longitude: 90.412518, accuracy: 20 } },
        starterCode: `// Available: reading\nlet result;\n`,
        hint: { en: 'Check bounds first; then result = { lat: Number(reading.latitude.toFixed(4)), lng: Number(reading.longitude.toFixed(4)), accurate: reading.accuracy <= 50 };', bn: 'সীমা যাচাই করে Number(val.toFixed(4)) দিয়ে result সেট করুন।' },
        visibleTests: [
          { id: 't1', vars: { reading: { latitude: 23.810331, longitude: 90.412518, accuracy: 20 } }, expected: { lat: 23.8103, lng: 90.4125, accurate: true } },
          { id: 't2', vars: { reading: { latitude: 120, longitude: 90, accuracy: 10 } }, expected: null },
        ],
        hiddenTests: [{ id: 't3', vars: { reading: { latitude: 0, longitude: 0, accuracy: 100 } }, expected: { lat: 0, lng: 0, accurate: false } }],
      },
      {
        id: 'input-sensor-hardware-exam-2',
        title: { en: 'Exam 2: Sensor Permission Capability Matrix', bn: 'পরীক্ষা ২: সেন্সর ও পারমিশন স্ট্যাটাস চেকার' },
        prompt: {
          en: 'Given `env` ({ secureContext, hasGeo, geoPermission }), store "ready" if `secureContext && hasGeo && geoPermission === "granted"`, "prompt" if `secureContext && hasGeo && geoPermission === "prompt"`, else "unavailable" in `result`.',
          bn: '`env` অনুযায়ী "ready", "prompt" বা "unavailable" মানটি `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { env: { secureContext: true, hasGeo: true, geoPermission: 'granted' } },
        starterCode: `// Available: env\nlet result = 'unavailable';\n`,
        hint: { en: 'if (env?.secureContext && env?.hasGeo) { if (env.geoPermission === "granted") result = "ready"; else if (env.geoPermission === "prompt") result = "prompt"; }', bn: 'secureContext ও hasGeo সত্য হলে permission অনুযায়ী "ready" বা "prompt" সেট করুন।' },
        visibleTests: [
          { id: 't1', vars: { env: { secureContext: true, hasGeo: true, geoPermission: 'granted' } }, expected: 'ready' },
          { id: 't2', vars: { env: { secureContext: false, hasGeo: true, geoPermission: 'granted' } }, expected: 'unavailable' },
        ],
        hiddenTests: [{ id: 't3', vars: { env: { secureContext: true, hasGeo: true, geoPermission: 'prompt' } }, expected: 'prompt' }],
      },
    ],
    resources: [
      { title: { en: 'MDN: Geolocation API', bn: 'MDN: Geolocation API গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API' },
      { title: { en: 'MDN: Permissions API', bn: 'MDN: ব্রাউজার পারমিশন API' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Permissions_API' },
      { title: { en: 'YouTube: Browser Geolocation & Sensor APIs', bn: 'YouTube: জাভাস্ক্রিপ্টে লোকেশন ও সেন্সর API' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+geolocation+sensor+api+tutorial' },
    ],
  },
  'input-network-api': {
    extraQuizzes: [
      {
        question: { en: 'Why must you check response.ok after await fetch(url) before calling response.json()?', bn: 'await fetch(url)-এর পর response.json()-এর আগে response.ok চেক করা জরুরি কেন?' },
        options: {
          en: ['fetch() only rejects on network failure — HTTP 404 or 500 still resolves with response.ok === false', 'response.ok converts XML to JSON', '404 automatically throws in fetch', 'It speeds up Wi-Fi'],
          bn: ['fetch() কেবল নেটওয়ার্ক বিচ্ছিন্ন হলে reject করে; 404 বা 500 এলেও promise resolve হয় (response.ok = false)', 'XML কে JSON করে', '404 নিজেই throw করে', 'Wi-Fi দ্রুত করে'],
        },
        correctIndex: 0,
        explanation: { en: 'Always check if (!response.ok) throw new Error(...) so HTTP error status codes are handled explicitly.', bn: 'HTTP 404 বা 500 এরর ধরতে অবশ্যই if (!response.ok) চেক করতে হয়।' },
      },
      {
        question: { en: 'What does await response.json() actually do?', bn: 'await response.json() আসলে কী কাজ করে?' },
        options: {
          en: ['Reads the HTTP response body stream and parses its JSON text into a JavaScript value', 'Uploads data to GitHub', 'Encrypts the URL', 'Draws an HTML table'],
          bn: ['রেসপন্স বডি পড়ে JSON টেক্সটকে JavaScript অবজেক্ট বা অ্যারেতে রূপান্তর করে', 'GitHub-এ আপলোড করে', 'URL এনক্রিপ্ট করে', 'টেবিল আঁকে'],
        },
        correctIndex: 0,
        explanation: { en: 'response.json() itself returns a Promise because the body stream arrives in chunks.', bn: 'বডি স্ট্রিম ধাপে ধাপে আসে বলে response.json() একটি Promise রিটার্ন করে।' },
      },
      {
        question: { en: 'Which HTTP method is used by fetch(url) by default when no options object is passed?', bn: 'কোনো অপশন না দিলে fetch(url) ডিফল্টভাবে কোন HTTP মেথড ব্যবহার করে?' },
        options: { en: ['GET', 'POST', 'PUT', 'DELETE'], bn: ['GET', 'POST', 'PUT', 'DELETE'], },
        correctIndex: 0,
        explanation: { en: 'fetch(url) defaults to a GET request for retrieving resources.', bn: 'কোনো পদ্ধতি উল্লেখ না করলে fetch ডিফল্ট GET রিকোয়েস্ট পাঠায়।' },
      },
      {
        question: { en: 'What happens to a fetch request if the user goes offline?', bn: 'ইন্টারনেট সংযোগ বিচ্ছিন্ন থাকলে fetch(url) কী করে?' },
        options: {
          en: ['It rejects with a TypeError (network failure), which try/catch can handle cleanly', 'It freezes JavaScript forever', 'It returns HTTP 200', 'It clears IndexedDB'],
          bn: ['নেটওয়ার্ক ত্রুটির কারণে TypeError দিয়ে reject করে, যা try/catch দিয়ে ধরা যায়', 'JS থেমে যায়', '200 রিটার্ন করে', 'IndexedDB মুছে দেয়'],
        },
        correctIndex: 0,
        explanation: { en: 'Local-first apps catch network errors so offline features keep working undisturbed.', bn: 'অফলাইন-ফার্স্ট অ্যাপে try/catch দিয়ে নেটওয়ার্ক এরর হ্যান্ডেল করে লোকাল ডাটা নিরাপদ রাখা হয়।' },
      },
      {
        question: { en: 'How can you safely cancel a slow fetch request after a timeout?', bn: 'ধীরগতির fetch রিকোয়েস্ট নির্দিষ্ট সময় পর বাতিল করার আধুনিক উপায় কী?' },
        options: { en: ['Pass an AbortController signal (or AbortSignal.timeout(ms))', 'Close the entire OS', 'Delete fetch', 'Use var'], bn: ['AbortController-এর signal (বা AbortSignal.timeout) ব্যবহার করা', 'OS বন্ধ করা', 'fetch মুছে ফেলা', 'var ব্যবহার করা'], },
        correctIndex: 0,
        explanation: { en: 'AbortController cleanly cancels pending HTTP requests when timeouts fire or views unmount.', bn: 'AbortController দিয়ে অপ্রয়োজনীয় বা ধীর নেটওয়ার্ক রিকোয়েস্ট নিরাপদে বাতিল করা যায়।' },
      },
    ],
    codeExams: [
      {
        id: 'input-network-api-exam-1',
        title: { en: 'Exam 1: Normalize GitHub Repo API Response', bn: 'পরীক্ষা ১: API রেসপন্স ডেটা স্বাভাবিকীকরণ' },
        prompt: {
          en: 'Given a GitHub API `repo` object, set `result` to `null` if `repo.archived === true`, otherwise `{ id: repo.id, fullName: repo.full_name, isPrivate: Boolean(repo.private), defaultBranch: repo.default_branch || "main" }`.',
          bn: 'GitHub API-র `repo` অবজেক্ট আর্কাইভড হলে `result = null`, নাহলে `{ id, fullName, isPrivate, defaultBranch }` ফরম্যাটে সাজিয়ে `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { repo: { id: 1, full_name: 'u/js-quest', private: false, archived: false, default_branch: 'main' } },
        starterCode: `// Available: repo\nlet result;\n`,
        hint: { en: 'if (repo.archived) result = null; else result = { id: repo.id, fullName: repo.full_name, isPrivate: Boolean(repo.private), defaultBranch: repo.default_branch || "main" };', bn: 'archived সত্য হলে null, নাহলে নির্দিষ্ট ফিল্ডগুলো নিয়ে result তৈরি করুন।' },
        visibleTests: [
          { id: 't1', vars: { repo: { id: 1, full_name: 'u/js-quest', private: false, archived: false, default_branch: 'main' } }, expected: { id: 1, fullName: 'u/js-quest', isPrivate: false, defaultBranch: 'main' } },
          { id: 't2', vars: { repo: { id: 2, full_name: 'u/old', private: true, archived: true } }, expected: null },
        ],
        hiddenTests: [{ id: 't3', vars: { repo: { id: 3, full_name: 'u/demo', private: false } }, expected: { id: 3, fullName: 'u/demo', isPrivate: false, defaultBranch: 'main' } }],
      },
      {
        id: 'input-network-api-exam-2',
        title: { en: 'Exam 2: Classify HTTP Response Status', bn: 'পরীক্ষা ২: HTTP স্ট্যাটাস হ্যান্ডলার' },
        prompt: {
          en: 'Given `status`, store "ok" (200-299), "auth" (401 or 403), "rate_limit" (429), "not_found" (404), or "error" otherwise in `result`.',
          bn: '`status` কোড ২০০-২৯৯ হলে "ok", ৪০১/৪০৩ হলে "auth", ৪২৯ হলে "rate_limit", ৪০৪ হলে "not_found" এবং বাকি ক্ষেত্রে "error" মানটি `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { status: 201 },
        starterCode: `// Available: status\nlet result;\n`,
        hint: { en: 'Use if/else checks for ranges (status >= 200 && status < 300) and status codes.', bn: 'status >= 200 && status < 300 হলে "ok", 401/403 হলে "auth" সেট করুন।' },
        visibleTests: [
          { id: 't1', vars: { status: 201 }, expected: 'ok' },
          { id: 't2', vars: { status: 401 }, expected: 'auth' },
          { id: 't3', vars: { status: 429 }, expected: 'rate_limit' },
        ],
        hiddenTests: [
          { id: 't4', vars: { status: 404 }, expected: 'not_found' },
          { id: 't5', vars: { status: 500 }, expected: 'error' },
        ],
      },
    ],
    resources: [
      { title: { en: 'MDN: Using the Fetch API', bn: 'MDN: Fetch API ব্যবহার গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch' },
      { title: { en: 'JavaScript.info: Fetch & Network', bn: 'JavaScript.info: Fetch নেটওয়ার্ক রিকোয়েস্ট' }, source: 'JavaScript.info', type: 'article', url: 'https://javascript.info/fetch' },
      { title: { en: 'YouTube: Async/Await Fetch API Crash Course', bn: 'YouTube: Async/Await দিয়ে Fetch API' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+fetch+api+async+await+error+handling' },
    ],
  },
  'output-console': {
    extraQuizzes: [
      {
        question: { en: 'Can console.log accept multiple comma-separated arguments at once?', bn: 'console.log কি কমা দিয়ে একসাথে একাধিক মান আর্গুমেন্ট হিসেবে নিতে পারে?' },
        options: { en: ['Yes, it prints each argument separated by a space', 'No, only 1 argument is allowed', 'Only strings allowed', 'Second argument becomes a color'], bn: ['হ্যাঁ, সবগুলো মান মাঝখানে স্পেস দিয়ে পরপর প্রিন্ট করে', 'না, শুধু ১টি নেয়', 'শুধু স্ট্রিং নেয়', 'দ্বিতীয়টি রং হয়'], },
        correctIndex: 0,
        explanation: { en: 'Passing ("Score:", score, "Rank:", rank) prints multiple labeled values cleanly.', bn: 'কমা দিয়ে লেবেল ও মান একসাথে প্রিন্ট করা খুব সুবিধাজনক।' },
      },
      {
        question: { en: 'Which console method prints a subtle warning badge instead of a red fatal error?', bn: 'লাল এররের বদলে হলুদ সতর্কবার্তা দেখাতে কোন console মেথড ব্যবহার করা হয়?' },
        options: { en: ['console.warn()', 'console.alert()', 'console.yellow()', 'console.stop()'], bn: ['console.warn()', 'console.alert()', 'console.yellow()', 'console.stop()'], },
        correctIndex: 0,
        explanation: { en: 'console.warn signals non-fatal warnings in both browser DevTools and our sandbox console.', bn: 'গুরুতর ক্র্যাশ নয় এমন সতর্কতার জন্য console.warn ব্যবহৃত হয়।' },
      },
      {
        question: { en: 'What does console.log return when evaluated as an expression?', bn: 'console.log() কলটি নিজে কী মান রিটার্ন করে?' },
        options: { en: ['undefined', 'true', 'The printed string', '0'], bn: ['undefined', 'true', 'প্রিন্ট করা স্ট্রিং', '0'], },
        correctIndex: 0,
        explanation: { en: 'console.log produces a side effect on the console stream and returns undefined.', bn: 'console.log কনসোলে দেখায় কিন্তু ফাংশন হিসেবে undefined রিটার্ন করে।' },
      },
      {
        question: { en: 'Which console methods help group related output lines cleanly?', bn: 'সংশ্লিষ্ট একাধিক কনসোল লগ একসাথে গুছিয়ে রাখতে কোন মেথড ব্যবহৃত হয়?' },
        options: { en: ['console.group() and console.groupEnd()', 'console.zip() and console.unzip()', 'console.merge()', 'console.fold()'], bn: ['console.group() ও console.groupEnd()', 'console.zip()', 'console.merge()', 'console.fold()'], },
        correctIndex: 0,
        explanation: { en: 'console.group indents nested log output under a collapsible header.', bn: 'console.group দিয়ে সম্পর্কিত লগগুলো গ্রুপ করে রাখা যায়।' },
      },
      {
        question: { en: 'How do browser DevTools display console.log({ a: 1, b: 2 }) differently from concatenation "obj=" + obj?', bn: '"obj=" + obj বনাম console.log("obj=", obj)-এর পার্থক্য কী?' },
        options: {
          en: ['Passing obj as a separate argument keeps it inspectable instead of turning it into "[object Object]"', 'Both turn into "[object Object]"', '+ is always better', 'Comma deletes properties'],
          bn: ['কমা দিয়ে আলাদা পাঠালে "[object Object]" না হয়ে অবজেক্টটি খুলে দেখা যায়', 'দুটোই টেক্সট হয়', '+ ভালো', 'কমা কী মুছে দেয়'],
        },
        correctIndex: 0,
        explanation: { en: 'String concatenation coerces objects to "[object Object]".', bn: 'স্ট্রিংয়ের সাথে + করলে অবজেক্ট "[object Object]" হয়ে যায়।' },
      },
    ],
    codeExams: [
      {
        id: 'output-console-exam-1',
        title: { en: 'Exam 1: Structured Log Line Output', bn: 'পরীক্ষা ১: স্ট্রাকচার্ড লগ প্রিন্ট করা' },
        prompt: {
          en: 'You are given `level`, `tag`, and `message`. Print "[LEVEL] tag: message" using `console.log(...)` with uppercase `level` and trimmed `tag` and `message`.',
          bn: '`level`, `tag` ও `message` ব্যবহার করে `console.log(...)` দিয়ে `[LEVEL] tag: message` ফরম্যাটে প্রিন্ট করুন।',
        },
        mode: 'script',
        outputMode: 'logs',
        sampleVars: { level: 'warn', tag: ' Auth ', message: ' Token expiring soon ' },
        starterCode: `// Available: level, tag, message\n// Use console.log(...) to print the formatted line\n`,
        hint: { en: 'console.log(`[${level.trim().toUpperCase()}] ${tag.trim()}: ${message.trim()}`);', bn: 'console.log(`[${level.trim().toUpperCase()}] ${tag.trim()}: ${message.trim()}`); লিখুন।' },
        visibleTests: [{ id: 't1', vars: { level: 'warn', tag: ' Auth ', message: ' Token expiring soon ' }, expected: '[WARN] Auth: Token expiring soon' }],
        hiddenTests: [{ id: 't2', vars: { level: 'info', tag: 'Sync', message: 'Done' }, expected: '[INFO] Sync: Done' }],
      },
      {
        id: 'output-console-exam-2',
        title: { en: 'Exam 2: Labeled Key-Value Console Line', bn: 'পরীক্ষা ২: লেবেলযুক্ত কনসোল লাইন প্রিন্ট' },
        prompt: {
          en: 'You are given `key` and `value`. Print "<key> => <value>" using `console.log(...)`.',
          bn: '`key` ও `value` দিয়ে `console.log(...)` ব্যবহার করে `<key> => <value>` প্রিন্ট করুন।',
        },
        mode: 'script',
        outputMode: 'logs',
        sampleVars: { key: 'score', value: 90 },
        starterCode: `// Available: key, value\n// Use console.log(...)\n`,
        hint: { en: 'console.log(`${key} => ${value}`);', bn: 'console.log(`${key} => ${value}`); লিখুন।' },
        visibleTests: [{ id: 't1', vars: { key: 'score', value: 90 }, expected: 'score => 90' }],
        hiddenTests: [{ id: 't2', vars: { key: 'rank', value: 1 }, expected: 'rank => 1' }],
      },
    ],
    resources: [
      { title: { en: 'MDN: console.log()', bn: 'MDN: console.log() গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/API/console/log_static' },
      { title: { en: 'MDN: console styling & output', bn: 'MDN: Console আউটপুট' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/API/console#outputting_text_to_the_console' },
      { title: { en: 'YouTube: JavaScript Console Output Tricks', bn: 'YouTube: JavaScript কনসোল আউটপুট কৌশল' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+console+methods+tutorial' },
    ],
  },
  'output-string-formatting': {
    extraQuizzes: [
      {
        question: { en: 'Which quotes create a template literal supporting ${expression} interpolation?', bn: '${expression} ব্যবহারের জন্য টেমপ্লেট লিটারেলে কোন চিহ্ন ব্যবহার করা হয়?' },
        options: { en: ['Backticks (` `)', 'Single quotes (\' \')', 'Double quotes (" ")', 'Slash (/ /)'], bn: ['ব্যাকটিক (` `)', 'সিঙ্গেল কোট', 'ডাবল কোট', 'স্ল্যাশ'], },
        correctIndex: 0,
        explanation: { en: 'Only backticks support embedded ${...} expressions and multi-line strings.', bn: 'কেবলমাত্র ব্যাকটিক (` `) ব্যবহার করলে সরাসরি ভেরিয়েবল ও একাধিক লাইনের স্ট্রিং লেখা যায়।' },
      },
      {
        question: { en: 'What does "7".padStart(3, "0") return?', bn: '"7".padStart(3, "0")-এর আউটপুট কী হবে?' },
        options: { en: ['"007"', '"700"', '"07"', '7'], bn: ['"007"', '"700"', '"07"', '7'], },
        correctIndex: 0,
        explanation: { en: 'padStart adds padding characters on the left until the target length (3) is reached.', bn: 'padStart বাম দিকে অক্ষর যোগ করে মোট দৈর্ঘ্য ৩ বানিয়ে দেয় ("007")।' },
      },
      {
        question: { en: 'What type does (12.345).toFixed(2) return?', bn: '(12.345).toFixed(2) কী টাইপের মান রিটার্ন করে?' },
        options: { en: ['string ("12.35")', 'number (12.35)', 'boolean', 'Array'], bn: ['string ("12.35")', 'number', 'boolean', 'Array'], },
        correctIndex: 0,
        explanation: { en: '.toFixed() formats for display as a string; wrap with Number(...) if more math is needed.', bn: '.toFixed() ফলাফল স্ট্রিং হিসেবে দেয়, তাই পরের হিসাবের জন্য Number()-এ রূপান্তর করতে হয়।' },
      },
      {
        question: { en: 'What built-in object formats currency and localized numbers cleanly without manual regex?', bn: 'কমা, মুদ্রা ও দেশভিত্তিক সংখ্যা ফরম্যাট করার জন্য কোন বিল্ট-ইন API সবচেয়ে ভালো?' },
        options: { en: ['Intl.NumberFormat', 'Math.currency', 'JSON.formatNumber', 'Date.currency'], bn: ['Intl.NumberFormat', 'Math.currency', 'JSON.formatNumber', 'Date.currency'], },
        correctIndex: 0,
        explanation: { en: 'new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(1250) handles grouping and symbols cleanly.', bn: 'আন্তর্জাতিক মানের মুদ্রা ও কমা ফরম্যাটিংয়ের জন্য Intl.NumberFormat সেরা।' },
      },
      {
        question: { en: 'How do you format a JavaScript date cleanly for different locales?', bn: 'বিভিন্ন ভাষা বা দেশের উপযোগী করে তারিখ ও সময় ফরম্যাট করতে কোনটি ব্যবহৃত হয়?' },
        options: { en: ['Intl.DateTimeFormat or date.toLocaleDateString()', 'Number.toFixed()', 'String.padEnd()', 'Math.floor()'], bn: ['Intl.DateTimeFormat বা date.toLocaleDateString()', 'Number.toFixed()', 'String.padEnd()', 'Math.floor()'], },
        correctIndex: 0,
        explanation: { en: 'Intl.DateTimeFormat respects local calendar, month names, and punctuation rules.', bn: 'Intl.DateTimeFormat ব্যবহার করলে ব্যবহারকারীর ভাষা ও অঞ্চলের নিয়ম মেনে তারিখ দেখানো যায়।' },
      },
    ],
    codeExams: [
      {
        id: 'output-string-formatting-exam-1',
        title: { en: 'Exam 1: Zero-Padded Digital Clock Time', bn: 'পরীক্ষা ১: ডিজিটাল ঘড়ির সময় ফরম্যাটিং' },
        prompt: {
          en: 'Given `hours`, `minutes`, and `seconds`, format them as "HH:MM:SS" with each number zero-padded to 2 digits using `.padStart(2, "0")` and store in `result`.',
          bn: '`hours`, `minutes`, `seconds` প্রতিটি অংশকে `padStart(2, "0")` দিয়ে ২ অঙ্কে সাজিয়ে `"HH:MM:SS"` স্ট্রিংটি `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { hours: 9, minutes: 5, seconds: 2 },
        starterCode: `// Available: hours, minutes, seconds\nlet result;\n`,
        hint: { en: 'const hh = String(hours).padStart(2, "0"); const mm = String(minutes).padStart(2, "0"); const ss = String(seconds).padStart(2, "0"); result = `${hh}:${mm}:${ss}`;', bn: 'String(n).padStart(2, "0") ব্যবহার করে কোলন দিয়ে যুক্ত করে result-এ রাখুন।' },
        visibleTests: [
          { id: 't1', vars: { hours: 9, minutes: 5, seconds: 2 }, expected: '09:05:02' },
          { id: 't2', vars: { hours: 14, minutes: 30, seconds: 59 }, expected: '14:30:59' },
        ],
        hiddenTests: [{ id: 't3', vars: { hours: 0, minutes: 0, seconds: 7 }, expected: '00:00:07' }],
      },
      {
        id: 'output-string-formatting-exam-2',
        title: { en: 'Exam 2: Receipt Line Formatter', bn: 'পরীক্ষা ২: রশিদ লাইন ফরম্যাটার' },
        prompt: {
          en: 'Given `name`, `qty`, and `unitPrice`, store "<name> x<qty> = $<total>" in `result` with total formatted to 2 decimals using `.toFixed(2)`.',
          bn: '`name`, `qty` ও `unitPrice` থেকে `<name> x<qty> = $<total>` (২ দশমিক স্থান পর্যন্ত) তৈরি করে `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { name: 'Book', qty: 2, unitPrice: 12.5 },
        starterCode: `// Available: name, qty, unitPrice\nlet result;\n`,
        hint: { en: 'const total = (qty * unitPrice).toFixed(2); result = `${name} x${qty} = $${total}`;', bn: 'total = (qty * unitPrice).toFixed(2) বের করে টেমপ্লেট লিটারেলে বসিয়ে result-এ রাখুন।' },
        visibleTests: [{ id: 't1', vars: { name: 'Book', qty: 2, unitPrice: 12.5 }, expected: 'Book x2 = $25.00' }],
        hiddenTests: [{ id: 't2', vars: { name: 'Pen', qty: 3, unitPrice: 1.2 }, expected: 'Pen x3 = $3.60' }],
      },
    ],
    resources: [
      { title: { en: 'MDN: Template literals', bn: 'MDN: Template literals গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals' },
      { title: { en: 'MDN: Intl.NumberFormat', bn: 'MDN: Intl.NumberFormat ফরম্যাটিং' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat' },
      { title: { en: 'YouTube: String Formatting & Template Literals', bn: 'YouTube: JS স্ট্রিং ফরম্যাটিং ও টেমপ্লেট' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+template+literals+string+formatting' },
    ],
  },
  'output-file': {
    extraQuizzes: [
      {
        question: { en: 'What are the two steps a web app takes to trigger downloading generated JSON in a browser?', bn: 'ব্রাউজারে তৈরি করা JSON ফাইল ডাউনলোড করানোর দুটি প্রধান ধাপ কী?' },
        options: {
          en: ['Wrap text in a Blob, create a URL with URL.createObjectURL, and click a temporary <a download> link', 'Call fs.writeFileSync directly', 'Send it to console.warn', 'Save to CSS'],
          bn: ['টেক্সট দিয়ে Blob তৈরি করে URL.createObjectURL এবং অস্থায়ী <a download> লিংকে ক্লিক করানো', 'সরাসরি fs.writeFileSync কল', 'console.warn', 'CSS-এ রাখা'],
        },
        correctIndex: 0,
        explanation: { en: 'That is exactly how JS Quest generates downloadable JSON backups offline.', bn: 'এই পদ্ধতিতেই JS Quest অফলাইনে JSON ব্যাকআপ ডাউনলোড দেয়।' },
      },
      {
        question: { en: 'What does passing (data, null, 2) to JSON.stringify produce?', bn: 'JSON.stringify(data, null, 2) কী ধরনের আউটপুট তৈরি করে?' },
        options: {
          en: ['Pretty-printed JSON indented with 2 spaces per level', 'Minified single-line JSON', 'CSV commas', 'XML tags'],
          bn: ['প্রতি ধাপে ২ স্পেস ইন্ডেন্টেশনসহ সুন্দর পঠনযোগ্য JSON', 'এক লাইনের JSON', 'CSV', 'XML'],
        },
        correctIndex: 0,
        explanation: { en: '2-space indentation keeps backup and GitHub sync files easy for humans to inspect.', bn: '২ স্পেস ইন্ডেন্টেশন দিলে ব্যাকআপ ও GitHub-এর ফাইলগুলো মানুষের জন্য পড়তে সুবিধা হয়।' },
      },
      {
        question: { en: 'Why should URL.revokeObjectURL(url) be called after triggering a Blob download?', bn: 'Blob ডাউনলোড শুরু হওয়ার পর URL.revokeObjectURL(url) কল করা হয় কেন?' },
        options: {
          en: ['To free memory held by the temporary in-memory object URL', 'To cancel the user download immediately', 'To delete browser history', 'To clear localStorage'],
          bn: ['মেমোরিতে তৈরি অস্থায়ী Blob URL-এর মেমোরি মুক্ত করতে', 'ডাউনলোড বাতিল করতে', 'হিস্ট্রি মুছতে', 'localStorage মুছতে'],
        },
        correctIndex: 0,
        explanation: { en: 'Revoking Blob URLs prevents slow memory leaks during repeated exports.', bn: 'কাজ শেষে URL রিলিজ করলে মেমোরি লিক হয় না।' },
      },
      {
        question: { en: 'In Node.js, which fs/promises function writes text to disk?', bn: 'Node.js-এ ডিস্কে ফাইল লেখার জন্য কোন ফাংশন ব্যবহৃত হয়?' },
        options: { en: ['await writeFile(path, content, "utf8")', 'window.save()', 'console.export()', 'document.download()'], bn: ['await writeFile(path, content, "utf8")', 'window.save()', 'console.export()', 'document.download()'], },
        correctIndex: 0,
        explanation: { en: 'writeFile writes strings or buffers asynchronously without blocking the event loop.', bn: 'writeFile ইভেন্ট লুপ না থামিয়েই ডিস্কে ফাইল লিখে দেয়।' },
      },
      {
        question: { en: 'What special escaping is needed when outputting text containing commas or quotes into a CSV cell?', bn: 'CSV ফাইলের কোনো সেলে কমা বা ডাবল-কোট থাকলে কী করতে হয়?' },
        options: {
          en: ['Wrap the cell in double quotes "..." and double any inner quotes ""', 'Delete the row', 'Replace commas with numbers', 'Leave unquoted'],
          bn: ['সেলটিকে ডাবল-কোট "..." দিয়ে ঘিরে ভেতরের প্রতিটি " কে "" করতে হয়', 'সারি মুছতে হয়', 'সংখ্যা বসাতে হয়', 'কিছুই না'],
        },
        correctIndex: 0,
        explanation: { en: 'Proper CSV escaping ensures spreadsheets split columns accurately.', bn: 'সঠিকভাবে কোট এস্কেপ করলে Excel বা Google Sheets-এ কলাম ভেঙে যায় না।' },
      },
    ],
    codeExams: [
      {
        id: 'output-file-exam-1',
        title: { en: 'Exam 1: Format Simple CSV Row', bn: 'পরীক্ষা ১: সাধারণ CSV লাইন তৈরি' },
        prompt: {
          en: 'Given an array `cells`, join its values with commas (",") for a CSV export line and store the string in `result`.',
          bn: '`cells` অ্যারের মানগুলো কমা (",") দিয়ে যুক্ত করে CSV লাইন হিসেবে `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { cells: ['Name', 'Score', 'Rank'] },
        starterCode: `// Available: cells\nlet result;\n`,
        hint: { en: 'result = cells.join(",");', bn: 'result = cells.join(","); লিখুন।' },
        visibleTests: [{ id: 't1', vars: { cells: ['Name', 'Score', 'Rank'] }, expected: 'Name,Score,Rank' }],
        hiddenTests: [{ id: 't2', vars: { cells: ['Ali', 95] }, expected: 'Ali,95' }],
      },
      {
        id: 'output-file-exam-2',
        title: { en: 'Exam 2: Build Versioned JSON Backup Payload', bn: 'পরীক্ষা ২: ভার্সনযুক্ত JSON ব্যাকআপ তৈরি' },
        prompt: {
          en: 'Given `appName` and `data`, store pretty-printed JSON (2-space indent) of `{ app: appName, schema: 1, itemCount: data.length, items: data }` in `result`.',
          bn: '`appName` ও `data` থেকে ২-স্পেস ইন্ডেন্টেড JSON ব্যাকআপ স্ট্রিং তৈরি করে `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { appName: 'JS Quest', data: ['a'] },
        starterCode: `// Available: appName, data\nlet result;\n`,
        hint: { en: 'result = JSON.stringify({ app: appName, schema: 1, itemCount: data.length, items: data }, null, 2);', bn: 'JSON.stringify({ app: appName, schema: 1, itemCount: data.length, items: data }, null, 2) লিখে result-এ রাখুন।' },
        visibleTests: [{ id: 't1', vars: { appName: 'JS Quest', data: ['a'] }, expected: '{\n  "app": "JS Quest",\n  "schema": 1,\n  "itemCount": 1,\n  "items": [\n    "a"\n  ]\n}' }],
        hiddenTests: [{ id: 't2', vars: { appName: 'App', data: [] }, expected: '{\n  "app": "App",\n  "schema": 1,\n  "itemCount": 0,\n  "items": []\n}' }],
      },
    ],
    resources: [
      { title: { en: 'MDN: Blob API', bn: 'MDN: Blob ফাইল তৈরি গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Blob' },
      { title: { en: 'MDN: JSON.stringify()', bn: 'MDN: JSON.stringify() ডকুমেন্টেশন' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify' },
      { title: { en: 'YouTube: Download Files Client-Side in JS', bn: 'YouTube: JavaScript-এ ফাইল এক্সপোর্ট ও ডাউনলোড' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+download+json+csv+file+blob' },
    ],
  },
  'output-gui': {
    extraQuizzes: [
      {
        question: { en: 'Why is assigning untrusted user strings to element.innerHTML dangerous?', bn: 'অবিশ্বস্ত ইউজার স্ট্রিং সরাসরি element.innerHTML-এ বসানো বিপজ্জনক কেন?' },
        options: {
          en: ['It enables Cross-Site Scripting (XSS) if the text contains <img onerror=...> or <script>', 'It disables CSS Flexbox', 'It deletes IndexedDB', 'It converts text to uppercase'],
          bn: ['টেক্সটে ক্ষতিকর HTML/স্ক্রিপ্ট থাকলে Cross-Site Scripting (XSS) আক্রমণ ঘটতে পারে', 'Flexbox বন্ধ হয়', 'ডাটাবেস মোছে', 'বড় হাতের অক্ষর হয়'],
        },
        correctIndex: 0,
        explanation: { en: 'Use textContent (or React JSX interpolation) for untrusted user text so tags render safely as plain text.', bn: 'সাধারণ টেক্সট দেখাতে সবসময় textContent ব্যবহার করা নিরাপদ।' },
      },
      {
        question: { en: 'What is the modern CSS-class API on DOM elements to toggle styles cleanly?', bn: 'DOM এলিমেন্টে সহজে CSS ক্লাস যোগ, বাদ বা টগল করার আধুনিক API কোনটি?' },
        options: { en: ['element.classList (add, remove, toggle)', 'element.stylesArray', 'element.paint()', 'element.htmlClass'], bn: ['element.classList', 'element.stylesArray', 'element.paint()', 'element.htmlClass'], },
        correctIndex: 0,
        explanation: { en: 'classList keeps CSS state cleanly separated from inline styles.', bn: 'classList দিয়ে কোড পরিষ্কার রেখে ক্লাস নিয়ন্ত্রণ করা যায়।' },
      },
      {
        question: { en: 'What does aria-live="polite" or role="status" help with in UI output updates?', bn: 'ডায়নামিক UI আপডেটে role="status" বা aria-live="polite" কী কাজে আসে?' },
        options: {
          en: ['Announces status updates (like "Saved" or quiz results) to screen readers cleanly', 'Increases font size', 'Turns dark mode on', 'Reloads the DOM'],
          bn: ['স্ক্রিন রিডার ব্যবহারকারীদের কাছে স্বয়ংক্রিয়ভাবে স্ট্যাটাস বা ফলাফল ঘোষণা করে', 'ফন্ট বড় করে', 'ডার্ক মোড চালু করে', 'রিলোড করে'],
        },
        correctIndex: 0,
        explanation: { en: 'Accessible live regions ensure assistive tools announce feedback when progress changes.', bn: 'অ্যাক্সেসিবল UI তৈরি করতে স্ট্যাটাস ব্যানারে role="status" খুব গুরুত্বপূর্ণ।' },
      },
      {
        question: { en: 'Why is updating 500 DOM nodes via a DocumentFragment or declarative state faster than mutating layout repeatedly in a loop?', bn: 'একটি লুপে বারবার DOM বদলানোর বদলে একসাথে ব্যাচ আপডেট বা স্টেট রেন্ডার ভালো কেন?' },
        options: {
          en: ['Minimizes expensive browser layout reflows and repaints', 'Deletes unused HTML files', 'Compresses JavaScript', 'Turns off GPU'],
          bn: ['ব্রাউজারের ব্যয়বহুল বারবার reflow ও repaint কমায় ফলে UI দ্রুত থাকে', 'HTML মুছে দেয়', 'JS কমপ্রেস করে', 'GPU বন্ধ করে'],
        },
        correctIndex: 0,
        explanation: { en: 'Batching DOM updates prevents layout thrashing.', bn: 'একসাথে DOM আপডেট করলে অযথা বারবার পেজ রি-লেআউট হয় না।' },
      },
      {
        question: { en: 'Why should UI components render clear loading, empty, and error output states?', bn: 'UI-তে লোডিং, খালি (empty) এবং এরর অবস্থা স্পষ্টভাবে দেখানো জরুরি কেন?' },
        options: {
          en: ['So users always understand what happened instead of staring at a blank screen', 'To waste screen height', 'Required by CSS Grid', 'Only for printers'],
          bn: ['ব্যবহারকারী যেন ফাঁকা স্ক্রিন দেখে বিভ্রান্ত না হয়ে সবসময় সঠিক অবস্থা বুঝতে পারেন', 'জায়গা নষ্ট করতে', 'CSS Grid-এর নিয়ম', 'শুধু প্রিন্টারে'],
        },
        correctIndex: 0,
        explanation: { en: 'Explicit feedback states make interfaces trustworthy and easy to recover from errors.', bn: 'পরিষ্কার ফিডব্যাক ব্যবহারকারীর আস্থা বাড়ায়।' },
      },
    ],
    codeExams: [
      {
        id: 'output-gui-exam-1',
        title: { en: 'Exam 1: Escape Untrusted HTML Output', bn: 'পরীক্ষা ১: নিরাপদ HTML টেক্সট এস্কেপার' },
        prompt: {
          en: 'Given `text`, replace &, <, >, ", and \' with &amp;, &lt;, &gt;, &quot;, and &#39; so untrusted input renders safely, and store it in `result`.',
          bn: '`text` স্ট্রিংয়ে &, <, >, ", \' অক্ষরগুলোকে নিরাপদ HTML এন্টিটিতে রূপান্তর করে `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { text: '<script>alert("xss")</script>' },
        starterCode: `// Available: text\nlet result;\n`,
        hint: { en: 'Chain .replace(/&/g, "&amp;") then <, >, ", and \' into result.', bn: 'প্রথমে "&" কে "&amp;" করে তারপর <, >, ", \' রিপ্লেস করে result-এ রাখুন।' },
        visibleTests: [{ id: 't1', vars: { text: '<script>alert("xss")</script>' }, expected: '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;' }],
        hiddenTests: [{ id: 't2', vars: { text: "A & B 'C'" }, expected: 'A &amp; B &#39;C&#39;' }],
      },
      {
        id: 'output-gui-exam-2',
        title: { en: 'Exam 2: Status Banner State Mapper', bn: 'পরীক্ষা ২: UI স্ট্যাটাস ব্যানার স্টেট' },
        prompt: {
          en: 'Given `loading`, `error`, and `items`, store `{ mode: "loading"|"error"|"empty"|"ready", count: items.length, message }` in `result` (messages: "Loading...", error text, "Empty", or "Ready").',
          bn: '`loading`, `error` ও `items` অনুযায়ী `{ mode, count, message }` অবজেক্টটি `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { loading: false, error: null, items: ['a', 'b'] },
        starterCode: `// Available: loading, error, items\nlet result;\n`,
        hint: { en: 'Check loading first, then error, then items.length === 0, then ready.', bn: 'প্রথমে loading, তারপর error, তারপর items.length === 0 ও শেষে ready দিয়ে result সেট করুন।' },
        visibleTests: [
          { id: 't1', vars: { loading: true, error: null, items: [] }, expected: { mode: 'loading', count: 0, message: 'Loading...' } },
          { id: 't2', vars: { loading: false, error: 'Failed', items: [] }, expected: { mode: 'error', count: 0, message: 'Failed' } },
          { id: 't3', vars: { loading: false, error: null, items: ['a', 'b'] }, expected: { mode: 'ready', count: 2, message: 'Ready' } },
        ],
        hiddenTests: [{ id: 't4', vars: { loading: false, error: null, items: [] }, expected: { mode: 'empty', count: 0, message: 'Empty' } }],
      },
    ],
    resources: [
      { title: { en: 'MDN: Node.textContent vs innerHTML', bn: 'MDN: textContent বনাম innerHTML' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent' },
      { title: { en: 'MDN: ARIA live regions', bn: 'MDN: ARIA Live Regions' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions' },
      { title: { en: 'YouTube: Safe DOM Updates & XSS Prevention', bn: 'YouTube: নিরাপদ DOM আউটপুট ও XSS সুরক্ষা' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+textContent+vs+innerHTML+xss' },
    ],
  },
  'output-database': {
    extraQuizzes: [
      {
        question: { en: 'What is "upsert" (e.g., store.put(record) in IndexedDB)?', bn: 'ডাটাবেসে "Upsert" (যেমন IndexedDB-তে store.put) বলতে কী বোঝায়?' },
        options: {
          en: ['Insert a new record if the key does not exist, or update/replace it if the key already exists', 'Always throw error on duplicate keys', 'Delete the database', 'Sort records alphabetically'],
          bn: ['কী আগে না থাকলে নতুন রেকর্ড যোগ করা, আর আগে থেকেই থাকলে আপডেট করা', 'ডুপ্লিকেটে এরর দেওয়া', 'ডাটাবেস মোছা', 'বর্ণানুক্রমে সাজানো'],
        },
        correctIndex: 0,
        explanation: { en: 'put() inserts or updates seamlessly, whereas add() fails if the primary key already exists.', bn: 'put() ব্যবহার করলে রেকর্ড না থাকলে নতুন তৈরি হয় এবং থাকলে হালনাগাদ হয়।' },
      },
      {
        question: { en: 'What does database atomicity mean inside a transaction?', bn: 'ডাটাবেস ট্রানজ্যাকশনে Atomicity বলতে কী বোঝায়?' },
        options: {
          en: ['Either every write in the transaction succeeds together, or none take effect on failure', 'Records shrink to 1 byte', 'Queries run without schemas', 'Only strings are saved'],
          bn: ['ট্রানজ্যাকশনের সব লেখা একসাথে সফল হবে, অথবা কোনো একটি ব্যর্থ হলে পুরোটাই রোলব্যাক হবে', '১ বাইট হয়', 'স্কিমা লাগে না', 'শুধু স্ট্রিং সেভ হয়'],
        },
        correctIndex: 0,
        explanation: { en: 'Transactions prevent half-written corrupt progress states if power drops mid-save.', bn: 'ট্রানজ্যাকশন আংশিক বা ত্রুটিপূর্ণ ডেটা সংরক্ষণ হওয়া থেকে রক্ষা করে।' },
      },
      {
        question: { en: 'Why include updatedAt timestamps and schemaVersion numbers when persisting app records?', bn: 'অ্যাপের রেকর্ড সেভ করার সময় updatedAt ও schemaVersion রাখা জরুরি কেন?' },
        options: {
          en: ['To merge conflicts chronologically and migrate older records safely when the app upgrades', 'Only for decoration', 'IndexedDB refuses records without them', 'To block offline mode'],
          bn: ['সময় অনুযায়ী কনফ্লিক্ট মেলাতে এবং অ্যাপ আপডেট হলে পুরনো ডেটা নিরাপদে মাইগ্রেট করতে', 'শুধু সাজসজ্জার জন্য', 'IndexedDB-র বাধ্যবাধকতা', 'অফলাইন বন্ধ করতে'],
        },
        correctIndex: 0,
        explanation: { en: 'Versioning and timestamps make backup restoration and GitHub sync safe across app updates.', bn: 'ভবিষ্যতে ফিচার বাড়লে পুরনো ব্যাকআপ নিরাপদে রিস্টোর করার জন্য এগুলো অপরিহার্য।' },
      },
      {
        question: { en: 'Why does navigator.storage.persist() matter for local-first IndexedDB apps?', bn: 'লোকাল-ফার্স্ট IndexedDB অ্যাপে navigator.storage.persist() কী কাজে আসে?' },
        options: {
          en: ['Requests the browser not to auto-evict local data under temporary disk pressure', 'Uploads local files to cloud automatically', 'Deletes old attempts', 'Forces light theme'],
          bn: ['ডিভাইসে জায়গা কম হলে ব্রাউজার যেন নিজে থেকে লোকাল ডাটা মুছে না দেয় তা অনুরোধ করে', 'ক্লাউডে পাঠায়', 'পুরনো চেষ্টা মোছে', 'লাইট থিম করে'],
        },
        correctIndex: 0,
        explanation: { en: 'Persistent storage protects long-term learner progress from browser cache eviction.', bn: 'Persistent storage পেলে শিক্ষার্থীর অগ্রগতি সহজে মুছে যাওয়ার ঝুঁকি কমে।' },
      },
      {
        question: { en: 'If a sync or network write fails after saving locally, should local database writes be rolled back?', bn: 'লোকাল ডাটাবেসে সেভ করার পর যদি দূরবর্তী ব্যাকআপ/সিঙ্ক ব্যর্থ হয়, তখন কী করা উচিত?' },
        options: {
          en: ['NEVER delete local data — keep the local device store intact and retry sync later', 'Wipe IndexedDB immediately', 'Log out the learner profile', 'Reset progress to 0'],
          bn: ['কখনোই লোকাল ডেটা মোছা যাবে না — ডিভাইসের তথ্য সুরক্ষিত রেখে পরে আবার সিঙ্ক করার সুযোগ রাখতে হবে', 'IndexedDB মুছে ফেলা', 'প্রোফাইল মোছা', 'অগ্রগতি শূন্য করা'],
        },
        correctIndex: 0,
        explanation: { en: 'Local-first design guarantees the user’s device database is the primary source of truth.', bn: 'লোকাল-ফার্স্ট আর্কিটেকচারে ডিভাইসের ডেটাবেসই সবসময় প্রাথমিক ও নিরাপদ উৎস।' },
      },
    ],
    codeExams: [
      {
        id: 'output-database-exam-1',
        title: { en: 'Exam 1: Prepare Upsert Record Payload', bn: 'পরীক্ষা ১: নিরাপদ Upsert রেকর্ড প্রস্তুত করা' },
        prompt: {
          en: 'Given `existingRecord` (object or null) and `updates`, store `{ ...updates, status: "inserted" }` in `result` if `existingRecord` is null, else `{ ...existingRecord, ...updates, status: "updated" }`.',
          bn: '`existingRecord` null হলে `{ ...updates, status: "inserted" }` এবং আগে থেকে থাকলে `{ ...existingRecord, ...updates, status: "updated" }` অবজেক্টটি `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { existingRecord: { id: '1', v: 'a' }, updates: { v: 'b' } },
        starterCode: `// Available: existingRecord, updates\nlet result;\n`,
        hint: { en: 'result = existingRecord ? { ...existingRecord, ...updates, status: "updated" } : { ...updates, status: "inserted" };', bn: 'existingRecord থাকলে "updated", নাহলে "inserted" স্ট্যাটাসসহ অবজেক্ট result-এ রাখুন।' },
        visibleTests: [
          { id: 't1', vars: { existingRecord: { id: '1', v: 'a' }, updates: { v: 'b' } }, expected: { id: '1', v: 'b', status: 'updated' } },
          { id: 't2', vars: { existingRecord: null, updates: { id: '3', v: 'c' } }, expected: { id: '3', v: 'c', status: 'inserted' } },
        ],
        hiddenTests: [{ id: 't3', vars: { existingRecord: { id: '2', score: 10 }, updates: { score: 25 } }, expected: { id: '2', score: 25, status: 'updated' } }],
      },
      {
        id: 'output-database-exam-2',
        title: { en: 'Exam 2: Non-Destructive Sync Merge', bn: 'পরীক্ষা ২: তথ্য না হারিয়ে সেট মার্জ' },
        prompt: {
          en: 'Given `localIds` and `remoteIds`, store a deduplicated sorted array combining both arrays without losing any local progress in `result`.',
          bn: '`localIds` ও `remoteIds` উভয় অগ্রগতি একত্রিত করে ডুপ্লিকেটহীন ও সর্টেড অ্যারে `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { localIds: ['t2', 't1'], remoteIds: ['t1', 't3'] },
        starterCode: `// Available: localIds, remoteIds\nlet result;\n`,
        hint: { en: 'result = Array.from(new Set([...(localIds || []), ...(remoteIds || [])])).sort();', bn: 'Set দিয়ে মিলিয়ে .sort() করে result-এ রাখুন।' },
        visibleTests: [{ id: 't1', vars: { localIds: ['t2', 't1'], remoteIds: ['t1', 't3'] }, expected: ['t1', 't2', 't3'] }],
        hiddenTests: [{ id: 't2', vars: { localIds: [], remoteIds: ['a'] }, expected: ['a'] }],
      },
    ],
    resources: [
      { title: { en: 'MDN: IDBObjectStore.put()', bn: 'MDN: IndexedDB put() ও ট্রানজ্যাকশন' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/API/IDBObjectStore/put' },
      { title: { en: 'web.dev: Persistent Storage API', bn: 'web.dev: Persistent Storage গাইড' }, source: 'web.dev', type: 'article', url: 'https://web.dev/articles/persistent-storage' },
      { title: { en: 'YouTube: Saving & Updating Records in IndexedDB', bn: 'YouTube: IndexedDB-তে ডেটা সংরক্ষণ' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=indexeddb+put+transaction+javascript' },
    ],
  },
  'output-audio-sound': {
    extraQuizzes: [
      {
        question: { en: 'What Web API lets JavaScript synthesize custom tones or play sound effects without external MP3 files?', bn: 'কোন Web API দিয়ে এক্সটার্নাল অডিও ফাইল ছাড়াই JavaScript কোডে সাউন্ড তৈরি করা যায়?' },
        options: { en: ['Web Audio API (AudioContext)', 'Canvas 2D', 'IndexedDB', 'WebSocket'], bn: ['Web Audio API (AudioContext)', 'Canvas 2D', 'IndexedDB', 'WebSocket'], },
        correctIndex: 0,
        explanation: { en: 'AudioContext oscillators generate crisp, lightweight UI chimes offline with zero network assets.', bn: 'Web Audio API-র অসিলেটর দিয়ে অফলাইনেই হালকা সাউন্ড ইফেক্ট তৈরি করা যায়।' },
      },
      {
        question: { en: 'What node creates a tone wave (sine, triangle, square) in the Web Audio API?', bn: 'Web Audio API-তে sine বা triangle শব্দতরঙ্গ তৈরি করে কোন নোড?' },
        options: { en: ['OscillatorNode (ctx.createOscillator())', 'CanvasNode', 'FetchNode', 'DomNode'], bn: ['OscillatorNode (ctx.createOscillator())', 'CanvasNode', 'FetchNode', 'DomNode'], },
        correctIndex: 0,
        explanation: { en: 'Connecting OscillatorNode -> GainNode -> ctx.destination produces smooth volume-controlled tones.', bn: 'OscillatorNode থেকে GainNode হয়ে স্পিকারে যুক্ত করলে সুন্দর সাউন্ড বাজে।' },
      },
      {
        question: { en: 'Why connect a GainNode before ctx.destination when playing audio tones?', bn: 'সাউন্ড চালানোর সময় ctx.destination-এর আগে GainNode যুক্ত করা হয় কেন?' },
        options: {
          en: ['To control volume smoothly and ramp down cleanly so tones do not end with an ugly "click" pop', 'To boost CPU clock', 'To record video', 'To convert JSON to WAV'],
          bn: ['ভলিউম নিয়ন্ত্রণ করতে এবং শব্দ শেষের কটকটে ক্লিক আওয়াজ দূর করে স্মুথ ফেইড-আউট করতে', 'CPU গতি বাড়াতে', 'ভিডিও রেকর্ড করতে', 'WAV বানাতে'],
        },
        correctIndex: 0,
        explanation: { en: 'Exponential or linear gain ramps avoid abrupt waveform cuts.', bn: 'GainNode দিয়ে ভলিউম ধীরে কমালে শ্রুতিমধুর সাউন্ড পাওয়া যায়।' },
      },
      {
        question: { en: 'What two accessibility and UX practices apply to UI feedback sounds?', bn: 'অ্যাপে সাউন্ড ইফেক্ট ব্যবহারের ক্ষেত্রে দুটি ভালো নিয়ম কী?' },
        options: {
          en: ['Keep sounds short/subtle and provide a Settings toggle to mute them anytime', 'Play loud loops nonstop', 'Hide mute controls', 'Auto-play music on load'],
          bn: ['শব্দ ছোট ও হালকা রাখা এবং সেটিংস থেকে যেকোনো সময় বন্ধ করার ব্যবস্থা রাখা', 'একটানা জোরে বাজানো', 'মিউট লুকানো', 'অটো-প্লে চালু করা'],
        },
        correctIndex: 0,
        explanation: { en: 'Learners may study in libraries or late at night, so a soundEnabled setting is essential.', bn: 'অনেকেই নিরিবিলি পরিবেশে পড়েন, তাই সেটিংসে সাউন্ড বন্ধের অপশন থাকা জরুরি।' },
      },
      {
        question: { en: 'What state does a newly created AudioContext start in if created before a click/tap gesture?', bn: 'ইউজার ক্লিক/ট্যাপের আগে তৈরি করলে AudioContext কী অবস্থায় থাকে?' },
        options: { en: ['"suspended" until resumed inside a user interaction', '"crashed"', '"deleted"', '"muted permanently"'], bn: ['"suspended" (ইউজারের ক্লিকের পর resume করতে হয়)', 'ক্র্যাশড', 'মুছে যায়', 'স্থায়ী মিউট'], },
        correctIndex: 0,
        explanation: { en: 'Calling ctx.resume() inside a user click handler satisfies browser autoplay policies.', bn: 'ইউজারের ক্লিক ইভেন্টের ভেতর ctx.resume() করলে অডিও চালু হয়।' },
      },
    ],
    codeExams: [
      {
        id: 'output-audio-sound-exam-1',
        title: { en: 'Exam 1: Sound Playback Guard', bn: 'পরীক্ষা ১: সাউন্ড প্লেব্যাক ও নীতি যাচাই' },
        prompt: {
          en: 'Given `type` and `soundEnabled`, set `result` to `null` if `!soundEnabled`, else `{ frequencies: [523, 659], durationMs: 140 }` for "success" or `{ frequencies: [220, 180], durationMs: 180 }` otherwise.',
          bn: '`soundEnabled` মিথ্যা হলে `result = null`, আর `"success"` হলে `[523, 659]`, নাহলে `[220, 180]` প্ল্যান `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { type: 'success', soundEnabled: true },
        starterCode: `// Available: type, soundEnabled\nlet result;\n`,
        hint: { en: 'if (!soundEnabled) result = null; else if (type === "success") result = { frequencies: [523, 659], durationMs: 140 }; else result = { frequencies: [220, 180], durationMs: 180 };', bn: '!soundEnabled হলে null, আর type === "success" হলে success নোট result-এ রাখুন।' },
        visibleTests: [
          { id: 't1', vars: { type: 'success', soundEnabled: true }, expected: { frequencies: [523, 659], durationMs: 140 } },
          { id: 't2', vars: { type: 'success', soundEnabled: false }, expected: null },
        ],
        hiddenTests: [{ id: 't3', vars: { type: 'error', soundEnabled: true }, expected: { frequencies: [220, 180], durationMs: 180 } }],
      },
      {
        id: 'output-audio-sound-exam-2',
        title: { en: 'Exam 2: Clamp Gain & Note Frequency', bn: 'পরীক্ষা ২: ভলিউম ও ফ্রিকোয়েন্সি সীমাবদ্ধ করা' },
        prompt: {
          en: 'Given `volume` and `freq`, clamp `volume` to [0, 1] (rounded to 2 decimals) and `freq` to [80, 2000], then store `{ volume: clampedVolume, freq: clampedFreq }` in `result`.',
          bn: '`volume`-কে [0, 1] এবং `freq`-কে [80, 2000] সীমার মধ্যে আটকে `{ volume, freq }` অবজেক্টটি `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { volume: 1.5, freq: 440 },
        starterCode: `// Available: volume, freq\nlet result;\n`,
        hint: { en: 'const v = Number(Math.min(1, Math.max(0, volume)).toFixed(2)); const f = Math.min(2000, Math.max(80, freq)); result = { volume: v, freq: f };', bn: 'Math.min ও Math.max দিয়ে দুটির মান সীমার ভেতর এনে result তৈরি করুন।' },
        visibleTests: [{ id: 't1', vars: { volume: 1.5, freq: 440 }, expected: { volume: 1, freq: 440 } }],
        hiddenTests: [{ id: 't2', vars: { volume: -0.2, freq: 20 }, expected: { volume: 0, freq: 80 } }],
      },
    ],
    resources: [
      { title: { en: 'MDN: Web Audio API', bn: 'MDN: Web Audio API গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API' },
      { title: { en: 'MDN: Browser Autoplay Policy', bn: 'MDN: অডিও অটোপ্লে নীতি' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay' },
      { title: { en: 'YouTube: Web Audio API Sound Effects in JS', bn: 'YouTube: Web Audio দিয়ে সাউন্ড ইফেক্ট' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=web+audio+api+sound+effects+javascript' },
    ],
  },
  'output-graphical-chart': {
    extraQuizzes: [
      {
        question: { en: 'What is the key architectural difference between SVG and HTML5 Canvas?', bn: 'ওয়েব গ্রাফিক্সে SVG এবং HTML5 Canvas-এর প্রধান পার্থক্য কী?' },
        options: {
          en: ['SVG uses crisp vector DOM elements ideal for UI charts/icons; Canvas draws raster pixels via JS ideal for 60fps games/10k points', 'SVG only draws rectangles', 'Canvas cannot draw lines', 'Both are identical'],
          bn: ['SVG ভেক্টর DOM এলিমেন্ট ব্যবহার করে (চার্ট/আইকনের জন্য সেরা); Canvas সরাসরি পিক্সেল আঁকে (গেম বা হাজারো পয়েন্টের জন্য সেরা)', 'SVG শুধু বর্গ আঁকে', 'Canvas লাইন আঁকে না', 'দুটো এক'],
        },
        correctIndex: 0,
        explanation: { en: 'SVG elements stay crisp at any zoom and support CSS/ARIA natively; Canvas wins for massive frame-by-frame draws.', bn: 'চার্ট ও আইকনের জন্য SVG দারুণ আর ভারী অ্যানিমেশনের জন্য Canvas দ্রুত।' },
      },
      {
        question: { en: 'When scaling a data value into a bar height in a chart, what must you guard against when maxVal === 0?', bn: 'চার্টের বার-উচ্চতা হিসাব করার সময় maxVal === 0 হলে কী সতর্কতা নিতে হয়?' },
        options: {
          en: ['Avoid dividing by zero (0 / 0 yields NaN) by returning height 0', 'Multiply height by Infinity', 'Set width to -100', 'Use JSON.parse'],
          bn: ['শূন্য দিয়ে ভাগ (NaN) এড়াতে maxVal <= 0 হলে উচ্চতা 0 রিটার্ন করা', 'Infinity দিয়ে গুণ করা', 'নেগেটিভ প্রস্থ দেওয়া', 'JSON.parse করা'],
        },
        correctIndex: 0,
        explanation: { en: 'An empty or all-zero dataset produces maxVal === 0; guarding prevents NaN SVG attributes.', bn: 'সব মান শূন্য হলে ভাগ-শূন্য এড়িয়ে ০ উচ্চতা দেখানো নিরাপদ।' },
      },
      {
        question: { en: 'Which method obtains the 2D drawing paintbrush from a <canvas> element?', bn: '<canvas> এলিমেন্ট থেকে 2D আঁকার কনটেক্সট নেওয়ার মেথড কোনটি?' },
        options: { en: ['canvas.getContext("2d")', 'canvas.getSvg()', 'canvas.paint()', 'canvas.brush("2d")'], bn: ['canvas.getContext("2d")', 'canvas.getSvg()', 'canvas.paint()', 'canvas.brush("2d")'], },
        correctIndex: 0,
        explanation: { en: 'getContext("2d") returns CanvasRenderingContext2D with fillRect, arc, lineTo, and fillText.', bn: 'getContext("2d") ব্যবহার করে আয়তক্ষেত্র, বৃত্ত ও টেক্সট আঁকা যায়।' },
      },
      {
        question: { en: 'Why set devicePixelRatio scaling on high-DPI mobile screens when using <canvas>?', bn: 'হাই-রেজোলিউশন মোবাইল স্ক্রিনে <canvas> ব্যবহারে devicePixelRatio স্কেল করা হয় কেন?' },
        options: {
          en: ['To prevent blurry graphics on Retina/high-DPI mobile displays', 'To shrink canvas to 1px', 'To turn off touch input', 'To reduce colors'],
          bn: ['যেন হাই-DPI স্ক্রিনে চার্ট বা গ্রাফিক্স ঝাপসা না দেখিয়ে একদম ঝকঝকে থাকে', '১ পিক্সেল বানাতে', 'টাচ বন্ধ করতে', 'রং কমাতে'],
        },
        correctIndex: 0,
        explanation: { en: 'Scaling backing store width/height by window.devicePixelRatio keeps strokes razor-sharp.', bn: 'DPR দিয়ে ক্যানভাস স্কেল করলে রেখা ও লেখা তীক্ষ্ণ থাকে।' },
      },
      {
        question: { en: 'How do you start a fresh shape path in Canvas 2D so old shapes do not reconnect?', bn: 'Canvas 2D-তে পুরনো আকৃতির সাথে জুড়ে না গিয়ে নতুন পাথ শুরু করার মেথড কোনটি?' },
        options: { en: ['ctx.beginPath()', 'ctx.newArray()', 'ctx.resetDom()', 'ctx.split()'], bn: ['ctx.beginPath()', 'ctx.newArray()', 'ctx.resetDom()', 'ctx.split()'], },
        correctIndex: 0,
        explanation: { en: 'Always call ctx.beginPath() before drawing an independent arc, polygon, or line.', bn: 'নতুন লাইন বা বৃত্ত আঁকার আগে ctx.beginPath() কল করতে হয়।' },
      },
    ],
    codeExams: [
      {
        id: 'output-graphical-chart-exam-1',
        title: { en: 'Exam 1: Scale Single Chart Bar Height', bn: 'পরীক্ষা ১: চার্ট বারের উচ্চতা স্কেলিং' },
        prompt: {
          en: 'Given `value`, `maxValue`, and `maxBarHeight`, compute the rounded bar height proportional to `Math.max(0, value) / maxValue` (store `0` safely if `maxValue <= 0`) in `result`.',
          bn: '`value`, `maxValue` ও `maxBarHeight` থেকে আনুপাতিক উচ্চতা গোল করে `result`-এ রাখুন (`maxValue <= 0` হলে নিরাপদে `0` রাখুন)।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { value: 50, maxValue: 100, maxBarHeight: 200 },
        starterCode: `// Available: value, maxValue, maxBarHeight\nlet result;\n`,
        hint: { en: 'result = maxValue <= 0 ? 0 : Math.round((Math.max(0, value) / maxValue) * maxBarHeight);', bn: 'maxValue <= 0 হলে 0, নাহলে Math.round((Math.max(0, value) / maxValue) * maxBarHeight) লিখুন।' },
        visibleTests: [
          { id: 't1', vars: { value: 50, maxValue: 100, maxBarHeight: 200 }, expected: 100 },
          { id: 't2', vars: { value: 25, maxValue: 0, maxBarHeight: 200 }, expected: 0 },
        ],
        hiddenTests: [{ id: 't3', vars: { value: -10, maxValue: 100, maxBarHeight: 200 }, expected: 0 }],
      },
      {
        id: 'output-graphical-chart-exam-2',
        title: { en: 'Exam 2: Scale Progress Bar Width', bn: 'পরীক্ষা ২: চার্ট বারের প্রস্থ স্কেলিং' },
        prompt: {
          en: 'Given `completed`, `total`, and `maxWidth`, store the rounded width proportional to `completed / total` (guard `total <= 0` as `0`) in `result`.',
          bn: '`completed`, `total` ও `maxWidth` থেকে অনুপাত অনুযায়ী গোল করা বার-প্রস্থ `result`-এ রাখুন (`total <= 0` হলে নিরাপদে `0` দিন)।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { completed: 34, total: 68, maxWidth: 200 },
        starterCode: `// Available: completed, total, maxWidth\nlet result;\n`,
        hint: { en: 'result = total <= 0 ? 0 : Math.round((Math.min(completed, total) / total) * maxWidth);', bn: 'total <= 0 হলে 0, নাহলে Math.round((completed / total) * maxWidth) লিখুন।' },
        visibleTests: [
          { id: 't1', vars: { completed: 50, total: 100, maxWidth: 200 }, expected: 100 },
          { id: 't2', vars: { completed: 25, total: 0, maxWidth: 200 }, expected: 0 },
        ],
        hiddenTests: [{ id: 't3', vars: { completed: 100, total: 100, maxWidth: 200 }, expected: 200 }],
      },
    ],
    resources: [
      { title: { en: 'MDN: Canvas API Tutorial', bn: 'MDN: Canvas API টিউটোরিয়াল' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial' },
      { title: { en: 'MDN: SVG tutorial', bn: 'MDN: SVG গ্রাফিক্স টিউটোরিয়াল' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorials/SVG_from_scratch' },
      { title: { en: 'YouTube: Build Charts with SVG & Canvas in JS', bn: 'YouTube: SVG ও Canvas দিয়ে চার্ট তৈরি' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+svg+canvas+charts+tutorial' },
    ],
  },
  'output-hardware-external': {
    extraQuizzes: [
      {
        question: { en: 'Which browser API triggers native OS print preview or PDF output?', bn: 'ব্রাউজারে প্রিন্ট প্রিভিউ বা প্রিন্টারে আউটপুট পাঠাতে কোন JavaScript মেথড ব্যবহৃত হয়?' },
        options: { en: ['window.print()', 'navigator.printer.send()', 'console.paper()', 'document.pdf()'], bn: ['window.print()', 'navigator.printer.send()', 'console.paper()', 'document.pdf()'], },
        correctIndex: 0,
        explanation: { en: 'window.print() opens the OS print dialog where CSS @media print rules style pages cleanly.', bn: 'window.print() এবং CSS @media print দিয়ে সুন্দর প্রিন্ট বা PDF লেআউট তৈরি করা হয়।' },
      },
      {
        question: { en: 'Which CSS media query customizes layout specifically when printing to paper/PDF?', bn: 'প্রিন্ট বা PDF করার সময় আলাদা স্টাইল দেওয়ার CSS নিয়ম কোনটি?' },
        options: { en: ['@media print', '@media paper', '@media hardware', '@media export'], bn: ['@media print', '@media paper', '@media hardware', '@media export'], },
        correctIndex: 0,
        explanation: { en: '@media print hides navigation bars and adjusts margins for crisp paper/PDF output.', bn: '@media print দিয়ে নেভিগেশন মেনু লুকিয়ে পরিষ্কার প্রিন্ট আউটপুট দেওয়া যায়।' },
      },
      {
        question: { en: 'Which method copies output text to the device clipboard asynchronously?', bn: 'ডিভাইসের ক্লিপবোর্ডে টেক্সট কপি করার আধুনিক মেথড কোনটি?' },
        options: { en: ['await navigator.clipboard.writeText(text)', 'window.copy(text)', 'console.clipboard(text)', 'localStorage.copy(text)'], bn: ['await navigator.clipboard.writeText(text)', 'window.copy(text)', 'console.clipboard(text)', 'localStorage.copy(text)'], },
        correctIndex: 0,
        explanation: { en: 'Always wrap clipboard.writeText in try/catch because permissions or non-HTTPS origins may reject.', bn: 'ক্লিপবোর্ড অ্যাক্সেস অনুমতির ওপর নির্ভরশীল বলে try/catch ব্যবহার করা জরুরি।' },
      },
      {
        question: { en: 'What Web API triggers tactile vibration feedback on supported mobile devices?', bn: 'সমর্থিত মোবাইল ডিভাইসে হালকা ভাইব্রেশন ফিডব্যাক দিতে কোন মেথড ব্যবহৃত হয়?' },
        options: { en: ['navigator.vibrate(ms)', 'window.shake()', 'document.buzz()', 'audio.vibrate()'], bn: ['navigator.vibrate(ms)', 'window.shake()', 'document.buzz()', 'audio.vibrate()'], },
        correctIndex: 0,
        explanation: { en: 'Use feature detection ("vibrate" in navigator) before calling navigator.vibrate(40).', bn: 'কাজ করার আগে ("vibrate" in navigator) যাচাই করে নেওয়া উচিত।' },
      },
      {
        question: { en: 'Why check API availability ("clipboard" in navigator) before invoking external device APIs?', bn: 'বাহ্যিক ডিভাইস API ব্যবহারের আগে ("clipboard" in navigator) যাচাই করা দরকার কেন?' },
        options: {
          en: ['Desktop browsers, older WebViews, and insecure contexts support different hardware APIs', 'JavaScript deletes missing APIs permanently', 'To force dark theme', 'It doubles battery life'],
          bn: ['সব ডিভাইস, পুরনো ওয়েবভিউ বা ব্রাউজারে সব হার্ডওয়্যার API একভাবে সাপোর্ট করে না', 'JS API মুছে দেয়', 'ডার্ক থিম করতে', 'ব্যাটারি দ্বিগুণ করতে'],
        },
        correctIndex: 0,
        explanation: { en: 'Graceful capability detection prevents runtime crashes across diverse Web and Android devices.', bn: 'Capability যাচাই করলে Web ও Android সব ডিভাইসে অ্যাপ ক্র্যাশমুক্ত থাকে।' },
      },
    ],
    codeExams: [
      {
        id: 'output-hardware-external-exam-1',
        title: { en: 'Exam 1: Hardware Output Capability Guard', bn: 'পরীক্ষা ১: হার্ডওয়্যার আউটপুট সক্ষমতা যাচাই' },
        prompt: {
          en: 'Given `caps` ({ hasClipboard, hasShare, hasPrint }), store "share" if `hasShare`, else "clipboard" if `hasClipboard`, else "print" if `hasPrint`, else "download" in `result`.',
          bn: '`caps` অনুযায়ী অগ্রাধিকার ভিত্তিতে "share", "clipboard", "print" বা "download" মোড নির্বাচন করে `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { caps: { hasShare: true, hasClipboard: true, hasPrint: true } },
        starterCode: `// Available: caps\nlet result = 'download';\n`,
        hint: { en: 'if (caps?.hasShare) result = "share"; else if (caps?.hasClipboard) result = "clipboard"; else if (caps?.hasPrint) result = "print";', bn: 'অগ্রাধিকার ক্রম অনুযায়ী শর্ত চেক করে result সেট করুন।' },
        visibleTests: [
          { id: 't1', vars: { caps: { hasShare: true, hasClipboard: true, hasPrint: true } }, expected: 'share' },
          { id: 't2', vars: { caps: { hasShare: false, hasClipboard: true, hasPrint: true } }, expected: 'clipboard' },
        ],
        hiddenTests: [{ id: 't3', vars: { caps: {} }, expected: 'download' }],
      },
      {
        id: 'output-hardware-external-exam-2',
        title: { en: 'Exam 2: Printable Certificate Line Sanitizer', bn: 'পরীক্ষা ২: প্রিন্টযোগ্য টেক্সট ফরম্যাটিং' },
        prompt: {
          en: 'Given `name` and `maxLen`, trim whitespace, collapse multiple spaces into one, truncate to `maxLen` with "..." if longer, and store the final string in `result`.',
          bn: '`name` থেকে বাড়তি স্পেস ঠিক করে `maxLen`-এর বেশি হলে শেষে "..." বসিয়ে ট্রাংকেট করে `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { name: '  Md.  Hasan  Khan ', maxLen: 12 },
        starterCode: `// Available: name, maxLen\nconst clean = String(name || '').trim().replace(/\\s+/g, ' ');\nlet result;\n`,
        hint: { en: 'result = clean.length <= maxLen ? clean : clean.slice(0, Math.max(0, maxLen - 3)) + "...";', bn: 'পরিষ্কার স্ট্রিংয়ের দৈর্ঘ্য > maxLen হলে slice(0, maxLen - 3) + "..." করে result-এ রাখুন।' },
        visibleTests: [
          { id: 't1', vars: { name: '  Md.  Hasan  Khan ', maxLen: 12 }, expected: 'Md. Hasan...' },
          { id: 't2', vars: { name: 'Sara', maxLen: 12 }, expected: 'Sara' },
        ],
        hiddenTests: [{ id: 't3', vars: { name: 'JavaScript Quest Certificate', maxLen: 15 }, expected: 'JavaScript Q...' }],
      },
    ],
    resources: [
      { title: { en: 'MDN: Clipboard API', bn: 'MDN: Clipboard API গাইড' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API' },
      { title: { en: 'MDN: Window.print() & Print CSS', bn: 'MDN: প্রিন্টিং ও PDF আউটপুট' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/print' },
      { title: { en: 'YouTube: Clipboard, Vibration & Web Share APIs', bn: 'YouTube: ব্রাউজার হার্ডওয়্যার আউটপুট API' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+clipboard+web+share+vibration+api' },
    ],
  },
  'output-network-api': {
    extraQuizzes: [
      {
        question: { en: 'Which HTTP header tells an API server you are sending JSON inside the request body?', bn: 'সার্ভারে JSON পাঠানোর সময় কোন HTTP হেডারটি যুক্ত করতে হয়?' },
        options: { en: ['Content-Type: application/json', 'Accept-Charset: ascii', 'Cache-Control: img', 'Host: json'], bn: ['Content-Type: application/json', 'Accept-Charset: ascii', 'Cache-Control: img', 'Host: json'], },
        correctIndex: 0,
        explanation: { en: 'Setting "Content-Type": "application/json" lets APIs parse your JSON payload properly.', bn: 'Content-Type: application/json না দিলে অনেক সার্ভার বডি JSON হিসেবে পার্স করে না।' },
      },
      {
        question: { en: 'What is Base64 encoding used for when uploading file contents to APIs like GitHub Contents API?', bn: 'GitHub Contents API-তে ফাইল পাঠানোর সময় Base64 এনকোডিং ব্যবহার করা হয় কেন?' },
        options: {
          en: ['To safely transport arbitrary text or binary bytes inside a JSON string field', 'To encrypt passwords permanently', 'To speed up monitors', 'To rename files'],
          bn: ['যেকোনো টেক্সট বা বাইনারি ডেটাকে নিরাপদে JSON স্ট্রিংয়ের ভেতর পাঠানোর জন্য', 'পাসওয়ার্ড এনক্রিপ্ট করতে', 'মনিটর দ্রুত করতে', 'ফাইল রিনেম করতে'],
        },
        correctIndex: 0,
        explanation: { en: 'GitHub’s PUT /contents/{path} endpoint expects UTF-8 file text encoded in Base64.', bn: 'GitHub API ফাইল কন্টেন্ট JSON ফিল্ডে Base64 হিসেবে গ্রহণ করে।' },
      },
      {
        question: { en: 'Which HTTP status codes signal a GitHub API rate limit or expired token error?', bn: 'টোকেন মেয়াদোত্তীর্ণ হলে বা রেট-লিমিট পার হলে সাধারণত কোন HTTP স্ট্যাটাস কোড আসে?' },
        options: { en: ['401 (expired/revoked auth) and 403/429 (rate limit)', '200 and 201', '100 and 101', '304 only'], bn: ['401 (টোকেন ত্রুটি) ও 403/429 (রেট-লিমিট)', '200 ও 201', '100 ও 101', 'শুধু 304'], },
        correctIndex: 0,
        explanation: { en: 'Distinguishing 401 vs 429 lets apps ask for reconnection on 401 or advise waiting on rate limits.', bn: '৪০১ ও ৪২৯ আলাদাভাবে হ্যান্ডেল করলে ইউজারকে সঠিক সমাধান দেখানো যায়।' },
      },
      {
        question: { en: 'Why send an Authorization Bearer header instead of putting tokens inside query URLs?', bn: 'URL কুয়েরি স্ট্রিংয়ে না রেখে টোকেন সবসময় Authorization Bearer হেডারে পাঠানো হয় কেন?' },
        options: {
          en: ['URLs get logged in browser history and server access logs; headers keep tokens private', 'Headers work without internet', 'URLs only allow numbers', 'Headers convert POST to GET'],
          bn: ['কারণ URL ব্রাউজার হিস্ট্রি ও সার্ভার লগে সেভ হয়; হেডারে টোকেন নিরাপদ থাকে', 'অফলাইনে চলে', 'URL শুধু সংখ্যা নেয়', 'POST কে GET করে'],
        },
        correctIndex: 0,
        explanation: { en: 'Bearer authorization headers protect access tokens from accidental exposure.', bn: 'টোকেনের নিরাপত্তার জন্য সবসময় Authorization হেডার ব্যবহার করতে হয়।' },
      },
      {
        question: { en: 'Why should an offline-capable app avoid failing loudly if background API sync runs while offline?', bn: 'ডিভাইস অফলাইনে থাকা অবস্থায় ব্যাকগ্রাউন্ড API সিঙ্ক ব্যর্থ হলে অ্যাপ কেন অযথা ডেটা মুছবে না বা ক্র্যাশ করবে না?' },
        options: {
          en: ['Because local learning stays safely persisted in IndexedDB and syncs cleanly once back online', 'Because offline turns off CPU', 'Because APIs delete IndexedDB', 'To ignore saved notes'],
          bn: ['কারণ ডিভাইসের IndexedDB-তে সব তথ্য সুরক্ষিত থাকে এবং নেট ফিরলে আবার সিঙ্ক করা যায়', 'CPU বন্ধ হয়', 'IndexedDB মুছে যায়', 'নোট বাদ দিতে'],
        },
        correctIndex: 0,
        explanation: { en: 'Resilient offline-first apps isolate remote backup errors from primary local data.', bn: 'রিমোট সিঙ্ক হলো ব্যাকআপ; অফলাইনেও অ্যাপের মূল কাজ অবিচ্ছিন্ন থাকে।' },
      },
    ],
    codeExams: [
      {
        id: 'output-network-api-exam-1',
        title: { en: 'Exam 1: Build Authenticated JSON Request Options', bn: 'পরীক্ষা ১: নিরাপদ POST/PUT API রিকোয়েস্ট অপশন' },
        prompt: {
          en: 'Given `method`, `payload`, and `token`, store `{ method: method.toUpperCase(), headers: { "Content-Type": "application/json", Authorization: "Bearer " + token }, body: JSON.stringify(payload) }` in `result`.',
          bn: '`method`, `payload` ও `token` থেকে Authorization হেডার ও JSON বডিসহ রিকোয়েস্ট অপশন অবজেক্টটি `result`-এ রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { method: 'put', payload: { ok: true }, token: 'tok123' },
        starterCode: `// Available: method, payload, token\nlet result;\n`,
        hint: { en: 'result = { method: method.toUpperCase(), headers: { "Content-Type": "application/json", Authorization: "Bearer " + token }, body: JSON.stringify(payload) };', bn: 'Content-Type ও Authorization সেট করে body হিসেবে JSON.stringify(payload) দিয়ে result তৈরি করুন।' },
        visibleTests: [{ id: 't1', vars: { method: 'put', payload: { ok: true }, token: 'tok123' }, expected: { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer tok123' }, body: '{"ok":true}' } }],
        hiddenTests: [{ id: 't2', vars: { method: 'post', payload: [1, 2], token: 'abc' }, expected: { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer abc' }, body: '[1,2]' } }],
      },
      {
        id: 'output-network-api-exam-2',
        title: { en: 'Exam 2: Sync Payload Diff Detector', bn: 'পরীক্ষা ২: পরিবর্তন হওয়া ফাইল শনাক্তকারী' },
        prompt: {
          en: 'Given `localFile` ({ path, hash }) and `remoteHashes`, store `true` in `result` if `remoteHashes[localFile.path] !== localFile.hash`, else `false`.',
          bn: '`localFile` ({ path, hash }) নতুন বা hash পরিবর্তন হয়ে থাকলে (`remoteHashes[localFile.path] !== localFile.hash`) `result`-এ true, নাহলে false রাখুন।',
        },
        mode: 'script',
        outputVar: 'result',
        sampleVars: { localFile: { path: 'b.json', hash: 'h2' }, remoteHashes: { 'a.json': 'h1', 'b.json': 'old' } },
        starterCode: `// Available: localFile, remoteHashes\nlet result;\n`,
        hint: { en: 'result = remoteHashes[localFile.path] !== localFile.hash;', bn: 'result = remoteHashes[localFile.path] !== localFile.hash; লিখুন।' },
        visibleTests: [
          { id: 't1', vars: { localFile: { path: 'b.json', hash: 'h2' }, remoteHashes: { 'a.json': 'h1', 'b.json': 'old' } }, expected: true },
          { id: 't2', vars: { localFile: { path: 'a.json', hash: 'h1' }, remoteHashes: { 'a.json': 'h1', 'b.json': 'old' } }, expected: false },
        ],
        hiddenTests: [{ id: 't3', vars: { localFile: { path: 'c.json', hash: 'x' }, remoteHashes: {} }, expected: true }],
      },
    ],
    resources: [
      { title: { en: 'MDN: Sending JSON with Fetch', bn: 'MDN: Fetch দিয়ে JSON পাঠানো' }, source: 'MDN Web Docs', type: 'article', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch#setting_a_body' },
      { title: { en: 'GitHub REST API: Repositories & Contents', bn: 'GitHub REST API ডকুমেন্টেশন' }, source: 'GitHub Docs', type: 'article', url: 'https://docs.github.com/en/rest/repos/contents' },
      { title: { en: 'YouTube: Sending POST/PUT JSON Requests in JS', bn: 'YouTube: POST ও PUT JSON রিকোয়েস্ট' }, source: 'YouTube', type: 'video', url: 'https://www.youtube.com/results?search_query=javascript+fetch+post+json+headers+tutorial' },
    ],
  },
};
