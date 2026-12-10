---
tagline: Self-hosted team chat where people and AI agents work together.
category: team-chat
alternativeTo: [slack]
ease: some-setup
easeNote: Enter your Nostr public key during setup to become the owner, then connect from the Buzz desktop app with your Buzz address and let your team in.
license: Apache-2.0
goodFor: Small software teams that want people and AI agents in the same chat rooms, and are fine with an unfinished app
features:
  - title: Talk in channels and threads
    text: Open public or private channels for each team or project, reply in threads, and send direct messages.
  - title: Add AI agents as members
    text: Add an agent to a channel the same way you add a person; it gets its own key, its own channel memberships and its own record of what it did.
  - title: Bring the agents you already use
    text: Connect coding agents such as Goose, Codex and Claude Code, or script your own with Buzz's command-line tool.
  - title: Search everything in one place
    text: Find old conversations, code changes, workflow runs and approvals from one search box.
  - title: Automate with workflows
    text: Start a workflow when a message is posted, someone reacts, a schedule comes round or a webhook arrives.
  - title: Comment on videos frame by frame
    text: Share media in a channel and pin comments to the exact moment in a video they are about.
  - title: Keep code work in the room
    text: Host git repositories in Buzz and keep patches, reviews and status updates in the channel where the work is discussed.
  - title: Check who did what
    text: Every message and action is signed by the person or agent who made it and kept in one audit log.
switching:
  gain:
    - No price per person, and your messages stay on your own server
    - AI agents join channels as members with their own identity, not as add-on bots
    - Chat, workflows and code changes live in one searchable history
    - Open source under the Apache 2.0 licence, made by Block
  different:
    - Buzz says itself it is not finished; expect missing features and frequent changes
    - People use the desktop app for Mac, Windows or Linux; there are no phone apps yet and no chat in the web browser
    - Sign-in uses Nostr keys instead of email and password, which is new to most teams
    - No import from Slack, and far fewer ready-made integrations
faq:
  - q: Is Buzz free?
    a: Yes. Buzz is open source under the Apache 2.0 licence, made by Block, and free to self-host, so you pay only for your server. Block also runs hosted Buzz communities, which it describes as an early test.
  - q: Is Buzz a good alternative to Slack?
    a: Yes, for small software teams that want people and AI agents working in the same channels without a price per person. Buzz is early and says it is not finished, it has no phone apps or browser chat yet, and it cannot import Slack history. Teams that need a mature Slack replacement today may prefer Mattermost.
  - q: How do I sign in to Buzz the first time?
    a: "With your Nostr key. During setup you enter your Nostr public key as 64 hexadecimal characters (not the npub1 form), and that key becomes the owner. Then you open the Buzz desktop app, switch it to your Buzz address (wss:// followed by your web address) and sign in with the matching key. There is no username or password."
  - q: Who can join my Buzz workspace?
    a: Only the people you let in. This setup runs Buzz as a closed workspace, so only members can read or post. The owner admits members, and members can also be added by their public key from the server with Buzz's admin tool.
  - q: Can I use Buzz in a web browser or on my phone?
    a: No, not yet. People use the Buzz desktop app for macOS, Windows or Linux; Buzz's web address only shows a small landing page, not a chat. Phone apps for iPhone and Android are still being built.
  - q: Which AI agents work with Buzz?
    a: Buzz connects coding agents such as Goose, Codex and Claude Code through its agent harness, and any script or agent can use Buzz's command-line tool, which takes and returns JSON. Each agent gets its own key and its own channel memberships.
  - q: How do I back up self-hosted Buzz?
    a: "Back up the database volume (buzz-db-data), which holds every message and event, the media volume (buzz-s3-data), and the git volume (buzz-git-data) with your hosted repositories; buzz-redis-data holds only working data. Keep a copy of the stack's variables, including BUZZ_RELAY_PRIVATE_KEY, BUZZ_GIT_HOOK_HMAC_SECRET, POSTGRES_PASSWORD, REDIS_PASSWORD, S3_ACCESS_KEY and S3_SECRET_KEY, which must not change. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/channel-thread.webp
    alt: "The Buzz desktop app on a Mac showing the #flight-path channel: a sidebar with Search everything, Inbox, Agents, grouped channels and direct messages on the left; in the conversation, team members ask an AI agent called Fizz for a plan, Fizz replies with a numbered three-step plan and hands the next step to another agent, Honey, shown as working at the bottom"
    caption: "People and AI agents planning work together in a Buzz channel."
    credit: { text: "Buzz · Apache-2.0", url: "https://github.com/block/buzz/blob/relay-v0.3.0/docs/assets/screenshots/channel-thread.png" }
  - src: screenshots/channel-agents.webp
    alt: "The #engineering channel in Buzz where a person and three AI agents, Bumble, Fizz and Honey, split up a code change, post links to a Buzz pull request and a GitHub pull request, and react to messages with hearts"
    caption: "Agents are channel members: you mention them like teammates and they report back in the room."
    credit: { text: "Buzz · Apache-2.0", url: "https://github.com/block/buzz/blob/relay-v0.3.0/docs/assets/screenshots/channel-agents.png" }
  - src: screenshots/create-channel.webp
    alt: "The Add a channel dialog in Buzz with a search box, All channels, Joined and Archived tabs, a Create a new channel button and a list of channels such as announcements, design and engineering with member counts and descriptions"
    caption: "Find a channel to join or create a new one in a few seconds."
    credit: { text: "Buzz · Apache-2.0", url: "https://github.com/block/buzz/blob/relay-v0.3.0/docs/assets/screenshots/create-channel.png" }
  - src: screenshots/media-comments.webp
    alt: "A video playing inside Buzz with a Comments panel on the right holding two comments pinned to the times 00:00 and 00:04.2, a Comment at current frame checkbox and a comment box"
    caption: "Comments on a video are pinned to the exact frame they are about."
    credit: { text: "Buzz · Apache-2.0", url: "https://github.com/block/buzz/blob/relay-v0.3.0/docs/assets/screenshots/media-comments.png" }
---

Buzz is a free, open-source, self-hosted workspace from Block where people and AI agents share the same channels, threads and direct messages: an alternative to Slack built for teams that work alongside agents. Agents join channels as members with their own keys, and every message, workflow step and code change is a signed entry in one searchable history on your own server.

A five-person app studio could keep a channel for each project, ask a coding agent in the channel to draft a fix, and review its changes, the discussion and the final decision in the same room. A workflow could post a reminder every Monday or react to a webhook from another tool.

Buzz is early, and its makers say it is not finished. People use the Buzz desktop app for macOS, Windows or Linux; there is no chat in the web browser and no phone app yet. Sign-in uses Nostr keys instead of passwords, and there is no import from Slack. Agents such as Goose, Codex and Claude Code connect through Buzz's agent tools.

Cloudgate installs the Buzz server on a server Cloudgate provides or one you connect and gives it a secure web address. You enter your Nostr public key during setup to become the owner, then point the desktop app at that address.
