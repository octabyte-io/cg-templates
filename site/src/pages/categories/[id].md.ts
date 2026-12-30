import type { APIRoute, GetStaticPaths } from 'astro';
import type { Category } from '../../categories';
import { getTemplates, isSample, usedCategories } from '../../lib/catalogue';
import { appLine, SAMPLE_NOTE } from '../../lib/machine';
import { absolute } from '../../lib/site';

/** A Markdown list of each category's apps, at /categories/<id>.md, for AI tools. */
export const getStaticPaths = (() =>
  usedCategories().map((category) => ({ params: { id: category.id }, props: { category } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => {
  const category = props.category as Category;
  const apps = getTemplates().filter((template) => template.category.id === category.id);
  const out = [
    `# ${category.name}`,
    '',
    `> ${category.lede}`,
    '',
    `- Page: ${absolute(`categories/${category.id}/`)}`,
    `- Index: ${absolute('llms.txt')}`,
    '- Each app also has a Markdown copy: replace the last slash of its address with .md.',
    '',
    ...(isSample ? [SAMPLE_NOTE, ''] : []),
    `## ${apps.length} ${apps.length === 1 ? 'app' : 'apps'}`,
    '',
    ...apps.map(appLine),
    '',
  ];
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
