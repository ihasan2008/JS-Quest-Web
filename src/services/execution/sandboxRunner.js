import { generateId } from '../../utils/id.js';

const SANDBOX_CHANNEL = 'JS_QUEST_SANDBOX';
const DEFAULT_TIMEOUT_MS = 2500;
const MAX_LOGS = 200;
const MAX_OUTPUT_CHARS = 24000;

function sandboxWorkerBootstrap(MAX_LOGS, MAX_CHARS) {
  'use strict';

  function safeFormat(val, depth, seen) {
    if (depth === void 0) depth = 0;
    if (seen === void 0) seen = new WeakSet();
    if (val === null) return 'null';
    if (val === undefined) return 'undefined';
    var t = typeof val;
    if (t === 'string') return val;
    if (t === 'number' || t === 'boolean' || t === 'bigint') return String(val);
    if (t === 'symbol') return val.toString();
    if (t === 'function') return '[Function' + (val.name ? ': ' + val.name : '') + ']';
    if (val instanceof Error) return val.name + ': ' + val.message;
    if (val instanceof Date) return isNaN(val.getTime()) ? 'Invalid Date' : val.toISOString();
    if (val instanceof RegExp) return val.toString();
    if (depth >= 3) return Array.isArray(val) ? '[Array]' : '[Object]';
    if (t === 'object') {
      if (seen.has(val)) return '[Circular]';
      seen.add(val);
      if (Array.isArray(val)) {
        var items = [];
        var lim = Math.min(val.length, 50);
        for (var i = 0; i < lim; i++) {
          items.push(
            typeof val[i] === 'string' ? JSON.stringify(val[i]) : safeFormat(val[i], depth + 1, seen)
          );
        }
        if (val.length > 50) items.push('...(' + (val.length - 50) + ' more)');
        return '[' + items.join(', ') + ']';
      }
      var keys = Object.keys(val);
      var parts = [];
      var klim = Math.min(keys.length, 30);
      for (var k = 0; k < klim; k++) {
        var key = keys[k];
        var v = val[key];
        parts.push(key + ': ' + (typeof v === 'string' ? JSON.stringify(v) : safeFormat(v, depth + 1, seen)));
      }
      if (keys.length > 30) parts.push('...');
      return '{ ' + parts.join(', ') + ' }';
    }
    return String(val);
  }

  function safeCloneableReturn(val) {
    if (val === null || val === undefined) return val;
    var t = typeof val;
    if (t === 'string' || t === 'number' || t === 'boolean') return val;
    return undefined;
  }

  self.onmessage = function (ev) {
    var payload = ev.data || {};
    var logs = [];
    var totalChars = 0;
    var truncated = false;

    function pushLog(level, args) {
      if (logs.length >= MAX_LOGS || totalChars >= MAX_CHARS) {
        truncated = true;
        return;
      }
      var textParts = [];
      for (var i = 0; i < args.length; i++) {
        textParts.push(safeFormat(args[i]));
      }
      var text = textParts.join(' ');
      if (totalChars + text.length > MAX_CHARS) {
        text = text.slice(0, Math.max(0, MAX_CHARS - totalChars)) + '...';
        truncated = true;
      }
      totalChars += text.length;
      logs.push({ level: level, text: text });
    }

    var sandboxConsole = {
      log: function () {
        pushLog('log', arguments);
      },
      info: function () {
        pushLog('info', arguments);
      },
      warn: function () {
        pushLog('warn', arguments);
      },
      error: function () {
        pushLog('error', arguments);
      },
      dir: function (v) {
        pushLog('log', [v]);
      },
      table: function (v) {
        pushLog('log', [v]);
      },
    };

    var t0 = performance.now();
    try {
      var code = String(payload.code || '');
      var harness = String(payload.harnessCode || '');
      var sampleVars = payload.sampleVars && typeof payload.sampleVars === 'object' ? payload.sampleVars : null;
      var outputVar = typeof payload.outputVar === 'string' && /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(payload.outputVar)
        ? payload.outputVar
        : 'result';
      var result;
      if (sampleVars && !harness) {
        var varKeys = Object.keys(sampleVars).filter(function (k) {
          return /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k);
        });
        var varVals = varKeys.map(function (k) {
          return sampleVars[k];
        });
        var innerSource =
          'return function(console, fetch, XMLHttpRequest, WebSocket, EventSource, importScripts, Worker, SharedWorker) {\n"use strict";\n' +
          code +
          '\n;return (typeof ' +
          outputVar +
          ' !== "undefined" ? ' +
          outputVar +
          ' : undefined);\n};';
        var outerFactory = Function.apply(null, varKeys.concat([innerSource]));
        var innerRunner = outerFactory.apply(null, varVals);
        result = innerRunner(
          sandboxConsole,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined
        );
      } else {
        var fullSource = harness ? code + '\n;' + harness : code;
        var runner = new Function(
          'console',
          'fetch',
          'XMLHttpRequest',
          'WebSocket',
          'EventSource',
          'importScripts',
          'Worker',
          'SharedWorker',
          '"use strict";\n' + fullSource
        );
        result = runner(
          sandboxConsole,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined
        );
      }
      var durationMs = Math.round(performance.now() - t0);
      self.postMessage({
        ok: true,
        logs: logs,
        truncated: truncated,
        returnValue: result !== undefined ? safeFormat(result) : undefined,
        rawReturn: safeCloneableReturn(result),
        durationMs: durationMs,
      });
    } catch (err) {
      var dur = Math.round(performance.now() - t0);
      self.postMessage({
        ok: false,
        logs: logs,
        truncated: truncated,
        error: {
          name: err && err.name ? String(err.name) : 'Error',
          message: err && err.message ? String(err.message) : String(err),
        },
        durationMs: dur,
      });
    }
  };
}

