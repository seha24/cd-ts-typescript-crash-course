import { Coach } from './Coach';

import { BasketBallCoach } from './BasketBallCoach';
import { FootballCoach } from './FootballCoach';

let basketBallCoach1 = new BasketBallCoach();
let footballCoach1 = new FootballCoach();

let coaches: Coach[] = [];

coaches.push(basketBallCoach1);
coaches.push(footballCoach1);

for (const coach of coaches) {
  console.log(coach.getDailyWorkout());
}
