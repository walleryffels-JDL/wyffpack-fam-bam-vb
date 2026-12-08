# Sign music

Put MP3s here (for example, recordings of Mom playing the piano) and the arrow
sign plays them, shuffled, instead of the built-in music-box carols.

- Upload on github.com: open this folder, then **Add file → Upload files**.
- Music has to be on in `sign/messages.json`: `"music": true`.
- `"musicVolume"` (0 to 1) sets how loud they play.
- The sign checks this folder for new files about every 30 minutes, or right away when the page is reloaded.
- MP3, M4A, WAV and OGG files work; MP3 is the safest for the TV.