function sandboxHostBootstrap(CHANNEL, MAX_LOGS, MAX_CHARS, workerSource) {
  function safeFormatFallback(val, depth, seen) {
    if (depth === void 0) depth = 0;
    if (seen === void 0) seen = new WeakSet();
    if (val === null) return 'null';
    if (val === undefined) return 'undefined';
    var t = typeof val;
    if (t === 'string') return val;
    if (t === 'number' || t === 'boolean' || t === 'bigint') return String(val);
    if (t === 'symbol') return val.toString();
    if (t === 'function') return '[Function' + (val.name ? ': ' + val.name : '') + ']';
    if (val instanceof Error) return val.name + ': ' + val.message;
    if (depth >= 3) return Array.isArray(val) ? '[Array]' : '[Object]';
    if (t === 'object') {
      if (seen.has(val)) return '[Circular]';
      seen.add(val);
      if (Array.isArray(val)) {
        var items = [];
        var lim = Math.min(val.length, 50);
        for (var i = 0; i < lim; i++) {
          items.push(
            typeof val[i] === 'string'
              ? JSON.stringify(val[i])
              : safeFormatFallback(val[i], depth + 1, seen)
          );
        }
        return '[' + items.join(', ') + ']';
      }
      var keys = Object.keys(val);
      var parts = [];
      var klim = Math.min(keys.length, 30);
      for (var k = 0; k < klim; k++) {
        var key = keys[k];
        var v = val[key];
        parts.push(
          key + ': ' + (typeof v === 'string' ? JSON.stringify(v) : safeFormatFallback(v, depth + 1, seen))
        );
      }
      return '{ ' + parts.join(', ') + ' }';
    }
    return String(val);
  }

  function safeCloneableReturn(val) {
    if (val === null || val === undefined) return val;
    var t = typeof val;
    if (t === 'string' || t === 'number' || t === 'boolean') return val;
    return undefined;
  }

  function runFallbackDirect(data) {
    var logs = [];
    var totalChars = 0;
    var truncated = false;

    function pushLog(level, args) {
      if (logs.length >= MAX_LOGS || totalChars >= MAX_CHARS) {
        truncated = true;
        return;
      }
      var parts = [];
      for (var i = 0; i < args.length; i++) {
        parts.push(safeFormatFallback(args[i]));
      }
      var text = parts.join(' ');
      if (totalChars + text.length > MAX_CHARS) {
        text = text.slice(0, Math.max(0, MAX_CHARS - totalChars)) + '...';
        truncated = true;
      }
      totalChars += text.length;
      logs.push({ level: level, text: text });
    }

    var sandboxConsole = {
      log: function () {
        pushLog('log', arguments);
      },
      info: function () {
        pushLog('info', arguments);
      },
      warn: function () {
        pushLog('warn', arguments);
      },
      error: function () {
        pushLog('error', arguments);
      },
      dir: function (v) {
        pushLog('log', [v]);
      },
      table: function (v) {
        pushLog('log', [v]);
      },
    };

    var t0 = performance.now();
    try {
      var code = String(data.code || '');
      var harness = String(data.harnessCode || '');
      var sampleVars = data.sampleVars && typeof data.sampleVars === 'object' ? data.sampleVars : null;
      var outputVar = typeof data.outputVar === 'string' && /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(data.outputVar)
        ? data.outputVar
        : 'result';
      var res;
      if (sampleVars && !harness) {
        var varKeys = Object.keys(sampleVars).filter(function (k) {
          return /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k);
        });
        var varVals = varKeys.map(function (k) {
          return sampleVars[k];
        });
        var innerSource =
          'return function(console, fetch, XMLHttpRequest, WebSocket, EventSource, window, document, parent, top) {\n"use strict";\n' +
          code +
          '\n;return (typeof ' +
          outputVar +
          ' !== "undefined" ? ' +
          outputVar +
          ' : undefined);\n};';
        var outerFactory = Function.apply(null, varKeys.concat([innerSource]));
        var innerRunner = outerFactory.apply(null, varVals);
        res = innerRunner(
          sandboxConsole,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined
        );
      } else {
        var fullSource = harness ? code + '\n;' + harness : code;
        var fn = new Function(
          'console',
          'fetch',
          'XMLHttpRequest',
          'WebSocket',
          'EventSource',
          'window',
          'document',
          'parent',
          'top',
          '"use strict";\n' + fullSource
        );
        res = fn(
          sandboxConsole,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined
        );
      }
      window.parent.postMessage(
        {
          channel: CHANNEL,
          runId: data.runId,
          ok: true,
          logs: logs,
          truncated: truncated,
          returnValue: res !== undefined ? safeFormatFallback(res) : undefined,
          rawReturn: safeCloneableReturn(res),
          durationMs: Math.round(performance.now() - t0),
        },
        '*'
      );
    } catch (err) {
      window.parent.postMessage(
        {
          channel: CHANNEL,
          runId: data.runId,
          ok: false,
          logs: logs,
          truncated: truncated,
          error: {
            name: err && err.name ? String(err.name) : 'Error',
            message: err && err.message ? String(err.message) : String(err),
          },
          durationMs: Math.round(performance.now() - t0),
        },
        '*'
      );
    }
  }

  window.addEventListener('message', function (event) {
    var data = event.data;
    if (!data || data.channel !== CHANNEL || !data.runId) return;
    try {
      var blob = new Blob([workerSource], { type: 'application/javascript' });
      var url = URL.createObjectURL(blob);
      var worker = new Worker(url);
      worker.onmessage = function (wEv) {
        URL.revokeObjectURL(url);
        worker.terminate();
        window.parent.postMessage(
          Object.assign({ channel: CHANNEL, runId: data.runId }, wEv.data),
          '*'
        );
      };
      worker.onerror = function (wErr) {
        URL.revokeObjectURL(url);
        worker.terminate();
        window.parent.postMessage(
          {
            channel: CHANNEL,
            runId: data.runId,
            ok: false,
            logs: [],
            error: {
              name: 'RuntimeError',
              message: wErr && wErr.message ? wErr.message : 'Sandbox worker error',
            },
            durationMs: 0,
          },
          '*'
        );
      };
      worker.postMessage({
        code: data.code,
        harnessCode: data.harnessCode,
        sampleVars: data.sampleVars || null,
        outputVar: data.outputVar || 'result',
      });
    } catch (e) {
      runFallbackDirect(data);
    }
  });

  window.parent.postMessage({ channel: CHANNEL, ready: true }, '*');
}

