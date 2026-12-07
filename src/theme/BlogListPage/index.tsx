/**
 * Blog index as a full-width numbered contents page.
 *
 * The stock BlogListPage renders every post's whole body down a narrow column
 * beside a "Recent posts" sidebar, which is a reading layout, not an index.
 * Here each post is one horizontal row: its number, then the title with the
 * summary beneath, then the category label pinned to the right edge. The row
 * links to the article, so the summary is part of the click target.
 *
 * The category label comes from an optional `category` key in a post's
 * front matter (`category: IA`). Posts without one simply render no label.
 * Numbering is chronological: 01 is the oldest post and the newest carries the
 * highest number, so the numbers read upward from the bottom of the page while
 * the newest post stays at the top.
 */
import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import BlogListPaginator from '@theme/BlogListPaginator';
import SearchMetadata from '@theme/SearchMetadata';
import BlogListPageStructuredData from '@theme/BlogListPage/StructuredData';
import {HtmlClassNameProvider, ThemeClassNames} from '@docusaurus/theme-common';
import type {Props} from '@theme/BlogListPage';

import styles from './styles.module.css';

type Post = Props['items'][number]['content'];
type PostMetadata = Post['metadata'];

/** Zero-pad a number to the width of the largest one on the blog. */
function formatNumber(value: number, width: number): string {
  return String(value).padStart(width, '0');
}

function categoryOf(metadata: PostMetadata): string | undefined {
  const value = metadata.frontMatter.category;
  return typeof value === 'string' && value.trim() !== ''
    ? value.trim()
    : undefined;
}

function Entry({
  post,
  number,
  width,
}: {
  post: Post;
  number: number;
  width: number;
}): ReactNode {
  const {metadata} = post;
  const category = categoryOf(metadata);

  return (
    <li className={styles.entry}>
      {/* The list already conveys the order, so the number is decorative. */}
      <span className={styles.number} aria-hidden="true">
        {formatNumber(number, width)}
      </span>
      <div className={styles.body}>
        <h2 className={styles.title}>
          <Link to={metadata.permalink} className={styles.link}>
            {metadata.title}
          </Link>
        </h2>
        {metadata.description !== '' && (
          <p className={styles.summary}>{metadata.description}</p>
        )}
      </div>
      {category !== undefined && (
        <span className={styles.category}>{category}</span>
      )}
    </li>
  );
}

export default function BlogListPage(props: Props): ReactNode {
  const {metadata, items, sidebar} = props;

  // Posts arrive newest first. The first row on a page therefore carries the
  // highest number on the blog, and the numbers count down from there, so the
  // oldest post on the last page ends at 01. `reversed` keeps the list's own
  // numbering in step with the printed numbers.
  const firstNumber = Math.max(
    1,
    metadata.totalCount - (metadata.page - 1) * metadata.postsPerPage,
  );
  const width = Math.max(2, String(metadata.totalCount).length);

  // The blog description defaults to the blog title, and repeating "Blog" in
  // both the <title> and the meta description says nothing to a search engine.
  const description =
    metadata.blogDescription !== '' &&
    metadata.blogDescription !== metadata.blogTitle
      ? metadata.blogDescription
      : undefined;

  return (
    <HtmlClassNameProvider
      className={clsx(
        ThemeClassNames.wrapper.blogPages,
        ThemeClassNames.page.blogListPage,
      )}>
      <SearchMetadata tag="blog_posts_list" />
      <BlogListPageStructuredData
        metadata={metadata}
        items={items}
        sidebar={sidebar}
      />
      <Layout title={metadata.blogTitle} description={description}>
        {/* Same grid as the About page (src/pages/about.md): eight columns,
            one column in, inside the container. That gives the index the same
            850px measure and the same left edge as the prose pages. */}
        <div className="container margin-vert--lg">
          <div className="row">
            <div className="col col--8 col--offset-1">
              <h1 className={styles.heading}>{metadata.blogTitle}</h1>
              <ol className={styles.index} reversed start={firstNumber}>
                {items.map((item, index) => (
                  <Entry
                    key={item.content.metadata.permalink}
                    post={item.content}
                    number={firstNumber - index}
                    width={width}
                  />
                ))}
              </ol>
              <BlogListPaginator metadata={metadata} />
            </div>
          </div>
        </div>
      </Layout>
    </HtmlClassNameProvider>
  );
}
