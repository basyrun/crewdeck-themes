# Cosmic Mission

Orion runs mission control while Comet handles fieldwork in an orange pressure suit.

![Captain and helper in six poses](preview.png)

**Captain** Orion  
**Helper** Comet

## Install

In Crewdeck, click the robot button in the top bar and paste `https://github.com/basyrun/crewdeck-theme-cosmic-mission`. To try it from a copy on your disk, choose **From a folder…** and pick this folder; **Show as** shows each status.

## Motion

Each status has five animations, and Crewdeck switches between them so the same loop doesn't repeat all day. `<Name>2`–`<Name>5` share the pose of `<Name>` with another rhythm and length, plus one move of their own: 2 a double bounce, 3 looking around, 4 a hop, 5 a side-to-side sway. Idle also breathes.

### Orion (main agents)

| Status | Animations |
|---|---|
| `idle` | Idle, Idle2, Idle3, Idle4, Idle5 |
| `thinking` | Think, Think2, Think3, Think4, Think5 |
| `running_tool` | Work, Work2, Work3, Work4, Work5 |
| `waiting_subagent` | Wait, Wait2, Wait3, Wait4, Wait5 |
| `needs_approval` | Wave, Wave2, Wave3, Wave4, Wave5 |
| `your_turn` | Done, Done2, Done3, Done4, Done5 |
| `failed` | Fail, Fail2, Fail3, Fail4, Fail5 |
| `unresponsive` | Doze, Doze2, Doze3, Doze4, Doze5 |
| `ended` | Rest, Rest2, Rest3, Rest4, Rest5 |

### Comet (subagents)

| Status | Animations |
|---|---|
| `idle` | Idle, Idle2, Idle3, Idle4, Idle5 |
| `thinking` | Think, Think2, Think3, Think4, Think5 |
| `planning` | Plan, Plan2, Plan3, Plan4, Plan5 |
| `typing` | Type, Type2, Type3, Type4, Type5 |
| `hammering` | Hammer, Hammer2, Hammer3, Hammer4, Hammer5 |
| `searching` | Search, Search2, Search3, Search4, Search5 |
| `needs_approval` | Wave, Wave2, Wave3, Wave4, Wave5 |
| `completed` | Done, Done2, Done3, Done4, Done5 |
| `failed` | Fail, Fail2, Fail3, Fail4, Fail5 |
| `stopped` | Rest, Rest2, Rest3, Rest4, Rest5 |

Fail and Rest (and their variants) play once and stay in their last pose; the falls land on alternating sides. All other animations loop. The main character wears a status badge (`StatusColor`) and the helper a type badge (`TypeColor`). Crewdeck plays its own sounds.

## Source

The models and animations are original, made in code by `source/build.cjs` (no 3D program, no outside textures or character assets). `node source/build.cjs` writes `captain.glb` and `helper.glb` again. `preview.png` shows stills rendered from those files. MIT licence, see [LICENSE](LICENSE).
