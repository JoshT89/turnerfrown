import { pagePaths } from '@/lib/metadata';
import { siteUrl } from '@/lib/site';

export default function sitemap() {
  return pagePaths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
