const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { createInfoPanel, createErrorResponse } = require('../utils/components');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('userinfo')
    .setDescription('Get information about a user')
    .addUserOption(option =>
      option.setName('target')
        .setDescription('The user to get info about')
        .setRequired(false)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const user = interaction.options.getUser('target') || interaction.user;
    const member = await interaction.guild.members.fetch(user.id).catch(() => null);

    if (!member) {
      return interaction.reply(createErrorResponse('Could not find that user in this server.'));
    }

    const roles = member.roles.cache
      .filter(r => r.id !== interaction.guild.id)
      .sort((a, b) => b.position - a.position)
      .map(r => `<@&${r.id}>`)
      .slice(0, 10);

    const createdAt = Math.floor(user.createdTimestamp / 1000);
    const joinedAt = Math.floor(member.joinedTimestamp / 1000);

    const lines = [
      `**User:** ${user.tag}`,
      `**ID:** \`${user.id}\``,
      `**Bot:** ${user.bot ? 'Yes' : 'No'}`,
      '',
      `**Account Created:** <t:${createdAt}:R>`,
      `**Joined Server:** <t:${joinedAt}:R>`,
      '',
      `**Roles (${member.roles.cache.size - 1}):** ${roles.length > 0 ? roles.join(', ') : 'None'}`,
      '',
      `**Timed Out:** ${member.isCommunicationDisabled() ? `Until <t:${Math.floor(member.communicationDisabledUntilTimestamp / 1000)}:F>` : 'No'}`,
    ];

    return interaction.reply(
      createInfoPanel(`User Info — ${user.tag}`, lines, 0x5865F2)
    );
  },
};
