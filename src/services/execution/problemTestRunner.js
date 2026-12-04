import { runJavaScriptInSandbox } from './sandboxRunner.js';

function buildProblemHarness(functionName, testCases) {
  const safeFnName = String(functionName || '').replace(/[^a-zA-Z0-9_$]/g, '');
  const serializedCases = JSON.stringify(
    testCases.map((tc) => ({
      id: tc.id,
      args: tc.args,
      expected: tc.expected,
    }))
  );

  return `return (function () {
    function __deepEqual(a, b) {
      if (Object.is(a, b)) return true;
      if (typeof a === 'number' && typeof b === 'number' && Math.abs(a - b) < 1e-9) return true;
      if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
      if (Array.isArray(a) !== Array.isArray(b)) return false;
      if (Array.isArray(a)) {
        if (a.length !== b.length) return false;
        for (var i = 0; i < a.length; i += 1) {
          if (!__deepEqual(a[i], b[i])) return false;
        }
        return true;
      }
      var keysA = Object.keys(a);
      var keysB = Object.keys(b);
      if (keysA.length !== keysB.length) return false;
      for (var k = 0; k < keysA.length; k += 1) {
        var key = keysA[k];
        if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
        if (!__deepEqual(a[key], b[key])) return false;
      }
      return true;
    }

    function __safeDisplay(val) {
      if (val === undefined) return 'undefined';
      try {
        return JSON.stringify(val);
      } catch (e) {
        return String(val);
      }
    }

    var targetFn = typeof ${safeFnName} === 'function' ? ${safeFnName} : null;
    if (!targetFn) {
      return JSON.stringify({
        missingFunction: true,
        functionName: ${JSON.stringify(safeFnName)},
        results: []
      });
    }

    var cases = ${serializedCases};
    var results = [];
    for (var i = 0; i < cases.length; i += 1) {
      var tc = cases[i];
      try {
        var clonedArgs = JSON.parse(JSON.stringify(tc.args));
        var actual = targetFn.apply(null, clonedArgs);
        var passed = __deepEqual(actual, tc.expected);
        results.push({
          id: tc.id,
          passed: passed,
          actualDisplay: __safeDisplay(actual),
          expectedDisplay: __safeDisplay(tc.expected),
          errorMessage: null
        });
      } catch (err) {
        results.push({
          id: tc.id,
          passed: false,
          actualDisplay: 'Error',
          expectedDisplay: __safeDisplay(tc.expected),
          errorMessage: (err && err.name ? err.name + ': ' : '') + (err && err.message ? err.message : String(err))
        });
      }
    }

    return JSON.stringify({
      missingFunction: false,
      functionName: ${JSON.stringify(safeFnName)},
      results: results
    });
  })();`;
}

