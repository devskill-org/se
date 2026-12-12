// Comprehensive Full Stack Engineering Curriculum Data

const CURRICULUM_DATA = {
  phases: [
    {
      id: "phase-1",
      name: "Phase 1: Developer Environment & Linux Foundations",
      duration: "Weeks 1 - 2",
      description: "Mastering the developer's core workstation: Linux process lifecycle, streams, pipes, Git version control, and practical GitHub project workflows.",
      modules: [
        {
          id: "linux-cli",
          title: "Linux & Shell Fundamentals",
          category: "Missing Core",
          badge: "Crucial",
          icon: "🐧",
          summary: "Process lifecycle, background execution, standard streams, real-time log streaming, and troubleshooting commands.",
          whyItMatters: "Every backend server, container, and CI runner operates on Linux. Engineers who lack shell fluency struggle to diagnose live process crashes, investigate open ports, or monitor production logs.",
          mentalModel: "In Unix, 'everything is a file'. Programs read from standard input (stdin 0), write to standard output (stdout 1), and report errors on standard error (stderr 2). A process runs in memory with a unique PID, receives OS signals (SIGTERM/SIGKILL), and communicates through file descriptors and network sockets.",
          keyConcepts: [
            {
              name: "Process Lifecycle & Background Jobs",
              desc: "Foreground vs background execution (`&`), Process IDs (PID), parent/child processes, and job control (`jobs`, `fg`, `bg`)."
            },
            {
              name: "Standard Streams & Redirection",
              desc: "stdin (0), stdout (1), stderr (2). Redirecting output (`>`), appending (`>>`), combining streams (`2>&1`), and sending to the null device (`> /dev/null`)."
            },
            {
              name: "OS Signals & Termination",
              desc: "Graceful shutdown with SIGTERM (15), force kill with SIGKILL (9), hangup with SIGHUP (1), and process probing with `kill -0 <PID>`."
            },
            {
              name: "File Descriptors & Sockets",
              desc: "How processes bind to network ports, tracking open sockets with `lsof` and `ss`, and inspecting `/proc/<PID>/` runtime data."
            },
            {
              name: "Live Log Streaming & Pipes",
              desc: "Following append-only files with `tail -f`, piping into `grep --line-buffered`, and combining stream filters like `awk`, `cut`, and `sort`."
            },
            {
              name: "Built-in Documentation: man & --help",
              desc: "Every standard Linux utility includes built-in documentation. Use `man <command>` for complete reference manuals, `<command> --help` or `-h` for quick argument summaries, and `help <builtin>` for shell built-ins. Manuals open in a pager (`less`): type `/pattern` to search forward, `n` / `N` for next/previous match, and `q` to exit."
            }
          ],
          commands: [
            {
              cmd: "python3 -u -m http.server 8080 > app.log 2>&1 &",
              desc: "Start an unbuffered HTTP server on port 8080 in background, redirecting stdout & stderr to app.log"
            },
            {
              cmd: "lsof -i :8080",
              desc: "Check which process is listening on port 8080 and retrieve its PID"
            },
            {
              cmd: "ps -fp $(lsof -ti :8080)",
              desc: "Inspect the running process hierarchy, user, CPU/memory, and startup arguments"
            },
            {
              cmd: "curl -s -o /dev/null -w \"HTTP %{http_code} | Total time: %{time_total}s\\n\" http://localhost:8080/api/health",
              desc: "Send an HTTP request to the running server, triggering a log entry in app.log"
            },
            {
              cmd: "tail -f app.log | grep --line-buffered \"GET /api/health\"",
              desc: "Stream the log file in real time and filter specifically for health check requests"
            },
            {
              cmd: "kill -15 $(lsof -ti :8080)",
              desc: "Send SIGTERM (15) to gracefully shut down the server process"
            },
            {
              cmd: "lsof -i :8080 || echo \"Port 8080 is clear and process terminated\"",
              desc: "Verify that the process terminated cleanly and the network socket was released"
            },
            {
              cmd: "lsof --help | head -n 12",
              desc: "Quick documentation flag: display syntax synopsis and common options right in the terminal"
            },
            {
              cmd: "man lsof",
              desc: "Open complete reference manual in the 'less' pager. Navigation: '/' to search, 'n' next match, 'q' to exit"
            }
          ],
          labs: [
            {
              title: "Lab 1.1: Hands-on Process & Log Lifecycle",
              goal: "Execute a practical process lifecycle drill from scratch in terminal using the commands above.",
              steps: [
                "Launch a background server on port 8080 logging unbuffered output to `app.log` (`python3 -u -m http.server 8080 > app.log 2>&1 &`).",
                "Inspect the running process and obtain its PID using `lsof -i :8080`.",
                "Open a separate terminal window and run `tail -f app.log` to follow logs in real time.",
                "Send 5 test `curl` requests with custom query parameters (`curl http://localhost:8080/api/health`).",
                "Verify the log entries appear in real time in your streaming terminal.",
                "Gracefully terminate the server with `kill -15` and verify port release with `lsof`."
              ]
            },
            {
              title: "Lab 1.2: Bash Data Processing Pipeline",
              goal: "Use `grep`, `awk`, `cut`, `sort`, and `uniq -c` to parse a mock web server access log to find top 5 requested endpoints and error counts."
            }
          ],
          pitfalls: [
            "Forgetting python output buffering (failing to pass `-u`), which prevents logs from writing to disk in real time.",
            "Using `kill -9` (SIGKILL) immediately instead of `kill -15` (SIGTERM), which prevents the application from closing database connections and flushing file buffers.",
            "Leaving zombie background processes bound to ports, then wondering why restarting a dev server throws `EADDRINUSE`."
          ],
          checkpoint: [
            "I can start a background process with stdout and stderr redirected to a log file.",
            "I can find the PID of any process occupying a port using `lsof -i` and inspect its state with `ps`.",
            "I can stream and filter live log files with `tail -f` and `grep --line-buffered`.",
            "I understand the difference between SIGTERM (15) and SIGKILL (9) and always terminate gracefully first.",
            "I can inspect command documentation with `<cmd> --help` and navigate manuals using `man <cmd>`, `/` to search, and `q` to exit."
          ]
        },
        {
          id: "git-basics",
          title: "Git & GitHub Basics",
          category: "Requested Core",
          badge: "Basic",
          icon: "🐙",
          summary: "GitHub account & 2FA setup, CLI authentication, initializing & cloning repositories, .gitignore hygiene, feature branches, and Pull Requests.",
          whyItMatters: "Before shipping features on an engineering team, you need a reliable way to checkpoint work locally, back up code remotely, and propose changes safely. Proper GitHub account security, `.gitignore` discipline, and everyday branch-and-Pull-Request habits prevent leaked secrets and let you contribute smoothly from Day 1.",
          mentalModel: "Git tracks project snapshots across three local areas: your **Working Directory** (files on disk), the **Staging Index** (`git add` — your next proposed snapshot), and the **Local `.git` Repository** (`git commit` — permanent version history). **GitHub** hosts your **Remote Repository** (`origin`), acting as the shared hub for backups, **Pull Requests** (peer code review), and **Branch Protection**.",
          guides: {
            sectionLabel: "🚀 Step-by-Step Practical Guide: GitHub Setup & Starting a Project",
            icon: "🐙",
            title: "From Zero to Live GitHub Repository & First Pull Request",
            subtitle: "Follow these three foundational workflows to set up a secure GitHub account, connect your terminal, publish a new repository, and ship your first Pull Request.",
            tabs: [
              {
                id: "gh-basic-account",
                icon: "👤",
                label: "1. GitHub Account & Auth Setup",
                banner: {
                  type: "info",
                  icon: "🔐",
                  title: "Modern GitHub Security: Plain Passwords No Longer Work",
                  desc: "GitHub permanently disabled account password authentication for `git push` and `git clone` over HTTPS. Authenticate your terminal using **GitHub CLI (`gh`)** (fastest), **SSH keys** (deep-dived in Phase 2), or a **Fine-Grained Personal Access Token (PAT)**."
                },
                steps: [
                  {
                    title: "Create Your GitHub Account & Pick a Professional Handle",
                    desc: "Visit `https://github.com/signup` and register. Choose a clean, recognizable username (e.g., `alex-dev` or `jsmith`)—it forms every repository URL (`github.com/<username>/<repo>`) you share on resumes and Pull Requests. Verify your email address and add your name/avatar under **Settings → Public profile**."
                  },
                  {
                    title: "Enable Two-Factor Authentication (2FA) & Commit Email Privacy",
                    desc: "1) Open **Settings → Password and authentication** and enable **2FA** via an Authenticator app or Passkey (required by GitHub and engineering orgs). 2) Open **Settings → Emails**, check **\"Keep my email addresses private\"**, and copy your GitHub-provided noreply address (`<id>+<username>@users.noreply.github.com`) so your personal inbox is never exposed in public commit logs."
                  },
                  {
                    title: "Configure Local Git Identity & Modern Defaults",
                    desc: "Set your global `user.name` and `user.email` to match your GitHub account so commits link to your profile, default new repositories to `main`, and auto-link upstream branches on push.",
                    cmd: "git config --global user.name \"Your Full Name\" &&\ngit config --global user.email \"<id>+<username>@users.noreply.github.com\" &&\ngit config --global init.defaultBranch main &&\ngit config --global push.autoSetupRemote true",
                    cmdDesc: "Saves your GitHub-linked author identity and modern defaults into ~/.gitconfig"
                  },
                  {
                    title: "Install GitHub CLI (`gh`) & Authenticate Your Terminal",
                    desc: "Install the official GitHub CLI (`brew install gh` on macOS, or `sudo apt install gh` on Ubuntu/WSL 2) and run `gh auth login`. Select **GitHub.com → HTTPS → Yes (authenticate Git with GitHub credentials) → Login with a web browser**. This configures your OS credential helper automatically.",
                    cmd: "gh auth login && gh auth status",
                    cmdDesc: "Completes browser-based OAuth login, wires Git HTTPS credentials, and verifies active session"
                  }
                ]
              },
              {
                id: "gh-basic-local-first",
                icon: "📁",
                label: "2. Start Project (Local → GitHub)",
                banner: {
                  type: "emerald",
                  icon: "⭐️",
                  title: "Workflow A: Create Locally & Publish to GitHub (Most Common)",
                  desc: "Use this workflow whenever you start coding a new project on your machine and want to publish it to a brand-new GitHub repository."
                },
                steps: [
                  {
                    title: "Create Project Folder & Initialize Local Git Repository",
                    desc: "Create your project directory and run `git init` to initialize the hidden `.git/` object store on branch `main`.",
                    cmd: "mkdir my-fullstack-app && cd my-fullstack-app && git init",
                    cmdDesc: "Creates project directory and initializes an empty local Git repository"
                  },
                  {
                    title: "Create README.md & .gitignore Before Your First Commit",
                    desc: "Always add `.gitignore` **before** staging code so secrets (`.env`), OS junk (`.DS_Store`), and heavy dependency folders (`node_modules/`, `.venv/`) never enter version history.",
                    cmd: "printf \"# My Fullstack App\\n\\nSetup instructions and architecture overview.\\n\" > README.md &&\nprintf \"node_modules/\\n.venv/\\n.env\\n.DS_Store\\ndist/\\n*.log\\n\" > .gitignore",
                    cmdDesc: "Bootstraps project documentation and ignore rules to prevent secret or dependency leaks"
                  },
                  {
                    title: "Verify Status, Stage Files & Make Root Commit",
                    desc: "Run `git status` to verify what will be tracked, stage your starter files into the Index, and create the initial commit.",
                    cmd: "git status && git add . && git commit -m \"chore: initialize project with README and .gitignore\"",
                    cmdDesc: "Stages files and records the root commit snapshot on local 'main'"
                  },
                  {
                    title: "Create GitHub Repository & Push `main` Upstream",
                    desc: "**Option 1 (CLI — 1 command):** Run `gh repo create` below to create the repo on GitHub, attach `origin`, and push `main`. **Option 2 (GitHub Web UI):** Click **+ → New repository** at `github.com/new`, enter `my-fullstack-app`, choose **Public** or **Private**, **leave README / .gitignore / License UNCHECKED**, click **Create repository**, then run `git remote add origin https://github.com/<username>/my-fullstack-app.git && git push -u origin main`.",
                    cmd: "gh repo create my-fullstack-app --public --source=. --remote=origin --push",
                    cmdDesc: "Creates the remote repository on GitHub, links 'origin', and pushes local 'main'"
                  }
                ],
                warning: {
                  title: "Avoid the 'Unrelated Histories' Trap",
                  desc: "When pushing an existing local repo via the GitHub Web UI, **leave \"Add a README file\" unchecked**. Generating a README on GitHub while you already have local commits creates two conflicting root commits, causing `git push` to fail with `rejected - fetch first`."
                }
              },
              {
                id: "gh-basic-clone-pr",
                icon: "🔀",
                label: "3. Clone, Branch & First PR",
                banner: {
                  type: "blue",
                  icon: "🤝",
                  title: "Workflow B: Clone from GitHub & Ship via Feature Pull Requests",
                  desc: "Use this when bootstrapping directly on GitHub (with starter templates/licenses) or joining a team codebase. Production teams protect `main`—every feature or bugfix ships through a short-lived branch and a Pull Request (PR)."
                },
                steps: [
                  {
                    title: "Create Initialized Repo on GitHub (or Pick Team Repo) & Clone",
                    desc: "To start directly on GitHub: visit `github.com/new`, name your repo, **check** *\"Add a README file\"*, pick a `.gitignore` template (e.g., `Node` or `Python`) and an `MIT License`, and click **Create repository**. Then `git clone` it—`origin` and branch tracking are configured automatically.",
                    cmd: "git clone https://github.com/<username>/my-fullstack-app.git && cd my-fullstack-app && git remote -v",
                    cmdDesc: "Clones the remote repository locally and verifies 'origin' fetch/push URLs"
                  },
                  {
                    title: "Protect `main` & Create a Focused Feature Branch",
                    desc: "On GitHub, open **Settings → Rules → Rulesets** (or **Branches**) to require Pull Requests on `main`. Locally, pull the latest `main` and create a descriptive branch (`feat/`, `fix/`, `docs/`, `chore/`).",
                    cmd: "git switch main && git pull && git switch -c feat/health-endpoint",
                    cmdDesc: "Updates local 'main' from GitHub and switches to a new isolated feature branch"
                  },
                  {
                    title: "Review Diffs, Commit Atomically & Push Branch to GitHub",
                    desc: "Inspect exact line edits with `git diff` before staging, write a Conventional Commit explaining *why* the change exists, and push your branch to `origin`.",
                    cmd: "git diff && git add -A && git commit -m \"feat(api): add /health readiness endpoint\" && git push -u origin feat/health-endpoint",
                    cmdDesc: "Reviews changes, creates an atomic commit, and publishes the branch to GitHub"
                  },
                  {
                    title: "Open Pull Request, Pass Review & Sync `main`",
                    desc: "Click **Compare & pull request** on GitHub (or run `gh pr create`), describe what changed and how to test it, review the **Files changed** tab, click **Squash and merge**, and pull the updated `main` locally.",
                    cmd: "gh pr create --title \"feat(api): add /health readiness endpoint\" --body \"Adds /health route for uptime probes.\" &&\n# Once approved and merged on GitHub:\ngit switch main && git pull --prune",
                    cmdDesc: "Opens a GitHub Pull Request from terminal, then syncs local 'main' and prunes merged remote refs"
                  }
                ]
              }
            ]
          },
          keyConcepts: [
            {
              name: "GitHub Account Security & Author Identity",
              desc: "Matching `git config user.email` to your verified (or `@users.noreply.github.com`) GitHub email links commits to your profile. Authenticate terminal Git traffic with `gh auth login`, SSH keys, or Fine-Grained PATs—never plain passwords."
            },
            {
              name: "Git's Three Local Areas",
              desc: "Working Directory (edited files on disk) → Staging Index (`git add` prepares the exact snapshot) → Local `.git` Repository (`git commit` permanently saves the snapshot). Inspect state anytime with `git status` and `git diff`."
            },
            {
              name: "Project Hygiene: .gitignore, README & LICENSE",
              desc: "Every clean repo starts with `README.md` (setup & architecture), `.gitignore` (blocking `.env` secrets, `.DS_Store`, `node_modules/`, `.venv/`), and an explicit `LICENSE` when sharing code publicly."
            },
            {
              name: "Remotes: origin, clone, fetch, pull & push",
              desc: "`git remote -v` maps short aliases like `origin` to your GitHub URL. `git fetch` downloads remote updates without touching working files, `git pull` fetches and integrates updates, and `git push` uploads local commits."
            },
            {
              name: "Feature Branching & Conventional Commits",
              desc: "Keep `main` deployable at all times. Create short-lived branches (`git switch -c feat/login` or `fix/null-check`) and write structured Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`) explaining *why*."
            },
            {
              name: "GitHub Pull Requests & Branch Protection",
              desc: "Pull Requests (PRs) are where teams review diffs, leave inline comments, and run automated checks before code enters `main`. Branch Protection rulesets enforce PR reviews and block direct pushes to `main`."
            }
          ],
          commands: [
            { cmd: "git config --global user.name \"Your Name\" && git config --global user.email \"you@users.noreply.github.com\" && git config --global init.defaultBranch main", desc: "Set global Git author identity matching your GitHub account and default to 'main'" },
            { cmd: "gh auth login && gh auth status", desc: "Authenticate your terminal with GitHub via browser OAuth and verify session" },
            { cmd: "git init && git status", desc: "Initialize a new local Git repository and inspect working tree status" },
            { cmd: "git diff && git diff --staged", desc: "Inspect unstaged file edits vs changes already staged for the next commit" },
            { cmd: "git add . && git commit -m \"chore: initial project structure\"", desc: "Stage files and record a commit snapshot in local history" },
            { cmd: "gh repo create my-project --public --source=. --remote=origin --push", desc: "Create a new GitHub repository from the current folder, link 'origin', and push 'main'" },
            { cmd: "git remote add origin https://github.com/<username>/<repo>.git && git push -u origin main", desc: "Manually connect an existing local repo to an empty GitHub repository and push upstream" },
            { cmd: "git clone https://github.com/<username>/<repo>.git", desc: "Download an existing GitHub repository with 'origin' pre-configured" },
            { cmd: "git switch -c feat/user-auth && git push -u origin feat/user-auth", desc: "Create an isolated feature branch and publish it to GitHub" },
            { cmd: "gh pr create --fill --web", desc: "Draft a GitHub Pull Request pre-filled from your commits and open in browser" },
            { cmd: "git switch main && git pull --prune", desc: "Switch back to 'main', pull merged changes, and clean up deleted remote branch refs" }
          ],
          labs: [
            {
              title: "Lab 2.1: GitHub Account Setup & Publishing Your First Project",
              goal: "Set up a hardened GitHub account, authenticate your terminal, initialize a clean local project, and publish it to a protected GitHub repository.",
              steps: [
                "Create or sign into your GitHub account at `github.com`, enable **2FA**, and copy your private `@users.noreply.github.com` address under **Settings → Emails**.",
                "Configure local Git (`user.name`, `user.email`, `init.defaultBranch main`) and authenticate your terminal with `gh auth login`.",
                "Create a folder `mentorship-sandbox`, run `git init`, and create `README.md` plus a `.gitignore` excluding `.env` and `*.log`.",
                "Create a dummy `.env` file (`API_SECRET=local-dev-only`), run `git status` to confirm `.gitignore` hides it, then stage and commit `README.md` and `.gitignore`.",
                "Publish the repo to GitHub using `gh repo create mentorship-sandbox --public --source=. --remote=origin --push` (or via `github.com/new` + `git remote add origin`).",
                "In your GitHub repo, open **Settings → Rules → Rulesets** (or **Branches**) and create a rule for `main` requiring a Pull Request before merging."
              ]
            },
            {
              title: "Lab 2.2: Feature Branching & Shipping Your First GitHub Pull Request",
              goal: "Practice the everyday developer loop: branching off `main`, reviewing diffs, pushing a branch, opening a Pull Request, and syncing after merge.",
              steps: [
                "Inside `mentorship-sandbox`, verify you are on an up-to-date `main` (`git status`) and create a branch: `git switch -c docs/setup-guide`.",
                "Add a 'Local Development' section to `README.md`, then run `git diff` to inspect your exact line additions before staging.",
                "Stage and commit atomically (`git add README.md && git commit -m \"docs(readme): add local development setup guide\"`), then push with `git push -u origin docs/setup-guide`.",
                "Open a Pull Request on GitHub (`gh pr create` or via the browser banner), add a short description, and self-review your diff in the **Files changed** tab.",
                "Merge the PR on GitHub using **Squash and merge**, delete the remote branch, and run `git switch main && git pull --prune` locally."
              ]
            }
          ],
          pitfalls: [
            "Committing secrets (`.env`, API keys, private keys) or `node_modules/` before adding `.gitignore`—deleting a leaked secret in a later commit does **not** remove it from GitHub history.",
            "Checking \"Add a README file\" on GitHub's New Repository screen when you already made local commits, causing divergent root histories (`! [rejected] main -> main (fetch first)`).",
            "Committing directly onto `main` instead of isolating every change in a focused feature branch (`git switch -c feat/...`).",
            "Running `git add .` blindly without checking `git status` and `git diff` first, accidentally committing temporary debug logs or broken edits."
          ],
          checkpoint: [
            "I have configured my GitHub account with 2FA, private noreply email, matching local `git config`, and terminal authentication (`gh auth status`).",
            "I can explain the difference between Working Directory, Staging Index (`git add`), Local Repository (`git commit`), and Remote (`origin`).",
            "I can initialize a project locally (`git init`, `.gitignore`, `README.md`), publish it to GitHub, and protect `main` with branch rules.",
            "I can clone a repository, create a feature branch, inspect diffs, push to GitHub, open and merge a Pull Request, and sync local `main`."
          ]
        },
        {
          id: "git-advanced",
          title: "Git & GitHub Advanced",
          category: "Requested Core",
          badge: "Advanced",
          icon: "🌿",
          summary: "Commit DAG internals, merge vs rebase, interactive rebase & autosquash, 3-way PR conflict resolution, forks & upstream, bisect, worktrees, and reflog.",
          whyItMatters: "Once multiple engineers push to the same GitHub repository daily, basic `add/commit/push` isn't enough. Mastering Git's commit graph lets you polish messy WIP commits into clean reviewable PRs, untangle concurrent merge conflicts without losing teammates' work, revert bad production deploys safely, and recover from any history mistake in seconds.",
          mentalModel: "Under the hood, `.git/objects` is a content-addressable database storing a **Directed Acyclic Graph (DAG)** of immutable SHA-hashed objects: **blobs** (file contents), **trees** (directories), and **commits** (snapshots pointing to parent SHAs). A branch is merely a 41-byte pointer file, `HEAD` points to your active checkout, and history-rewriting commands (`rebase`, `amend`) mint *new* commit nodes while old commits stay safely recoverable in `reflog`.",
          guides: {
            sectionLabel: "🛠️ Advanced Practical Playbook: History Hygiene, Conflicts & Incident Recovery",
            icon: "🌿",
            title: "Team-Scale Git & GitHub Workflows",
            subtitle: "Master the three high-leverage workflows senior engineers rely on daily: polishing PR history with interactive rebase, resolving 3-way conflicts & forks, and recovering from emergencies.",
            tabs: [
              {
                id: "gh-adv-rebase",
                icon: "✨",
                label: "1. Clean PRs (Interactive Rebase)",
                banner: {
                  type: "emerald",
                  icon: "⭐️",
                  title: "Crafting Crisp, Reviewable GitHub Pull Requests",
                  desc: "During development it's normal to make messy `'wip'`, `'fix typo'`, and `'address review'` commits. Before asking teammates to review your PR, interactive rebase lets you replay your branch onto the latest `origin/main` and sculpt clean, logical commits."
                },
                steps: [
                  {
                    title: "Fetch Latest Upstream Changes & Inspect the Commit Graph",
                    desc: "Download the latest commits from GitHub without touching your working files, then inspect how your branch diverges from `origin/main`.",
                    cmd: "git fetch origin && git log --oneline --graph --decorate HEAD origin/main",
                    cmdDesc: "Safely updates remote-tracking refs ('origin/main') and visualizes branch divergence"
                  },
                  {
                    title: "Squash, Reword & Reorder with `git rebase -i`",
                    desc: "Launch interactive rebase against `origin/main`. In the editor, keep `pick` on the first commit and mark follow-up micro-commits as `squash` (`s` — combine & edit message), `fixup` (`f` — combine silently), `reword` (`r`), or `drop` (`d`).",
                    cmd: "git rebase -i origin/main",
                    cmdDesc: "Opens interactive todo list to clean up commits while rebasing onto latest 'origin/main'"
                  },
                  {
                    title: "Surgical PR Review Fixes with `--fixup` & `--autosquash`",
                    desc: "When addressing PR review feedback targeting an earlier commit in your PR, tag the fix with `--fixup <sha>` so `rebase -i --autosquash` folds it into the exact target commit automatically.",
                    cmd: "git commit --fixup <target-commit-sha> && git rebase -i --autosquash origin/main",
                    cmdDesc: "Creates a targeted fixup commit and automatically slots it beside its parent commit"
                  },
                  {
                    title: "Update Your Open GitHub PR Safely with `--force-with-lease`",
                    desc: "Because rebasing mints new commit SHAs, a normal `git push` is rejected. Push with `--force-with-lease`—unlike `--force`, it verifies nobody else pushed new commits to your PR branch before updating GitHub.",
                    cmd: "git push --force-with-lease",
                    cmdDesc: "Updates your remote PR branch safely; aborts if remote has unseen teammate commits"
                  }
                ],
                warning: {
                  title: "The Golden Rule of Rebasing",
                  desc: "**Never rebase `main` or shared branches** that other engineers have pulled. Only rebase your own unmerged feature/PR branches; rewriting shared history duplicates commits and breaks teammates' checkouts."
                }
              },
              {
                id: "gh-adv-conflicts",
                icon: "⚔️",
                label: "2. PR Conflicts & Forks",
                banner: {
                  type: "blue",
                  icon: "🔍",
                  title: "3-Way Merge Conflicts (`zdiff3`) & Fork/Upstream Workflows",
                  desc: "Conflicts happen naturally when two PRs edit the same lines. Enabling `zdiff3` shows the original common ancestor alongside both changes, removing guesswork."
                },
                steps: [
                  {
                    title: "Enable `zdiff3` Conflict Style & `rerere` Memory",
                    desc: "Configure Git once globally to include the `||||||| merged common ancestors` block inside conflicts (so you can compare what *both* sides changed relative to the base) and remember resolved hunks with `rerere`.",
                    cmd: "git config --global merge.conflictStyle zdiff3 && git config --global rerere.enabled true",
                    cmdDesc: "Upgrades conflict markers to 3-way zdiff3 format and caches conflict resolutions"
                  },
                  {
                    title: "Rebase a Conflicting PR Branch onto `origin/main`",
                    desc: "When GitHub flags **This branch has conflicts**, fetch and rebase locally. Open conflicted files, reconcile `<<<<<<< HEAD` (`origin/main`), `||||||| base`, and `>>>>>>> commit` (your PR), **run your test suite**, then stage and continue.",
                    cmd: "git fetch origin && git rebase origin/main\n# After resolving markers & running tests:\ngit add <resolved-file> && git rebase --continue && git push --force-with-lease",
                    cmdDesc: "Replays your PR atop latest 'main', resolves conflicts step-by-step, and updates the PR"
                  },
                  {
                    title: "Collaborate Across Open-Source or Cross-Team Forks (`upstream`)",
                    desc: "When contributing to a repo you don't have write access to, fork it on GitHub (`origin` = your fork, `upstream` = original repo). Sync your fork with `upstream/main` before starting new PR branches.",
                    cmd: "gh repo fork <org>/<repo> --clone &&\ngit fetch upstream && git switch main && git rebase upstream/main && git push origin main",
                    cmdDesc: "Forks & clones with 'upstream' configured, then fast-forwards your fork's 'main'"
                  }
                ]
              },
              {
                id: "gh-adv-recovery",
                icon: "🛟",
                label: "3. Revert, Reflog, Bisect & Worktrees",
                banner: {
                  type: "info",
                  icon: "🧭",
                  title: "Incident Response, Regression Hunting & Parallel Checkouts",
                  desc: "Whether a broken PR just merged to `main`, an interactive rebase went sideways, or you need to review an urgent PR mid-feature, these commands keep you in total control."
                },
                steps: [
                  {
                    title: "Undo a Merged PR on Protected `main` with `git revert`",
                    desc: "Never force-push `main` to undo a bad deployment. Create a hotfix branch and run `git revert` to generate a clean inverse commit that safely backs out the faulty change via a new PR.",
                    cmd: "git switch -c hotfix/revert-broken-auth main &&\ngit revert <bad-commit-sha> --no-edit && gh pr create --fill",
                    cmdDesc: "Creates an auditable inverse commit on a hotfix branch without rewriting shared 'main' history"
                  },
                  {
                    title: "Rescue 'Lost' Commits with `git reflog`",
                    desc: "Accidentally ran `git reset --hard` or botched a rebase? `git reflog` logs every local `HEAD` transition for 90 days. Find the SHA from right before the mistake and reset to it.",
                    cmd: "git reflog -n 10\n# Restore branch pointer to the pre-reset state:\ngit reset --hard HEAD@{1}",
                    cmdDesc: "Lists recent HEAD positions and restores your branch to the exact commit before a mistake"
                  },
                  {
                    title: "Pinpoint Regressions in O(log N) Steps with `git bisect`",
                    desc: "When a bug appears and you don't know which of the last 200 commits caused it, `git bisect` binary-searches history—either interactively (`good`/`bad`) or fully automated with a test command.",
                    cmd: "git bisect start HEAD <known-good-sha> && git bisect run npm test && git bisect reset",
                    cmdDesc: "Automatically runs your test suite across midpoints to isolate the exact breaking commit"
                  },
                  {
                    title: "Review PRs Without Stashing via `git worktree` & `gh pr checkout`",
                    desc: "Instead of constantly stashing uncommitted work and restarting dev servers to review a teammate's PR, mount a second working directory backed by the same `.git` repository.",
                    cmd: "git worktree add ../review-pr feat/teammate-branch\n# When finished reviewing:\ngit worktree remove ../review-pr",
                    cmdDesc: "Checks out a second branch in a parallel folder so your main workspace stays untouched"
                  }
                ]
              }
            ]
          },
          keyConcepts: [
            {
              name: "Git's Content-Addressable DAG & Refs",
              desc: "Immutable blobs, trees, commits, and annotated tags hashed by SHA; lightweight branch pointers (`refs/heads/*`), remote-tracking refs (`refs/remotes/origin/*`), and attached vs detached `HEAD`."
            },
            {
              name: "Merge Strategies: Merge vs Squash vs Rebase",
              desc: "Merge commits (`--no-ff`) preserve branch topology; **Squash & Merge** condenses a PR into one atomic commit on `main`; **Rebase & Merge** keeps a strictly linear, bisectable commit graph."
            },
            {
              name: "Interactive Rebase, Autosquash & --force-with-lease",
              desc: "Sculpting clean commit stories with `git rebase -i`, folding review tweaks automatically with `commit --fixup` + `--autosquash`, and guarding remote PR branches with `--force-with-lease`."
            },
            {
              name: "3-Way Merge Mechanics, zdiff3 & rerere",
              desc: "Git computes a Merge Base (common ancestor) between branches. `zdiff3` displays `HEAD`, `base`, and `incoming` blocks together, while `git rerere` replays recorded conflict resolutions automatically."
            },
            {
              name: "Undoing Changes: reset vs revert vs reflog",
              desc: "`git reset` (`--soft`, `--mixed`, `--hard`) moves private branch pointers; `git revert` safely rolls back public commits on `main` via a new inverse commit; `git reflog` rescues unreachable commits."
            },
            {
              name: "Team Scale: Forks, CODEOWNERS, Worktrees & Bisect",
              desc: "Managing `origin` + `upstream` on forks, automating review routing via `.github/CODEOWNERS` and PR templates, partial hunks with `git add -p`, parallel directories with `git worktree`, and `git bisect`."
            }
          ],
          commands: [
            { cmd: "git log --oneline --graph --decorate --all", desc: "Visualize the complete local and remote ('origin/*') commit DAG" },
            { cmd: "git config --global merge.conflictStyle zdiff3 && git config --global rerere.enabled true", desc: "Enable 3-way base context inside conflict markers and reuse recorded resolutions" },
            { cmd: "git fetch origin && git rebase -i origin/main", desc: "Fetch latest GitHub 'main' and interactively squash/reword/drop feature commits" },
            { cmd: "git commit --fixup <commit-sha> && git rebase -i --autosquash origin/main", desc: "Fold a PR review fix directly into an earlier commit automatically" },
            { cmd: "git push --force-with-lease", desc: "Safely force-push a rebased PR branch (aborts if remote received new commits)" },
            { cmd: "git add -p && git stash push -u -m \"wip: partial refactor\"", desc: "Stage individual diff hunks interactively and stash remaining untracked/modified work" },
            { cmd: "git revert -m 1 <merge-commit-sha>", desc: "Safely create a forward commit undoing a merged PR on 'main'" },
            { cmd: "git reflog && git reset --hard HEAD@{1}", desc: "Inspect local HEAD history and recover commits after an accidental reset or rebase" },
            { cmd: "git bisect start HEAD <good-sha> && git bisect run npm test", desc: "Binary-search commit history automatically to find the exact commit that broke tests" },
            { cmd: "git worktree add ../pr-review feat/teammate-branch", desc: "Check out another branch in a sibling folder without disturbing current uncommitted files" },
            { cmd: "gh pr checkout <pr-number> && gh pr diff", desc: "Check out any GitHub Pull Request locally by number and inspect its diff" }
          ],
          labs: [
            {
              title: "Lab 2.3: Clean PR Hygiene with Interactive Rebase & --force-with-lease",
              goal: "Transform a noisy 5-commit work-in-progress branch into clean, atomic commits on an open GitHub Pull Request without risking teammates' work.",
              steps: [
                "In `mentorship-sandbox`, create branch `feat/api-routes` (`git switch -c feat/api-routes`), make 5 granular commits including `'wip'`, `'typo'`, and `'forgot file'`, then push and open a Draft PR on GitHub.",
                "Run `git fetch origin && git rebase -i origin/main` to squash, fixup, and reword the 5 commits into 2 clean, logical Conventional Commits.",
                "Push the rewritten history with `git push --force-with-lease` and refresh your GitHub PR page to verify the clean 2-commit timeline.",
                "Simulate a review comment tweak using `git commit --fixup <first-commit-sha>`, run `git rebase -i --autosquash origin/main`, and push again with `--force-with-lease`.",
                "Mark the PR **Ready for review**, merge it into `main`, and sync locally with `git switch main && git pull --prune`."
              ]
            },
            {
              title: "Lab 2.4: Resolving Concurrent GitHub PR Conflicts with zdiff3",
              goal: "Simulate two overlapping Pull Requests editing the same lines, inspect 3-way ancestor markers with `zdiff3`, and resolve the conflict cleanly.",
              steps: [
                "Enable 3-way conflict style globally: `git config --global merge.conflictStyle zdiff3`.",
                "Create two branches off `main` (`feat/config-timeout` and `feat/config-retries`) that both modify the same configuration block in `README.md`.",
                "Push both branches, open two PRs on GitHub, and merge `feat/config-timeout` first—confirm the second PR now reports a merge conflict.",
                "Switch to `feat/config-retries` locally, run `git fetch origin && git rebase origin/main`, inspect the `<<<<<<<` (main), `|||||||` (original base), and `>>>>>>>` (your branch) sections, and combine both settings cleanly.",
                "Stage the resolved file (`git add README.md`), run `git rebase --continue`, push with `git push --force-with-lease`, and verify GitHub marks the PR mergeable."
              ]
            },
            {
              title: "Lab 2.5: Disaster Recovery (reflog), Safe Production Revert & Bisect",
              goal: "Practice high-pressure recovery drills: rescuing wiped commits via `reflog`, reverting a bad merge on protected `main`, and hunting a bug with `bisect`.",
              steps: [
                "On a feature branch with 3 commits, simulate disaster with `git reset --hard HEAD~2`, inspect `git reflog`, and restore the lost commits via `git reset --hard HEAD@{1}`.",
                "Merge a PR into `main` that intentionally introduces a broken script exit code (`exit 1`), then roll it back safely via a hotfix branch using `git revert <commit-sha>` and a revert PR.",
                "Create a branch with 8 sequential commits where commit #5 subtly breaks a test script (`test.sh`), then run `git bisect start HEAD main && git bisect run sh test.sh` to watch Git pinpoint commit #5 automatically.",
                "Run `git bisect reset` to return cleanly to your branch tip."
              ]
            }
          ],
          pitfalls: [
            "Rebasing `main` or shared branches that teammates have already pulled, rewriting shared commit SHAs and causing cascading merge chaos.",
            "Running `git push --force` (`-f`) instead of `git push --force-with-lease`, silently overwriting commits a teammate or CI bot pushed to your PR branch.",
            "Resolving conflict markers in an editor and immediately running `git rebase --continue` without compiling or running tests at that commit step.",
            "Trying to erase a broken merge on `main` with `git reset --hard` + force-push instead of opening a safe, auditable `git revert` Pull Request."
          ],
          checkpoint: [
            "I can explain Git's DAG object model (blobs, trees, commits) and what branches, `HEAD`, and `origin/main` point to.",
            "I know when to merge vs squash vs rebase, follow the Golden Rule of Rebasing, and clean PRs with `git rebase -i` and `--force-with-lease`.",
            "I can resolve 3-way merge conflicts using `zdiff3` ancestor markers and verify tests before completing a rebase.",
            "I know the exact difference between `git reset` (`--soft`/`--mixed`/`--hard`) and `git revert`, and use `revert` for rolling back changes on `main`.",
            "I can rescue lost commits with `git reflog`, binary-search regressions with `git bisect`, and check out parallel branches with `git worktree` or `gh pr checkout`."
          ]
        }
      ]
    },
    {
      id: "phase-2",
      name: "Phase 2: PKI, Asymmetric Cryptography & SSH Keys",
      duration: "Week 3",
      description: "Public Key Infrastructure (PKI), asymmetric cryptography, Ed25519 keypairs, SSH client configuration, agent forwarding, and bastion tunneling.",
      modules: [
        {
          id: "pki-ssh",
          title: "PKI & SSH Key Mastery",
          category: "Missing Core",
          badge: "Crucial",
          icon: "🔑",
          summary: "Asymmetric crypto, Ed25519 vs RSA, SSH key generation, permissions (600/700), ssh-agent, ~/.ssh/config, tunnels, and Certificate Authorities.",
          whyItMatters: "Every git push over SSH, cloud server login, database bastion tunnel, and TLS handshake relies on asymmetric cryptography and PKI. Mishandling private keys, ignoring permissions, or misconfiguring SSH hosts causes security leaks and severe developer downtime.",
          mentalModel: "Asymmetric cryptography separates the lock from the key. The Public Key (`.pub`) is an open padlock you distribute to the world (GitHub, server `authorized_keys`). The Private Key is your secret physical key that never leaves your machine. Public Key Infrastructure (PKI) introduces trusted Certificate Authorities (CAs) to digitally vouch for public keys at internet scale.",
          keyConcepts: [
            {
              name: "Symmetric vs Asymmetric Cryptography",
              desc: "Symmetric (AES): single shared secret for encryption & decryption. Asymmetric (RSA/ECC): mathematically linked public & private key pair used for identity verification and key exchange."
            },
            {
              name: "Modern Algorithms: Ed25519 vs RSA",
              desc: "Ed25519 (Elliptic Curve25519) is the modern gold standard: faster, smaller (256-bit key offers security equivalent to 3072-bit RSA), and immune to many side-channel attacks."
            },
            {
              name: "Strict Unix Permissions Model",
              desc: "OpenSSH strictly enforces file permissions: `~/.ssh/` directory must be `700` (`drwx------`), private keys must be `600` (`-rw-------`), and public keys `644`. OpenSSH refuses to use open keys."
            },
            {
              name: "SSH Agent & Passphrase Security",
              desc: "Always protect private keys with a strong passphrase. `ssh-agent` stores decrypted keys in memory for your session so you don't re-type the passphrase on every git or ssh command."
            },
            {
              name: "Host Configuration (~/.ssh/config)",
              desc: "Defining aliases (`Host dev-db`), custom ports, dedicated identity files per client/repo, ProxyJump through bastion jump-hosts, and ServerAliveInterval."
            },
            {
              name: "PKI, X.509 Certificates & CAs",
              desc: "How Certificate Authorities (CAs) sign Certificate Signing Requests (CSR). The Chain of Trust from Root CA to Intermediate CA to Leaf Certificate (used in TLS/HTTPS)."
            }
          ],
          commands: [
            {
              cmd: "ssh-keygen -t ed25519 -C \"mentee@company.com\" -f ~/.ssh/id_ed25519",
              desc: "Generate a modern, high-security Ed25519 keypair with an identifying comment"
            },
            {
              cmd: "chmod 700 ~/.ssh && chmod 600 ~/.ssh/id_ed25519 && chmod 644 ~/.ssh/id_ed25519.pub",
              desc: "Set strict Unix permissions required by OpenSSH for directories, private keys, and public keys"
            },
            {
              cmd: "eval \"$(ssh-agent -s)\" && ssh-add ~/.ssh/id_ed25519",
              desc: "Start the background SSH agent and load your private key into memory"
            },
            {
              cmd: "ssh-add -l",
              desc: "List fingerprints of all SSH keys currently loaded into ssh-agent"
            },
            {
              cmd: "cat << 'EOF' > ~/.ssh/config\nHost github.com\n  User git\n  IdentityFile ~/.ssh/id_ed25519\n  IdentitiesOnly yes\nEOF",
              desc: "Configure ~/.ssh/config with a clean host alias and explicit identity key"
            },
            {
              cmd: "ssh -T git@github.com",
              desc: "Test authentication against GitHub using your SSH keypair"
            },
            {
              cmd: "ssh -N -L 5433:localhost:5432 user@remote-host",
              desc: "Create an encrypted SSH local port forwarding tunnel (connect to remote Postgres on local port 5433)"
            },
            {
              cmd: "openssl req -x509 -newkey rsa:2048 -keyout local.key -out local.crt -days 365 -nodes -subj \"/CN=localhost\"",
              desc: "Generate a self-signed X.509 SSL certificate and private key (PKI foundation)"
            }
          ],
          labs: [
            {
              title: "Lab 3.1: Complete SSH Keypair Generation & GitHub Setup",
              goal: "Generate an Ed25519 keypair with a passphrase, configure `~/.ssh/config`, add the public key to GitHub, and verify connection with `ssh -T git@github.com`.",
              steps: [
                "Run `ssh-keygen -t ed25519 -C \"mentee@company.com\"` and protect the private key with a passphrase.",
                "Enforce strict permissions: `chmod 700 ~/.ssh && chmod 600 ~/.ssh/id_ed25519`.",
                "Launch the background SSH agent and load the key into memory (`eval \"$(ssh-agent -s)\" && ssh-add ~/.ssh/id_ed25519`).",
                "Copy `~/.ssh/id_ed25519.pub` to your GitHub account under Settings > SSH Keys.",
                "Verify connection with `ssh -T git@github.com` and inspect the successful authentication message."
              ]
            },
            {
              title: "Lab 3.2: Local SSH Tunneling (Database Bastion Pattern)",
              goal: "Use `ssh -L` to forward a local port to a remote service, proving that an isolated internal service can be accessed securely through an encrypted SSH tunnel without exposing ports publicly.",
              steps: [
                "Start a mock backend service listening on port 9000 (`python3 -u -m http.server 9000 &`).",
                "Create an SSH local port forwarding tunnel: `ssh -N -L 9001:localhost:9000 user@remote-host`.",
                "Send requests to `http://localhost:9001` and verify they reach the service on port 9000.",
                "Inspect the active tunnel socket with `lsof -i :9001`."
              ]
            },
            {
              title: "Lab 3.3: Self-Signed PKI Certificate & TLS Server",
              goal: "Generate a self-signed X.509 certificate using `openssl`, inspect the certificate details with `openssl x509 -text -noout`, and run a minimal HTTPS server."
            }
          ],
          pitfalls: [
            "Committing the private key (`id_ed25519`) to Git instead of only sharing the public key (`id_ed25519.pub`).",
            "Leaving private key permissions as `644` or `777`, causing OpenSSH to output `UNPROTECTED PRIVATE KEY FILE!` and refuse to connect.",
            "Creating keys without a passphrase, leaving your identity completely compromised if your laptop is lost or compromised.",
            "Blindly deleting `known_hosts` entries without verifying whether a host key changed legitimately or a Man-in-the-Middle attack occurred."
          ],
          checkpoint: [
            "I can explain the difference between a private key and a public key with a real-world analogy.",
            "I know why Ed25519 is preferred over RSA and how to generate it with `ssh-keygen`.",
            "I know exact file permissions for `~/.ssh` (700) and private keys (600) and why they are enforced.",
            "I can configure `~/.ssh/config` for multiple hosts and aliases.",
            "I know how to set up an SSH port forwarding tunnel (`ssh -L`).",
            "I understand the role of a Certificate Authority (CA) in Public Key Infrastructure (PKI)."
          ]
        }
      ]
    },
    {
      id: "phase-3",
      name: "Phase 3: Networking & Web Architecture",
      duration: "Weeks 4 - 5",
      description: "How computers communicate across the internet: TCP/IP, DNS, HTTP/1-2-3, TLS handshake, browser rendering, and web authentication.",
      modules: [
        {
          id: "network",
          title: "Computer Networking for Web Developers",
          category: "Requested Core",
          badge: "Fundamental",
          icon: "🌐",
          summary: "TCP/IP & UDP basics, DNS resolution, HTTP/1.1–HTTP/3, TLS/HTTPS handshake, CORS, REST & WebSockets, API data fetching, and Identity Provider (IdP) auth with OIDC.",
          whyItMatters: "Modern web apps constantly talk over the network—fetching JSON from backend APIs, loading third-party assets, and authenticating users through an Identity Provider (IdP) with OIDC. Without networking foundations, CORS failures, expired TLS certificates, slow API calls, and broken OAuth/OIDC redirects feel like black magic.",
          mentalModel: "Every web integration rides on a layered stack: **DNS** turns a domain (`api.myapp.com` or `auth.idp.com`) into an IP address; **TCP** (or **UDP/QUIC**) opens a reliable transport pipe to a specific port (`443`); **TLS** encrypts that pipe so secrets and tokens stay private; and **HTTP** carries the actual application messages—whether your app is calling `fetch()` for JSON data or redirecting a user through an OIDC login flow.",
          guides: {
            sectionLabel: "🚀 Practical Web App Integration Flows Over the Network",
            icon: "🌐",
            title: "How Common Web App Integrations Work on the Wire",
            subtitle: "Trace the exact network steps behind the two integrations every web developer builds: fetching data from an API and signing users in with an Identity Provider (IdP) using OIDC.",
            tabs: [
              {
                id: "net-api-fetch",
                icon: "📡",
                label: "1. Fetching Data from an API",
                banner: {
                  type: "blue",
                  icon: "📡",
                  title: "What Happens When Your Frontend Calls `fetch('https://api.example.com/v1/orders')`",
                  desc: "A single `fetch()` call triggers DNS lookup, TCP/TLS connection setup (or reuse), browser CORS checks, and an HTTP request/response exchange."
                },
                steps: [
                  {
                    title: "Resolve the API Domain (`DNS`) & Open an Encrypted Pipe (`TCP + TLS`)",
                    desc: "The browser checks its cache for `api.example.com`. If missing, a recursive DNS resolver looks up the `A`/`AAAA` IP address. The OS then performs a **TCP 3-way handshake** to port `443`, followed by a **TLS handshake** to verify the server's certificate and agree on encryption keys (reused on future calls via HTTP Keep-Alive / HTTP/2 multiplexing).",
                    cmd: "curl -s -o /dev/null -w \"DNS: %{time_namelookup}s | TCP: %{time_connect}s | TLS: %{time_appconnect}s | TTFB: %{time_starttransfer}s | HTTP %{http_code}\\n\" https://api.github.com/zen",
                    cmdDesc: "Measures exact DNS, TCP, TLS, and Time-To-First-Byte timings for a real HTTPS API call"
                  },
                  {
                    title: "Cross-Origin Check: Browser CORS Preflight (`OPTIONS`)",
                    desc: "If your frontend runs on `https://app.example.com` (or `http://localhost:3000`) and calls `https://api.example.com`, they have different **origins**. When you attach `Content-Type: application/json` or `Authorization: Bearer <token>`, the browser automatically sends an `OPTIONS` preflight request first. The API must reply with matching `Access-Control-Allow-Origin`, `Access-Control-Allow-Methods`, and `Access-Control-Allow-Headers` before the real request is allowed.",
                    cmd: "curl -i -X OPTIONS \\\n  -H \"Origin: http://localhost:3000\" \\\n  -H \"Access-Control-Request-Method: POST\" \\\n  -H \"Access-Control-Request-Headers: Authorization, Content-Type\" \\\n  https://httpbin.org/anything",
                    cmdDesc: "Simulates the exact CORS preflight OPTIONS request a browser sends before an authenticated JSON POST"
                  },
                  {
                    title: "Send the HTTP Request (Method + Headers + JSON Body)",
                    desc: "Once cleared, the client sends the HTTP request: a method (`GET` to read, `POST` to create, `PUT`/`PATCH` to update, `DELETE` to remove), headers (`Accept: application/json`, `Authorization: Bearer <access_token>`), and an optional JSON body.",
                    cmd: "curl -i -H \"Accept: application/json\" -H \"Authorization: Bearer demo-token\" https://httpbin.org/headers",
                    cmdDesc: "Sends a REST API request with Accept and Bearer Authorization headers and prints response headers + JSON"
                  },
                  {
                    title: "Handle the HTTP Response Status, Caching & Timeouts",
                    desc: "Your web app branches on the HTTP status code: `200`/`201` (render JSON data), `304 Not Modified` (use cached payload via `ETag`), `400`/`422` (show validation errors), `401` (refresh token or re-login), `403` (show access-denied UI), `429` (back off and retry), or `5xx` (show friendly fallback). Always configure request timeouts (`AbortController`) so hung sockets don't freeze the UI."
                  }
                ]
              },
              {
                id: "net-oidc-idp",
                icon: "🪪",
                label: "2. IdP AuthN & AuthZ with OIDC",
                banner: {
                  type: "info",
                  icon: "🔐",
                  title: "How OpenID Connect (OIDC) Works Over Standard HTTP & HTTPS",
                  desc: "**OIDC** adds an identity layer on top of **OAuth 2.0**. Instead of your app storing user passwords, it delegates login to a trusted **Identity Provider (IdP)** (like Auth0, Okta, Keycloak, Google, or Cognito) using browser redirects and server-to-server HTTPS calls."
                },
                steps: [
                  {
                    title: "Discover IdP Endpoints & Public Keys Over HTTPS (`/.well-known/openid-configuration`)",
                    desc: "Your app fetches the IdP's public JSON discovery document once (and caches it) to learn the `authorization_endpoint`, `token_endpoint`, and `jwks_uri`. The `jwks_uri` returns JSON Web Keys (public keys) used to cryptographically verify JWT signatures locally without calling the IdP on every API request.",
                    cmd: "curl -s https://accounts.google.com/.well-known/openid-configuration | grep -E '\"(issuer|authorization_endpoint|token_endpoint|jwks_uri)\"'",
                    cmdDesc: "Inspects Google's live OIDC discovery metadata over HTTPS to see the standard protocol endpoints"
                  },
                  {
                    title: "Front-Channel Browser Redirect (`302 Found`) to `/authorize` with PKCE",
                    desc: "When the user clicks **Sign In**, your app generates a random `state` (CSRF protection) and a PKCE `code_verifier` + hashed `code_challenge`, then redirects the browser (`HTTP 302`) to the IdP's `/authorize` URL with `response_type=code`, `client_id`, `redirect_uri`, and `scope=openid profile email`. The user authenticates directly with the IdP over HTTPS—your app never sees their password."
                  },
                  {
                    title: "Callback Redirect & Back-Channel Token Exchange (`POST /token`)",
                    desc: "After login, the IdP sends an `HTTP 302` back to your `redirect_uri` with `?code=<auth_code>&state=<state>`. Your backend (or SPA with PKCE) validates `state`, then makes a direct `HTTPS POST` to the IdP's `token_endpoint` (`Content-Type: application/x-www-form-urlencoded`) sending `code` + `code_verifier` (plus `client_secret` for confidential backends). The IdP returns JSON containing an **ID Token** (Authentication: who the user is) and an **Access Token** (Authorization: what APIs they can call)."
                  },
                  {
                    title: "Call Protected APIs with `Authorization: Bearer` & Enforce `401` vs `403`",
                    desc: "The web app attaches the Access Token (`Authorization: Bearer <jwt>`) on API requests. The API verifies the JWT signature against the IdP's cached **JWKS** public keys and checks `iss`, `aud`, `exp`, and `scope`/roles. Missing or expired tokens return **`401 Unauthorized`** (re-authenticate); valid tokens lacking permission return **`403 Forbidden`**."
                  }
                ],
                warning: {
                  title: "Keep Front-Channel & Back-Channel Traffic Strict",
                  desc: "Never pass tokens in URL query strings (`?access_token=...`) where they leak into browser history, server access logs, and `Referer` headers. Always use **Authorization Code Flow with PKCE**, enforce exact HTTPS `redirect_uri` allowlists on the IdP, and exchange codes over TLS on the back-channel."
                }
              }
            ]
          },
          keyConcepts: [
            {
              name: "The Networking Stack (TCP/IP & UDP)",
              desc: "**Basic explanation:** Every message on the internet is split into small packets and sent across layered protocols. **IP** acts like the postal address and routing system that gets packets from your laptop to the destination server's IP (`142.250.x.x`). **TCP** sits on top of IP to provide a reliable, ordered stream—like tracked registered mail—using a **3-way handshake** (`SYN` → `SYN-ACK` → `ACK`), port numbers (e.g., `443` for HTTPS), and retransmissions if packets drop. **UDP** skips the handshake and delivery guarantees for raw speed, powering real-time media and **HTTP/3 (QUIC)**."
            },
            {
              name: "DNS (Domain Name System)",
              desc: "**Basic explanation:** Computers connect to IP addresses, not words—so **DNS** acts as the internet's phonebook, translating human-friendly domains like `api.myapp.com` or `auth.idp.com` into IP addresses (`A` for IPv4, `AAAA` for IPv6). When your app makes a request, it asks a **recursive resolver** (often your ISP or `1.1.1.1`/`8.8.8.8`), which walks **Root → TLD (`.com`) → Authoritative Nameservers** and caches the answer according to its **TTL (Time To Live)**. You'll also use `CNAME` aliases (pointing subdomains to CDNs/IdPs) and `TXT` records (proving domain ownership for SSL certs and OIDC custom domains)."
            },
            {
              name: "HTTP Anatomy & Evolution (HTTP/1.1 → HTTP/2 → HTTP/3)",
              desc: "**Basic explanation:** **HTTP** is the structured request-response language browsers and APIs speak. A client sends a **Method** (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), a **URL path + query string**, **Headers** (`Content-Type`, `Accept`, `Authorization`), and an optional **Body** (such as JSON). The server replies with a **Status Code** (`2xx` success, `3xx` redirects used in OIDC login, `4xx` client/auth errors like `401`/`403`/`429`, `5xx` server errors), **Headers** (`Cache-Control`, `ETag`, `Set-Cookie`), and a **Body**. **HTTP/1.1** added persistent `Keep-Alive` connections but suffers from head-of-line blocking; **HTTP/2** multiplexes many parallel API calls over a single TCP connection; **HTTP/3** replaces TCP with **QUIC over UDP** for faster mobile handshakes."
            },
            {
              name: "TLS / HTTPS Handshake & Trust",
              desc: "**Basic explanation:** Plain HTTP travels in clear text, meaning anyone on the same Wi-Fi or network path can read or alter API payloads and login tokens. **HTTPS** wraps HTTP inside **TLS (Transport Layer Security)**, which does two things before a single HTTP byte is sent: **authentication** (proving the server really is `api.example.com` or `login.idp.com` via a digital **X.509 certificate** signed by a trusted **Certificate Authority (CA)**) and **encryption** (using asymmetric key exchange to agree on a fast symmetric session key). **TLS 1.3** completes this handshake in just 1 round trip (`1-RTT`), and OIDC/OAuth 2.0 strictly mandate HTTPS for all production endpoints."
            },
            {
              name: "CORS & Browser Origin Security",
              desc: "**Basic explanation:** By default, a browser's **Same-Origin Policy (SOP)** prevents JavaScript running on one origin (`https://app.example.com`) from reading responses fetched from a different origin (`https://api.example.com`), protecting users from malicious scripts stealing data across tabs. **CORS (Cross-Origin Resource Sharing)** is the opt-in HTTP header mechanism an API uses to tell the browser which frontend origins are allowed. An **Origin** is the exact tuple of `scheme + host + port` (`http://localhost:3000` ≠ `http://localhost:5000`). Requests carrying JSON (`Content-Type: application/json`) or `Authorization: Bearer` headers trigger an automatic **`OPTIONS` preflight** request checking `Access-Control-Allow-Origin`, `Access-Control-Allow-Methods`, `Access-Control-Allow-Headers`, and `Access-Control-Allow-Credentials`."
            },
            {
              name: "Web Communication Patterns: REST vs SSE vs WebSockets",
              desc: "**Basic explanation:** Most web app integrations follow a simple **request-response** cycle, while live features need server-pushed updates. **REST over HTTP/JSON** is the universal standard for fetching and mutating API data and for OIDC discovery/token endpoints because it is stateless, cacheable, and easy to inspect. **Server-Sent Events (SSE)** keep a standard HTTP `GET` response open so the server can stream text events one-way to the browser (ideal for live feeds and AI response streaming). **WebSockets** start as an HTTP `Upgrade` request and switch into a persistent, full-duplex (two-way) TCP connection for real-time chat, multiplayer collaboration, and live tickers."
            },
            {
              name: "IdP Authentication & Authorization with OIDC Over HTTP",
              desc: "**Basic explanation:** Instead of building custom password storage in every app, modern web architectures delegate login to an **Identity Provider (IdP)** using **OpenID Connect (OIDC)**—an identity protocol built cleanly on top of OAuth 2.0 and HTTPS/JSON. **Authentication (AuthN)** proves *who* the user is via a signed **ID Token** (JWT); **Authorization (AuthZ)** controls *what* the user or app may access via an **Access Token** sent in `Authorization: Bearer <token>`. Over the network, OIDC combines **front-channel** browser `302` redirects (`/authorize` with **PKCE**), **back-channel** server-to-server `POST /token` exchanges, and cached **JWKS** public keys fetched from `/.well-known/openid-configuration` so your APIs can verify tokens statelessly."
            }
          ],
          diagrams: {
            sectionLabel: "📊 Visual Diagrams: How Core Networking Concepts Work",
            icon: "📊",
            title: "Interactive Protocol & Architecture Diagrams",
            subtitle: "Switch through each visual diagram to see how packets, DNS lookups, TLS/HTTP streams, CORS preflight checks, WebSockets/SSE, and OIDC flows work under the hood.",
            items: [
              {
                id: "diag-tcp-udp",
                icon: "🧱",
                label: "1. TCP/IP Stack & Handshake",
                title: "Layered Networking Stack & TCP 3-Way Handshake vs UDP",
                subtitle: "How your HTTP request is wrapped in layers and how TCP establishes a reliable connection before any byte of data is sent.",
                caption: "**Key takeaway:** Every web request travels down the stack on the sender and back up on the receiver. **TCP** pays a 1-round-trip `SYN → SYN-ACK → ACK` setup cost for guaranteed, ordered delivery; **UDP** skips that handshake so **QUIC (HTTP/3)** and **DNS** can exchange packets faster.",
                svg: `<svg viewBox="0 0 820 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TCP/IP Stack and TCP 3-Way Handshake Diagram">
  <defs>
    <marker id="arr-b1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-blue)" />
    </marker>
    <marker id="arr-c1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-cyan)" />
    </marker>
    <marker id="arr-e1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-emerald)" />
    </marker>
  </defs>

  <text x="190" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-primary)">1. Layered Encapsulation (TCP/IP Model)</text>
  <rect x="30" y="42" width="320" height="52" rx="8" fill="rgba(59,130,246,0.12)" stroke="var(--accent-blue)" stroke-width="1.5"/>
  <text x="190" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-blue)">Application Layer</text>
  <text x="190" y="82" text-anchor="middle" font-size="11" fill="var(--text-secondary)">HTTP/1.1, HTTP/2, HTTP/3, REST, OIDC, WebSockets</text>

  <line x1="190" y1="94" x2="190" y2="112" stroke="var(--accent-blue)" stroke-width="1.5" marker-end="url(#arr-b1)"/>

  <rect x="30" y="114" width="320" height="52" rx="8" fill="rgba(139,92,246,0.12)" stroke="var(--accent-purple)" stroke-width="1.5"/>
  <text x="190" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-purple)">Security Layer (TLS 1.3)</text>
  <text x="190" y="154" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Encrypts payload + verifies X.509 server certificate</text>

  <line x1="190" y1="166" x2="190" y2="184" stroke="var(--accent-cyan)" stroke-width="1.5" marker-end="url(#arr-c1)"/>

  <rect x="30" y="186" width="320" height="52" rx="8" fill="rgba(6,182,212,0.12)" stroke="var(--accent-cyan)" stroke-width="1.5"/>
  <text x="190" y="208" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-cyan)">Transport Layer (TCP or UDP)</text>
  <text x="190" y="226" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Ports (:443), reliable ordered TCP or fast UDP</text>

  <line x1="190" y1="238" x2="190" y2="256" stroke="var(--accent-emerald)" stroke-width="1.5" marker-end="url(#arr-e1)"/>

  <rect x="30" y="258" width="320" height="52" rx="8" fill="rgba(16,185,129,0.12)" stroke="var(--accent-emerald)" stroke-width="1.5"/>
  <text x="190" y="280" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-emerald)">Network Layer (IP)</text>
  <text x="190" y="298" text-anchor="middle" font-size="11" fill="var(--text-secondary)">Source/Dest IP addresses &amp; routing across hops</text>

  <line x1="382" y1="16" x2="382" y2="324" stroke="var(--border-color)" stroke-dasharray="4 4" stroke-width="1.5"/>

  <text x="600" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-primary)">2. TCP 3-Way Handshake vs UDP</text>
  <rect x="425" y="42" width="100" height="30" rx="6" fill="var(--bg-tertiary)" stroke="var(--border-color)"/>
  <text x="475" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">Client</text>
  <rect x="675" y="42" width="110" height="30" rx="6" fill="var(--bg-tertiary)" stroke="var(--border-color)"/>
  <text x="730" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">Server :443</text>

  <line x1="475" y1="72" x2="475" y2="218" stroke="var(--border-color)" stroke-width="1.5"/>
  <line x1="730" y1="72" x2="730" y2="218" stroke="var(--border-color)" stroke-width="1.5"/>

  <line x1="478" y1="98" x2="722" y2="112" stroke="var(--accent-blue)" stroke-width="2" marker-end="url(#arr-b1)"/>
  <text x="600" y="96" text-anchor="middle" font-size="11" font-weight="600" fill="var(--accent-blue)">1. SYN (seq=x) — "Can we talk?"</text>

  <line x1="727" y1="138" x2="483" y2="152" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#arr-c1)"/>
  <text x="600" y="136" text-anchor="middle" font-size="11" font-weight="600" fill="var(--accent-cyan)">2. SYN-ACK (ack=x+1) — "Yes, ready!"</text>

  <line x1="478" y1="178" x2="722" y2="192" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#arr-e1)"/>
  <text x="600" y="176" text-anchor="middle" font-size="11" font-weight="600" fill="var(--accent-emerald)">3. ACK (ack=y+1) — Connection Open</text>

  <rect x="410" y="232" width="385" height="86" rx="8" fill="var(--bg-primary)" stroke="var(--border-color)"/>
  <text x="424" y="254" font-size="11.5" font-weight="700" fill="var(--accent-cyan)">TCP:</text>
  <text x="458" y="254" font-size="11" fill="var(--text-secondary)">Reliable, ordered, retries lost packets (HTTP/1.1, HTTP/2, WS)</text>
  <text x="424" y="278" font-size="11.5" font-weight="700" fill="var(--accent-amber)">UDP:</text>
  <text x="458" y="278" font-size="11" fill="var(--text-secondary)">Connectionless, zero handshake delay (DNS, QUIC / HTTP/3)</text>
  <text x="424" y="302" font-size="10.5" fill="var(--text-muted)">HTTP Keep-Alive reuses an open TCP socket to skip repeating this handshake.</text>
</svg>`
              },
              {
                id: "diag-dns",
                icon: "🧭",
                label: "2. DNS Resolution",
                title: "How DNS Translates api.myapp.com into an IP Address",
                subtitle: "Recursive lookup across Root, TLD, and Authoritative nameservers before your browser or backend opens a socket.",
                caption: "**Key takeaway:** DNS answers are cached using their **TTL** (`Time To Live`). `A` maps to IPv4, `AAAA` maps to IPv6, `CNAME` aliases one domain to another (common for CDNs and IdPs), and `TXT` proves domain ownership.",
                svg: `<svg viewBox="0 0 820 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DNS Resolution Flow Diagram">
  <defs>
    <marker id="arr-b2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-blue)" />
    </marker>
    <marker id="arr-e2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-emerald)" />
    </marker>
    <marker id="arr-p2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-purple)" />
    </marker>
  </defs>

  <rect x="24" y="114" width="146" height="78" rx="8" fill="rgba(59,130,246,0.12)" stroke="var(--accent-blue)" stroke-width="1.5"/>
  <text x="97" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-blue)">Browser / App</text>
  <text x="97" y="158" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">fetch("api.myapp.com")</text>
  <text x="97" y="176" text-anchor="middle" font-size="10" fill="var(--text-muted)">1. Check OS/Browser cache</text>

  <rect x="242" y="114" width="176" height="78" rx="8" fill="rgba(6,182,212,0.12)" stroke="var(--accent-cyan)" stroke-width="1.5"/>
  <text x="330" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-cyan)">Recursive Resolver</text>
  <text x="330" y="158" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">ISP / 1.1.1.1 / 8.8.8.8</text>
  <text x="330" y="176" text-anchor="middle" font-size="10" fill="var(--text-muted)">Caches answer for TTL</text>

  <rect x="524" y="24" width="268" height="62" rx="8" fill="var(--bg-tertiary)" stroke="var(--accent-purple)" stroke-width="1.5"/>
  <text x="658" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-purple)">Root Nameserver (.)</text>
  <text x="658" y="67" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Replies: "Ask the .com TLD server"</text>

  <rect x="524" y="122" width="268" height="62" rx="8" fill="var(--bg-tertiary)" stroke="var(--accent-amber)" stroke-width="1.5"/>
  <text x="658" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-amber)">TLD Nameserver (.com)</text>
  <text x="658" y="165" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Replies: "Ask myapp.com's NS"</text>

  <rect x="524" y="220" width="268" height="68" rx="8" fill="rgba(16,185,129,0.12)" stroke="var(--accent-emerald)" stroke-width="1.5"/>
  <text x="658" y="244" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-emerald)">Authoritative NS (myapp.com)</text>
  <text x="658" y="262" text-anchor="middle" font-size="10.5" fill="var(--text-primary)">A: 203.0.113.42 (TTL 300s)</text>
  <text x="658" y="278" text-anchor="middle" font-size="10" fill="var(--text-muted)">Holds A, AAAA, CNAME, TXT, MX</text>

  <line x1="170" y1="138" x2="236" y2="138" stroke="var(--accent-blue)" stroke-width="2" marker-end="url(#arr-b2)"/>
  <text x="203" y="130" text-anchor="middle" font-size="10" font-weight="600" fill="var(--accent-blue)">1. Query</text>

  <line x1="418" y1="126" x2="518" y2="58" stroke="var(--accent-purple)" stroke-width="1.8" marker-end="url(#arr-p2)"/>
  <text x="454" y="78" text-anchor="middle" font-size="10" font-weight="600" fill="var(--accent-purple)">2. Root</text>

  <line x1="418" y1="152" x2="518" y2="152" stroke="var(--accent-blue)" stroke-width="1.8" marker-end="url(#arr-b2)"/>
  <text x="468" y="144" text-anchor="middle" font-size="10" font-weight="600" fill="var(--accent-blue)">3. TLD</text>

  <line x1="418" y1="176" x2="518" y2="246" stroke="var(--accent-emerald)" stroke-width="1.8" marker-end="url(#arr-e2)"/>
  <text x="454" y="226" text-anchor="middle" font-size="10" font-weight="600" fill="var(--accent-emerald)">4. Auth</text>

  <line x1="242" y1="172" x2="176" y2="172" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#arr-e2)"/>
  <text x="206" y="188" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-emerald)">5. 203.0.113.42</text>

  <rect x="24" y="232" width="394" height="72" rx="8" fill="var(--bg-primary)" stroke="var(--border-color)"/>
  <text x="38" y="254" font-size="11" font-weight="700" fill="var(--text-primary)">Common DNS Records for Web Apps:</text>
  <text x="38" y="274" font-size="10.5" fill="var(--text-secondary)">• A / AAAA: Domain → IPv4 / IPv6   • CNAME: Subdomain alias (auth.app.com → IdP)</text>
  <text x="38" y="292" font-size="10.5" fill="var(--text-secondary)">• TXT: TLS/IdP domain verification  • TTL: How long resolvers cache the IP</text>
</svg>`
              },
              {
                id: "diag-http-tls",
                icon: "🔒",
                label: "3. TLS 1.3 & HTTP/1-2-3",
                title: "TLS 1.3 Handshake & Evolution from HTTP/1.1 to HTTP/2 and HTTP/3",
                subtitle: "How HTTPS encrypts the pipe in 1 round trip before HTTP messages flow, and how multiplexing speeds up parallel API fetches.",
                caption: "**Key takeaway:** **TLS 1.3** authenticates the server via a **CA-signed X.509 certificate** and establishes encryption in **1-RTT**. **HTTP/2** removes browser connection bottlenecks via stream multiplexing; **HTTP/3 (QUIC)** eliminates TCP head-of-line blocking on lossy mobile networks.",
                svg: `<svg viewBox="0 0 820 365" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TLS 1.3 Handshake and HTTP Evolution Diagram">
  <defs>
    <marker id="arr-p3" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-purple)" />
    </marker>
    <marker id="arr-b3" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-blue)" />
    </marker>
    <marker id="arr-e3" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-emerald)" />
    </marker>
  </defs>

  <text x="300" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-primary)">TLS 1.3 Handshake + Encrypted HTTP Exchange</text>
  <rect x="44" y="34" width="120" height="28" rx="6" fill="var(--bg-tertiary)" stroke="var(--border-color)"/>
  <text x="104" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">Web Browser</text>
  <rect x="424" y="34" width="144" height="28" rx="6" fill="var(--bg-tertiary)" stroke="var(--border-color)"/>
  <text x="496" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">API / IdP (:443)</text>

  <line x1="104" y1="62" x2="104" y2="188" stroke="var(--border-color)" stroke-width="1.5"/>
  <line x1="496" y1="62" x2="496" y2="188" stroke="var(--border-color)" stroke-width="1.5"/>

  <line x1="108" y1="84" x2="488" y2="94" stroke="var(--accent-purple)" stroke-width="2" marker-end="url(#arr-p3)"/>
  <text x="300" y="81" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--accent-purple)">1. ClientHello (TLS 1.3 + KeyShare + SNI)</text>

  <line x1="492" y1="118" x2="112" y2="128" stroke="var(--accent-purple)" stroke-width="2" marker-end="url(#arr-p3)"/>
  <text x="300" y="115" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--accent-purple)">2. ServerHello + X.509 Certificate + Finished (1-RTT!)</text>

  <line x1="108" y1="152" x2="488" y2="160" stroke="var(--accent-blue)" stroke-width="2" marker-end="url(#arr-b3)"/>
  <text x="300" y="148" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--accent-blue)">3. Encrypted HTTP Request: GET /v1/orders (Headers + Bearer)</text>

  <line x1="492" y1="176" x2="112" y2="184" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#arr-e3)"/>
  <text x="300" y="173" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--accent-emerald)">4. Encrypted HTTP Response: 200 OK + JSON Body</text>

  <rect x="598" y="40" width="198" height="142" rx="8" fill="rgba(139,92,246,0.09)" stroke="var(--accent-purple)" stroke-width="1.2"/>
  <text x="697" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-purple)">CA Chain of Trust (PKI)</text>
  <text x="697" y="88" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Browser checks server cert</text>
  <text x="697" y="106" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">against OS/Browser Root CAs.</text>
  <text x="697" y="132" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Asymmetric keys negotiate</text>
  <text x="697" y="150" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">fast symmetric AES session</text>
  <text x="697" y="168" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">encryption in 1 round trip.</text>

  <line x1="24" y1="202" x2="796" y2="202" stroke="var(--border-color)" stroke-width="1"/>
  <text x="410" y="222" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text-primary)">HTTP Evolution: How Parallel API Requests Travel</text>

  <rect x="24" y="236" width="246" height="114" rx="8" fill="var(--bg-primary)" stroke="var(--border-color)"/>
  <text x="147" y="258" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-amber)">HTTP/1.1 (Over TCP)</text>
  <rect x="40" y="272" width="60" height="18" rx="4" fill="rgba(245,158,11,0.2)" stroke="var(--accent-amber)"/>
  <text x="70" y="285" text-anchor="middle" font-size="9.5" fill="var(--text-primary)">Req 1</text>
  <rect x="108" y="272" width="60" height="18" rx="4" fill="rgba(245,158,11,0.2)" stroke="var(--accent-amber)"/>
  <text x="138" y="285" text-anchor="middle" font-size="9.5" fill="var(--text-primary)">Req 2</text>
  <rect x="176" y="272" width="60" height="18" rx="4" fill="rgba(245,158,11,0.2)" stroke="var(--accent-amber)"/>
  <text x="206" y="285" text-anchor="middle" font-size="9.5" fill="var(--text-primary)">Req 3</text>
  <text x="147" y="312" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">One response at a time per socket.</text>
  <text x="147" y="330" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">HTTP Head-of-Line (HOL) blocking.</text>

  <rect x="287" y="236" width="246" height="114" rx="8" fill="var(--bg-primary)" stroke="var(--accent-blue)" stroke-width="1.3"/>
  <text x="410" y="258" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-blue)">HTTP/2 (Over Single TCP)</text>
  <rect x="303" y="268" width="214" height="10" rx="3" fill="rgba(59,130,246,0.25)"/>
  <rect x="303" y="282" width="160" height="10" rx="3" fill="rgba(6,182,212,0.28)"/>
  <rect x="303" y="296" width="190" height="10" rx="3" fill="rgba(16,185,129,0.28)"/>
  <text x="410" y="324" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Multiplexed parallel streams + HPACK.</text>
  <text x="410" y="340" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Still shares 1 TCP loss-recovery pipe.</text>

  <rect x="550" y="236" width="246" height="114" rx="8" fill="var(--bg-primary)" stroke="var(--accent-emerald)" stroke-width="1.3"/>
  <text x="673" y="258" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-emerald)">HTTP/3 (QUIC Over UDP)</text>
  <rect x="566" y="268" width="214" height="10" rx="3" fill="rgba(16,185,129,0.28)"/>
  <rect x="566" y="282" width="175" height="10" rx="3" fill="rgba(59,130,246,0.25)"/>
  <rect x="566" y="296" width="200" height="10" rx="3" fill="rgba(139,92,246,0.28)"/>
  <text x="673" y="324" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Independent streams + built-in TLS 1.3.</text>
  <text x="673" y="340" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">No TCP HOL blocking + fast 0/1-RTT.</text>
</svg>`
              },
              {
                id: "diag-cors",
                icon: "🛡️",
                label: "4. CORS Preflight",
                title: "Same-Origin Policy (SOP) & CORS Preflight OPTIONS Flow",
                subtitle: "Why calling https://api.example.com from https://app.example.com with JSON or Bearer headers triggers an automatic OPTIONS check.",
                caption: "**Key takeaway:** **CORS is enforced by the browser**, not by `curl` or server-to-server calls. Never return `Access-Control-Allow-Origin: *` when `Access-Control-Allow-Credentials: true` is enabled—whitelist explicit origins instead.",
                svg: `<svg viewBox="0 0 820 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CORS Preflight Sequence Diagram">
  <defs>
    <marker id="arr-a4" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-amber)" />
    </marker>
    <marker id="arr-b4" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-blue)" />
    </marker>
    <marker id="arr-e4" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-emerald)" />
    </marker>
  </defs>

  <rect x="30" y="16" width="240" height="52" rx="8" fill="rgba(59,130,246,0.12)" stroke="var(--accent-blue)" stroke-width="1.5"/>
  <text x="150" y="37" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-blue)">Frontend Origin (Browser)</text>
  <text x="150" y="55" text-anchor="middle" font-size="11" fill="var(--text-secondary)">https://app.example.com</text>

  <rect x="315" y="24" width="190" height="36" rx="18" fill="rgba(244,63,94,0.12)" stroke="var(--accent-rose)" stroke-width="1.2"/>
  <text x="410" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-rose)">Different Host → Cross-Origin!</text>

  <rect x="550" y="16" width="240" height="52" rx="8" fill="rgba(16,185,129,0.12)" stroke="var(--accent-emerald)" stroke-width="1.5"/>
  <text x="670" y="37" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-emerald)">Backend API Origin</text>
  <text x="670" y="55" text-anchor="middle" font-size="11" fill="var(--text-secondary)">https://api.example.com</text>

  <line x1="150" y1="68" x2="150" y2="326" stroke="var(--border-color)" stroke-width="1.8"/>
  <line x1="670" y1="68" x2="670" y2="326" stroke="var(--border-color)" stroke-width="1.8"/>

  <rect x="38" y="84" width="224" height="34" rx="6" fill="var(--bg-tertiary)" stroke="var(--border-color)"/>
  <text x="150" y="105" text-anchor="middle" font-size="10.5" fill="var(--text-primary)">1. JS calls fetch(POST, JSON + Bearer)</text>

  <line x1="154" y1="142" x2="662" y2="142" stroke="var(--accent-amber)" stroke-width="2" marker-end="url(#arr-a4)"/>
  <text x="410" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-amber)">2. Browser sends Preflight: OPTIONS /v1/orders</text>
  <text x="410" y="158" text-anchor="middle" font-size="10" fill="var(--text-muted)">Origin: https://app.example.com | Access-Control-Request-Headers: Authorization, Content-Type</text>

  <line x1="666" y1="190" x2="158" y2="190" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#arr-e4)"/>
  <text x="410" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-emerald)">3. 204 No Content (API explicitly permits origin &amp; headers)</text>
  <text x="410" y="206" text-anchor="middle" font-size="10" fill="var(--text-muted)">Access-Control-Allow-Origin: https://app.example.com | Allow-Methods: POST | Allow-Headers: Authorization, Content-Type</text>

  <line x1="154" y1="246" x2="662" y2="246" stroke="var(--accent-blue)" stroke-width="2" marker-end="url(#arr-b4)"/>
  <text x="410" y="238" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-blue)">4. Browser now sends real request: POST /v1/orders</text>
  <text x="410" y="262" text-anchor="middle" font-size="10" fill="var(--text-muted)">Authorization: Bearer &lt;token&gt; + JSON body</text>

  <line x1="666" y1="296" x2="158" y2="296" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#arr-e4)"/>
  <text x="410" y="288" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-emerald)">5. 200 OK + JSON (with Access-Control-Allow-Origin) → Exposed to JS!</text>
  <text x="410" y="314" text-anchor="middle" font-size="10" fill="var(--text-muted)">If Allow-Origin is missing or mismatched, browser blocks JS from reading the response.</text>
</svg>`
              },
              {
                id: "diag-protocols",
                icon: "🔄",
                label: "5. REST vs SSE vs WS",
                title: "Web Communication Patterns: REST vs Server-Sent Events vs WebSockets",
                subtitle: "Choosing the right HTTP/TCP communication shape for standard API data fetching, one-way streams, and full-duplex realtime features.",
                caption: "**Key takeaway:** Default to **REST over HTTP/JSON** for CRUD APIs and OIDC auth endpoints. Use **SSE** when only the server pushes updates (notifications, AI token streaming), and **WebSockets** when client and server exchange rapid two-way messages.",
                svg: `<svg viewBox="0 0 820 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="REST vs SSE vs WebSockets Diagram">
  <defs>
    <marker id="arr-b5" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-blue)" />
    </marker>
    <marker id="arr-c5" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-cyan)" />
    </marker>
    <marker id="arr-e5" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-emerald)" />
    </marker>
    <marker id="arr-p5" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-purple)" />
    </marker>
  </defs>

  <rect x="20" y="20" width="248" height="280" rx="10" fill="var(--bg-primary)" stroke="var(--accent-blue)" stroke-width="1.5"/>
  <text x="144" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent-blue)">REST (HTTP Req / Res)</text>
  <text x="64" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-secondary)">Client</text>
  <text x="224" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-secondary)">API</text>
  <line x1="64" y1="84" x2="64" y2="215" stroke="var(--border-color)" stroke-width="1.5"/>
  <line x1="224" y1="84" x2="224" y2="215" stroke="var(--border-color)" stroke-width="1.5"/>
  <line x1="68" y1="106" x2="216" y2="118" stroke="var(--accent-blue)" stroke-width="2" marker-end="url(#arr-b5)"/>
  <text x="144" y="102" text-anchor="middle" font-size="10" font-weight="600" fill="var(--accent-blue)">GET / POST / PUT</text>
  <line x1="220" y1="146" x2="72" y2="158" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#arr-e5)"/>
  <text x="144" y="142" text-anchor="middle" font-size="10" font-weight="600" fill="var(--accent-emerald)">200 OK + JSON</text>
  <text x="144" y="196" text-anchor="middle" font-size="10" fill="var(--text-muted)">Stateless per request</text>
  <text x="144" y="246" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text-primary)">Best For:</text>
  <text x="144" y="266" text-anchor="middle" font-size="10" fill="var(--text-secondary)">CRUD APIs, data fetching,</text>
  <text x="144" y="282" text-anchor="middle" font-size="10" fill="var(--text-secondary)">OIDC discovery &amp; /token calls</text>

  <rect x="286" y="20" width="248" height="280" rx="10" fill="var(--bg-primary)" stroke="var(--accent-cyan)" stroke-width="1.5"/>
  <text x="410" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent-cyan)">SSE (1-Way HTTP Stream)</text>
  <text x="330" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-secondary)">Client</text>
  <text x="490" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-secondary)">Server</text>
  <line x1="330" y1="84" x2="330" y2="215" stroke="var(--border-color)" stroke-width="1.5"/>
  <line x1="490" y1="84" x2="490" y2="215" stroke="var(--border-color)" stroke-width="1.5"/>
  <line x1="334" y1="102" x2="482" y2="112" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#arr-c5)"/>
  <text x="410" y="98" text-anchor="middle" font-size="10" font-weight="600" fill="var(--accent-cyan)">GET /stream (Keep Open)</text>
  <line x1="486" y1="138" x2="338" y2="146" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#arr-e5)"/>
  <text x="410" y="134" text-anchor="middle" font-size="10" fill="var(--accent-emerald)">data: event 1</text>
  <line x1="486" y1="168" x2="338" y2="176" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#arr-e5)"/>
  <text x="410" y="164" text-anchor="middle" font-size="10" fill="var(--accent-emerald)">data: event 2</text>
  <line x1="486" y1="198" x2="338" y2="206" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#arr-e5)"/>
  <text x="410" y="194" text-anchor="middle" font-size="10" fill="var(--accent-emerald)">data: event 3</text>
  <text x="410" y="246" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text-primary)">Best For:</text>
  <text x="410" y="266" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Live feeds, notifications,</text>
  <text x="410" y="282" text-anchor="middle" font-size="10" fill="var(--text-secondary)">AI/LLM token streaming</text>

  <rect x="552" y="20" width="248" height="280" rx="10" fill="var(--bg-primary)" stroke="var(--accent-purple)" stroke-width="1.5"/>
  <text x="676" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent-purple)">WebSockets (Full-Duplex)</text>
  <text x="596" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-secondary)">Client</text>
  <text x="756" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-secondary)">Server</text>
  <line x1="596" y1="84" x2="596" y2="215" stroke="var(--border-color)" stroke-width="1.5"/>
  <line x1="756" y1="84" x2="756" y2="215" stroke="var(--border-color)" stroke-width="1.5"/>
  <line x1="600" y1="102" x2="748" y2="110" stroke="var(--accent-purple)" stroke-width="2" marker-end="url(#arr-p5)"/>
  <text x="676" y="98" text-anchor="middle" font-size="10" font-weight="600" fill="var(--accent-purple)">HTTP 101 Upgrade</text>
  <line x1="600" y1="140" x2="748" y2="148" stroke="var(--accent-blue)" stroke-width="2" marker-end="url(#arr-b5)"/>
  <text x="676" y="136" text-anchor="middle" font-size="10" fill="var(--accent-blue)">Client Frame →</text>
  <line x1="752" y1="170" x2="604" y2="178" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#arr-e5)"/>
  <text x="676" y="166" text-anchor="middle" font-size="10" fill="var(--accent-emerald)">← Server Frame</text>
  <line x1="600" y1="198" x2="748" y2="206" stroke="var(--accent-blue)" stroke-width="2" marker-end="url(#arr-b5)"/>
  <text x="676" y="216" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Persistent 2-way TCP tunnel</text>
  <text x="676" y="246" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text-primary)">Best For:</text>
  <text x="676" y="266" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Chat, multiplayer games,</text>
  <text x="676" y="282" text-anchor="middle" font-size="10" fill="var(--text-secondary)">collaborative editors</text>
</svg>`
              },
              {
                id: "diag-oidc",
                icon: "🪪",
                label: "6. OIDC & IdP Auth Flow",
                title: "OIDC Authentication & API Authorization Over HTTP (Auth Code + PKCE)",
                subtitle: "How front-channel browser redirects, back-channel HTTPS token exchanges, JWKS public keys, and Bearer API calls fit together.",
                caption: "**Key takeaway:** **OIDC** runs completely on standard HTTPS, `302` redirects, and JSON. The **ID Token** proves who logged in (**AuthN**), while the **Access Token** sent in `Authorization: Bearer` proves what API endpoints the caller can access (**AuthZ**).",
                svg: `<svg viewBox="0 0 820 390" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OIDC Authorization Code Flow with PKCE Diagram">
  <defs>
    <marker id="arr-b6" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-blue)" />
    </marker>
    <marker id="arr-p6" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-purple)" />
    </marker>
    <marker id="arr-c6" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-cyan)" />
    </marker>
    <marker id="arr-e6" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-emerald)" />
    </marker>
  </defs>

  <rect x="28" y="14" width="180" height="44" rx="8" fill="rgba(59,130,246,0.12)" stroke="var(--accent-blue)" stroke-width="1.5"/>
  <text x="118" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-blue)">Browser / Web App</text>
  <text x="118" y="50" text-anchor="middle" font-size="10" fill="var(--text-secondary)">https://app.example.com</text>

  <rect x="315" y="14" width="190" height="44" rx="8" fill="rgba(139,92,246,0.12)" stroke="var(--accent-purple)" stroke-width="1.5"/>
  <text x="410" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-purple)">Identity Provider (IdP)</text>
  <text x="410" y="50" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Auth0 / Okta / Google / Keycloak</text>

  <rect x="612" y="14" width="180" height="44" rx="8" fill="rgba(16,185,129,0.12)" stroke="var(--accent-emerald)" stroke-width="1.5"/>
  <text x="702" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-emerald)">Resource API</text>
  <text x="702" y="50" text-anchor="middle" font-size="10" fill="var(--text-secondary)">https://api.example.com</text>

  <line x1="118" y1="58" x2="118" y2="372" stroke="var(--border-color)" stroke-width="1.8"/>
  <line x1="410" y1="58" x2="410" y2="372" stroke="var(--border-color)" stroke-width="1.8"/>
  <line x1="702" y1="58" x2="702" y2="372" stroke="var(--border-color)" stroke-width="1.8"/>

  <line x1="698" y1="86" x2="418" y2="86" stroke="var(--accent-purple)" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#arr-p6)"/>
  <text x="556" y="79" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--accent-purple)">1. GET /.well-known/openid-configuration + jwks.json</text>

  <line x1="122" y1="132" x2="402" y2="132" stroke="var(--accent-blue)" stroke-width="2" marker-end="url(#arr-b6)"/>
  <text x="264" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-blue)">2. Front-Channel 302 → /authorize</text>
  <text x="264" y="147" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">scope=openid profile, state, code_challenge (PKCE)</text>

  <line x1="406" y1="184" x2="126" y2="184" stroke="var(--accent-cyan)" stroke-width="2" marker-end="url(#arr-c6)"/>
  <text x="264" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">3. User logs in at IdP → 302 Callback</text>
  <text x="264" y="199" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">?code=auth_code&amp;state=... (password never touches app)</text>

  <line x1="122" y1="234" x2="402" y2="234" stroke="var(--accent-purple)" stroke-width="2" marker-end="url(#arr-p6)"/>
  <text x="264" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-purple)">4. Back-Channel POST /oauth/token</text>
  <line x1="406" y1="256" x2="126" y2="256" stroke="var(--accent-purple)" stroke-width="2" marker-end="url(#arr-p6)"/>
  <text x="264" y="272" text-anchor="middle" font-size="10" font-weight="600" fill="var(--accent-purple)">Returns ID Token (AuthN) + Access Token (AuthZ)</text>

  <line x1="122" y1="308" x2="694" y2="308" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#arr-e6)"/>
  <text x="410" y="300" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-emerald)">5. GET /api/orders  |  Authorization: Bearer &lt;access_token&gt;</text>

  <line x1="698" y1="346" x2="126" y2="346" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#arr-e6)"/>
  <text x="410" y="338" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--accent-emerald)">6. Verify JWT with cached JWKS → 200 OK (or 401 / 403)</text>
</svg>`
              }
            ]
          },
          commands: [
            { cmd: "dig +short api.github.com && dig +trace api.github.com | head -n 20", desc: "Resolve a domain's IP addresses and trace DNS resolution from root servers" },
            { cmd: "curl -v --trace-time https://httpbin.org/get", desc: "Inspect DNS lookup, TLS 1.3 handshake, ALPN protocol (HTTP/2), and response headers with timestamps" },
            { cmd: "curl -i -H \"Accept: application/json\" -H \"Authorization: Bearer YOUR_TOKEN\" https://httpbin.org/bearer", desc: "Simulate an authenticated REST API fetch sending an OIDC/OAuth Bearer token" },
            { cmd: "curl -i -X OPTIONS -H \"Origin: http://localhost:3000\" -H \"Access-Control-Request-Method: POST\" -H \"Access-Control-Request-Headers: Authorization, Content-Type\" https://httpbin.org/anything", desc: "Test a browser CORS preflight request for an authenticated cross-origin JSON API call" },
            { cmd: "curl -s https://accounts.google.com/.well-known/openid-configuration | jq '{issuer, authorization_endpoint, token_endpoint, jwks_uri}'", desc: "Fetch and inspect an Identity Provider's live OIDC discovery endpoints over HTTPS" },
            { cmd: "openssl s_client -connect github.com:443 -servername github.com </dev/null 2>/dev/null | openssl x509 -noout -subject -issuer -dates", desc: "Verify an API or IdP's TLS certificate subject, issuing CA, and expiration dates" }
          ],
          labs: [
            {
              title: "Lab 4.1: Build a JSON HTTP API Server from Raw TCP Sockets",
              goal: "Write a minimal TCP server in Node.js or Python using raw sockets (not Express/Flask) that accepts a connection, parses the raw HTTP request text, and replies with a valid HTTP/1.1 JSON response.",
              task: "Prove that HTTP APIs are just formatted text riding over a TCP stream. Parse the request method/path, reply with `HTTP/1.1 200 OK`, `Content-Type: application/json`, `Content-Length`, double CRLF `\\r\\n\\r\\n`, and a JSON body—then verify it with `curl -v`."
            },
            {
              title: "Lab 4.2: Demystifying CORS & Authenticated `fetch()` Across Two Origins",
              goal: "Run a frontend app on `http://localhost:3000` and a backend JSON API on `http://localhost:5000`. Call `fetch()` with `Content-Type: application/json` and an `Authorization: Bearer` header, observe the CORS error and `OPTIONS` preflight in Browser DevTools, and fix it cleanly with explicit CORS headers.",
              steps: [
                "Create a frontend page on `:3000` that calls `fetch('http://localhost:5000/api/profile', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer test-jwt' }, body: JSON.stringify({ theme: 'dark' }) })`.",
                "Open Browser DevTools → Network tab and observe the browser blocking the response due to missing CORS headers.",
                "Add a CORS handler on `:5000` that responds `204 No Content` to `OPTIONS` preflight requests with `Access-Control-Allow-Origin: http://localhost:3000`, `Access-Control-Allow-Methods: GET, POST, OPTIONS`, and `Access-Control-Allow-Headers: Authorization, Content-Type`.",
                "Re-run the `fetch()` call and verify both the `OPTIONS` preflight and the `200 OK` JSON response succeed."
              ]
            },
            {
              title: "Lab 4.3: Trace an OIDC IdP Integration Over HTTP",
              goal: "Inspect a real Identity Provider's OIDC discovery & JWKS endpoints with `curl`, trace the `/authorize` redirect URL parameters (including PKCE), and enforce `401` vs `403` on a protected API endpoint.",
              steps: [
                "Fetch `https://accounts.google.com/.well-known/openid-configuration` with `curl` and locate `authorization_endpoint`, `token_endpoint`, `userinfo_endpoint`, and `jwks_uri`.",
                "Fetch the `jwks_uri` JSON and inspect the public RSA/EC keys (`kid`, `kty`, `alg`) that APIs use to verify JWT signatures locally.",
                "Build a local API route `/api/admin` that returns `401 Unauthorized` when `Authorization: Bearer ...` is missing/malformed, `403 Forbidden` when the token lacks an `admin` role/scope, and `200 OK` when authorized—testing all three paths with `curl -i`."
              ]
            }
          ],
          pitfalls: [
            "Confusing `401 Unauthorized` (missing, invalid, or expired credentials—'who are you?') with `403 Forbidden` (valid authentication, but insufficient permissions/scopes—'you cannot access this resource').",
            "Setting `Access-Control-Allow-Origin: *` alongside `Access-Control-Allow-Credentials: true` (browsers explicitly reject wildcard origins when cookies or credentials are sent).",
            "Exchanging an OIDC authorization code using a `client_secret` inside browser JavaScript instead of using **PKCE** (for public clients) or a secure backend server (for confidential clients).",
            "Skipping request timeouts (`AbortController`) or failing to reuse HTTP Keep-Alive connections, causing hanging UI spinners and repeated TCP + TLS handshake latency on every API fetch."
          ],
          checkpoint: [
            "I can explain IP, TCP, UDP, DNS, HTTP, and TLS in plain language and trace what happens on the network during a `fetch()` API call.",
            "I can read HTTP request/response anatomy (`Method`, `Headers`, `Body`, `2xx`/`3xx`/`4xx`/`5xx`) and inspect latency and headers with `curl -v` and Browser DevTools.",
            "I understand Same-Origin Policy, why `Authorization` or `Content-Type: application/json` headers trigger a CORS `OPTIONS` preflight, and how to configure CORS headers securely.",
            "I know when to choose REST over HTTP, Server-Sent Events (SSE), or WebSockets for web app features.",
            "I can trace an OIDC login and API authorization flow with an IdP: `/.well-known/openid-configuration`, `302` `/authorize` redirect with PKCE, back-channel `POST /token`, `jwks_uri` verification, and `Authorization: Bearer` headers."
          ]
        },
        {
          id: "web-architecture",
          title: "Web Architecture, Browsers & Auth",
          category: "Missing Core",
          badge: "Crucial",
          icon: "🏗️",
          summary: "Browser rendering & CSR/SSR/SSG delivery, Stateful Sessions vs JWTs, Cookie security flags, OAuth 2.0/OIDC, and BFF token storage.",
          whyItMatters: "Full stack engineers must understand both sides of the wire: how browsers parse HTML/CSS/JS and render pixels, and how user identity is securely verified across requests.",
          mentalModel: "The browser builds the DOM tree from HTML tokens, the CSSOM from styles, combines them into a Render Tree, calculates Layout (geometry), and Paints pixels. On the auth side, HTTP is stateless, so identity must be passed on every request via cryptographically signed tokens or session IDs.",
          keyConcepts: [
            {
              name: "Browser Rendering & Page Delivery (CRP, CSR, SSR & SSG)",
              desc: "**Basic explanation:** To turn code into pixels on screen (**Critical Rendering Path**), the browser parses HTML into the **DOM** and CSS into the **CSSOM**, combines visible nodes into a **Render Tree**, calculates sizes/positions (**Layout**), and draws pixels (**Paint & Composite**). Plain `<script>` tags pause HTML parsing, so use `defer` or `async` to avoid blocking first render. Where that HTML is built defines your **Rendering Architecture**: **CSR (SPA)** sends an empty HTML shell and renders in the browser via JS (rich interactivity, weaker SEO); **SSR** builds complete HTML on the server per request and **hydrates** JS events in the browser (fast first view + strong SEO); **SSG** pre-renders HTML once at build time for instant CDN delivery."
            },
            {
              name: "Stateful Sessions vs Stateless JWTs",
              desc: "**Basic explanation:** Because HTTP is **stateless** (each request arrives independent of the last), applications must track who is logged in across requests using either a **server-side session** or a **self-contained token**. With **Stateful Session Cookies**, the server stores user data in **Redis** or a database and sends only an opaque random ID in a cookie—making instant logout/revocation easy, at the cost of a shared store lookup per request and CSRF defense needs. With **Stateless JWTs (JSON Web Tokens)**, the signed `Header.Payload.Signature` payload carries user claims (`sub`, `role`, `exp`) that any backend service can verify cryptographically without a database lookup—though individual tokens cannot be revoked early without a blocklist or short expiry windows (5–15 min)."
            },
            {
              name: "Cookie Security Flags",
              desc: "**Basic explanation:** Browsers automatically include cookies on matching HTTP requests, making them convenient for auth—but dangerous if left unprotected. Setting **`HttpOnly`** blocks JavaScript (`document.cookie`) from reading the cookie, preventing **XSS** scripts from stealing session IDs or refresh tokens. Setting **`Secure`** restricts the cookie to encrypted **HTTPS** connections only. Setting **`SameSite`** defends against **CSRF (Cross-Site Request Forgery)**: `Strict` never sends the cookie on cross-site requests, `Lax` (modern default) allows safe top-level link navigations while blocking cross-site `POST` submissions, and `None` (must pair with `Secure`) permits cross-site embedded requests."
            },
            {
              name: "OAuth 2.0 & OpenID Connect (OIDC)",
              desc: "**Basic explanation:** Instead of every app storing passwords directly, **OAuth 2.0** provides delegated authorization (*what* an app can access) and **OIDC** layers user authentication (*who* the user is) on top using trusted Identity Providers like Google, GitHub, Auth0, or Okta. The modern standard is **Authorization Code Flow with PKCE**: the app creates a random `code_verifier` and hashed `code_challenge` before redirecting to the IdP, so even public browser apps can safely exchange the returned authorization code for tokens without exposing a `client_secret`. The response issues an **ID Token** (user identity claims), a short-lived **Access Token** (sent to APIs), and a **Refresh Token** (to silently obtain new access tokens)."
            },
            {
              name: "Token Storage & the BFF (Backend-for-Frontend) Pattern",
              desc: "**Basic explanation:** Where you store auth tokens in the browser decides what happens if a third-party script or XSS bug runs on your page. Storing long-lived tokens in `localStorage` or `sessionStorage` exposes them to any JavaScript on the origin. A safer pattern keeps short-lived **Access Tokens** in JavaScript memory only while storing **Refresh Tokens** in an `HttpOnly`, `Secure`, `SameSite` cookie with **refresh token rotation**. In high-security SPAs, a **BFF (Backend-for-Frontend)** proxy handles the OIDC token exchange on the server and issues only an `HttpOnly` session cookie to the browser, keeping all OAuth tokens completely out of browser JS."
            }
          ],
          diagrams: {
            sectionLabel: "📊 Visual Diagrams: Browsers, Rendering & Web Auth",
            icon: "📊",
            title: "Interactive Web Architecture & Auth Diagrams",
            subtitle: "Visual walkthroughs of browser rendering & CSR/SSR/SSG delivery, Sessions vs JWTs, Cookie flags, OAuth 2.0/OIDC with PKCE, and BFF token storage.",
            items: [
              {
                id: "diag-wa-rendering",
                icon: "🎨",
                label: "1. Rendering & CSR/SSR/SSG",
                title: "Critical Rendering Path & Page Delivery (CSR vs SSR vs SSG)",
                subtitle: "How a browser converts HTML/CSS/JS into pixels, and where HTML is generated across CSR, SSR, and SSG.",
                caption: "**Key takeaway:** Keep `<script defer>` out of the critical path so HTML parsing isn't paused. Choose **SSG** for static content, **SSR** for SEO + dynamic pages, and **CSR** for highly interactive logged-in apps.",
                svg: `<svg viewBox="0 0 820 345" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Browser Critical Rendering Path and CSR vs SSR vs SSG Diagram">
  <defs>
    <marker id="arr-wa-b1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-blue)" />
    </marker>
    <marker id="arr-wa-e1" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-emerald)" />
    </marker>
  </defs>

  <text x="410" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-primary)">1. Browser Critical Rendering Path (HTML/CSS → Pixels)</text>

  <rect x="24" y="38" width="116" height="44" rx="7" fill="rgba(59,130,246,0.12)" stroke="var(--accent-blue)" stroke-width="1.4"/>
  <text x="82" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-blue)">HTML → DOM</text>
  <text x="82" y="73" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">defer/async JS</text>

  <rect x="24" y="92" width="116" height="40" rx="7" fill="rgba(139,92,246,0.12)" stroke="var(--accent-purple)" stroke-width="1.4"/>
  <text x="82" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-purple)">CSS → CSSOM</text>
  <text x="82" y="124" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Style rules</text>

  <line x1="140" y1="62" x2="184" y2="80" stroke="var(--accent-blue)" stroke-width="1.8" marker-end="url(#arr-wa-b1)"/>
  <line x1="140" y1="110" x2="184" y2="92" stroke="var(--accent-blue)" stroke-width="1.8" marker-end="url(#arr-wa-b1)"/>

  <rect x="190" y="58" width="136" height="56" rx="8" fill="rgba(6,182,212,0.12)" stroke="var(--accent-cyan)" stroke-width="1.4"/>
  <text x="258" y="82" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-cyan)">Render Tree</text>
  <text x="258" y="100" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Visible nodes only</text>

  <line x1="326" y1="86" x2="362" y2="86" stroke="var(--accent-blue)" stroke-width="1.8" marker-end="url(#arr-wa-b1)"/>

  <rect x="368" y="58" width="130" height="56" rx="8" fill="rgba(245,158,11,0.12)" stroke="var(--accent-amber)" stroke-width="1.4"/>
  <text x="433" y="82" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-amber)">Layout</text>
  <text x="433" y="100" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Box size &amp; position</text>

  <line x1="498" y1="86" x2="534" y2="86" stroke="var(--accent-blue)" stroke-width="1.8" marker-end="url(#arr-wa-b1)"/>

  <rect x="540" y="58" width="124" height="56" rx="8" fill="rgba(16,185,129,0.12)" stroke="var(--accent-emerald)" stroke-width="1.4"/>
  <text x="602" y="82" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-emerald)">Paint</text>
  <text x="602" y="100" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Colors, text, borders</text>

  <line x1="664" y1="86" x2="696" y2="86" stroke="var(--accent-emerald)" stroke-width="1.8" marker-end="url(#arr-wa-e1)"/>

  <rect x="702" y="58" width="96" height="56" rx="8" fill="var(--bg-tertiary)" stroke="var(--border-color)" stroke-width="1.4"/>
  <text x="750" y="82" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-primary)">Composite</text>
  <text x="750" y="100" text-anchor="middle" font-size="10" fill="var(--text-muted)">GPU pixels</text>

  <line x1="24" y1="150" x2="796" y2="150" stroke="var(--border-color)" stroke-width="1"/>
  <text x="410" y="172" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-primary)">2. Rendering Architectures: Where Is HTML Built?</text>

  <rect x="24" y="188" width="246" height="140" rx="8" fill="var(--bg-primary)" stroke="var(--accent-amber)" stroke-width="1.4"/>
  <text x="147" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-amber)">CSR / SPA (In Browser)</text>
  <text x="147" y="232" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">1. Server sends empty &lt;div id="root"&gt;</text>
  <text x="147" y="250" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">2. Browser downloads JS + fetches API</text>
  <text x="147" y="268" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">3. JS builds DOM client-side</text>
  <text x="147" y="294" text-anchor="middle" font-size="10" font-weight="600" fill="var(--text-primary)">Best: Dashboards &amp; rich web apps</text>
  <text x="147" y="312" text-anchor="middle" font-size="10" fill="var(--text-muted)">Tradeoff: Slower initial paint &amp; SEO</text>

  <rect x="287" y="188" width="246" height="140" rx="8" fill="var(--bg-primary)" stroke="var(--accent-blue)" stroke-width="1.4"/>
  <text x="410" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-blue)">SSR (Server Per Request)</text>
  <text x="410" y="232" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">1. Server fetches data &amp; renders HTML</text>
  <text x="410" y="250" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">2. Browser displays page immediately</text>
  <text x="410" y="268" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">3. JS hydrates click/state handlers</text>
  <text x="410" y="294" text-anchor="middle" font-size="10" font-weight="600" fill="var(--text-primary)">Best: Dynamic SEO &amp; personalized pages</text>
  <text x="410" y="312" text-anchor="middle" font-size="10" fill="var(--text-muted)">Tradeoff: Higher server CPU per hit</text>

  <rect x="550" y="188" width="246" height="140" rx="8" fill="var(--bg-primary)" stroke="var(--accent-emerald)" stroke-width="1.4"/>
  <text x="673" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-emerald)">SSG (Built Ahead of Time)</text>
  <text x="673" y="232" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">1. Build pipeline generates static HTML</text>
  <text x="673" y="250" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">2. Files cached globally on CDN edges</text>
  <text x="673" y="268" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">3. Instant TTFB with zero DB query</text>
  <text x="673" y="294" text-anchor="middle" font-size="10" font-weight="600" fill="var(--text-primary)">Best: Docs, blogs, marketing sites</text>
  <text x="673" y="312" text-anchor="middle" font-size="10" fill="var(--text-muted)">Tradeoff: Rebuilds needed for updates</text>
</svg>`
              },
              {
                id: "diag-wa-sessions-jwt",
                icon: "🎫",
                label: "2. Sessions vs JWTs",
                title: "Stateful Session Cookies vs Stateless JWT Authentication",
                subtitle: "How the server remembers who you are across stateless HTTP requests using Redis-backed sessions versus cryptographically signed JWTs.",
                caption: "**Key takeaway:** **Sessions** are trivially revocable (delete the Redis key) and keep user data on the server. **JWTs** scale across independent microservices without a central session lookup, but must stay short-lived because they cannot be revoked early without a blocklist.",
                svg: `<svg viewBox="0 0 820 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stateful Sessions vs Stateless JWTs Diagram">
  <defs>
    <marker id="arr-wa-b2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-blue)" />
    </marker>
    <marker id="arr-wa-p2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-purple)" />
    </marker>
    <marker id="arr-wa-e2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-emerald)" />
    </marker>
  </defs>

  <rect x="20" y="16" width="380" height="296" rx="10" fill="var(--bg-primary)" stroke="var(--accent-blue)" stroke-width="1.5"/>
  <text x="210" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent-blue)">Stateful Session Cookie (Redis / DB)</text>

  <rect x="40" y="64" width="90" height="34" rx="6" fill="var(--bg-tertiary)" stroke="var(--border-color)"/>
  <text x="85" y="85" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-primary)">Browser</text>

  <rect x="170" y="64" width="96" height="34" rx="6" fill="var(--bg-tertiary)" stroke="var(--border-color)"/>
  <text x="218" y="85" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-primary)">API Server</text>

  <rect x="296" y="64" width="84" height="34" rx="6" fill="rgba(244,63,94,0.12)" stroke="var(--accent-rose)"/>
  <text x="338" y="85" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-rose)">Redis</text>

  <line x1="130" y1="76" x2="164" y2="76" stroke="var(--accent-blue)" stroke-width="1.8" marker-end="url(#arr-wa-b2)"/>
  <line x1="266" y1="76" x2="290" y2="76" stroke="var(--accent-blue)" stroke-width="1.8" marker-end="url(#arr-wa-b2)"/>

  <text x="42" y="126" font-size="10.5" fill="var(--text-secondary)">1. POST /login → Server writes session in Redis</text>
  <text x="42" y="144" font-size="10" fill="var(--text-muted)">   Redis key: sid_9f82a → { userId: 42, role: "admin" }</text>
  <text x="42" y="168" font-size="10.5" fill="var(--text-secondary)">2. Server sets Cookie: sid=sid_9f82a (HttpOnly)</text>
  <text x="42" y="192" font-size="10.5" fill="var(--text-secondary)">3. Next request: Browser sends Cookie → API looks up</text>
  <text x="42" y="210" font-size="10" fill="var(--text-muted)">   sid_9f82a in Redis on every request.</text>

  <rect x="38" y="228" width="344" height="68" rx="6" fill="rgba(16,185,129,0.08)" stroke="var(--accent-emerald)" stroke-width="1"/>
  <text x="50" y="248" font-size="10.5" font-weight="700" fill="var(--accent-emerald)">✓ Instant Logout / Revocation (delete Redis key)</text>
  <text x="50" y="266" font-size="10.5" fill="var(--text-secondary)">• Needs shared Redis store across servers</text>
  <text x="50" y="284" font-size="10.5" fill="var(--text-secondary)">• Must protect cookies with SameSite (CSRF)</text>

  <rect x="420" y="16" width="380" height="296" rx="10" fill="var(--bg-primary)" stroke="var(--accent-purple)" stroke-width="1.5"/>
  <text x="610" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent-purple)">Stateless JWT (Self-Contained Token)</text>

  <rect x="440" y="64" width="105" height="34" rx="6" fill="rgba(139,92,246,0.12)" stroke="var(--accent-purple)"/>
  <text x="492" y="85" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-purple)">Header (alg)</text>

  <rect x="553" y="64" width="118" height="34" rx="6" fill="rgba(6,182,212,0.12)" stroke="var(--accent-cyan)"/>
  <text x="612" y="85" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">Payload (claims)</text>

  <rect x="679" y="64" width="101" height="34" rx="6" fill="rgba(16,185,129,0.12)" stroke="var(--accent-emerald)"/>
  <text x="729" y="85" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-emerald)">Signature</text>

  <text x="442" y="126" font-size="10.5" fill="var(--text-secondary)">1. Login / IdP signs JWT with private key</text>
  <text x="442" y="144" font-size="10" fill="var(--text-muted)">   Claims: { sub: "42", role: "admin", exp: +15m }</text>
  <text x="442" y="168" font-size="10.5" fill="var(--text-secondary)">2. Client sends Authorization: Bearer &lt;jwt&gt;</text>
  <text x="442" y="192" font-size="10.5" fill="var(--text-secondary)">3. Any API verifies signature locally via public key</text>
  <text x="442" y="210" font-size="10" fill="var(--text-muted)">   (no central DB/Redis call needed per request!)</text>

  <rect x="438" y="228" width="344" height="68" rx="6" fill="rgba(139,92,246,0.08)" stroke="var(--accent-purple)" stroke-width="1"/>
  <text x="450" y="248" font-size="10.5" font-weight="700" fill="var(--accent-purple)">✓ Scales effortlessly across APIs &amp; microservices</text>
  <text x="450" y="266" font-size="10.5" fill="var(--text-secondary)">• Payload is Base64 (readable, NOT encrypted!)</text>
  <text x="450" y="284" font-size="10.5" fill="var(--text-secondary)">• Valid until exp unless short-lived / blocklisted</text>
</svg>`
              },
              {
                id: "diag-wa-cookies",
                icon: "🍪",
                label: "3. Cookie Security Flags",
                title: "How HttpOnly, Secure & SameSite Protect Browser Cookies",
                subtitle: "What each Set-Cookie flag blocks when attackers attempt XSS theft, network sniffing, or CSRF attacks.",
                caption: "**Key takeaway:** Every authentication or refresh cookie should include **`HttpOnly; Secure; SameSite=Lax`** (or `Strict` for sensitive apps). Never rely on cookies without `SameSite` or CSRF tokens.",
                svg: `<svg viewBox="0 0 820 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cookie Security Flags Diagram">
  <rect x="24" y="18" width="772" height="44" rx="8" fill="var(--bg-primary)" stroke="var(--accent-blue)" stroke-width="1.4"/>
  <text x="410" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-blue)">Set-Cookie: refresh_token=xyz; HttpOnly; Secure; SameSite=Lax; Path=/auth</text>

  <rect x="24" y="84" width="242" height="196" rx="10" fill="var(--bg-primary)" stroke="var(--accent-rose)" stroke-width="1.5"/>
  <text x="145" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent-rose)">HttpOnly</text>
  <text x="145" y="132" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text-primary)">Defends Against: XSS Theft</text>
  <rect x="42" y="148" width="206" height="48" rx="6" fill="rgba(244,63,94,0.1)" stroke="var(--accent-rose)" stroke-dasharray="4 3"/>
  <text x="145" y="168" text-anchor="middle" font-size="10.5" fill="var(--accent-rose)">document.cookie → ""</text>
  <text x="145" y="185" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Blocked from JavaScript access</text>
  <text x="145" y="222" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Even if injected JS runs on page,</text>
  <text x="145" y="238" text-anchor="middle" font-size="10" fill="var(--text-secondary)">it cannot read or exfiltrate</text>
  <text x="145" y="254" text-anchor="middle" font-size="10" fill="var(--text-secondary)">the session/refresh cookie.</text>

  <rect x="289" y="84" width="242" height="196" rx="10" fill="var(--bg-primary)" stroke="var(--accent-emerald)" stroke-width="1.5"/>
  <text x="410" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent-emerald)">Secure</text>
  <text x="410" y="132" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text-primary)">Defends Against: Sniffing</text>
  <rect x="307" y="148" width="206" height="48" rx="6" fill="rgba(16,185,129,0.1)" stroke="var(--accent-emerald)"/>
  <text x="410" y="168" text-anchor="middle" font-size="10.5" fill="var(--accent-emerald)">HTTPS ✓   |   HTTP ✕</text>
  <text x="410" y="185" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Encrypted TLS transport only</text>
  <text x="410" y="222" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Browser refuses to attach cookie</text>
  <text x="410" y="238" text-anchor="middle" font-size="10" fill="var(--text-secondary)">over plaintext HTTP requests</text>
  <text x="410" y="254" text-anchor="middle" font-size="10" fill="var(--text-secondary)">(allows localhost in dev).</text>

  <rect x="554" y="84" width="242" height="196" rx="10" fill="var(--bg-primary)" stroke="var(--accent-amber)" stroke-width="1.5"/>
  <text x="675" y="112" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent-amber)">SameSite</text>
  <text x="675" y="132" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text-primary)">Defends Against: CSRF</text>
  <rect x="572" y="148" width="206" height="48" rx="6" fill="rgba(245,158,11,0.1)" stroke="var(--accent-amber)"/>
  <text x="675" y="168" text-anchor="middle" font-size="10.5" fill="var(--accent-amber)">evil.com → POST yourapp.com ✕</text>
  <text x="675" y="185" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Cookie withheld on cross-site POST</text>
  <text x="675" y="222" text-anchor="middle" font-size="10" fill="var(--text-secondary)">• Strict: Same-site only</text>
  <text x="675" y="238" text-anchor="middle" font-size="10" fill="var(--text-secondary)">• Lax: Top-level GET links OK</text>
  <text x="675" y="254" text-anchor="middle" font-size="10" fill="var(--text-secondary)">• None + Secure: Cross-site OK</text>
</svg>`
              },
              {
                id: "diag-wa-oidc",
                icon: "🔐",
                label: "4. OAuth 2.0 & OIDC PKCE",
                title: "OAuth 2.0 + OIDC Authorization Code Flow with PKCE",
                subtitle: "Why PKCE protects browser and mobile apps without needing a client_secret, and how ID, Access, and Refresh tokens divide responsibilities.",
                caption: "**Key takeaway:** Even if an attacker intercepts the `?code=...` in a redirect URL, they cannot exchange it at `/token` without the original `code_verifier` kept inside your app.",
                svg: `<svg viewBox="0 0 820 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OAuth 2.0 and OIDC PKCE Flow Diagram">
  <defs>
    <marker id="arr-wa-b4" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-blue)" />
    </marker>
    <marker id="arr-wa-p4" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-purple)" />
    </marker>
    <marker id="arr-wa-e4" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-emerald)" />
    </marker>
  </defs>

  <rect x="24" y="16" width="210" height="44" rx="8" fill="rgba(59,130,246,0.12)" stroke="var(--accent-blue)" stroke-width="1.5"/>
  <text x="129" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-blue)">Web / Mobile App</text>
  <text x="129" y="51" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Generates random code_verifier</text>

  <rect x="330" y="16" width="210" height="44" rx="8" fill="rgba(139,92,246,0.12)" stroke="var(--accent-purple)" stroke-width="1.5"/>
  <text x="435" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-purple)">Identity Provider (IdP)</text>
  <text x="435" y="51" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Verifies user &amp; PKCE hash</text>

  <line x1="129" y1="60" x2="129" y2="322" stroke="var(--border-color)" stroke-width="1.6"/>
  <line x1="435" y1="60" x2="435" y2="322" stroke="var(--border-color)" stroke-width="1.6"/>

  <line x1="133" y1="92" x2="427" y2="92" stroke="var(--accent-blue)" stroke-width="2" marker-end="url(#arr-wa-b4)"/>
  <text x="282" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-blue)">1. Redirect /authorize + code_challenge = SHA256(verifier)</text>

  <line x1="431" y1="138" x2="137" y2="138" stroke="var(--accent-purple)" stroke-width="2" marker-end="url(#arr-wa-p4)"/>
  <text x="282" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-purple)">2. User logs in → Redirect back with ?code=abc&amp;state=xyz</text>

  <line x1="133" y1="186" x2="427" y2="186" stroke="var(--accent-blue)" stroke-width="2" marker-end="url(#arr-wa-b4)"/>
  <text x="282" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-blue)">3. POST /token (code + raw code_verifier)</text>

  <line x1="431" y1="234" x2="137" y2="234" stroke="var(--accent-emerald)" stroke-width="2" marker-end="url(#arr-wa-e4)"/>
  <text x="282" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-emerald)">4. IdP verifies SHA256(verifier) == challenge → Issues 3 Tokens</text>

  <rect x="24" y="256" width="516" height="62" rx="8" fill="var(--bg-primary)" stroke="var(--border-color)"/>
  <text x="40" y="278" font-size="10.5" font-weight="700" fill="var(--accent-blue)">ID Token (OIDC):</text>
  <text x="148" y="278" font-size="10.5" fill="var(--text-secondary)">Who the user is (sub, name, email)</text>
  <text x="40" y="298" font-size="10.5" font-weight="700" fill="var(--accent-emerald)">Access Token:</text>
  <text x="148" y="298" font-size="10.5" fill="var(--text-secondary)">Short-lived API permission (Bearer)</text>

  <rect x="564" y="24" width="232" height="294" rx="10" fill="var(--bg-primary)" stroke="var(--accent-cyan)" stroke-width="1.4"/>
  <text x="680" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-cyan)">Why 3 Separate Tokens?</text>
  <text x="580" y="84" font-size="10.5" font-weight="700" fill="var(--accent-blue)">1. ID Token (AuthN)</text>
  <text x="580" y="102" font-size="10" fill="var(--text-secondary)">Read by your app UI/backend</text>
  <text x="580" y="118" font-size="10" fill="var(--text-secondary)">to greet &amp; identify the user.</text>
  <text x="580" y="152" font-size="10.5" font-weight="700" fill="var(--accent-emerald)">2. Access Token (AuthZ)</text>
  <text x="580" y="170" font-size="10" fill="var(--text-secondary)">Short expiry (5–15 min).</text>
  <text x="580" y="186" font-size="10" fill="var(--text-secondary)">Sent to APIs with scoped roles.</text>
  <text x="580" y="220" font-size="10.5" font-weight="700" fill="var(--accent-purple)">3. Refresh Token</text>
  <text x="580" y="238" font-size="10" fill="var(--text-secondary)">Kept in HttpOnly cookie or BFF.</text>
  <text x="580" y="254" font-size="10" fill="var(--text-secondary)">Rotates silently to fetch new</text>
  <text x="580" y="270" font-size="10" fill="var(--text-secondary)">Access Tokens without re-login.</text>
</svg>`
              },
              {
                id: "diag-wa-bff",
                icon: "🏰",
                label: "5. Token Storage & BFF",
                title: "Where to Store Tokens: localStorage vs Memory + HttpOnly vs BFF",
                subtitle: "Comparing browser token storage trade-offs against XSS exposure and why modern SPAs use HttpOnly refresh cookies or a BFF proxy.",
                caption: "**Key takeaway:** Never store long-lived tokens in `localStorage`. Either keep a short-lived Access Token in JS memory with an **`HttpOnly` rotating Refresh Token**, or move all OAuth tokens server-side behind a **BFF**.",
                svg: `<svg viewBox="0 0 820 315" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Token Storage and BFF Pattern Comparison Diagram">
  <rect x="24" y="20" width="246" height="275" rx="10" fill="var(--bg-primary)" stroke="var(--accent-rose)" stroke-width="1.5"/>
  <text x="147" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--accent-rose)">✕ Avoid: localStorage</text>
  <rect x="44" y="66" width="206" height="58" rx="6" fill="rgba(244,63,94,0.1)" stroke="var(--accent-rose)"/>
  <text x="147" y="88" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text-primary)">Browser Storage (JS Readable)</text>
  <text x="147" y="108" text-anchor="middle" font-size="9.5" fill="var(--accent-rose)">localStorage.getItem("jwt")</text>
  <text x="147" y="156" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">Any XSS bug or compromised</text>
  <text x="147" y="174" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">npm script on the page can</text>
  <text x="147" y="192" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">silently steal tokens &amp; send</text>
  <text x="147" y="210" text-anchor="middle" font-size="10.5" fill="var(--text-secondary)">them to an attacker server.</text>
  <text x="147" y="264" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-rose)">High Blast Radius</text>

  <rect x="287" y="20" width="246" height="275" rx="10" fill="var(--bg-primary)" stroke="var(--accent-blue)" stroke-width="1.5"/>
  <text x="410" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--accent-blue)">✓ Memory + HttpOnly Refresh</text>
  <rect x="307" y="66" width="206" height="48" rx="6" fill="rgba(59,130,246,0.1)" stroke="var(--accent-blue)"/>
  <text x="410" y="87" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text-primary)">Access Token (JS Memory)</text>
  <text x="410" y="103" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Short-lived (5–15 min)</text>
  <rect x="307" y="126" width="206" height="48" rx="6" fill="rgba(16,185,129,0.1)" stroke="var(--accent-emerald)"/>
  <text x="410" y="147" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text-primary)">Refresh Token (Cookie)</text>
  <text x="410" y="163" text-anchor="middle" font-size="9.5" fill="var(--accent-emerald)">HttpOnly + Secure + SameSite</text>
  <text x="410" y="204" text-anchor="middle" font-size="10" fill="var(--text-secondary)">On page reload, POST /refresh</text>
  <text x="410" y="220" text-anchor="middle" font-size="10" fill="var(--text-secondary)">rotates cookie &amp; gets new JWT.</text>
  <text x="410" y="264" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-blue)">Good SPA Security Balance</text>

  <rect x="550" y="20" width="246" height="275" rx="10" fill="var(--bg-primary)" stroke="var(--accent-emerald)" stroke-width="1.5"/>
  <text x="673" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--accent-emerald)">★ BFF Proxy (Highest Security)</text>
  <rect x="570" y="66" width="206" height="48" rx="6" fill="var(--bg-tertiary)" stroke="var(--border-color)"/>
  <text x="673" y="87" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text-primary)">Browser: HttpOnly Session Only</text>
  <text x="673" y="103" text-anchor="middle" font-size="9.5" fill="var(--accent-emerald)">Zero OAuth tokens in JS!</text>
  <rect x="570" y="126" width="206" height="58" rx="6" fill="rgba(16,185,129,0.1)" stroke="var(--accent-emerald)"/>
  <text x="673" y="147" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text-primary)">BFF Server (Next.js / API)</text>
  <text x="673" y="164" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Stores tokens in Redis &amp; adds</text>
  <text x="673" y="178" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Authorization: Bearer to API</text>
  <text x="673" y="216" text-anchor="middle" font-size="10" fill="var(--text-secondary)">IdP tokens never touch browser.</text>
  <text x="673" y="264" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-emerald)">Recommended for Sensitive Apps</text>
</svg>`
              }
            ]
          },
          commands: [
            {
              cmd: "curl -s -o /dev/null -w \"TTFB: %{time_starttransfer}s | Size: %{size_download} bytes | HTTP %{http_code}\\n\" https://example.com && curl -s https://example.com | head -n 30",
              desc: "Measure TTFB and inspect the initial HTML response of a real app to distinguish SSR/SSG (full rendered markup) from CSR/SPA (empty shell like <div id=\"root\">)"
            },
            {
              cmd: "curl -s https://example.com | grep -iE '<(script|link[^>]+stylesheet)' | head -n 20",
              desc: "Audit <script> tags (defer/async vs render-blocking) and CSS links in a live page's HTML to spot Critical Rendering Path blockers"
            },
            {
              cmd: "npx lighthouse http://localhost:3000 --only-categories=performance --view",
              desc: "Run a real-browser Lighthouse audit against your app to inspect FCP, LCP, layout shifts (Reflows/CLS), TTI, and render-blocking assets"
            },
            {
              cmd: "curl -sI https://github.com | grep -i '^set-cookie:'",
              desc: "Inspect real Set-Cookie headers returned by a production server to check HttpOnly, Secure, Path, and SameSite flags"
            },
            {
              cmd: "curl -i -c cookie.txt -b cookie.txt -X POST http://localhost:4000/auth/login -H \"Content-Type: application/json\" -d '{\"email\":\"dev@example.com\",\"password\":\"secret\"}' && cat cookie.txt",
              desc: "Authenticate against a local app, save issued session/refresh cookies to cookie.txt, and inspect stored cookie attributes"
            },
            {
              cmd: "curl -i -b cookie.txt -c cookie.txt -X POST http://localhost:4000/auth/refresh",
              desc: "Replay the HttpOnly refresh cookie to rotate tokens and receive a new short-lived Access Token without touching localStorage"
            },
            {
              cmd: "python3 -c 'import sys,base64,json; p=sys.argv[1].split(\".\"); print(json.dumps([json.loads(base64.urlsafe_b64decode(x+\"=\"*(-len(x)%4))) for x in p[:2]], indent=2))' \"$JWT\"",
              desc: "Decode any real Access or ID Token JWT header and claims (sub, iss, aud, exp, scope) offline in your terminal without leaking tokens to web tools"
            },
            {
              cmd: "VERIFIER=$(openssl rand -base64 32 | tr -d '=+/' | cut -c1-43) && CHALLENGE=$(printf \"%s\" \"$VERIFIER\" | openssl dgst -sha256 -binary | openssl base64 -A | tr '+/' '-_' | tr -d '=') && echo \"code_verifier=$VERIFIER\" && echo \"code_challenge=$CHALLENGE\"",
              desc: "Generate a real RFC 7636 PKCE code_verifier and S256 code_challenge pair to test or trace an OIDC /authorize redirect flow"
            },
            {
              cmd: "openssl rand -base64 32",
              desc: "Generate a cryptographically secure 256-bit secret key for signing JWTs or encrypting server session cookies"
            }
          ],
          labs: [
            {
              title: "Lab 5.1: Build Secure Auth with HttpOnly Refresh Tokens",
              goal: "Implement authentication with short-lived JWT access tokens in memory and long-lived refresh tokens in an HttpOnly, SameSite cookie, with token rotation.",
              task: "Ensure that if an access token is compromised, its lifetime is capped to 15 minutes, while refresh tokens allow seamless UX without exposing secrets to `localStorage`."
            }
          ],
          pitfalls: [
            "Storing JWT access tokens in `localStorage` or `sessionStorage` where any XSS attack can silently steal them.",
            "Not understanding `SameSite` cookie attributes, leaving APIs open to Cross-Site Request Forgery (CSRF).",
            "Blocking the browser main thread with heavy synchronous JavaScript during initial page load."
          ],
          checkpoint: [
            "I understand the trade-offs between CSR, SSR, and SSG.",
            "I can explain why `HttpOnly` and `SameSite` cookie flags are essential for security.",
            "I know the pros and cons of JWTs versus Redis-backed sessions.",
            "I can trace the OAuth 2.0 Authorization Code flow with PKCE."
          ]
        }
      ]
    },
    {
      id: "phase-4",
      name: "Phase 4: Data, Storage & Application Security",
      duration: "Weeks 6 - 7",
      description: "Designing reliable relational schemas, query performance optimization, and defending applications against OWASP Top 10 vulnerabilities.",
      modules: [
        {
          id: "databases",
          title: "Databases, Data Modeling & Storage",
          category: "Missing Core",
          badge: "Crucial",
          icon: "💾",
          summary: "Relational modeling (Postgres), Normalization vs Denormalization, Indexes (B-Tree), Transactions & ACID, N+1 query problem, and migrations.",
          whyItMatters: "Code is temporary; data is permanent. 90% of backend performance bottlenecks and data corruption bugs stem from poorly designed database schemas, missing indexes, or naive ORM queries.",
          mentalModel: "A relational database is an optimized storage engine built on B-Tree indexes and Write-Ahead Logs (WAL). Without an index, the database must execute a sequential scan (O(N)) through every disk page to find a row.",
          keyConcepts: [
            {
              name: "Relational Modeling & Normalization",
              desc: "1NF, 2NF, 3NF. Foreign keys, primary keys (UUID vs auto-increment bigint), one-to-one, one-to-many, many-to-many junction tables."
            },
            {
              name: "ACID Properties & Isolation Levels",
              desc: "Atomicity, Consistency, Isolation (Read Committed, Repeatable Read, Serializable), Durability. Transactions (`BEGIN ... COMMIT / ROLLBACK`)."
            },
            {
              name: "Indexing & Query Plans",
              desc: "B-Tree, composite indexes (column order matters!), partial indexes, running `EXPLAIN ANALYZE` to spot Sequential Scans vs Index Scans."
            },
            {
              name: "The N+1 Query Problem",
              desc: "Occurs when an ORM queries a parent list (1 query) and then runs an additional query for each item's children (N queries). Solved with SQL JOINs or eager loading (`includes`/`select_related`)."
            },
            {
              name: "Database Migrations",
              desc: "Schema versioning, forward and rollback scripts, zero-downtime migrations (expand and contract pattern)."
            }
          ],
          commands: [
            { cmd: "EXPLAIN ANALYZE SELECT * FROM users WHERE email = 'test@example.com';", desc: "Inspect actual query execution time and index usage in PostgreSQL" },
            { cmd: "SELECT pid, query, state, age(clock_timestamp(), query_start) FROM pg_stat_activity WHERE state != 'idle';", desc: "Find long-running locking queries in Postgres" }
          ],
          labs: [
            {
              title: "Lab 6.1: The 1-Million Row Indexing Experiment",
              goal: "Populate a table with 1,000,000 mock user rows, run a query without an index and benchmark execution time with `EXPLAIN ANALYZE`, add a B-Tree index, and observe the 100x performance leap.",
              task: "Create `users (id serial, email text, created_at timestamp)`. Insert 1M rows. Query `WHERE email = '...'`. Compare Sequential Scan (50ms+) vs Index Scan (<0.5ms)."
            },
            {
              title: "Lab 6.2: Detect and Eliminate N+1 Queries",
              goal: "Write an API endpoint with an ORM that exhibits the N+1 problem, inspect database logs to see 101 queries executed, and optimize it into 1-2 queries with eager loading."
            }
          ],
          pitfalls: [
            "Over-indexing tables (each index slows down `INSERT`, `UPDATE`, and `DELETE` operations and wastes memory).",
            "Trusting ORMs blindly without checking the underlying SQL queries generated.",
            "Altering large tables with locking operations in production without running non-blocking migrations (`ADD COLUMN ... DEFAULT NULL`, `CREATE INDEX CONCURRENTLY`)."
          ],
          checkpoint: [
            "I can design a normalized 3NF relational schema with proper primary/foreign keys.",
            "I can read `EXPLAIN ANALYZE` output to check if a query is using an index scan.",
            "I know how the N+1 query problem occurs and how to fix it in code.",
            "I understand ACID guarantees and when database transactions are required."
          ]
        },
        {
          id: "security",
          title: "Application Security & OWASP Top 10",
          category: "Missing Core",
          badge: "Crucial",
          icon: "🛡️",
          summary: "SQL Injection, Cross-Site Scripting (XSS), CSRF, Server-Side Request Forgery (SSRF), Rate Limiting, and Secrets Management.",
          whyItMatters: "A feature is broken if it is insecure. Modern full-stack engineers are the first line of defense; security can no longer be an afterthought passed to an external audit team.",
          mentalModel: "Never trust user input. All input across HTTP parameters, headers, bodies, and query strings is untrusted data until validated, sanitized, and passed via parameterized queries.",
          keyConcepts: [
            {
              name: "SQL Injection (SQLi)",
              desc: "Concatenating user strings into SQL queries allows attackers to execute arbitrary SQL commands. Defended by parameterized queries and prepared statements."
            },
            {
              name: "Cross-Site Scripting (XSS)",
              desc: "Stored, Reflected, and DOM-based XSS. Attackers inject malicious JavaScript to steal cookies or session tokens. Defended by Content Security Policy (CSP) and HTML escaping."
            },
            {
              name: "Cross-Site Request Forgery (CSRF)",
              desc: "Tricking an authenticated user's browser into submitting unauthorized requests. Defended by `SameSite` cookies and Anti-CSRF tokens."
            },
            {
              name: "SSRF (Server-Side Request Forgery)",
              desc: "When a server is tricked into fetching an attacker-supplied URL, exposing internal services like AWS metadata `169.254.169.254`."
            },
            {
              name: "Rate Limiting & Brute Force Defense",
              desc: "Token bucket & sliding window algorithms, Redis-backed rate limiters for login and public API endpoints."
            }
          ],
          commands: [
            { cmd: "npm audit --production", desc: "Scan project dependencies for known security vulnerabilities" },
            { cmd: "trufflehog git file://. --since-commit HEAD~10", desc: "Scan git history for accidentally committed API keys and credentials" }
          ],
          labs: [
            {
              title: "Lab 7.1: Exploit & Patch a Vulnerable Login (SQLi)",
              goal: "Run a vulnerable script that concatenates input into `SELECT * FROM users WHERE user = '...' AND pass = '...'`, bypass login using `' OR '1'='1`, then rewrite it using parameterized prepared statements.",
              task: "Observe how parameterized queries treat input strictly as literals rather than executable SQL syntax."
            }
          ],
          pitfalls: [
            "Hardcoding API keys or secrets in source code or client-side bundles.",
            "Relying solely on client-side form validation without repeating validation on the server.",
            "Using unsalted MD5 or SHA256 for password hashing instead of bcrypt, Argon2, or PBKDF2."
          ],
          checkpoint: [
            "I know why string concatenation in SQL queries leads to SQL injection.",
            "I can explain XSS and how Content-Security-Policy (CSP) mitigates it.",
            "I understand the difference between authentication and authorization (RBAC/ABAC).",
            "I know how to hash passwords safely with Argon2 or bcrypt."
          ]
        }
      ]
    },
    {
      id: "phase-5",
      name: "Phase 5: Containers, CI/CD & Delivery Pipelines",
      duration: "Weeks 8 - 10",
      description: "Packaging applications reliably with Docker, automating tests and deployments with CI/CD, and building high-confidence test suites.",
      modules: [
        {
          id: "docker",
          title: "Docker & Containerization",
          category: "Requested Core",
          badge: "Fundamental",
          icon: "🐳",
          summary: "Linux cgroups & namespaces, Dockerfile best practices, multi-stage builds, volumes, bridge networks, and Docker Compose.",
          whyItMatters: "'It works on my machine' is solved by containers. Containers package your application with its exact OS runtime, dependencies, and configuration, ensuring identical execution from local dev to cloud production.",
          mentalModel: "A container is NOT a lightweight virtual machine. There is no hypervisor or guest OS kernel. A container is a standard Linux process isolated by the host kernel using Namespaces (what it can see) and cgroups (what resources it can use). Images are immutable stacks of read-only layers.",
          keyConcepts: [
            {
              name: "Container vs Virtual Machine",
              desc: "VMs run a full guest OS on top of a hypervisor. Containers share the host OS kernel, making them start in milliseconds with minimal memory overhead."
            },
            {
              name: "Layer Caching & Multi-Stage Builds",
              desc: "Docker caches layers based on instruction order. Multi-stage builds separate the build environment (compilers, heavy tools) from the production image (tiny runtime distroless/alpine image)."
            },
            {
              name: "Volumes & Persistent Storage",
              desc: "Containers are ephemeral: data inside disappears on exit. Named volumes and bind mounts (`-v $(pwd):/app`) persist data outside the container lifecycle."
            },
            {
              name: "Docker Networking",
              desc: "Default bridge network, custom user-defined bridge networks (providing automatic DNS service discovery between containers), host networking, and port publishing (`-p host:container`)."
            },
            {
              name: "Docker Compose",
              desc: "Orchestrating multi-container local environments (e.g., App + Postgres + Redis) with single commands: `docker compose up -d`."
            }
          ],
          commands: [
            { cmd: "docker build -t my-app:latest .", desc: "Build an image from Dockerfile in current directory" },
            { cmd: "docker run -d -p 8080:80 --name web nginx:alpine", desc: "Run a detached Nginx container mapping port 8080 to 80" },
            { cmd: "docker exec -it <container_id> sh", desc: "Open an interactive shell inside a running container" },
            { cmd: "docker compose logs -f app", desc: "Follow live logs from the 'app' service in compose" },
            { cmd: "docker system prune -a --volumes", desc: "Clean up unused images, containers, and volumes to free disk space" }
          ],
          labs: [
            {
              title: "Lab 8.1: Multi-Stage Production Dockerfile",
              goal: "Write an optimized multi-stage Dockerfile for a Node.js or Go application that leverages Docker layer caching for `package.json` / `go.mod` and produces a slim final image under 100MB.",
              task: "Compare image size and build times before and after reordering `COPY` instructions and implementing multi-stage build."
            },
            {
              title: "Lab 8.2: Full-Stack Dev Environment with Docker Compose",
              goal: "Create a `docker-compose.yml` linking a web application, a PostgreSQL database with a persistent volume, and a Redis cache on an internal network with healthchecks.",
              task: "Demonstrate that the web app resolves Postgres by service name `db` via internal DNS, and database state persists across `docker compose down` and `docker compose up`."
            }
          ],
          pitfalls: [
            "Running containers as the `root` user in production images (major container breakout security risk).",
            "Copying the whole project before `npm install` or `pip install`, which busts Docker's layer cache on every minor code edit.",
            "Storing state/database files directly in the container filesystem instead of a mounted volume."
          ],
          checkpoint: [
            "I know the technical difference between a process container and a virtual machine.",
            "I can write a multi-stage Dockerfile to minimize production image size.",
            "I understand how Docker layer caching works and how to structure instructions.",
            "I can assemble a multi-container stack with Docker Compose and named volumes."
          ]
        },
        {
          id: "cicd",
          title: "CI/CD & Automated Delivery",
          category: "Requested Core",
          badge: "Fundamental",
          icon: "🚀",
          summary: "GitHub Actions workflows, automated linting & unit tests, build artifacts, container registry publishing, secrets management, and blue-green deployments.",
          whyItMatters: "High-performing engineering teams ship small, verified changes multiple times a day. CI/CD transforms code integration from a stressful manual chore into an automated, predictable, and tested pipeline.",
          mentalModel: "Continuous Integration (CI) guarantees that code on the main branch is always tested, formatted, and buildable. Continuous Delivery/Deployment (CD) packages that tested code and pushes it automatically to staging or production environments.",
          keyConcepts: [
            {
              name: "CI/CD Core Concepts",
              desc: "Triggers (push, pull_request, schedule), Jobs (run on runners in parallel or sequential DAG), Steps (individual actions or run scripts), and Artifacts."
            },
            {
              name: "The CI Quality Gates",
              desc: "1. Code formatting & lint (Prettier, ESLint, Ruff). 2. Type checking (tsc, mypy). 3. Unit & Integration test execution. 4. Security vulnerability scan."
            },
            {
              name: "GitHub Actions Workflow Syntax",
              desc: "YAML syntax, `on: [push, pull_request]`, matrix builds for multiple OS/language versions, caching dependencies (`actions/cache`)."
            },
            {
              name: "Secrets Management & OIDC",
              desc: "Storing API keys in repository secrets, passing secrets securely as env vars, using OpenID Connect (OIDC) to authenticate with AWS/GCP without long-lived static keys."
            },
            {
              name: "Deployment Strategies",
              desc: "Rolling deployments, Blue-Green deployments (zero downtime switch), Canary releases (routing 5% traffic first), and Rollback mechanisms."
            }
          ],
          commands: [
            { cmd: "act pull_request", desc: "Run GitHub Actions workflows locally using Docker via 'act' CLI tool" },
            { cmd: "gh run list && gh run view --log", desc: "Inspect GitHub Actions pipeline runs and failure logs from the terminal" }
          ],
          labs: [
            {
              title: "Lab 9.1: Complete GitHub Actions CI Pipeline",
              goal: "Create a `.github/workflows/ci.yml` that runs on every pull request to `main`. It must checkout code, cache dependencies, run linter, typecheck, run automated tests with coverage report, and block PR merge if any step fails.",
              task: "Open a PR with an intentional test failure, observe the check fail and prevent merging, then push a fix to watch the CI green check unlock the PR."
            },
            {
              title: "Lab 9.2: Automated Docker Build & Push on Release Tag",
              goal: "Configure a CD workflow that automatically builds a multi-platform Docker container and publishes it to GitHub Packages (ghcr.io) whenever a git tag like `v1.0.0` is pushed."
            }
          ],
          pitfalls: [
            "Letting CI build times explode to 20+ minutes because caching (`node_modules`, pip, gradle) is missing.",
            "Putting sensitive deployment tokens in repository code instead of masked encrypted environment secrets.",
            "Not having an automated, tested rollback procedure when a deployment fails in production."
          ],
          checkpoint: [
            "I can write a GitHub Actions workflow from scratch in YAML.",
            "I understand the difference between Continuous Integration and Continuous Deployment.",
            "I know how to use dependency caching to speed up CI runs.",
            "I know how to configure branch protection rules to require passing CI before merging."
          ]
        },
        {
          id: "testing",
          title: "Testing & Code Quality",
          category: "Missing Core",
          badge: "Crucial",
          icon: "🧪",
          summary: "The Testing Pyramid (Unit, Integration, E2E), Test-Driven Mindset, Mocking vs Stubbing, and Regression Prevention.",
          whyItMatters: "Code without tests is legacy code the moment it is written. Tests provide the safety harness that allows developers to refactor with confidence, ship quickly, and prevent regression bugs.",
          mentalModel: "The Test Pyramid: Thousands of fast, isolated Unit Tests at the base; hundreds of Integration Tests in the middle verifying component interactions (e.g., API to real DB); dozens of End-to-End (E2E) browser tests at the apex verifying critical user journeys.",
          keyConcepts: [
            {
              name: "The Test Pyramid Breakdown",
              desc: "Unit Tests: function-level logic, runs in milliseconds. Integration Tests: tests API routes with test DB/services. E2E Tests (Playwright/Cypress): simulates full browser user clicks."
            },
            {
              name: "Test Doubles: Mocks, Stubs & Spies",
              desc: "Dummy (placeholder), Stub (pre-programmed response), Mock (verifies expected calls/parameters), Spy (records calls), and Fake (lightweight working implementation like in-memory DB)."
            },
            {
              name: "Test-Driven Development (TDD) Rhythm",
              desc: "Red (write failing test) -> Green (write minimal code to pass) -> Refactor (clean up code while tests remain green)."
            },
            {
              name: "Testing with Ephemeral Databases",
              desc: "Using Docker / Testcontainers to spin up fresh, isolated PostgreSQL or Redis instances for integration test suites rather than relying on mocks."
            }
          ],
          commands: [
            { cmd: "npm test -- --coverage --watch", desc: "Run test suite with code coverage and file watch mode" },
            { cmd: "npx playwright test --ui", desc: "Launch Playwright E2E interactive testing UI" }
          ],
          labs: [
            {
              title: "Lab 10.1: Write Integration Tests with Real Database",
              goal: "Write integration tests for a REST endpoint using Supertest/Pytest and a test database. Verify creation, idempotency, foreign key constraint handling, and clean database rollback after each test.",
              task: "Ensure each test is isolated so tests can run in parallel without race conditions."
            }
          ],
          pitfalls: [
            "Testing implementation details (internal private methods) instead of testing observable behavior (inputs and outputs).",
            "Mocking everything so aggressively that the tests pass while the real system fails in production.",
            "Writing flaky tests that depend on sleep timers or network availability."
          ],
          checkpoint: [
            "I can categorize tests into Unit, Integration, and E2E.",
            "I know when to use a real database in tests versus when to use a mock/stub.",
            "I know how to write deterministic, non-flaky automated tests.",
            "I understand how code coverage tools work and their limitations."
          ]
        }
      ]
    },
    {
      id: "phase-6",
      name: "Phase 6: Scalability, Systems & Modern AI Engineering",
      duration: "Weeks 11 - 12",
      description: "Scaling web architectures, caching, message queues, and leveraging modern AI workflows for maximum engineering leverage.",
      modules: [
        {
          id: "system-design",
          title: "System Design, Caching & Scalability",
          category: "Missing Core",
          badge: "Crucial",
          icon: "📈",
          summary: "Horizontal vs Vertical scaling, Load Balancers, Redis caching strategies, Message Queues (RabbitMQ/Kafka), and Idempotency.",
          whyItMatters: "Writing code that works for 10 users is easy; building a system that serves 100,000 users with low latency and zero data loss requires distributed systems thinking.",
          mentalModel: "Stateless applications scale horizontally behind load balancers. State is pushed to distributed databases and caches. Expensive or long-running work is decoupled asynchronously using background message queues.",
          keyConcepts: [
            {
              name: "Statelessness & Horizontal Scaling",
              desc: "Vertical scaling (bigger machine - limits exist). Horizontal scaling (more small machines). Applications must not store user session state in local memory."
            },
            {
              name: "Load Balancing & Algorithms",
              desc: "Round Robin, Least Connections, IP Hash. Layer 4 (TCP) vs Layer 7 (HTTP) routing, SSL termination, and health check probes."
            },
            {
              name: "Caching Strategies with Redis",
              desc: "Cache-Aside, Write-Through, Write-Back. Cache Invalidation ('the hardest problem'), TTLs, Cache Stampede / Thundering Herd mitigation."
            },
            {
              name: "Asynchronous Workflows & Message Queues",
              desc: "Decoupling slow tasks (sending emails, video encoding, webhook retries) using message brokers (RabbitMQ, Redis Streams, SQS, Kafka)."
            },
            {
              name: "Idempotency in Distributed Systems",
              desc: "Ensuring an operation produces the same result if executed multiple times (e.g., payment charges). Handled via unique Idempotency Keys."
            }
          ],
          commands: [
            { cmd: "redis-cli monitor", desc: "Stream all commands executed by the Redis server in real time" },
            { cmd: "redis-cli info memory", desc: "Inspect Redis memory consumption, fragmentation ratio, and key count" }
          ],
          labs: [
            {
              title: "Lab 11.1: Cache-Aside Pattern with Redis",
              goal: "Build an API endpoint that queries Redis first. On cache miss, fetch data from PostgreSQL, store the result in Redis with an expiration TTL, and serve subsequent requests in under 2ms.",
              task: "Implement cache eviction when the underlying database row is updated to maintain data consistency."
            },
            {
              title: "Lab 11.2: Background Job Processing with Queues",
              goal: "Set up a producer that pushes tasks onto a queue, and a worker process that consumes tasks with retries and dead-letter queue (DLQ) for failed jobs."
            }
          ],
          pitfalls: [
            "Using caching as a band-aid for broken, unindexed database queries.",
            "Not setting TTLs (Time-To-Live) on cache keys, leading to memory exhaustion.",
            "Doing long-running blocking tasks (e.g., PDF generation, external API calls) inside the synchronous HTTP request/response cycle."
          ],
          checkpoint: [
            "I know the difference between vertical and horizontal scaling.",
            "I can implement the Cache-Aside pattern with Redis including TTL and invalidation.",
            "I understand why background message queues are needed for asynchronous tasks.",
            "I know what idempotency is and how to design idempotent API endpoints."
          ]
        },
        {
          id: "ai-tools",
          title: "AI Tools & Workflows for Modern Engineers",
          category: "Requested Core",
          badge: "Modern Edge",
          icon: "🤖",
          summary: "Copilot, Cursor, OpenCode, Claude Code, prompt engineering for code, context management, test generation, and AI-assisted debugging.",
          whyItMatters: "AI is not replacing software engineers; engineers who effectively leverage AI tools are replacing those who don't. Mastering prompt precision, context boundaries, and verification habits boosts engineering productivity 3x-5x.",
          mentalModel: "Treat AI tools as an exceptionally knowledgeable, ultra-fast junior pair programmer with zero attention to security unless guided. You are the architect, reviewer, and decision maker. The quality of AI output directly correlates with the quality of the context and constraints provided.",
          keyConcepts: [
            {
              name: "The Modern AI Tool Landscape",
              desc: "Autocomplete & inline suggestions (GitHub Copilot), AI-native IDEs (Cursor), CLI & autonomous coding agents (OpenCode, Claude Code), and LLM API integrations."
            },
            {
              name: "Context Engineering & Prompt Architecture",
              desc: "Providing precise context: file references, schema definitions, error stack traces, and constraints ('Do not use external libraries', 'Must handle edge case X')."
            },
            {
              name: "AI-Assisted Testing & Refactoring",
              desc: "Prompting LLMs to generate boundary test cases, edge cases (empty arrays, overflow, nulls), and refactoring legacy code into clean architecture patterns."
            },
            {
              name: "Hallucination Defense & Verification",
              desc: "Never run AI-generated code blindly. Verifying non-existent library methods, insecure configurations, and subtle logic bugs. Always run tests and compilers."
            },
            {
              name: "Building with LLMs: APIs, Function Calling & Prompts",
              desc: "Structured outputs (JSON schema), tool/function calling, system prompts vs user prompts, token limits, and embedding/vector retrieval (RAG) basics."
            }
          ],
          commands: [
            { cmd: "opencode --help", desc: "Explore OpenCode CLI coding agent features and workflows" },
            { cmd: "gh copilot explain 'find . -name \"*.log\" -mtime +7 -delete'", desc: "Use CLI AI assistant to explain complex shell commands" }
          ],
          labs: [
            {
              title: "Lab 12.1: AI-Driven Test Generation & Edge-Case Discovery",
              goal: "Take a non-trivial algorithmic or business function (e.g., pricing discount calculator), use an AI coding tool with a structured prompt to generate a full unit test suite covering boundary conditions, and verify code coverage.",
              task: "Prompt structure: provide the function code, specify test framework, demand tests for nulls, negative numbers, boundary overflows, and floating point precision."
            },
            {
              title: "Lab 12.2: Debugging with Stack Traces & Context Curation",
              goal: "Take a real cryptic error stack trace and failed test output, craft a structured prompt with the relevant function, caller, and runtime environment, and evaluate how context quality changes the accuracy of the proposed fix."
            }
          ],
          pitfalls: [
            "Accepting AI suggestions without reading and understanding every line of code.",
            "Pasting proprietary company secrets, credentials, or sensitive customer PII into public AI chat interfaces.",
            "Asking AI vague questions ('why is my code broken?') without providing stack traces, expected vs actual output, and environment context."
          ],
          checkpoint: [
            "I know how to craft structured prompts with clear constraints for coding tasks.",
            "I use AI to accelerate writing unit tests, documentation, and boilerplate code.",
            "I rigorously verify AI code for security vulnerabilities, edge cases, and hallucinations.",
            "I understand the basics of LLM APIs, structured JSON outputs, and tool calling."
          ]
        }
      ]
    }
  ],

  // 12-Week Mentorship Learning Plan
  learningPlan: [
    {
      week: "Week 1",
      phase: "Phase 1",
      title: "Linux CLI, Processes & Real-Time Log Streaming",
      focus: "Background jobs (`&`), process IDs, stdout/stderr redirection to log files, real-time log following (`tail -f | grep`), and graceful termination (`kill -15`).",
      deliverable: "Run a background HTTP server, inspect with `lsof` and `ps`, stream filtered logs as requests hit, and cleanly terminate.",
      mentor1on1: "Walk through Unix stream redirection (`> 2>&1`), process signals, and troubleshooting port collisions."
    },
    {
      week: "Week 2",
      phase: "Phase 1",
      title: "Git & GitHub: From Basics to Advanced Workflows",
      focus: "**Basics:** GitHub account & 2FA, `gh` CLI auth, `.gitignore`, repo creation, branches & Pull Requests. **Advanced:** Commit DAG, interactive rebase (`git rebase -i`), `zdiff3` conflict resolution, `revert` & `reflog`.",
      deliverable: "Publish a protected GitHub repo & merge your first PR (Basics), then squash a multi-commit PR with `rebase -i` and resolve a concurrent PR conflict (Advanced).",
      mentor1on1: "Part 1: Audit GitHub account security & repo setup. Part 2: Live PR review, interactive rebase, and conflict resolution drill."
    },
    {
      week: "Week 3",
      phase: "Phase 2",
      title: "PKI, Asymmetric Cryptography & SSH Key Practice",
      focus: "Asymmetric cryptography, Ed25519 key generation, strict permissions (600/700), `ssh-agent`, `~/.ssh/config`, GitHub SSH auth, and SSH bastion tunnels.",
      deliverable: "Generate an Ed25519 keypair, configure `~/.ssh/config` with host aliases, authenticate to GitHub, and set up a local port tunnel (`ssh -L`).",
      mentor1on1: "Security audit of mentee's SSH keys, permissions, agent setup, and review of PKI Certificate Authorities."
    },
    {
      week: "Week 4",
      phase: "Phase 3",
      title: "Computer Networking, API Fetching, CORS & OIDC Over HTTP",
      focus: "TCP/IP & UDP basics, DNS resolution, HTTP/1.1–3, TLS handshake, CORS preflight, REST/SSE/WebSockets, API data fetching, and IdP auth with OIDC.",
      deliverable: "Build a raw TCP HTTP JSON server, fix cross-origin authenticated `fetch()` CORS errors, and inspect an OIDC IdP discovery & JWKS flow with `curl -v`.",
      mentor1on1: "Trace an authenticated API `fetch()` and an OIDC login redirect/token exchange step-by-step across DNS, TCP, TLS, and HTTP."
    },
    {
      week: "Week 5",
      phase: "Phase 3",
      title: "Web Architecture, Browsers & Authentication",
      focus: "Critical rendering path (DOM/CSSOM), SSR vs CSR vs SSG, Stateful Sessions vs JWTs, and secure cookie flags.",
      deliverable: "Build a full authentication flow with HttpOnly cookies, refresh token rotation, and protected routes.",
      mentor1on1: "Security audit of the authentication flow: analyzing vulnerabilities and storage options."
    },
    {
      week: "Week 6",
      phase: "Phase 4",
      title: "Relational Databases, Normalization & Query Optimization",
      focus: "Postgres schema design, foreign keys, B-Tree indexes, `EXPLAIN ANALYZE`, and the N+1 query problem.",
      deliverable: "Design a normalized database schema, seed with 500k records, diagnose slow queries, and add targeted indexes.",
      mentor1on1: "Live debugging session: reading `EXPLAIN ANALYZE` query plans together."
    },
    {
      week: "Week 7",
      phase: "Phase 4",
      title: "Web Security & OWASP Top 10 Hands-on",
      focus: "SQL Injection, Cross-Site Scripting (XSS), CSRF, CORS policies, rate limiting, and secrets management.",
      deliverable: "Exploit a deliberately vulnerable web app (SQLi and XSS) and implement proper defenses.",
      mentor1on1: "Review OWASP Top 10 checklist against an existing web service."
    },
    {
      week: "Week 8",
      phase: "Phase 5",
      title: "Docker Essentials & Multi-Stage Builds",
      focus: "Container mental model (namespaces/cgroups), layer caching, multi-stage builds, and non-root users.",
      deliverable: "Write an optimized multi-stage Dockerfile for an app, reducing image size by 70%+.",
      mentor1on1: "Deep dive into Docker image layers and container debugging techniques (`docker exec`, `docker inspect`)."
    },
    {
      week: "Week 9",
      phase: "Phase 5",
      title: "Multi-Container Systems with Docker Compose & Networking",
      focus: "Docker Compose, bridge networks, named volumes, service discovery, and health checks.",
      deliverable: "Configure a complete local environment with Web App, PostgreSQL, and Redis in `docker-compose.yml`.",
      mentor1on1: "Verify persistent storage across container restarts and inspect internal DNS resolution."
    },
    {
      week: "Week 10",
      phase: "Phase 5",
      title: "CI/CD Pipelines with GitHub Actions & Automated Testing",
      focus: "GitHub Actions workflow syntax, lint/typecheck/test quality gates, artifact caching, and secrets.",
      deliverable: "Set up a complete CI pipeline that tests code on every PR and blocks merging on failures.",
      mentor1on1: "Simulate a broken pipeline and review deployment pipeline safety patterns."
    },
    {
      week: "Week 11",
      phase: "Phase 6",
      title: "System Design, Caching with Redis & Asynchronous Queues",
      focus: "Horizontal scaling, load balancing, Cache-Aside pattern, cache invalidation, and background queues.",
      deliverable: "Implement Redis caching on an API and offload a heavy task (e.g. email sending) to a background worker queue.",
      mentor1on1: "Architectural whiteboard session: designing a scalable link shortener or feed service."
    },
    {
      week: "Week 12",
      phase: "Phase 6",
      title: "Modern AI Engineering Workflows & Capstone Project",
      focus: "Cursor/OpenCode/Copilot best practices, prompt engineering for code, AI test generation, hallucination defense, and final capstone.",
      deliverable: "Deploy a full-stack containerized app to production with CI/CD, Redis caching, Postgres, auth, and automated test suite.",
      mentor1on1: "Final capstone architecture review and transition into independent software engineering."
    }
  ]
};
