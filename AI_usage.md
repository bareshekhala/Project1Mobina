# 🤖 AI Assistance

This document contains examples of how I used ChatGPT during the development of this project.

---

# 🎨 Creating the photos for the game

## Prompt Examples

### First screen

> I want a background photo for a 2D game inspired by Shahnameh so I can use it as a cover and first screen. I want to see the Alborz mountain in the horizon and the scene has to be in perspolis. I want it to be a little bit pixel like and i want it to be high quality like 4k. I also want to see the sunrise near the mountains. dont make it too crowded. i want sth minimal.

### GameOver screen

> I want exactly this photo but with sunset.

---

# 📖 As a learning tool

I tried to better understand the code from the quiz, the mini project, and the game we built in class. So I used ChatGPT to explain them to me.

---

## Prompt

> Explain step by step and in an easy way how the enemy spawning system works in the following code. Specifically explain what setInterval(), spawnRate, enemySpawnIntervalId, gameLoop(), and addNewEnemy() do.

### Answer

The enemy spawning system is usually separated from the game loop. This makes the code easier to control and lets enemies appear at a fixed rate regardless of how fast the game is rendering.

Here's how each part works.

1. gameLoop()

The game loop is the heart of the game.

It runs continuously, usually around 60 times per second, and updates everything that is already in the game.......

---

## Prompt

> How can I increase or decrease the opacity in the css code with a specific color background?

### Answer

1. Best option: Use rgba() for the background.

If you only want the background to be transparent (while keeping the text fully opaque), use rgba().

```css
.container {
  background-color: rgba(0, 0, 0, 0.5);
}
```

The last value is the opacity:

- 0 = completely transparent
- 0.2 = 20% opacity
- 0.5 = 50% opacity
- 0.8 = 80% opacity
- 1 = completely opaque

---

# 🐞 Debugging

## Prompt

> I implemented collision detection between my player and the enemies, but I'm having an issue. The collision is being detected even when there is still a large vertical distance between the player and the enemy. For example, the player dies even if an enemy passes below the player. Do you know how I can fix this?

### Answer

these parts of the answer helped me:

2. Your sprite image is larger than the visible character

...........

Instead of using the whole sprite:

```js
player.width
player.height
```

create a smaller hitbox.

......

### ✍️ Result

I was able to make the hitboxes smaller. So the collision is way better now but it can still improve.

---

## Prompt

> what is hitboxes and can i change its size?

### Answer

Yes! In fact, most games intentionally make hitboxes smaller than the character sprites because it makes the game feel fairer.

What is a hitbox?

A hitbox is an invisible shape that the game uses to detect collisions.

The important thing is:

The game checks collisions using the hitbox, not the visible image.

......

Even if the edges of the sprite touch an enemy, the player won't die until the smaller hitbox is hit.

A common way to do it:

Instead of hardcoding numbers, many games define a padding:

.......

---

## Prompt

> how can i know how much should i add or increase?

### Answer

There isn't a formula for this—it's mostly visual testing.

Game developers usually tweak hitboxes until the collisions feel fair.

Here's the easiest way to do it.

Step 1: Draw the hitbox.

Temporarily draw a rectangle where your game thinks the collision box is:

......

### ✍️ Result

I was able to make the hitboxes smaller. So the collision is way better now but it can still improve.

---

## Prompt

> I'm creating a shooting mechanic for my JavaScript game, but the weapon that shoots from the player disappears immediately after being created. It spawns correctly, but it gets removed before it has a chance to move. What could be causing this?

### Answer

1. You're removing it too early (Most common)

....

3. You're updating in the wrong order

....

6. Collision detection removes it instantly

...

How to debug it

Add a few console.log() statements to see what happens over successive frames.

### ✍️ Result

The explanation helped me realize that the projectile's initial position and the despawn logic were being checked too early.

---

## Prompt

> My game looks correct in Chrome and Opera, but the fonts and layout are different in Safari. How can I make the appearance consistent across all the browsers?

### Answer

This is a very common issue.

Safari has its own rendering engine (WebKit), and it doesn't always display fonts, spacing, and layouts exactly the same as Chrome or Opera (which both use Chromium).

Here are the most common causes and fixes.

1. Font differences (Most common):

Safari may use a fallback font if your custom font isn't loaded correctly....

### ✍️ Result

I downloaded a new font and imported it into my project.

---

## Prompt

> My music button causes the layout to shift because it is outside my game screens. What is a better way to keep it fixed while switching between screens? should I add it separately to each screen? becasue the button does not work on some screens.

### Answer

You don't need to duplicate the button on every screen.

Instead, keep a single music button and audio element outside the individual game screens in a separate container.

Position this container with position: fixed so it stays in the same place regardless of which screen is visible.

If the button only works on some screens, the issue is most likely related to your JavaScript rather than the HTML structure.

Make sure you are attaching the event listener only once and that you are not recreating or replacing the button when switching between screens.

This way, the same button can control the background music throughout the entire game.

### ✍️ Result

My problem was solved when I changed the position to fixed.

---

# 💡 Brainstorming

## Prompt

> i have 4 specific players with their specific weapons. i want the user to pick its character and i want the weapon image to be changed according to each character. for example Faranak the light image, Arash arrow image and sth like that. do you suggest i add these images in the weapon class or do you think it is better to add them in the HTML. I want to use them later in the js so the weapon image becomes the weapon image of the character the user selected.

### Answer

I would not put the weapon images in the HTML.

The HTML should only contain elements that are actually displayed on the page (buttons, screens, etc.).

Weapon images are part of your game's data and logic, so they belong in JavaScript.

A clean way to organize it is:

Option 1 (Recommended): Store the weapon image in each character.

Each character "knows" which weapon it uses.

....

---

## Prompt

> is there any way to add sth in the HTML and not seeing it and use it later in js? because I have already have some of my characters info in the HTML and have already used the information in the game and I dont want to change everything again...

### Answer

Yes!

There are several ways to store information in the HTML without displaying it.

Since you've already built part of your game around HTML, you don't necessarily have to rewrite everything.

Here are the best options:

- Option 1: Hidden `<img>` elements (Simple and common)
- Option 2: Use `data-*` attributes (My favorite if you already have character cards)
- Option 3: Hidden inputs

Which one should you choose?

Since you said:

"I already have some of my characters info in the HTML."

I would probably keep all the character data together.

For example:

```html
<div
    class="character"
    data-name="Arash"
    data-health="100"
    data-speed="8"
    data-weapon="./images/arrow.png">
</div>
```

### ✍️ Result

I decided to use HTML data-* attributes because I had already built my character selection system around HTML cards.

---

# 📝 Document writing

## Prompt

> i want to write a readme file for my Ironhack game project. can you tell me what sections should I have? should I add videos or sourses that I used? is it needed to add why I chose this theme?

### Answer

.....

1. Title...
2. Description / About the Game....
3. Why this theme? (Optional, but recommended)....

....

14. Resources

Yes, you can include resources, but there's a difference between credits and references.

Use Credits for assets you actually used....

Use Resources for learning materials...

Recommended final structure:

- 🎮 Play the Game
- 📖 Description
- ✨ Inspiration
- 🕹 Gameplay
- 🎮 Controls
- ⭐ Features
- 🛠 Technologies Used
- 📂 Project Structure
- 🚀 Future Improvements
- 📸 Screenshots
- 🎥 Gameplay Demo
- 🙏 Credits
- 📚 Resources
- ❤️ Acknowledgements

### ✍️ Result

I used the suggested README structure as a starting point and customized it to fit my own project.