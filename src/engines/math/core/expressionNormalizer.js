import { NODE_TYPES } from './expressionParser.js';

/**
 * Extrae el conjunto de nombres de variables presentes en un AST.
 */
export function extractVariables(ast) {
  const vars = new Set();
  function visit(node) {
    if (!node) return;
    if (node.type === NODE_TYPES.VARIABLE) vars.add(node.name);
    if (node.arg) visit(node.arg);
    if (node.left) visit(node.left);
    if (node.right) visit(node.right);
  }
  visit(ast);
  return Array.from(vars).sort();
}

/**
 * Evalúa un AST de forma segura (sin eval) para un mapa de variables dado.
 * Devuelve { ok: boolean, value: number | null, reason?: string }.
 */
export function evaluateAst(ast, env = {}) {
  function evalNode(node) {
    switch (node.type) {
      case NODE_TYPES.NUMBER:
        return node.value;
      case NODE_TYPES.CONSTANT:
        return node.value;
      case NODE_TYPES.VARIABLE: {
        if (!Object.prototype.hasOwnProperty.call(env, node.name)) {
          throw new Error(`DOMAIN_OR_VAR: Variable no definida "${node.name}"`);
        }
        return env[node.name];
      }
      case NODE_TYPES.UNARY:
        return -evalNode(node.arg);
      case NODE_TYPES.ABS:
        return Math.abs(evalNode(node.arg));
      case NODE_TYPES.CALL: {
        const v = evalNode(node.arg);
        switch (node.name) {
          case 'sqrt':
            if (v < -1e-12) throw new Error('DOMAIN: Raíz cuadrada de número negativo');
            return Math.sqrt(Math.max(0, v));
          case 'abs':
            return Math.abs(v);
          case 'sin':
            return Math.sin(v);
          case 'cos':
            return Math.cos(v);
          case 'tan': {
            const c = Math.cos(v);
            if (Math.abs(c) < 1e-12) throw new Error('DOMAIN: Tangente indefinida');
            return Math.tan(v);
          }
          case 'log':
          case 'ln':
            if (v <= 1e-12) throw new Error('DOMAIN: Logaritmo de número no positivo');
            return Math.log(v);
          case 'exp':
            return Math.exp(v);
          default:
            throw new Error(`Función no soportada: ${node.name}`);
        }
      }
      case NODE_TYPES.BINARY: {
        const l = evalNode(node.left);
        const r = evalNode(node.right);
        switch (node.op) {
          case '+': return l + r;
          case '-': return l - r;
          case '*': return l * r;
          case '/':
            if (Math.abs(r) < 1e-12) throw new Error('DOMAIN: División por cero');
            return l / r;
          case '^': {
            if (l < 0 && !Number.isInteger(r)) {
              throw new Error('DOMAIN: Potencia no entera de base negativa');
            }
            if (Math.abs(l) < 1e-12 && r < 0) {
              throw new Error('DOMAIN: Cero elevado a exponente negativo');
            }
            return Math.pow(l, r);
          }
          default:
            throw new Error(`Operador no soportado: ${node.op}`);
        }
      }
      case NODE_TYPES.RELATION:
        throw new Error('No se puede evaluar numéricamente una relación sin especificar el modo');
      default:
        throw new Error(`Nodo AST desconocido: ${node.type}`);
    }
  }

  try {
    const val = evalNode(ast);
    if (!Number.isFinite(val)) {
      return { ok: false, value: null, reason: 'Resultado no finito' };
    }
    return { ok: true, value: val };
  } catch (err) {
    return { ok: false, value: null, reason: err.message };
  }
}

/**
 * Serializa un AST a una forma canónica legible para comparaciones estructurales y reportes.
 */
export function astToCanonicalString(node) {
  if (!node) return '';
  switch (node.type) {
    case NODE_TYPES.NUMBER:
      return String(node.value);
    case NODE_TYPES.CONSTANT:
      return node.name;
    case NODE_TYPES.VARIABLE:
      return node.name;
    case NODE_TYPES.UNARY:
      return `(-${astToCanonicalString(node.arg)})`;
    case NODE_TYPES.ABS:
      return `|${astToCanonicalString(node.arg)}|`;
    case NODE_TYPES.CALL:
      return `${node.name}(${astToCanonicalString(node.arg)})`;
    case NODE_TYPES.BINARY:
      return `(${astToCanonicalString(node.left)}${node.op}${astToCanonicalString(node.right)})`;
    case NODE_TYPES.RELATION:
      return `${astToCanonicalString(node.left)} ${node.op} ${astToCanonicalString(node.right)}`;
    default:
      return '';
  }
}
