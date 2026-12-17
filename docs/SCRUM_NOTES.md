# Scrum notes

The team did not hold long formal meetings. It met in its group chat, in voice messages and in the lab. These notes record those meetings as Scrum events. Each date and decision below comes from the team chat, the issues and the pull requests. Dates are in Egypt time.

## Roles

| Member | Scrum role |
| --- | --- |
| Amr-Rabiee | Team lead. Product owner (keeps the backlog and its priorities) and Scrum master (plans the sprints and removes blockers) |
| anader2324 | Developer |
| LoaayAhmed | Developer |

The backlog is the list of issues on the [project board](https://github.com/users/Amr-Rabiee/projects/1). Each sprint is a GitHub milestone. The sprint dates match the [sprint log](SPRINT_LOG.md).

## Sprint 1: working demo (24 to 27 November 2026)

Sprint goal: a working calculator with unit tests, CI and a review on every pull request (milestone "Phase 1 - Working Demo").

### Sprint planning, 21 to 24 November

- 21 November: the team agreed to build a calculator. The lab engineer had approved the idea. Everyone accepted.
- 23 November: each member sent their GitHub username so they could join the repository.
- 24 November: the repository and the backlog were ready. The tasks were split:
  - Amr-Rabiee: the calculator, unit tests and CI (#1).
  - anader2324: typing full expressions such as `2 + 3` (#2).
  - LoaayAhmed: refusing `nan` and `inf` (#3) and the Windows section of the README (#4).
- The team agreed that every change goes through a pull request that another member reviews.

### Stand-ups in the group chat, 25 to 27 November

The team could not meet every day, so each member posted short updates in the group chat.

- 25 November: LoaayAhmed was busy, so the order changed. anader2324 started #2 the same day. Amr-Rabiee helped with the Git setup, and anader2324 moved #2 to In Progress on the board.
- 26 November: anader2324 opened PR #13 and LoaayAhmed opened PR #14. The team reviewed both.
- 27 November: LoaayAhmed finished #3 (PR #15). Amr-Rabiee fixed the CI demo (PR #16). The team agreed that every member reviews the whole project before the discussion and understands every part of it.

### Sprint review, 30 November

- The team presented the working demo in the Phase 1 discussion at the university.

### Sprint retrospective

- Went well: every member had their own task, branch and pull request. CI caught problems before merging.
- To improve: members had other deadlines on the same days, so the team kept changing the order of tasks. The date and the place of the discussion caused confusion (28 and 29 November). Action for the next sprint: check the course announcements and confirm every date in the group.

## Sprint 2: more features and live deployment (11 to 17 December 2026)

Sprint goal: at least two features for each member, the documents, the UML diagrams and a live website deployed by GitHub Actions (milestone "Phase 2 - Final").

### Sprint planning, 6 to 11 December

- 6 December: the team agreed to plan Phase 2 together.
- 10 December: the team booked a Phase 2 discussion slot with the form and sent the Phase 2 plan. Each member takes at least two features:
  - anader2324: power (#5), square root (#6) and UML diagrams (#10).
  - LoaayAhmed: calculation history (#7), modulo (#21, opened on 11 December) and the SRS (#11).
  - Amr-Rabiee: the web page (#8) and the live deployment (#9).

### Stand-ups in the group chat, 11 to 14 December

- 11 December: LoaayAhmed's three PRs (#18, #19, #20) were reviewed and merged. LoaayAhmed then updated the README (#22).
- 12 December: Amr-Rabiee asked for fixes in the power feature (`0 ^ -1`, `-8 ^ 0.5`, `10 ^ 400`). anader2324 fixed them and reported that power, square root and the UML were done. LoaayAhmed reviewed #24 and #25. Amr-Rabiee opened the web page (#26) and the deployment (#27). The site went live. After the live deployment, Amr-Rabiee added items to the backlog for the scientific features and the full front end (issues #28 to #38).
- 13 December: Amr-Rabiee opened the new layout, design and natural input PRs and asked for reviews. anader2324 updated the Base-N branch (#56) to the latest `main`.
- 14 December: 168 tests passed. The team reviewed the last PRs: Base-N (#56), the documents (#66), the empty start screen (#68) and the README fix (#70).

### Sprint review, 17 December

- 17 December: all PRs were merged and the Phase 2 milestone was closed. The team discussed booking Monday 21 December, around 3 PM, for the Phase 2 discussion.

### Sprint retrospective

- Went well: every feature had an issue, a branch, a pull request and a review. Reviews found real bugs, for example in the power feature.
- To improve: some PRs waited for a review for a day because members were busy. A PR description must link the right issue (PR #18 first linked itself). Action: agree on review times at the start of each sprint, and check that every PR says `Closes #` with the right issue.
