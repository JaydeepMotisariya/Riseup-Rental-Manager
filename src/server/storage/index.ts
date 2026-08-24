import { LocalStorageService } from "./local-storage.service";
import type { StorageService } from "./storage.interface";

let _storage: StorageService | null = null;

/**
 * Get the configured storage service singleton.
 * Currently returns LocalStorageService; swap provider here for production.
 */
export function getStorageService(): StorageService {
  if (_storage) return _storage;

  const provider = process.env.STORAGE_PROVIDER ?? "local";

  switch (provider) {
    case "local":
      _storage = new LocalStorageService();
      break;
    // Future: case "s3": _storage = new S3StorageService(); break;
    // Future: case "r2": _storage = new R2StorageService(); break;
    default:
      _storage = new LocalStorageService();
  }

  return _storage;
}

export type { StorageService, UploadResult, FileMetadata } from "./storage.interface";
