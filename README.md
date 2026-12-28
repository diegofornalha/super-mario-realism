# Super Mario Realism · The Crown Conduit

**[Play in your browser →](https://chetaslua.github.io/super-mario-realism/)** · [Watch the trailer](https://chetaslua.github.io/super-mario-realism/trailer/) · [Download the game](https://github.com/ChetasLua/super-mario-realism/releases/download/v6.0.0/super-mario-realism-v6.html)

[![Super Mario Realism — The Crown Conduit](cover.jpg)](https://chetaslua.github.io/super-mario-realism/)

Recover three Conduit Cores and bring down Krag-Bowser’s bridge. The whole game lives in [one HTML file](index.html), including the 3D renderer, physics, procedural scenery and sound. No installation, account or build step.

### Try this on your first run

- **Sunlit Aqueduct** — Fire at the amber winch, then walk into the scene to explore the rear deck. Watch how the work crew responds to a fire.
- **Stormy Viaduct** — Carry speed across wet stone. Wait for the freight lift on the far side of the walkway, then jump back toward the camera.
- **Obsidian Foundry** — Follow the casting line past the molten metal. In the last chamber, time a shot at a blue valve just as the warden passes it.

[![The Aqueduct, the Viaduct, the Foundry and Krag-Bowser](trailer/chapters.jpg)](https://chetaslua.github.io/super-mario-realism/trailer/)

### Controls

| Action | Keyboard and mouse |
| :--- | :--- |
| Move across the platform | **A / D** or **← / →** |
| Walk away from / toward the camera | **W / S** |
| Run · jump | **Shift** · tap or hold **Space** |
| Backflip · long jump | **↓ + Space** from rest · the same while sprinting |
| Ground pound · aerial flip | **↓** in the air · chain three running jumps |
| Fire · aim at a specific surface | **F** · left-click the target |
| Look around · change framing | Right-drag · **C** |
| Pause · Realism Lab | **P** or **Esc** · **F2** |

On a touch screen, play in landscape. Use **Far / Near** for depth, swipe up on **Run** to jump or down to vault, and tap the scenery to aim.

### Offline play

Download [the standalone HTML](https://github.com/ChetasLua/super-mario-realism/releases/download/v6.0.0/super-mario-realism-v6.html) and open it in a WebGL 2 browser. For slower devices, open **Realism Lab** and select **Medium**. From the title screen, the lab also lets you rotate characters, inspect animations, change the weather or jump straight to the arena.

### Trailer

[Watch in 4K](https://chetaslua.github.io/super-mario-realism/trailer/?quality=4k) · [4K60 master · 767 MB](https://github.com/ChetasLua/super-mario-realism/releases/download/v6.0.0/Super-Mario-Realism-V6-Gameplay-Trailer-4K60.mp4) · [1080p60 · 97 MB](https://github.com/ChetasLua/super-mario-realism/releases/download/v6.0.0/Super-Mario-Realism-V6-Gameplay-Trailer-1080p60.mp4)

The 80-second trailer was captured in the game’s WebGL renderer at 3840 × 2160. It shows the character viewer and all three zones. The final fight runs uncut from the boss entrance to the bridge collapse. The game’s sound effects are mixed with an original orchestral score made with Sound.

The player starts at 1080p unless you open the 4K link. The 4K stream uses less bandwidth than the full-quality download. You can switch between 1080p and 4K without losing your place, jump to a chapter or enable English captions. The game itself never downloads the trailer.

---

An unofficial, non-commercial fan project. Not affiliated with or endorsed by Nintendo. Mario and related characters belong to their respective owners.

## Módulo do meu-bot

Este fork traz o jogo no formato de módulo do meu-bot. No app: **Módulos › Meus módulos**, cole `https://github.com/diegofornalha/super-mario-realism`, instale e abra a página "Mario Realism".

- `modulos.json`: a ficha do módulo. `mario/`: o que vai para a máquina (instalador, página e o jogo).
- Sem o app: `node mario/server.mjs` e abra `http://127.0.0.1:8898`.
- Testes: `npm test`.
- Atualizar do original: `git fetch upstream && git merge upstream/main && cp index.html mario/ui/index.html`, e suba a versão no `modulos.json` e no `package.json`.

Só para uso pessoal: o original não tem licença, e Mario é da Nintendo.