function buildSandboxSrcdoc() {
  const workerSource = `(${sandboxWorkerBootstrap.toString()})(${MAX_LOGS}, ${MAX_OUTPUT_CHARS});`;
  const serializedWorkerSource = JSON.stringify(workerSource).replace(/</g, '\\u003c');
  const serializedChannel = JSON.stringify(SANDBOX_CHANNEL);
  const hostSource = `(${sandboxHostBootstrap.toString()})(${serializedChannel}, ${MAX_LOGS}, ${MAX_OUTPUT_CHARS}, ${serializedWorkerSource});`;

  return `<!doctype html>
<html>
<head><meta charset="utf-8" /></head>
<body>
<script>
${hostSource}
</script>
</body>
</html>`;
}

export function runJavaScriptInSandbox(code, options = {}) {
  const timeoutMs = typeof options.timeoutMs === 'number' ? options.timeoutMs : DEFAULT_TIMEOUT_MS;
  const harnessCode = typeof options.harnessCode === 'string' ? options.harnessCode : '';
  const sampleVars = options.sampleVars && typeof options.sampleVars === 'object' ? options.sampleVars : null;
  const outputVar = typeof options.outputVar === 'string' ? options.outputVar : 'result';
  const runId = generateId('run');

  return new Promise((resolve) => {
    if (typeof document === 'undefined') {
      resolve({
        ok: false,
        logs: [],
        error: { name: 'EnvironmentError', message: 'Sandbox requires a browser/WebView environment.' },
        durationMs: 0,
        timedOut: false,
      });
      return;
    }

    const iframe = document.createElement('iframe');
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.setAttribute('aria-hidden', 'true');
    iframe.tabIndex = -1;
    iframe.style.display = 'none';

    let settled = false;
    let timerId = null;

    const cleanup = () => {
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }
      window.removeEventListener('message', handleMessage);
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    };

    const finish = (result) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(result);
    };

    const handleMessage = (event) => {
      if (event.source !== iframe.contentWindow) return;
      const data = event.data;
      if (!data || data.channel !== SANDBOX_CHANNEL) return;

      if (data.ready) {
        iframe.contentWindow?.postMessage(
          {
            channel: SANDBOX_CHANNEL,
            runId,
            code: String(code || ''),
            harnessCode,
            sampleVars,
            outputVar,
          },
          '*'
        );
        return;
      }

      if (data.runId === runId) {
        finish({
          ok: Boolean(data.ok),
          logs: Array.isArray(data.logs) ? data.logs : [],
          truncated: Boolean(data.truncated),
          returnValue: data.returnValue,
          rawReturn: data.rawReturn,
          error: data.error || null,
          durationMs: typeof data.durationMs === 'number' ? data.durationMs : 0,
          timedOut: false,
        });
      }
    };

    window.addEventListener('message', handleMessage);

    timerId = setTimeout(() => {
      finish({
        ok: false,
        logs: [],
        error: {
          name: 'TimeoutError',
          message: `Execution timed out after ${timeoutMs}ms (possible infinite loop).`,
        },
        durationMs: timeoutMs,
        timedOut: true,
      });
    }, timeoutMs);

    iframe.srcdoc = buildSandboxSrcdoc();
    document.body.appendChild(iframe);
  });
}
