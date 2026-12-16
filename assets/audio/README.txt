LOOTDROP SOUND SLOTS
====================

Put your own audio files here. The site works without them.

1. Lobby music
   assets/audio/lobby.mp3
   A loop. Keep it under 100 MB (GitHub blocks bigger files).
   Music starts after the first click or tap, because browsers block sound before that.
   The play position is remembered, so changing page does not restart it.

2. Sound effects
   assets/audio/sfx/hover.mp3
   assets/audio/sfx/click.mp3
   assets/audio/sfx/add.mp3
   assets/audio/sfx/remove.mp3
   assets/audio/sfx/confirm.mp3
   assets/audio/sfx/success.mp3
   assets/audio/sfx/error.mp3
   assets/audio/sfx/chat.mp3
   assets/audio/sfx/scan.mp3
   assets/audio/sfx/open.mp3

   Short clips work best: 60 to 400 ms for clicks and hovers.

3. To change volumes, add a new sound, or swap a file name, edit:
   js/sounds.js
   Every sound has a volume and a fallback tone. A missing file plays the fallback tone.

4. To turn sound off, use the sparkle button in the navigation bar.
   The choice is saved in the browser.
