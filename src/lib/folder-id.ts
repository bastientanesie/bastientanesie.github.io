import { isKebabCase } from "./kebab-case";

export type EntryKind = "Post" | "Project";

export function folderIdFromEntry(kind: EntryKind, entry: string): string {
  const id = entry.split("/")[0] ?? entry;
  if (!isKebabCase(id)) {
    throw new Error(`${kind} folder "${id}" must be kebab-case`);
  }
  return id;
}
