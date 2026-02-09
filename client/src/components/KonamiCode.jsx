import { useEffect, useState } from 'react';
import './KonamiCode.css';

const KONAMI_CODE = [
    'ArrowUp',
    'ArrowUp',
    'ArrowDown',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ArrowLeft',
    'ArrowRight',
    'b',
    'a'
];

function KonamiCode({ onActivate }) {
    const [keys, setKeys] = useState([]);
    const [activated, setActivated] = useState(false);

    useEffect(() => {
        const handleKeyPress = (event) => {
            const newKeys = [...keys, event.key];

            // Keep only the last 10 keys
            if (newKeys.length > 10) {
                newKeys.shift();
            }

            setKeys(newKeys);

            // Check if the konami code was entered
            const konamiString = KONAMI_CODE.join(',');
            const keysString = newKeys.join(',');

            if (keysString === konamiString && !activated) {
                setActivated(true);
                onActivate();
                playSuccessSound();
                showNotification();
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [keys, activated, onActivate]);

    const playSuccessSound = () => {
        // Create a simple beep sound using Web Audio API
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.frequency.value = 800;
            oscillator.type = 'square';

            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        } catch (e) {
            console.log('Audio not supported');
        }
    };

    const showNotification = () => {
        const notification = document.createElement('div');
        notification.className = 'konami-notification';
        notification.innerHTML = `
      <div class="notification-content">
        <h2>★ KONAMI CODE ACTIVATED! ★</h2>
        <p>30% DISCOUNT UNLOCKED!</p>
        <p class="notification-small">You've found the secret!</p>
      </div>
    `;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 500);
        }, 5000);
    };

    return null;
}

export default KonamiCode;
