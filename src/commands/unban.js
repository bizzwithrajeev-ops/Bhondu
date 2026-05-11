const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { createModResponse, createErrorResponse } = require('../utils/components');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('unban')
    .setDescription('Unban a user from the server')
    .addStringOption(option =>
      option.setName('user_id')
        .setDescription('The user ID to unban')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('reason')
        .setDescription('Reason for the unban')
        .setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),

  async execute(interaction) {
    const userId = interaction.options.getString('user_id');
    const reason = interaction.options.getString('reason') || 'No reason provided';

    try {
      const banInfo = await interaction.guild.bans.fetch(userId);
      await interaction.guild.bans.remove(userId, reason);

      return interaction.reply(
        createModResponse({
          title: '🔓 User Unbanned',
          description: `**${banInfo.user.tag}** has been unbanned from the server.`,
          moderator: interaction.user.tag,
          target: banInfo.user.tag,
          reason,
          color: 0x57F287, // Green
        })
      );
    } catch (error) {
      if (error.code === 10026) {
        return interaction.reply(createErrorResponse('This user is not banned.'));
      }
      console.error('Unban error:', error);
      return interaction.reply(createErrorResponse('Failed to unban the user. Make sure the ID is valid.'));
    }
  },
};
