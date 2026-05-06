import styles from './MetricCard.module.css';

/**
 * @param {Object} props
 * @param {string} props.title
 * @param {string} props.value
 */
const MetricCard = ({ title, value }) => {
    return (
    <div className={styles.card}>
        <p className={styles.title}>{title}</p>
        <h3 className={styles.value}>{value}</h3>
    </div>
    );
};
export default MetricCard;