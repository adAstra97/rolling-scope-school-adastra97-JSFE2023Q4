export const isInstanceOf = <T>(element: unknown, instance: new () => T): element is T => element instanceof instance;
