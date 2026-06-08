import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import styles from "./page.module.css";
import { prisma } from "@/lib/prisma";

export default async function NewBlogPostPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/api/auth/signin");
  }

  async function createPost(formData: FormData) {
    "use server"
    
    // Server action to create post
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;
    const tagsInput = formData.get("tags") as string;
    
    if (!title || !content) return;

    // Split tags by comma and trim
    const tagNames = tagsInput.split(',').map(t => t.trim()).filter(t => t);

    // Get current session
    const activeSession = await getServerSession(authOptions);
    if (!activeSession?.user?.id) return;

    await prisma.post.create({
      data: {
        title,
        content,
        authorId: activeSession.user.id,
        published: true, // Auto-publish for simplicity in this version
        tags: {
          connectOrCreate: tagNames.map(name => ({
            where: { name },
            create: { name }
          }))
        }
      }
    });

    redirect("/blog");
  }

  return (
    <div className={`container ${styles.editorContainer}`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Create <span className="accent">New Post</span></h1>
        <p className={styles.subtitle}>Share your thoughts with the Dexter community.</p>
      </div>

      <form action={createPost} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="title" className={styles.label}>Title</label>
          <input 
            type="text" 
            id="title" 
            name="title" 
            className={`input-field ${styles.input}`} 
            required 
            placeholder="A very interesting theory about Harrison..."
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="tags" className={styles.label}>Tags (comma separated)</label>
          <input 
            type="text" 
            id="tags" 
            name="tags" 
            className={`input-field ${styles.input}`} 
            placeholder="Dexter, Theory, New Blood"
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="content" className={styles.label}>Content</label>
          <textarea 
            id="content" 
            name="content" 
            className={`input-field ${styles.textarea}`} 
            required 
            placeholder="Write your post here..."
            rows={15}
          />
        </div>

        <div className={styles.formActions}>
          <button type="submit" className="btn btn-primary">Publish Post</button>
        </div>
      </form>
    </div>
  );
}
