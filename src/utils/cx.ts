/**
 * Joins class names, skipping empty ones:
 *   cx(styles.button, isActive && styles.active)  →  "button_x1 active_x2" or "button_x1"
 */
export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}
