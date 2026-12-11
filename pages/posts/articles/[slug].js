import Head from 'next/head';
import Date from '../../../components/date';
import Layout from '../../../components/layout';
import { getAllPostSlugs, getPostBySlug } from '../../../lib/articles';
import utilStyles from '../../../styles/utils.module.css';

export async function getStaticPaths() {
	const paths = await getAllPostSlugs();
	return {
		paths,
		fallback: false,
	};
}

export async function getStaticProps({ params }) {
	const postData = await getPostBySlug(params.slug);

	return {
		props: {
			postData: postData.data,
		},
	};
}

export default function Article({ postData }) {
	return (
		<Layout>
			<Head>
				<title>{postData.title}</title>
			</Head>
			<article>
				<h1 className={utilStyles.headingXl}>{postData.title}</h1>
				<div className={utilStyles.lightText}>
					<Date dateString={postData.publishedAt} />
				</div>
				{postData.text}
			</article>
		</Layout>
	);
}
