import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '8r4j3khr',
    dataset: 'production',
  },
  // Deployed at https://obimmediacentric.sanity.studio
  studioHost: 'obimmediacentric',
  deployment: {
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    appId: 'u9d4cn0df9xnpd6u0vq2d8uw',
    autoUpdates: true,
  },
})
