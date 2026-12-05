# Guess Game

![Guess-Game live site](https://github.com/user-attachments/assets/9452c6c8-c5b5-4a27-9301-6220ab9b1140)

**Live demo:** https://guess-game-sooty.vercel.app

A number guessing game built with HTML, CSS and vanilla JavaScript. No libraries, no build step.


## How to play

- The game picks a random whole number from 0 to 20.
- Type a guess and press **Submit**. You start with 5 chances.
- A correct guess adds 1 to your score and picks a new number.
- A wrong guess costs 1 chance. At 0 chances the game shows the number and locks the input.
- Press **Reset** to start over (score and chances go back to 0 and 5).
- Input outside 0 to 20, or not a number, shows an alert and costs nothing.

The game does not tell you if a wrong guess was too high or too low.

## Run locally

```bash
git clone https://github.com/mohammedhany01/Guess-Game.git
cd Guess-Game
```

Open `index.html` in your browser. No install needed.

## Files

```
index.html      page structure
GuessGame.css   styling
GuessGame.js    game logic
```

## Author

Mohammed Hany - https://github.com/mohammedhany01
