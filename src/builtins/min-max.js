// L045-min-max: max, min over arrays and sets.
import { CODES, regoError } from '../core/errors.js';
import { defineBuiltin } from '../core/registry.js';
import { compare, isArray, isSet, typeName } from '../core/value.js';

function elementsOf(collection, name) {
  if (isArray(collection)) return collection;
  if (isSet(collection)) return Array.from(collection.values());
  throw regoError(
    CODES.evalBuiltin,
    `${name}: operand 1 must be array or set but got ${typeName(collection)}`,
  );
}

function extremum(vals, pickBest, name) {
  const [collection] = vals;
  const items = elementsOf(collection, name);
  if (items.length === 0) return undefined;
  let best = items[0];
  for (let i = 1; i < items.length; i += 1) {
    if (pickBest(compare(items[i], best))) best = items[i];
  }
  return best;
}

defineBuiltin('max', {
  fn: (vals, bctx) => extremum(vals, (cmp) => cmp > 0, bctx?.name ?? 'max'),
});

defineBuiltin('min', {
  fn: (vals, bctx) => extremum(vals, (cmp) => cmp < 0, bctx?.name ?? 'min'),
});
