"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const BasketBallCoach_1 = require("./BasketBallCoach");
const FootballCoach_1 = require("./FootballCoach");
let basketBallCoach1 = new BasketBallCoach_1.BasketBallCoach();
let footballCoach1 = new FootballCoach_1.FootballCoach();
let coaches = [];
coaches.push(basketBallCoach1);
coaches.push(footballCoach1);
for (const coach of coaches) {
    console.log(coach.getDailyWorkout());
}
