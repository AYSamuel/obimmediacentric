import {visionTool} from '@sanity/vision'
import {defineConfig, defineSingleton, isDev} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'

export default defineConfig({
  name: 'default',
  title: 'Obimmediacentric',

  projectId: '8r4j3khr',
  // Local dev can open another dataset (a restored backup) with SANITY_STUDIO_DATASET. Builds and
  // deploys ignore it, so a stray variable can never point the publisher's studio elsewhere.
  dataset: isDev ? (process.env.SANITY_STUDIO_DATASET ?? 'production') : 'production',

  // The query playground is a developer tool; keep it out of the publisher's deployed studio.
  plugins: [structureTool({structure}), ...(isDev ? [visionTool()] : [])],

  schema: {
    types: schemaTypes,
  },

  document: {
    // Removes the create template, hides siteSettings from default lists and adds a singleton
    // badge, so the publisher can never create a second settings document.
    singletons: [
      defineSingleton({
        documentId: 'siteSettings',
        schemaType: 'siteSettings',
        title: 'Settings',
        initialValue: {siteName: 'Obimmediacentric', breakingBanner: {enabled: false}},
      }),
    ],
  },
})
