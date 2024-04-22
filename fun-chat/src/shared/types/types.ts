import type { ServerRequest } from 'src/shared/types/interfaces';

export type CallbackFunction = (data: ServerRequest) => void;
