import 'dotenv/config';
import app from './app';
import { env } from './config/env';
import { startSeatlockCron } from './jobs/seatlock.job';

startSeatlockCron();

app.listen(env.PORT, () => {
  console.log(`Server running on port ${env.PORT}`);
});
