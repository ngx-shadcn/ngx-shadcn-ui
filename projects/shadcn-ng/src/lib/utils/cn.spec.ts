import { describe, expect, it } from 'vitest';
import { cn } from './cn';

describe('cn()', () => {
  it('merges classes and resolves Tailwind conflicts', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
  });

  it('ignores falsy values', () => {
    expect(cn('text-sm', false && 'hidden', null, undefined, 'font-medium')).toBe('text-sm font-medium');
  });
});
