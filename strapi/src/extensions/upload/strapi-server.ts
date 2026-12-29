import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { convertImageToWebp, WEBP_INPUT_FORMATS } from '../../utils/webp';

async function streamToFile(stream: NodeJS.ReadableStream, filepath: string) {
  await new Promise<void>((resolve, reject) => {
    const out = fs.createWriteStream(filepath);
    stream.pipe(out);
    out.on('close', () => resolve());
    stream.on('error', reject);
    out.on('error', reject);
  });
}

export default (plugin: any) => {
  const imageService = plugin.services['image-manipulation'];

  async function getFormat(file: any): Promise<string | undefined> {
    if (!file?.filepath) return undefined;
    try {
      const meta = await sharp(file.filepath, { animated: true }).metadata();
      const format = meta.format === 'heif' && meta.compression === 'av1' ? 'avif' : meta.format;
      return format || undefined;
    } catch {
      return undefined;
    }
  }

  imageService.isOptimizableImage = async (file: any) => {
    const format = await getFormat(file);
    return Boolean(format && WEBP_INPUT_FORMATS.has(format));
  };

  imageService.optimize = async (file: any) => {
    const tmpDir = file.tmpWorkingDirectory || os.tmpdir();
    await fs.promises.mkdir(tmpDir, { recursive: true });
    const suffix = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const outPath = path.join(tmpDir, `webp-${file.hash || 'image'}-${suffix}.webp`);
    let inputPath = file.filepath;
    let tempInput: string | null = null;

    if (!inputPath) {
      tempInput = path.join(tmpDir, `input-${file.hash || 'image'}-${suffix}`);
      await streamToFile(file.getStream(), tempInput);
      inputPath = tempInput;
    }

    try {
      const converted = await convertImageToWebp(inputPath, outPath);
      const inputSize = file.sizeInBytes ?? (fs.existsSync(inputPath) ? (await fs.promises.stat(inputPath)).size : Infinity);

      if (file.mime === 'image/webp' && converted.sizeInBytes >= inputSize) {
        await fs.promises.rm(outPath, { force: true });
        return file;
      }

      const baseName = (file.name || file.hash || 'image').replace(/\.[^.]+$/, '');
      return {
        ...file,
        name: `${baseName}.webp`,
        ext: '.webp',
        mime: 'image/webp',
        filepath: outPath,
        getStream: () => fs.createReadStream(outPath),
        width: converted.width,
        height: converted.height,
        size: converted.size,
        sizeInBytes: converted.sizeInBytes,
      };
    } finally {
      if (tempInput) await fs.promises.rm(tempInput, { force: true });
    }
  };

  return plugin;
};
