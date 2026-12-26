// Lo que LUMI le pide al teléfono: avisos locales y pasar alarmas al calendario.
export const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

/** 'ok' | 'install' | 'unsupported' | 'denied' */
export async function allowNotify() {
  if (isIOS && !standalone()) return 'install';
  if (!('Notification' in window) || !('serviceWorker' in navigator)) return 'unsupported';
  return (await Notification.requestPermission()) === 'granted' ? 'ok' : 'denied';
}
export async function notify(title, body, tag, url) {
  if (globalThis.Notification?.permission !== 'granted') return;
  const reg = await navigator.serviceWorker.ready;
  await reg.showNotification(title, { body, tag, renotify: true, icon: 'icons/icon-192.png', badge: 'icons/badge.png', vibrate: [120, 60, 240], data: { url }, lang: 'es' });
}

/** Entrega un archivo con el menú Compartir o como descarga. 'shared' | 'saved' | 'cancelled' */
export async function sendFile(text, name, type) {
  const file = new File([text], name, { type });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return 'shared'; } catch (e) { if (e.name === 'AbortError') return 'cancelled'; }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file); a.download = name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  return 'saved';
}
