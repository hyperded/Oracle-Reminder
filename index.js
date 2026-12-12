// TODO:
// when bot first join auto add 1st channel
// improve parsing for text commands
// change text cmd from add-channel into channel with subcommands with add and remove
import 'dotenv/config'
import fs from 'node:fs/promises'
import { manual_command_handle } from './manual_handle/manual_command_handle.js'
import { Client, Events, GatewayIntentBits, GuildMessageManager, ChannelType, Partials, SlashCommandBuilder } from 'discord.js'
import { } from './slash_command_handle.js'
const token = process.env.DISCORD_TOKEN;
import { PREREQUISITES_PATH } from './channel_management.js';
import { channel } from 'node:diagnostics_channel';
import { MCPToolLoop } from './ai_stuff/MCPToolLoop.js'
import { execute as channel_management } from './slash_cmd_handle/ChannelManagement.js'
import { execute as text_summary } from './slash_cmd_handle/text_summary.js';

export const MANUAL_TEXT_COMMANDS = ["add channel", "remove channel"]
const slash_commands = {
  channel_manage: channel_management,
  text_summary: text_summary
}
// Create a new client instance
const client = new Client({
  intents: [GatewayIntentBits.Guilds,
  GatewayIntentBits.GuildMessages,
  GatewayIntentBits.DirectMessages,
  GatewayIntentBits.MessageContent],

  partials: [Partials.Channel, Partials.Message]
});

// Create a folder to save prerequisites.
fs.mkdir("./prerequisites", { recursive: true });

client.once(Events.ClientReady, async readyClient => {
  console.log(`Ready! Logged in as ${readyClient.user.tag}`);

  // getting prequesites 
  let json_data = { servers: {} };
  try {
    let prev_data = await fs.readFile(PREREQUISITES_PATH, 'utf-8');
    json_data = JSON.parse(prev_data);

  }

  catch (readError) {
    if (readError.code !== 'ENOENT') {
      console.log(readError);
      await msg_source.send("An error occurred while reading prerequisites.");
      console.log("CRITICAL ERROR !!");
      return;
    }
    else {
      await fs.writeFile(PREREQUISITES_PATH, JSON.stringify(json_data, null, 2));
      json_data = JSON.parse(prev_data);
    }
  }

});

// Log in to Discord 
client.login(token);
client.on("interactionCreate",)
client.on('messageCreate', manual_command_handle)
client.on("interactionCreate", async interaction => {
  const cmd = slash_commands[interaction.commandName]
  if (cmd) {
    await cmd(interaction)
  }
})
