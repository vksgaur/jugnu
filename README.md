# Jugnu: read, think, wonder

A quiet, screen-time-friendly learning app for a reader of about 7 to 9. Each day a tree has four lanterns to light: a story, a word activity, a number activity, and something to wonder about, solve or write.

- Plain HTML, CSS and JavaScript. No build step, accounts, ads or tracking.
- Progress and writing are saved only in the browser being used. Voice recordings are never saved.
- Works offline after the first visit once it is hosted, and can be added to the Home Screen.

**Run it:** `python3 -m http.server 8421`, then open http://localhost:8421

She can tap any word in a story to hear it, see its meaning and keep it. Kept words are coloured in every story, collect in **My words**, and come back as memory cards after longer and longer gaps. Meanings are in `js/glossary.js`.

**States of India** and **World capitals** teach four new places at a time, then ask about them in different ways. The facts are in `js/places.js` and were checked in December 2026.

**Map of India** has a puzzle of the 36 states and union territories, a train that can only cross shared borders, and a hunt that lights up the map. Shapes in `js/indiamap.js` are simplified from the [States map](https://github.com/datameet/maps/tree/master/States) by the DataMeet India community, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

**Jigsaws** come in 24, 36, 48, 60 and 100 pieces. The ten pictures are drawn by `js/pictures.js` and change every time one is finished. Family photos can be puzzles too; they are kept only in the browser's database on that device.

**Add stories, words, spellings and questions:** edit `js/content.js`. The first answer is always the right one, and `ev` must match the story text exactly.

**After any change to a hosted copy:** raise the number in `CACHE` at the top of `sw.js`.

## Why it works this way

- Predicting, questioning, clarifying, inferring and retelling come from the US Institute of Education Sciences guide on reading comprehension, which rates teaching these strategies as having strong evidence.
- Number facts come a few at a time, return after longer gaps, and show a picture and a strategy when missed. There is no timer: research supports timed practice only once a child is already accurate.
- Few rewards and no distracting extras, because those pull children away from the learning. The story ends with something to tell a real person.
