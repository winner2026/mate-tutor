// Parser matemático determinista por descenso recursivo (cero eval())
// Soporta aritmética, potencias, multiplicación implícita, funciones (sqrt, abs, sin, cos, tan, log, ln, exp),
// valor absoluto |...|, notación LaTeX básica (\sqrt{}, \frac{}{}, \cdot, \left|\right|) y relaciones (=, <, <=, >, >=).

export const NODE_TYPES = {
  NUMBER: 'NUMBER',
  VARIABLE: 'VARIABLE',
  CONSTANT: 'CONSTANT',
  UNARY: 'UNARY',
  BINARY: 'BINARY',
  CALL: 'CALL',
  ABS: 'ABS',
  RELATION: 'RELATION'
};

const CONSTANTS = {
  pi: Math.PI,
  π: Math.PI,
  e: Math.E
};

const FUNCTIONS = new Set(['sqrt', 'abs', 'sin', 'cos', 'tan', 'log', 'ln', 'exp']);

/**
 * Normaliza LaTeX básico y símbolos unicode a una sintaxis uniforme antes de tokenizar.
 */
export function preprocessMathInput(raw) {
  if (typeof raw !== 'string') {
    throw new Error('La expresión debe ser una cadena de texto.');
  }
  let s = raw.trim();
  if (!s) throw new Error('La expresión está vacía.');

  // Quitar delimitadores $...$ o $$...$$
  s = s.replace(/^\$\$|\$\$$/g, '').replace(/^\$|\$$/g, '').trim();

  // Normalizar LaTeX común
  s = s
    .replace(/\\left\s*\|/g, '|')
    .replace(/\\right\s*\|/g, '|')
    .replace(/\\left\s*\(/g, '(')
    .replace(/\\right\s*\)/g, ')')
    .replace(/\\cdot/g, '*')
    .replace(/\\times/g, '*')
    .replace(/\\div/g, '/')
    .replace(/\\le\b/g, '<=')
    .replace(/\\leq\b/g, '<=')
    .replace(/\\ge\b/g, '>=')
    .replace(/\\geq\b/g, '>=')
    .replace(/\\pi\b/g, 'pi')
    .replace(/≤/g, '<=')
    .replace(/≥/g, '>=')
    .replace(/−/g, '-')
    .replace(/×/g, '*')
    .replace(/÷/g, '/');

  // \sqrt{A} -> sqrt(A) y \frac{A}{B} -> ((A)/(B)) en bucle para soportar anidados
  let prev;
  do {
    prev = s;
    s = s.replace(/\\sqrt\s*\{([^{}]+)\}/g, 'sqrt($1)');
    s = s.replace(/\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g, '(($1)/($2))');
  } while (s !== prev);

  // Convertir llaves LaTeX restantes { ... } en paréntesis ( ... )
  s = s.replace(/\{/g, '(').replace(/\}/g, ')');

  // Funciones LaTeX \sin, \cos, \tan, \log, \ln, \exp
  s = s.replace(/\\(sin|cos|tan|log|ln|exp|abs)\b/g, '$1');

  return s;
}

/**
 * Tokenizador matemático con inserción de multiplicación implícita.
 */
export function tokenize(input) {
  const s = preprocessMathInput(input);
  const tokens = [];
  let i = 0;

  while (i < s.length) {
    const ch = s[i];

    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    // Operadores relacionales de 2 caracteres
    if ((ch === '<' || ch === '>') && s[i + 1] === '=') {
      tokens.push({ type: 'REL', value: ch + '=' });
      i += 2;
      continue;
    }
    if (ch === '=' || ch === '<' || ch === '>') {
      tokens.push({ type: 'REL', value: ch });
      i++;
      continue;
    }

    // Números (enteros y decimales)
    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(s[i + 1] || ''))) {
      let numStr = '';
      let dotCount = 0;
      while (i < s.length && (/[0-9]/.test(s[i]) || s[i] === '.')) {
        if (s[i] === '.') dotCount++;
        if (dotCount > 1) throw new Error(`Número mal formado cerca de "${numStr}"`);
        numStr += s[i++];
      }
      tokens.push({ type: 'NUMBER', value: parseFloat(numStr) });
      continue;
    }

    // Identificadores: funciones, constantes o variables
    if (/[a-zA-Zπ]/.test(ch)) {
      let ident = '';
      while (i < s.length && /[a-zA-Z0-9_π]/.test(s[i])) {
        ident += s[i++];
      }
      const lower = ident.toLowerCase();
      if (FUNCTIONS.has(lower)) {
        tokens.push({ type: 'FUNC', value: lower });
      } else if (Object.prototype.hasOwnProperty.call(CONSTANTS, lower)) {
        tokens.push({ type: 'CONST', value: lower });
      } else if (ident.length > 1 && /^[a-zA-Z]+$/.test(ident)) {
        // Separar variables implícitas como "xy" en "x", "*", "y"
        for (let k = 0; k < ident.length; k++) {
          if (k > 0) tokens.push({ type: 'OP', value: '*' });
          tokens.push({ type: 'VAR', value: ident[k] });
        }
        continue;
      } else {
        tokens.push({ type: 'VAR', value: ident });
      }
      continue;
    }

    if ('+-*/^'.includes(ch)) {
      tokens.push({ type: 'OP', value: ch });
      i++;
      continue;
    }

    if (ch === '(' || ch === ')') {
      tokens.push({ type: 'PAREN', value: ch });
      i++;
      continue;
    }

    if (ch === '|') {
      tokens.push({ type: 'BAR', value: '|' });
      i++;
      continue;
    }

    throw new Error(`Carácter no reconocido en expresión matemática: "${ch}"`);
  }

  // Insertar multiplicación implícita: 2x, 2(x+1), (x-3)(x+3), x sqrt(x), |x|x
  const withImplicit = [];
  let absOpen = false;
  for (let idx = 0; idx < tokens.length; idx++) {
    const curr = tokens[idx];
    const prev = withImplicit[withImplicit.length - 1];

    if (prev) {
      const prevCanEndValue =
        prev.type === 'NUMBER' ||
        prev.type === 'VAR' ||
        prev.type === 'CONST' ||
        (prev.type === 'PAREN' && prev.value === ')') ||
        (prev.type === 'BAR' && !absOpen);

      const currCanStartValue =
        curr.type === 'NUMBER' ||
        curr.type === 'VAR' ||
        curr.type === 'CONST' ||
        curr.type === 'FUNC' ||
        (curr.type === 'PAREN' && curr.value === '(') ||
        (curr.type === 'BAR' && !absOpen);

      if (prevCanEndValue && currCanStartValue) {
        withImplicit.push({ type: 'OP', value: '*' });
      }
    }

    if (curr.type === 'BAR') {
      absOpen = !absOpen;
    }
    withImplicit.push(curr);
  }

  return withImplicit;
}

