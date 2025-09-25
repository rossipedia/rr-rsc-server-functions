import { data } from 'react-router';
import { appendResponseHeader } from '~/middleware/response-headers';
import type { Route } from './+types/home';
import { updateCountModule } from './action';

export function loader() {
  return data({
    message: 'Hello, Message!',
  });
}

async function updateCountFunction() {
  'use server';
  console.log('updateCountFunction');
  appendResponseHeader('X-Server-Function', 'inline');
}

export function ServerComponent({ loaderData }: Route.ComponentProps) {
  return (
    <div>
      <p>{loaderData.message}</p>
      <button type="button" onClick={updateCountModule}>
        Update Count Module
      </button>
      <button type="button" onClick={updateCountFunction}>
        Update Count Function
      </button>
      <button
        type="button"
        onClick={async () => {
          'use server';
          console.log('updateCountFunctionInline');
          appendResponseHeader('X-Server-Function', 'inline attribute');
        }}
      >
        Update Count Function Inline
      </button>
    </div>
  );
}
