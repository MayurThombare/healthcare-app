import { useEffect } from 'react';

export const useNotifications = () => {
  const requestPermission = async () => {
    if (!('Notification' in window)) return;
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      new Notification('HealthOS', {
        body: 'Notifications enabled! You\'ll receive patient alerts here.',
        icon: '/vite.svg',
      });
    }
  };

  const sendNotification = (title: string, body: string) => {
    if (Notification.permission === 'granted') {
      new Notification(title, { body, icon: '/vite.svg' });
    }
  };

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then(() => console.log('SW registered'))
        .catch(console.error);
    }
  }, []);

  return { requestPermission, sendNotification };
};