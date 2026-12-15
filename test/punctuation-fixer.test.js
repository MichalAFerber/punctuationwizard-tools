import test from 'node:test';
import assert from 'node:assert/strict';
import { transforms } from '../features/punctuation-fixer.js';

// "Fix everything" is the Punctuation Fixer's primary action. This one input
// fails if the ellipsis, repeat, space-before, space-after, or space-collapse
// stage is dropped, and its URL keeps its comma only while the shield works.
test('fixAll repairs ellipses, spacing, and doubled marks but leaves URLs alone', () => {
  assert.equal(
    transforms.fixAll('Wait . . . . what ,really !!See https://a.com/b,c  now.'),
    'Wait... what, really! See https://a.com/b,c now.',
  );
});
