import { config, fields, collection } from '@keystatic/core';

const isGitHubMode = Boolean(process.env.KEYSTATIC_GITHUB_CLIENT_ID);

export default config({
  storage: isGitHubMode
    ? {
        kind: 'github',
        repo: {
          owner: process.env.KEYSTATIC_GITHUB_REPO_OWNER!,
          name: process.env.KEYSTATIC_GITHUB_REPO_NAME!,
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
