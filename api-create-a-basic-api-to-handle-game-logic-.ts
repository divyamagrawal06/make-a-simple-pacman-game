/** Auto-generated CRUD handlers for CreateABasicApiToHandleGameLog */

interface CreateABasicApiToHandleGameLog {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

const store: CreateABasicApiToHandleGameLog[] = [];

/** GET /api/create-a-basic-api-to-handle-game-logic- */
export function list() {
  return { data: store, total: store.length };
}

/** POST /api/create-a-basic-api-to-handle-game-logic- */
export function create(body: Partial<CreateABasicApiToHandleGameLog>) {
  const item = { ...body, id: crypto.randomUUID(), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() } as CreateABasicApiToHandleGameLog;
  store.push(item);
  return item;
}
