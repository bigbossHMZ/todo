import { Button, VARIANTS } from '@components/ui';
import React from 'react';
import { ReactComponent as MoonIcon } from './assets/moon-crescent.svg';
import { ReactComponent as SunIcon } from './assets/sunny-day.svg';
import * as styles from './DarkModeToggle.module.css';


export default function DarkModeToggle({ isDark, setIsDark }) {
    return (
        <Button
            className={styles.button}
            round={true}
            fill={true}
            txtVariant={VARIANTS.SECONDARY}
            onClick={() => setIsDark(!isDark)}
        >
            <div className={styles.container}>
                <div className={`${styles.icon} ${isDark && styles.active}`}>
                    <SunIcon className={styles.svg} />
                </div>
                <div className={`${styles.icon} ${!isDark && styles.active}`}>
                    <MoonIcon className={styles.svg} />
                </div>
            </div>
        </Button>
    );
}
