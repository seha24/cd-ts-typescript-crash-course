import { Coach } from './Coach';

export class FootballCoach implements Coach {
  getDailyWorkout(): string {
    return '30 minutes free kicks';
  }
}
