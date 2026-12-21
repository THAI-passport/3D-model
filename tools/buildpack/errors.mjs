// errors.mjs - one error type with a stable code. Codes are part of the spec (docs/BUILDPACK_SPEC.md, "Error codes").
export class PackError extends Error {
  constructor(code, message, where = '') {
    super(message);
    this.name = 'PackError';
    this.code = code;
    this.where = where;
  }
}
export const fail = (code, message, where = '') => { throw new PackError(code, message, where); };
