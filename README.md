# The Ebb Road

An original romantic fantasy played entirely in yes and no. The sea has gone out for forty nights, your sister's name has gone with it, and the road to the drowned city is open.

- 39 scenes across seven chapters, about 35 in a playthrough
- Three slow-burn romances (Ister, Dacey, Oriel), or none
- Character builder: name, pronouns, look, calling and keepsake, with skills that decide risky choices
- 17 endings to collect
- A journal of people, places and lore that fills in as you play
- Works on phones and computers, saves by itself, and plays offline once installed

## Put it online

In the repository on GitHub, open **Settings > Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, and save. The game appears at `https://<your-username>.github.io/<repository>/` after a minute or so. On a phone, open that page and choose "Add to Home Screen".

There is nothing to build or install.

## Controls

Tap Yes or No, swipe right for yes and left for no, or press `Y` and `N`. `J` opens the journal.

## Change it

- `js/story.js`: every scene, ending, character and place. The format is explained at the top.
- `js/art.js`: all the pictures, drawn in code.
- `js/rules.js`: skills, romance and branching.
- `js/game.js`, `css/style.css`: screens and looks.

After editing the story, run `node test/play.js`. It plays 5,000 random games and reports broken text, missing art or scenes nobody can reach.

## Credits

The story, characters, world and art are original to this game. Fonts: Alegreya and IM Fell DW Pica, under the SIL Open Font License (see `fonts/`).
