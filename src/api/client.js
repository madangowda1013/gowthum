/**
 * Integration boundary for a future backend.
 * Screens call the functions on the app context. Those functions land here,
 * wait briefly, then commit to local state. Swap `commit` for fetch()
 * without rewriting each page.
 */
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const resources = {
  users: "/api/users",
  projects: "/api/projects",
  schemes: "/api/schemes",
  lessons: "/api/lessons",
  energy: "/api/energy",
  suggestions: "/api/suggestions",
  reports: "/api/reports",
  calculations: "/api/calculations",
  notifications: "/api/notifications",
  messages: "/api/messages",
};

export async function commit(dispatch, type, payload) {
  await wait(160);
  dispatch({ type, payload });
  return { ok: true };
}
