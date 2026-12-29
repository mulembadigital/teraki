import fs from 'node:fs';
import path from 'node:path';
import { defineApp } from '@strapi/strapi';
import type { Core } from '@strapi/strapi';
import { migrateUploadsToWebp } from './utils/webp';

const SEED_DIR = path.join(process.cwd(), 'seed');

const PUBLIC_UIDS = [
  'api::service.service',
  'api::project.project',
  'api::sector.sector',
  'api::job.job',
  'api::faq.faq',
  'api::testimonial.testimonial',
  'api::partner.partner',
  'api::post.post',
  'api::site-setting.site-setting',
] as const;

type StrapiLike = Core.Strapi;

async function uploadImage(strapi: StrapiLike, filename: string | null | undefined): Promise<number | null> {
  if (!filename) return null;
  const filepath = path.join(SEED_DIR, 'images', filename);
  if (!fs.existsSync(filepath)) return null;
  const stat = fs.statSync(filepath);
  const [file] = await strapi.plugin('upload').service('upload').upload({
    data: { fileInfo: { name: path.basename(filename, path.extname(filename)), alternativeText: '' } },
    files: {
      originalFilename: filename,
      mimetype: 'image/webp',
      size: stat.size,
      filepath,
    },
  } as any) as any[];
  return file?.id ?? null;
}

const media = (id: number | null) => (id ? { connect: [{ id }] } : undefined);

async function seedContent(strapi: StrapiLike) {
  const seedFile = path.join(SEED_DIR, 'content.json');
  if (!fs.existsSync(seedFile)) return;
  const seed = JSON.parse(fs.readFileSync(seedFile, 'utf8'));

  // Sectores
  if ((await strapi.documents('api::sector.sector').count({})) === 0 && seed.sectors) {
    for (const s of seed.sectors) {
      await strapi.documents('api::sector.sector').create({ data: s, status: 'published' });
    }
  }
  const sectors = await strapi.documents('api::sector.sector').findMany();
  const sectorId = (slug: string) => sectors.find((s: any) => s.slug === slug)?.documentId;

  // Serviços
  if ((await strapi.documents('api::service.service').count({})) === 0 && seed.services) {
    for (const s of seed.services) {
      const image = await uploadImage(strapi, s.image);
      await strapi.documents('api::service.service').create({
        data: { ...s, image: media(image) } as any,
        status: 'published',
      });
    }
  }

  // Projetos
  if ((await strapi.documents('api::project.project').count({})) === 0 && seed.projects) {
    for (const p of seed.projects) {
      const [image, detail1, detail2] = [
        await uploadImage(strapi, p.image),
        await uploadImage(strapi, p.detail1),
        await uploadImage(strapi, p.detail2),
      ];
      const { sector, ...rest } = p;
      const sid = sectorId(sector);
      await strapi.documents('api::project.project').create({
        data: {
          ...rest,
          sector: sid ? { connect: [{ documentId: sid }] } : undefined,
          image: media(image),
          detail1: media(detail1),
          detail2: media(detail2),
        } as any,
        status: 'published',
      });
    }
  }

  // Vagas
  if ((await strapi.documents('api::job.job').count({})) === 0 && seed.jobs) {
    for (const j of seed.jobs) {
      await strapi.documents('api::job.job').create({ data: j, status: 'published' });
    }
  }

  // FAQ
  if ((await strapi.documents('api::faq.faq').count({})) === 0 && seed.faqs) {
    for (const f of seed.faqs) {
      await strapi.documents('api::faq.faq').create({ data: f, status: 'published' });
    }
  }

  // Testemunhos
  if ((await strapi.documents('api::testimonial.testimonial').count({})) === 0 && seed.testimonials) {
    for (const t of seed.testimonials) {
      await strapi.documents('api::testimonial.testimonial').create({ data: t, status: 'published' });
    }
  }

  // Sócios
  if ((await strapi.documents('api::partner.partner').count({})) === 0 && seed.partners) {
    for (const p of seed.partners) {
      await strapi.documents('api::partner.partner').create({ data: p, status: 'published' });
    }
  }

  // Blog
  if ((await strapi.documents('api::post.post').count({})) === 0 && seed.posts) {
    for (const p of seed.posts) {
      await strapi.documents('api::post.post').create({ data: p, status: 'published' });
    }
  }

  // Configurações do site (single type)
  if ((await strapi.documents('api::site-setting.site-setting').count({})) === 0 && seed.siteSetting) {
    await strapi.documents('api::site-setting.site-setting').create({
      data: seed.siteSetting,
      status: 'published',
    });
  }

  strapi.log.info('[seed] conteúdo inicial verificado');
}

