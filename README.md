# 2026 Fantasy Football Draft Rankings

Interactive top-200 fantasy football rankings site with searchable, filterable player cards and a profile page for each player. Personal project built with AI-assisted development to practice working with real sports data.

**Live site:** https://joelwatemberg.github.io/Fantasy-Football/

## Features
- Position filters and player/team search
- Player profiles: team context (win total, offense/defense ratings, O-line rank, strength of schedule), 2025 half-PPR production, usage metrics (target share, air yards share, WOPR), injury status, and role notes
- Previous/next navigation between ranked players

## Data
Static snapshot compiled August 13, 2026 from:
- Yahoo Sports consensus rankings (six analysts)
- PFF, profootballmania, and Sharp Football Analysis team projections
- nflverse 2025 regular-season player stats
- FantasyPros 2025 defense/special teams stats
- Preseason camp injury reports

Half-PPR points and per-game production were computed in Python from the raw 2025 stats. Injury status is a snapshot, not live.

## Tech
Vanilla HTML, CSS, and JavaScript. Data merged and cleaned with Python. Built with Claude as an AI development partner.

*Personal, non-commercial project. Rankings and stats belong to their original sources.*
