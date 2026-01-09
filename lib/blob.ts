import { put, del } from '@vercel/blob';

/**
 * Upload file to Vercel Blob storage
 */
export async function uploadFile(file: File, folder: string) {
  const fileName = `${folder}/${Date.now()}-${file.name}`;
  const blob = await put(fileName, file, {
    access: 'public', // Using public for simpler access; can switch to private with signed URLs
  });
  return blob;
}

/**
 * Delete file from Vercel Blob storage
 */
export async function deleteFile(url: string) {
  await del(url);
}

/**
 * Get file extension from filename
 */
export function getFileExtension(filename: string): string {
  return filename.split('.').pop()?.toLowerCase() || '';
}

/**
 * Get file type category from MIME type
 */
export function getFileCategory(mimeType: string): 'pdf' | 'word' | 'image' | 'other' {
  if (mimeType === 'application/pdf') return 'pdf';
  if (mimeType.includes('word') || mimeType.includes('document')) return 'word';
  if (mimeType.startsWith('image/')) return 'image';
  return 'other';
}

/**
 * Format file size for display
 */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
