// Remplace @/services/whiteboard/boardController en partie : quand une scène a posé ses tableaux (setCaptureBoards),
// le vrai contrôleur local reçoit un « port » de service fictif (tableaux en clair, enregistrements ignorés) au lieu
// des appels chiffrés à l'API. Le reste du module est le vrai.
export * from '@/services/whiteboard/boardController';
import { createLocalBoardController as realCreate, type BoardServicePort } from '@/services/whiteboard/boardController';

type CaptureBoard = { id: string; title: string; updatedAt: string; json: string };
let boards: CaptureBoard[] | null = null;
export function setCaptureBoards(list: CaptureBoard[]) { boards = list; }

const summary = (b: CaptureBoard) => ({ id: b.id, title: b.title, revision: 1, sceneBytes: b.json.length, createdAt: b.updatedAt, updatedAt: b.updatedAt });
const fakePort = (): BoardServicePort => ({
  list: async () => boards!.map(summary),
  open: async (_org, id) => { const b = boards!.find((x) => x.id === id) ?? boards![0]!; return { ...summary(b), json: b.json }; },
  create: async () => { throw new Error('capture : pas de création'); },
  save: async () => ({ revision: 2, updatedAt: new Date().toISOString() }),
  rename: async () => {},
  remove: async () => {},
  lastBoardId: () => boards?.[0]?.id ?? null,
  rememberLastBoard: () => {},
} as unknown as BoardServicePort);

export const createLocalBoardController: typeof realCreate = (orgId, port, timers) =>
  realCreate(orgId, boards ? fakePort() : port, timers);
