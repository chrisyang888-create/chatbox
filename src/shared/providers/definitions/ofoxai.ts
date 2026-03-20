import { ModelProviderEnum, ModelProviderType } from '../../types'
import { defineProvider } from '../registry'
import OfoxAI from './models/ofoxai'

export const ofoxaiProvider = defineProvider({
  id: ModelProviderEnum.OfoxAI,
  name: 'OfoxAI',
  type: ModelProviderType.OpenAI,
  urls: {
    website: 'https://ofox.ai',
    docs: 'https://docs.ofox.ai/zh/api',
  },
  defaultSettings: {
    apiHost: 'https://api.ofox.ai',
    models: [
      {
        modelId: 'gpt-4o-mini',
        nickname: 'GPT-4o Mini',
        capabilities: ['tool_use', 'vision'],
        contextWindow: 128_000,
      },
      {
        modelId: 'claude-sonnet-4-20250514',
        nickname: 'Claude Sonnet 4',
        capabilities: ['tool_use', 'vision'],
        contextWindow: 200_000,
      },
      {
        modelId: 'gemini-2.5-flash',
        nickname: 'Gemini 2.5 Flash',
        capabilities: ['tool_use', 'vision'],
        contextWindow: 1_048_576,
      },
      {
        modelId: 'deepseek-chat',
        nickname: 'DeepSeek V3',
        capabilities: ['tool_use'],
        contextWindow: 64_000,
      },
      {
        modelId: 'deepseek-reasoner',
        nickname: 'DeepSeek R1',
        capabilities: ['reasoning'],
        contextWindow: 64_000,
      },
    ],
  },
  createModel: (config) => {
    return new OfoxAI(
      {
        apiKey: config.providerSetting.apiKey || '',
        model: config.model,
        temperature: config.settings.temperature,
        topP: config.settings.topP,
        maxOutputTokens: config.settings.maxTokens,
        stream: config.settings.stream,
      },
      config.dependencies
    )
  },
  getDisplayName: (modelId, providerSettings) => {
    return `OfoxAI (${providerSettings?.models?.find((m) => m.modelId === modelId)?.nickname || modelId})`
  },
})
