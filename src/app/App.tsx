import styles from "./App.module.css";
import { ServicesPage } from "../pages/ServicesPage/ServicesPage";

export function App() {
  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div>
            <h1 className={styles.title}>Дополнительные услуги</h1>
            <p className={styles.subtitle}>Выберите нужные опции и перейдите к оформлению</p>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <ServicesPage />
      </main>
    </div>
  );
}
