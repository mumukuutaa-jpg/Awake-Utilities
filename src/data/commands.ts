export type CommandCategory =
  | "General"
  | "Information"
  | "Moderation"
  | "Utility"
  | "Server"
  | "Fun";

export interface BotCommand {
  name: string;
  usage: string;
  description: string;
  category: CommandCategory;
}

export const CATEGORIES: CommandCategory[] = [
  "General",
  "Information",
  "Moderation",
  "Utility",
  "Server",
  "Fun",
];

export const FILTERS = ["All", ...CATEGORIES] as const;
export type CommandFilter = (typeof FILTERS)[number];

export const COMMANDS: BotCommand[] = [
  { name: "/help", usage: "/help", description: "Open the slash-command help menu.", category: "General" },
  { name: ".help", usage: ".help [command]", description: "Show every command or details for one command.", category: "General" },
  { name: ".ping", usage: ".ping", description: "Check the bot's response time and connection.", category: "General" },
  { name: ".prefix", usage: ".prefix", description: "Display the current message prefix: .", category: "General" },
  { name: ".invite", usage: ".invite", description: "Get the link to add the bot to another server.", category: "General" },
  { name: ".support", usage: ".support", description: "Get the link to the Discord support channel.", category: "General" },
  { name: ".stats", usage: ".stats", description: "View general bot and usage statistics.", category: "General" },
  { name: ".uptime", usage: ".uptime", description: "See how long the bot has been online.", category: "General" },
  { name: ".permissions", usage: ".permissions", description: "Review the permissions the bot needs.", category: "General" },

  { name: ".userinfo", usage: ".userinfo [@user]", description: "Show account, join and role information for a member.", category: "Information" },
  { name: ".serverinfo", usage: ".serverinfo", description: "Show a clean overview of the current server.", category: "Information" },
  { name: ".avatar", usage: ".avatar [@user]", description: "Display a member's profile picture in full size.", category: "Information" },
  { name: ".botinfo", usage: ".botinfo", description: "Show information about Awake Utilities.", category: "Information" },
  { name: ".roleinfo", usage: ".roleinfo <role>", description: "Show details and member count for a role.", category: "Information" },
  { name: ".channelinfo", usage: ".channelinfo [#channel]", description: "Show details about a text or voice channel.", category: "Information" },
  { name: ".whois", usage: ".whois [@user]", description: "Get a compact identity summary for a member.", category: "Information" },
  { name: ".roles", usage: ".roles", description: "List all roles in the current server.", category: "Information" },
  { name: ".emojis", usage: ".emojis", description: "List the custom emojis available in the server.", category: "Information" },

  { name: ".kick", usage: ".kick <user> [reason]", description: "Remove a member from the server.", category: "Moderation" },
  { name: ".ban", usage: ".ban <user> [reason]", description: "Ban a member from the server.", category: "Moderation" },
  { name: ".unban", usage: ".unban <user id>", description: "Remove a ban using a user ID.", category: "Moderation" },
  { name: ".mute", usage: ".mute <user> [duration]", description: "Temporarily restrict a member from speaking.", category: "Moderation" },
  { name: ".unmute", usage: ".unmute <user>", description: "Restore speaking access for a member.", category: "Moderation" },
  { name: ".warn", usage: ".warn <user> [reason]", description: "Add a warning to a member's record.", category: "Moderation" },
  { name: ".warnings", usage: ".warnings <user>", description: "View warnings recorded for a member.", category: "Moderation" },
  { name: ".clear", usage: ".clear <amount>", description: "Delete a set number of recent messages.", category: "Moderation" },
  { name: ".slowmode", usage: ".slowmode <seconds>", description: "Set a cooldown between messages in a channel.", category: "Moderation" },
  { name: ".lock", usage: ".lock [#channel]", description: "Restrict sending messages in a channel.", category: "Moderation" },
  { name: ".unlock", usage: ".unlock [#channel]", description: "Restore sending messages in a channel.", category: "Moderation" },

  { name: ".remind", usage: ".remind <time> <message>", description: "Set a reminder for yourself.", category: "Utility" },
  { name: ".poll", usage: ".poll <question> | <options>", description: "Create a quick reaction poll.", category: "Utility" },
  { name: ".translate", usage: ".translate <language> <text>", description: "Translate text into another language.", category: "Utility" },
  { name: ".time", usage: ".time [timezone]", description: "Check the current time for a timezone.", category: "Utility" },
  { name: ".calc", usage: ".calc <expression>", description: "Evaluate a mathematical expression.", category: "Utility" },
  { name: ".color", usage: ".color <hex>", description: "Preview a color and its values.", category: "Utility" },
  { name: ".qr", usage: ".qr <text>", description: "Generate a QR code from text or a link.", category: "Utility" },
  { name: ".shorten", usage: ".shorten <url>", description: "Create a shorter link.", category: "Utility" },
  { name: ".timestamp", usage: ".timestamp <time>", description: "Create a Discord timestamp string.", category: "Utility" },
  { name: ".choose", usage: ".choose <option> | <option>", description: "Pick one option at random.", category: "Utility" },
  { name: ".embed", usage: ".embed <text>", description: "Send your text in a clean embedded message.", category: "Utility" },
  { name: ".snipe", usage: ".snipe", description: "Show the most recently deleted message.", category: "Utility" },
  { name: ".note", usage: ".note <text>", description: "Save a short personal note.", category: "Utility" },
  { name: ".afk", usage: ".afk [reason]", description: "Set or clear your AFK status.", category: "Utility" },

  { name: ".setup", usage: ".setup", description: "Start the basic server setup flow.", category: "Server" },
  { name: ".config", usage: ".config", description: "View or change the server configuration.", category: "Server" },
  { name: ".welcome", usage: ".welcome [#channel]", description: "Configure welcome messages.", category: "Server" },
  { name: ".goodbye", usage: ".goodbye [#channel]", description: "Configure member leave messages.", category: "Server" },
  { name: ".autorole", usage: ".autorole <role>", description: "Assign a role to new members automatically.", category: "Server" },
  { name: ".logs", usage: ".logs [#channel]", description: "Choose a channel for moderation logs.", category: "Server" },
  { name: ".ticket", usage: ".ticket [topic]", description: "Open or configure a support ticket.", category: "Server" },
  { name: ".rank", usage: ".rank [@user]", description: "Show a member's activity rank.", category: "Server" },
  { name: ".leaderboard", usage: ".leaderboard", description: "Show the server activity leaderboard.", category: "Server" },

  { name: ".8ball", usage: ".8ball <question>", description: "Ask a simple yes-or-no question.", category: "Fun" },
  { name: ".coinflip", usage: ".coinflip", description: "Flip a coin.", category: "Fun" },
  { name: ".roll", usage: ".roll [sides]", description: "Roll a dice with a chosen number of sides.", category: "Fun" },
  { name: ".rps", usage: ".rps <choice>", description: "Play rock, paper, scissors.", category: "Fun" },
  { name: ".meme", usage: ".meme", description: "Show a random light-hearted meme.", category: "Fun" },
  { name: ".quote", usage: ".quote", description: "Show a random short quote.", category: "Fun" },
  { name: ".fact", usage: ".fact", description: "Show a random interesting fact.", category: "Fun" },
];
