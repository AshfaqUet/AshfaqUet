import { defineConfig } from 'vite';

function getGitHubPagesBase() {
  const repositoryPath = process.env.GITHUB_REPOSITORY;

  if (!repositoryPath) {
    return '/';
  }

  const repositoryName = repositoryPath.split('/')[1];

  if (!repositoryName || repositoryName.endsWith('.github.io')) {
    return '/';
  }

  return `/${repositoryName}/`;
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || getGitHubPagesBase()
});
