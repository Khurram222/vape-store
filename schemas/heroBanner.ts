// schemas/heroBanner.ts
export default {
  name: 'heroBanner',
  title: 'Hero Banner Slider',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Banner Title (For internal use)',
      type: 'string',
    },
    {
      name: 'image',
      title: 'Banner Image',
      type: 'image',
      options: {
        hotspot: true, // Client image ko crop/adjust kar sake ga
      },
    },
    {
      name: 'altText',
      title: 'Alt Text (SEO aur Accessibility ke liye)',
      type: 'string',
    },
  ],
}