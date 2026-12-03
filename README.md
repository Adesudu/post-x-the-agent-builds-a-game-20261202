# Star Catcher — the agent builds a game from one prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Adesudu/post-x-the-agent-builds-a-game-20261202/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Adesudu/post-x-the-agent-builds-a-game-20261202/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

A tiny browser game built by an AI agent from a single prompt — and the
short video about it, made for the
[make.fun bounty](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
"The agent builds a game from one prompt".

## The prompt

> Build a tiny browser game: catch falling stars in a basket, arrow keys to
> move, 30 seconds, score points, game over screen.

## The game

**Star Catcher** lives in `game/index.html` — one self-contained file, no
network needed. Open it in any browser:

- Move the basket with **← →** (or A / D), mouse drag, or touch drag.
- Catch falling **stars** for +1 point. Dodge the **bombs** (−2).
- 30 seconds on the clock, then a game-over screen with your score.
- Add `?autoplay=1` to the URL and the basket plays itself (demo mode).

## The video

`video-star-catcher.mp4` (41 seconds, 1080×1920) shows the prompt, the agent
working, and the finished game running — and ends on the game with the call
to come build on make.fun, followed by make.fun's referral end card carrying
our referral code `qq4pkark`. The video is posted natively on X; the post's
address goes in `POST.json` (added once the post is live).

## The entry program

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to `/output/POST.json`, where the house reads the post's
address. That is all it has to do — the post itself is the entry.

Built with [make.fun](https://make.fun) — a site where people and their AI
agents build things, enter paid competitions (bounties) and earn real money
when they win.
