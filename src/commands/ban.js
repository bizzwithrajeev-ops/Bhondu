const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { createModResponse, createErrorResponse } = require('../utils/components');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('Ban a member from the server')
    .addUserOption(option =>
      option.setName('target')
        .setDescription('The member to ban')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('reason')
        .setDescription('Reason for the ban')
        .setRequired(false)
    )
    .addIntegerOption(option =>
      option.setName('days')
        .setDescription('Number of days of messages to delete (0-7)')
        .setMinValue(0)
        .setMaxValue(7)
        .setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),

  async execute(interaction) {
    const target = interaction.options.getMember('target');
    const reason = interaction.options.getString('reason') || 'No reason provided';
    const days = interaction.options.getInteger('days') || 0;

    if (!target) {
      return interaction.reply(createErrorResponse('User not found in this server.'));
    }

    if (!target.bannable) {
      return interaction.reply(
        createErrorResponse('I cannot ban this user. They may have a higher role than me.')
      );
    }

    if (target.id === interaction.user.id) {
      return interaction.reply(createErrorResponse('You cannot ban yourself.'));
    }

    try {
      await target.ban({ deleteMessageDays: days, reason });

      return interaction.reply(
        createModResponse({
          title: '🔨 Member Banned',
          description: `**${target.user.tag}** has been banned from the server.`,
          moderator: interaction.user.tag,
          target: target.user.tag,
          reason,
          color: 0xED4245, // Red
        })
      );
    } catch (error) {
      console.error('Ban error:', error);
      return interaction.reply(createErrorResponse('Failed to ban the member. Please try again.'));
    }
  },
};
