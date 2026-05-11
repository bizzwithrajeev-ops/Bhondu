# Bhondu — Discord Moderation Bot

A Discord moderation bot built with **discord.js v14** using **Components v2** for rich, structured message layouts instead of traditional embeds.

## Features

| Command | Description |
|---------|-------------|
| `/ban` | Ban a member with optional message deletion |
| `/unban` | Unban a user by ID |
| `/kick` | Kick a member from the server |
| `/timeout` | Timeout (mute) a member for a duration |
| `/untimeout` | Remove a member's timeout |
| `/purge` | Bulk delete messages (optionally filter by user) |
| `/warn add` | Add a warning to a member |
| `/warn list` | View a member's warnings |
| `/warn clear` | Clear all warnings for a member |
| `/lock on` | Lock a channel (prevent messages) |
| `/lock off` | Unlock a channel |
| `/slowmode` | Set or disable slowmode |
| `/userinfo` | View detailed info about a user |

All responses use **Discord Components v2** — colored containers, text displays, and separators for a modern, clean look.

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- A Discord bot application ([Discord Developer Portal](https://discord.com/developers/applications))
- Bot must have the following intents enabled:
  - Server Members Intent
  - Message Content Intent

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/bizzwithrajeev-ops/Bhondu.git
cd Bhondu
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example env file and fill in your credentials:

```bash
cp .env.example .env
```

Edit `.env`:

```env
DISCORD_TOKEN=your_bot_token_here
CLIENT_ID=your_client_id_here
GUILD_ID=your_guild_id_here
```

> **Note:** `GUILD_ID` is optional. If set, commands are registered as guild commands (instant). If omitted, commands are registered globally (takes ~1 hour to propagate).

### 4. Start the bot

```bash
npm start
```

The bot will automatically register slash commands on startup.

## Project Structure

```
Bhondu/
├── src/
│   ├── index.js              # Main entry point
│   ├── deploy-commands.js    # Slash command registration
│   ├── commands/
│   │   ├── ban.js
│   │   ├── unban.js
│   │   ├── kick.js
│   │   ├── timeout.js
│   │   ├── untimeout.js
│   │   ├── purge.js
│   │   ├── warn.js
│   │   ├── lock.js
│   │   ├── slowmode.js
│   │   └── userinfo.js
│   └── utils/
│       └── components.js     # Components v2 builder helpers
├── data/                     # Auto-created for warnings storage
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Components v2

This bot uses Discord's new **Components v2** system instead of embeds. Messages are built with:

- **ContainerBuilder** — Top-level layout with accent colors
- **TextDisplayBuilder** — Rich text content with markdown
- **SeparatorBuilder** — Visual dividers between sections

All responses include the `MessageFlags.IsComponentsV2` flag for the new rendering engine.

## Required Bot Permissions

Make sure your bot has these permissions in your server:

- Ban Members
- Kick Members
- Moderate Members
- Manage Messages
- Manage Channels
- Read Message History

## Invite URL

Replace `YOUR_CLIENT_ID` with your bot's client ID:

```
https://discord.com/oauth2/authorize?client_id=YOUR_CLIENT_ID&permissions=1377007117430&scope=bot%20applications.commands
```

## License

MIT
