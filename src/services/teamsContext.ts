import { app } from '@microsoft/teams-js';

export async function initializeTeamsContext() {
  await app.initialize();
  const context = await app.getContext();
  return context;
}
