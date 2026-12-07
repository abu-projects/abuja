const context = document.modelContext ?? navigator.modelContext;

if (typeof context?.registerTool === 'function') {
  const tool = {
    name: 'read_abuja_studio',
    description: 'Read Abuja’s public services, projects, FAQs and contact options in German or English.',
    inputSchema: {
      type: 'object',
      properties: { language: { type: 'string', enum: ['de', 'en'] } },
      additionalProperties: false,
    },
    async execute({ language = document.documentElement.lang.startsWith('en') ? 'en' : 'de' } = {}) {
      const path = language === 'en' ? '/en.md' : '/index.md';
      const response = await fetch(path);
      if (!response.ok || !response.headers.get('Content-Type')?.startsWith('text/markdown')) {
        throw new Error('The Abuja studio overview is currently unavailable.');
      }
      return { content: [{ type: 'text', text: await response.text() }] };
    },
  };

  try {
    Promise.resolve(context.registerTool(tool)).catch((error) => {
      console.warn('The Abuja WebMCP tool is unavailable.', error);
    });
  } catch (error) {
    console.warn('The Abuja WebMCP tool is unavailable.', error);
  }
}
