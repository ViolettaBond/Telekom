import styles from './Navigation_style.module.scss';

function Navigation({ items, activeId, onChange }) {
    return (
        <div className={styles.navigationContainer}>
            <nav className={styles.navigation_p}>
                {items.map((item) => {
                    const isActive = item.id === activeId;
                    const iconSrc = isActive && item.iconActive ? item.iconActive : item.icon;

                    return (
                        <span
                            key={item.id}
                            className={`${styles.navigation_pp} ${isActive ? styles.active : ''}`}
                            onClick={() => onChange(item.id)}>
                            {iconSrc && (
                                <img src={iconSrc} alt={item.title} className={styles.icon} />
                            )}
                            {item.title}
                        </span>
                    );
                })}
            </nav>
        </div>
    );
}

export default Navigation;
