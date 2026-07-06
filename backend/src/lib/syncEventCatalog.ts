import Event from '../models/Event';

/** Known catalog entries keyed for idempotent upserts on existing databases. */
const CATALOG_ENTRIES: Array<{
  catalogKey: string;
  data: {
    title: string;
    description: string;
    platform: 'Devfolio' | 'Devpost' | 'Hack2Skill' | 'Unstop' | 'Kaggle';
    type: 'hackathon' | 'competition' | 'workshop' | 'conference' | 'bootcamp';
    domain: string;
    startDate: Date;
    endDate: Date;
    registrationDeadline: Date;
    url: string;
    imageUrl: string;
    tags: string[];
  };
}> = [
  {
    catalogKey: 'flipkart-grid',
    data: {
      title: 'Flipkart GRiD 8.0 - Software Engineering Challenge',
      description:
        "Flipkart's flagship engineering challenge for students. GRiD 8.0 features Software Development, AI Engineering, and Data Science tracks with real e-commerce problem statements.",
      platform: 'Unstop',
      type: 'competition',
      domain: 'E-Commerce',
      startDate: new Date('2026-06-19'),
      endDate: new Date('2026-09-30'),
      registrationDeadline: new Date('2026-07-07'),
      url: 'https://mycareernet.co/events/flipkart-grid-8-0/',
      imageUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800',
      tags: ['flipkart-grid', 'java', 'system-design', 'data-science', 'ai', 'e-commerce'],
    },
  },
];

export async function syncEventCatalog(): Promise<number> {
  let updated = 0;

  for (const entry of CATALOG_ENTRIES) {
    const existing =
      (await Event.findOne({ tags: entry.catalogKey })) ??
      (await Event.findOne({ title: /Flipkart GRiD/i }));

    if (existing) {
      existing.title = entry.data.title;
      existing.description = entry.data.description;
      existing.platform = entry.data.platform;
      existing.type = entry.data.type;
      existing.domain = entry.data.domain;
      existing.startDate = entry.data.startDate;
      existing.endDate = entry.data.endDate;
      existing.registrationDeadline = entry.data.registrationDeadline;
      existing.url = entry.data.url;
      existing.imageUrl = entry.data.imageUrl;
      existing.tags = [...new Set([entry.catalogKey, ...entry.data.tags])];
      await existing.save();
      updated += 1;
      continue;
    }

    await Event.create({
      ...entry.data,
      tags: [entry.catalogKey, ...entry.data.tags],
    });
    updated += 1;
  }

  return updated;
}
