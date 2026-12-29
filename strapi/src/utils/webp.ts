import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { file as fileUtils } from '@strapi/utils';
import type { Core } from '@strapi/strapi';

export const WEBP_MAX_DIMENSION = Number(process.env.WEBP_MAX_DIMENSION || 1920);
export const WEBP_QUALITY = Number(process.env.WEBP_QUALITY || 80);
export const WEBP_INPUT_FORMATS = new Set(['jpeg', 'png', 'webp', 'tiff', 'gif', 'avif']);

export interface ConvertedImage {
  width: number | null;
  height: number | null;
  sizeInBytes: number;
  size: number;
}

export async function convertImageToWebp(inputPath: string, outputPath: string): Promise<ConvertedImage> {
  const inputMeta = await sharp(inputPath).metadata();
  const animated = (inputMeta.pages ?? 1) > 1;
  const pipeline = sharp(inputPath, { animated }).rotate();

  const width = inputMeta.width ?? 0;
  const height = ((inputMeta as any).pageHeight ?? inputMeta.height ?? 0);
  if (width > WEBP_MAX_DIMENSION || height > WEBP_MAX_DIMENSION) {
    pipeline.resize({
      width: WEBP_MAX_DIMENSION,
      height: WEBP_MAX_DIMENSION,
      fit: 'inside',
      withoutEnlargement: true,
    });
  }

  await pipeline.webp({ quality: WEBP_QUALITY, effort: 4 }).toFile(outputPath);
  const outputMeta = await sharp(outputPath).metadata();
  const stat = await fs.promises.stat(outputPath);

  return {
    width: outputMeta.width ?? null,
    height: outputMeta.pageHeight ?? outputMeta.height ?? null,
    sizeInBytes: stat.size,
    size: fileUtils.bytesToKbytes(stat.size),
  };
}

function replaceExtension(name: string, ext: string): string {
  return /\.[^.]+$/.test(name) ? name.replace(/\.[^.]+$/, ext) : `${name}${ext}`;
}

async function convertStoredFile(entry: any, publicDir: string) {
  const oldUrl = entry?.url;
  if (typeof oldUrl !== 'string' || !oldUrl.startsWith('/uploads/')) return null;

  const oldPath = path.join(publicDir, oldUrl.replace(/^\/+/, ''));
  if (!fs.existsSync(oldPath)) return null;

  const oldStat = await fs.promises.stat(oldPath);
  const oldExt = path.extname(oldUrl).toLowerCase();
  const hash = entry.hash || path.basename(oldPath, oldExt);
  const newUrl = `/uploads/${hash}.webp`;
  const newPath = path.join(publicDir, newUrl.replace(/^\/+/, ''));
  const tempPath = `${newPath}.tmp-${process.pid}-${Date.now()}`;

  try {
    const converted = await convertImageToWebp(oldPath, tempPath);
    const newStat = await fs.promises.stat(tempPath);

    if (oldExt === '.webp' && newStat.size >= oldStat.size) {
      await fs.promises.rm(tempPath, { force: true });
      return null;
    }

    await fs.promises.rename(tempPath, newPath);
    if (oldPath !== newPath) {
      await fs.promises.rm(oldPath, { force: true });
    }

    return {
      name: replaceExtension(entry.name || hash, '.webp'),
      hash,
      ext: '.webp',
      mime: 'image/webp',
      url: newUrl,
      size: converted.size,
      width: converted.width,
      height: converted.height,
    };
  } catch (error) {
    await fs.promises.rm(tempPath, { force: true });
    throw error;
  }
}

export async function migrateUploadsToWebp(strapi: Core.Strapi): Promise<void> {
  const store = strapi.store({ type: 'plugin', name: 'upload', key: 'webp-migration-v1' });
  if (await store.get()) return;

  const publicDir = strapi.dirs.static.public;
  const records = await strapi.db.query('plugin::upload.file').findMany();
  let converted = 0;
  let failed = 0;

  for (const record of records) {
    if (record.provider !== 'local' || !record.mime?.startsWith('image/') || record.mime === 'image/svg+xml') {
      continue;
    }

    try {
      const update: Record<string, any> = {};
      const main = await convertStoredFile(record, publicDir);
      if (main) Object.assign(update, main);

      if (record.formats && typeof record.formats === 'object') {
        const formats = { ...record.formats };
        let changed = false;
        for (const [key, format] of Object.entries(record.formats)) {
          const result = await convertStoredFile(format, publicDir);
          if (result) {
            formats[key] = { ...(format as object), ...result };
            changed = true;
          }
        }
        if (changed) update.formats = formats;
      }

      if (Object.keys(update).length) {
        await strapi.db.query('plugin::upload.file').update({ where: { id: record.id }, data: update });
        converted += 1;
      }
    } catch (error) {
      failed += 1;
      strapi.log.warn(`[webp] falhou ${record.name || record.id}: ${String(error)}`);
    }
  }

  await store.set({ value: { doneAt: new Date().toISOString(), converted, failed } });
  strapi.log.info(`[webp] migração concluída: ${converted} convertidos, ${failed} falhas`);
}
