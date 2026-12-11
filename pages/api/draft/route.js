import { getPostBySlug } from '../../../lib/articles';

// http://localhost:3000/api/draft/route?secret=9HOVhWzAJQOlKx3vuBbTjQvOmilMzr7WLmLh0LZSoo6kXMfOfq8Ja7iWbfylvtrR&slug=/posts/articles/simple-post
const TOKEN =
	'9HOVhWzAJQOlKx3vuBbTjQvOmilMzr7WLmLh0LZSoo6kXMfOfq8Ja7iWbfylvtrR';

export default async function GET(request) {
	console.debug('draft-request', request);
	const { searchParams } = new URL(request.url, 'http://localhost');
	const secret = searchParams.get('secret');
	const slug = searchParams.get('slug');

	// This secret should only be known to this Route Handler and the CMS
	if (secret !== TOKEN || !slug) {
		return new Response('Invalid token', { status: 401 });
	}

	// Verify the slug exists in the CMS before enabling Draft Mode
	const post = await getPostBySlug(slug);
	if (!post) {
		return new Response('Invalid slug', { status: 401 });
	}

	console.log(post.slug);
}