/**
 * Parsea una expresión matemática en un AST.
 */
export function parseExpression(input) {
  const tokens = tokenize(input);
  let pos = 0;

  const peek = () => tokens[pos] || null;
  const consume = () => tokens[pos++] || null;

  function parseRelation() {
    const left = parseAddSub();
    const tok = peek();
    if (tok && tok.type === 'REL') {
      consume();
      const right = parseAddSub();
      if (peek()) {
        throw new Error(`Token inesperado después de la relación: "${peek().value}"`);
      }
      return { type: NODE_TYPES.RELATION, op: tok.value, left, right };
    }
    return left;
  }

  function parseAddSub() {
    let node = parseMulDiv();
    while (peek() && peek().type === 'OP' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value;
      const right = parseMulDiv();
      node = { type: NODE_TYPES.BINARY, op, left: node, right };
    }
    return node;
  }

  function parseMulDiv() {
    let node = parseUnary();
    while (peek() && peek().type === 'OP' && (peek().value === '*' || peek().value === '/')) {
      const op = consume().value;
      const right = parseUnary();
      node = { type: NODE_TYPES.BINARY, op, left: node, right };
    }
    return node;
  }

  function parseUnary() {
    if (peek() && peek().type === 'OP' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value;
      const arg = parseUnary();
      if (op === '+') return arg;
      return { type: NODE_TYPES.UNARY, op: '-', arg };
    }
    return parsePower();
  }

  function parsePower() {
    const base = parsePrimary();
    if (peek() && peek().type === 'OP' && peek().value === '^') {
      consume();
      const exponent = parseUnary();
      return { type: NODE_TYPES.BINARY, op: '^', left: base, right: exponent };
    }
    return base;
  }

  function parsePrimary() {
    const tok = peek();
    if (!tok) {
      throw new Error('Fin inesperado de la expresión.');
    }

    if (tok.type === 'NUMBER') {
      consume();
      return { type: NODE_TYPES.NUMBER, value: tok.value };
    }

    if (tok.type === 'CONST') {
      consume();
      return { type: NODE_TYPES.CONSTANT, name: tok.value, value: CONSTANTS[tok.value] };
    }

    if (tok.type === 'VAR') {
      consume();
      return { type: NODE_TYPES.VARIABLE, name: tok.value };
    }

    if (tok.type === 'FUNC') {
      const fnName = consume().value;
      const open = peek();
      if (!open || open.type !== 'PAREN' || open.value !== '(') {
        throw new Error(`Se esperaba "(" después de la función "${fnName}".`);
      }
      consume();
      const arg = parseAddSub();
      const close = peek();
      if (!close || close.type !== 'PAREN' || close.value !== ')') {
        throw new Error(`Falta ")" de cierre para "${fnName}(...)".`);
      }
      consume();
      return { type: NODE_TYPES.CALL, name: fnName, arg };
    }

    if (tok.type === 'PAREN' && tok.value === '(') {
      consume();
      const inner = parseAddSub();
      const close = peek();
      if (!close || close.type !== 'PAREN' || close.value !== ')') {
        throw new Error('Falta paréntesis de cierre ")".');
      }
      consume();
      return inner;
    }

    if (tok.type === 'BAR') {
      consume();
      const inner = parseAddSub();
      const close = peek();
      if (!close || close.type !== 'BAR') {
        throw new Error('Falta barra de cierre "|" para valor absoluto.');
      }
      consume();
      return { type: NODE_TYPES.ABS, arg: inner };
    }

    throw new Error(`Token inesperado: "${tok.value}"`);
  }

  const ast = parseRelation();
  if (pos < tokens.length) {
    throw new Error(`No se pudo interpretar completamente la expresión cerca de "${tokens[pos].value}".`);
  }
  return ast;
}
