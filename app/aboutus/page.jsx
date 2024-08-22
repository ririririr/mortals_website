import Navbar from "../(components)/Navbar";
import Image from "next/image";
import styles from "./page.module.css";

export default function MortalsPage() {
  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.clubSection}>
        <div className={styles.clubText}>
          <h1>Mortals Club</h1>
          <ul className={styles.clubDetails}>
            <li>
              <span>Club founder&apos;s name:</span> Jobs in the foundation for
              website
            </li>
            <li>
              <span>Club&apos;s teacher:</span> Jobs in the foundation for
              website
            </li>
            <li>
              <span>Club member:</span> Jobs in the foundation for website
            </li>
            <li>
              <span>Club member:</span> Jobs in the foundation for website
            </li>
            <li>
              <span>Club member:</span> Jobs in the foundation for website
            </li>
            <li>
              <span>Club member:</span> Jobs in the foundation for website
            </li>
            <li>
              <span>Club member:</span> Jobs in the foundation for website
            </li>
            <li>
              <span>Club member:</span> Jobs in the foundation for website
            </li>
            <li>
              <span>Club member:</span> Jobs in the foundation for website
            </li>
            <li>
              <span>Club member:</span> Jobs in the foundation for website
            </li>
            <li>
              <span>Club member:</span> Jobs in the foundation for website
            </li>
          </ul>
        </div>
        <div className={styles.clubImage}>
          <Image
            src="/placeholder.png"
            alt="Club Image"
            width={500}
            height={500}
            className={styles.image}
          />
        </div>
      </div>
    </div>
  );
}
