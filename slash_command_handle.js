const { SlashCommandBuilder } = require('discord.js');
import { add_channel_via_msg, remove_channel_via_msg, PREREQUISITES_PATH } from './channel_management.js'
module.exports = {
  data: new SlashCommandBuilder()
    .setName('channel')
    .setDescription('Manage channels')
    .addSubcommand(subcommand =>
      subcommand
        .setName('add')
        .setDescription('Add a channel')
        .addStringOption(option =>
          option
            .setName('channel-name')
            .setDescription('Channel name')
            .setRequired(true)
        )
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('remove')
        .setDescription('Remove a channel')
        .addStringOption(option =>
          option
            .setName('channel-name')
            .setDescription('Channel name')
            .setRequired(true)
        )
    ),

  async execute(interaction) {
    const subcommand = interaction.options.getSubcommand();
    const channelName =
      interaction.options.getString('channel-name');

    if (subcommand === 'add') {
      await interaction.reply(
        `Adding channel: ${channelName}`
      );
    }

    if (subcommand === 'remove') {
      await interaction.reply(
        `Removing channel: ${channelName}`
      );
    }
  }
};

