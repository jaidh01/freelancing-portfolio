type ClassValue =
  | string
  | number
  | null
  | undefined
  | false
  | Record<string, boolean>
  | ClassValue[];

export function clsx(...inputs: ClassValue[]): string {
  const classes: string[] = [];

  const collect = (value: ClassValue) => {
    if (!value) return;

    if (typeof value === "string" || typeof value === "number") {
      classes.push(String(value));
      return;
    }

    if (Array.isArray(value)) {
      value.forEach(collect);
      return;
    }

    Object.entries(value).forEach(([key, enabled]) => {
      if (enabled) classes.push(key);
    });
  };

  inputs.forEach(collect);
  return classes.join(" ");
}
