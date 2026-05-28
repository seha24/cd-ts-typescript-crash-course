import { Coach } from './Coach';

export class BasketBallCoach implements Coach {
  getDailyWorkout(): string {
    return 'practice dribbling';
  }
}
