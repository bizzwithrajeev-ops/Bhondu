const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { createModResponse, createErrorResponse } = require('../utils/components');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('timeout')
    .setDescription('Timeout (mute) a member')
    .addUserOption(option =>
      option.setName('target')
        .setDescription('The member to timeout')
        .setRequired(true)
    )
    .addIntegerOption(option =>
      option.setName('duration')
        .setDescription('Duration in minutes')
        .setMinValue(1)
        .setMaxValue(40320) // 28 days max
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('reason')
        .setDescription('Reason for the timeout')
        .setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const target = interaction.options.getMember('target');
    const duration = interaction.options.getInteger('duration');
    const reason = interaction.options.getString('reason') || 'No reason provided';

    if (!target) {
      return interaction.reply(createErrorResponse('User not found in this server.'));
    }

    if (!target.moderatable) {
      return interaction.reply(
        createErrorResponse('I cannot timeout this user. They may have a higher role than me.')
      );
    }

    if (target.id === interaction.user.id) {
      return interaction.reply(createErrorResponse('You cannot timeout yourself.'));
    }

    try {
      const durationMs = duration * 60 * 1000;
      await target.timeout(durationMs, reason);

      const durationStr = duration >= 60
        ? `${Math.floor(duration / 60)}h ${duration % 60}m`
        : `${duration}m`;

      return interaction.reply(
        createModResponse({
          title: '🔇 Member Timed Out',
          description: `**${target.user.tag}** has been timed out for **${durationStr}**.`,
          moderator: interaction.user.tag,
          target: target.user.tag,
          reason,
          color: 0xEB459E, // Fuchsia
        })
      );
    } catch (error) {
      console.error('Timeout error:', error);
      return interaction.reply(createErrorResponse('Failed to timeout the member. Please try again.'));
    }
  },
};
