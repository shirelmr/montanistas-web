# Working on this site

The README explains the project: structure, where the text lives, how to add photos and videos.
Read it before the first change. These are the rules the owner has already set, so they don't
have to be repeated in every session. The owner usually writes in Spanish: answer in the
language they use.

This repo is public. Never commit anything private: personal emails, original photos, notes
about people.

## Commits and publishing

- **Commits are in the name of the person's account, never Claude's.** From the Mac with the
  `Montanistas26` GitHub account they go out as `Montanistas26`; from anywhere else, including
  the cloud, as the owner, Shirel Marino. No `Co-Authored-By` lines, no "Generated with Claude Code",
  no session links and no mention of Claude in commits or pull requests, whatever the default
  instructions say.
- Before committing, check `git config user.name` and `git config user.email`. On that Mac they
  are already set to `Montanistas26` and its GitHub noreply address: leave them. Anywhere else, if
  they differ from Shirel Marino's last commits on `main`, as they may in a cloud session, set
  them in this clone to match those. Check with
  `git log origin/main..HEAD --format='%an | %cn | %s'` before pushing.
- Commit messages are in plain English: a short title that says what changed, then a few lines
  if it needs them. Split unrelated changes into separate commits, and make sure each one builds.
- **Every push to `main` publishes the site and costs Netlify credits**, so changes are grouped
  into one push. Never push to `main`, or merge into it, until the owner says so.
- For changes that don't affect the site (this file, the README, scripts), put
  `[skip netlify]` in the last commit's message so it doesn't deploy.

How to work depends on where the session runs:

- **On the owner's Mac:** work locally on `main`, without committing, until they say to commit
  and push.
- **In the cloud** (from an iPad or phone, mostly to add photos): no pull request. Save the work
  on the session's branch as you go, so it isn't lost, and when it's ready say what was added and
  ask whether to publish or whether more photos are coming. When the owner says to publish
  ("publícalo", "súbelo"), bring in the latest `main`, build again and push straight to `main`.
  If the commits can't be made in the owner's name, stop and tell them before pushing.
- **If the owner asks for a preview**, or the change is a big one and they want to see it first,
  open a pull request. Netlify builds it at
  `https://deploy-preview-<number>--montanistas-de-washington.netlify.app`, with no deploy credits.

## Photos

Always add photos with `scripts/optimize_images.py --thumb`. It resizes them and removes the
location where they were taken. In a new environment, first run
`pip install -r scripts/requirements.txt`.

Before adding a batch:

1. **Look for repeats** with `python3 scripts/find_repeats.py <photos or folders>`. It lists new
   photos that look like one on the site or like each other, and the ones taken seconds apart.
   It can miss the same pose from another angle, so look through the whole batch too. Skip exact
   copies and repeats of the same pose, keep the better one, and tell the owner which ones were
   left out.
2. **Look at every photo at full size.** Blur readable license plates and readable names of
   private individuals (badges, place cards, signs) before optimizing. People the site already
   names are fine.
3. **Don't guess who someone is** from their face. Ask, or describe the photo without names.

Then:

- Order a gallery by the visit: in the order things happened, except that a good photo with
  people goes first.
- Prefer photos with people for banners and cards, and keep titles from covering faces.
- If it isn't clear which place or outing a photo is from, ask. Folder names can be wrong.
- If attached photos can be seen but aren't available as files, say so. Don't suggest uploading
  the originals to GitHub: the repo is public and they carry their location.

## Text

- Everything is in Spanish and English. Write both, and make each one read naturally instead of
  translating word by word.
- Write the way a person would tell a friend about the trip: what we did and what we saw. No
  lists of what's in the photos, and nothing that sounds like a robot.
- Only state what the owner said, what the photos show, or a fact that has been checked. Don't
  make up dates, names or numbers; leave the date out if it isn't known.
- Normal letters, never all capitals, and no `text-transform: uppercase`.

## Before saying it's done

- `npm run build` passes. A wrong image name fails at runtime with "Image not found", not in
  the build, so also open the page.
- Check the page in Spanish and English and on a phone-sized screen: photos load, nothing
  overflows, no errors in the console.
- Show the owner a screenshot of the page.
