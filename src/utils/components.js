const {
  ContainerBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  SectionBuilder,
  MessageFlags,
} = require('discord.js');

/**
 * Creates a moderation action response using Components v2
 * @param {Object} options
 * @param {string} options.title - Title of the action
 * @param {string} options.description - Description of what happened
 * @param {string} options.moderator - The moderator who performed the action
 * @param {string} options.target - The target user
 * @param {string} options.reason - Reason for the action
 * @param {number} options.color - Accent color for the container (decimal)
 * @returns {Object} Message payload with Components v2
 */
function createModResponse({ title, description, moderator, target, reason, color }) {
  const container = new ContainerBuilder()
    .setAccentColor(color);

  // Title
  container.addTextDisplayComponents(
    new TextDisplayBuilder().setContent(`# ${title}`)
  );

  // Separator
  container.addSeparatorComponents(new SeparatorBuilder().setDivider(true));

  // Description
  container.addTextDisplayComponents(
    new TextDisplayBuilder().setContent(description)
  );

  // Details section
  container.addSeparatorComponents(new SeparatorBuilder().setDivider(true));

  container.addTextDisplayComponents(
    new TextDisplayBuilder().setContent(
      `**Moderator:** ${moderator}\n**Target:** ${target}\n**Reason:** ${reason || 'No reason provided'}`
    )
  );

  // Timestamp
  container.addSeparatorComponents(new SeparatorBuilder().setDivider(true));

  container.addTextDisplayComponents(
    new TextDisplayBuilder().setContent(`-# Action performed at <t:${Math.floor(Date.now() / 1000)}:F>`)
  );

  return {
    components: [container],
    flags: MessageFlags.IsComponentsV2,
  };
}

/**
 * Creates an error response using Components v2
 * @param {string} message - Error message
 * @returns {Object} Message payload with Components v2
 */
function createErrorResponse(message) {
  const container = new ContainerBuilder()
    .setAccentColor(0xED4245); // Red

  container.addTextDisplayComponents(
    new TextDisplayBuilder().setContent(`# ❌ Error`)
  );

  container.addSeparatorComponents(new SeparatorBuilder().setDivider(true));

  container.addTextDisplayComponents(
    new TextDisplayBuilder().setContent(message)
  );

  return {
    components: [container],
    flags: MessageFlags.IsComponentsV2,
    ephemeral: true,
  };
}

/**
 * Creates a success response using Components v2
 * @param {string} title - Title
 * @param {string} message - Success message
 * @returns {Object} Message payload with Components v2
 */
function createSuccessResponse(title, message) {
  const container = new ContainerBuilder()
    .setAccentColor(0x57F287); // Green

  container.addTextDisplayComponents(
    new TextDisplayBuilder().setContent(`# ✅ ${title}`)
  );

  container.addSeparatorComponents(new SeparatorBuilder().setDivider(true));

  container.addTextDisplayComponents(
    new TextDisplayBuilder().setContent(message)
  );

  return {
    components: [container],
    flags: MessageFlags.IsComponentsV2,
  };
}

/**
 * Creates an info panel using Components v2
 * @param {string} title - Panel title
 * @param {string[]} lines - Lines of content
 * @param {number} color - Accent color
 * @returns {Object} Message payload with Components v2
 */
function createInfoPanel(title, lines, color = 0x5865F2) {
  const container = new ContainerBuilder()
    .setAccentColor(color);

  container.addTextDisplayComponents(
    new TextDisplayBuilder().setContent(`# ${title}`)
  );

  container.addSeparatorComponents(new SeparatorBuilder().setDivider(true));

  container.addTextDisplayComponents(
    new TextDisplayBuilder().setContent(lines.join('\n'))
  );

  return {
    components: [container],
    flags: MessageFlags.IsComponentsV2,
  };
}

module.exports = {
  createModResponse,
  createErrorResponse,
  createSuccessResponse,
  createInfoPanel,
};
