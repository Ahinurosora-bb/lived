import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Local notifications only: they are scheduled on the phone and need no server.

const CHANNEL = 'lumi';
const supported = Platform.OS === 'ios' || Platform.OS === 'android';

if (supported) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
  });
}

export async function canNotify(ask = false) {
  if (!supported) return false;
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL, { name: 'Lumi', importance: Notifications.AndroidImportance.DEFAULT });
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  return ask && current.canAskAgain ? (await Notifications.requestPermissionsAsync()).granted : false;
}

export async function schedule(id: string, date: Date, title: string, body: string) {
  await Notifications.scheduleNotificationAsync({
    identifier: id,
    content: { title, body },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date, channelId: CHANNEL },
  });
}

// Cancels only the notifications whose id starts with `prefix`.
export async function cancelAll(prefix: string) {
  if (!supported) return;
  const waiting = await Notifications.getAllScheduledNotificationsAsync();
  await Promise.all(waiting.filter((n) => n.identifier.startsWith(prefix)).map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier)));
}
