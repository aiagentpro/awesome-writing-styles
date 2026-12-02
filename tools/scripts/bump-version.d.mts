/** Writes `version` into every versioned file under `root`. Returns the files it changed. */
export function bumpVersion(root: string, version: string): string[];
