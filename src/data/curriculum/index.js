import { ARRAYS_AND_OBJECTS_ASSESSMENTS } from './assessments/arraysAndObjectsAssessments.js';
import { BASIC_PROGRAMMING_ASSESSMENTS } from './assessments/basicProgrammingAssessments.js';
import { CONTROL_FLOW_ASSESSMENTS } from './assessments/controlFlowAssessments.js';
import { DEBUGGING_ASSESSMENTS } from './assessments/debuggingAssessments.js';
import { FUNCTIONS_ASSESSMENTS } from './assessments/functionsAssessments.js';
import { INPUT_OUTPUT_ASSESSMENTS } from './assessments/inputOutputAssessments.js';
import { OPERATORS_ASSESSMENTS } from './assessments/operatorsAssessments.js';
import { VARIABLES_AND_TYPES_ASSESSMENTS } from './assessments/variablesAndTypesAssessments.js';
import {
  CURRICULUM_TREE,
  findTopicById,
  FLAT_CURRICULUM,
  getAdjacentLeafTopics,
  getBlockingTopicFor,
  getCurrentSequentialTopic,
  getLeafTopicIndex,
  getTopicAncestors,
  getTopicTitle,
  isLeafTopic,
  isLeafTopicUnlocked,
  LEAF_TOPICS,
} from './curriculumTree.js';
import { ARRAYS_AND_OBJECTS_LESSONS } from './lessons/arraysAndObjects.js';
import { BASIC_PROGRAMMING_LESSONS } from './lessons/basicProgramming.js';
import { CONTROL_FLOW_LESSONS } from './lessons/controlFlow.js';
import { DEBUGGING_LESSONS } from './lessons/debugging.js';
import { FUNCTIONS_LESSONS } from './lessons/functions.js';
import { INPUT_OUTPUT_LESSONS } from './lessons/inputOutput.js';
import { OPERATORS_LESSONS } from './lessons/operators.js';
import { VARIABLES_AND_TYPES_LESSONS } from './lessons/variablesAndTypes.js';

export const LESSONS_BY_ID = {
  ...BASIC_PROGRAMMING_LESSONS,
  ...VARIABLES_AND_TYPES_LESSONS,
  ...INPUT_OUTPUT_LESSONS,
  ...OPERATORS_LESSONS,
  ...CONTROL_FLOW_LESSONS,
  ...FUNCTIONS_LESSONS,
  ...ARRAYS_AND_OBJECTS_LESSONS,
  ...DEBUGGING_LESSONS,
};

export const ASSESSMENTS_BY_ID = {
  ...BASIC_PROGRAMMING_ASSESSMENTS,
  ...VARIABLES_AND_TYPES_ASSESSMENTS,
  ...INPUT_OUTPUT_ASSESSMENTS,
  ...OPERATORS_ASSESSMENTS,
  ...CONTROL_FLOW_ASSESSMENTS,
  ...FUNCTIONS_ASSESSMENTS,
  ...ARRAYS_AND_OBJECTS_ASSESSMENTS,
  ...DEBUGGING_ASSESSMENTS,
};

function normalizeSingleExam(assess) {
  const exams = Array.isArray(assess?.codeExams) ? assess.codeExams : [];
  if (exams.length === 0) return [];
  const first = exams[0];
  const visibleTests =
    Array.isArray(first.visibleTests) && first.visibleTests.length > 0
      ? [first.visibleTests[0]]
      : [];
  const title = first.title
    ? {
        en: String(first.title.en || '').replace(/^Exam\s*\d+\s*:\s*/i, ''),
        bn: String(first.title.bn || '').replace(/^পরীক্ষা\s*[১২১2]+\s*:\s*/i, ''),
      }
    : first.title;

  return [
    {
      ...first,
      title,
      visibleTests,
      hiddenTests: [],
    },
  ];
}

export function getLessonById(topicId) {
  const node = findTopicById(topicId);
  if (!node) return null;
  const baseLesson = LESSONS_BY_ID[topicId] || null;
  const assess = ASSESSMENTS_BY_ID[topicId] || null;

  const lesson = baseLesson
    ? {
        ...baseLesson,
        knowledgeCheck: [
          ...(Array.isArray(baseLesson.knowledgeCheck) ? baseLesson.knowledgeCheck : []),
          ...(Array.isArray(assess?.extraQuizzes) ? assess.extraQuizzes : []),
        ],
        codeExams: normalizeSingleExam(assess),
        resources: Array.isArray(assess?.resources) ? assess.resources : [],
      }
    : null;

  return {
    node,
    isLeaf: isLeafTopic(node),
    lesson,
    ancestors: getTopicAncestors(topicId),
    adjacent: getAdjacentLeafTopics(topicId),
  };
}

export {
  CURRICULUM_TREE,
  FLAT_CURRICULUM,
  LEAF_TOPICS,
  findTopicById,
  getBlockingTopicFor,
  getCurrentSequentialTopic,
  getLeafTopicIndex,
  getTopicTitle,
  isLeafTopic,
  isLeafTopicUnlocked,
};
