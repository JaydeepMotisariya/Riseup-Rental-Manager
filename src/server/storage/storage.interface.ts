/**
 * Storage service abstraction.
 *
 * Concrete implementations: LocalStorageService (dev), S3StorageService (prod).
 * The application code depends only on this interface.
 */
export interface UploadResult {
  key: string;
  bucket: string;
  contentType: string;
  sizeBytes: number;
  originalName: string;
}

export interface FileMetadata {
  key: string;
  bucket: string;
  contentType: string;
  sizeBytes: number;
  originalName: string;
  lastModified: Date;
}

export interface StorageService {
  /**
   * Upload a file buffer to the configured storage backend.
   * Returns the storage key and metadata.
   */
  upload(
    key: string,
    buffer: Buffer,
    contentType: string,
    originalName: string,
  ): Promise<UploadResult>;

  /**
   * Delete a file by key.
   */
  delete(key: string): Promise<void>;

  /**
   * Generate a signed URL for temporary read access.
   * @param expiresInSeconds - how long the URL should be valid
   */
  getSignedUrl(key: string, expiresInSeconds?: number): Promise<string>;

  /**
   * Get file metadata without downloading the content.
   */
  getMetadata(key: string): Promise<FileMetadata>;
}
