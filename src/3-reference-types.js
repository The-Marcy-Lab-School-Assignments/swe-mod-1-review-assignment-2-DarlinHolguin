const team1 = {
  name: "Warriors",
  wins: 45,
  losses: 20
};



const team2 = { ...team1 };
team2.wins = 50;
team2.losses = 15;


console.log(team1.wins, team1.losses)

console.log(team2.wins, team2.losses)
/* 
Part A: What will team1.wins and team1.losses be after this code runs? Write your prediction as a comment below:

- Prediction: Based on looking at this code, I predict that team1 wins and losses will also change to 50 wins & 15 losses.
-I predicted this because team2 is being set to equal team1, therefor now both team1 and team2 will be referencing the same object in memory.

Part B: Fix the code so that team2 is a TRUE COPY of team1. After making your fix, changing team2 should NOT affect team1.
Part C: Verify your fix by logging both team1.wins (should still be 45) and team2.wins (should be 50)
*/