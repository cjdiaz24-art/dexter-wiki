import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import styles from "./page.module.css";
import Link from "next/link";

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);

  if (!session || session.user?.role !== "ADMIN") {
    // Basic protection - assuming role based strategy
    redirect("/");
  }

  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className={`container ${styles.adminContainer}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Admin <span className="accent">Dashboard</span></h1>
        <p className={styles.subtitle}>Welcome back, {session.user.name || "Admin"}. Manage the site content here.</p>
      </div>

      <div className={styles.grid}>
        <div className={styles.panel}>
          <h2>Content Mapping & API Links</h2>
          <p>Update external links for Novels and TV Shows here (Feature in development).</p>
          <button className="btn btn-outline" disabled>Manage External Links</button>
        </div>

        <div className={styles.panel}>
          <h2>User Management</h2>
          <p>Review registered users and assign roles.</p>
          <button className="btn btn-outline" disabled>View Users</button>
        </div>
      </div>

      <div className={styles.blogManagement}>
        <div className={styles.blogHeader}>
          <h2>Blog Management</h2>
          <Link href="/blog/new" className="btn btn-primary">+ Create Official Post</Link>
        </div>
        
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map(post => (
              <tr key={post.id}>
                <td>{post.title}</td>
                <td>
                  <span className={post.published ? styles.badgeSuccess : styles.badgeDraft}>
                    {post.published ? "Published" : "Draft"}
                  </span>
                </td>
                <td>{post.createdAt.toLocaleDateString()}</td>
                <td>
                  <button className={styles.actionBtn}>Edit</button>
                  <button className={`${styles.actionBtn} ${styles.actionBtnDanger}`}>Delete</button>
                </td>
              </tr>
            ))}
            {posts.length === 0 && (
              <tr>
                <td colSpan={4} className={styles.emptyState}>No posts available to manage.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
