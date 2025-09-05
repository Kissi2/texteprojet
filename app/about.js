
import styles from "./page.module.css";

export default function About() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Welcome to Our Website</h1>
      <p className={styles.description}>
        This is a simple Next.js application with a styled homepage.
      </p>
    </div>    
  );
}
