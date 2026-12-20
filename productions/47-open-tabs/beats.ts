/** Timing helpers for Director staging beats (`When` + `do`). */
import type { Beat, When } from "@anime-studio/director";

/** Start of a line (+ offset seconds). */
export const L = (line: number, offset = 0): When => (offset ? { line, offset } : { line });
/** A word of a line (+ offset seconds). */
export const Wd = (line: number, word: string, offset = 0): When => (offset ? { line, word, offset } : { line, word });
/** End of a line (+ offset seconds). */
export const En = (line: number, offset = 0): When => (offset ? { line, end: true, offset } : { line, end: true });
/** A beat at `when` doing `what`, with fields `f`. */
export const bt = (when: When, what: string, f: Record<string, unknown> = {}): Beat => ({ ...when, do: what, ...f });
