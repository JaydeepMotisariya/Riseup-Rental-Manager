import * as fs from "fs/promises";
import * as path from "path";
import { existsSync } from "fs";
import type {
  StorageService,
  UploadResult,
  FileMetadata,
} from "./storage.interface";

/**
 * Local filesystem storage — for development only.
 * In production, swap this for S3StorageService or R2StorageService.
 */
export class LocalStorageService implements StorageService {
  private readonly baseDir: string;

  constructor(baseDir?: string) {
    this.baseDir = baseDir ?? process.env.STORAGE_LOCAL_DIR ?? "./uploads";
  }

  async upload(
    key: string,
    buffer: Buffer,
    contentType: string,
    originalName: string,
  ): Promise<UploadResult> {
    const filePath = path.join(this.baseDir, key);
    const dir = path.dirname(filePath);

    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(filePath, buffer);

    return {
      key,
      bucket: "local",
      contentType,
      sizeBytes: buffer.length,
      originalName,
    };
  }

  async delete(key: string): Promise<void> {
    const filePath = path.join(this.baseDir, key);
    if (existsSync(filePath)) {
      await fs.unlink(filePath);
    }
  }

  async getSignedUrl(key: string, _expiresInSeconds = 3600): Promise<string> {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
    return `${appUrl}/api/v1/files/${encodeURIComponent(key)}`;
  }

  async getMetadata(key: string): Promise<FileMetadata> {
    const filePath = path.join(this.baseDir, key);
    const stat = await fs.stat(filePath);
    return {
      key,
      bucket: "local",
      contentType: "application/octet-stream",
      sizeBytes: stat.size,
      originalName: path.basename(key),
      lastModified: stat.mtime,
    };
  }
}