function buildScriptHarness(exam, userCode, testCases) {
  const outputMode = exam.outputMode === 'logs' ? 'logs' : 'var';
  const rawVar = String(exam.outputVar || 'result').replace(/[^a-zA-Z0-9_$]/g, '') || 'result';
  const outputVars = Array.isArray(exam.outputVars)
    ? exam.outputVars.map((v) => String(v || '').replace(/[^a-zA-Z0-9_$]/g, '')).filter(Boolean)
    : [];

  const serializedCases = JSON.stringify(
    testCases.map((tc) => ({
      id: tc.id,
      vars: tc.vars || {},
      expected: tc.expected,
    }))
  );

  const returnExpr =
    outputMode === 'logs'
      ? 'return __tcLogs.join("\\n");'
      : outputVars.length > 0
        ? `return { ${outputVars
            .map((v) => `${JSON.stringify(v)}: (typeof ${v} !== "undefined" ? ${v} : undefined)`)
            .join(', ')} };`
        : `return (typeof ${rawVar} !== "undefined" ? ${rawVar} : undefined);`;

  return `return (function () {
    function __deepEqual(a, b) {
      if (Object.is(a, b)) return true;
      if (typeof a === 'number' && typeof b === 'number' && Math.abs(a - b) < 1e-9) return true;
      if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
      if (Array.isArray(a) !== Array.isArray(b)) return false;
      if (Array.isArray(a)) {
        if (a.length !== b.length) return false;
        for (var i = 0; i < a.length; i += 1) {
          if (!__deepEqual(a[i], b[i])) return false;
        }
        return true;
      }
      var keysA = Object.keys(a);
      var keysB = Object.keys(b);
      if (keysA.length !== keysB.length) return false;
      for (var k = 0; k < keysA.length; k += 1) {
        var key = keysA[k];
        if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
        if (!__deepEqual(a[key], b[key])) return false;
      }
      return true;
    }

    function __safeDisplay(val) {
      if (val === undefined) return 'undefined';
      try {
        return JSON.stringify(val);
      } catch (e) {
        return String(val);
      }
    }

    function __formatLogArg(val) {
      if (val === null) return 'null';
      if (val === undefined) return 'undefined';
      if (typeof val === 'string') return val;
      if (typeof val === 'number' || typeof val === 'boolean' || typeof val === 'bigint') return String(val);
      try {
        return JSON.stringify(val);
      } catch (e) {
        return String(val);
      }
    }

    var userSource = ${JSON.stringify(String(userCode || ''))};
    var cases = ${serializedCases};
    var results = [];

    for (var i = 0; i < cases.length; i += 1) {
      var tc = cases[i];
      var tcLogs = [];
      var tcConsole = {
        log: function () {
          var parts = [];
          for (var j = 0; j < arguments.length; j += 1) parts.push(__formatLogArg(arguments[j]));
          tcLogs.push(parts.join(' '));
        },
        info: function () {
          var parts = [];
          for (var j = 0; j < arguments.length; j += 1) parts.push(__formatLogArg(arguments[j]));
          tcLogs.push(parts.join(' '));
        },
        warn: function () {
          var parts = [];
          for (var j = 0; j < arguments.length; j += 1) parts.push(__formatLogArg(arguments[j]));
          tcLogs.push(parts.join(' '));
        },
        error: function () {
          var parts = [];
          for (var j = 0; j < arguments.length; j += 1) parts.push(__formatLogArg(arguments[j]));
          tcLogs.push(parts.join(' '));
        }
      };

      var varsObj = tc.vars || {};
      var varKeys = Object.keys(varsObj).filter(function (k) {
        return /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k);
      });
      var varVals = varKeys.map(function (k) {
        return varsObj[k] === undefined ? undefined : JSON.parse(JSON.stringify(varsObj[k]));
      });

      var innerBody =
        'return function(console, __tcLogs, fetch, XMLHttpRequest, WebSocket, EventSource, importScripts, Worker, SharedWorker, window, document, parent, top) {\\n"use strict";\\n' +
        userSource +
        '\\n;' +
        ${JSON.stringify(returnExpr)} +
        '\\n};';

      var innerRunner;
      try {
        var outerFactory = Function.apply(null, varKeys.concat([innerBody]));
        innerRunner = outerFactory.apply(null, varVals);
      } catch (syntaxErr) {
        return JSON.stringify({
          syntaxError: {
            name: syntaxErr && syntaxErr.name ? String(syntaxErr.name) : 'SyntaxError',
            message: syntaxErr && syntaxErr.message ? String(syntaxErr.message) : String(syntaxErr)
          },
          results: []
        });
      }

      try {
        var actual = innerRunner(
          tcConsole,
          tcLogs,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined
        );
        var passed = __deepEqual(actual, tc.expected);
        results.push({
          id: tc.id,
          passed: passed,
          actualDisplay: __safeDisplay(actual),
          expectedDisplay: __safeDisplay(tc.expected),
          errorMessage: null
        });
      } catch (err) {
        results.push({
          id: tc.id,
          passed: false,
          actualDisplay: 'Error',
          expectedDisplay: __safeDisplay(tc.expected),
          errorMessage: (err && err.name ? err.name + ': ' : '') + (err && err.message ? err.message : String(err))
        });
      }
    }

    return JSON.stringify({
      missingFunction: false,
      results: results
    });
  })();`;
}

