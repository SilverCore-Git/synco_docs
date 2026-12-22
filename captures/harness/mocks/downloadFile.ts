// Remplace @/assets/utils/downloadFile en partie : tout le module réel, sauf la lecture d'un fichier, qui demanderait
// de vraies clés pour déchiffrer. Une scène fournit le contenu en clair par setCaptureFile().
export * from '@/assets/utils/downloadFile';
import type { FileMetadata } from '@/assets/utils/downloadFile';

let content = '';
let meta: Partial<FileMetadata> = {};
export function setCaptureFile(text: string, metadata: Partial<FileMetadata>) { content = text; meta = metadata; }

const metadataOf = (fileId: string): FileMetadata => ({
  id: fileId, blobId: `blob-${fileId}`, originalName: 'fichier.txt', mimeType: 'text/plain', size: content.length,
  encryptedFileKey: '', keyVersion: 1, iv: '', workspaceId: null, orgId: null, ...meta,
});
export async function fetchFileMetadata(fileId: string): Promise<FileMetadata> { return metadataOf(fileId); }
export async function fetchDecryptedFile(fileId: string): Promise<{ buffer: ArrayBuffer; metadata: FileMetadata }> {
  return { buffer: new TextEncoder().encode(content).buffer as ArrayBuffer, metadata: metadataOf(fileId) };
}
