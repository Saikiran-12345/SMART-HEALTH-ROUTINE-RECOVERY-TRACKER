import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Utility function to merge tailwind classes safely
 * Combines the functionality of clsx and tailwind-merge
 * 
 * @param inputs - Array of class values to merge
 * @returns Merged tailwind classes string
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
