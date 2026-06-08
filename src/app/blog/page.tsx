import Link from "next/link";
import { prisma } from "@/lib/prisma";
import styles from "./page.module.css";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ q?: string, tag?: string }> }) {
  const session = await getServerSession(authOptions);
  
  const q = (await searchParams).q || "";
  const tagFilters = (await searchParams).tag || "";

  // Prisma query
  const posts = await prisma.post.findMany({
    where: {
      published: true,
      title: { contains: q },
      ...(tagFilters ? { tags: { some: { name: tagFilters } } } : {})
    },
    include: {
      author: true,
      tags: true,
      _count: {
        select: { comments: true }
      }
    },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className={`container ${styles.blogContainer}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Community Blog</h1>
        <p className={styles.subtitle}>Discuss theories, dive into lore, and connect with other fans.</p>
      </div>

      <div className={styles.topBar}>
        <form className={styles.searchForm}>
          <input 
            type="text" 
            name="q" 
            defaultValue={q} 
            placeholder="Search posts..." 
            className={`input-field ${styles.searchInput}`} 
          />
          <button type="submit" className="btn btn-primary">Search</button>
        </form>

        {session?.user ? (
          <Link href="/blog/new" className="btn btn-primary">
            + New Post
          </Link>
        ) : (
          <Link href="/login" className="btn btn-outline">
            Login to Post
          </Link>
        )}
      </div>

      <div className={styles.grid}>
        {posts.map(post => (
          <div key={post.id} className={styles.postCard}>
            <div className={styles.postHeader}>
              <h2 className={styles.postTitle}>
                <Link href={`/blog/${post.id}`}>{post.title}</Link>
              </h2>
              <span className={styles.postDate}>{post.createdAt.toLocaleDateString()}</span>
            </div>
            
            <p className={styles.postExcerpt}>{post.content.substring(0, 150)}...</p>
            
            <div className={styles.postFooter}>
              <div className={styles.authorInfo}>
                <span className={styles.authorBadge}>{post.author.name?.charAt(0) || "U"}</span>
                <span className={styles.authorName}>{post.author.name || "Anonymous User"}</span>
              </div>
              
              <div className={styles.postMeta}>
                <span className={styles.comments}>💬 {post._count.comments} Comments</span>
              </div>
            </div>

            {post.tags.length > 0 && (
              <div className={styles.tags}>
                {post.tags.map(t => (
                  <Link href={`/blog?tag=${t.name}`} key={t.id} className={styles.tag}>
                    #{t.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
        
        {posts.length === 0 && (
          <div className={styles.emptyState}>
            <h2>No posts found.</h2>
            <p>Be the first to start the discussion!</p>
          </div>
        )}
      </div>
    </div>
  );
}
