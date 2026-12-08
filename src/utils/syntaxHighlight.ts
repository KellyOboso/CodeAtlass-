export type TokenKind =
  | 'plain'
  | 'comment'
  | 'string'
  | 'keyword'
  | 'number'
  | 'function'
  | 'type'
  | 'tag'
  | 'operator';

export interface CodeToken {
  kind: TokenKind;
  text: string;
}

const KEYWORDS = new Set([
  'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'switch',
  'case', 'default', 'break', 'continue', 'throw', 'try', 'catch', 'finally', 'new',
  'class', 'extends', 'import', 'from', 'export', 'type', 'interface', 'async', 'await',
  'satisfies', 'typeof', 'instanceof', 'in', 'of', 'void', 'null', 'undefined', 'true',
  'false', 'def', 'yield', 'with', 'as', 'pass', 'raise', 'elif', 'and', 'or', 'not',
  'is', 'None', 'True', 'False', 'SELECT', 'FROM', 'WHERE', 'AND', 'OR', 'ORDER', 'BY',
  'LIMIT', 'CREATE', 'INDEX', 'CONCURRENTLY', 'ON', 'INCLUDE', 'EXPLAIN', 'ANALYZE',
  'BUFFERS', 'DESC', 'ASC', 'AS', 'COPY', 'RUN', 'FROM', 'WORKDIR', 'ENV', 'USER',
  'EXPOSE', 'CMD', 'set', 'git', 'fetch', 'rebase', 'push', 'checkout', 'reflog',
]);

const TYPES = new Set([
  'Promise', 'Array', 'Map', 'Set', 'WeakMap', 'Error', 'AbortController', 'Request',
  'Response', 'NextFunction', 'Record', 'Protocol', 'ParamSpec', 'TypeVar', 'Iterator',
  'BaseModel', 'Field', 'Depends', 'FastAPI', 'HTTPException', 'Annotated', 'Counter',
  'deque', 'Path', 'Pipeline', 'ColumnTransformer', 'StandardScaler', 'OneHotEncoder',
  'SimpleImputer', 'StratifiedKFold', 'nn', 'torch', 'np', 'pd', 'F', 'dataclass',
  'str', 'int', 'float', 'bool', 'bytes', 'list', 'dict', 'object', 'string', 'number',
  'boolean', 'unknown', 'never',
]);

export function tokenizeCodeLine(line: string, language: string): CodeToken[] {
  if (!line) return [{ kind: 'plain', text: '' }];

  const tokens: CodeToken[] = [];
  let i = 0;

  const pushToken = (kind: TokenKind, text: string) => {
    if (!text) return;
    const prev = tokens[tokens.length - 1];
    if (prev && prev.kind === kind) {
      prev.text += text;
    } else {
      tokens.push({ kind, text });
    }
  };

  while (i < line.length) {
    // Line comments: //, #, --, /*
    if (
      (line[i] === '/' && line[i + 1] === '/') ||
      (line[i] === '#' && language !== 'css') ||
      (language === 'sql' && line[i] === '-' && line[i + 1] === '-')
    ) {
      pushToken('comment', line.slice(i));
      break;
    }

    if (line[i] === '/' && line[i + 1] === '*') {
      const end = line.indexOf('*/', i + 2);
      if (end !== -1) {
        pushToken('comment', line.slice(i, end + 2));
        i = end + 2;
        continue;
      }
      pushToken('comment', line.slice(i));
      break;
    }

    if (language === 'html' && line.slice(i, i + 4) === '<!--') {
      const end = line.indexOf('-->', i + 4);
      if (end !== -1) {
        pushToken('comment', line.slice(i, end + 3));
        i = end + 3;
        continue;
      }
      pushToken('comment', line.slice(i));
      break;
    }

    // Strings: ', ", `
    const ch = line[i];
    if (ch === '"' || ch === "'" || ch === '`') {
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === '\\') {
          j += 2;
          continue;
        }
        if (line[j] === ch) {
          j += 1;
          break;
        }
        j += 1;
      }
      pushToken('string', line.slice(i, j));
      i = j;
      continue;
    }

    // HTML / JSX tags
    if (language === 'html' && ch === '<') {
      const match = line.slice(i).match(/^<\/?[a-zA-Z0-9!-]+/);
      if (match) {
        pushToken('tag', match[0]);
        i += match[0].length;
        continue;
      }
    }

    // Decorators / CSS at-rules (@layer, @container, @functools.wraps)
    if (ch === '@') {
      const match = line.slice(i).match(/^@[a-zA-Z_][a-zA-Z0-9_.-]*/);
      if (match) {
        pushToken('keyword', match[0]);
        i += match[0].length;
        continue;
      }
    }

    // Numbers
    if (/[0-9]/.test(ch) && (i === 0 || !/[a-zA-Z_$]/.test(line[i - 1]))) {
      const match = line.slice(i).match(/^[0-9][0-9_.]*(?:ms|s|rem|px|vw|dvh|fr|%)?/);
      if (match) {
        pushToken('number', match[0]);
        i += match[0].length;
        continue;
      }
    }

    // Identifiers / Keywords / Types / Function calls
    if (/[a-zA-Z_$]/.test(ch)) {
      const match = line.slice(i).match(/^[a-zA-Z_$][a-zA-Z0-9_$-]*/);
      if (match) {
        const word = match[0];
        const nextChar = line[i + word.length];
        if (KEYWORDS.has(word)) {
          pushToken('keyword', word);
        } else if (TYPES.has(word)) {
          pushToken('type', word);
        } else if (nextChar === '(') {
          pushToken('function', word);
        } else {
          pushToken('plain', word);
        }
        i += word.length;
        continue;
      }
    }

    // Operators / Punctuation
    if (/[=<>!+\-*/&|?:{}]/.test(ch)) {
      pushToken('operator', ch);
      i += 1;
      continue;
    }

    pushToken('plain', ch);
    i += 1;
  }

  return tokens;
}
