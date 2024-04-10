import type { ServerRequest } from './interfaces';

export type CallbackFunction = (data: ServerRequest) => void;
