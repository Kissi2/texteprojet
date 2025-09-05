import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Welcome to Our Website</h1>
      <p className={styles.description}>
        This is a simple Next.js application with a styled homepage.
      </p>
      <Image
        src="/images/hero-image.jpg"
        alt="Hero Image"
        width={500}
        height={300}
        className={styles.heroImage}
      />
      <div className={styles.grid}>
        <a href="/register" className={styles.card}>
          <h2>Register &rarr;</h2>
          <p>Create a new account to get started.</p>
        </a>
        <a href="/login" className={styles.card}>
          <h2>Login &rarr;</h2>
          <p>Access your account and manage your settings.</p>
        </a>
      </div>
    </div>    
  );
}
