import React from 'react';
import { ReactComponent as MoonIcon } from './assets/moon-crescent.svg';
import { ReactComponent as SunIcon } from './assets/sunny-day.svg'
import './DarkModeToggle.css'

const PREFIX = 'dark-mode-toggle'


function cx(...classes) {
    return classes
        .flat()
        .map(className => {
            if (!className) return ''
            return `${PREFIX}-${className}`;
        })
        .filter(Boolean)
        .join(' ')
}

export default function DarkModeToggle({ isDark, setIsDark }) {
    return (
        <button
            className={cx('button')}
            onClick={() => setIsDark(!isDark)}
        >
            <div className={cx('icon-container')}>
                <div className={cx('icon', 'sun-icon', isDark && 'active')}>
                    <SunIcon />
                </div>
                <div className={cx('icon', 'moon-icon', !isDark && 'active')}>
                    <MoonIcon />
                </div>
            </div>
        </button>
    );
}