async function grantPublicRead(strapi: StrapiLike) {
  const role = await strapi.db.query('plugin::users-permissions.role').findOne({ where: { type: 'public' } });
  if (!role) return;
  for (const uid of PUBLIC_UIDS) {
    for (const action of [`${uid}.find`, `${uid}.findOne`]) {
      const existing = await strapi.db
        .query('plugin::users-permissions.permission')
        .findOne({ where: { action, role: role.id } });
      if (!existing) {
        await strapi.db.query('plugin::users-permissions.permission').create({
          data: { action, role: role.id },
        });
      }
    }
  }
  strapi.log.info('[permissions] leitura pública garantida');
}

function setupRebuildDispatch(strapi: StrapiLike) {
  const token = process.env.GITHUB_DISPATCH_TOKEN;
  const repo = process.env.GITHUB_REPO || 'mulembadigital/teraki';
  const coolifyUrl = process.env.COOLIFY_URL;
  const coolifyToken = process.env.COOLIFY_API_TOKEN;
  const coolifySiteUuid = process.env.COOLIFY_SITE_UUID;
  if (!token && !(coolifyUrl && coolifyToken && coolifySiteUuid)) {
    strapi.log.info('[dispatch] tokens de rebuild ausentes: rebuild automático desativado');
    return;
  }

  let last = 0;
  const trigger = async () => {
    if (Date.now() - last < 60_000) return;
    last = Date.now();
    if (token) {
      try {
        const res = await fetch(`https://api.github.com/repos/${repo}/dispatches`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/vnd.github+json',
            'User-Agent': 'teraki-cms',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ event_type: 'strapi-publish' }),
        });
        if (!res.ok) strapi.log.warn(`[dispatch] GitHub respondeu ${res.status}`);
        else strapi.log.info('[dispatch] rebuild do site pedido ao GitHub');
      } catch (e) {
        strapi.log.warn(`[dispatch] GitHub falhou: ${String(e)}`);
      }
    }

    if (coolifyUrl && coolifyToken && coolifySiteUuid) {
      try {
        const res = await fetch(`${coolifyUrl.replace(/\/$/, '')}/api/v1/deploy`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${coolifyToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ uuid: coolifySiteUuid }),
        });
        if (!res.ok) strapi.log.warn(`[dispatch] Coolify respondeu ${res.status}`);
        else strapi.log.info('[dispatch] rebuild do site pedido ao Coolify');
      } catch (e) {
        strapi.log.warn(`[dispatch] Coolify falhou: ${String(e)}`);
      }
    }
  };

  strapi.db.lifecycles.subscribe({
    models: [...PUBLIC_UIDS],
    afterCreate: trigger,
    afterUpdate: trigger,
    afterDelete: trigger,
  } as any);
  strapi.log.info('[dispatch] rebuild automático ativo');
}

export default defineApp({
  register() {},

  async bootstrap({ strapi }) {
    if (process.env.NODE_ENV === 'production' && !(await strapi.db.query('admin::user').count())) {
      const email = process.env.INITIAL_ADMIN_EMAIL;
      const password = process.env.INITIAL_ADMIN_PASSWORD;
      if (!email || !password || password.length < 20) {
        throw new Error('Configure INITIAL_ADMIN_EMAIL e INITIAL_ADMIN_PASSWORD antes do primeiro arranque.');
      }
      await strapi.service('admin::user').createFirstAdmin({
        email, password, firstname: 'Mulemba', lastname: 'Digital',
      });
    }
    try {
      await seedContent(strapi as unknown as StrapiLike);
      await grantPublicRead(strapi as unknown as StrapiLike);
      await migrateUploadsToWebp(strapi);
    } catch (e) {
      strapi.log.error(`[seed] falhou: ${String(e)}`);
    }
    setupRebuildDispatch(strapi as unknown as StrapiLike);
  },
});
