import { config, fields, collection } from '@keystatic/core';

// Safe env access via Vite's import.meta.env (works in both server and browser).
// On the client, only PUBLIC_ vars are exposed; others resolve to undefined,
// which correctly keeps the storage in local mode for the admin UI.
const env = (key: string): string | undefined =>
  (import.meta as Record<string, any>).env?.[key];

const isGitHubMode = Boolean(env('KEYSTATIC_GITHUB_CLIENT_ID'));

export default config({
  storage: isGitHubMode
    ? {
        kind: 'github',
        repo: {
          owner: env('KEYSTATIC_GITHUB_REPO_OWNER')!,
          name: env('KEYSTATIC_GITHUB_REPO_NAME')!,
        },
      }
    : { kind: 'local' },
  collections: {
    blog: collection({
      label: 'Blog Posts',
      slugField: 'title',
      path: 'src/content/blog/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({
          name: {
            label: 'Title',
            validation: { isRequired: true },
          },
        }),
        description: fields.text({
          label: 'Description',
          validation: { isRequired: true },
          multiline: true,
        }),
        pubDate: fields.date({
          label: 'Published Date',
          validation: { isRequired: true },
        }),
        updatedDate: fields.date({
          label: 'Updated Date',
          description: 'Optional. Set if the post has been updated since publication.',
        }),
        heroImage: fields.image({
          label: 'Hero Image',
          directory: 'src/assets/blog',
          publicPath: '/src/assets/blog',
          description: 'Optional cover image for the post.',
        }),
        content: fields.markdoc({
          label: 'Content',
          description: 'The main body of the blog post.',
        }),
      },
    }),
  },
});
