import type { MiddlewareFunction } from 'react-router';
import { createContext } from 'react-router';
import { getContext } from './context-storage';

export const responseHeadersContext = createContext<Headers>();

export const responseHeadersMiddleware: MiddlewareFunction<Response> = async (
  { context },
  next,
) => {
  const headers = new Headers();
  context.set(responseHeadersContext, headers);
  const response = await next();
  for (const [key, value] of headers) {
    response.headers.append(key, value);
  }
};

export function appendResponseHeader(key: string, value: string) {
  const context = getContext();
  const headers = context.get(responseHeadersContext);
  if (!headers) {
    throw new Error(
      'appendResponseHeader must be called within a request context',
    );
  }
  headers.append(key, value);
}
