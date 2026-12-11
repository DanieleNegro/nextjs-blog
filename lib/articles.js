import fs from 'node:fs/promises';
import path from 'node:path';

const postsDirectory = path.join(process.cwd(), 'posts/articles');

export async function getPostBySlug(slug) {
	const fullPath = path.join(postsDirectory, `${slug}.json`);

	const fileContents = await fs.readFile(fullPath, 'utf-8');
	return JSON.parse(fileContents);
}

export async function getAllPostSlugs() {
	const fileNames = await fs.readdir(postsDirectory);
	return fileNames.map((fileName) => {
		return {
			params: {
				slug: fileName.replace(/\.json$/, ''),
			},
		};
	});
}
