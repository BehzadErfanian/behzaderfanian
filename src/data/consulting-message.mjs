/**
 * Fill the four existing bilingual message labels without changing the greeting.
 * No network, storage or side effects.
 * @param {string} template
 * @param {string[]} values
 * @returns {string}
 */
export function buildConsultingMessage(template, values) {
  const [greeting, ...labels] = template.split('\n');
  if (labels.length !== 4 || values.length !== 4) throw new Error('Invalid consulting message template');
  return [greeting, ...labels.map((label, index) => {
    const value = values[index].trim();
    return value ? label + ' ' + value : label;
  })].join('\n');
}
