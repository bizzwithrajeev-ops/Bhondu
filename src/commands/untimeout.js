const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { createModResponse, createErrorResponse } = require('../utils/components');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('untimeout')
    .setDescription('Remove timeout from a member')
    .addUserOption(option =>
      option.setName('target')
        .setDescription('The member to untimeout')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('reason')
        .setDescription('Reason for removing the timeout')
        .setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const target = interaction.options.getMember('target');
    const reason = interaction.options.getString('reason') || 'No reason provided';

    if (!target) {
      return interaction.reply(createErrorResponse('User not found in this server.'));
    }

    if (!target.isCommunicationDisabled()) {
      return interaction.reply(createErrorResponse('This user is not currently timed out.'));
    }

    try {
      await target.timeout(null, reason);

      return interaction.reply(
        createModResponse({
          title: '🔊 Timeout Removed',
          description: `**${target.user.tag}**'s timeout has been removed.`,
          moderator: interaction.user.tag,
          target: target.user.tag,
          reason,
          color: 0x57F287, // Green
        })
      );
    } catch (error) {
      console.error('Untimeout error:', error);
      return interaction.reply(createErrorResponse('Failed to remove timeout. Please try again.'));
    }
  },
};
