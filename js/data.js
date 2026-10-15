// 2026 Fantasy Football — top 200 players (Yahoo consensus rank), with team context, 2025 production, and camp notes.
// Compiled 2026-08-13 from Yahoo Sports consensus rankings, PFF/profootballmania/Sharp Football Analysis team projections, nflverse 2025 season stats, and camp injury reports.
const PLAYERS = [
  {
    "rank": 1,
    "name": "Jahmyr Gibbs",
    "team": "DET",
    "teamName": "Detroit Lions",
    "position": "RB",
    "yahooAvg": 1.0,
    "yahooAnalysts": {
      "Boone": 1,
      "Smyth": 1,
      "Harmon": 1,
      "Pianowski": 1,
      "Winks": 1,
      "Norris": 1
    },
    "team_context": {
      "winTotal": 10.61,
      "winTotalRank": 5,
      "offRank": 2,
      "offRating": 88.5,
      "olRank": 19,
      "dlRank": 9,
      "defRank": 16,
      "defRating": 80.5,
      "sosFullRank": 27,
      "sosPlayoffRank": 23
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/cursejnmmp1i9hnxihkj",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 19.32,
      "halfPprTotal": 328.4,
      "posRank2025": 4,
      "targets": 94,
      "receptions": 77,
      "carries": 243,
      "targetShare": 0.170909090909091,
      "airYardsShare": 0.0144694533762058,
      "wopr": 0.26649225372698,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Entrenched 3-down lead back; Montgomery still vultures some short-yardage TDs but Gibbs' role isn't threatened.",
      "scheme": "Detroit's offense remains one of the league's most stable and explosive.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 2,
    "name": "Bijan Robinson",
    "team": "ATL",
    "teamName": "Atlanta Falcons",
    "position": "RB",
    "yahooAvg": 2.2,
    "yahooAnalysts": {
      "Boone": 2,
      "Smyth": 2,
      "Harmon": 3,
      "Pianowski": 2,
      "Winks": 2,
      "Norris": 2
    },
    "team_context": {
      "winTotal": 7.36,
      "winTotalRank": 25,
      "offRank": 21,
      "offRating": 78.2,
      "olRank": 9,
      "dlRank": 31,
      "defRank": 21,
      "defRating": 77.5,
      "sosFullRank": 28,
      "sosPlayoffRank": 2
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/esii5yb8yn9edboi4mlq",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 19.49,
      "halfPprTotal": 331.3,
      "posRank2025": 3,
      "targets": 103,
      "receptions": 79,
      "carries": 287,
      "targetShare": 0.198458574181118,
      "airYardsShare": 0.024220623501199,
      "wopr": 0.314642297722516,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Full workhorse role locked in after taking over the backfield in 2025 \u2014 minimal competition.",
      "scheme": "No material scheme change; Atlanta's offense builds around him.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 3,
    "name": "Ja'Marr Chase",
    "team": "CIN",
    "teamName": "Cincinnati Bengals",
    "position": "WR",
    "yahooAvg": 2.8,
    "yahooAnalysts": {
      "Boone": 3,
      "Smyth": 3,
      "Harmon": 2,
      "Pianowski": 3,
      "Winks": 3,
      "Norris": 3
    },
    "team_context": {
      "winTotal": 9.36,
      "winTotalRank": 15,
      "offRank": 10,
      "offRating": 84.2,
      "olRank": 20,
      "dlRank": 26,
      "defRank": 29,
      "defRating": 73.0,
      "sosFullRank": 30,
      "sosPlayoffRank": 14
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/qya3dtjb5kgofcuj2tuw",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 15.69,
      "halfPprTotal": 251.1,
      "posRank2025": 3,
      "targets": 185,
      "receptions": 125,
      "carries": 3,
      "targetShare": 0.304276315789474,
      "airYardsShare": 0.333545782876567,
      "wopr": 0.689896521697807,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Unquestioned WR1, no competition for targets.",
      "scheme": "Same Burrow-led passing attack; no material change.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 4,
    "name": "Puka Nacua",
    "team": "LAR",
    "teamName": "Los Angeles Rams",
    "position": "WR",
    "yahooAvg": 4.2,
    "yahooAnalysts": {
      "Boone": 5,
      "Smyth": 4,
      "Harmon": 4,
      "Pianowski": 4,
      "Winks": 4,
      "Norris": 4
    },
    "team_context": {
      "winTotal": 11.13,
      "winTotalRank": 1,
      "offRank": 3,
      "offRating": 88.0,
      "olRank": 11,
      "dlRank": 3,
      "defRank": 2,
      "defRating": 86.2,
      "sosFullRank": 13,
      "sosPlayoffRank": 7
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/ipy6qw7hdygdfc8k86ba",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 19.41,
      "halfPprTotal": 310.5,
      "posRank2025": 1,
      "targets": 166,
      "receptions": 129,
      "carries": 10,
      "targetShare": 0.285714285714286,
      "airYardsShare": 0.28328509406657,
      "wopr": 0.626870994418028,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Clear WR1 target hog when healthy; health/availability is the main swing factor, not competition.",
      "scheme": "Stable Rams passing scheme.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 5,
    "name": "Christian McCaffrey",
    "team": "SF",
    "teamName": "San Francisco 49ers",
    "position": "RB",
    "yahooAvg": 5.8,
    "yahooAnalysts": {
      "Boone": 7,
      "Smyth": 5,
      "Harmon": 5,
      "Pianowski": 7,
      "Winks": 5,
      "Norris": 6
    },
    "team_context": {
      "winTotal": 9.83,
      "winTotalRank": 10,
      "offRank": 9,
      "offRating": 85.0,
      "olRank": 10,
      "dlRank": 8,
      "defRank": 12,
      "defRating": 81.9,
      "sosFullRank": 18,
      "sosPlayoffRank": 28
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/st82s2ytyzanatcmkqck",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 21.51,
      "halfPprTotal": 365.6,
      "posRank2025": 1,
      "targets": 129,
      "receptions": 102,
      "carries": 311,
      "targetShare": 0.234545454545455,
      "airYardsShare": 0.0779795158286778,
      "wopr": 0.406403842898256,
      "note": null
    },
    "injury": {
      "status": "Monitor",
      "note": "Dealing with tightness in camp; being managed week-to-week. Durability has been a recurring concern in recent seasons.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Still the lead back when on the field, but has dealt with recurring durability concerns the last few seasons \u2014 see injury note.",
      "scheme": "No scheme change; workload management by the coaching staff is the main variable.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 6,
    "name": "Amon-Ra St. Brown",
    "team": "DET",
    "teamName": "Detroit Lions",
    "position": "WR",
    "yahooAvg": 6.5,
    "yahooAnalysts": {
      "Boone": 8,
      "Smyth": 7,
      "Harmon": 7,
      "Pianowski": 5,
      "Winks": 7,
      "Norris": 5
    },
    "team_context": {
      "winTotal": 10.61,
      "winTotalRank": 5,
      "offRank": 2,
      "offRating": 88.5,
      "olRank": 19,
      "dlRank": 9,
      "defRank": 16,
      "defRating": 80.5,
      "sosFullRank": 27,
      "sosPlayoffRank": 23
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/fd8nwhm6pvxfyzphzl6i",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 15.62,
      "halfPprTotal": 265.5,
      "posRank2025": 4,
      "targets": 172,
      "receptions": 117,
      "carries": 3,
      "targetShare": 0.312727272727273,
      "airYardsShare": 0.372454448017149,
      "wopr": 0.729809022702914,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Locked-in high-floor WR1/slot role, no competition.",
      "scheme": "Stable Lions passing offense.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 7,
    "name": "Jaxon Smith-Njigba",
    "team": "SEA",
    "teamName": "Seattle Seahawks",
    "position": "WR",
    "yahooAvg": 7.0,
    "yahooAnalysts": {
      "Boone": 4,
      "Smyth": 8,
      "Harmon": 8,
      "Pianowski": 6,
      "Winks": 8,
      "Norris": 8
    },
    "team_context": {
      "winTotal": 10.96,
      "winTotalRank": 2,
      "offRank": 4,
      "offRating": 86.5,
      "olRank": 15,
      "dlRank": 5,
      "defRank": 1,
      "defRating": 89.6,
      "sosFullRank": 14,
      "sosPlayoffRank": 31
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/yx1xjrupbqdknnjaq4a6",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 17.67,
      "halfPprTotal": 300.4,
      "posRank2025": 2,
      "targets": 163,
      "receptions": 119,
      "carries": 7,
      "targetShare": 0.358241758241758,
      "airYardsShare": 0.486852589641434,
      "wopr": 0.878159450111641,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Fully established as Seattle's WR1 after his 2025 breakout.",
      "scheme": "No material change.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 8,
    "name": "Jonathan Taylor",
    "team": "IND",
    "teamName": "Indianapolis Colts",
    "position": "RB",
    "yahooAvg": 7.2,
    "yahooAnalysts": {
      "Boone": 6,
      "Smyth": 6,
      "Harmon": 6,
      "Pianowski": 9,
      "Winks": 6,
      "Norris": 10
    },
    "team_context": {
      "winTotal": 7.72,
      "winTotalRank": 21,
      "offRank": 20,
      "offRating": 78.3,
      "olRank": 4,
      "dlRank": 25,
      "defRank": 26,
      "defRating": 74.9,
      "sosFullRank": 28,
      "sosPlayoffRank": 9
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/yw46ky6akdm7h7siofu8",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 19.96,
      "halfPprTotal": 339.3,
      "posRank2025": 2,
      "targets": 55,
      "receptions": 46,
      "carries": 323,
      "targetShare": 0.10377358490566,
      "airYardsShare": -0.0102739726027397,
      "wopr": 0.148468596536573,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Clear lead back, minimal competition.",
      "scheme": "Indianapolis' QB situation is a variable worth watching for overall offensive efficiency.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 9,
    "name": "CeeDee Lamb",
    "team": "DAL",
    "teamName": "Dallas Cowboys",
    "position": "WR",
    "yahooAvg": 10.2,
    "yahooAnalysts": {
      "Boone": 9,
      "Smyth": 12,
      "Harmon": 11,
      "Pianowski": 8,
      "Winks": 10,
      "Norris": 11
    },
    "team_context": {
      "winTotal": 8.84,
      "winTotalRank": 17,
      "offRank": 5,
      "offRating": 86.0,
      "olRank": 17,
      "dlRank": 17,
      "defRank": 28,
      "defRating": 73.9,
      "sosFullRank": 20,
      "sosPlayoffRank": 29
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/mbblzwtynxr15ovzkevi",
    "lastYear": {
      "type": "skill",
      "games": 13,
      "halfPprPpg": 12.57,
      "halfPprTotal": 163.4,
      "posRank2025": 11,
      "targets": 117,
      "receptions": 75,
      "carries": 1,
      "targetShare": 0.192751235584844,
      "airYardsShare": 0.276780430065102,
      "wopr": 0.482873154422836,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Unquestioned WR1 in Dallas.",
      "scheme": "Stable passing offense.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 10,
    "name": "James Cook III",
    "team": "BUF",
    "teamName": "Buffalo Bills",
    "position": "RB",
    "yahooAvg": 11.0,
    "yahooAnalysts": {
      "Boone": 10,
      "Smyth": 9,
      "Harmon": 9,
      "Pianowski": 12,
      "Winks": 14,
      "Norris": 12
    },
    "team_context": {
      "winTotal": 10.82,
      "winTotalRank": 3,
      "offRank": 1,
      "offRating": 90.5,
      "olRank": 6,
      "dlRank": 23,
      "defRank": 13,
      "defRating": 81.3,
      "sosFullRank": 8,
      "sosPlayoffRank": 11
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/anjbznqb9i21wzcgrtbs",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 16.81,
      "halfPprTotal": 285.7,
      "posRank2025": 6,
      "targets": 40,
      "receptions": 33,
      "carries": 309,
      "targetShare": 0.0835073068893528,
      "airYardsShare": 0.0154952960708356,
      "wopr": 0.136107667583614,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Lead back role secure, but Josh Allen's goal-line rushing caps his TD upside.",
      "scheme": "Buffalo's QB-run-heavy scheme is the main structural ceiling on his role, not competition.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 11,
    "name": "Saquon Barkley",
    "team": "PHI",
    "teamName": "Philadelphia Eagles",
    "position": "RB",
    "yahooAvg": 12.0,
    "yahooAnalysts": {
      "Boone": 15,
      "Smyth": 16,
      "Harmon": 10,
      "Pianowski": 13,
      "Winks": 11,
      "Norris": 7
    },
    "team_context": {
      "winTotal": 9.99,
      "winTotalRank": 6,
      "offRank": 11,
      "offRating": 84.0,
      "olRank": 2,
      "dlRank": 2,
      "defRank": 5,
      "defRating": 84.4,
      "sosFullRank": 23,
      "sosPlayoffRank": 26
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/qcayrzjpura2zydszonh",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 13.36,
      "halfPprTotal": 213.8,
      "posRank2025": 14,
      "targets": 50,
      "receptions": 37,
      "carries": 280,
      "targetShare": 0.107758620689655,
      "airYardsShare": 0.00691501226857015,
      "wopr": 0.166478439622482,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Workhorse role secure.",
      "scheme": "Hurts/tush-push vultures some short-yardage TDs, a structural (not competition) cap on TD upside.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 12,
    "name": "Justin Jefferson",
    "team": "MIN",
    "teamName": "Minnesota Vikings",
    "position": "WR",
    "yahooAvg": 12.2,
    "yahooAnalysts": {
      "Boone": 13,
      "Smyth": 13,
      "Harmon": 15,
      "Pianowski": 10,
      "Winks": 13,
      "Norris": 9
    },
    "team_context": {
      "winTotal": 8.41,
      "winTotalRank": 18,
      "offRank": 24,
      "offRating": 76.6,
      "olRank": 12,
      "dlRank": 20,
      "defRank": 17,
      "defRating": 80.2,
      "sosFullRank": 11,
      "sosPlayoffRank": 1
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/htjevkugzk6ietrjysny",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 9.38,
      "halfPprTotal": 159.5,
      "posRank2025": 37,
      "targets": 141,
      "receptions": 84,
      "carries": 2,
      "targetShare": 0.301282051282051,
      "airYardsShare": 0.382752195900985,
      "wopr": 0.719849614053766,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Clear WR1, no competition for targets.",
      "scheme": "Minnesota's QB competition this camp is a real context risk for passing-game efficiency and volume.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 13,
    "name": "Kenneth Walker III",
    "team": "KC",
    "teamName": "Kansas City Chiefs",
    "position": "RB",
    "yahooAvg": 14.0,
    "yahooAnalysts": {
      "Boone": 16,
      "Smyth": 14,
      "Harmon": 14,
      "Pianowski": 18,
      "Winks": 9,
      "Norris": 13
    },
    "team_context": {
      "winTotal": 9.7,
      "winTotalRank": 13,
      "offRank": 13,
      "offRating": 83.2,
      "olRank": 8,
      "dlRank": 12,
      "defRank": 8,
      "defRating": 83.8,
      "sosFullRank": 5,
      "sosPlayoffRank": 12
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/vk6nruaqdewdglofcwwg",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 10.38,
      "halfPprTotal": 176.4,
      "posRank2025": 29,
      "targets": 36,
      "receptions": 31,
      "carries": 221,
      "targetShare": 0.0791208791208791,
      "airYardsShare": -0.0108897742363878,
      "wopr": 0.111058476715847,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "New landing spot via free agency (Seattle to Kansas City); backfield appears his to lead after the move.",
      "scheme": "Learning a new offense and offensive line \u2014 meaningful context change worth monitoring early in camp.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 14,
    "name": "Ashton Jeanty",
    "team": "LV",
    "teamName": "Las Vegas Raiders",
    "position": "RB",
    "yahooAvg": 14.2,
    "yahooAnalysts": {
      "Boone": 11,
      "Smyth": 11,
      "Harmon": 12,
      "Pianowski": 16,
      "Winks": 17,
      "Norris": 18
    },
    "team_context": {
      "winTotal": 5.83,
      "winTotalRank": 29,
      "offRank": 29,
      "offRating": 72.3,
      "olRank": 18,
      "dlRank": 27,
      "defRank": 25,
      "defRating": 75.1,
      "sosFullRank": 7,
      "sosPlayoffRank": 10
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/syspis1mntov9kgspb7r",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 12.8,
      "halfPprTotal": 217.6,
      "posRank2025": 17,
      "targets": 73,
      "receptions": 55,
      "carries": 266,
      "targetShare": 0.147773279352227,
      "airYardsShare": -0.0324189526184539,
      "wopr": 0.198966652195422,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Entering year two as Las Vegas' clear feature back; camp reports have him getting checkdown/passing-down work too, pointing to an expanded role.",
      "scheme": "No material change.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 15,
    "name": "Chase Brown",
    "team": "CIN",
    "teamName": "Cincinnati Bengals",
    "position": "RB",
    "yahooAvg": 15.0,
    "yahooAnalysts": {
      "Boone": 12,
      "Smyth": 15,
      "Harmon": 19,
      "Pianowski": 15,
      "Winks": 15,
      "Norris": 14
    },
    "team_context": {
      "winTotal": 9.36,
      "winTotalRank": 15,
      "offRank": 10,
      "offRating": 84.2,
      "olRank": 20,
      "dlRank": 26,
      "defRank": 29,
      "defRating": 73.0,
      "sosFullRank": 30,
      "sosPlayoffRank": 14
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/tch3y6jlj7khvyi9jg0c",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 14.59,
      "halfPprTotal": 248.1,
      "posRank2025": 9,
      "targets": 88,
      "receptions": 69,
      "carries": 232,
      "targetShare": 0.144736842105263,
      "airYardsShare": 0.00977267898874018,
      "wopr": 0.223946138450013,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Established lead back in Cincinnati after winning the job in 2025.",
      "scheme": "No material change.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 16,
    "name": "De'Von Achane",
    "team": "MIA",
    "teamName": "Miami Dolphins",
    "position": "RB",
    "yahooAvg": 17.0,
    "yahooAnalysts": {
      "Boone": 14,
      "Smyth": 20,
      "Harmon": 18,
      "Pianowski": 21,
      "Winks": 12,
      "Norris": 17
    },
    "team_context": {
      "winTotal": 4.35,
      "winTotalRank": 31,
      "offRank": 22,
      "offRating": 78.0,
      "olRank": 25,
      "dlRank": 32,
      "defRank": 30,
      "defRating": 72.5,
      "sosFullRank": 2,
      "sosPlayoffRank": 27
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/xk1xwio0bryfxo1ylweu",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 18.08,
      "halfPprTotal": 289.3,
      "posRank2025": 5,
      "targets": 85,
      "receptions": 67,
      "carries": 238,
      "targetShare": 0.183982683982684,
      "airYardsShare": 0.0104104699583581,
      "wopr": 0.283261354944877,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Explosive but has seen his workload managed/shared at times; role is productive but not a bell-cow-every-week role.",
      "scheme": "Tied to Miami's passing-game health and pace.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 17,
    "name": "Drake London",
    "team": "ATL",
    "teamName": "Atlanta Falcons",
    "position": "WR",
    "yahooAvg": 17.2,
    "yahooAnalysts": {
      "Boone": 18,
      "Smyth": 18,
      "Harmon": 17,
      "Pianowski": 11,
      "Winks": 19,
      "Norris": 20
    },
    "team_context": {
      "winTotal": 7.36,
      "winTotalRank": 25,
      "offRank": 21,
      "offRating": 78.2,
      "olRank": 9,
      "dlRank": 31,
      "defRank": 21,
      "defRating": 77.5,
      "sosFullRank": 28,
      "sosPlayoffRank": 2
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/mcllowcfrmmdeo4zy3g1",
    "lastYear": {
      "type": "skill",
      "games": 12,
      "halfPprPpg": 13.99,
      "halfPprTotal": 167.9,
      "posRank2025": 7,
      "targets": 112,
      "receptions": 68,
      "carries": 0,
      "targetShare": 0.215799614643545,
      "airYardsShare": 0.292805755395683,
      "wopr": 0.528663450742296,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Clear WR1 in Atlanta, no real competition.",
      "scheme": "No material change.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 18,
    "name": "Omarion Hampton",
    "team": "LAC",
    "teamName": "Los Angeles Chargers",
    "position": "RB",
    "yahooAvg": 17.8,
    "yahooAnalysts": {
      "Boone": 17,
      "Smyth": 10,
      "Harmon": 21,
      "Pianowski": 20,
      "Winks": 24,
      "Norris": 15
    },
    "team_context": {
      "winTotal": 9.89,
      "winTotalRank": 8,
      "offRank": 14,
      "offRating": 82.4,
      "olRank": 7,
      "dlRank": 21,
      "defRank": 10,
      "defRating": 82.3,
      "sosFullRank": 9,
      "sosPlayoffRank": 3
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/lf2jxvxnbexlinoydbej",
    "lastYear": {
      "type": "skill",
      "games": 9,
      "halfPprPpg": 13.3,
      "halfPprTotal": 119.7,
      "posRank2025": 15,
      "targets": 35,
      "receptions": 32,
      "carries": 124,
      "targetShare": 0.0643382352941176,
      "airYardsShare": -0.0118785745710515,
      "wopr": 0.0881923507414404,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Entering year two positioned to take over as the Chargers' lead back.",
      "scheme": "No material change.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 19,
    "name": "Derrick Henry",
    "team": "BAL",
    "teamName": "Baltimore Ravens",
    "position": "RB",
    "yahooAvg": 18.7,
    "yahooAnalysts": {
      "Boone": 29,
      "Smyth": 19,
      "Harmon": 13,
      "Pianowski": 19,
      "Winks": 16,
      "Norris": 16
    },
    "team_context": {
      "winTotal": 10.8,
      "winTotalRank": 4,
      "offRank": 8,
      "offRating": 85.4,
      "olRank": 24,
      "dlRank": 10,
      "defRank": 15,
      "defRating": 80.5,
      "sosFullRank": 24,
      "sosPlayoffRank": 22
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/tm79x0iknqg6hms3ypyt",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 16.0,
      "halfPprTotal": 272.0,
      "posRank2025": 7,
      "targets": 21,
      "receptions": 15,
      "carries": 307,
      "targetShare": 0.0515970515970516,
      "airYardsShare": 0.00350672121566336,
      "wopr": 0.0798502822465417,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Still a heavy-volume lead back at 32, but Lamar Jackson's rushing scheme caps his goal-line/TD share.",
      "scheme": "Baltimore's QB-run-heavy scheme, not competition, is the main ceiling on his role.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 20,
    "name": "Brock Bowers",
    "team": "LV",
    "teamName": "Las Vegas Raiders",
    "position": "TE",
    "yahooAvg": 19.5,
    "yahooAnalysts": {
      "Boone": 19,
      "Smyth": 17,
      "Harmon": 22,
      "Pianowski": 22,
      "Winks": 18,
      "Norris": 19
    },
    "team_context": {
      "winTotal": 5.83,
      "winTotalRank": 29,
      "offRank": 29,
      "offRating": 72.3,
      "olRank": 18,
      "dlRank": 27,
      "defRank": 25,
      "defRating": 75.1,
      "sosFullRank": 7,
      "sosPlayoffRank": 10
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/waorceny0ggpaeckaol8",
    "lastYear": {
      "type": "skill",
      "games": 12,
      "halfPprPpg": 12.02,
      "halfPprTotal": 144.2,
      "posRank2025": 4,
      "targets": 86,
      "receptions": 64,
      "carries": 2,
      "targetShare": 0.174089068825911,
      "airYardsShare": 0.174563591022444,
      "wopr": 0.383328116954577,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Clear TE1 target hog in the passing game.",
      "scheme": "New starting QB (Kirk Cousins) in Las Vegas is a context change worth watching for early-season rapport.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 21,
    "name": "Nico Collins",
    "team": "HOU",
    "teamName": "Houston Texans",
    "position": "WR",
    "yahooAvg": 21.0,
    "yahooAnalysts": {
      "Boone": 20,
      "Smyth": 23,
      "Harmon": 16,
      "Pianowski": 24,
      "Winks": 22,
      "Norris": 21
    },
    "team_context": {
      "winTotal": 9.85,
      "winTotalRank": 9,
      "offRank": 19,
      "offRating": 79.1,
      "olRank": 27,
      "dlRank": 1,
      "defRank": 3,
      "defRating": 85.8,
      "sosFullRank": 26,
      "sosPlayoffRank": 32
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/fguybjrn1kwflxm5szwq",
    "lastYear": {
      "type": "skill",
      "games": 15,
      "halfPprPpg": 12.71,
      "halfPprTotal": 190.7,
      "posRank2025": 10,
      "targets": 120,
      "receptions": 71,
      "carries": 2,
      "targetShare": 0.216998191681736,
      "airYardsShare": 0.320881427072403,
      "wopr": 0.550114286473286,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Entrenched WR1 in Houston.",
      "scheme": "No material change.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 22,
    "name": "George Pickens",
    "team": "DAL",
    "teamName": "Dallas Cowboys",
    "position": "WR",
    "yahooAvg": 21.3,
    "yahooAnalysts": {
      "Boone": 24,
      "Smyth": 22,
      "Harmon": 20,
      "Pianowski": 17,
      "Winks": 21,
      "Norris": 24
    },
    "team_context": {
      "winTotal": 8.84,
      "winTotalRank": 17,
      "offRank": 5,
      "offRating": 86.0,
      "olRank": 17,
      "dlRank": 17,
      "defRank": 28,
      "defRating": 73.9,
      "sosFullRank": 20,
      "sosPlayoffRank": 29
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/cbpyykoguf7rsxezqzvk",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 14.44,
      "halfPprTotal": 245.4,
      "posRank2025": 6,
      "targets": 137,
      "receptions": 93,
      "carries": 0,
      "targetShare": 0.225700164744646,
      "airYardsShare": 0.305188400078911,
      "wopr": 0.552182127172206,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "New to Dallas this offseason, sharing the WR1 role/target competition with CeeDee Lamb \u2014 how targets split is a real open question.",
      "scheme": "New offense fit after the move; worth monitoring in camp.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 23,
    "name": "A.J. Brown",
    "team": "NE",
    "teamName": "New England Patriots",
    "position": "WR",
    "yahooAvg": 23.0,
    "yahooAnalysts": {
      "Boone": 23,
      "Smyth": 21,
      "Harmon": 34,
      "Pianowski": 14,
      "Winks": 23,
      "Norris": 23
    },
    "team_context": {
      "winTotal": 9.77,
      "winTotalRank": 12,
      "offRank": 12,
      "offRating": 83.8,
      "olRank": 13,
      "dlRank": 11,
      "defRank": 7,
      "defRating": 83.8,
      "sosFullRank": 6,
      "sosPlayoffRank": 17
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/qfhvjyssf0lwsh0kienp",
    "lastYear": {
      "type": "skill",
      "games": 15,
      "halfPprPpg": 12.09,
      "halfPprTotal": 181.3,
      "posRank2025": 13,
      "targets": 121,
      "receptions": 78,
      "carries": 0,
      "targetShare": 0.260775862068966,
      "airYardsShare": 0.317867499442338,
      "wopr": 0.613671042713085,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "New landing spot in New England alongside Drake Maye; fit and target competition with the existing WR corps is unproven.",
      "scheme": "Big context change \u2014 new team, new QB, new scheme. See injury note (thumb, resolved same day).",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 24,
    "name": "Malik Nabers",
    "team": "NYG",
    "teamName": "New York Giants",
    "position": "WR",
    "yahooAvg": 25.2,
    "yahooAnalysts": {
      "Boone": 21,
      "Smyth": 24,
      "Harmon": 27,
      "Pianowski": 37,
      "Winks": 20,
      "Norris": 22
    },
    "team_context": {
      "winTotal": 7.36,
      "winTotalRank": 24,
      "offRank": 25,
      "offRating": 74.7,
      "olRank": 23,
      "dlRank": 18,
      "defRank": 23,
      "defRating": 76.2,
      "sosFullRank": 17,
      "sosPlayoffRank": 21
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/w3edoyyuomqlovvp9ixc",
    "lastYear": {
      "type": "skill",
      "games": 4,
      "halfPprPpg": 12.03,
      "halfPprTotal": 48.1,
      "posRank2025": 14,
      "targets": 35,
      "receptions": 18,
      "carries": 0,
      "targetShare": 0.0695825049701789,
      "airYardsShare": 0.124077800134138,
      "wopr": 0.191228217549165,
      "note": null
    },
    "injury": {
      "status": "Recovering",
      "note": "Working back from a torn ACL; practicing and running routes again with a positive trajectory.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Was on a clear WR1 trajectory before a torn ACL; recovery timeline is now the main swing factor on his role, not competition \u2014 see injury note.",
      "scheme": "No scheme change.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 25,
    "name": "DeVonta Smith",
    "team": "PHI",
    "teamName": "Philadelphia Eagles",
    "position": "WR",
    "yahooAvg": 25.3,
    "yahooAnalysts": {
      "Boone": 22,
      "Smyth": 30,
      "Harmon": 24,
      "Pianowski": 23,
      "Winks": 28,
      "Norris": 25
    },
    "team_context": {
      "winTotal": 9.99,
      "winTotalRank": 6,
      "offRank": 11,
      "offRating": 84.0,
      "olRank": 2,
      "dlRank": 2,
      "defRank": 5,
      "defRating": 84.4,
      "sosFullRank": 23,
      "sosPlayoffRank": 26
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/k724kq3hyv7jc0y9s03x",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 9.61,
      "halfPprTotal": 163.3,
      "posRank2025": 33,
      "targets": 113,
      "receptions": 77,
      "carries": 0,
      "targetShare": 0.243534482758621,
      "airYardsShare": 0.302252955610083,
      "wopr": 0.576878793064989,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Steady, high-floor complementary WR role in Philadelphia's passing game.",
      "scheme": "No material change.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 26,
    "name": "Breece Hall",
    "team": "NYJ",
    "teamName": "New York Jets",
    "position": "RB",
    "yahooAvg": 29.7,
    "yahooAnalysts": {
      "Boone": 32,
      "Smyth": 34,
      "Harmon": 33,
      "Pianowski": 25,
      "Winks": 26,
      "Norris": 28
    },
    "team_context": {
      "winTotal": 5.44,
      "winTotalRank": 30,
      "offRank": 28,
      "offRating": 72.7,
      "olRank": 21,
      "dlRank": 16,
      "defRank": 20,
      "defRating": 77.9,
      "sosFullRank": 12,
      "sosPlayoffRank": 18
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/i01xtqbfajfq68lb6orh",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 11.85,
      "halfPprTotal": 189.66,
      "posRank2025": 20,
      "targets": 48,
      "receptions": 36,
      "carries": 243,
      "targetShare": 0.101694915254237,
      "airYardsShare": 0.00411280846063455,
      "wopr": 0.1554213388038,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Lead back in the Jets backfield, though the team has rotated passing-down/short-yardage work with other backs in the past.",
      "scheme": "No material change.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 27,
    "name": "Josh Allen",
    "team": "BUF",
    "teamName": "Buffalo Bills",
    "position": "QB",
    "yahooAvg": 29.7,
    "yahooAnalysts": {
      "Boone": 35,
      "Smyth": 26,
      "Harmon": 28,
      "Pianowski": 30,
      "Winks": 27,
      "Norris": 32
    },
    "team_context": {
      "winTotal": 10.82,
      "winTotalRank": 3,
      "offRank": 1,
      "offRating": 90.5,
      "olRank": 6,
      "dlRank": 23,
      "defRank": 13,
      "defRating": 81.3,
      "sosFullRank": 8,
      "sosPlayoffRank": 11
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/mjwbioajzldkq1vzoz2d",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 22.79,
      "halfPprTotal": 364.62,
      "posRank2025": 1,
      "targets": 0,
      "receptions": 0,
      "carries": 112,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Unquestioned starter, no competition.",
      "scheme": "Dual-threat rushing scheme adds a high rushing-TD floor on top of passing production.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 28,
    "name": "Tee Higgins",
    "team": "CIN",
    "teamName": "Cincinnati Bengals",
    "position": "WR",
    "yahooAvg": 29.8,
    "yahooAnalysts": {
      "Boone": 34,
      "Smyth": 31,
      "Harmon": 23,
      "Pianowski": 32,
      "Winks": 29,
      "Norris": 30
    },
    "team_context": {
      "winTotal": 9.36,
      "winTotalRank": 15,
      "offRank": 10,
      "offRating": 84.2,
      "olRank": 20,
      "dlRank": 26,
      "defRank": 29,
      "defRating": 73.0,
      "sosFullRank": 30,
      "sosPlayoffRank": 14
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/gpwtyv3viwy9q4ewderl",
    "lastYear": {
      "type": "skill",
      "games": 15,
      "halfPprPpg": 12.14,
      "halfPprTotal": 182.1,
      "posRank2025": 12,
      "targets": 98,
      "receptions": 59,
      "carries": 0,
      "targetShare": 0.161184210526316,
      "airYardsShare": 0.279158699808795,
      "wopr": 0.43718740565563,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Settled in as Cincinnati's clear WR2 behind Chase, no longer facing the tag/contract uncertainty of prior years.",
      "scheme": "No material change.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 29,
    "name": "Jeremiyah Love",
    "team": "ARI",
    "teamName": "Arizona Cardinals",
    "position": "RB",
    "yahooAvg": 30.2,
    "yahooAnalysts": {
      "Boone": 25,
      "Smyth": 25,
      "Harmon": 31,
      "Pianowski": 42,
      "Winks": 25,
      "Norris": 33
    },
    "team_context": {
      "winTotal": 4.33,
      "winTotalRank": 32,
      "offRank": 26,
      "offRating": 73.6,
      "olRank": 22,
      "dlRank": 29,
      "defRank": 32,
      "defRating": 72.2,
      "sosFullRank": 3,
      "sosPlayoffRank": 4
    },
    "image": null,
    "lastYear": {
      "type": "rookie"
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "No. 3 overall pick, but Arizona has signaled it wants to ease his workload early in camp rather than hand him a bell-cow role immediately \u2014 real early-season competition/timeshare risk with James Conner and Tyler Allgeier.",
      "scheme": "Learning a new NFL offense as a rookie.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 30,
    "name": "Zay Flowers",
    "team": "BAL",
    "teamName": "Baltimore Ravens",
    "position": "WR",
    "yahooAvg": 31.2,
    "yahooAnalysts": {
      "Boone": 31,
      "Smyth": 39,
      "Harmon": 30,
      "Pianowski": 26,
      "Winks": 30,
      "Norris": 31
    },
    "team_context": {
      "winTotal": 10.8,
      "winTotalRank": 4,
      "offRank": 8,
      "offRating": 85.4,
      "olRank": 24,
      "dlRank": 10,
      "defRank": 15,
      "defRating": 80.5,
      "sosFullRank": 24,
      "sosPlayoffRank": 22
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/xzhto2dejy2pflkfx40c",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 11.78,
      "halfPprTotal": 200.3,
      "posRank2025": 15,
      "targets": 118,
      "receptions": 86,
      "carries": 10,
      "targetShare": 0.28992628992629,
      "airYardsShare": 0.351841028638223,
      "wopr": 0.681178154936191,
      "note": null
    },
    "injury": {
      "status": "Minor",
      "note": "Quad contusion in camp; team indicated a short absence (1-3 days), not considered serious.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Baltimore's clear WR1 in the passing game, though Lamar Jackson's run-heavy scheme naturally caps overall target volume.",
      "scheme": "No material change. See injury note (quad, minor).",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 31,
    "name": "Kyren Williams",
    "team": "LAR",
    "teamName": "Los Angeles Rams",
    "position": "RB",
    "yahooAvg": 31.8,
    "yahooAnalysts": {
      "Boone": 26,
      "Smyth": 33,
      "Harmon": 38,
      "Pianowski": 27,
      "Winks": 38,
      "Norris": 29
    },
    "team_context": {
      "winTotal": 11.13,
      "winTotalRank": 1,
      "offRank": 3,
      "offRating": 88.0,
      "olRank": 11,
      "dlRank": 3,
      "defRank": 2,
      "defRating": 86.2,
      "sosFullRank": 13,
      "sosPlayoffRank": 7
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/xti3pek6rmojqchakxpy",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 14.43,
      "halfPprTotal": 245.3,
      "posRank2025": 11,
      "targets": 50,
      "receptions": 36,
      "carries": 259,
      "targetShare": 0.0860585197934596,
      "airYardsShare": 0.0226121562952243,
      "wopr": 0.144916289096846,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Rams' primary back, though the team has shown a willingness to spell him with committee touches in the past.",
      "scheme": "No material change.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 32,
    "name": "Trey McBride",
    "team": "ARI",
    "teamName": "Arizona Cardinals",
    "position": "TE",
    "yahooAvg": 32.0,
    "yahooAnalysts": {
      "Boone": 36,
      "Smyth": 28,
      "Harmon": 29,
      "Pianowski": 29,
      "Winks": 36,
      "Norris": 34
    },
    "team_context": {
      "winTotal": 4.33,
      "winTotalRank": 32,
      "offRank": 26,
      "offRating": 73.6,
      "olRank": 22,
      "dlRank": 29,
      "defRank": 32,
      "defRating": 72.2,
      "sosFullRank": 3,
      "sosPlayoffRank": 4
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/psasp10nn5pcvkli9kil",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 14.88,
      "halfPprTotal": 252.9,
      "posRank2025": 1,
      "targets": 169,
      "receptions": 126,
      "carries": 0,
      "targetShare": 0.273905996758509,
      "airYardsShare": 0.241630901287554,
      "wopr": 0.580000626039051,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Locked in as Arizona's clear TE1 target hog.",
      "scheme": "No material change.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 33,
    "name": "Jaylen Waddle",
    "team": "DEN",
    "teamName": "Denver Broncos",
    "position": "WR",
    "yahooAvg": 32.7,
    "yahooAnalysts": {
      "Boone": 27,
      "Smyth": 36,
      "Harmon": 25,
      "Pianowski": 39,
      "Winks": 34,
      "Norris": 35
    },
    "team_context": {
      "winTotal": 9.77,
      "winTotalRank": 11,
      "offRank": 16,
      "offRating": 81.2,
      "olRank": 1,
      "dlRank": 4,
      "defRank": 4,
      "defRating": 84.6,
      "sosFullRank": 15,
      "sosPlayoffRank": 19
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/gkh7m1jedon9mwn5jlf1",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 10.13,
      "halfPprTotal": 162.12,
      "posRank2025": 28,
      "targets": 100,
      "receptions": 64,
      "carries": 2,
      "targetShare": 0.216450216450216,
      "airYardsShare": 0.388459250446163,
      "wopr": 0.596596799987639,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "New landing spot in Denver this offseason; still establishing chemistry with Bo Nix.",
      "scheme": "Real context change \u2014 new team, new QB, new offense; worth monitoring in camp.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 34,
    "name": "Chris Olave",
    "team": "NO",
    "teamName": "New Orleans Saints",
    "position": "WR",
    "yahooAvg": 33.0,
    "yahooAnalysts": {
      "Boone": 30,
      "Smyth": 32,
      "Harmon": 26,
      "Pianowski": 33,
      "Winks": 41,
      "Norris": 36
    },
    "team_context": {
      "winTotal": 7.65,
      "winTotalRank": 23,
      "offRank": 32,
      "offRating": 68.7,
      "olRank": 16,
      "dlRank": 28,
      "defRank": 22,
      "defRating": 77.3,
      "sosFullRank": 31,
      "sosPlayoffRank": 5
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/onmxufsprtvglhejg94o",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 13.62,
      "halfPprTotal": 218.0,
      "posRank2025": 9,
      "targets": 156,
      "receptions": 100,
      "carries": 1,
      "targetShare": 0.276106194690265,
      "airYardsShare": 0.384583246292041,
      "wopr": 0.683367564439827,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "New Orleans' clear WR1, no real target competition.",
      "scheme": "Passing offense stability depends on an unproven QB situation (Tyler Shough) \u2014 worth monitoring.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 35,
    "name": "Rashee Rice",
    "team": "KC",
    "teamName": "Kansas City Chiefs",
    "position": "WR",
    "yahooAvg": 34.7,
    "yahooAnalysts": {
      "Boone": 28,
      "Smyth": 29,
      "Harmon": 39,
      "Pianowski": 43,
      "Winks": 43,
      "Norris": 26
    },
    "team_context": {
      "winTotal": 9.7,
      "winTotalRank": 13,
      "offRank": 13,
      "offRating": 83.2,
      "olRank": 8,
      "dlRank": 12,
      "defRank": 8,
      "defRating": 83.8,
      "sosFullRank": 5,
      "sosPlayoffRank": 12
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/qhkbqrydjeur8zvrrmfl",
    "lastYear": {
      "type": "skill",
      "games": 8,
      "halfPprPpg": 15.45,
      "halfPprTotal": 123.6,
      "posRank2025": 5,
      "targets": 78,
      "receptions": 53,
      "carries": 5,
      "targetShare": 0.14207650273224,
      "airYardsShare": 0.0745643061989852,
      "wopr": 0.26530976843765,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Kansas City's clear WR1 in the passing game assuming full availability.",
      "scheme": "No material change.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 36,
    "name": "Javonte Williams",
    "team": "DAL",
    "teamName": "Dallas Cowboys",
    "position": "RB",
    "yahooAvg": 36.2,
    "yahooAnalysts": {
      "Boone": 44,
      "Smyth": 35,
      "Harmon": 37,
      "Pianowski": 28,
      "Winks": 31,
      "Norris": 42
    },
    "team_context": {
      "winTotal": 8.84,
      "winTotalRank": 17,
      "offRank": 5,
      "offRating": 86.0,
      "olRank": 17,
      "dlRank": 17,
      "defRank": 28,
      "defRating": 73.9,
      "sosFullRank": 20,
      "sosPlayoffRank": 29
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/xvwroirev2kie6oiphtz",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 14.08,
      "halfPprTotal": 225.3,
      "posRank2025": 12,
      "targets": 51,
      "receptions": 35,
      "carries": 252,
      "targetShare": 0.0840197693574959,
      "airYardsShare": -0.013217597159203,
      "wopr": 0.116777336024802,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Proven lead-back capability in Dallas \u2014 logged roughly 80% of snaps and 71% of rush attempts in a Week 1 sample last season.",
      "scheme": "Improving as a receiver (currently a weak spot in his profile) would raise his ceiling further.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 37,
    "name": "Emeka Egbuka",
    "team": "TB",
    "teamName": "Tampa Bay Buccaneers",
    "position": "WR",
    "yahooAvg": 37.3,
    "yahooAnalysts": {
      "Boone": 33,
      "Smyth": 38,
      "Harmon": 32,
      "Pianowski": 44,
      "Winks": 37,
      "Norris": 40
    },
    "team_context": {
      "winTotal": 8.32,
      "winTotalRank": 19,
      "offRank": 18,
      "offRating": 80.8,
      "olRank": 3,
      "dlRank": 14,
      "defRank": 19,
      "defRating": 78.1,
      "sosFullRank": 21,
      "sosPlayoffRank": 24
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/z224kbzs62rjuykc0vha",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 9.66,
      "halfPprTotal": 164.2,
      "posRank2025": 32,
      "targets": 127,
      "receptions": 63,
      "carries": 2,
      "targetShare": 0.234750462107209,
      "airYardsShare": 0.349023090586146,
      "wopr": 0.596441856571115,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Ascending into a featured WR role in Tampa Bay after a strong 2025 rookie season.",
      "scheme": "Minor toe issue in camp, not considered serious.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 38,
    "name": "Josh Jacobs",
    "team": "GB",
    "teamName": "Green Bay Packers",
    "position": "RB",
    "yahooAvg": 37.7,
    "yahooAnalysts": {
      "Boone": 49,
      "Smyth": 27,
      "Harmon": 49,
      "Pianowski": 41,
      "Winks": 33,
      "Norris": 27
    },
    "team_context": {
      "winTotal": 9.92,
      "winTotalRank": 7,
      "offRank": 6,
      "offRating": 86.0,
      "olRank": 28,
      "dlRank": 13,
      "defRank": 18,
      "defRating": 78.5,
      "sosFullRank": 3,
      "sosPlayoffRank": 16
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/uceokxeo0uqrqms3e3vl",
    "lastYear": {
      "type": "skill",
      "games": 15,
      "halfPprPpg": 14.61,
      "halfPprTotal": 219.1,
      "posRank2025": 8,
      "targets": 44,
      "receptions": 36,
      "carries": 234,
      "targetShare": 0.0956521739130435,
      "airYardsShare": -0.00910576698575765,
      "wopr": 0.137104223979535,
      "note": null
    },
    "injury": {
      "status": "Minor",
      "note": "Groin injury, expected to be out at least one week of camp.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Entrenched lead back in Green Bay.",
      "scheme": "No material change. See injury note (groin, minor).",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 39,
    "name": "Colston Loveland",
    "team": "CHI",
    "teamName": "Chicago Bears",
    "position": "TE",
    "yahooAvg": 37.7,
    "yahooAnalysts": {
      "Boone": 37,
      "Smyth": 40,
      "Harmon": 35,
      "Pianowski": 38,
      "Winks": 35,
      "Norris": 41
    },
    "team_context": {
      "winTotal": 9.13,
      "winTotalRank": 16,
      "offRank": 7,
      "offRating": 85.8,
      "olRank": 5,
      "dlRank": 30,
      "defRank": 14,
      "defRating": 81.2,
      "sosFullRank": 1,
      "sosPlayoffRank": 25
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/cnxiyi76jeahgx94nh6d",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 8.51,
      "halfPprTotal": 136.1,
      "posRank2025": 15,
      "targets": 82,
      "receptions": 58,
      "carries": 1,
      "targetShare": 0.154135338345865,
      "airYardsShare": 0.15088996763754,
      "wopr": 0.336825984865075,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Trending toward a featured receiving role in Chicago's offense after a strong rookie season.",
      "scheme": "No material change confirmed.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 40,
    "name": "Tetairoa McMillan",
    "team": "CAR",
    "teamName": "Carolina Panthers",
    "position": "WR",
    "yahooAvg": 38.3,
    "yahooAnalysts": {
      "Boone": 39,
      "Smyth": 37,
      "Harmon": 41,
      "Pianowski": 36,
      "Winks": 40,
      "Norris": 37
    },
    "team_context": {
      "winTotal": 7.01,
      "winTotalRank": 26,
      "offRank": 27,
      "offRating": 73.0,
      "olRank": 26,
      "dlRank": 19,
      "defRank": 27,
      "defRating": 74.3,
      "sosFullRank": 10,
      "sosPlayoffRank": 20
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/gilgvjemumd6kpc9eiku",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 10.49,
      "halfPprTotal": 178.4,
      "posRank2025": 26,
      "targets": 122,
      "receptions": 70,
      "carries": 0,
      "targetShare": 0.254166666666667,
      "airYardsShare": 0.408695652173913,
      "wopr": 0.667336956521739,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Already established as Carolina's WR1 target earner after a productive rookie year.",
      "scheme": "No material change.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 41,
    "name": "Ladd McConkey",
    "team": "LAC",
    "teamName": "Los Angeles Chargers",
    "position": "WR",
    "yahooAvg": 39.2,
    "yahooAnalysts": {
      "Boone": 40,
      "Smyth": 44,
      "Harmon": 36,
      "Pianowski": 34,
      "Winks": 42,
      "Norris": 39
    },
    "team_context": {
      "winTotal": 9.89,
      "winTotalRank": 8,
      "offRank": 14,
      "offRating": 82.4,
      "olRank": 7,
      "dlRank": 21,
      "defRank": 10,
      "defRating": 82.3,
      "sosFullRank": 9,
      "sosPlayoffRank": 3
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/q2sk7yforrkiusvruo1o",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 9.24,
      "halfPprTotal": 147.9,
      "posRank2025": 38,
      "targets": 106,
      "receptions": 66,
      "carries": 0,
      "targetShare": 0.194852941176471,
      "airYardsShare": 0.23009238891333,
      "wopr": 0.453344084004037,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Justin Herbert's clear top target in the Chargers passing game.",
      "scheme": "No material change.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 42,
    "name": "Garrett Wilson",
    "team": "NYJ",
    "teamName": "New York Jets",
    "position": "WR",
    "yahooAvg": 39.3,
    "yahooAnalysts": {
      "Boone": 42,
      "Smyth": 42,
      "Harmon": 40,
      "Pianowski": 35,
      "Winks": 39,
      "Norris": 38
    },
    "team_context": {
      "winTotal": 5.44,
      "winTotalRank": 30,
      "offRank": 28,
      "offRating": 72.7,
      "olRank": 21,
      "dlRank": 16,
      "defRank": 20,
      "defRating": 77.9,
      "sosFullRank": 12,
      "sosPlayoffRank": 18
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/upxwxmhdd8xluztgqwhe",
    "lastYear": {
      "type": "skill",
      "games": 7,
      "halfPprPpg": 11.64,
      "halfPprTotal": 81.5,
      "posRank2025": 16,
      "targets": 59,
      "receptions": 36,
      "carries": 0,
      "targetShare": 0.125,
      "airYardsShare": 0.15716803760282,
      "wopr": 0.297517626321974,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Jets' clear WR1, no real competition.",
      "scheme": "No material change.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 43,
    "name": "D'Andre Swift",
    "team": "CHI",
    "teamName": "Chicago Bears",
    "position": "RB",
    "yahooAvg": 44.3,
    "yahooAnalysts": {
      "Boone": 45,
      "Smyth": 55,
      "Harmon": 42,
      "Pianowski": 31,
      "Winks": 45,
      "Norris": 48
    },
    "team_context": {
      "winTotal": 9.13,
      "winTotalRank": 16,
      "offRank": 7,
      "offRating": 85.8,
      "olRank": 5,
      "dlRank": 30,
      "defRank": 14,
      "defRating": 81.2,
      "sosFullRank": 1,
      "sosPlayoffRank": 25
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/owpmwzoilitcodc6cmxo",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 13.22,
      "halfPprTotal": 211.6,
      "posRank2025": 16,
      "targets": 48,
      "receptions": 34,
      "carries": 223,
      "targetShare": 0.0902255639097744,
      "airYardsShare": -0.00505663430420712,
      "wopr": 0.131798701851717,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Chicago's backfield has had committee tendencies in the past \u2014 worth confirming touch distribution as camp progresses.",
      "scheme": "No material change confirmed.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 44,
    "name": "Travis Etienne Jr.",
    "team": "NO",
    "teamName": "New Orleans Saints",
    "position": "RB",
    "yahooAvg": 45.2,
    "yahooAnalysts": {
      "Boone": 57,
      "Smyth": 47,
      "Harmon": 52,
      "Pianowski": 40,
      "Winks": 32,
      "Norris": 43
    },
    "team_context": {
      "winTotal": 7.65,
      "winTotalRank": 23,
      "offRank": 32,
      "offRating": 68.7,
      "olRank": 16,
      "dlRank": 28,
      "defRank": 22,
      "defRating": 77.3,
      "sosFullRank": 31,
      "sosPlayoffRank": 5
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/pwko5dybmjie8qqo4qz2",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 13.88,
      "halfPprTotal": 235.9,
      "posRank2025": 13,
      "targets": 52,
      "receptions": 36,
      "carries": 260,
      "targetShare": 0.0950639853747715,
      "airYardsShare": -0.0155737704918033,
      "wopr": 0.131694338717895,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "New Orleans' clear lead back.",
      "scheme": "Passing/offensive efficiency depends on an unproven QB situation (Tyler Shough) \u2014 worth monitoring.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 45,
    "name": "Luther Burden III",
    "team": "CHI",
    "teamName": "Chicago Bears",
    "position": "WR",
    "yahooAvg": 47.2,
    "yahooAnalysts": {
      "Boone": 38,
      "Smyth": 43,
      "Harmon": 48,
      "Pianowski": 54,
      "Winks": 55,
      "Norris": 45
    },
    "team_context": {
      "winTotal": 9.13,
      "winTotalRank": 16,
      "offRank": 7,
      "offRating": 85.8,
      "olRank": 5,
      "dlRank": 30,
      "defRank": 14,
      "defRating": 81.2,
      "sosFullRank": 1,
      "sosPlayoffRank": 25
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/iyuwdz7pbowdkwzq2tg5",
    "lastYear": {
      "type": "skill",
      "games": 15,
      "halfPprPpg": 6.96,
      "halfPprTotal": 104.4,
      "posRank2025": 57,
      "targets": 60,
      "receptions": 47,
      "carries": 6,
      "targetShare": 0.112781954887218,
      "airYardsShare": 0.093042071197411,
      "wopr": 0.234302382169015,
      "note": null
    },
    "injury": {
      "status": "Monitor",
      "note": "Groin injury expected to cost him the preseason (~1 month); team hopeful for Week 1.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Rookie ascending into a WR2/3 role in Chicago's passing game behind DJ Moore.",
      "scheme": "See injury note \u2014 groin injury expected to cost him most of the preseason, team hopeful for Week 1.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 46,
    "name": "Terry McLaurin",
    "team": "WAS",
    "teamName": "Washington Commanders",
    "position": "WR",
    "yahooAvg": 47.2,
    "yahooAnalysts": {
      "Boone": 41,
      "Smyth": 54,
      "Harmon": 43,
      "Pianowski": 45,
      "Winks": 56,
      "Norris": 44
    },
    "team_context": {
      "winTotal": 7.66,
      "winTotalRank": 22,
      "offRank": 15,
      "offRating": 81.9,
      "olRank": 32,
      "dlRank": 24,
      "defRank": 24,
      "defRating": 75.4,
      "sosFullRank": 16,
      "sosPlayoffRank": 30
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/tmfl2zruajmkrtcg4zxp",
    "lastYear": {
      "type": "skill",
      "games": 10,
      "halfPprPpg": 9.52,
      "halfPprTotal": 95.2,
      "posRank2025": 35,
      "targets": 60,
      "receptions": 38,
      "carries": 0,
      "targetShare": 0.138888888888889,
      "airYardsShare": 0.209854927463732,
      "wopr": 0.355231782557946,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Washington's clear WR1, no real target competition.",
      "scheme": "Tightly tied to Jayden Daniels' health/recovery \u2014 a real context risk for passing volume.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 47,
    "name": "Cam Skattebo",
    "team": "NYG",
    "teamName": "New York Giants",
    "position": "RB",
    "yahooAvg": 47.2,
    "yahooAnalysts": {
      "Boone": 43,
      "Smyth": 41,
      "Harmon": 56,
      "Pianowski": 52,
      "Winks": 44,
      "Norris": 47
    },
    "team_context": {
      "winTotal": 7.36,
      "winTotalRank": 24,
      "offRank": 25,
      "offRating": 74.7,
      "olRank": 23,
      "dlRank": 18,
      "defRank": 23,
      "defRating": 76.2,
      "sosFullRank": 17,
      "sosPlayoffRank": 21
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/hlggiqdfvj1f4kntkafr",
    "lastYear": {
      "type": "skill",
      "games": 8,
      "halfPprPpg": 14.46,
      "halfPprTotal": 115.7,
      "posRank2025": 10,
      "targets": 32,
      "receptions": 24,
      "carries": 101,
      "targetShare": 0.0636182902584493,
      "airYardsShare": -0.00111781801922647,
      "wopr": 0.0946449627742154,
      "note": null
    },
    "injury": {
      "status": "Minor",
      "note": "Precautionary limitation after a camp collision; no major concern indicated.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Emerged as a real early-down factor as a 2025 rookie; shares the backfield with other NYG backs.",
      "scheme": "No material change. See injury note (minor, precautionary).",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 48,
    "name": "Tyler Warren",
    "team": "IND",
    "teamName": "Indianapolis Colts",
    "position": "TE",
    "yahooAvg": 49.5,
    "yahooAnalysts": {
      "Boone": 48,
      "Smyth": 49,
      "Harmon": 46,
      "Pianowski": 47,
      "Winks": 54,
      "Norris": 53
    },
    "team_context": {
      "winTotal": 7.72,
      "winTotalRank": 21,
      "offRank": 20,
      "offRating": 78.3,
      "olRank": 4,
      "dlRank": 25,
      "defRank": 26,
      "defRating": 74.9,
      "sosFullRank": 28,
      "sosPlayoffRank": 9
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/f1mfwwrr3qvnxuiackgq",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 8.85,
      "halfPprTotal": 150.5,
      "posRank2025": 11,
      "targets": 112,
      "receptions": 76,
      "carries": 6,
      "targetShare": 0.211320754716981,
      "airYardsShare": 0.137442922374429,
      "wopr": 0.413191177737572,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Ascending as Indianapolis' clear TE1 after a strong 2025 rookie season.",
      "scheme": "No material change confirmed.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 49,
    "name": "Lamar Jackson",
    "team": "BAL",
    "teamName": "Baltimore Ravens",
    "position": "QB",
    "yahooAvg": 50.0,
    "yahooAnalysts": {
      "Boone": 52,
      "Smyth": 50,
      "Harmon": 47,
      "Pianowski": 50,
      "Winks": 49,
      "Norris": 52
    },
    "team_context": {
      "winTotal": 10.8,
      "winTotalRank": 4,
      "offRank": 8,
      "offRating": 85.4,
      "olRank": 24,
      "dlRank": 10,
      "defRank": 15,
      "defRating": 80.5,
      "sosFullRank": 24,
      "sosPlayoffRank": 22
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/eno6s5qzl9grbfbfwhoa",
    "lastYear": {
      "type": "skill",
      "games": 13,
      "halfPprPpg": 16.53,
      "halfPprTotal": 214.86,
      "posRank2025": 16,
      "targets": 0,
      "receptions": 0,
      "carries": 67,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "Unquestioned starter, no competition.",
      "scheme": "Dual-threat rushing scheme provides a high rushing floor.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 50,
    "name": "David Montgomery",
    "team": "HOU",
    "teamName": "Houston Texans",
    "position": "RB",
    "yahooAvg": 51.2,
    "yahooAnalysts": {
      "Boone": 50,
      "Smyth": 46,
      "Harmon": 58,
      "Pianowski": 49,
      "Winks": 53,
      "Norris": 51
    },
    "team_context": {
      "winTotal": 9.85,
      "winTotalRank": 9,
      "offRank": 19,
      "offRating": 79.1,
      "olRank": 27,
      "dlRank": 1,
      "defRank": 3,
      "defRating": 85.8,
      "sosFullRank": 26,
      "sosPlayoffRank": 32
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/csz0c9roa4pqsccothxg",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 9.11,
      "halfPprTotal": 154.92,
      "posRank2025": 32,
      "targets": 29,
      "receptions": 24,
      "carries": 158,
      "targetShare": 0.0527272727272727,
      "airYardsShare": 0.00321543408360129,
      "wopr": 0.08134171294943,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": {
      "role": "New landing spot in Houston this offseason; early-down role/competition with the existing backfield is a real open question.",
      "scheme": "Learning a new offense and offensive line.",
      "asOf": "2026-08-13"
    }
  },
  {
    "rank": 51,
    "name": "DJ Moore",
    "team": "BUF",
    "teamName": "Buffalo Bills",
    "position": "WR",
    "yahooAvg": 51.8,
    "yahooAnalysts": {
      "Boone": 56,
      "Smyth": 48,
      "Harmon": 45,
      "Pianowski": 56,
      "Winks": 51,
      "Norris": 55
    },
    "team_context": {
      "winTotal": 10.82,
      "winTotalRank": 3,
      "offRank": 1,
      "offRating": 90.5,
      "olRank": 6,
      "dlRank": 23,
      "defRank": 13,
      "defRating": 81.3,
      "sosFullRank": 8,
      "sosPlayoffRank": 11
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/lsavpxtqoqu25emwcnvy",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 8.66,
      "halfPprTotal": 147.18,
      "posRank2025": 41,
      "targets": 85,
      "receptions": 50,
      "carries": 15,
      "targetShare": 0.159774436090226,
      "airYardsShare": 0.199838187702265,
      "wopr": 0.379548385526924,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 52,
    "name": "Quinshon Judkins",
    "team": "CLE",
    "teamName": "Cleveland Browns",
    "position": "RB",
    "yahooAvg": 52.2,
    "yahooAnalysts": {
      "Boone": 51,
      "Smyth": 56,
      "Harmon": 57,
      "Pianowski": 48,
      "Winks": 52,
      "Norris": 49
    },
    "team_context": {
      "winTotal": 6.07,
      "winTotalRank": 28,
      "offRank": 30,
      "offRating": 69.4,
      "olRank": 31,
      "dlRank": 6,
      "defRank": 6,
      "defRating": 84.2,
      "sosFullRank": 32,
      "sosPlayoffRank": 15
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/ojtce2im0wp2ltyel0vc",
    "lastYear": {
      "type": "skill",
      "games": 14,
      "halfPprPpg": 11.2,
      "halfPprTotal": 156.8,
      "posRank2025": 23,
      "targets": 36,
      "receptions": 26,
      "carries": 230,
      "targetShare": 0.0689655172413793,
      "airYardsShare": -0.00396301188903567,
      "wopr": 0.100674167539744,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 53,
    "name": "Christian Watson",
    "team": "GB",
    "teamName": "Green Bay Packers",
    "position": "WR",
    "yahooAvg": 52.3,
    "yahooAnalysts": {
      "Boone": 46,
      "Smyth": 59,
      "Harmon": 59,
      "Pianowski": 57,
      "Winks": 47,
      "Norris": 46
    },
    "team_context": {
      "winTotal": 9.92,
      "winTotalRank": 7,
      "offRank": 6,
      "offRating": 86.0,
      "olRank": 28,
      "dlRank": 13,
      "defRank": 18,
      "defRating": 78.5,
      "sosFullRank": 3,
      "sosPlayoffRank": 16
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/tumeg4d32sirkab2xzu5",
    "lastYear": {
      "type": "skill",
      "games": 10,
      "halfPprPpg": 11.49,
      "halfPprTotal": 114.9,
      "posRank2025": 17,
      "targets": 55,
      "receptions": 35,
      "carries": 1,
      "targetShare": 0.119565217391304,
      "airYardsShare": 0.228111137053467,
      "wopr": 0.339025622024384,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 54,
    "name": "Rome Odunze",
    "team": "CHI",
    "teamName": "Chicago Bears",
    "position": "WR",
    "yahooAvg": 52.5,
    "yahooAnalysts": {
      "Boone": 60,
      "Smyth": 51,
      "Harmon": 44,
      "Pianowski": 58,
      "Winks": 48,
      "Norris": 54
    },
    "team_context": {
      "winTotal": 9.13,
      "winTotalRank": 16,
      "offRank": 7,
      "offRating": 85.8,
      "olRank": 5,
      "dlRank": 30,
      "defRank": 14,
      "defRating": 81.2,
      "sosFullRank": 1,
      "sosPlayoffRank": 25
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/niewdl2p2325kpohbw9v",
    "lastYear": {
      "type": "skill",
      "games": 12,
      "halfPprPpg": 10.34,
      "halfPprTotal": 124.1,
      "posRank2025": 27,
      "targets": 90,
      "receptions": 44,
      "carries": 0,
      "targetShare": 0.169172932330827,
      "airYardsShare": 0.253236245954693,
      "wopr": 0.431024770664525,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 55,
    "name": "Jameson Williams",
    "team": "DET",
    "teamName": "Detroit Lions",
    "position": "WR",
    "yahooAvg": 53.8,
    "yahooAnalysts": {
      "Boone": 53,
      "Smyth": 63,
      "Harmon": 50,
      "Pianowski": 46,
      "Winks": 46,
      "Norris": 65
    },
    "team_context": {
      "winTotal": 10.61,
      "winTotalRank": 5,
      "offRank": 2,
      "offRating": 88.5,
      "olRank": 19,
      "dlRank": 9,
      "defRank": 16,
      "defRating": 80.5,
      "sosFullRank": 27,
      "sosPlayoffRank": 23
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/byiptqggtglvy5qrw5wp",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 11.02,
      "halfPprTotal": 187.4,
      "posRank2025": 19,
      "targets": 102,
      "receptions": 65,
      "carries": 6,
      "targetShare": 0.185454545454545,
      "airYardsShare": 0.345391211146838,
      "wopr": 0.519955665984605,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 56,
    "name": "Davante Adams",
    "team": "LAR",
    "teamName": "Los Angeles Rams",
    "position": "WR",
    "yahooAvg": 54.5,
    "yahooAnalysts": {
      "Boone": 54,
      "Smyth": 52,
      "Harmon": 54,
      "Pianowski": 51,
      "Winks": 58,
      "Norris": 58
    },
    "team_context": {
      "winTotal": 11.13,
      "winTotalRank": 1,
      "offRank": 3,
      "offRating": 88.0,
      "olRank": 11,
      "dlRank": 3,
      "defRank": 2,
      "defRating": 86.2,
      "sosFullRank": 13,
      "sosPlayoffRank": 7
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/tdzluk4xau3arxqk9zsl",
    "lastYear": {
      "type": "skill",
      "games": 14,
      "halfPprPpg": 13.78,
      "halfPprTotal": 192.9,
      "posRank2025": 8,
      "targets": 114,
      "receptions": 60,
      "carries": 0,
      "targetShare": 0.196213425129088,
      "airYardsShare": 0.261215629522431,
      "wopr": 0.477171078359334,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 57,
    "name": "Mike Evans",
    "team": "SF",
    "teamName": "San Francisco 49ers",
    "position": "WR",
    "yahooAvg": 54.8,
    "yahooAnalysts": {
      "Boone": 47,
      "Smyth": 62,
      "Harmon": 53,
      "Pianowski": 53,
      "Winks": 57,
      "Norris": 57
    },
    "team_context": {
      "winTotal": 9.83,
      "winTotalRank": 10,
      "offRank": 9,
      "offRating": 85.0,
      "olRank": 10,
      "dlRank": 8,
      "defRank": 12,
      "defRating": 81.9,
      "sosFullRank": 18,
      "sosPlayoffRank": 28
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/zc4ujpmndyxrbiyyjomz",
    "lastYear": {
      "type": "skill",
      "games": 8,
      "halfPprPpg": 8.72,
      "halfPprTotal": 69.8,
      "posRank2025": 40,
      "targets": 62,
      "receptions": 30,
      "carries": 0,
      "targetShare": 0.11460258780037,
      "airYardsShare": 0.182948490230906,
      "wopr": 0.299967824862189,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 58,
    "name": "Bhayshul Tuten",
    "team": "JAC",
    "teamName": "Jacksonville Jaguars",
    "position": "RB",
    "yahooAvg": 55.5,
    "yahooAnalysts": {
      "Boone": 58,
      "Smyth": 53,
      "Harmon": 51,
      "Pianowski": 55,
      "Winks": 66,
      "Norris": 50
    },
    "team_context": {
      "winTotal": 9.44,
      "winTotalRank": 14,
      "offRank": 17,
      "offRating": 80.8,
      "olRank": 30,
      "dlRank": 15,
      "defRank": 11,
      "defRating": 82.0,
      "sosFullRank": 22,
      "sosPlayoffRank": 6
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/ryjnphuyjbedmgpx5qqj",
    "lastYear": {
      "type": "skill",
      "games": 15,
      "halfPprPpg": 5.57,
      "halfPprTotal": 83.6,
      "posRank2025": 56,
      "targets": 14,
      "receptions": 10,
      "carries": 83,
      "targetShare": 0.0255941499085923,
      "airYardsShare": 0.00163934426229508,
      "wopr": 0.039538765846495,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 59,
    "name": "Parker Washington",
    "team": "JAC",
    "teamName": "Jacksonville Jaguars",
    "position": "WR",
    "yahooAvg": 59.0,
    "yahooAnalysts": {
      "Boone": 55,
      "Smyth": 65,
      "Harmon": 64,
      "Pianowski": 64,
      "Winks": 50,
      "Norris": 56
    },
    "team_context": {
      "winTotal": 9.44,
      "winTotalRank": 14,
      "offRank": 17,
      "offRating": 80.8,
      "olRank": 30,
      "dlRank": 15,
      "defRank": 11,
      "defRating": 82.0,
      "sosFullRank": 22,
      "sosPlayoffRank": 6
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/yn0hc5xrz5nqeccg8two",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 9.73,
      "halfPprTotal": 155.7,
      "posRank2025": 30,
      "targets": 95,
      "receptions": 58,
      "carries": 7,
      "targetShare": 0.173674588665448,
      "airYardsShare": 0.243237704918033,
      "wopr": 0.430778276440795,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 60,
    "name": "Bucky Irving",
    "team": "TB",
    "teamName": "Tampa Bay Buccaneers",
    "position": "RB",
    "yahooAvg": 59.2,
    "yahooAnalysts": {
      "Boone": 63,
      "Smyth": 45,
      "Harmon": 55,
      "Pianowski": 59,
      "Winks": 65,
      "Norris": 68
    },
    "team_context": {
      "winTotal": 8.32,
      "winTotalRank": 19,
      "offRank": 18,
      "offRating": 80.8,
      "olRank": 3,
      "dlRank": 14,
      "defRank": 19,
      "defRating": 78.1,
      "sosFullRank": 21,
      "sosPlayoffRank": 24
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/vkc00rvnix3f2b96vkwo",
    "lastYear": {
      "type": "skill",
      "games": 10,
      "halfPprPpg": 12.35,
      "halfPprTotal": 123.5,
      "posRank2025": 18,
      "targets": 35,
      "receptions": 30,
      "carries": 173,
      "targetShare": 0.0646950092421442,
      "airYardsShare": -0.0124333925399645,
      "wopr": 0.0883391390852411,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 61,
    "name": "Drake Maye",
    "team": "NE",
    "teamName": "New England Patriots",
    "position": "QB",
    "yahooAvg": 61.8,
    "yahooAnalysts": {
      "Boone": 71,
      "Smyth": 58,
      "Harmon": 62,
      "Pianowski": 60,
      "Winks": 61,
      "Norris": 59
    },
    "team_context": {
      "winTotal": 9.77,
      "winTotalRank": 12,
      "offRank": 12,
      "offRating": 83.8,
      "olRank": 13,
      "dlRank": 11,
      "defRank": 7,
      "defRating": 83.8,
      "sosFullRank": 6,
      "sosPlayoffRank": 17
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/s1nmoon2xnrc3bnyulv4",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 20.67,
      "halfPprTotal": 351.46,
      "posRank2025": 2,
      "targets": 1,
      "receptions": 1,
      "carries": 103,
      "targetShare": 0.0020746887966805,
      "airYardsShare": -0.00173460537727667,
      "wopr": 0.00189780943092708,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 62,
    "name": "Jayden Daniels",
    "team": "WAS",
    "teamName": "Washington Commanders",
    "position": "QB",
    "yahooAvg": 62.8,
    "yahooAnalysts": {
      "Boone": 65,
      "Smyth": 60,
      "Harmon": 61,
      "Pianowski": 69,
      "Winks": 62,
      "Norris": 60
    },
    "team_context": {
      "winTotal": 7.66,
      "winTotalRank": 22,
      "offRank": 15,
      "offRating": 81.9,
      "olRank": 32,
      "dlRank": 24,
      "defRank": 24,
      "defRating": 75.4,
      "sosFullRank": 16,
      "sosPlayoffRank": 30
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/gfz8k5onuqjrche9ogqc",
    "lastYear": {
      "type": "skill",
      "games": 7,
      "halfPprPpg": 16.33,
      "halfPprTotal": 114.28,
      "posRank2025": 17,
      "targets": 0,
      "receptions": 0,
      "carries": 58,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 63,
    "name": "Joe Burrow",
    "team": "CIN",
    "teamName": "Cincinnati Bengals",
    "position": "QB",
    "yahooAvg": 63.8,
    "yahooAnalysts": {
      "Boone": 73,
      "Smyth": 61,
      "Harmon": 60,
      "Pianowski": 68,
      "Winks": 60,
      "Norris": 61
    },
    "team_context": {
      "winTotal": 9.36,
      "winTotalRank": 15,
      "offRank": 10,
      "offRating": 84.2,
      "olRank": 20,
      "dlRank": 26,
      "defRank": 29,
      "defRating": 73.0,
      "sosFullRank": 30,
      "sosPlayoffRank": 14
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/gnnvcgui1cijybukk2w7",
    "lastYear": {
      "type": "skill",
      "games": 8,
      "halfPprPpg": 16.81,
      "halfPprTotal": 134.46,
      "posRank2025": 15,
      "targets": 0,
      "receptions": 0,
      "carries": 14,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 64,
    "name": "TreVeyon Henderson",
    "team": "NE",
    "teamName": "New England Patriots",
    "position": "RB",
    "yahooAvg": 64.7,
    "yahooAnalysts": {
      "Boone": 62,
      "Smyth": 57,
      "Harmon": 71,
      "Pianowski": 61,
      "Winks": 70,
      "Norris": 67
    },
    "team_context": {
      "winTotal": 9.77,
      "winTotalRank": 12,
      "offRank": 12,
      "offRating": 83.8,
      "olRank": 13,
      "dlRank": 11,
      "defRank": 7,
      "defRating": 83.8,
      "sosFullRank": 6,
      "sosPlayoffRank": 17
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/ebcjvwytgu2y4kqm8ihv",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 11.1,
      "halfPprTotal": 188.7,
      "posRank2025": 24,
      "targets": 42,
      "receptions": 35,
      "carries": 180,
      "targetShare": 0.0871369294605809,
      "airYardsShare": -0.000216825672159584,
      "wopr": 0.13055361622036,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 65,
    "name": "Jalen Hurts",
    "team": "PHI",
    "teamName": "Philadelphia Eagles",
    "position": "QB",
    "yahooAvg": 67.0,
    "yahooAnalysts": {
      "Boone": 72,
      "Smyth": 64,
      "Harmon": 67,
      "Pianowski": 76,
      "Winks": 59,
      "Norris": 64
    },
    "team_context": {
      "winTotal": 9.99,
      "winTotalRank": 6,
      "offRank": 11,
      "offRating": 84.0,
      "olRank": 2,
      "dlRank": 2,
      "defRank": 5,
      "defRating": 84.4,
      "sosFullRank": 23,
      "sosPlayoffRank": 26
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/xow5yvxjeqa6witmofmp",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 18.82,
      "halfPprTotal": 301.06,
      "posRank2025": 7,
      "targets": 0,
      "receptions": 0,
      "carries": 105,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 66,
    "name": "Jadarian Price",
    "team": "SEA",
    "teamName": "Seattle Seahawks",
    "position": "RB",
    "yahooAvg": 68.0,
    "yahooAnalysts": {
      "Boone": 64,
      "Smyth": 66,
      "Harmon": 70,
      "Pianowski": 79,
      "Winks": 63,
      "Norris": 66
    },
    "team_context": {
      "winTotal": 10.96,
      "winTotalRank": 2,
      "offRank": 4,
      "offRating": 86.5,
      "olRank": 15,
      "dlRank": 5,
      "defRank": 1,
      "defRating": 89.6,
      "sosFullRank": 14,
      "sosPlayoffRank": 31
    },
    "image": null,
    "lastYear": {
      "type": "rookie"
    },
    "injury": {
      "status": "Minor",
      "note": "Leg soreness kept him out of practice; expected back within a few days.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 67,
    "name": "Marvin Harrison Jr.",
    "team": "ARI",
    "teamName": "Arizona Cardinals",
    "position": "WR",
    "yahooAvg": 69.3,
    "yahooAnalysts": {
      "Boone": 67,
      "Smyth": 72,
      "Harmon": 68,
      "Pianowski": 65,
      "Winks": 74,
      "Norris": 70
    },
    "team_context": {
      "winTotal": 4.33,
      "winTotalRank": 32,
      "offRank": 26,
      "offRating": 73.6,
      "olRank": 22,
      "dlRank": 29,
      "defRank": 32,
      "defRating": 72.2,
      "sosFullRank": 3,
      "sosPlayoffRank": 4
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/hwpoo1icpnh8emjvqaii",
    "lastYear": {
      "type": "skill",
      "games": 12,
      "halfPprPpg": 8.94,
      "halfPprTotal": 107.3,
      "posRank2025": 39,
      "targets": 73,
      "receptions": 41,
      "carries": 0,
      "targetShare": 0.118314424635332,
      "airYardsShare": 0.203004291845494,
      "wopr": 0.319574641244844,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 68,
    "name": "Rhamondre Stevenson",
    "team": "NE",
    "teamName": "New England Patriots",
    "position": "RB",
    "yahooAvg": 70.3,
    "yahooAnalysts": {
      "Boone": 68,
      "Smyth": 76,
      "Harmon": 65,
      "Pianowski": 73,
      "Winks": 69,
      "Norris": 71
    },
    "team_context": {
      "winTotal": 9.77,
      "winTotalRank": 12,
      "offRank": 12,
      "offRating": 83.8,
      "olRank": 13,
      "dlRank": 11,
      "defRank": 7,
      "defRating": 83.8,
      "sosFullRank": 6,
      "sosPlayoffRank": 17
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/zmpuirvuw4r04inxth5i",
    "lastYear": {
      "type": "skill",
      "games": 14,
      "halfPprPpg": 11.63,
      "halfPprTotal": 162.8,
      "posRank2025": 21,
      "targets": 37,
      "receptions": 32,
      "carries": 130,
      "targetShare": 0.0767634854771784,
      "airYardsShare": 0.0344752818733738,
      "wopr": 0.139277925527129,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 69,
    "name": "Carnell Tate",
    "team": "TEN",
    "teamName": "Tennessee Titans",
    "position": "WR",
    "yahooAvg": 71.2,
    "yahooAnalysts": {
      "Boone": 59,
      "Smyth": 69,
      "Harmon": 74,
      "Pianowski": 84,
      "Winks": 72,
      "Norris": 69
    },
    "team_context": {
      "winTotal": 6.37,
      "winTotalRank": 27,
      "offRank": 31,
      "offRating": 68.8,
      "olRank": 29,
      "dlRank": 22,
      "defRank": 31,
      "defRating": 72.3,
      "sosFullRank": 25,
      "sosPlayoffRank": 13
    },
    "image": null,
    "lastYear": {
      "type": "rookie"
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 70,
    "name": "Tucker Kraft",
    "team": "GB",
    "teamName": "Green Bay Packers",
    "position": "TE",
    "yahooAvg": 71.8,
    "yahooAnalysts": {
      "Boone": 66,
      "Smyth": 73,
      "Harmon": 63,
      "Pianowski": 78,
      "Winks": 78,
      "Norris": 73
    },
    "team_context": {
      "winTotal": 9.92,
      "winTotalRank": 7,
      "offRank": 6,
      "offRating": 86.0,
      "olRank": 28,
      "dlRank": 13,
      "defRank": 18,
      "defRating": 78.5,
      "sosFullRank": 3,
      "sosPlayoffRank": 16
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/n6vu44jbq31rydoaadaq",
    "lastYear": {
      "type": "skill",
      "games": 8,
      "halfPprPpg": 12.65,
      "halfPprTotal": 101.2,
      "posRank2025": 2,
      "targets": 44,
      "receptions": 32,
      "carries": 1,
      "targetShare": 0.0956521739130435,
      "airYardsShare": 0.0469297221573663,
      "wopr": 0.176329066379722,
      "note": null
    },
    "injury": {
      "status": "Recovering",
      "note": "Working back from a torn ACL suffered last season; ramping up in camp and eyeing a Week 1 return, but worth monitoring.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 71,
    "name": "Brian Thomas Jr.",
    "team": "JAC",
    "teamName": "Jacksonville Jaguars",
    "position": "WR",
    "yahooAvg": 72.3,
    "yahooAnalysts": {
      "Boone": 69,
      "Smyth": 68,
      "Harmon": 69,
      "Pianowski": 71,
      "Winks": 81,
      "Norris": 76
    },
    "team_context": {
      "winTotal": 9.44,
      "winTotalRank": 14,
      "offRank": 17,
      "offRating": 80.8,
      "olRank": 30,
      "dlRank": 15,
      "defRank": 11,
      "defRating": 82.0,
      "sosFullRank": 22,
      "sosPlayoffRank": 6
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/plnekkriys4cm11rnxwl",
    "lastYear": {
      "type": "skill",
      "games": 14,
      "halfPprPpg": 8.2,
      "halfPprTotal": 114.8,
      "posRank2025": 46,
      "targets": 91,
      "receptions": 48,
      "carries": 3,
      "targetShare": 0.16636197440585,
      "airYardsShare": 0.269467213114754,
      "wopr": 0.438170010789103,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 72,
    "name": "Sam LaPorta",
    "team": "DET",
    "teamName": "Detroit Lions",
    "position": "TE",
    "yahooAvg": 72.8,
    "yahooAnalysts": {
      "Boone": 89,
      "Smyth": 70,
      "Harmon": 66,
      "Pianowski": 62,
      "Winks": 76,
      "Norris": 74
    },
    "team_context": {
      "winTotal": 10.61,
      "winTotalRank": 5,
      "offRank": 2,
      "offRating": 88.5,
      "olRank": 19,
      "dlRank": 9,
      "defRank": 16,
      "defRating": 80.5,
      "sosFullRank": 27,
      "sosPlayoffRank": 23
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/wxlk7ysg2nfq6h6ntdcu",
    "lastYear": {
      "type": "skill",
      "games": 9,
      "halfPprPpg": 9.66,
      "halfPprTotal": 86.9,
      "posRank2025": 7,
      "targets": 49,
      "receptions": 40,
      "carries": 0,
      "targetShare": 0.0890909090909091,
      "airYardsShare": 0.0742229367631297,
      "wopr": 0.185592419370554,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 73,
    "name": "Caleb Williams",
    "team": "CHI",
    "teamName": "Chicago Bears",
    "position": "QB",
    "yahooAvg": 73.3,
    "yahooAnalysts": {
      "Boone": 77,
      "Smyth": 74,
      "Harmon": 77,
      "Pianowski": 82,
      "Winks": 67,
      "Norris": 63
    },
    "team_context": {
      "winTotal": 9.13,
      "winTotalRank": 16,
      "offRank": 7,
      "offRating": 85.8,
      "olRank": 5,
      "dlRank": 30,
      "defRank": 14,
      "defRating": 81.2,
      "sosFullRank": 1,
      "sosPlayoffRank": 25
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/h4qs11kutwiw7whekmyt",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 18.69,
      "halfPprTotal": 317.68,
      "posRank2025": 8,
      "targets": 2,
      "receptions": 2,
      "carries": 77,
      "targetShare": 0.0037593984962406,
      "airYardsShare": -0.000606796116504854,
      "wopr": 0.0052143404628075,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 74,
    "name": "Jaylen Warren",
    "team": "PIT",
    "teamName": "Pittsburgh Steelers",
    "position": "RB",
    "yahooAvg": 74.0,
    "yahooAnalysts": {
      "Boone": 81,
      "Smyth": 77,
      "Harmon": 72,
      "Pianowski": 67,
      "Winks": 64,
      "Norris": 83
    },
    "team_context": {
      "winTotal": 8.28,
      "winTotalRank": 20,
      "offRank": 23,
      "offRating": 77.6,
      "olRank": 14,
      "dlRank": 7,
      "defRank": 9,
      "defRating": 83.4,
      "sosFullRank": 19,
      "sosPlayoffRank": 8
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/dkiteytgnxar1mpaxcxv",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 12.32,
      "halfPprTotal": 197.1,
      "posRank2025": 19,
      "targets": 45,
      "receptions": 40,
      "carries": 211,
      "targetShare": 0.0862068965517242,
      "airYardsShare": -0.0344512195121951,
      "wopr": 0.10519449116905,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 75,
    "name": "Jordyn Tyson",
    "team": "NO",
    "teamName": "New Orleans Saints",
    "position": "WR",
    "yahooAvg": 74.8,
    "yahooAnalysts": {
      "Boone": 61,
      "Smyth": 81,
      "Harmon": 82,
      "Pianowski": 80,
      "Winks": 73,
      "Norris": 72
    },
    "team_context": {
      "winTotal": 7.65,
      "winTotalRank": 23,
      "offRank": 32,
      "offRating": 68.7,
      "olRank": 16,
      "dlRank": 28,
      "defRank": 22,
      "defRating": 77.3,
      "sosFullRank": 31,
      "sosPlayoffRank": 5
    },
    "image": null,
    "lastYear": {
      "type": "rookie"
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 76,
    "name": "Justin Herbert",
    "team": "LAC",
    "teamName": "Los Angeles Chargers",
    "position": "QB",
    "yahooAvg": 74.8,
    "yahooAnalysts": {
      "Boone": 76,
      "Smyth": 75,
      "Harmon": 75,
      "Pianowski": 86,
      "Winks": 75,
      "Norris": 62
    },
    "team_context": {
      "winTotal": 9.89,
      "winTotalRank": 8,
      "offRank": 14,
      "offRating": 82.4,
      "olRank": 7,
      "dlRank": 21,
      "defRank": 10,
      "defRating": 82.3,
      "sosFullRank": 9,
      "sosPlayoffRank": 3
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/jnkspnntgebegzp4ghve",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 17.93,
      "halfPprTotal": 286.88,
      "posRank2025": 10,
      "targets": 0,
      "receptions": 0,
      "carries": 83,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 77,
    "name": "Tony Pollard",
    "team": "TEN",
    "teamName": "Tennessee Titans",
    "position": "RB",
    "yahooAvg": 77.8,
    "yahooAnalysts": {
      "Boone": 82,
      "Smyth": 91,
      "Harmon": 78,
      "Pianowski": 63,
      "Winks": 71,
      "Norris": 82
    },
    "team_context": {
      "winTotal": 6.37,
      "winTotalRank": 27,
      "offRank": 31,
      "offRating": 68.8,
      "olRank": 29,
      "dlRank": 22,
      "defRank": 31,
      "defRating": 72.3,
      "sosFullRank": 25,
      "sosPlayoffRank": 13
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/mb2xdrqiys6ktlcuah2n",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 9.96,
      "halfPprTotal": 169.3,
      "posRank2025": 30,
      "targets": 41,
      "receptions": 33,
      "carries": 242,
      "targetShare": 0.0773584905660377,
      "airYardsShare": 0.00298953662182362,
      "wopr": 0.118130411484333,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 78,
    "name": "Harold Fannin Jr.",
    "team": "CLE",
    "teamName": "Cleveland Browns",
    "position": "TE",
    "yahooAvg": 80.7,
    "yahooAnalysts": {
      "Boone": 86,
      "Smyth": 71,
      "Harmon": 90,
      "Pianowski": 70,
      "Winks": 79,
      "Norris": 88
    },
    "team_context": {
      "winTotal": 6.07,
      "winTotalRank": 28,
      "offRank": 30,
      "offRating": 69.4,
      "olRank": 31,
      "dlRank": 6,
      "defRank": 6,
      "defRating": 84.2,
      "sosFullRank": 32,
      "sosPlayoffRank": 15
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/fxublmpnxx9uggsddwik",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 9.4,
      "halfPprTotal": 150.4,
      "posRank2025": 8,
      "targets": 107,
      "receptions": 72,
      "carries": 7,
      "targetShare": 0.204980842911877,
      "airYardsShare": 0.170673712021136,
      "wopr": 0.426942862782611,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 79,
    "name": "Chuba Hubbard",
    "team": "CAR",
    "teamName": "Carolina Panthers",
    "position": "RB",
    "yahooAvg": 81.2,
    "yahooAnalysts": {
      "Boone": 90,
      "Smyth": 67,
      "Harmon": 79,
      "Pianowski": 85,
      "Winks": 85,
      "Norris": 81
    },
    "team_context": {
      "winTotal": 7.01,
      "winTotalRank": 26,
      "offRank": 27,
      "offRating": 73.0,
      "olRank": 26,
      "dlRank": 19,
      "defRank": 27,
      "defRating": 74.3,
      "sosFullRank": 10,
      "sosPlayoffRank": 20
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/rzsvnt0pxsaize2ndhxm",
    "lastYear": {
      "type": "skill",
      "games": 15,
      "halfPprPpg": 7.36,
      "halfPprTotal": 110.4,
      "posRank2025": 43,
      "targets": 39,
      "receptions": 30,
      "carries": 134,
      "targetShare": 0.08125,
      "airYardsShare": -0.0115942028985507,
      "wopr": 0.113759057971015,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 80,
    "name": "DK Metcalf",
    "team": "PIT",
    "teamName": "Pittsburgh Steelers",
    "position": "WR",
    "yahooAvg": 81.2,
    "yahooAnalysts": {
      "Boone": 79,
      "Smyth": 89,
      "Harmon": 80,
      "Pianowski": 72,
      "Winks": 83,
      "Norris": 84
    },
    "team_context": {
      "winTotal": 8.28,
      "winTotalRank": 20,
      "offRank": 23,
      "offRating": 77.6,
      "olRank": 14,
      "dlRank": 7,
      "defRank": 9,
      "defRating": 83.4,
      "sosFullRank": 19,
      "sosPlayoffRank": 8
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/kxql4sjfelubhxawu2zh",
    "lastYear": {
      "type": "skill",
      "games": 15,
      "halfPprPpg": 10.51,
      "halfPprTotal": 157.7,
      "posRank2025": 25,
      "targets": 99,
      "receptions": 59,
      "carries": 2,
      "targetShare": 0.189655172413793,
      "airYardsShare": 0.318292682926829,
      "wopr": 0.50728763666947,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 81,
    "name": "Trevor Lawrence",
    "team": "JAC",
    "teamName": "Jacksonville Jaguars",
    "position": "QB",
    "yahooAvg": 83.3,
    "yahooAnalysts": {
      "Boone": 85,
      "Smyth": 79,
      "Harmon": 76,
      "Pianowski": 83,
      "Winks": 97,
      "Norris": 80
    },
    "team_context": {
      "winTotal": 9.44,
      "winTotalRank": 14,
      "offRank": 17,
      "offRating": 80.8,
      "olRank": 30,
      "dlRank": 15,
      "defRank": 11,
      "defRating": 82.0,
      "sosFullRank": 22,
      "sosPlayoffRank": 6
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/k9uzdernqkx7oquy7dkg",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 19.89,
      "halfPprTotal": 338.18,
      "posRank2025": 5,
      "targets": 0,
      "receptions": 0,
      "carries": 82,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 82,
    "name": "Josh Downs",
    "team": "IND",
    "teamName": "Indianapolis Colts",
    "position": "WR",
    "yahooAvg": 84.2,
    "yahooAnalysts": {
      "Boone": 78,
      "Smyth": 103,
      "Harmon": 81,
      "Pianowski": 75,
      "Winks": 82,
      "Norris": 86
    },
    "team_context": {
      "winTotal": 7.72,
      "winTotalRank": 21,
      "offRank": 20,
      "offRating": 78.3,
      "olRank": 4,
      "dlRank": 25,
      "defRank": 26,
      "defRating": 74.9,
      "sosFullRank": 28,
      "sosPlayoffRank": 9
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/z3wahaxpmc6d5lcxgh60",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 6.84,
      "halfPprTotal": 109.4,
      "posRank2025": 59,
      "targets": 88,
      "receptions": 58,
      "carries": 2,
      "targetShare": 0.166037735849057,
      "airYardsShare": 0.150456621004566,
      "wopr": 0.354376238476781,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 83,
    "name": "Dak Prescott",
    "team": "DAL",
    "teamName": "Dallas Cowboys",
    "position": "QB",
    "yahooAvg": 84.7,
    "yahooAnalysts": {
      "Boone": 91,
      "Smyth": 86,
      "Harmon": 95,
      "Pianowski": 89,
      "Winks": 68,
      "Norris": 79
    },
    "team_context": {
      "winTotal": 8.84,
      "winTotalRank": 17,
      "offRank": 5,
      "offRating": 86.0,
      "olRank": 17,
      "dlRank": 17,
      "defRank": 28,
      "defRating": 73.9,
      "sosFullRank": 20,
      "sosPlayoffRank": 29
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/yvscmqq1qki8zfsemmcd",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 18.46,
      "halfPprTotal": 313.78,
      "posRank2025": 9,
      "targets": 0,
      "receptions": 0,
      "carries": 53,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 84,
    "name": "Chris Godwin Jr.",
    "team": "TB",
    "teamName": "Tampa Bay Buccaneers",
    "position": "WR",
    "yahooAvg": 86.0,
    "yahooAnalysts": {
      "Boone": 74,
      "Smyth": 88,
      "Harmon": 92,
      "Pianowski": 66,
      "Winks": 104,
      "Norris": 92
    },
    "team_context": {
      "winTotal": 8.32,
      "winTotalRank": 19,
      "offRank": 18,
      "offRating": 80.8,
      "olRank": 3,
      "dlRank": 14,
      "defRank": 19,
      "defRating": 78.1,
      "sosFullRank": 21,
      "sosPlayoffRank": 24
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/ilkheljdx4hbjpisulke",
    "lastYear": {
      "type": "skill",
      "games": 9,
      "halfPprPpg": 7.39,
      "halfPprTotal": 66.5,
      "posRank2025": 53,
      "targets": 51,
      "receptions": 33,
      "carries": 0,
      "targetShare": 0.0942698706099815,
      "airYardsShare": 0.0801509769094139,
      "wopr": 0.197510489751562,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 85,
    "name": "Kyle Pitts Sr.",
    "team": "ATL",
    "teamName": "Atlanta Falcons",
    "position": "TE",
    "yahooAvg": 87.0,
    "yahooAnalysts": {
      "Boone": 96,
      "Smyth": 87,
      "Harmon": 83,
      "Pianowski": 90,
      "Winks": 77,
      "Norris": 89
    },
    "team_context": {
      "winTotal": 7.36,
      "winTotalRank": 25,
      "offRank": 21,
      "offRating": 78.2,
      "olRank": 9,
      "dlRank": 31,
      "defRank": 21,
      "defRating": 77.5,
      "sosFullRank": 28,
      "sosPlayoffRank": 2
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/xczipzxvytnmvgznhhb4",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 9.81,
      "halfPprTotal": 166.8,
      "posRank2025": 6,
      "targets": 118,
      "receptions": 88,
      "carries": 0,
      "targetShare": 0.227360308285164,
      "airYardsShare": 0.208393285371703,
      "wopr": 0.486915762187938,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 86,
    "name": "Stefon Diggs",
    "team": "WAS",
    "teamName": "Washington Commanders",
    "position": "WR",
    "yahooAvg": 89.3,
    "yahooAnalysts": {
      "Boone": 70,
      "Smyth": 104,
      "Harmon": 86,
      "Pianowski": 96,
      "Winks": 90,
      "Norris": 90
    },
    "team_context": {
      "winTotal": 7.66,
      "winTotalRank": 22,
      "offRank": 15,
      "offRating": 81.9,
      "olRank": 32,
      "dlRank": 24,
      "defRank": 24,
      "defRating": 75.4,
      "sosFullRank": 16,
      "sosPlayoffRank": 30
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/cemcexmscsarpvwhafln",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 9.87,
      "halfPprTotal": 167.8,
      "posRank2025": 29,
      "targets": 102,
      "receptions": 85,
      "carries": 0,
      "targetShare": 0.211618257261411,
      "airYardsShare": 0.188855160450997,
      "wopr": 0.449625998207814,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 87,
    "name": "Jonathon Brooks",
    "team": "CAR",
    "teamName": "Carolina Panthers",
    "position": "RB",
    "yahooAvg": 89.8,
    "yahooAnalysts": {
      "Boone": 75,
      "Smyth": 90,
      "Harmon": 88,
      "Pianowski": 99,
      "Winks": 92,
      "Norris": 95
    },
    "team_context": {
      "winTotal": 7.01,
      "winTotalRank": 26,
      "offRank": 27,
      "offRating": 73.0,
      "olRank": 26,
      "dlRank": 19,
      "defRank": 27,
      "defRating": 74.3,
      "sosFullRank": 10,
      "sosPlayoffRank": 20
    },
    "image": null,
    "lastYear": {
      "type": "rookie"
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 88,
    "name": "Quentin Johnston",
    "team": "LAC",
    "teamName": "Los Angeles Chargers",
    "position": "WR",
    "yahooAvg": 90.2,
    "yahooAnalysts": {
      "Boone": 97,
      "Smyth": 102,
      "Harmon": 93,
      "Pianowski": 88,
      "Winks": 84,
      "Norris": 77
    },
    "team_context": {
      "winTotal": 9.89,
      "winTotalRank": 8,
      "offRank": 14,
      "offRating": 82.4,
      "olRank": 7,
      "dlRank": 21,
      "defRank": 10,
      "defRating": 82.3,
      "sosFullRank": 9,
      "sosPlayoffRank": 3
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/lyvsrjh4mjb4dqwp6shm",
    "lastYear": {
      "type": "skill",
      "games": 13,
      "halfPprPpg": 11.21,
      "halfPprTotal": 145.7,
      "posRank2025": 18,
      "targets": 84,
      "receptions": 51,
      "carries": 2,
      "targetShare": 0.154411764705882,
      "airYardsShare": 0.217553893532776,
      "wopr": 0.383905372531767,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 89,
    "name": "J.K. Dobbins",
    "team": "DEN",
    "teamName": "Denver Broncos",
    "position": "RB",
    "yahooAvg": 90.5,
    "yahooAnalysts": {
      "Boone": 95,
      "Smyth": 99,
      "Harmon": 84,
      "Pianowski": 81,
      "Winks": 86,
      "Norris": 98
    },
    "team_context": {
      "winTotal": 9.77,
      "winTotalRank": 11,
      "offRank": 16,
      "offRating": 81.2,
      "olRank": 1,
      "dlRank": 4,
      "defRank": 4,
      "defRating": 84.6,
      "sosFullRank": 15,
      "sosPlayoffRank": 19
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/cevotvl3ho5h1mioruyg",
    "lastYear": {
      "type": "skill",
      "games": 10,
      "halfPprPpg": 11.04,
      "halfPprTotal": 110.4,
      "posRank2025": 25,
      "targets": 14,
      "receptions": 11,
      "carries": 153,
      "targetShare": 0.023972602739726,
      "airYardsShare": -0.00668449197860963,
      "wopr": 0.0312797597245623,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 90,
    "name": "Michael Wilson",
    "team": "ARI",
    "teamName": "Arizona Cardinals",
    "position": "WR",
    "yahooAvg": 90.7,
    "yahooAnalysts": {
      "Boone": 92,
      "Smyth": 84,
      "Harmon": 73,
      "Pianowski": 94,
      "Winks": 91,
      "Norris": 110
    },
    "team_context": {
      "winTotal": 4.33,
      "winTotalRank": 32,
      "offRank": 26,
      "offRating": 73.6,
      "olRank": 22,
      "dlRank": 29,
      "defRank": 32,
      "defRating": 72.2,
      "sosFullRank": 3,
      "sosPlayoffRank": 4
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/hm2b9z4zujjmbiyldh8n",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 10.68,
      "halfPprTotal": 181.6,
      "posRank2025": 23,
      "targets": 126,
      "receptions": 78,
      "carries": 0,
      "targetShare": 0.204213938411669,
      "airYardsShare": 0.322317596566524,
      "wopr": 0.531943225214071,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 91,
    "name": "Rico Dowdle",
    "team": "PIT",
    "teamName": "Pittsburgh Steelers",
    "position": "RB",
    "yahooAvg": 91.2,
    "yahooAnalysts": {
      "Boone": 87,
      "Smyth": 78,
      "Harmon": 96,
      "Pianowski": 87,
      "Winks": 102,
      "Norris": 97
    },
    "team_context": {
      "winTotal": 8.28,
      "winTotalRank": 20,
      "offRank": 23,
      "offRating": 77.6,
      "olRank": 14,
      "dlRank": 7,
      "defRank": 9,
      "defRating": 83.4,
      "sosFullRank": 19,
      "sosPlayoffRank": 8
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/mx2bxccuzmdvzbksypws",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 11.58,
      "halfPprTotal": 196.8,
      "posRank2025": 22,
      "targets": 50,
      "receptions": 39,
      "carries": 236,
      "targetShare": 0.104166666666667,
      "airYardsShare": -0.0150724637681159,
      "wopr": 0.145699275362319,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 92,
    "name": "Alec Pierce",
    "team": "IND",
    "teamName": "Indianapolis Colts",
    "position": "WR",
    "yahooAvg": 92.0,
    "yahooAnalysts": {
      "Boone": 80,
      "Smyth": 82,
      "Harmon": 87,
      "Pianowski": 103,
      "Winks": 109,
      "Norris": 91
    },
    "team_context": {
      "winTotal": 7.72,
      "winTotalRank": 21,
      "offRank": 20,
      "offRating": 78.3,
      "olRank": 4,
      "dlRank": 25,
      "defRank": 26,
      "defRating": 74.9,
      "sosFullRank": 28,
      "sosPlayoffRank": 9
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/qcg9t51wgp3hicavmkmy",
    "lastYear": {
      "type": "skill",
      "games": 15,
      "halfPprPpg": 10.65,
      "halfPprTotal": 159.8,
      "posRank2025": 24,
      "targets": 84,
      "receptions": 47,
      "carries": 0,
      "targetShare": 0.158490566037736,
      "airYardsShare": 0.363698630136986,
      "wopr": 0.492324890152494,
      "note": null
    },
    "injury": {
      "status": "Recovering",
      "note": "Recovering from offseason ankle surgery, sidelined for camp; targeting availability for Week 1.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 93,
    "name": "George Kittle",
    "team": "SF",
    "teamName": "San Francisco 49ers",
    "position": "TE",
    "yahooAvg": 94.7,
    "yahooAnalysts": {
      "Boone": 88,
      "Smyth": 95,
      "Harmon": 100,
      "Pianowski": 91,
      "Winks": 119,
      "Norris": 75
    },
    "team_context": {
      "winTotal": 9.83,
      "winTotalRank": 10,
      "offRank": 9,
      "offRating": 85.0,
      "olRank": 10,
      "dlRank": 8,
      "defRank": 12,
      "defRating": 81.9,
      "sosFullRank": 18,
      "sosPlayoffRank": 28
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/vkicdglglkyukgyxtmpx",
    "lastYear": {
      "type": "skill",
      "games": 11,
      "halfPprPpg": 12.09,
      "halfPprTotal": 133.0,
      "posRank2025": 3,
      "targets": 69,
      "receptions": 57,
      "carries": 1,
      "targetShare": 0.125454545454545,
      "airYardsShare": 0.10707635009311,
      "wopr": 0.263135263246995,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 94,
    "name": "Brock Purdy",
    "team": "SF",
    "teamName": "San Francisco 49ers",
    "position": "QB",
    "yahooAvg": 95.7,
    "yahooAnalysts": {
      "Boone": 93,
      "Smyth": 85,
      "Harmon": 105,
      "Pianowski": 101,
      "Winks": 112,
      "Norris": 78
    },
    "team_context": {
      "winTotal": 9.83,
      "winTotalRank": 10,
      "offRank": 9,
      "offRating": 85.0,
      "olRank": 10,
      "dlRank": 8,
      "defRank": 12,
      "defRating": 81.9,
      "sosFullRank": 18,
      "sosPlayoffRank": 28
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/xs2fyj1sqdgwvt9ihbri",
    "lastYear": {
      "type": "skill",
      "games": 9,
      "halfPprPpg": 19.71,
      "halfPprTotal": 177.38,
      "posRank2025": 6,
      "targets": 0,
      "receptions": 0,
      "carries": 33,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 95,
    "name": "Blake Corum",
    "team": "LAR",
    "teamName": "Los Angeles Rams",
    "position": "RB",
    "yahooAvg": 96.8,
    "yahooAnalysts": {
      "Boone": 99,
      "Smyth": 92,
      "Harmon": 89,
      "Pianowski": 92,
      "Winks": 93,
      "Norris": 116
    },
    "team_context": {
      "winTotal": 11.13,
      "winTotalRank": 1,
      "offRank": 3,
      "offRating": 88.0,
      "olRank": 11,
      "dlRank": 3,
      "defRank": 2,
      "defRating": 86.2,
      "sosFullRank": 13,
      "sosPlayoffRank": 7
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/axzqbqjkrbwfzodwwakq",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 6.95,
      "halfPprTotal": 118.2,
      "posRank2025": 46,
      "targets": 14,
      "receptions": 8,
      "carries": 145,
      "targetShare": 0.0240963855421687,
      "airYardsShare": 0.00452243125904486,
      "wopr": 0.0393102801945844,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 96,
    "name": "Jacory Croskey-Merritt",
    "team": "WAS",
    "teamName": "Washington Commanders",
    "position": "RB",
    "yahooAvg": 97.0,
    "yahooAnalysts": {
      "Boone": 84,
      "Smyth": 109,
      "Harmon": 103,
      "Pianowski": 100,
      "Winks": 87,
      "Norris": 99
    },
    "team_context": {
      "winTotal": 7.66,
      "winTotalRank": 22,
      "offRank": 15,
      "offRating": 81.9,
      "olRank": 32,
      "dlRank": 24,
      "defRank": 24,
      "defRating": 75.4,
      "sosFullRank": 16,
      "sosPlayoffRank": 30
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/qew4qhlj4yuf50voko61",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 7.99,
      "halfPprTotal": 135.8,
      "posRank2025": 39,
      "targets": 13,
      "receptions": 9,
      "carries": 175,
      "targetShare": 0.0300925925925926,
      "airYardsShare": -0.00475237618809405,
      "wopr": 0.0418122255572231,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 97,
    "name": "Michael Pittman Jr.",
    "team": "PIT",
    "teamName": "Pittsburgh Steelers",
    "position": "WR",
    "yahooAvg": 98.2,
    "yahooAnalysts": {
      "Boone": 112,
      "Smyth": 114,
      "Harmon": 91,
      "Pianowski": 74,
      "Winks": 105,
      "Norris": 93
    },
    "team_context": {
      "winTotal": 8.28,
      "winTotalRank": 20,
      "offRank": 23,
      "offRating": 77.6,
      "olRank": 14,
      "dlRank": 7,
      "defRank": 9,
      "defRating": 83.4,
      "sosFullRank": 19,
      "sosPlayoffRank": 8
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/q1ythn05kwcmdr4mwzll",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 9.55,
      "halfPprTotal": 162.4,
      "posRank2025": 34,
      "targets": 111,
      "receptions": 80,
      "carries": 0,
      "targetShare": 0.209433962264151,
      "airYardsShare": 0.207077625570776,
      "wopr": 0.45910528129577,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 98,
    "name": "Jordan Addison",
    "team": "MIN",
    "teamName": "Minnesota Vikings",
    "position": "WR",
    "yahooAvg": 98.7,
    "yahooAnalysts": {
      "Boone": 105,
      "Smyth": 116,
      "Harmon": 101,
      "Pianowski": 97,
      "Winks": 88,
      "Norris": 85
    },
    "team_context": {
      "winTotal": 8.41,
      "winTotalRank": 18,
      "offRank": 24,
      "offRating": 76.6,
      "olRank": 12,
      "dlRank": 20,
      "defRank": 17,
      "defRating": 80.2,
      "sosFullRank": 11,
      "sosPlayoffRank": 1
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/mi4lzk9gvjrvo6rwdf1e",
    "lastYear": {
      "type": "skill",
      "games": 14,
      "halfPprPpg": 8.15,
      "halfPprTotal": 114.1,
      "posRank2025": 48,
      "targets": 79,
      "receptions": 42,
      "carries": 2,
      "targetShare": 0.168803418803419,
      "airYardsShare": 0.288261911099281,
      "wopr": 0.454988465974625,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 99,
    "name": "Bo Nix",
    "team": "DEN",
    "teamName": "Denver Broncos",
    "position": "QB",
    "yahooAvg": 99.5,
    "yahooAnalysts": {
      "Boone": 106,
      "Smyth": 96,
      "Harmon": 99,
      "Pianowski": 106,
      "Winks": 96,
      "Norris": 94
    },
    "team_context": {
      "winTotal": 9.77,
      "winTotalRank": 11,
      "offRank": 16,
      "offRating": 81.2,
      "olRank": 1,
      "dlRank": 4,
      "defRank": 4,
      "defRating": 84.6,
      "sosFullRank": 15,
      "sosPlayoffRank": 19
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/zvo9xatffmqn9lnukpgk",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 17.93,
      "halfPprTotal": 304.84,
      "posRank2025": 11,
      "targets": 1,
      "receptions": 0,
      "carries": 83,
      "targetShare": 0.00171232876712329,
      "airYardsShare": 0.000445632798573975,
      "wopr": 0.00288043610968671,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 100,
    "name": "Jaxson Dart",
    "team": "NYG",
    "teamName": "New York Giants",
    "position": "QB",
    "yahooAvg": 100.2,
    "yahooAnalysts": {
      "Boone": 102,
      "Smyth": 80,
      "Harmon": 94,
      "Pianowski": 109,
      "Winks": 111,
      "Norris": 105
    },
    "team_context": {
      "winTotal": 7.36,
      "winTotalRank": 24,
      "offRank": 25,
      "offRating": 74.7,
      "olRank": 23,
      "dlRank": 18,
      "defRank": 23,
      "defRating": 76.2,
      "sosFullRank": 17,
      "sosPlayoffRank": 21
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/n6uymxssgiicjmxkzxoc",
    "lastYear": {
      "type": "skill",
      "games": 14,
      "halfPprPpg": 17.26,
      "halfPprTotal": 241.58,
      "posRank2025": 14,
      "targets": 0,
      "receptions": 0,
      "carries": 86,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 101,
    "name": "Courtland Sutton",
    "team": "DEN",
    "teamName": "Denver Broncos",
    "position": "WR",
    "yahooAvg": 101.2,
    "yahooAnalysts": {
      "Boone": 111,
      "Smyth": 94,
      "Harmon": 117,
      "Pianowski": 77,
      "Winks": 108,
      "Norris": 100
    },
    "team_context": {
      "winTotal": 9.77,
      "winTotalRank": 11,
      "offRank": 16,
      "offRating": 81.2,
      "olRank": 1,
      "dlRank": 4,
      "defRank": 4,
      "defRating": 84.6,
      "sosFullRank": 15,
      "sosPlayoffRank": 19
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/kqwmqcrlrwmqcvfuguhs",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 10.75,
      "halfPprTotal": 182.7,
      "posRank2025": 21,
      "targets": 124,
      "receptions": 74,
      "carries": 0,
      "targetShare": 0.212328767123288,
      "airYardsShare": 0.343582887700535,
      "wopr": 0.559001172075306,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 102,
    "name": "RJ Harvey",
    "team": "DEN",
    "teamName": "Denver Broncos",
    "position": "RB",
    "yahooAvg": 101.7,
    "yahooAnalysts": {
      "Boone": 101,
      "Smyth": 83,
      "Harmon": 122,
      "Pianowski": 108,
      "Winks": 100,
      "Norris": 96
    },
    "team_context": {
      "winTotal": 9.77,
      "winTotalRank": 11,
      "offRank": 16,
      "offRating": 81.2,
      "olRank": 1,
      "dlRank": 4,
      "defRank": 4,
      "defRating": 84.6,
      "sosFullRank": 15,
      "sosPlayoffRank": 19
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/szxmro5enrxlscvv67xg",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 10.77,
      "halfPprTotal": 183.1,
      "posRank2025": 27,
      "targets": 58,
      "receptions": 47,
      "carries": 146,
      "targetShare": 0.0993150684931507,
      "airYardsShare": 0.00623885918003565,
      "wopr": 0.153339804165751,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 103,
    "name": "Makai Lemon",
    "team": "PHI",
    "teamName": "Philadelphia Eagles",
    "position": "WR",
    "yahooAvg": 101.7,
    "yahooAnalysts": {
      "Boone": 83,
      "Smyth": 100,
      "Harmon": 116,
      "Pianowski": 120,
      "Winks": 89,
      "Norris": 102
    },
    "team_context": {
      "winTotal": 9.99,
      "winTotalRank": 6,
      "offRank": 11,
      "offRating": 84.0,
      "olRank": 2,
      "dlRank": 2,
      "defRank": 5,
      "defRating": 84.4,
      "sosFullRank": 23,
      "sosPlayoffRank": 26
    },
    "image": null,
    "lastYear": {
      "type": "rookie"
    },
    "injury": {
      "status": "Minor",
      "note": "Hamstring issue early in camp, missed multiple practices.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 104,
    "name": "Jayden Reed",
    "team": "GB",
    "teamName": "Green Bay Packers",
    "position": "WR",
    "yahooAvg": 102.3,
    "yahooAnalysts": {
      "Boone": 110,
      "Smyth": 117,
      "Harmon": 85,
      "Pianowski": 93,
      "Winks": 106,
      "Norris": 103
    },
    "team_context": {
      "winTotal": 9.92,
      "winTotalRank": 7,
      "offRank": 6,
      "offRating": 86.0,
      "olRank": 28,
      "dlRank": 13,
      "defRank": 18,
      "defRating": 78.5,
      "sosFullRank": 3,
      "sosPlayoffRank": 16
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/uhb95fij1uo92ymqxpmg",
    "lastYear": {
      "type": "skill",
      "games": 5,
      "halfPprPpg": 7.8,
      "halfPprTotal": 39.0,
      "posRank2025": 51,
      "targets": 22,
      "receptions": 19,
      "carries": 3,
      "targetShare": 0.0478260869565217,
      "airYardsShare": 0.04179313565258,
      "wopr": 0.100994325391589,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 105,
    "name": "Kyle Monangai",
    "team": "CHI",
    "teamName": "Chicago Bears",
    "position": "RB",
    "yahooAvg": 102.8,
    "yahooAnalysts": {
      "Boone": 100,
      "Smyth": 93,
      "Harmon": 97,
      "Pianowski": 121,
      "Winks": 94,
      "Norris": 112
    },
    "team_context": {
      "winTotal": 9.13,
      "winTotalRank": 16,
      "offRank": 7,
      "offRating": 85.8,
      "olRank": 5,
      "dlRank": 30,
      "defRank": 14,
      "defRating": 81.2,
      "sosFullRank": 1,
      "sosPlayoffRank": 25
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/bkkk3uuouhcobydqawro",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 8.1,
      "halfPprTotal": 137.7,
      "posRank2025": 37,
      "targets": 30,
      "receptions": 18,
      "carries": 169,
      "targetShare": 0.056390977443609,
      "airYardsShare": 0.00040453074433657,
      "wopr": 0.0848696376864491,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 106,
    "name": "Jordan Mason",
    "team": "MIN",
    "teamName": "Minnesota Vikings",
    "position": "RB",
    "yahooAvg": 102.8,
    "yahooAnalysts": {
      "Boone": 104,
      "Smyth": 98,
      "Harmon": 102,
      "Pianowski": 98,
      "Winks": 101,
      "Norris": 114
    },
    "team_context": {
      "winTotal": 8.41,
      "winTotalRank": 18,
      "offRank": 24,
      "offRating": 76.6,
      "olRank": 12,
      "dlRank": 20,
      "defRank": 17,
      "defRating": 80.2,
      "sosFullRank": 11,
      "sosPlayoffRank": 1
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/qeeucinnxl8mpzaw23hc",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 7.62,
      "halfPprTotal": 121.9,
      "posRank2025": 41,
      "targets": 16,
      "receptions": 14,
      "carries": 159,
      "targetShare": 0.0341880341880342,
      "airYardsShare": -0.013840830449827,
      "wopr": 0.0415934699671724,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 107,
    "name": "Matthew Golden",
    "team": "GB",
    "teamName": "Green Bay Packers",
    "position": "WR",
    "yahooAvg": 105.2,
    "yahooAnalysts": {
      "Boone": 109,
      "Smyth": 124,
      "Harmon": 119,
      "Pianowski": 112,
      "Winks": 80,
      "Norris": 87
    },
    "team_context": {
      "winTotal": 9.92,
      "winTotalRank": 7,
      "offRank": 6,
      "offRating": 86.0,
      "olRank": 28,
      "dlRank": 13,
      "defRank": 18,
      "defRating": 78.5,
      "sosFullRank": 3,
      "sosPlayoffRank": 16
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/dbjki6b0swksr7mk17wk",
    "lastYear": {
      "type": "skill",
      "games": 14,
      "halfPprPpg": 3.96,
      "halfPprTotal": 55.5,
      "posRank2025": 104,
      "targets": 44,
      "receptions": 29,
      "carries": 10,
      "targetShare": 0.0956521739130435,
      "airYardsShare": 0.128881625029185,
      "wopr": 0.233695398389995,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 108,
    "name": "Dalton Kincaid",
    "team": "BUF",
    "teamName": "Buffalo Bills",
    "position": "TE",
    "yahooAvg": 108.7,
    "yahooAnalysts": {
      "Boone": 103,
      "Smyth": 108,
      "Harmon": 108,
      "Pianowski": 122,
      "Winks": 103,
      "Norris": 108
    },
    "team_context": {
      "winTotal": 10.82,
      "winTotalRank": 3,
      "offRank": 1,
      "offRating": 90.5,
      "olRank": 6,
      "dlRank": 23,
      "defRank": 13,
      "defRating": 81.3,
      "sosFullRank": 8,
      "sosPlayoffRank": 11
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/z7k857flehljboaixj8m",
    "lastYear": {
      "type": "skill",
      "games": 12,
      "halfPprPpg": 8.88,
      "halfPprTotal": 106.6,
      "posRank2025": 10,
      "targets": 49,
      "receptions": 39,
      "carries": 0,
      "targetShare": 0.102296450939457,
      "airYardsShare": 0.128666297731046,
      "wopr": 0.243511084820918,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 109,
    "name": "Kyler Murray",
    "team": "MIN",
    "teamName": "Minnesota Vikings",
    "position": "QB",
    "yahooAvg": 110.5,
    "yahooAnalysts": {
      "Boone": 117,
      "Smyth": 106,
      "Harmon": 109,
      "Pianowski": 126,
      "Winks": 98,
      "Norris": 107
    },
    "team_context": {
      "winTotal": 8.41,
      "winTotalRank": 18,
      "offRank": 24,
      "offRating": 76.6,
      "olRank": 12,
      "dlRank": 20,
      "defRank": 17,
      "defRating": 80.2,
      "sosFullRank": 11,
      "sosPlayoffRank": 1
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/btfruyf33adgnjzpcuen",
    "lastYear": {
      "type": "skill",
      "games": 5,
      "halfPprPpg": 15.56,
      "halfPprTotal": 77.78,
      "posRank2025": 22,
      "targets": 0,
      "receptions": 0,
      "carries": 29,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 110,
    "name": "Rachaad White",
    "team": "WAS",
    "teamName": "Washington Commanders",
    "position": "RB",
    "yahooAvg": 111.3,
    "yahooAnalysts": {
      "Boone": 118,
      "Smyth": 112,
      "Harmon": 114,
      "Pianowski": 114,
      "Winks": 95,
      "Norris": 115
    },
    "team_context": {
      "winTotal": 7.66,
      "winTotalRank": 22,
      "offRank": 15,
      "offRating": 81.9,
      "olRank": 32,
      "dlRank": 24,
      "defRank": 24,
      "defRating": 75.4,
      "sosFullRank": 16,
      "sosPlayoffRank": 30
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/wtdhs50gcl2p6vngsnre",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 7.24,
      "halfPprTotal": 123.0,
      "posRank2025": 44,
      "targets": 45,
      "receptions": 40,
      "carries": 132,
      "targetShare": 0.0831792975970425,
      "airYardsShare": -0.0226465364120782,
      "wopr": 0.108916370907109,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 111,
    "name": "Matthew Stafford",
    "team": "LAR",
    "teamName": "Los Angeles Rams",
    "position": "QB",
    "yahooAvg": 113.8,
    "yahooAnalysts": {
      "Boone": 147,
      "Smyth": 105,
      "Harmon": 110,
      "Pianowski": 116,
      "Winks": 99,
      "Norris": 106
    },
    "team_context": {
      "winTotal": 11.13,
      "winTotalRank": 1,
      "offRank": 3,
      "offRating": 88.0,
      "olRank": 11,
      "dlRank": 3,
      "defRank": 2,
      "defRating": 86.2,
      "sosFullRank": 13,
      "sosPlayoffRank": 7
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/jwpkjfrkzufdyh8u1mg7",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 20.61,
      "halfPprTotal": 350.38,
      "posRank2025": 3,
      "targets": 0,
      "receptions": 0,
      "carries": 29,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 112,
    "name": "Patrick Mahomes II",
    "team": "KC",
    "teamName": "Kansas City Chiefs",
    "position": "QB",
    "yahooAvg": 114.8,
    "yahooAnalysts": {
      "Boone": 128,
      "Smyth": 97,
      "Harmon": 113,
      "Pianowski": 119,
      "Winks": 128,
      "Norris": 104
    },
    "team_context": {
      "winTotal": 9.7,
      "winTotalRank": 13,
      "offRank": 13,
      "offRating": 83.2,
      "olRank": 8,
      "dlRank": 12,
      "defRank": 8,
      "defRating": 83.8,
      "sosFullRank": 5,
      "sosPlayoffRank": 12
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/wdckwtob1lybvkmxnf7p",
    "lastYear": {
      "type": "skill",
      "games": 14,
      "halfPprPpg": 20.37,
      "halfPprTotal": 285.18,
      "posRank2025": 4,
      "targets": 1,
      "receptions": 1,
      "carries": 64,
      "targetShare": 0.00182149362477231,
      "airYardsShare": -0.00176483564968012,
      "wopr": 0.00149685548238238,
      "note": null
    },
    "injury": {
      "status": "Recovering",
      "note": "Working back from a knee injury; reportedly feels great and is targeting a Week 1 return.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 113,
    "name": "Jalen Coker",
    "team": "CAR",
    "teamName": "Carolina Panthers",
    "position": "WR",
    "yahooAvg": 115.8,
    "yahooAnalysts": {
      "Boone": 107,
      "Smyth": 146,
      "Harmon": 98,
      "Pianowski": 107,
      "Winks": 126,
      "Norris": 111
    },
    "team_context": {
      "winTotal": 7.01,
      "winTotalRank": 26,
      "offRank": 27,
      "offRating": 73.0,
      "olRank": 26,
      "dlRank": 19,
      "defRank": 27,
      "defRating": 74.3,
      "sosFullRank": 10,
      "sosPlayoffRank": 20
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/yynz8rxen6tsvhojggiv",
    "lastYear": {
      "type": "skill",
      "games": 11,
      "halfPprPpg": 6.72,
      "halfPprTotal": 73.9,
      "posRank2025": 60,
      "targets": 43,
      "receptions": 33,
      "carries": 0,
      "targetShare": 0.0895833333333333,
      "airYardsShare": 0.126086956521739,
      "wopr": 0.222635869565217,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 114,
    "name": "Chris Rodriguez Jr.",
    "team": "JAC",
    "teamName": "Jacksonville Jaguars",
    "position": "RB",
    "yahooAvg": 116.2,
    "yahooAnalysts": {
      "Boone": 124,
      "Smyth": 121,
      "Harmon": 104,
      "Pianowski": 117,
      "Winks": 114,
      "Norris": 117
    },
    "team_context": {
      "winTotal": 9.44,
      "winTotalRank": 14,
      "offRank": 17,
      "offRating": 80.8,
      "olRank": 30,
      "dlRank": 15,
      "defRank": 11,
      "defRating": 82.0,
      "sosFullRank": 22,
      "sosPlayoffRank": 6
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/pknd5uajvpvfd8c744im",
    "lastYear": {
      "type": "skill",
      "games": 12,
      "halfPprPpg": 7.54,
      "halfPprTotal": 90.5,
      "posRank2025": 42,
      "targets": 4,
      "receptions": 3,
      "carries": 112,
      "targetShare": 0.00925925925925926,
      "airYardsShare": 0.00400200100050025,
      "wopr": 0.0166902895892391,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 115,
    "name": "Kenny Gainwell",
    "team": "TB",
    "teamName": "Tampa Bay Buccaneers",
    "position": "RB",
    "yahooAvg": 118.3,
    "yahooAnalysts": {
      "Boone": 94,
      "Smyth": 113,
      "Harmon": 121,
      "Pianowski": 129,
      "Winks": 140,
      "Norris": 113
    },
    "team_context": {
      "winTotal": 8.32,
      "winTotalRank": 19,
      "offRank": 18,
      "offRating": 80.8,
      "olRank": 3,
      "dlRank": 14,
      "defRank": 19,
      "defRating": 78.1,
      "sosFullRank": 21,
      "sosPlayoffRank": 24
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/eo62l8ec8e3lzt86ihth",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 10.87,
      "halfPprTotal": 184.8,
      "posRank2025": 26,
      "targets": 85,
      "receptions": 73,
      "carries": 114,
      "targetShare": 0.162835249042146,
      "airYardsShare": -0.00518292682926829,
      "wopr": 0.240624824782731,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 116,
    "name": "Travis Kelce",
    "team": "KC",
    "teamName": "Kansas City Chiefs",
    "position": "TE",
    "yahooAvg": 119.0,
    "yahooAnalysts": {
      "Boone": 119,
      "Smyth": 132,
      "Harmon": 107,
      "Pianowski": 102,
      "Winks": 132,
      "Norris": 122
    },
    "team_context": {
      "winTotal": 9.7,
      "winTotalRank": 13,
      "offRank": 13,
      "offRating": 83.2,
      "olRank": 8,
      "dlRank": 12,
      "defRank": 8,
      "defRating": 83.8,
      "sosFullRank": 5,
      "sosPlayoffRank": 12
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/dpxovcfku6ud2aohgf6a",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 9.13,
      "halfPprTotal": 155.2,
      "posRank2025": 9,
      "targets": 108,
      "receptions": 76,
      "carries": 1,
      "targetShare": 0.19672131147541,
      "airYardsShare": 0.162144275314361,
      "wopr": 0.408582959933168,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 117,
    "name": "Jared Goff",
    "team": "DET",
    "teamName": "Detroit Lions",
    "position": "QB",
    "yahooAvg": 119.2,
    "yahooAnalysts": {
      "Boone": 148,
      "Smyth": 107,
      "Harmon": 106,
      "Pianowski": 113,
      "Winks": 120,
      "Norris": 121
    },
    "team_context": {
      "winTotal": 10.61,
      "winTotalRank": 5,
      "offRank": 2,
      "offRating": 88.5,
      "olRank": 19,
      "dlRank": 9,
      "defRank": 16,
      "defRating": 80.5,
      "sosFullRank": 27,
      "sosPlayoffRank": 23
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/kaicbot8qhzrvddilbtp",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 17.47,
      "halfPprTotal": 297.06,
      "posRank2025": 12,
      "targets": 0,
      "receptions": 0,
      "carries": 19,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 118,
    "name": "Dallas Goedert",
    "team": "PHI",
    "teamName": "Philadelphia Eagles",
    "position": "TE",
    "yahooAvg": 120.5,
    "yahooAnalysts": {
      "Boone": 122,
      "Smyth": 111,
      "Harmon": 125,
      "Pianowski": 124,
      "Winks": 117,
      "Norris": 124
    },
    "team_context": {
      "winTotal": 9.99,
      "winTotalRank": 6,
      "offRank": 11,
      "offRating": 84.0,
      "olRank": 2,
      "dlRank": 2,
      "defRank": 5,
      "defRating": 84.4,
      "sosFullRank": 23,
      "sosPlayoffRank": 26
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/bafepstxu7vvxb9v5vua",
    "lastYear": {
      "type": "skill",
      "games": 15,
      "halfPprPpg": 10.34,
      "halfPprTotal": 155.1,
      "posRank2025": 5,
      "targets": 82,
      "receptions": 60,
      "carries": 0,
      "targetShare": 0.176724137931034,
      "airYardsShare": 0.130046843631497,
      "wopr": 0.356118997438599,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 119,
    "name": "Jayden Higgins",
    "team": "HOU",
    "teamName": "Houston Texans",
    "position": "WR",
    "yahooAvg": 121.2,
    "yahooAnalysts": {
      "Boone": 114,
      "Smyth": 144,
      "Harmon": 111,
      "Pianowski": 110,
      "Winks": 123,
      "Norris": 125
    },
    "team_context": {
      "winTotal": 9.85,
      "winTotalRank": 9,
      "offRank": 19,
      "offRating": 79.1,
      "olRank": 27,
      "dlRank": 1,
      "defRank": 3,
      "defRating": 85.8,
      "sosFullRank": 26,
      "sosPlayoffRank": 32
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/s3zuo0ysm9ncxr9o4420",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 6.41,
      "halfPprTotal": 109.0,
      "posRank2025": 62,
      "targets": 68,
      "receptions": 41,
      "carries": 0,
      "targetShare": 0.122965641952984,
      "airYardsShare": 0.17607555089192,
      "wopr": 0.30770134855382,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 120,
    "name": "Isaiah Likely",
    "team": "NYG",
    "teamName": "New York Giants",
    "position": "TE",
    "yahooAvg": 121.2,
    "yahooAnalysts": {
      "Boone": 120,
      "Smyth": 122,
      "Harmon": 120,
      "Pianowski": 111,
      "Winks": 118,
      "Norris": 136
    },
    "team_context": {
      "winTotal": 7.36,
      "winTotalRank": 24,
      "offRank": 25,
      "offRating": 74.7,
      "olRank": 23,
      "dlRank": 18,
      "defRank": 23,
      "defRating": 76.2,
      "sosFullRank": 17,
      "sosPlayoffRank": 21
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/b1pahldt9ixp9lssxi2d",
    "lastYear": {
      "type": "skill",
      "games": 12,
      "halfPprPpg": 4.02,
      "halfPprTotal": 48.2,
      "posRank2025": 42,
      "targets": 36,
      "receptions": 27,
      "carries": 0,
      "targetShare": 0.0884520884520885,
      "airYardsShare": 0.0838690824079486,
      "wopr": 0.191386490363697,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 121,
    "name": "Romeo Doubs",
    "team": "NE",
    "teamName": "New England Patriots",
    "position": "WR",
    "yahooAvg": 122.0,
    "yahooAnalysts": {
      "Boone": 138,
      "Smyth": 118,
      "Harmon": 112,
      "Pianowski": 115,
      "Winks": 110,
      "Norris": 139
    },
    "team_context": {
      "winTotal": 9.77,
      "winTotalRank": 12,
      "offRank": 12,
      "offRating": 83.8,
      "olRank": 13,
      "dlRank": 11,
      "defRank": 7,
      "defRating": 83.8,
      "sosFullRank": 6,
      "sosPlayoffRank": 17
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/yxvzijmgwyyigljxfmyb",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 8.62,
      "halfPprTotal": 137.9,
      "posRank2025": 43,
      "targets": 85,
      "receptions": 55,
      "carries": 0,
      "targetShare": 0.184782608695652,
      "airYardsShare": 0.253327107167873,
      "wopr": 0.454502888060989,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 122,
    "name": "Jakobi Meyers",
    "team": "JAC",
    "teamName": "Jacksonville Jaguars",
    "position": "WR",
    "yahooAvg": 122.5,
    "yahooAnalysts": {
      "Boone": 116,
      "Smyth": 123,
      "Harmon": 131,
      "Pianowski": 104,
      "Winks": 152,
      "Norris": 109
    },
    "team_context": {
      "winTotal": 9.44,
      "winTotalRank": 14,
      "offRank": 17,
      "offRating": 80.8,
      "olRank": 30,
      "dlRank": 15,
      "defRank": 11,
      "defRating": 82.0,
      "sosFullRank": 22,
      "sosPlayoffRank": 6
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/zrs4ij8mvw7wr1uujwew",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 8.64,
      "halfPprTotal": 138.3,
      "posRank2025": 42,
      "targets": 110,
      "receptions": 75,
      "carries": 5,
      "targetShare": 0.222672064777328,
      "airYardsShare": 0.314214463840399,
      "wopr": 0.553958221854271,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 123,
    "name": "KC Concepcion",
    "team": "CLE",
    "teamName": "Cleveland Browns",
    "position": "WR",
    "yahooAvg": 122.7,
    "yahooAnalysts": {
      "Boone": 113,
      "Smyth": 138,
      "Harmon": 118,
      "Pianowski": 142,
      "Winks": 124,
      "Norris": 101
    },
    "team_context": {
      "winTotal": 6.07,
      "winTotalRank": 28,
      "offRank": 30,
      "offRating": 69.4,
      "olRank": 31,
      "dlRank": 6,
      "defRank": 6,
      "defRating": 84.2,
      "sosFullRank": 32,
      "sosPlayoffRank": 15
    },
    "image": null,
    "lastYear": {
      "type": "rookie"
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 124,
    "name": "De'Zhaun Stribling",
    "team": "SF",
    "teamName": "San Francisco 49ers",
    "position": "WR",
    "yahooAvg": 125.3,
    "yahooAnalysts": {
      "Boone": 108,
      "Smyth": 128,
      "Harmon": 137,
      "Pianowski": 134,
      "Winks": 127,
      "Norris": 118
    },
    "team_context": {
      "winTotal": 9.83,
      "winTotalRank": 10,
      "offRank": 9,
      "offRating": 85.0,
      "olRank": 10,
      "dlRank": 8,
      "defRank": 12,
      "defRating": 81.9,
      "sosFullRank": 18,
      "sosPlayoffRank": 28
    },
    "image": null,
    "lastYear": {
      "type": "rookie"
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 125,
    "name": "Wan'Dale Robinson",
    "team": "TEN",
    "teamName": "Tennessee Titans",
    "position": "WR",
    "yahooAvg": 126.2,
    "yahooAnalysts": {
      "Boone": 98,
      "Smyth": 162,
      "Harmon": 138,
      "Pianowski": 95,
      "Winks": 138,
      "Norris": 126
    },
    "team_context": {
      "winTotal": 6.37,
      "winTotalRank": 27,
      "offRank": 31,
      "offRating": 68.8,
      "olRank": 29,
      "dlRank": 22,
      "defRank": 31,
      "defRating": 72.3,
      "sosFullRank": 25,
      "sosPlayoffRank": 13
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/yzcvyhmilvxedfjfjglc",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 10.74,
      "halfPprTotal": 171.9,
      "posRank2025": 22,
      "targets": 140,
      "receptions": 92,
      "carries": 3,
      "targetShare": 0.278330019880716,
      "airYardsShare": 0.265369997764364,
      "wopr": 0.603254028256128,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 126,
    "name": "Mark Andrews",
    "team": "BAL",
    "teamName": "Baltimore Ravens",
    "position": "TE",
    "yahooAvg": 126.5,
    "yahooAnalysts": {
      "Boone": 132,
      "Smyth": 115,
      "Harmon": 124,
      "Pianowski": 132,
      "Winks": 133,
      "Norris": 123
    },
    "team_context": {
      "winTotal": 10.8,
      "winTotalRank": 4,
      "offRank": 8,
      "offRating": 85.4,
      "olRank": 24,
      "dlRank": 10,
      "defRank": 15,
      "defRating": 80.5,
      "sosFullRank": 24,
      "sosPlayoffRank": 22
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/u4xzz7tclch0tpzm9hhz",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 6.29,
      "halfPprTotal": 107.0,
      "posRank2025": 26,
      "targets": 70,
      "receptions": 48,
      "carries": 10,
      "targetShare": 0.171990171990172,
      "airYardsShare": 0.148451198129749,
      "wopr": 0.361901096676082,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 127,
    "name": "Xavier Worthy",
    "team": "KC",
    "teamName": "Kansas City Chiefs",
    "position": "WR",
    "yahooAvg": 128.3,
    "yahooAnalysts": {
      "Boone": 150,
      "Smyth": 136,
      "Harmon": 134,
      "Pianowski": 105,
      "Winks": 107,
      "Norris": 138
    },
    "team_context": {
      "winTotal": 9.7,
      "winTotalRank": 13,
      "offRank": 13,
      "offRating": 83.2,
      "olRank": 8,
      "dlRank": 12,
      "defRank": 8,
      "defRating": 83.8,
      "sosFullRank": 5,
      "sosPlayoffRank": 12
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/u6fmnffwteccoxn3uguq",
    "lastYear": {
      "type": "skill",
      "games": 14,
      "halfPprPpg": 6.35,
      "halfPprTotal": 88.9,
      "posRank2025": 63,
      "targets": 73,
      "receptions": 42,
      "carries": 11,
      "targetShare": 0.132969034608379,
      "airYardsShare": 0.208250606662255,
      "wopr": 0.345228976576147,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 128,
    "name": "Aaron Jones Sr.",
    "team": "MIN",
    "teamName": "Minnesota Vikings",
    "position": "RB",
    "yahooAvg": 129.3,
    "yahooAnalysts": {
      "Boone": 123,
      "Smyth": 126,
      "Harmon": 128,
      "Pianowski": 130,
      "Winks": 141,
      "Norris": 128
    },
    "team_context": {
      "winTotal": 8.41,
      "winTotalRank": 18,
      "offRank": 24,
      "offRating": 76.6,
      "olRank": 12,
      "dlRank": 20,
      "defRank": 17,
      "defRating": 80.2,
      "sosFullRank": 11,
      "sosPlayoffRank": 1
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/bktkfvgfwujkdbzkcfim",
    "lastYear": {
      "type": "skill",
      "games": 12,
      "halfPprPpg": 8.72,
      "halfPprTotal": 104.7,
      "posRank2025": 33,
      "targets": 41,
      "receptions": 28,
      "carries": 132,
      "targetShare": 0.0876068376068376,
      "airYardsShare": -0.00665424540857067,
      "wopr": 0.126752284624257,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 129,
    "name": "Keaton Mitchell",
    "team": "LAC",
    "teamName": "Los Angeles Chargers",
    "position": "RB",
    "yahooAvg": 131.0,
    "yahooAnalysts": {
      "Boone": 129,
      "Smyth": 127,
      "Harmon": 150,
      "Pianowski": 135,
      "Winks": 115,
      "Norris": 130
    },
    "team_context": {
      "winTotal": 9.89,
      "winTotalRank": 8,
      "offRank": 14,
      "offRating": 82.4,
      "olRank": 7,
      "dlRank": 21,
      "defRank": 10,
      "defRating": 82.3,
      "sosFullRank": 9,
      "sosPlayoffRank": 3
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/ztciwwpbyaffmckwrzdk",
    "lastYear": {
      "type": "skill",
      "games": 13,
      "halfPprPpg": 3.92,
      "halfPprTotal": 50.9,
      "posRank2025": 72,
      "targets": 12,
      "receptions": 9,
      "carries": 59,
      "targetShare": 0.0294840294840295,
      "airYardsShare": -0.00818234950321449,
      "wopr": 0.0384983995737941,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 130,
    "name": "Malik Willis",
    "team": "MIA",
    "teamName": "Miami Dolphins",
    "position": "QB",
    "yahooAvg": 131.2,
    "yahooAnalysts": {
      "Boone": 149,
      "Smyth": 110,
      "Harmon": 123,
      "Pianowski": 139,
      "Winks": 135,
      "Norris": 131
    },
    "team_context": {
      "winTotal": 4.35,
      "winTotalRank": 31,
      "offRank": 22,
      "offRating": 78.0,
      "olRank": 25,
      "dlRank": 32,
      "defRank": 30,
      "defRating": 72.5,
      "sosFullRank": 2,
      "sosPlayoffRank": 27
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/txvgdbwbryzyyqq6gfet",
    "lastYear": {
      "type": "skill",
      "games": 4,
      "halfPprPpg": 12.79,
      "halfPprTotal": 51.18,
      "posRank2025": 30,
      "targets": 0,
      "receptions": 0,
      "carries": 22,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 131,
    "name": "Jordan Love",
    "team": "GB",
    "teamName": "Green Bay Packers",
    "position": "QB",
    "yahooAvg": 133.8,
    "yahooAnalysts": {
      "Boone": 173,
      "Smyth": 129,
      "Harmon": 135,
      "Pianowski": 125,
      "Winks": 121,
      "Norris": 120
    },
    "team_context": {
      "winTotal": 9.92,
      "winTotalRank": 7,
      "offRank": 6,
      "offRating": 86.0,
      "olRank": 28,
      "dlRank": 13,
      "defRank": 18,
      "defRating": 78.5,
      "sosFullRank": 3,
      "sosPlayoffRank": 16
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/thz8stjkbjwddxqnozi5",
    "lastYear": {
      "type": "skill",
      "games": 15,
      "halfPprPpg": 15.68,
      "halfPprTotal": 235.14,
      "posRank2025": 21,
      "targets": 0,
      "receptions": 0,
      "carries": 47,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 132,
    "name": "Tyrone Tracy Jr.",
    "team": "NYG",
    "teamName": "New York Giants",
    "position": "RB",
    "yahooAvg": 134.8,
    "yahooAnalysts": {
      "Boone": 130,
      "Smyth": 142,
      "Harmon": 126,
      "Pianowski": 131,
      "Winks": 151,
      "Norris": 129
    },
    "team_context": {
      "winTotal": 7.36,
      "winTotalRank": 24,
      "offRank": 25,
      "offRating": 74.7,
      "olRank": 23,
      "dlRank": 18,
      "defRank": 23,
      "defRating": 76.2,
      "sosFullRank": 17,
      "sosPlayoffRank": 21
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/b9nje50lohbprf06xoom",
    "lastYear": {
      "type": "skill",
      "games": 15,
      "halfPprPpg": 9.52,
      "halfPprTotal": 142.8,
      "posRank2025": 31,
      "targets": 48,
      "receptions": 36,
      "carries": 176,
      "targetShare": 0.0954274353876739,
      "airYardsShare": 0.00424770847306059,
      "wopr": 0.146114549012653,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 133,
    "name": "Baker Mayfield",
    "team": "TB",
    "teamName": "Tampa Bay Buccaneers",
    "position": "QB",
    "yahooAvg": 135.0,
    "yahooAnalysts": {
      "Boone": 172,
      "Smyth": 125,
      "Harmon": 127,
      "Pianowski": 138,
      "Winks": 129,
      "Norris": 119
    },
    "team_context": {
      "winTotal": 8.32,
      "winTotalRank": 19,
      "offRank": 18,
      "offRating": 80.8,
      "olRank": 3,
      "dlRank": 14,
      "defRank": 19,
      "defRating": 78.1,
      "sosFullRank": 21,
      "sosPlayoffRank": 24
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/gjb8e69jtt1ffqf1afue",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 16.0,
      "halfPprTotal": 271.92,
      "posRank2025": 19,
      "targets": 0,
      "receptions": 0,
      "carries": 55,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 134,
    "name": "Rashid Shaheed",
    "team": "SEA",
    "teamName": "Seattle Seahawks",
    "position": "WR",
    "yahooAvg": 136.0,
    "yahooAnalysts": {
      "Boone": 121,
      "Smyth": 161,
      "Harmon": 148,
      "Pianowski": 123,
      "Winks": 136,
      "Norris": 127
    },
    "team_context": {
      "winTotal": 10.96,
      "winTotalRank": 2,
      "offRank": 4,
      "offRating": 86.5,
      "olRank": 15,
      "dlRank": 5,
      "defRank": 1,
      "defRating": 89.6,
      "sosFullRank": 14,
      "sosPlayoffRank": 31
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/ku2naisfbxmzgagxojnm",
    "lastYear": {
      "type": "skill",
      "games": 18,
      "halfPprPpg": 7.06,
      "halfPprTotal": 127.1,
      "posRank2025": 56,
      "targets": 92,
      "receptions": 59,
      "carries": 9,
      "targetShare": 0.16283185840708,
      "airYardsShare": 0.219970754125757,
      "wopr": 0.39822731549865,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 135,
    "name": "Tyler Shough",
    "team": "NO",
    "teamName": "New Orleans Saints",
    "position": "QB",
    "yahooAvg": 137.3,
    "yahooAnalysts": {
      "Boone": 146,
      "Smyth": 119,
      "Harmon": 115,
      "Pianowski": 143,
      "Winks": 169,
      "Norris": 132
    },
    "team_context": {
      "winTotal": 7.65,
      "winTotalRank": 23,
      "offRank": 32,
      "offRating": 68.7,
      "olRank": 16,
      "dlRank": 28,
      "defRank": 22,
      "defRating": 77.3,
      "sosFullRank": 31,
      "sosPlayoffRank": 5
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/toiafc7qighw86geo7jf",
    "lastYear": {
      "type": "skill",
      "games": 11,
      "halfPprPpg": 14.36,
      "halfPprTotal": 157.96,
      "posRank2025": 24,
      "targets": 0,
      "receptions": 0,
      "carries": 45,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 136,
    "name": "Deebo Samuel Sr.",
    "team": "SF",
    "teamName": "San Francisco 49ers",
    "position": "WR",
    "yahooAvg": 138.8,
    "yahooAnalysts": {
      "Boone": 145,
      "Smyth": 101,
      "Harmon": 166,
      "Pianowski": 118,
      "Winks": 153,
      "Norris": 150
    },
    "team_context": {
      "winTotal": 9.83,
      "winTotalRank": 10,
      "offRank": 9,
      "offRating": 85.0,
      "olRank": 10,
      "dlRank": 8,
      "defRank": 12,
      "defRating": 81.9,
      "sosFullRank": 18,
      "sosPlayoffRank": 28
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/ntgyhqg6hq7fanhhsqiw",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 9.51,
      "halfPprTotal": 152.2,
      "posRank2025": 36,
      "targets": 99,
      "receptions": 72,
      "carries": 17,
      "targetShare": 0.229166666666667,
      "airYardsShare": 0.131815907953977,
      "wopr": 0.436021135567784,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 137,
    "name": "Tank Bigsby",
    "team": "PHI",
    "teamName": "Philadelphia Eagles",
    "position": "RB",
    "yahooAvg": 139.7,
    "yahooAnalysts": {
      "Boone": 131,
      "Smyth": 133,
      "Harmon": 144,
      "Pianowski": 133,
      "Winks": 157,
      "Norris": 140
    },
    "team_context": {
      "winTotal": 9.99,
      "winTotalRank": 6,
      "offRank": 11,
      "offRating": 84.0,
      "olRank": 2,
      "dlRank": 2,
      "defRank": 5,
      "defRating": 84.4,
      "sosFullRank": 23,
      "sosPlayoffRank": 26
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/vfkdjfpiyrcuzahrmfvn",
    "lastYear": {
      "type": "skill",
      "games": 15,
      "halfPprPpg": 3.49,
      "halfPprTotal": 52.3,
      "posRank2025": 77,
      "targets": 4,
      "receptions": 3,
      "carries": 63,
      "targetShare": 0.00731261425959781,
      "airYardsShare": -0.00122950819672131,
      "wopr": 0.0101082656516918,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 138,
    "name": "Tyler Allgeier",
    "team": "ARI",
    "teamName": "Arizona Cardinals",
    "position": "RB",
    "yahooAvg": 142.7,
    "yahooAnalysts": {
      "Boone": 126,
      "Smyth": 134,
      "Harmon": 147,
      "Pianowski": 146,
      "Winks": 159,
      "Norris": 144
    },
    "team_context": {
      "winTotal": 4.33,
      "winTotalRank": 32,
      "offRank": 26,
      "offRating": 73.6,
      "olRank": 22,
      "dlRank": 29,
      "defRank": 32,
      "defRating": 72.2,
      "sosFullRank": 3,
      "sosPlayoffRank": 4
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/sp9lhhmpv4qy3xy2msxd",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 6.82,
      "halfPprTotal": 116.0,
      "posRank2025": 49,
      "targets": 16,
      "receptions": 14,
      "carries": 143,
      "targetShare": 0.0308285163776493,
      "airYardsShare": -0.00623501199040767,
      "wopr": 0.0418782661731886,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 139,
    "name": "Jake Ferguson",
    "team": "DAL",
    "teamName": "Dallas Cowboys",
    "position": "TE",
    "yahooAvg": 143.3,
    "yahooAnalysts": {
      "Boone": 162,
      "Smyth": 131,
      "Harmon": 141,
      "Pianowski": 137,
      "Winks": 154,
      "Norris": 135
    },
    "team_context": {
      "winTotal": 8.84,
      "winTotalRank": 17,
      "offRank": 5,
      "offRating": 86.0,
      "olRank": 17,
      "dlRank": 17,
      "defRank": 28,
      "defRating": 73.9,
      "sosFullRank": 20,
      "sosPlayoffRank": 29
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/xpykb0tbosfwsn6dqstb",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 8.65,
      "halfPprTotal": 147.1,
      "posRank2025": 13,
      "targets": 102,
      "receptions": 82,
      "carries": 1,
      "targetShare": 0.168039538714992,
      "airYardsShare": 0.093706845531663,
      "wopr": 0.317654099944652,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 140,
    "name": "Zach Charbonnet",
    "team": "SEA",
    "teamName": "Seattle Seahawks",
    "position": "RB",
    "yahooAvg": 143.5,
    "yahooAnalysts": {
      "Boone": 133,
      "Smyth": 120,
      "Harmon": 145,
      "Pianowski": 147,
      "Winks": 171,
      "Norris": 145
    },
    "team_context": {
      "winTotal": 10.96,
      "winTotalRank": 2,
      "offRank": 4,
      "offRating": 86.5,
      "olRank": 15,
      "dlRank": 5,
      "defRank": 1,
      "defRating": 89.6,
      "sosFullRank": 14,
      "sosPlayoffRank": 31
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/cuuyog0lpxfaj0y0huvp",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 10.71,
      "halfPprTotal": 171.4,
      "posRank2025": 28,
      "targets": 24,
      "receptions": 20,
      "carries": 184,
      "targetShare": 0.0527472527472528,
      "airYardsShare": 0.0106241699867198,
      "wopr": 0.086557798111583,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 141,
    "name": "Woody Marks",
    "team": "HOU",
    "teamName": "Houston Texans",
    "position": "RB",
    "yahooAvg": 145.3,
    "yahooAnalysts": {
      "Boone": 139,
      "Smyth": 147,
      "Harmon": 142,
      "Pianowski": 151,
      "Winks": 150,
      "Norris": 143
    },
    "team_context": {
      "winTotal": 9.85,
      "winTotalRank": 9,
      "offRank": 19,
      "offRating": 79.1,
      "olRank": 27,
      "dlRank": 1,
      "defRank": 3,
      "defRating": 85.8,
      "sosFullRank": 26,
      "sosPlayoffRank": 32
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/y5ntpcenhhhv98uz2fys",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 8.32,
      "halfPprTotal": 133.1,
      "posRank2025": 36,
      "targets": 36,
      "receptions": 24,
      "carries": 196,
      "targetShare": 0.0650994575045208,
      "airYardsShare": 0.0161594963273872,
      "wopr": 0.108960833685952,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 142,
    "name": "Khalil Shakir",
    "team": "BUF",
    "teamName": "Buffalo Bills",
    "position": "WR",
    "yahooAvg": 147.3,
    "yahooAnalysts": {
      "Boone": 153,
      "Smyth": 166,
      "Harmon": 152,
      "Pianowski": 127,
      "Winks": 137,
      "Norris": 149
    },
    "team_context": {
      "winTotal": 10.82,
      "winTotalRank": 3,
      "offRank": 1,
      "offRating": 90.5,
      "olRank": 6,
      "dlRank": 23,
      "defRank": 13,
      "defRating": 81.3,
      "sosFullRank": 8,
      "sosPlayoffRank": 11
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/syvp3hficobwcsim3i9v",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 8.15,
      "halfPprTotal": 130.4,
      "posRank2025": 47,
      "targets": 95,
      "receptions": 72,
      "carries": 1,
      "targetShare": 0.198329853862213,
      "airYardsShare": 0.0965688987271721,
      "wopr": 0.36509300990234,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 143,
    "name": "Denzel Boston",
    "team": "CLE",
    "teamName": "Cleveland Browns",
    "position": "WR",
    "yahooAvg": 150.7,
    "yahooAnalysts": {
      "Boone": 115,
      "Smyth": 219,
      "Harmon": 164,
      "Pianowski": 140,
      "Winks": 125,
      "Norris": 141
    },
    "team_context": {
      "winTotal": 6.07,
      "winTotalRank": 28,
      "offRank": 30,
      "offRating": 69.4,
      "olRank": 31,
      "dlRank": 6,
      "defRank": 6,
      "defRating": 84.2,
      "sosFullRank": 32,
      "sosPlayoffRank": 15
    },
    "image": null,
    "lastYear": {
      "type": "rookie"
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 144,
    "name": "Jalen McMillan",
    "team": "TB",
    "teamName": "Tampa Bay Buccaneers",
    "position": "WR",
    "yahooAvg": 153.5,
    "yahooAnalysts": {
      "Boone": 144,
      "Smyth": 175,
      "Harmon": 140,
      "Pianowski": 136,
      "Winks": 161,
      "Norris": 165
    },
    "team_context": {
      "winTotal": 8.32,
      "winTotalRank": 19,
      "offRank": 18,
      "offRating": 80.8,
      "olRank": 3,
      "dlRank": 14,
      "defRank": 19,
      "defRating": 78.1,
      "sosFullRank": 21,
      "sosPlayoffRank": 24
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/s8tlj5wsi6cq8kjhp06v",
    "lastYear": {
      "type": "skill",
      "games": 4,
      "halfPprPpg": 5.97,
      "halfPprTotal": 23.9,
      "posRank2025": 68,
      "targets": 15,
      "receptions": 12,
      "carries": 1,
      "targetShare": 0.0277264325323475,
      "airYardsShare": 0.0397424511545293,
      "wopr": 0.0694093646066918,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 145,
    "name": "Travis Hunter",
    "team": "JAC",
    "teamName": "Jacksonville Jaguars",
    "position": "WR",
    "yahooAvg": 154.2,
    "yahooAnalysts": {
      "Boone": 154,
      "Smyth": 149,
      "Harmon": 163,
      "Pianowski": 160,
      "Winks": 139,
      "Norris": 160
    },
    "team_context": {
      "winTotal": 9.44,
      "winTotalRank": 14,
      "offRank": 17,
      "offRating": 80.8,
      "olRank": 30,
      "dlRank": 15,
      "defRank": 11,
      "defRating": 82.0,
      "sosFullRank": 22,
      "sosPlayoffRank": 6
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/absw1gfqoiztajjagmf6",
    "lastYear": {
      "type": "skill",
      "games": 7,
      "halfPprPpg": 7.11,
      "halfPprTotal": 49.8,
      "posRank2025": null,
      "targets": 45,
      "receptions": 28,
      "carries": 0,
      "targetShare": 0.0822669104204753,
      "airYardsShare": 0.0725409836065574,
      "wopr": 0.174179054155303,
      "note": "Only 7 games played in 2025 rookie season (two-way WR/CB role) \u2014 below 4-game qualifying threshold, so no position rank assigned."
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 146,
    "name": "Chig Okonkwo",
    "team": "WAS",
    "teamName": "Washington Commanders",
    "position": "TE",
    "yahooAvg": 155.5,
    "yahooAnalysts": {
      "Boone": 163,
      "Smyth": 139,
      "Harmon": 143,
      "Pianowski": 162,
      "Winks": 175,
      "Norris": 151
    },
    "team_context": {
      "winTotal": 7.66,
      "winTotalRank": 22,
      "offRank": 15,
      "offRating": 81.9,
      "olRank": 32,
      "dlRank": 24,
      "defRank": 24,
      "defRating": 75.4,
      "sosFullRank": 16,
      "sosPlayoffRank": 30
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/pzcez6pi9tpdqkmjjnzk",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 5.65,
      "halfPprTotal": 96.0,
      "posRank2025": 31,
      "targets": 79,
      "receptions": 56,
      "carries": 0,
      "targetShare": 0.149056603773585,
      "airYardsShare": 0.0911808669656203,
      "wopr": 0.287411512536312,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 147,
    "name": "Jalen Nailor",
    "team": "LV",
    "teamName": "Las Vegas Raiders",
    "position": "WR",
    "yahooAvg": 156.0,
    "yahooAnalysts": {
      "Boone": 137,
      "Smyth": 173,
      "Harmon": 174,
      "Pianowski": 145,
      "Winks": 160,
      "Norris": 147
    },
    "team_context": {
      "winTotal": 5.83,
      "winTotalRank": 29,
      "offRank": 29,
      "offRating": 72.3,
      "olRank": 18,
      "dlRank": 27,
      "defRank": 25,
      "defRating": 75.1,
      "sosFullRank": 7,
      "sosPlayoffRank": 10
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/nojopyt8hxuwycxyaokb",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 5.07,
      "halfPprTotal": 86.2,
      "posRank2025": 80,
      "targets": 53,
      "receptions": 29,
      "carries": 2,
      "targetShare": 0.113247863247863,
      "airYardsShare": 0.174607399520894,
      "wopr": 0.292096974536421,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 148,
    "name": "Juwan Johnson",
    "team": "NO",
    "teamName": "New Orleans Saints",
    "position": "TE",
    "yahooAvg": 156.7,
    "yahooAnalysts": {
      "Boone": 169,
      "Smyth": 190,
      "Harmon": 129,
      "Pianowski": 141,
      "Winks": 174,
      "Norris": 137
    },
    "team_context": {
      "winTotal": 7.65,
      "winTotalRank": 23,
      "offRank": 32,
      "offRating": 68.7,
      "olRank": 16,
      "dlRank": 28,
      "defRank": 22,
      "defRating": 77.3,
      "sosFullRank": 31,
      "sosPlayoffRank": 5
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/ahzqkvhjot6lygwr4ccb",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 8.32,
      "halfPprTotal": 141.4,
      "posRank2025": 16,
      "targets": 102,
      "receptions": 77,
      "carries": 0,
      "targetShare": 0.180530973451327,
      "airYardsShare": 0.161479005640276,
      "wopr": 0.383831764125184,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 149,
    "name": "Adonai Mitchell",
    "team": "NYJ",
    "teamName": "New York Jets",
    "position": "WR",
    "yahooAvg": 157.0,
    "yahooAnalysts": {
      "Boone": 127,
      "Smyth": 164,
      "Harmon": 168,
      "Pianowski": 128,
      "Winks": 197,
      "Norris": 158
    },
    "team_context": {
      "winTotal": 5.44,
      "winTotalRank": 30,
      "offRank": 28,
      "offRating": 72.7,
      "olRank": 21,
      "dlRank": 16,
      "defRank": 20,
      "defRating": 77.9,
      "sosFullRank": 12,
      "sosPlayoffRank": 18
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/hwwacoa3pqapd7pgahfx",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 4.46,
      "halfPprTotal": 71.4,
      "posRank2025": 94,
      "targets": 74,
      "receptions": 33,
      "carries": 1,
      "targetShare": 0.139622641509434,
      "airYardsShare": 0.251598173515982,
      "wopr": 0.385552683725338,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 150,
    "name": "Houston Texans",
    "team": "HOU",
    "teamName": "Houston Texans",
    "position": "DST",
    "yahooAvg": 158.0,
    "yahooAnalysts": {
      "Boone": 177,
      "Smyth": 151,
      "Harmon": 169,
      "Pianowski": 157,
      "Winks": 116,
      "Norris": 178
    },
    "team_context": {
      "winTotal": 9.85,
      "winTotalRank": 9,
      "offRank": 19,
      "offRating": 79.1,
      "olRank": 27,
      "dlRank": 1,
      "defRank": 3,
      "defRating": 85.8,
      "sosFullRank": 26,
      "sosPlayoffRank": 32
    },
    "image": null,
    "lastYear": {
      "type": "dst",
      "ppg": 9.6,
      "posRank2025": 2
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 151,
    "name": "Alvin Kamara",
    "team": "NO",
    "teamName": "New Orleans Saints",
    "position": "RB",
    "yahooAvg": 159.5,
    "yahooAnalysts": {
      "Boone": 140,
      "Smyth": 140,
      "Harmon": 139,
      "Pianowski": 207,
      "Winks": 189,
      "Norris": 142
    },
    "team_context": {
      "winTotal": 7.65,
      "winTotalRank": 23,
      "offRank": 32,
      "offRating": 68.7,
      "olRank": 16,
      "dlRank": 28,
      "defRank": 22,
      "defRating": 77.3,
      "sosFullRank": 31,
      "sosPlayoffRank": 5
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/yxebpuskandivlh2iil4",
    "lastYear": {
      "type": "skill",
      "games": 11,
      "halfPprPpg": 7.65,
      "halfPprTotal": 84.2,
      "posRank2025": 40,
      "targets": 39,
      "receptions": 33,
      "carries": 131,
      "targetShare": 0.0690265486725664,
      "airYardsShare": 0.00689367035721746,
      "wopr": 0.108365392258902,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 152,
    "name": "Tyjae Spears",
    "team": "TEN",
    "teamName": "Tennessee Titans",
    "position": "RB",
    "yahooAvg": 160.2,
    "yahooAnalysts": {
      "Boone": 152,
      "Smyth": 150,
      "Harmon": 160,
      "Pianowski": 158,
      "Winks": 195,
      "Norris": 146
    },
    "team_context": {
      "winTotal": 6.37,
      "winTotalRank": 27,
      "offRank": 31,
      "offRating": 68.8,
      "olRank": 29,
      "dlRank": 22,
      "defRank": 31,
      "defRating": 72.3,
      "sosFullRank": 25,
      "sosPlayoffRank": 13
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/pkly3nkohty1tuijtwty",
    "lastYear": {
      "type": "skill",
      "games": 13,
      "halfPprPpg": 6.86,
      "halfPprTotal": 89.2,
      "posRank2025": 47,
      "targets": 50,
      "receptions": 45,
      "carries": 72,
      "targetShare": 0.0943396226415094,
      "airYardsShare": -0.028649725959143,
      "wopr": 0.121454625790864,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 153,
    "name": "Brian Robinson Jr.",
    "team": "ATL",
    "teamName": "Atlanta Falcons",
    "position": "RB",
    "yahooAvg": 161.5,
    "yahooAnalysts": {
      "Boone": 141,
      "Smyth": 154,
      "Harmon": 167,
      "Pianowski": 149,
      "Winks": 172,
      "Norris": 186
    },
    "team_context": {
      "winTotal": 7.36,
      "winTotalRank": 25,
      "offRank": 21,
      "offRating": 78.2,
      "olRank": 9,
      "dlRank": 31,
      "defRank": 21,
      "defRating": 77.5,
      "sosFullRank": 28,
      "sosPlayoffRank": 2
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/n1xhex1ytisxcbcggqu7",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 3.44,
      "halfPprTotal": 58.5,
      "posRank2025": 79,
      "targets": 12,
      "receptions": 8,
      "carries": 92,
      "targetShare": 0.0218181818181818,
      "airYardsShare": 0.0,
      "wopr": 0.0327272727272727,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 154,
    "name": "Daniel Jones",
    "team": "IND",
    "teamName": "Indianapolis Colts",
    "position": "QB",
    "yahooAvg": 163.2,
    "yahooAnalysts": {
      "Boone": 215,
      "Smyth": 156,
      "Harmon": 136,
      "Pianowski": 159,
      "Winks": 180,
      "Norris": 133
    },
    "team_context": {
      "winTotal": 7.72,
      "winTotalRank": 21,
      "offRank": 20,
      "offRating": 78.3,
      "olRank": 4,
      "dlRank": 25,
      "defRank": 26,
      "defRating": 74.9,
      "sosFullRank": 28,
      "sosPlayoffRank": 9
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/ohvvctuykzwrpqer7xgl",
    "lastYear": {
      "type": "skill",
      "games": 13,
      "halfPprPpg": 17.42,
      "halfPprTotal": 226.44,
      "posRank2025": 13,
      "targets": 0,
      "receptions": 0,
      "carries": 45,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 155,
    "name": "Jonah Coleman",
    "team": "DEN",
    "teamName": "Denver Broncos",
    "position": "RB",
    "yahooAvg": 163.8,
    "yahooAnalysts": {
      "Boone": 125,
      "Smyth": 148,
      "Harmon": 130,
      "Pianowski": 161,
      "Winks": 212,
      "Norris": 207
    },
    "team_context": {
      "winTotal": 9.77,
      "winTotalRank": 11,
      "offRank": 16,
      "offRating": 81.2,
      "olRank": 1,
      "dlRank": 4,
      "defRank": 4,
      "defRating": 84.6,
      "sosFullRank": 15,
      "sosPlayoffRank": 19
    },
    "image": null,
    "lastYear": {
      "type": "rookie"
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 156,
    "name": "Sam Darnold",
    "team": "SEA",
    "teamName": "Seattle Seahawks",
    "position": "QB",
    "yahooAvg": 165.7,
    "yahooAnalysts": {
      "Boone": 203,
      "Smyth": 143,
      "Harmon": 177,
      "Pianowski": 144,
      "Winks": 170,
      "Norris": 157
    },
    "team_context": {
      "winTotal": 10.96,
      "winTotalRank": 2,
      "offRank": 4,
      "offRating": 86.5,
      "olRank": 15,
      "dlRank": 5,
      "defRank": 1,
      "defRating": 89.6,
      "sosFullRank": 14,
      "sosPlayoffRank": 31
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/fyay8vruj0cqmhopufzk",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 13.85,
      "halfPprTotal": 235.42,
      "posRank2025": 27,
      "targets": 0,
      "receptions": 0,
      "carries": 35,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 157,
    "name": "Los Angeles Rams",
    "team": "LAR",
    "teamName": "Los Angeles Rams",
    "position": "DST",
    "yahooAvg": 166.8,
    "yahooAnalysts": {
      "Boone": 178,
      "Smyth": 158,
      "Harmon": 184,
      "Pianowski": 178,
      "Winks": 122,
      "Norris": 181
    },
    "team_context": {
      "winTotal": 11.13,
      "winTotalRank": 1,
      "offRank": 3,
      "offRating": 88.0,
      "olRank": 11,
      "dlRank": 3,
      "defRank": 2,
      "defRating": 86.2,
      "sosFullRank": 13,
      "sosPlayoffRank": 7
    },
    "image": null,
    "lastYear": {
      "type": "dst",
      "ppg": 8.0,
      "posRank2025": 6
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 158,
    "name": "Denver Broncos",
    "team": "DEN",
    "teamName": "Denver Broncos",
    "position": "DST",
    "yahooAvg": 167.0,
    "yahooAnalysts": {
      "Boone": 211,
      "Smyth": 163,
      "Harmon": 149,
      "Pianowski": 166,
      "Winks": 134,
      "Norris": 179
    },
    "team_context": {
      "winTotal": 9.77,
      "winTotalRank": 11,
      "offRank": 16,
      "offRating": 81.2,
      "olRank": 1,
      "dlRank": 4,
      "defRank": 4,
      "defRating": 84.6,
      "sosFullRank": 15,
      "sosPlayoffRank": 19
    },
    "image": null,
    "lastYear": {
      "type": "dst",
      "ppg": 8.4,
      "posRank2025": 4
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 159,
    "name": "Seattle Seahawks",
    "team": "SEA",
    "teamName": "Seattle Seahawks",
    "position": "DST",
    "yahooAvg": 168.0,
    "yahooAnalysts": {
      "Boone": 195,
      "Smyth": 167,
      "Harmon": 159,
      "Pianowski": 176,
      "Winks": 131,
      "Norris": 180
    },
    "team_context": {
      "winTotal": 10.96,
      "winTotalRank": 2,
      "offRank": 4,
      "offRating": 86.5,
      "olRank": 15,
      "dlRank": 5,
      "defRank": 1,
      "defRating": 89.6,
      "sosFullRank": 14,
      "sosPlayoffRank": 31
    },
    "image": null,
    "lastYear": {
      "type": "dst",
      "ppg": 10.5,
      "posRank2025": 1
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 160,
    "name": "C.J. Stroud",
    "team": "HOU",
    "teamName": "Houston Texans",
    "position": "QB",
    "yahooAvg": 168.7,
    "yahooAnalysts": {
      "Boone": 210,
      "Smyth": 180,
      "Harmon": 146,
      "Pianowski": 154,
      "Winks": 168,
      "Norris": 154
    },
    "team_context": {
      "winTotal": 9.85,
      "winTotalRank": 9,
      "offRank": 19,
      "offRating": 79.1,
      "olRank": 27,
      "dlRank": 1,
      "defRank": 3,
      "defRating": 85.8,
      "sosFullRank": 26,
      "sosPlayoffRank": 32
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/tt4zrtxlhifaljhj0rn7",
    "lastYear": {
      "type": "skill",
      "games": 14,
      "halfPprPpg": 14.9,
      "halfPprTotal": 208.54,
      "posRank2025": 23,
      "targets": 0,
      "receptions": 0,
      "carries": 48,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 161,
    "name": "Dylan Sampson",
    "team": "CLE",
    "teamName": "Cleveland Browns",
    "position": "RB",
    "yahooAvg": 169.0,
    "yahooAnalysts": {
      "Boone": 142,
      "Smyth": 172,
      "Harmon": 162,
      "Pianowski": 156,
      "Winks": 194,
      "Norris": 188
    },
    "team_context": {
      "winTotal": 6.07,
      "winTotalRank": 28,
      "offRank": 30,
      "offRating": 69.4,
      "olRank": 31,
      "dlRank": 6,
      "defRank": 6,
      "defRating": 84.2,
      "sosFullRank": 32,
      "sosPlayoffRank": 15
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/den1hzzomdxfcsgk88o5",
    "lastYear": {
      "type": "skill",
      "games": 15,
      "halfPprPpg": 4.74,
      "halfPprTotal": 71.1,
      "posRank2025": 63,
      "targets": 40,
      "receptions": 33,
      "carries": 65,
      "targetShare": 0.0766283524904215,
      "airYardsShare": -0.0163804491413474,
      "wopr": 0.103476214336689,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 162,
    "name": "Isiah Pacheco",
    "team": "DET",
    "teamName": "Detroit Lions",
    "position": "RB",
    "yahooAvg": 169.3,
    "yahooAnalysts": {
      "Boone": 170,
      "Smyth": 135,
      "Harmon": 155,
      "Pianowski": 173,
      "Winks": 173,
      "Norris": 210
    },
    "team_context": {
      "winTotal": 10.61,
      "winTotalRank": 5,
      "offRank": 2,
      "offRating": 88.5,
      "olRank": 19,
      "dlRank": 9,
      "defRank": 16,
      "defRating": 80.5,
      "sosFullRank": 27,
      "sosPlayoffRank": 23
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/hkqb4imkum3vxxkwuetl",
    "lastYear": {
      "type": "skill",
      "games": 13,
      "halfPprPpg": 5.98,
      "halfPprTotal": 77.8,
      "posRank2025": 52,
      "targets": 26,
      "receptions": 19,
      "carries": 118,
      "targetShare": 0.0473588342440802,
      "airYardsShare": -0.00595632031767042,
      "wopr": 0.0668688271437509,
      "note": null
    },
    "injury": {
      "status": "Recovering",
      "note": "Sprained MCL in camp; coaching staff has expressed confidence he'll be ready for Week 1.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 163,
    "name": "Cam Ward",
    "team": "TEN",
    "teamName": "Tennessee Titans",
    "position": "QB",
    "yahooAvg": 170.2,
    "yahooAnalysts": {
      "Boone": 214,
      "Smyth": 130,
      "Harmon": 151,
      "Pianowski": 163,
      "Winks": 208,
      "Norris": 155
    },
    "team_context": {
      "winTotal": 6.37,
      "winTotalRank": 27,
      "offRank": 31,
      "offRating": 68.8,
      "olRank": 29,
      "dlRank": 22,
      "defRank": 31,
      "defRating": 72.3,
      "sosFullRank": 25,
      "sosPlayoffRank": 13
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/l7switu6stlwd2irm8yo",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 10.98,
      "halfPprTotal": 186.66,
      "posRank2025": 38,
      "targets": 0,
      "receptions": 0,
      "carries": 39,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 164,
    "name": "Brandon Aubrey",
    "team": "DAL",
    "teamName": "Dallas Cowboys",
    "position": "K",
    "yahooAvg": 170.8,
    "yahooAnalysts": {
      "Boone": 185,
      "Smyth": 183,
      "Harmon": 185,
      "Pianowski": 186,
      "Winks": 113,
      "Norris": 173
    },
    "team_context": {
      "winTotal": 8.84,
      "winTotalRank": 17,
      "offRank": 5,
      "offRating": 86.0,
      "olRank": 17,
      "dlRank": 17,
      "defRank": 28,
      "defRating": 73.9,
      "sosFullRank": 20,
      "sosPlayoffRank": 29
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/bgwg06zmyohjxvzznbf6",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 11.0,
      "halfPprTotal": 187,
      "posRank2025": 4,
      "targets": 0,
      "receptions": 0,
      "carries": 1,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 165,
    "name": "Brenton Strange",
    "team": "JAC",
    "teamName": "Jacksonville Jaguars",
    "position": "TE",
    "yahooAvg": 173.0,
    "yahooAnalysts": {
      "Boone": 174,
      "Smyth": 221,
      "Harmon": 156,
      "Pianowski": 167,
      "Winks": 186,
      "Norris": 134
    },
    "team_context": {
      "winTotal": 9.44,
      "winTotalRank": 14,
      "offRank": 17,
      "offRating": 80.8,
      "olRank": 30,
      "dlRank": 15,
      "defRank": 11,
      "defRating": 82.0,
      "sosFullRank": 22,
      "sosPlayoffRank": 6
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/devxzxwf1sfficgncggm",
    "lastYear": {
      "type": "skill",
      "games": 12,
      "halfPprPpg": 7.92,
      "halfPprTotal": 95.0,
      "posRank2025": 18,
      "targets": 60,
      "receptions": 46,
      "carries": 0,
      "targetShare": 0.109689213893967,
      "airYardsShare": 0.0848360655737705,
      "wopr": 0.22391906674259,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 166,
    "name": "Hunter Henry",
    "team": "NE",
    "teamName": "New England Patriots",
    "position": "TE",
    "yahooAvg": 173.2,
    "yahooAnalysts": {
      "Boone": 181,
      "Smyth": 220,
      "Harmon": 153,
      "Pianowski": 148,
      "Winks": 184,
      "Norris": 153
    },
    "team_context": {
      "winTotal": 9.77,
      "winTotalRank": 12,
      "offRank": 12,
      "offRating": 83.8,
      "olRank": 13,
      "dlRank": 11,
      "defRank": 7,
      "defRating": 83.8,
      "sosFullRank": 6,
      "sosPlayoffRank": 17
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/cvlunbqgztudbhjrug7l",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 8.75,
      "halfPprTotal": 148.8,
      "posRank2025": 12,
      "targets": 87,
      "receptions": 60,
      "carries": 0,
      "targetShare": 0.180497925311203,
      "airYardsShare": 0.153946227233304,
      "wopr": 0.378509247030118,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 167,
    "name": "Ray Davis",
    "team": "BUF",
    "teamName": "Buffalo Bills",
    "position": "RB",
    "yahooAvg": 177.3,
    "yahooAnalysts": {
      "Boone": 151,
      "Smyth": 141,
      "Harmon": 228,
      "Pianowski": 170,
      "Winks": 187,
      "Norris": 187
    },
    "team_context": {
      "winTotal": 10.82,
      "winTotalRank": 3,
      "offRank": 1,
      "offRating": 90.5,
      "olRank": 6,
      "dlRank": 23,
      "defRank": 13,
      "defRating": 81.3,
      "sosFullRank": 8,
      "sosPlayoffRank": 11
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/xibwzhrl6q5xkgh3utug",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 3.48,
      "halfPprTotal": 59.1,
      "posRank2025": 78,
      "targets": 13,
      "receptions": 10,
      "carries": 58,
      "targetShare": 0.0271398747390397,
      "airYardsShare": 0.000276701715550636,
      "wopr": 0.0409035033094449,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 168,
    "name": "Jaydon Blue",
    "team": "DAL",
    "teamName": "Dallas Cowboys",
    "position": "RB",
    "yahooAvg": 178.8,
    "yahooAnalysts": {
      "Boone": 134,
      "Smyth": 165,
      "Harmon": 132,
      "Pianowski": 214,
      "Winks": 188,
      "Norris": 240
    },
    "team_context": {
      "winTotal": 8.84,
      "winTotalRank": 17,
      "offRank": 5,
      "offRating": 86.0,
      "olRank": 17,
      "dlRank": 17,
      "defRank": 28,
      "defRating": 73.9,
      "sosFullRank": 20,
      "sosPlayoffRank": 29
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/lscygdlqczomp0l9oykv",
    "lastYear": {
      "type": "skill",
      "games": 5,
      "halfPprPpg": 3.98,
      "halfPprTotal": 19.9,
      "posRank2025": 70,
      "targets": 1,
      "receptions": 1,
      "carries": 38,
      "targetShare": 0.00164744645799012,
      "airYardsShare": -0.000986387847701716,
      "wopr": 0.00178069819359397,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 169,
    "name": "Bryce Young",
    "team": "CAR",
    "teamName": "Carolina Panthers",
    "position": "QB",
    "yahooAvg": 179.8,
    "yahooAnalysts": {
      "Boone": 223,
      "Smyth": 152,
      "Harmon": 157,
      "Pianowski": 212,
      "Winks": 179,
      "Norris": 156
    },
    "team_context": {
      "winTotal": 7.01,
      "winTotalRank": 26,
      "offRank": 27,
      "offRating": 73.0,
      "olRank": 26,
      "dlRank": 19,
      "defRank": 27,
      "defRating": 74.3,
      "sosFullRank": 10,
      "sosPlayoffRank": 20
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/vcvhmxvxw2a3armle0af",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 13.63,
      "halfPprTotal": 218.04,
      "posRank2025": 28,
      "targets": 0,
      "receptions": 0,
      "carries": 54,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 170,
    "name": "MarShawn Lloyd",
    "team": "GB",
    "teamName": "Green Bay Packers",
    "position": "RB",
    "yahooAvg": 192.2,
    "yahooAnalysts": {
      "Boone": 136,
      "Smyth": null,
      "Harmon": 154,
      "Pianowski": 164,
      "Winks": 158,
      "Norris": 185
    },
    "team_context": {
      "winTotal": 9.92,
      "winTotalRank": 7,
      "offRank": 6,
      "offRating": 86.0,
      "olRank": 28,
      "dlRank": 13,
      "defRank": 18,
      "defRating": 78.5,
      "sosFullRank": 3,
      "sosPlayoffRank": 16
    },
    "image": null,
    "lastYear": {
      "type": "rookie"
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 171,
    "name": "New England Patriots",
    "team": "NE",
    "teamName": "New England Patriots",
    "position": "DST",
    "yahooAvg": 183.8,
    "yahooAnalysts": {
      "Boone": 226,
      "Smyth": 181,
      "Harmon": 165,
      "Pianowski": 185,
      "Winks": 162,
      "Norris": 184
    },
    "team_context": {
      "winTotal": 9.77,
      "winTotalRank": 12,
      "offRank": 12,
      "offRating": 83.8,
      "olRank": 13,
      "dlRank": 11,
      "defRank": 7,
      "defRating": 83.8,
      "sosFullRank": 6,
      "sosPlayoffRank": 17
    },
    "image": null,
    "lastYear": {
      "type": "dst",
      "ppg": 7.5,
      "posRank2025": 10
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 172,
    "name": "Philadelphia Eagles",
    "team": "PHI",
    "teamName": "Philadelphia Eagles",
    "position": "DST",
    "yahooAvg": 184.0,
    "yahooAnalysts": {
      "Boone": 212,
      "Smyth": 168,
      "Harmon": 232,
      "Pianowski": 180,
      "Winks": 130,
      "Norris": 182
    },
    "team_context": {
      "winTotal": 9.99,
      "winTotalRank": 6,
      "offRank": 11,
      "offRating": 84.0,
      "olRank": 2,
      "dlRank": 2,
      "defRank": 5,
      "defRating": 84.4,
      "sosFullRank": 23,
      "sosPlayoffRank": 26
    },
    "image": null,
    "lastYear": {
      "type": "dst",
      "ppg": 7.9,
      "posRank2025": 7
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 173,
    "name": "Ka'imi Fairbairn",
    "team": "HOU",
    "teamName": "Houston Texans",
    "position": "K",
    "yahooAvg": 184.0,
    "yahooAnalysts": {
      "Boone": 213,
      "Smyth": 187,
      "Harmon": 191,
      "Pianowski": 195,
      "Winks": 144,
      "Norris": 174
    },
    "team_context": {
      "winTotal": 9.85,
      "winTotalRank": 9,
      "offRank": 19,
      "offRating": 79.1,
      "olRank": 27,
      "dlRank": 1,
      "defRank": 3,
      "defRating": 85.8,
      "sosFullRank": 26,
      "sosPlayoffRank": 32
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/nbrs7doetqydf2rzhjjl",
    "lastYear": {
      "type": "skill",
      "games": 15,
      "halfPprPpg": 12.93,
      "halfPprTotal": 194,
      "posRank2025": 1,
      "targets": 0,
      "receptions": 0,
      "carries": 0,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 174,
    "name": "Tre Tucker",
    "team": "LV",
    "teamName": "Las Vegas Raiders",
    "position": "WR",
    "yahooAvg": 185.3,
    "yahooAnalysts": {
      "Boone": 168,
      "Smyth": 145,
      "Harmon": 182,
      "Pianowski": 181,
      "Winks": 216,
      "Norris": 220
    },
    "team_context": {
      "winTotal": 5.83,
      "winTotalRank": 29,
      "offRank": 29,
      "offRating": 72.3,
      "olRank": 18,
      "dlRank": 27,
      "defRank": 25,
      "defRating": 75.1,
      "sosFullRank": 7,
      "sosPlayoffRank": 10
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/hazzk3hrcequzosdgzgv",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 7.84,
      "halfPprTotal": 133.2,
      "posRank2025": 49,
      "targets": 92,
      "receptions": 57,
      "carries": 11,
      "targetShare": 0.186234817813765,
      "airYardsShare": 0.29145885286783,
      "wopr": 0.483373423728129,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 175,
    "name": "Greg Dulcich",
    "team": "MIA",
    "teamName": "Miami Dolphins",
    "position": "TE",
    "yahooAvg": 185.3,
    "yahooAnalysts": {
      "Boone": 183,
      "Smyth": 176,
      "Harmon": 171,
      "Pianowski": 192,
      "Winks": 220,
      "Norris": 170
    },
    "team_context": {
      "winTotal": 4.35,
      "winTotalRank": 31,
      "offRank": 22,
      "offRating": 78.0,
      "olRank": 25,
      "dlRank": 32,
      "defRank": 30,
      "defRating": 72.5,
      "sosFullRank": 2,
      "sosPlayoffRank": 27
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/kw4cwgjl4kywh6le4sfh",
    "lastYear": {
      "type": "skill",
      "games": 9,
      "halfPprPpg": 5.53,
      "halfPprTotal": 49.8,
      "posRank2025": 32,
      "targets": 33,
      "receptions": 26,
      "carries": 1,
      "targetShare": 0.0714285714285714,
      "airYardsShare": 0.046103509815586,
      "wopr": 0.139415314013767,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 176,
    "name": "Oronde Gadsden II",
    "team": "LAC",
    "teamName": "Los Angeles Chargers",
    "position": "TE",
    "yahooAvg": 185.8,
    "yahooAnalysts": {
      "Boone": 225,
      "Smyth": 137,
      "Harmon": 194,
      "Pianowski": 169,
      "Winks": 224,
      "Norris": 166
    },
    "team_context": {
      "winTotal": 9.89,
      "winTotalRank": 8,
      "offRank": 14,
      "offRating": 82.4,
      "olRank": 7,
      "dlRank": 21,
      "defRank": 10,
      "defRating": 82.3,
      "sosFullRank": 9,
      "sosPlayoffRank": 3
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/r8b4oghjwhw8x9nv1wbs",
    "lastYear": {
      "type": "skill",
      "games": 15,
      "halfPprPpg": 7.13,
      "halfPprTotal": 106.9,
      "posRank2025": 23,
      "targets": 69,
      "receptions": 49,
      "carries": 0,
      "targetShare": 0.126838235294118,
      "airYardsShare": 0.137263528376595,
      "wopr": 0.286341822804793,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 177,
    "name": "Ryan Flournoy",
    "team": "DAL",
    "teamName": "Dallas Cowboys",
    "position": "WR",
    "yahooAvg": 195.5,
    "yahooAnalysts": {
      "Boone": 158,
      "Smyth": null,
      "Harmon": 176,
      "Pianowski": 153,
      "Winks": 182,
      "Norris": 148
    },
    "team_context": {
      "winTotal": 8.84,
      "winTotalRank": 17,
      "offRank": 5,
      "offRating": 86.0,
      "olRank": 17,
      "dlRank": 17,
      "defRank": 28,
      "defRating": 73.9,
      "sosFullRank": 20,
      "sosPlayoffRank": 29
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/tqwq3cgpqu7j9hzoyicx",
    "lastYear": {
      "type": "skill",
      "games": 15,
      "halfPprPpg": 6.27,
      "halfPprTotal": 94.0,
      "posRank2025": 64,
      "targets": 56,
      "receptions": 40,
      "carries": 4,
      "targetShare": 0.0922570016474465,
      "airYardsShare": 0.0919313474058,
      "wopr": 0.20273744565523,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 178,
    "name": "Cameron Dicker",
    "team": "LAC",
    "teamName": "Los Angeles Chargers",
    "position": "K",
    "yahooAvg": 187.7,
    "yahooAnalysts": {
      "Boone": 227,
      "Smyth": 191,
      "Harmon": 190,
      "Pianowski": 200,
      "Winks": 143,
      "Norris": 175
    },
    "team_context": {
      "winTotal": 9.89,
      "winTotalRank": 8,
      "offRank": 14,
      "offRating": 82.4,
      "olRank": 7,
      "dlRank": 21,
      "defRank": 10,
      "defRating": 82.3,
      "sosFullRank": 9,
      "sosPlayoffRank": 3
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/fvkop13kntnwv3amucpf",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 10.0,
      "halfPprTotal": 170,
      "posRank2025": 7,
      "targets": 0,
      "receptions": 0,
      "carries": 0,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 179,
    "name": "Mike Washington Jr.",
    "team": "LV",
    "teamName": "Las Vegas Raiders",
    "position": "RB",
    "yahooAvg": 187.7,
    "yahooAnalysts": {
      "Boone": 155,
      "Smyth": 157,
      "Harmon": 187,
      "Pianowski": 191,
      "Winks": 211,
      "Norris": 225
    },
    "team_context": {
      "winTotal": 5.83,
      "winTotalRank": 29,
      "offRank": 29,
      "offRating": 72.3,
      "olRank": 18,
      "dlRank": 27,
      "defRank": 25,
      "defRating": 75.1,
      "sosFullRank": 7,
      "sosPlayoffRank": 10
    },
    "image": null,
    "lastYear": {
      "type": "rookie"
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 180,
    "name": "AJ Barner",
    "team": "SEA",
    "teamName": "Seattle Seahawks",
    "position": "TE",
    "yahooAvg": 187.8,
    "yahooAnalysts": {
      "Boone": 182,
      "Smyth": 222,
      "Harmon": 207,
      "Pianowski": 179,
      "Winks": 185,
      "Norris": 152
    },
    "team_context": {
      "winTotal": 10.96,
      "winTotalRank": 2,
      "offRank": 4,
      "offRating": 86.5,
      "olRank": 15,
      "dlRank": 5,
      "defRank": 1,
      "defRating": 89.6,
      "sosFullRank": 14,
      "sosPlayoffRank": 31
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/i0esiguve9if4ts5mm1q",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 7.14,
      "halfPprTotal": 121.3,
      "posRank2025": 22,
      "targets": 68,
      "receptions": 52,
      "carries": 10,
      "targetShare": 0.149450549450549,
      "airYardsShare": 0.0788844621513944,
      "wopr": 0.2793949476818,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 181,
    "name": "Minnesota Vikings",
    "team": "MIN",
    "teamName": "Minnesota Vikings",
    "position": "DST",
    "yahooAvg": 188.5,
    "yahooAnalysts": {
      "Boone": 255,
      "Smyth": 178,
      "Harmon": 186,
      "Pianowski": 183,
      "Winks": 146,
      "Norris": 183
    },
    "team_context": {
      "winTotal": 8.41,
      "winTotalRank": 18,
      "offRank": 24,
      "offRating": 76.6,
      "olRank": 12,
      "dlRank": 20,
      "defRank": 17,
      "defRating": 80.2,
      "sosFullRank": 11,
      "sosPlayoffRank": 1
    },
    "image": null,
    "lastYear": {
      "type": "dst",
      "ppg": 8.0,
      "posRank2025": 5
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 182,
    "name": "Cam Little",
    "team": "JAC",
    "teamName": "Jacksonville Jaguars",
    "position": "K",
    "yahooAvg": 191.0,
    "yahooAnalysts": {
      "Boone": 238,
      "Smyth": 192,
      "Harmon": 198,
      "Pianowski": 199,
      "Winks": 142,
      "Norris": 177
    },
    "team_context": {
      "winTotal": 9.44,
      "winTotalRank": 14,
      "offRank": 17,
      "offRating": 80.8,
      "olRank": 30,
      "dlRank": 15,
      "defRank": 11,
      "defRating": 82.0,
      "sosFullRank": 22,
      "sosPlayoffRank": 6
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/mc9goepr7mglrx6ek1fi",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 9.65,
      "halfPprTotal": 164,
      "posRank2025": 9,
      "targets": 0,
      "receptions": 0,
      "carries": 0,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 183,
    "name": "Pittsburgh Steelers",
    "team": "PIT",
    "teamName": "Pittsburgh Steelers",
    "position": "DST",
    "yahooAvg": 191.0,
    "yahooAnalysts": {
      "Boone": 240,
      "Smyth": 186,
      "Harmon": 183,
      "Pianowski": 194,
      "Winks": 147,
      "Norris": 196
    },
    "team_context": {
      "winTotal": 8.28,
      "winTotalRank": 20,
      "offRank": 23,
      "offRating": 77.6,
      "olRank": 14,
      "dlRank": 7,
      "defRank": 9,
      "defRating": 83.4,
      "sosFullRank": 19,
      "sosPlayoffRank": 8
    },
    "image": null,
    "lastYear": {
      "type": "dst",
      "ppg": 7.6,
      "posRank2025": 9
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 184,
    "name": "Baltimore Ravens",
    "team": "BAL",
    "teamName": "Baltimore Ravens",
    "position": "DST",
    "yahooAvg": 191.2,
    "yahooAnalysts": {
      "Boone": 228,
      "Smyth": 189,
      "Harmon": 170,
      "Pianowski": 205,
      "Winks": 156,
      "Norris": 199
    },
    "team_context": {
      "winTotal": 10.8,
      "winTotalRank": 4,
      "offRank": 8,
      "offRating": 85.4,
      "olRank": 24,
      "dlRank": 10,
      "defRank": 15,
      "defRating": 80.5,
      "sosFullRank": 24,
      "sosPlayoffRank": 22
    },
    "image": null,
    "lastYear": {
      "type": "dst",
      "ppg": 5.7,
      "posRank2025": 19
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 185,
    "name": "Dontayvion Wicks",
    "team": "PHI",
    "teamName": "Philadelphia Eagles",
    "position": "WR",
    "yahooAvg": 201.2,
    "yahooAnalysts": {
      "Boone": 160,
      "Smyth": null,
      "Harmon": 133,
      "Pianowski": 218,
      "Winks": 181,
      "Norris": 159
    },
    "team_context": {
      "winTotal": 9.99,
      "winTotalRank": 6,
      "offRank": 11,
      "offRating": 84.0,
      "olRank": 2,
      "dlRank": 2,
      "defRank": 5,
      "defRating": 84.4,
      "sosFullRank": 23,
      "sosPlayoffRank": 26
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/v1lt8kpvkn0qw5elyaoz",
    "lastYear": {
      "type": "skill",
      "games": 13,
      "halfPprPpg": 4.68,
      "halfPprTotal": 60.8,
      "posRank2025": 91,
      "targets": 46,
      "receptions": 30,
      "carries": 1,
      "targetShare": 0.1,
      "airYardsShare": 0.12070978286248,
      "wopr": 0.234496848003736,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 186,
    "name": "Terrance Ferguson",
    "team": "LAR",
    "teamName": "Los Angeles Rams",
    "position": "TE",
    "yahooAvg": 193.0,
    "yahooAnalysts": {
      "Boone": 184,
      "Smyth": 169,
      "Harmon": 179,
      "Pianowski": 231,
      "Winks": 223,
      "Norris": 172
    },
    "team_context": {
      "winTotal": 11.13,
      "winTotalRank": 1,
      "offRank": 3,
      "offRating": 88.0,
      "olRank": 11,
      "dlRank": 3,
      "defRank": 2,
      "defRating": 86.2,
      "sosFullRank": 13,
      "sosPlayoffRank": 7
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/w5o0s5yf6j5dsmiwdtfg",
    "lastYear": {
      "type": "skill",
      "games": 11,
      "halfPprPpg": 4.24,
      "halfPprTotal": 46.6,
      "posRank2025": 41,
      "targets": 25,
      "receptions": 11,
      "carries": 1,
      "targetShare": 0.0430292598967298,
      "airYardsShare": 0.0842981186685962,
      "wopr": 0.123552572913112,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 187,
    "name": "Jacksonville Jaguars",
    "team": "JAC",
    "teamName": "Jacksonville Jaguars",
    "position": "DST",
    "yahooAvg": 193.2,
    "yahooAnalysts": {
      "Boone": 256,
      "Smyth": 185,
      "Harmon": 192,
      "Pianowski": 184,
      "Winks": 145,
      "Norris": 197
    },
    "team_context": {
      "winTotal": 9.44,
      "winTotalRank": 14,
      "offRank": 17,
      "offRating": 80.8,
      "olRank": 30,
      "dlRank": 15,
      "defRank": 11,
      "defRating": 82.0,
      "sosFullRank": 22,
      "sosPlayoffRank": 6
    },
    "image": null,
    "lastYear": {
      "type": "dst",
      "ppg": 8.5,
      "posRank2025": 3
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 188,
    "name": "Emmett Johnson",
    "team": "KC",
    "teamName": "Kansas City Chiefs",
    "position": "RB",
    "yahooAvg": 194.0,
    "yahooAnalysts": {
      "Boone": 175,
      "Smyth": 160,
      "Harmon": 180,
      "Pianowski": 175,
      "Winks": 265,
      "Norris": 209
    },
    "team_context": {
      "winTotal": 9.7,
      "winTotalRank": 13,
      "offRank": 13,
      "offRating": 83.2,
      "olRank": 8,
      "dlRank": 12,
      "defRank": 8,
      "defRating": 83.8,
      "sosFullRank": 5,
      "sosPlayoffRank": 12
    },
    "image": null,
    "lastYear": {
      "type": "rookie"
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 189,
    "name": "T.J. Hockenson",
    "team": "MIN",
    "teamName": "Minnesota Vikings",
    "position": "TE",
    "yahooAvg": 196.2,
    "yahooAnalysts": {
      "Boone": 196,
      "Smyth": 153,
      "Harmon": 233,
      "Pianowski": 209,
      "Winks": 219,
      "Norris": 167
    },
    "team_context": {
      "winTotal": 8.41,
      "winTotalRank": 18,
      "offRank": 24,
      "offRating": 76.6,
      "olRank": 12,
      "dlRank": 20,
      "defRank": 17,
      "defRating": 80.2,
      "sosFullRank": 11,
      "sosPlayoffRank": 1
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/rs8o65x0u0n9xzde0fd6",
    "lastYear": {
      "type": "skill",
      "games": 15,
      "halfPprPpg": 5.82,
      "halfPprTotal": 87.3,
      "posRank2025": 30,
      "targets": 66,
      "receptions": 51,
      "carries": 1,
      "targetShare": 0.141025641025641,
      "airYardsShare": 0.08756986957679,
      "wopr": 0.272837370242215,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 190,
    "name": "Omar Cooper Jr.",
    "team": "NYJ",
    "teamName": "New York Jets",
    "position": "WR",
    "yahooAvg": 208.0,
    "yahooAnalysts": {
      "Boone": 165,
      "Smyth": null,
      "Harmon": 197,
      "Pianowski": 168,
      "Winks": 198,
      "Norris": 164
    },
    "team_context": {
      "winTotal": 5.44,
      "winTotalRank": 30,
      "offRank": 28,
      "offRating": 72.7,
      "olRank": 21,
      "dlRank": 16,
      "defRank": 20,
      "defRating": 77.9,
      "sosFullRank": 12,
      "sosPlayoffRank": 18
    },
    "image": null,
    "lastYear": {
      "type": "rookie"
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 191,
    "name": "Jason Myers",
    "team": "SEA",
    "teamName": "Seattle Seahawks",
    "position": "K",
    "yahooAvg": 200.8,
    "yahooAnalysts": {
      "Boone": 239,
      "Smyth": 188,
      "Harmon": 246,
      "Pianowski": 201,
      "Winks": 155,
      "Norris": 176
    },
    "team_context": {
      "winTotal": 10.96,
      "winTotalRank": 2,
      "offRank": 4,
      "offRating": 86.5,
      "olRank": 15,
      "dlRank": 5,
      "defRank": 1,
      "defRating": 89.6,
      "sosFullRank": 14,
      "sosPlayoffRank": 31
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/zcd7q9loflr0t5bsvzig",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 11.88,
      "halfPprTotal": 202,
      "posRank2025": 2,
      "targets": 0,
      "receptions": 0,
      "carries": 0,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 192,
    "name": "Los Angeles Chargers",
    "team": "LAC",
    "teamName": "Los Angeles Chargers",
    "position": "DST",
    "yahooAvg": 201.0,
    "yahooAnalysts": {
      "Boone": 257,
      "Smyth": 182,
      "Harmon": 204,
      "Pianowski": 189,
      "Winks": 176,
      "Norris": 198
    },
    "team_context": {
      "winTotal": 9.89,
      "winTotalRank": 8,
      "offRank": 14,
      "offRating": 82.4,
      "olRank": 7,
      "dlRank": 21,
      "defRank": 10,
      "defRating": 82.3,
      "sosFullRank": 9,
      "sosPlayoffRank": 3
    },
    "image": null,
    "lastYear": {
      "type": "dst",
      "ppg": 6.5,
      "posRank2025": 14
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 193,
    "name": "Pat Bryant",
    "team": "DEN",
    "teamName": "Denver Broncos",
    "position": "WR",
    "yahooAvg": 210.2,
    "yahooAnalysts": {
      "Boone": 161,
      "Smyth": null,
      "Harmon": 216,
      "Pianowski": 152,
      "Winks": 215,
      "Norris": 161
    },
    "team_context": {
      "winTotal": 9.77,
      "winTotalRank": 11,
      "offRank": 16,
      "offRating": 81.2,
      "olRank": 1,
      "dlRank": 4,
      "defRank": 4,
      "defRating": 84.6,
      "sosFullRank": 15,
      "sosPlayoffRank": 19
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/n91hznzkfpftxhqt1qd9",
    "lastYear": {
      "type": "skill",
      "games": 13,
      "halfPprPpg": 4.56,
      "halfPprTotal": 59.3,
      "posRank2025": 93,
      "targets": 49,
      "receptions": 31,
      "carries": 0,
      "targetShare": 0.0839041095890411,
      "airYardsShare": 0.0913547237076649,
      "wopr": 0.189804470978927,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 194,
    "name": "Eddy Pineiro",
    "team": "SF",
    "teamName": "San Francisco 49ers",
    "position": "K",
    "yahooAvg": 202.5,
    "yahooAnalysts": {
      "Boone": 241,
      "Smyth": 195,
      "Harmon": 211,
      "Pianowski": 210,
      "Winks": 166,
      "Norris": 192
    },
    "team_context": {
      "winTotal": 9.83,
      "winTotalRank": 10,
      "offRank": 9,
      "offRating": 85.0,
      "olRank": 10,
      "dlRank": 8,
      "defRank": 12,
      "defRating": 81.9,
      "sosFullRank": 18,
      "sosPlayoffRank": 28
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/v3vtl2t4dfzkueanjfwc",
    "lastYear": {
      "type": "skill",
      "games": 14,
      "halfPprPpg": 10.0,
      "halfPprTotal": 140,
      "posRank2025": 6,
      "targets": 0,
      "receptions": 0,
      "carries": 0,
      "targetShare": 0.0,
      "airYardsShare": 0.0,
      "wopr": 0.0,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 195,
    "name": "Jauan Jennings",
    "team": "MIN",
    "teamName": "Minnesota Vikings",
    "position": "WR",
    "yahooAvg": 203.0,
    "yahooAnalysts": {
      "Boone": 218,
      "Smyth": 170,
      "Harmon": 250,
      "Pianowski": 165,
      "Winks": 202,
      "Norris": 213
    },
    "team_context": {
      "winTotal": 8.41,
      "winTotalRank": 18,
      "offRank": 24,
      "offRating": 76.6,
      "olRank": 12,
      "dlRank": 20,
      "defRank": 17,
      "defRating": 80.2,
      "sosFullRank": 11,
      "sosPlayoffRank": 1
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/ben8kbygzzlid6ltmdum",
    "lastYear": {
      "type": "skill",
      "games": 15,
      "halfPprPpg": 9.72,
      "halfPprTotal": 145.8,
      "posRank2025": 31,
      "targets": 90,
      "receptions": 55,
      "carries": 0,
      "targetShare": 0.163636363636364,
      "airYardsShare": 0.210661080074488,
      "wopr": 0.392917301506687,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 196,
    "name": "Kenyon Sadiq",
    "team": "NYJ",
    "teamName": "New York Jets",
    "position": "TE",
    "yahooAvg": 204.5,
    "yahooAnalysts": {
      "Boone": 164,
      "Smyth": 155,
      "Harmon": 224,
      "Pianowski": 255,
      "Winks": 260,
      "Norris": 169
    },
    "team_context": {
      "winTotal": 5.44,
      "winTotalRank": 30,
      "offRank": 28,
      "offRating": 72.7,
      "olRank": 21,
      "dlRank": 16,
      "defRank": 20,
      "defRating": 77.9,
      "sosFullRank": 12,
      "sosPlayoffRank": 18
    },
    "image": null,
    "lastYear": {
      "type": "rookie"
    },
    "injury": {
      "status": "Recovering",
      "note": "Setback from hernia surgery; still expected to be ready for Week 1.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 197,
    "name": "Kansas City Chiefs",
    "team": "KC",
    "teamName": "Kansas City Chiefs",
    "position": "DST",
    "yahooAvg": 204.8,
    "yahooAnalysts": {
      "Boone": 259,
      "Smyth": 193,
      "Harmon": 181,
      "Pianowski": 204,
      "Winks": 191,
      "Norris": 201
    },
    "team_context": {
      "winTotal": 9.7,
      "winTotalRank": 13,
      "offRank": 13,
      "offRating": 83.2,
      "olRank": 8,
      "dlRank": 12,
      "defRank": 8,
      "defRating": 83.8,
      "sosFullRank": 5,
      "sosPlayoffRank": 12
    },
    "image": null,
    "lastYear": {
      "type": "dst",
      "ppg": 5.4,
      "posRank2025": 22
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 198,
    "name": "Tre' Harris",
    "team": "LAC",
    "teamName": "Los Angeles Chargers",
    "position": "WR",
    "yahooAvg": 214.2,
    "yahooAnalysts": {
      "Boone": 157,
      "Smyth": null,
      "Harmon": 237,
      "Pianowski": 190,
      "Winks": 183,
      "Norris": 162
    },
    "team_context": {
      "winTotal": 9.89,
      "winTotalRank": 8,
      "offRank": 14,
      "offRating": 82.4,
      "olRank": 7,
      "dlRank": 21,
      "defRank": 10,
      "defRating": 82.3,
      "sosFullRank": 9,
      "sosPlayoffRank": 3
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/v5ofh8jggzo8rygtpwl7",
    "lastYear": {
      "type": "skill",
      "games": 16,
      "halfPprPpg": 3.4,
      "halfPprTotal": 54.4,
      "posRank2025": 118,
      "targets": 43,
      "receptions": 30,
      "carries": 2,
      "targetShare": 0.0790441176470588,
      "airYardsShare": 0.0875494940607127,
      "wopr": 0.179850822313087,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 199,
    "name": "Dalton Schultz",
    "team": "HOU",
    "teamName": "Houston Texans",
    "position": "TE",
    "yahooAvg": 205.2,
    "yahooAnalysts": {
      "Boone": 229,
      "Smyth": 224,
      "Harmon": 201,
      "Pianowski": 188,
      "Winks": 221,
      "Norris": 168
    },
    "team_context": {
      "winTotal": 9.85,
      "winTotalRank": 9,
      "offRank": 19,
      "offRating": 79.1,
      "olRank": 27,
      "dlRank": 1,
      "defRank": 3,
      "defRating": 85.8,
      "sosFullRank": 26,
      "sosPlayoffRank": 32
    },
    "image": "https://static.www.nfl.com/image/upload/f_auto,q_auto/league/ym8sbkev8l4scnrc0vd8",
    "lastYear": {
      "type": "skill",
      "games": 17,
      "halfPprPpg": 8.04,
      "halfPprTotal": 136.7,
      "posRank2025": 17,
      "targets": 106,
      "receptions": 82,
      "carries": 0,
      "targetShare": 0.191681735985533,
      "airYardsShare": 0.138300104931794,
      "wopr": 0.384332677430556,
      "note": null
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  },
  {
    "rank": 200,
    "name": "Nicholas Singleton",
    "team": "TEN",
    "teamName": "Tennessee Titans",
    "position": "RB",
    "yahooAvg": 208.2,
    "yahooAnalysts": {
      "Boone": 135,
      "Smyth": 177,
      "Harmon": 199,
      "Pianowski": 235,
      "Winks": 279,
      "Norris": 224
    },
    "team_context": {
      "winTotal": 6.37,
      "winTotalRank": 27,
      "offRank": 31,
      "offRating": 68.8,
      "olRank": 29,
      "dlRank": 22,
      "defRank": 31,
      "defRating": 72.3,
      "sosFullRank": 25,
      "sosPlayoffRank": 13
    },
    "image": null,
    "lastYear": {
      "type": "rookie"
    },
    "injury": {
      "status": "None reported",
      "note": "No notable camp/preseason injury news found.",
      "asOf": "2026-08-13"
    },
    "notes": null
  }
];
