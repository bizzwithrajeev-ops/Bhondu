const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const { createModResponse, createErrorResponse, createInfoPanel } = require('../utils/components');
const fs = require('fs');
const path = require('path');

const warnsPath = path.join(__dirname, '..', '..', 'data', 'warns.json');

function loadWarnings() {
  try {
    if (!fs.existsSync(warnsPath)) {
      fs.mkdirSync(path.dirname(warnsPath), { recursive: true });
      fs.writeFileSync(warnsPath, '{}');
    }
    return JSON.parse(fs.readFileSync(warnsPath, 'utf8'));
  } catch {
    return {};
  }
}

function saveWarnings(data) {
  fs.mkdirSync(path.dirname(warnsPath), { recursive: true });
  fs.writeFileSync(warnsPath, JSON.stringify(data, null, 2));
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName('warn')
    .setDescription('Warn a member or view warnings')
    .addSubcommand(sub =>
      sub.setName('add')
        .setDescription('Add a warning to a member')
        .addUserOption(option =>
          option.setName('target')
            .setDescription('The member to warn')
            .setRequired(true)
        )
        .addStringOption(option =>
          option.setName('reason')
            .setDescription('Reason for the warning')
            .setRequired(true)
        )
    )
    .addSubcommand(sub =>
      sub.setName('list')
        .setDescription('View warnings for a member')
        .addUserOption(option =>
          option.setName('target')
            .setDescription('The member to check')
            .setRequired(true)
        )
    )
    .addSubcommand(sub =>
      sub.setName('clear')
        .setDescription('Clear all warnings for a member')
        .addUserOption(option =>
          option.setName('target')
            .setDescription('The member whose warnings to clear')
            .setRequired(true)
        )
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const subcommand = interaction.options.getSubcommand();
    const target = interaction.options.getUser('target');
    const guildId = interaction.guild.id;

    const warnings = loadWarnings();
    const key = `${guildId}-${target.id}`;

    switch (subcommand) {
      case 'add': {
        const reason = interaction.options.getString('reason');

        if (!warnings[key]) {
          warnings[key] = [];
        }

        warnings[key].push({
          reason,
          moderator: interaction.user.tag,
          timestamp: Date.now(),
        });

        saveWarnings(warnings);

        return interaction.reply(
          createModResponse({
            title: '⚠️ Member Warned',
            description: `**${target.tag}** has been warned.\nThey now have **${warnings[key].length}** warning(s).`,
            moderator: interaction.user.tag,
            target: target.tag,
            reason,
            color: 0xFEE75C, // Yellow
          })
        );
      }

      case 'list': {
        const userWarnings = warnings[key] || [];

        if (userWarnings.length === 0) {
          return interaction.reply(
            createInfoPanel(
              `Warnings for ${target.tag}`,
              ['This user has no warnings. 🎉'],
              0x57F287
            )
          );
        }

        const lines = userWarnings.map((w, i) => {
          const date = new Date(w.timestamp).toLocaleDateString();
          return `**${i + 1}.** ${w.reason}\n-# By ${w.moderator} on ${date}`;
        });

        return interaction.reply(
          createInfoPanel(
            `Warnings for ${target.tag} (${userWarnings.length})`,
            lines,
            0xFEE75C
          )
        );
      }

      case 'clear': {
        const count = (warnings[key] || []).length;
        delete warnings[key];
        saveWarnings(warnings);

        return interaction.reply(
          createModResponse({
            title: '🧹 Warnings Cleared',
            description: `Cleared **${count}** warning(s) for **${target.tag}**.`,
            moderator: interaction.user.tag,
            target: target.tag,
            reason: 'Warnings cleared by moderator',
            color: 0x57F287, // Green
          })
        );
      }

      default:
        return interaction.reply(createErrorResponse('Unknown subcommand.'));
    }
  },
};
