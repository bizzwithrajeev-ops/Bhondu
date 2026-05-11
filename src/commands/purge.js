const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { createSuccessResponse, createErrorResponse } = require('../utils/components');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('purge')
    .setDescription('Bulk delete messages from a channel')
    .addIntegerOption(option =>
      option.setName('amount')
        .setDescription('Number of messages to delete (1-100)')
        .setMinValue(1)
        .setMaxValue(100)
        .setRequired(true)
    )
    .addUserOption(option =>
      option.setName('target')
        .setDescription('Only delete messages from this user')
        .setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

  async execute(interaction) {
    const amount = interaction.options.getInteger('amount');
    const target = interaction.options.getUser('target');

    await interaction.deferReply({ ephemeral: true });

    try {
      let messages = await interaction.channel.messages.fetch({ limit: amount });

      if (target) {
        messages = messages.filter(msg => msg.author.id === target.id);
      }

      const deleted = await interaction.channel.bulkDelete(messages, true);

      const description = target
        ? `Deleted **${deleted.size}** message(s) from **${target.tag}** in this channel.`
        : `Deleted **${deleted.size}** message(s) in this channel.`;

      return interaction.editReply(
        createSuccessResponse('Messages Purged', description)
      );
    } catch (error) {
      console.error('Purge error:', error);
      if (error.code === 50034) {
        return interaction.editReply(
          createErrorResponse('Cannot delete messages older than 14 days.')
        );
      }
      return interaction.editReply(
        createErrorResponse('Failed to delete messages. Please try again.')
      );
    }
  },
};
