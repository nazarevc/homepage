# Powder Run tools

Powder Run is the game at nazare.io/powder/. Its code lives in this repository:

- `powder/` - the game: `index.html`, `game.js` (one file, three.js r128), rider models and dance clips in `powder/riders/`, music.
- `_scores-worker/` - the Cloudflare Worker for the score boards (`worker.js`) and the live race rooms (`room.js`). The deployed copy is on the `main` branch.
- `_powder-tools/` - model tools. `glb_rig2.py <file.glb> <name> <height>` turns a rigged GLB into a rider file. `split_legs.py <name> write` fixes joined legs. `glb_clip.py <file.glb> <name> <height>` writes a dance clip.
- `_powder-tools/tests/` - the scripts used to check each version. They are working scripts, not a test suite.

## Running the test scripts

They need Node, `puppeteer-core` and Chrome at `/usr/bin/google-chrome`.

    python3 -m http.server 8765        # from the repository root
    cd _powder-tools/tests && npm i puppeteer-core
    node feel.js                       # a bot rides four events to the finish
    node pipe86.js 'ev=pipe&mt=0&pv=1' # three judged runs in the Half Pipe
    node bx.js                         # the boardercross race at Aspen

`?manual` in the address stops the frame loop, so a script drives the game with `__game.tick`. `pv=1` sends scores to test boards. Scripts named `p86.py` and `p87.py` are one-time patches that are already applied.
