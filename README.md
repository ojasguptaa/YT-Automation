# WW2 Shorts factory

Makes and publishes three animated WW2 YouTube Shorts a day from the 500 ideas in `ideas/`. It runs on a Windows PC with an RTX 4060; Claude Code does the work.

## How an idea becomes a Short

| Stage | What happens | What has to be true to move on |
|---|---|---|
| **story** | Tests the idea against real sources, corrects it, writes the narration | Every claim has two independent sources, or the narration says whose word it is |
| **build** | Voice, shots, sound, captions | 1080x1920, 30 fps, 30-75 s, -14 LUFS, nothing frozen or black, all 21 quality rows pass |
| **review** | A new session that didn't make the film looks for faults | No fault a viewer would notice; otherwise back to build, twice at most |
| **package** | Title, description, hashtags, tags, using what worked before | Fits YouTube's limits, has source links, title not used before |
| **you** | Watch it, then approve or reject | Can be switched off (`"schedule_mode": "auto"`) |
| **upload** | Uploads as private with a publish time: 13:00, 17:00 or 20:30 India time | The file is exactly the one you approved |
| **track** | Records views, likes, watch time and % watched, twice a day | Feeds the next stories and titles once 10 Shorts can be compared |

Each stage is a separate Claude session. If one crashes, runs out of usage or the PC restarts, only that stage is repeated. `scripts/check_short.py` measures the results, so a session can't pass by saying it did.

A part (100 ideas) is finished entirely, meaning every Short is scheduled, public or deliberately skipped, before the next one opens. Failed Shorts get one more try at the end of their part.

## Everyday commands

```
python scripts/factory.py status                  progress and what needs you
python scripts/factory.py review                  finished Shorts to watch
python scripts/factory.py approve 7 8 9
python scripts/factory.py reject 7 "what to fix"
python scripts/factory.py reject 7 --title "why"  redo only the title and description
```

All commands: `python scripts/factory.py`. To pause, make a file named `STOP` here; delete it and start the factory again to go on.

## Settings (`shorts.config.json`)

| Setting | Now | Meaning |
|---|---|---|
| `uploads_enabled` | `false` | Nothing goes to YouTube until this is `true` |
| `schedule_mode` | `approve` | `auto` schedules finished Shorts a day ahead without waiting for you |
| `workers` / `render_slots` | 2 / 1 | Sessions at once / renders at once. Memory is the limit on this PC, not the graphics card |
| `max_waiting` | 21 | Stops starting new ideas when this many are ahead, about a week, so results can still shape the next ones |

Restart the factory after changing a setting.

## Files

- `PLAN.md`: what the channel is. `SETUP.md`: setting up the PC. `ideas/`: the PDFs and the list read from them.
- `.claude/skills/story-to-short/SKILL.md`: how every Short is made.
- `scripts/`: the factory. `tests/`: run with `python -m pytest tests`.
- On the PC only: `shorts/`, `brand/` until you add it, `factory.db`, `results/`, `logs/`. This repository is public, so a Short's script and notes are committed only after it is public on YouTube. Videos are not committed.
