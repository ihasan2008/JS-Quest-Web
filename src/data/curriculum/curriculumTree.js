export const CURRICULUM_TREE = [
  {
    id: 'basic-programming',
    title: 'Basic Programming',
    titleBn: 'বেসিক প্রোগ্রামিং (Basic Programming)',
    children: [
      {
        id: 'programming-language',
        title: 'Programming Language',
        titleBn: 'প্রোগ্রামিং ল্যাঙ্গুয়েজ (Programming Language)',
        children: [
          {
            id: 'choosing-a-language',
            title: 'Choosing a Language',
            titleBn: 'সঠিক ল্যাঙ্গুয়েজ নির্বাচন (Choosing a Language)',
            prerequisites: [],
          },
          {
            id: 'syntax-basics',
            title: 'Syntax Basics',
            titleBn: 'সিনট্যাক্সের মৌলিক ধারণা (Syntax Basics)',
            prerequisites: ['choosing-a-language'],
          },
          {
            id: 'keywords-identifiers',
            title: 'Keywords & Identifiers',
            titleBn: 'কীওয়ার্ড ও আইডেন্টিফায়ার (Keywords & Identifiers)',
            prerequisites: ['syntax-basics'],
          },
        ],
      },
      {
        id: 'programming-fundamentals',
        title: 'Programming Fundamentals',
        titleBn: 'প্রোগ্রামিংয়ের মৌলিক ভিত্তি (Programming Fundamentals)',
        children: [
          {
            id: 'variable-data-types',
            title: 'Variable & Data Types',
            titleBn: 'ভেরিয়েবল ও ডাটা টাইপ (Variable & Data Types)',
            children: [
              { id: 'data-type-string', title: 'String', titleBn: 'স্ট্রিং (String)', prerequisites: ['keywords-identifiers'] },
              { id: 'data-type-number', title: 'Number', titleBn: 'নাম্বার (Number)', prerequisites: ['data-type-string'] },
              { id: 'data-type-boolean', title: 'Boolean', titleBn: 'বুলিয়ান (Boolean)', prerequisites: ['data-type-number'] },
              { id: 'data-type-null', title: 'Null', titleBn: 'নাল (Null)', prerequisites: ['data-type-boolean'] },
              { id: 'data-type-undefined', title: 'Undefined', titleBn: 'আনডিফাইন্ড (Undefined)', prerequisites: ['data-type-null'] },
            ],
          },
          {
            id: 'input-output',
            title: 'Input & Output',
            titleBn: 'ইনপুট ও আউটপুট (Input & Output)',
            children: [
              {
                id: 'io-input',
                title: 'Input',
                titleBn: 'ইনপুট (Input)',
                children: [
                  { id: 'input-console', title: 'Console Input', titleBn: 'কনসোল ইনপুট (Console Input)', prerequisites: ['data-type-string'] },
                  { id: 'input-reading-user', title: 'Reading User Input', titleBn: 'ব্যবহারকারীর ইনপুট পড়া (Reading User Input)', prerequisites: ['input-console'] },
                  { id: 'input-file', title: 'File Input', titleBn: 'ফাইল ইনপুট (File Input)', prerequisites: ['input-reading-user'] },
                  { id: 'input-cli-args', title: 'Command Line Arguments', titleBn: 'কমান্ড লাইন আর্গুমেন্ট (Command Line Arguments)', prerequisites: ['input-console'] },
                  { id: 'input-gui', title: 'GUI Input', titleBn: 'গ্রাফিক্যাল ইনপুট (GUI Input)', prerequisites: ['input-reading-user'] },
                  { id: 'input-database', title: 'Database Input', titleBn: 'ডাটাবেস ইনপুট (Database Input)', prerequisites: ['input-file'] },
                  { id: 'input-sensor-hardware', title: 'Sensor / Hardware Input', titleBn: 'সেন্সর / হার্ডওয়্যার ইনপুট (Sensor / Hardware Input)', prerequisites: ['input-gui'] },
                  { id: 'input-network-api', title: 'Network / API Input', titleBn: 'নেটওয়ার্ক / API ইনপুট (Network / API Input)', prerequisites: ['input-database'] },
                ],
              },
              {
                id: 'io-output',
                title: 'Output',
                titleBn: 'আউটপুট (Output)',
                children: [
                  { id: 'output-console', title: 'Console Output / Printing Output', titleBn: 'কনসোল আউটপুট / প্রিন্টিং (Console Output)', prerequisites: ['syntax-basics'] },
                  { id: 'output-string-formatting', title: 'String Formatting', titleBn: 'স্ট্রিং ফরম্যাটিং (String Formatting)', prerequisites: ['output-console', 'data-type-string'] },
                  { id: 'output-file', title: 'File Output', titleBn: 'ফাইল আউটপুট (File Output)', prerequisites: ['output-console'] },
                  { id: 'output-gui', title: 'GUI Output', titleBn: 'গ্রাফিক্যাল আউটপুট (GUI Output)', prerequisites: ['output-console'] },
                  { id: 'output-database', title: 'Database Output', titleBn: 'ডাটাবেস আউটপুট (Database Output)', prerequisites: ['output-file'] },
                  { id: 'output-audio-sound', title: 'Audio / Sound Output', titleBn: 'অডিও / সাউন্ড আউটপুট (Audio / Sound Output)', prerequisites: ['output-gui'] },
                  { id: 'output-graphical-chart', title: 'Graphical / Chart Output', titleBn: 'গ্রাফিক্যাল / চার্ট আউটপুট (Graphical / Chart Output)', prerequisites: ['output-gui'] },
                  { id: 'output-hardware-external', title: 'Hardware / External Device Output', titleBn: 'হার্ডওয়্যার / বাহ্যিক ডিভাইস আউটপুট', prerequisites: ['output-audio-sound'] },
                  { id: 'output-network-api', title: 'Network / API Output', titleBn: 'নেটওয়ার্ক / API আউটপুট (Network / API Output)', prerequisites: ['output-database'] },
                ],
              },
            ],
          },
          {
            id: 'operators',
            title: 'Operators',
            titleBn: 'অপারেটর (Operators)',
            children: [
              { id: 'op-arithmetic', title: 'Arithmetic', titleBn: 'গাণিতিক অপারেটর (Arithmetic)', prerequisites: ['data-type-number'] },
              { id: 'op-assignment', title: 'Assignment', titleBn: 'অ্যাসাইনমেন্ট অপারেটর (Assignment)', prerequisites: ['op-arithmetic'] },
              { id: 'op-comparison', title: 'Comparison', titleBn: 'তুলনামূলক অপারেটর (Comparison)', prerequisites: ['op-assignment'] },
              { id: 'op-logical', title: 'Logical', titleBn: 'লজিক্যাল অপারেটর (Logical)', prerequisites: ['op-comparison', 'data-type-boolean'] },
              { id: 'op-bitwise', title: 'Bitwise', titleBn: 'বিটওয়াইজ অপারেটর (Bitwise)', prerequisites: ['op-logical'] },
            ],
          },
          {
            id: 'control-flow',
            title: 'Control Flow',
            titleBn: 'কন্ট্রোল ফ্লো (Control Flow)',
            children: [
              {
                id: 'cf-conditionals',
                title: 'Conditional Statements',
                titleBn: 'শর্তসাপেক্ষ স্টেটমেন্ট (Conditional Statements)',
                children: [
                  { id: 'cf-if-else', title: 'if / else', titleBn: 'if / else স্টেটমেন্ট', prerequisites: ['op-comparison', 'op-logical'] },
                  { id: 'cf-else-if', title: 'else if', titleBn: 'else if চেইন', prerequisites: ['cf-if-else'] },
                  { id: 'cf-switch', title: 'switch', titleBn: 'switch স্টেটমেন্ট', prerequisites: ['cf-else-if'] },
                ],
              },
              {
                id: 'cf-loops',
                title: 'Loops',
                titleBn: 'লুপ (Loops)',
                children: [
                  { id: 'cf-for', title: 'for', titleBn: 'for লুপ', prerequisites: ['cf-if-else'] },
                  { id: 'cf-while', title: 'while', titleBn: 'while লুপ', prerequisites: ['cf-for'] },
                  { id: 'cf-do-while', title: 'do-while', titleBn: 'do-while লুপ', prerequisites: ['cf-while'] },
                  { id: 'cf-for-in-of', title: 'for...in / for...of', titleBn: 'for...in / for...of লুপ', prerequisites: ['cf-for'] },
                ],
              },
            ],
          },
          {
            id: 'functions',
            title: 'Functions',
            titleBn: 'ফাংশন (Functions)',
            children: [
              {
                id: 'fn-structure',
                title: 'Function Structure',
                titleBn: 'ফাংশনের গঠন (Function Structure)',
                children: [
                  { id: 'fn-parameters', title: 'Parameters', titleBn: 'প্যারামিটার (Parameters)', prerequisites: ['cf-if-else'] },
                  { id: 'fn-arguments', title: 'Arguments', titleBn: 'আর্গুমেন্ট (Arguments)', prerequisites: ['fn-parameters'] },
                  { id: 'fn-return-value', title: 'Return Value', titleBn: 'রিটার্ন ভ্যালু (Return Value)', prerequisites: ['fn-arguments'] },
                ],
              },
              {
                id: 'fn-types',
                title: 'Types of Functions',
                titleBn: 'ফাংশনের প্রকারভেদ (Types of Functions)',
                children: [
                  { id: 'fn-regular', title: 'Regular Function', titleBn: 'রেগুলার ফাংশন (Regular Function)', prerequisites: ['fn-return-value'] },
                  { id: 'fn-anonymous', title: 'Anonymous Function', titleBn: 'অ্যানোনিমাস ফাংশন (Anonymous Function)', prerequisites: ['fn-regular'] },
                  { id: 'fn-arrow', title: 'Arrow Function', titleBn: 'অ্যারো ফাংশন (Arrow Function)', prerequisites: ['fn-anonymous'] },
                ],
              },
              {
                id: 'fn-scope',
                title: 'Function Scope',
                titleBn: 'ফাংশন স্কোপ (Function Scope)',
                children: [
                  { id: 'fn-local-scope', title: 'Local Scope', titleBn: 'লোকাল স্কোপ (Local Scope)', prerequisites: ['fn-regular'] },
                  { id: 'fn-global-scope', title: 'Global Scope', titleBn: 'গ্লোবাল স্কোপ (Global Scope)', prerequisites: ['fn-local-scope'] },
                ],
              },
              {
                id: 'fn-recursive',
                title: 'Recursive Function',
                titleBn: 'রিকার্সিভ ফাংশন (Recursive Function)',
                children: [
                  { id: 'fn-recursive-call', title: 'Recursive Call', titleBn: 'রিকার্সিভ কল (Recursive Call)', prerequisites: ['fn-return-value'] },
                  { id: 'fn-base-condition', title: 'Base Condition', titleBn: 'বেস কন্ডিশন (Base Condition)', prerequisites: ['fn-recursive-call'] },
                  { id: 'fn-recursive-case', title: 'Recursive Case', titleBn: 'রিকার্সিভ কেস (Recursive Case)', prerequisites: ['fn-base-condition'] },
                ],
              },
              {
                id: 'fn-advanced',
                title: 'Advanced Functions',
                titleBn: 'অ্যাডভান্সড ফাংশন (Advanced Functions)',
                prerequisites: ['fn-arrow', 'fn-local-scope', 'fn-recursive-case'],
              },
            ],
          },
          {
            id: 'arrays',
            title: 'Arrays',
            titleBn: 'অ্যারে (Arrays)',
            children: [
              { id: 'arr-access-modify', title: 'Access & Modify Elements', titleBn: 'উপাদান পড়া ও পরিবর্তন (Access & Modify Elements)', prerequisites: ['cf-for'] },
              { id: 'arr-methods', title: 'Array Methods', titleBn: 'অ্যারে মেথডসমূহ (Array Methods)', prerequisites: ['arr-access-modify', 'fn-arrow'] },
              { id: 'arr-iteration', title: 'Iteration', titleBn: 'অ্যারে ইটারেশন (Iteration)', prerequisites: ['arr-methods', 'cf-for-in-of'] },
              { id: 'arr-multidimensional', title: 'Multi-dimensional Arrays', titleBn: 'বহুমাত্রিক অ্যারে (Multi-dimensional Arrays)', prerequisites: ['arr-iteration'] },
            ],
          },
          {
            id: 'objects',
            title: 'Objects',
            titleBn: 'অবজেক্ট (Objects)',
            children: [
              { id: 'obj-key-value', title: 'Key-Value Pairs', titleBn: 'কী-ভ্যালু পেয়ার (Key-Value Pairs)', prerequisites: ['variable-data-types'] },
              { id: 'obj-access-modify', title: 'Access & Modify Elements', titleBn: 'প্রপার্টি পড়া ও পরিবর্তন (Access & Modify Elements)', prerequisites: ['obj-key-value'] },
              { id: 'obj-nested', title: 'Nested Objects', titleBn: 'নেস্টেড অবজেক্ট (Nested Objects)', prerequisites: ['obj-access-modify'] },
              { id: 'obj-methods', title: 'Object Methods', titleBn: 'অবজেক্ট মেথড (Object Methods)', prerequisites: ['obj-nested', 'fn-regular'] },
              { id: 'obj-iteration', title: 'Iteration', titleBn: 'অবজেক্ট ইটারেশন (Iteration)', prerequisites: ['obj-methods', 'cf-for-in-of'] },
            ],
          },
          {
            id: 'debugging-error-handling',
            title: 'Debugging & Error Handling',
            titleBn: 'ডিবাগিং ও এরর হ্যান্ডলিং (Debugging & Error Handling)',
            children: [
              {
                id: 'err-understanding',
                title: 'Error Understanding',
                titleBn: 'এরর বোঝা (Error Understanding)',
                children: [
                  { id: 'err-syntax', title: 'Syntax Error', titleBn: 'সিনট্যাক্স এরর (Syntax Error)', prerequisites: ['syntax-basics'] },
                  { id: 'err-runtime', title: 'Runtime Errors', titleBn: 'রানটাইম এরর (Runtime Errors)', prerequisites: ['err-syntax'] },
                  { id: 'err-logic', title: 'Logic Errors', titleBn: 'লজিক এরর (Logic Errors)', prerequisites: ['err-runtime'] },
                ],
              },
              {
                id: 'err-detecting',
                title: 'Detecting Errors',
                titleBn: 'এরর শনাক্তকরণ (Detecting Errors)',
                children: [
                  { id: 'err-console-logging', title: 'Console Logging', titleBn: 'কনসোল লগিং (Console Logging)', prerequisites: ['output-console', 'err-logic'] },
                  { id: 'err-reading-messages', title: 'Reading Error Messages', titleBn: 'এরর মেসেজ পড়া (Reading Error Messages)', prerequisites: ['err-runtime'] },
                  { id: 'err-debugger-breakpoints', title: 'Debugger / Breakpoints', titleBn: 'ডিবাগার ও ব্রেকপয়েন্ট (Debugger / Breakpoints)', prerequisites: ['err-console-logging'] },
                ],
              },
              {
                id: 'err-handling',
                title: 'Handling Errors',
                titleBn: 'এরর হ্যান্ডলিং (Handling Errors)',
                children: [
                  { id: 'err-try-catch', title: 'Try-Catch Block', titleBn: 'Try-Catch ব্লক', prerequisites: ['err-reading-messages'] },
                  { id: 'err-finally', title: 'finally', titleBn: 'finally ব্লক', prerequisites: ['err-try-catch'] },
                ],
              },
              {
                id: 'err-debugging',
                title: 'Debugging',
                titleBn: 'ডিবাগিং অনুশীলন (Debugging)',
                children: [
                  { id: 'err-detect-testing', title: 'Detect Problem & Testing', titleBn: 'সমস্যা শনাক্ত ও টেস্টিং (Detect Problem & Testing)', prerequisites: ['err-debugger-breakpoints', 'err-finally'] },
                  { id: 'err-problem-solving', title: 'Problem Solving', titleBn: 'সমস্যা সমাধান (Problem Solving)', prerequisites: ['err-detect-testing'] },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

export function isLeafTopic(node) {
  return !Array.isArray(node.children) || node.children.length === 0;
}

export function flattenCurriculum(nodes = CURRICULUM_TREE, parentId = null, depth = 0) {
  const result = [];
  for (const node of nodes) {
    result.push({ ...node, parentId, depth, isLeaf: isLeafTopic(node) });
    if (Array.isArray(node.children) && node.children.length > 0) {
      result.push(...flattenCurriculum(node.children, node.id, depth + 1));
    }
  }
  return result;
}

export const FLAT_CURRICULUM = flattenCurriculum();
export const LEAF_TOPICS = FLAT_CURRICULUM.filter((n) => n.isLeaf);

export function findTopicById(topicId) {
  return FLAT_CURRICULUM.find((n) => n.id === topicId) || null;
}

export function getTopicAncestors(topicId) {
  const ancestors = [];
  let current = findTopicById(topicId);
  while (current && current.parentId) {
    const parent = findTopicById(current.parentId);
    if (!parent) break;
    ancestors.unshift(parent);
    current = parent;
  }
  return ancestors;
}

export function getAdjacentLeafTopics(topicId) {
  const index = LEAF_TOPICS.findIndex((t) => t.id === topicId);
  if (index === -1) {
    return { prev: null, next: LEAF_TOPICS[0] || null };
  }
  return {
    prev: index > 0 ? LEAF_TOPICS[index - 1] : null,
    next: index < LEAF_TOPICS.length - 1 ? LEAF_TOPICS[index + 1] : null,
  };
}

export function getDescendantLeafIds(node) {
  if (isLeafTopic(node)) {
    return [node.id];
  }
  return node.children.flatMap((child) => getDescendantLeafIds(child));
}

export function computeNodeCompletion(node, completedSet) {
  const leafIds = getDescendantLeafIds(node);
  const completedCount = leafIds.filter((id) => completedSet.has(id)).length;
  return {
    total: leafIds.length,
    completed: completedCount,
    percentage: leafIds.length > 0 ? Math.round((completedCount / leafIds.length) * 100) : 0,
    isCompleted: leafIds.length > 0 && completedCount === leafIds.length,
  };
}

export function getLeafTopicIndex(topicId) {
  return LEAF_TOPICS.findIndex((t) => t.id === topicId);
}

export function isLeafTopicUnlocked(topicId, completedSet) {
  const index = getLeafTopicIndex(topicId);
  if (index === -1) return false;
  for (let i = 0; i < index; i += 1) {
    if (!completedSet.has(LEAF_TOPICS[i].id)) {
      return false;
    }
  }
  return true;
}

export function getBlockingTopicFor(topicId, completedSet) {
  const index = getLeafTopicIndex(topicId);
  if (index <= 0) return null;
  for (let i = 0; i < index; i += 1) {
    if (!completedSet.has(LEAF_TOPICS[i].id)) {
      return {
        topic: LEAF_TOPICS[i],
        number: i + 1,
      };
    }
  }
  return null;
}

export function getCurrentSequentialTopic(completedSet) {
  return LEAF_TOPICS.find((t) => !completedSet.has(t.id)) || LEAF_TOPICS[LEAF_TOPICS.length - 1] || null;
}

export function isBranchUnlocked(node, completedSet) {
  const leafIds = getDescendantLeafIds(node);
  return leafIds.some((id) => isLeafTopicUnlocked(id, completedSet));
}

export function getTopicTitle(node, language) {
  if (!node) return '';
  if (language === 'bn' && node.titleBn) {
    return node.titleBn;
  }
  return node.title;
}
