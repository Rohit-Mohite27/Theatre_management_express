import cron from 'node-cron';
import { expireStaleLocks } from '../features/seatlock/seatlock.service';

export function startSeatlockCron() {
  cron.schedule('* * * * *', async () => {
    try {
      const count = await expireStaleLocks();
      if (count > 0) console.log(`[seatlock-cron] Expired ${count} lock(s)`);
    } catch (err) {
      console.error('[seatlock-cron] Error:', err);
    }
  });
  console.log('[seatlock-cron] Started — runs every minute');
}
