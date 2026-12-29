# Cicak

A Crew theme for [Crewdeck](https://github.com/syahmi-the-dev/Crewdeck): house geckos in place of the robots.

- **Main agents** are a house gecko (cicak); its scarf has the colour of the status.
- **Subagents** are baby geckos in the colour of the kind of subagent.
- 55 animations, 3 to 8 for each status. It walks on the ceiling, climbs walls, catches flies with its tongue, licks its own eyes,
  hammers with its tail, sticks to the glass in front of you when it needs you, waits behind the clock, and drops its tail when
  something fails. The tail grows back.
- Its own short sounds, for people who turn sounds on.

![The gecko and its baby in six statuses](preview.png)

## Install

In Crewdeck: the robot button in the top bar → Add another one, paste the address of this repository, Install. Then choose Cicak for
main agents, subagents, or both.

## Change it

```
npm install
npm run build
```

`source/character.mjs` has the two bodies, `source/own.mjs` the moves only this theme has and which status each move goes with,
`source/moves.mjs` the everyday moves, and `source/kit.mjs` the rig and the things they hold. `source/build.mjs` writes `captain.glb`,
`helper.glb`, `theme.json` and the sounds. Commit those: Crewdeck reads nothing else.

Check it from a copy of Crewdeck: `node scripts/crew-theme.mjs <this folder>`.

## Licence

MIT, see [LICENSE](LICENSE).
