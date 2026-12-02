import styles from "./script.module.css";
import { FaSnowflake } from "react-icons/fa";

const snowflakes = Array.from({ length: 35 }).map((_, i) => ({
    id: i,
    left: ((i * 29 + 7) % 98) + "%",
    animationDuration: 5 + ((i * 17) % 70) / 10 + "s",
    animationDelay: ((i * 13) % 50) / 10 + "s",
    fontSize: 14 + ((i * 11) % 18) + "px",
    opacity: 0.4 + ((i * 7) % 60) / 100,
}));

export default function Snowfall() {
    return (
        <div className={styles.container}>
            {snowflakes.map((flake) => (
                <span
                    key={flake.id}
                    className={styles.snow}
                    style={{
                        left: flake.left,
                        animationDuration: flake.animationDuration,
                        animationDelay: flake.animationDelay,
                        fontSize: flake.fontSize,
                        opacity: flake.opacity,
                    }}
                >
                    <FaSnowflake />
                </span>
            ))}
        </div>
    );
}
