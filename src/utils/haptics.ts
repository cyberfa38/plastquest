import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';

async function safelyRun(action: () => Promise<unknown>): Promise<void> {
  if (!Capacitor.isNativePlatform() || Capacitor.getPlatform() !== 'ios') return;
  try { await action(); } catch { /* Haptics are an enhancement; never interrupt learning flows. */ }
}

export function selectionHaptic(): Promise<void> {
  return safelyRun(() => Haptics.impact({ style: ImpactStyle.Light }));
}

export function lightImpactHaptic(): Promise<void> {
  return safelyRun(() => Haptics.impact({ style: ImpactStyle.Light }));
}

export function successHaptic(): Promise<void> {
  return safelyRun(() => Haptics.notification({ type: NotificationType.Success }));
}

export function errorHaptic(): Promise<void> {
  return safelyRun(() => Haptics.notification({ type: NotificationType.Error }));
}
