import ResidentsLayout from "@components/ResidentsIncorporated/ResidentsLayout";
import Head from "next/head";
import styles from "@components/ResidentsIncorporated/MenuPage.module.css";
import modalStyles from "@components/ResidentsIncorporated/MenuModal.module.css";

export default function MenuPage() {
  return (
    <ResidentsLayout>
      <Head>
        <title>Menu | Residents Incorporated</title>
      </Head>
      <main className={styles.page} aria-label="Residents Incorporated menu">
        <div className={modalStyles.imageContainer}>
          <img
            src="/residents-incorporated/images/thetent/menu.png"
            alt="Residents Incorporated — Menu"
          />
        </div>
      </main>
    </ResidentsLayout>
  );
}
