import { createCoach } from './createCoach';

// The only door to the coach. Screens never know which coach is behind it.
// With no address set, the fake coach answers on the phone.
// The address is public. The API key belongs on that server, NEVER in this app.
export const coach = createCoach(process.env.EXPO_PUBLIC_COACH_URL);
