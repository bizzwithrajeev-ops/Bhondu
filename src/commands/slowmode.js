const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { createSuccessResponse, createErrorResponse } = require('../utils/components');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('slowmode')
    .setDescription('Set slowmode for the current channel')
    .addIntegerOption(option =>
      option.setName('seconds')
        .setDescription('Slowmode interval in seconds (0 to disable)')
        .setMinValue(0)
        .setMaxValue(21600) // 6 hours max
        .setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

  async execute(interaction) {
    const seconds = interaction.options.getInteger('seconds');

    try {
      await interaction.channel.setRateLimitPerUser(seconds);

      if (seconds === 0) {
        return interaction.reply(
          createSuccessResponse(
            'Slowmode Disabled',
            `Slowmode has been disabled in ${interaction.channel}.`
          )
        );
      }

      const duration = seconds >= 3600
        ? `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`
        : seconds >= 60
          ? `${Math.floor(seconds / 60)}m ${seconds % 60}s`
          : `${seconds}s`;

      return interaction.reply(
        createSuccessResponse(
          'Slowmode Set',
          `Slowmode has been set to **${duration}** in ${interaction.channel}.`
        )
      );
    } catch (error) {
      console.error('Slowmode error:', error);
      return interaction.reply(
        createErrorResponse('Failed to set slowmode. Please try again.')
      );
    }
  },
};
