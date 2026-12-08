export const configProviderLocales = {
  'zh-CN': {
    additions: {
      clientToolsTitle: '客户端与工具',
      codexLiveMediaRelayICEServers: {
        hint: '可选的 STUN/TURN 服务器，URL 支持 stun:、stuns:、turn: 或 turns:。JSON 配置 API 不返回 TURN 凭据。请通过密码字段填写凭据，勿将秘密暴露在截图或日志中。',
      },
      oauthErrorRules: {
        hint: '按 OAuth 渠道依次匹配上游错误，决定是否重试其他凭据或进入冷却。',
      },
      codexEnableApplyPatch: {
        label: '扩展 apply_patch 支持',
        hint: '默认关闭：仍保留模型原生声明的 freeform apply_patch 能力。开启后，所有路由执行器均支持的非模板及桥接模型也会声明 freeform 能力。',
      },
      codexWebSearchResultCacheEnabled: {
        label: '缓存 Codex 搜索结果',
        hint: '缓存并补回 Codex 客户端在后续请求历史中遗漏的网页搜索结果。默认关闭。',
      },
      codexWebSearchResultCacheTTL: {
        label: '搜索结果缓存有效期',
        hint: '支持 30m、24h 或整数秒。留空或设为 0 使用默认的 24 小时，不能为负数。',
      },
      codexWebSearchResultCacheLimit: {
        label: '搜索结果缓存容量',
        hint: '最多保留的缓存条目数。留空或设为 0 使用默认的 1024 条，不能为负数。',
      },
      claudeToolSearch: {
        label: 'Claude 工具搜索',
        hint: '为路由到 Claude 的 Codex Responses 请求启用工具搜索。支持的凭据使用 Anthropic 原生工具搜索，其余采用兼容转换。默认关闭。',
      },
    },
    validation: {
      invalid_session_affinity_rebind: '请选择 any、quota、never，或使用后端默认值。',
      invalid_oauth_error_rules: '请检查 {{channel}} 的状态码、匹配条件和动作。',
    },
  },
  'zh-TW': {
    additions: {
      clientToolsTitle: '用戶端與工具',
      oauthErrorRules: {
        channel: 'OAuth 管道（可輸入外掛管道名稱）',
      },
      codexEnableApplyPatch: {
        label: '擴充 apply_patch 支援',
        hint: '預設關閉：仍保留模型原生宣告的 freeform apply_patch 能力。開啟後，所有路由執行器均支援的非範本及橋接模型也會宣告 freeform 能力。',
      },
      codexWebSearchResultCacheEnabled: {
        label: '快取 Codex 搜尋結果',
        hint: '快取並補回 Codex 用戶端在後續請求歷史中遺漏的網頁搜尋結果。預設關閉。',
      },
      codexWebSearchResultCacheTTL: {
        label: '搜尋結果快取有效期',
        hint: '支援 30m、24h 或整數秒。留空或設為 0 使用預設的 24 小時，不得為負數。',
      },
      codexWebSearchResultCacheLimit: {
        label: '搜尋結果快取容量',
        hint: '最多保留的快取項目數。留空或設為 0 使用預設的 1024 筆，不得為負數。',
      },
      claudeToolSearch: {
        label: 'Claude 工具搜尋',
        hint: '為路由至 Claude 的 Codex Responses 請求啟用工具搜尋。支援的憑證使用 Anthropic 原生工具搜尋，其餘採用相容轉換。預設關閉。',
      },
    },
    validation: {
      invalid_session_affinity_rebind: '請選擇 any、quota、never，或使用後端預設值。',
      invalid_oauth_error_rules: '請檢查 {{channel}} 的狀態碼、比對條件與動作。',
    },
  },
  en: {
    additions: {
      clientToolsTitle: 'Client and tools',
      codexEnableApplyPatch: {
        label: 'Extend apply_patch support',
        hint: 'Default off: models with native freeform apply_patch support still advertise it. When enabled, eligible non-template and bridged models also advertise freeform if every routing executor supports it.',
      },
      codexWebSearchResultCacheEnabled: {
        label: 'Cache Codex search results',
        hint: 'Cache and restore web search results omitted from later Codex client request history. Default off.',
      },
      codexWebSearchResultCacheTTL: {
        label: 'Search result cache lifetime',
        hint: 'Accepts durations such as 30m or 24h, or integer seconds. Blank or 0 uses the default 24 hours. Must not be negative.',
      },
      codexWebSearchResultCacheLimit: {
        label: 'Search result cache capacity',
        hint: 'Maximum retained entries. Blank or 0 uses the default 1024 entries. Must not be negative.',
      },
      claudeToolSearch: {
        label: 'Claude tool search',
        hint: 'Enable tool search for Codex Responses requests routed to Claude. Supported credentials use Anthropic native tool search; other routes use a compatible translation. Default off.',
      },
    },
    validation: {
      invalid_session_affinity_rebind: 'Choose any, quota, never, or the backend default.',
      invalid_oauth_error_rules: 'Check the status, matches and action for {{channel}}.',
    },
  },
  ru: {
    additions: {
      clientToolsTitle: 'Клиент и инструменты',
      codexEnableApplyPatch: {
        label: 'Расширить поддержку apply_patch',
        hint: 'По умолчанию выключено: модели с нативной поддержкой freeform apply_patch сохраняют её. При включении подходящие модели без шаблона и модели с преобразованием протокола также объявляют freeform, если его поддерживают все исполнители маршрута.',
      },
      codexWebSearchResultCacheEnabled: {
        label: 'Кэшировать результаты поиска Codex',
        hint: 'Кэшировать и восстанавливать результаты веб-поиска, пропущенные в истории последующих запросов клиента Codex. По умолчанию выключено.',
      },
      codexWebSearchResultCacheTTL: {
        label: 'Срок хранения результатов поиска',
        hint: 'Длительность, например 30m или 24h, либо целое число секунд. Пустое поле или 0: 24 часа. Отрицательные значения запрещены.',
      },
      codexWebSearchResultCacheLimit: {
        label: 'Ёмкость кэша результатов поиска',
        hint: 'Максимальное число записей. Пустое поле или 0: 1024 записи. Отрицательные значения запрещены.',
      },
      claudeToolSearch: {
        label: 'Поиск инструментов Claude',
        hint: 'Включить поиск инструментов для запросов Codex Responses к Claude. Поддерживаемые учётные данные используют нативный поиск Anthropic, остальные — совместимое преобразование. По умолчанию выключено.',
      },
    },
    validation: {
      invalid_session_affinity_rebind: 'Выберите any, quota, never или значение по умолчанию.',
      invalid_oauth_error_rules: 'Проверьте код состояния, условия и действие для {{channel}}.',
    },
  },
  vi: {
    validation: {
      invalid_oauth_error_rules: 'Kiểm tra mã trạng thái, điều kiện khớp và hành động của {{channel}}.',
    },
  },
  ko: {
    validation: {
      invalid_oauth_error_rules: '{{channel}}의 상태 코드, 일치 조건 및 동작을 확인하세요.',
    },
  },
  tr: {
    validation: {
      invalid_oauth_error_rules: '{{channel}} için durum kodunu, eşleşmeleri ve eylemi kontrol edin.',
    },
  },
} as const;
