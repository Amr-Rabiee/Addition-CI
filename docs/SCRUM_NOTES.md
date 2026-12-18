# Scrum notes

The team did not hold long formal meetings. It met in its group chat, in voice messages and in the lab. These notes record those meetings as Scrum events. Each date and decision below comes from the team chat, the issues and the pull requests. Dates are in Egypt time.

## Development process: Agile (Scrum)

The team used an agile process, Scrum, not the waterfall model.

Why Agile and not waterfall:

- **The requirements changed while we worked.** Waterfall needs all the requirements fixed at the start. Ours changed in both phases (see the list below), and each change only meant new issues in the backlog, not a new plan.
- **Short deadlines.** Each phase had about one week. Scrum let us deliver a small working version first and add to it.
- **Working software at every step.** Every pull request kept `main` working: the tests and CI ran on each change, and the live website updates after every merge.
- **Feedback from the lab engineer.** After each discussion or lab, the feedback became new items in the backlog for the next sprint.
- **A small team.** Three people can plan in the group chat and review each other's work without long documents first.

How the requirements changed (the evidence):

| When | What changed | Where to see it |
| --- | --- | --- |
| Sprint 1 | The first version used a menu (choose 1 to 4, then type two numbers). The team changed it so the user types the whole expression, such as `2 + 3`. The menu was removed. | Issue #2, PR #13 |
| Sprint 1 | Testing found that `nan`, `inf` and very large numbers were accepted. New requirements: refuse them with a clear message. | Issue #3, PR #15 |
| Sprint 2 | The plan had a simple web page. The lab engineer asked for a full front end in HTML, CSS and JavaScript, so the page was rebuilt and Python became the back end. | Issues #28 to #38 |
| Sprint 2 | New features were added to the backlog during the sprint: scientific functions, Graph, Table, Matrix, Vector, Equation and Base-N modes. | Issues #28 to #38, #65 |
| Sprint 2 | The planned hosting did not work (one service asked for a bank card, one refused the student account), so the website moved to PythonAnywhere. | [Sprint log](SPRINT_LOG.md), PR #27 |

How Scrum was used:

- **Product backlog**: the issues on the project board, with labels, priorities and owners.
- **Sprints**: two sprints, one for each phase. Each sprint is a GitHub milestone.
- **Sprint planning**: the tasks were split so that each member had their own issues.
- **Daily updates**: short updates in the group chat instead of a daily stand-up in person.
- **Sprint review**: the discussion with the lab engineer at the end of each phase.
- **Retrospective**: what went well and what to improve, written at the end of each sprint below.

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

## Meeting minutes

Each meeting below happened in the team's group chat or at the university. Each one lists who attended, when, what was already done, the problems and how they were solved, and the next part with its owners. Times are in Egypt time.

### Meeting 1: start of issue #2 (25 November 2026, 10:30 PM to 12:00 AM, online)

- **Attended**: Amr-Rabiee, anader2324. LoaayAhmed was busy that day.
- **Done before**: the calculator, its unit tests and CI were merged (#12).
- **Problems and solutions**: the team went over the Git basics and the steps to clone the repository and make a branch. The project board link did not open at first; it opened after it was sent again.
- **Next part**: anader2324 works on issue #2 on the branch `feature/expression-input` and moves its card to In Progress. LoaayAhmed takes #3 and #4 after. The PR was opened the same night (#13).

### Meeting 2: getting ready for the Phase 1 discussion (27 November 2026, 2:12 PM to 2:17 PM, online)

- **Attended**: Amr-Rabiee, LoaayAhmed.
- **Done before**: #2, #3 and #4 were finished (PRs #13, #14, #15).
- **Problems and solutions**: the team was not sure about the discussion time and place. Amr-Rabiee emailed the lab engineer to confirm, and the team agreed to follow the course announcements.
- **Next part**: every member reviews the whole project and asks about anything not clear. Amr-Rabiee shares the screen in the discussion.

### Meeting 3: Phase 1 discussion (30 November 2026, about 12:15 PM, at the university)

- **Attended**: Amr-Rabiee, anader2324, LoaayAhmed, with the lab engineer.
- **Done before**: all Phase 1 issues were closed and CI was green.
- **Problems and solutions**: none. The team presented the working demo.
- **Next part**: wait for the Phase 2 requirements.

### Meeting 4: Phase 2 planning (10 December 2026, 4:07 PM to 4:14 PM and 7:53 PM to 8:06 PM, online)

- **Attended**: Amr-Rabiee, anader2324, LoaayAhmed.
- **Done before**: Phase 1 was finished and graded.
- **Problems and solutions**: the discussion slot had to be booked by form before the deadline, and the form did not show times. anader2324 could not attend on Wednesday from 11:30 to 2:30. Amr-Rabiee filled the form with the team names and IDs.
- **Next part**: the Phase 2 plan was sent. Each member takes at least two features: anader2324 power (#5), square root (#6) and the UML diagrams (#10); LoaayAhmed history (#7), modulo (#21) and the SRS (#11); Amr-Rabiee the web page (#8) and the deployment (#9). Team deadline: 17 December.

### Meeting 5: Phase 2 progress (12 December 2026, 1:42 AM to 2:39 AM and 8:57 PM to 9:02 PM, online)

- **Attended**: Amr-Rabiee, anader2324 (night); Amr-Rabiee, anader2324, LoaayAhmed (evening).
- **Done before**: LoaayAhmed's PRs were merged (#18, #19, #20, #22). Power was merged (#23).
- **Problems and solutions**: the power feature crashed on `0 ^ -1`, `-8 ^ 0.5` and `10 ^ 400`; anader2324 fixed them. The UML pictures still showed temporary PR labels; anader2324 removed them.
- **Next part**: LoaayAhmed reviews #24 and #25. Amr-Rabiee opens the web page (#26) and the deployment (#27). The Phase 2 discussion is the next week.

### Meeting 6: booking the Phase 2 discussion (17 December 2026, 6:26 PM to 6:38 PM, online)

- **Attended**: Amr-Rabiee, LoaayAhmed. LoaayAhmed was asked to call anader2324 to confirm the time.
- **Done before**: all Phase 2 PRs were merged and the milestone was closed.
- **Problems and solutions**: LoaayAhmed had something at 3 PM, so the time moved earlier.
- **Next part**: the discussion is on Monday 21 December at 2:20 PM. Each member prepares to explain their own features.
