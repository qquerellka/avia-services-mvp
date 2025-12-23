import styles from "./ServicesPage.module.css";
import { servicesMock } from "../../entities/service/mock/services";
import type { Service } from "../../entities/service/model/types";
import { useSelection } from "../../features/selection/model/useSelection";
import { formatMoney } from "../../shared/lib/money";
import { Button } from "../../shared/ui/Button/Button";

function ServiceCard({
  service,
  selected,
  onAdd,
}: {
  service: Service;
  selected: boolean;
  onAdd: () => void;
}) {
  return (
    <article className={styles.card}>
      <div className={styles.cardTop}>
        <div className={styles.cardTitle}>{service.name}</div>
        <div className={styles.cardPrice}>{formatMoney(service.priceCents)}</div>
      </div>

      <Button
        variant={selected ? "secondary" : "primary"}
        onClick={onAdd}
        disabled={selected}
        aria-label={selected ? "Услуга уже добавлена" : "Добавить услугу"}
      >
        {selected ? "Добавлено" : "Добавить"}
      </Button>
    </article>
  );
}

function Summary({
  items,
  totalCents,
  onRemove,
}: {
  items: Service[];
  totalCents: number;
  onRemove: (id: string) => void;
}) {
  const isEmpty = items.length === 0;

  return (
    <aside className={styles.summary}>
      <div className={styles.summaryHeader}>
        <h2 className={styles.summaryTitle}>Итого</h2>
        <div className={styles.summaryHint}>Выбранные услуги и сумма</div>
      </div>

      <div className={styles.summaryBody}>
        {isEmpty ? (
          <div className={styles.empty}>Пока ничего не выбрано. Добавьте услуги из списка.</div>
        ) : (
          <ul className={styles.selectedList}>
            {items.map((s) => (
              <li key={s.id} className={styles.selectedItem}>
                <div className={styles.selectedLeft}>
                  <div className={styles.selectedName}>{s.name}</div>
                  <div className={styles.selectedPrice}>{formatMoney(s.priceCents)}</div>
                </div>

                <Button
                  variant="danger"
                  className={styles.removeBtn}
                  onClick={() => onRemove(s.id)}
                >
                  Удалить
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={styles.summaryFooter}>
        <div className={styles.totalRow}>
          <span className={styles.totalLabel}>Сумма</span>
          <span className={styles.totalValue}>{formatMoney(totalCents)}</span>
        </div>

        <Button variant="primary" disabled={isEmpty}>
          Оформить заказ
        </Button>
      </div>
    </aside>
  );
}

export function ServicesPage() {
  const { selectedServices, totalCents, isSelected, add, remove } = useSelection();

  return (
    <div className={styles.layout}>
      <section className={styles.list}>
        <h2 className={styles.sectionTitle}>Доступные услуги</h2>

        <div className={styles.grid}>
          {servicesMock.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              selected={isSelected(service.id)}
              onAdd={() => add(service)}
            />
          ))}
        </div>
      </section>

      <Summary items={selectedServices} totalCents={totalCents} onRemove={remove} />
    </div>
  );
}
