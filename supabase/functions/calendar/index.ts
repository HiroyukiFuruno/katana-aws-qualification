import { calendarEnvironment } from './configuration.ts';
import { handleCalendar } from './handler.ts';

const configured = calendarEnvironment((name) => Deno.env.get(name)).catch(() => undefined);

Deno.serve(async (request) => {
  const environment = await configured;
  if (!environment) return new Response(null, { status: 503 });
  return handleCalendar(request, environment);
});
