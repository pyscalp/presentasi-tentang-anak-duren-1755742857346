/**
 * Utility function to conditionally join Tailwind CSS classes.
 * @param {...(string|boolean|undefined|null)} args - Class names or conditions.
 * @returns {string} - Joined class names.
 */
export function cn(...args) {
  return args.filter(Boolean).join(' ');
}