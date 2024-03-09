export const isNotNullable = <T>(value: T): value is NonNullable<T> => value != null;

export const isInstanceOf = <T>(element: unknown, instance: new () => T): element is T => element instanceof instance;
