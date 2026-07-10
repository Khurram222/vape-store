import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemas';

export default defineConfig({
  name: 'vape-shop-studio',
  title: 'Vape Shop Admin',
  projectId: 'q4isqd0s',     // <--- LIST WALI ID (Vape-shop)
  dataset: 'production',
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
});