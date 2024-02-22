export type Method = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export type CallbackData<T> = (data: T) => void;