function formatInputDisplay(meta) {
  if (meta.vars && typeof meta.vars === 'object') {
    const entries = Object.entries(meta.vars);
    if (entries.length === 0) return 'script';
    return entries
      .map(([k, v]) => `${k} = ${v === undefined ? 'undefined' : JSON.stringify(v)}`)
      .join(', ');
  }
  return JSON.stringify(meta.args);
}

export async function runProblemTests(problem, userCode, options = {}) {
  const includeHidden = options.includeHidden !== false;
  const visibleCases = (problem.visibleTests || []).map((tc) => ({
    ...tc,
    hidden: false,
  }));
  const hiddenCases = includeHidden
    ? (problem.hiddenTests || []).map((tc) => ({
        ...tc,
        hidden: true,
      }))
    : [];

  const allCases = [...visibleCases, ...hiddenCases];
  const isScriptMode = problem?.mode === 'script';
  const harnessCode = isScriptMode
    ? buildScriptHarness(problem, userCode, allCases)
    : buildProblemHarness(problem.functionName, allCases);

  const sandboxResult = await runJavaScriptInSandbox(isScriptMode ? '' : userCode, {
    timeoutMs: 3000,
    harnessCode,
  });

  if (!sandboxResult.ok) {
    return {
      ok: false,
      passed: false,
      passedCount: 0,
      totalCount: allCases.length,
      durationMs: sandboxResult.durationMs,
      timedOut: sandboxResult.timedOut,
      logs: sandboxResult.logs || [],
      error: sandboxResult.error,
      missingFunction: false,
      testResults: [],
    };
  }

  let parsed = null;
  try {
    parsed = typeof sandboxResult.rawReturn === 'string'
      ? JSON.parse(sandboxResult.rawReturn)
      : sandboxResult.rawReturn;
  } catch {
    parsed = null;
  }

  if (parsed?.syntaxError) {
    return {
      ok: false,
      passed: false,
      passedCount: 0,
      totalCount: allCases.length,
      durationMs: sandboxResult.durationMs,
      timedOut: false,
      logs: sandboxResult.logs || [],
      error: parsed.syntaxError,
      missingFunction: false,
      testResults: [],
    };
  }

  if (!parsed || !Array.isArray(parsed.results)) {
    return {
      ok: false,
      passed: false,
      passedCount: 0,
      totalCount: allCases.length,
      durationMs: sandboxResult.durationMs,
      timedOut: false,
      logs: sandboxResult.logs || [],
      error: {
        name: 'HarnessError',
        message: 'Unable to parse test runner output. Check for early top-level return statements.',
      },
      missingFunction: false,
      testResults: [],
    };
  }

  if (parsed.missingFunction) {
    return {
      ok: true,
      passed: false,
      passedCount: 0,
      totalCount: allCases.length,
      durationMs: sandboxResult.durationMs,
      timedOut: false,
      logs: sandboxResult.logs || [],
      error: {
        name: 'ReferenceError',
        message: `Expected function "${problem.functionName}" was not defined.`,
      },
      missingFunction: true,
      testResults: [],
    };
  }

  const caseMetaById = new Map(allCases.map((tc) => [tc.id, tc]));
  const testResults = parsed.results.map((res, index) => {
    const meta = caseMetaById.get(res.id) || {};
    const isHidden = Boolean(meta.hidden);
    return {
      id: res.id,
      index: index + 1,
      hidden: isHidden,
      label: meta.label || null,
      inputDisplay: isHidden ? null : formatInputDisplay(meta),
      passed: Boolean(res.passed),
      actualDisplay: isHidden ? null : res.actualDisplay,
      expectedDisplay: isHidden ? null : res.expectedDisplay,
      errorMessage: isHidden && res.errorMessage ? 'Runtime error in hidden test' : res.errorMessage,
    };
  });

  const passedCount = testResults.filter((r) => r.passed).length;
  const totalCount = testResults.length;

  return {
    ok: true,
    passed: totalCount > 0 && passedCount === totalCount,
    passedCount,
    totalCount,
    durationMs: sandboxResult.durationMs,
    timedOut: false,
    logs: sandboxResult.logs || [],
    error: null,
    missingFunction: false,
    testResults,
  };
}
