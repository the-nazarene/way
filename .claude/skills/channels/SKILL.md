---
name: channels
description: Check the YouTube channels this repo follows for new videos, report what's new, and pull timestamped transcripts for the ones the person picks. Use when someone types /channels, or says "check the channels", "anything new on YouTube", "are we caught up with the Jesus Way / Kam / Tabor / Christian", "grab the new episodes", or "add this channel to the list".
---

# /channels: what's new on the channels we follow

The repo keeps transcripts from a set of YouTube channels in `podcast-archive/`. This skill checks those channels for videos we don't hold, reports them, and pulls the ones the person wants.

- **The list of channels:** `podcast-archive/channels.json` (name, address, folder, scope, date last checked, and a `skip` list of videos left out on purpose).
- **The checker:** `python scripts/check-channels.py` (lists only; changes nothing).
- **The transcript puller:** `python scripts/pull-transcripts.py <file>` (writes the timestamped transcript into an archive file).

Transcripts are **pointers, not proof**. Nothing pulled here is a source, and nothing from it is quoted on a card without checking the primary text.

## What the person typed

- `/channels` with nothing after it: do step 1 for every channel, report, and ask which to pull.
- `/channels kameron` (or any word from a channel's name): check only that channel.
- `/channels pull ...` or "grab them" / "grab the first three": go on to step 2 for the videos named. If they said to grab everything new without being asked, do that without asking again.
- `/channels add <YouTube link>`: step 5.

## 1. Check

Fast-forward `main` first (`git pull --ff-only`), so the answer isn't stale. Then:

```
python scripts/check-channels.py            # all channels, the latest 40 videos per tab
python scripts/check-channels.py kameron    # one channel
python scripts/check-channels.py --all      # every video on the channel (slow; use when a channel was never checked)
```

Report to the person as a short table per channel that has something new: title, length, and the date posted if you looked it up. Say plainly which channels have nothing new. Then:

- **Apply the channel's `scope`** from `channels.json`. A new video that is outside it (a personal update, an unrelated series) is not pulled; propose adding it to `skip` with a one-line reason.
- **Clips cut from a full episode we already hold** don't need their own file. Say so and propose `skip`.
- Don't pull anything yet unless the person already asked for it.

## 2. Pull the ones they pick

Work on a branch, not on `main`.

For each video:

1. **Get the facts:** `yt-dlp --no-update --skip-download --print "%(upload_date)s | %(duration_string)s | %(title)s" --print "%(description).1500s" <url>`. The description names hosts and guests. Don't guess them.
2. **Make the file** in the channel's folder, following the newest file already there for the name pattern and the header (look at it first; folders differ). At minimum:

   ```markdown
   # <Title>

   **Hosts:** <from the description>          (or **Creator:**, whatever the folder uses)
   **Guest:** <if any>
   **Posted:** YYYY-MM-DD
   **Source:** [YouTube](https://www.youtube.com/watch?v=<id>)
   **Contributed by:** <the person who asked for the pull, by real name; ask once if you don't know>

   ---

   ## Summary

   *Notes pending. From the video description: <one or two plain sentences>. Full auto-generated transcript below.*

   ---

   ## Full Transcript

   ```

3. **Pull the captions:** `python scripts/pull-transcripts.py <the new files>`. It uses Apify if `APIFY_TOKEN` is set, otherwise the free `youtube-transcript-api` library (`python -m pip install youtube-transcript-api` once), otherwise yt-dlp. If yt-dlp hangs or says 429, YouTube is throttling it: install the library and run again.
4. **A video with captions turned off** fails with "no captions". Say so; the fallback is local Whisper on the audio (`PROCESSING-ROADMAP.md`, "A video with no captions"). Don't leave an empty file behind.
5. **Check the result:** the file's last timestamp should be close to the video's length.

## 3. Update the indexes

- The folder's own index and status files, if it has them (`00-overview.md`, `00-queue.md`, `TRANSCRIPT-STATUS.md`, `README.md`): add a row per new file. Until notes exist, a topic line comes from the video description and says so.
- Episode or video counts that name the folder: `podcast-archive/README.md`, the root `README.md`, `CLAUDE.md`.
- `PROCESSING-ROADMAP.md`: an inventory row when the pull is from a channel or contributor not yet listed there; "notes pending" goes in Next Up if nobody is writing them now.
- `python scripts/check-channels.py --mark-checked <name>` writes today's date as `last_checked`. Add agreed `skip` entries to `channels.json` by hand.
- `python scripts/processing-status.py` to refresh the status table.

## 4. Save

Commit on the branch, push, and give the person the pull-request link with a short neutral title (this machine may not have the `gh` CLI; the link is `https://github.com/the-nazarene/way/pull/new/<branch>`). Then report: what was pulled, what was skipped and why, what failed.

**Notes are a separate job.** A pulled transcript has no notes. Offer them; don't write them unasked for a four-hour livestream. When asked: `scripts/summarize-transcripts.py` writes machine notes in bulk, or write them by hand for one episode, checking every scripture and church-father claim against the held texts (`VERIFIED-SOURCES.md`) and logging anything that contradicts our research in `AUDIT-LIST.md`, not in the research files.

## 5. Add a channel

1. `python scripts/processing-status.py --check <link>` to see whether we already have it.
2. Add an entry to `podcast-archive/channels.json`: `name`, `url` (the `@handle` address, or a playlist link with `"tabs": []`), `folder`, `tabs` (`videos`, `streams`, and `shorts` only if wanted), `scope` in one plain sentence, `"last_checked": null`. Use `title_match` (a word or pattern the title must contain) when only one series on the channel is in scope.
3. Log it in `PROCESSING-ROADMAP.md` with who suggested it. Describe the channel, don't judge it: contributors read that file.
4. Run step 1 on it with `--all` and ask what to pull.

## Rules

- The repo is public. Pull only public YouTube videos.
- Never quote a transcript as a source, and never put quotation marks around caption text on a card.
- Don't widen a channel's scope on your own; the scope of this repo was set deliberately (`CLAUDE.md`, "Scope"). Ask Rex or Matt.
- Report failures as failures. A file with no transcript in it is not "done".
