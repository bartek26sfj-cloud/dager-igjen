import {
  differenceInCalendarDays,
  formatDistanceToNow,
  format,
} from "date-fns";
import { nb } from "date-fns/locale";
import styles from "./Countdown.module.css";

function Countdown({ targetDate, label }) {
  const target = new Date(targetDate);
  const today = new Date();

  const days = differenceInCalendarDays(target, today);
  const distance = formatDistanceToNow(target, { addSuffix: true, locale: nb });
  const prettyDate = format(target, "d. MMMM yyyy", { locale: nb });

  let message;
  if (days > 0) {
    message = `${days} dager igjen`;
  } else if (days === 0) {
    message = "Det er i dag!";
  } else {
    message = `${Math.abs(days)} dager siden`;
  }

  return (
    <div className={styles.card}>
      {label && <h2 className={styles.label}>{label}</h2>}
      <p className={styles.days}>{message}</p>
      <p className={styles.distance}>{distance}</p>
      <p className={styles.fullDate}>{prettyDate}</p>
    </div>
  );
}

export default Countdown;