import { sep } from "@tauri-apps/api/path"

export { cn } from "cn"

export function joinSync(baseDir: string, name: string): string {
  return `${baseDir}${sep()}${name}`;
}