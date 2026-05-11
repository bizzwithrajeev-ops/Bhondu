const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { createModResponse, createErrorResponse } = require('../utils/components');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('Kick a member from the server')
    .addUserOption(option =>
      option.setName('target')
        .setDescription('The member to kick')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('reason')
        .setDescription('Reason for the kick')
        .setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),

  async execute(interaction) {
    const target = interaction.options.getMember('target');
    const reason = interaction.options.getString('reason') || 'No reason provided';

    if (!target) {
      return interaction.reply(createErrorResponse('User not found in this server.'));
    }

    if (!target.kickable) {
      return interaction.reply(
        createErrorResponse('I cannot kick this user. They may have a higher role than me.')
      );
    }

    if (target.id === interaction.user.id) {
      return interaction.reply(createErrorResponse('You cannot kick yourself.'));
    }

    try {
      await target.kick(reason);

      return interaction.reply(
        createModResponse({
          title: '👢 Member Kicked',
          description: `**${target.user.tag}** has been kicked from the server.`,
          moderator: interaction.user.tag,
          target: target.user.tag,
          reason,
          color: 0xFEE75C, // Yellow
        })
      );
    } catch (error) {
      console.error('Kick error:', error);
      return interaction.reply(createErrorResponse('Failed to kick the member. Please try again.'));
    }
  },
};
