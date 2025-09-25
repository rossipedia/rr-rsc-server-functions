// app/routes/_index/action.ts
'use server';

import { appendResponseHeader } from '~/middleware/response-headers';

export async function updateCountModule() {
  console.log('updateCountModule');
  appendResponseHeader('X-Server-Function', 'Server Module');
}
