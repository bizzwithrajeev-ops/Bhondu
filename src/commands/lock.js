const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { createSuccessResponse, createErrorResponse } = require('../utils/components');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('lock')
    .setDescription('Lock or unlock a channel')
    .addSubcommand(sub =>
      sub.setName('on')
        .setDescription('Lock the current channel (prevent sending messages)')
        .addStringOption(option =>
          option.setName('reason')
            .setDescription('Reason for locking')
            .setRequired(false)
        )
    )
    .addSubcommand(sub =>
      sub.setName('off')
        .setDescription('Unlock the current channel')
        .addStringOption(option =>
          option.setName('reason')
            .setDescription('Reason for unlocking')
            .setRequired(false)
        )
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

  async execute(interaction) {
    const subcommand = interaction.options.getSubcommand();
    const reason = interaction.options.getString('reason') || 'No reason provided';
    const everyoneRole = interaction.guild.roles.everyone;

    try {
      if (subcommand === 'on') {
        await interaction.channel.permissionOverwrites.edit(everyoneRole, {
          SendMessages: false,
        });

        return interaction.reply(
          createSuccessResponse(
            '🔒 Channel Locked',
            `This channel has been locked.\n**Reason:** ${reason}`
          )
        );
      } else {
        await interaction.channel.permissionOverwrites.edit(everyoneRole, {
          SendMessages: null,
        });

        return interaction.reply(
          createSuccessResponse(
            '🔓 Channel Unlocked',
            `This channel has been unlocked.\n**Reason:** ${reason}`
          )
        );
      }
    } catch (error) {
      console.error('Lock error:', error);
      return interaction.reply(
        createErrorResponse('Failed to modify channel permissions. Please try again.')
      );
    }
  },
};
