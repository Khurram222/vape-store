import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

// ✅ Sahi Project ID (screenshot se)
const projectId = 'q4isqd0s';  // 🟡 Yahan '0' hai, '8' nahi
const dataset = 'production';

console.log('🔌 Connecting to Sanity:', { projectId, dataset });

export const client = createClient({
  projectId: projectId,
  dataset: dataset,
  apiVersion: '2026-07-01',
  useCdn: true,
});

const builder = imageUrlBuilder(client);

export const urlFor = (source: any) => builder.image(source);