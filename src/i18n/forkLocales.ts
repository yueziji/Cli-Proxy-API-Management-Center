import type { Resource } from 'i18next';
import { mergeLocale, type LocaleRecord } from './mergeLocale';
import { compatibilityLocales } from './compatibilityLocales';
import { configProviderLocales } from './configProviderLocales';
import { modelRetryLocales } from './modelRetryLocales';
import { pluginJsonLocales } from './pluginJsonLocales';

// 两个现有命名空间共用本地请求日志文案。
const requestLogLocales = {
  'zh-CN': {
    visual: {
      sections: {
        system: {
          request_log: '请求日志',
          request_log_desc: '仅在需要排查问题时开启，日常请保持关闭。',
        },
      },
    },
  },
  'zh-TW': {
    visual: {
      sections: {
        system: {
          request_log: '請求記錄',
          request_log_desc: '僅在需要排查問題時開啟，日常請保持關閉。',
        },
      },
    },
  },
  en: {
    visual: {
      sections: {
        system: {
          request_log: 'Request Logging',
          request_log_desc: 'Keep this off unless you need detailed troubleshooting.',
        },
      },
    },
  },
  ru: {
    visual: {
      sections: {
        system: {
          request_log: 'Журналирование запросов',
          request_log_desc: 'Оставьте выключенным, если подробная диагностика не нужна.',
        },
      },
    },
  },
} as const;

// 本地新增和覆盖文案集中在这里，基础 JSON 仅保留上游文案及必要的推广剔除。
export const forkLocales = {
  'zh-CN': {
    compatibilitySettings: compatibilityLocales['zh-CN'],
    modelRetryOverrides: modelRetryLocales['zh-CN'],
    pluginJsonEditor: pluginJsonLocales['zh-CN'],
    auth_files: {
      refresh_interval_label: '刷新间隔（refresh_interval）',
      refresh_interval_placeholder: '例如: 15m / 3h / 900s',
      refresh_interval_hint:
        '填写正数秒值或 Go duration，例如 900、15m、3h；清空可恢复后端默认刷新策略。',
      refresh_interval_invalid:
        '请输入有效的正数秒值或 Go duration，例如 900、15m 或 3h，且不能超出后端时长范围。',
      websockets_display: 'WS',
      websockets_state_on: '开',
      websockets_state_off: '关',
      note_display: '备注',
      disable_cooling_label: '禁用冷却（disable_cooling）',
      disable_cooling_hint: '支持布尔值、0/非0 数字或字符串 true/false/1/0；无法解析时忽略。',
    },
    dashboard: {
      current_config: '当前配置',
      management_keys: '管理密钥',
      provider_keys_detail:
        'G:{{gemini}} C:{{codex}} X:{{xai}} Cl:{{claude}} V:{{vertex}} O:{{openai}}',
      oauth_credentials: 'OAuth 凭证',
      edit_settings: '编辑设置',
      routing_strategy: '路由策略',
      available_models: '可用模型',
      available_models_desc: '所有提供商的模型总数',
      welcome_back: '欢迎回来',
      greeting_morning: '早上好',
      greeting_afternoon: '下午好',
      greeting_evening: '晚上好',
      greeting_night: '夜深了',
      caring_morning: '新的一天，准备大展身手吧。',
      caring_afternoon: '稳步推进中，继续加油。',
      caring_evening: '今天辛苦了，收尾工作做好哦。',
      caring_night: '夜深了，别忘了早些休息。',
      system_overview: '系统概览',
    },
    auth_login: {
      kimi_oauth_button: '开始 Kimi 登录',
      kimi_oauth_hint: '通过设备授权流程登录 Kimi 服务，自动获取并保存认证文件。',
    },
    config_editor: requestLogLocales['zh-CN'],
    config_management: {
      visual: {
        additions: configProviderLocales['zh-CN'].additions,
        validation: configProviderLocales['zh-CN'].validation,
        sections: {
          ...requestLogLocales['zh-CN'].visual.sections,
        },
      },
    },
    providersPage: {
      modelOptions: {
        modalities: {
          text: '文本',
          image: '图片',
          audio: '音频',
          video: '视频',
        },
      },
      table: {
        disableCoolingTag: '禁用冷却',
      },
      detail: {
        fields: {
          disableCooling: '禁用冷却',
        },
      },
      form: {
        groupNameHint: '同一提供商下的多个密钥共用此名称。留空时，新建自动命名，编辑保留原名称。',
        validation: {
          baseUrlInvalid: '服务地址不是合法的 URL',
          baseUrlProtocol: '服务地址必须以 http:// 或 https:// 开头',
          baseUrlNoHost: '服务地址缺少主机名',
          baseUrlHasWhitespace: '服务地址不能包含空格',
          baseUrlDoubleSlash: '路径中包含多余的斜杠（//），通常会导致请求失败',
          baseUrlHasQuery: '服务地址包含查询参数（?…），通常不需要填写。',
          baseUrlHasFragment: '服务地址包含锚点（#…），通常不需要填写。',
          baseUrlEndpointSuffix:
            '服务地址末尾似乎已包含接口路径，网关会自动拼接，可能导致路径重复。',
        },
      },
    },
  },
  'zh-TW': {
    compatibilitySettings: compatibilityLocales['zh-TW'],
    modelRetryOverrides: modelRetryLocales['zh-TW'],
    pluginJsonEditor: pluginJsonLocales['zh-TW'],
    auth_files: {
      refresh_interval_label: '重新整理間隔（refresh_interval）',
      refresh_interval_placeholder: '例如: 15m / 3h / 900s',
      refresh_interval_hint:
        '填寫正數秒值或 Go duration，例如 900、15m、3h；清空可恢復後端預設重新整理策略。',
      refresh_interval_invalid:
        '請輸入有效的正數秒值或 Go duration，例如 900、15m 或 3h，且不能超出後端時長範圍。',
      websockets_display: 'WS',
      websockets_state_on: '開',
      websockets_state_off: '關',
      note_display: '備註',
      disable_cooling_label: '停用冷卻（disable_cooling）',
      disable_cooling_hint: '支援布林值、0/非0 數字或字串 true/false/1/0；無法解析時忽略。',
    },
    dashboard: {
      current_config: '目前設定',
      management_keys: '管理金鑰',
      provider_keys_detail:
        'G:{{gemini}} C:{{codex}} X:{{xai}} Cl:{{claude}} V:{{vertex}} O:{{openai}}',
      oauth_credentials: 'OAuth 憑證',
      edit_settings: '編輯設定',
      routing_strategy: '路由策略',
      available_models: '可用模型',
      available_models_desc: '所有供應商的模型總數',
      welcome_back: '歡迎回來',
      greeting_morning: '早安',
      greeting_afternoon: '午安',
      greeting_evening: '晚安',
      greeting_night: '夜深了',
      caring_morning: '新的一天，準備大展身手吧。',
      caring_afternoon: '穩步推進中，繼續加油。',
      caring_evening: '今天辛苦了，收尾工作做好喔。',
      caring_night: '夜深了，別忘了早點休息。',
      system_overview: '系統概覽',
    },
    auth_login: {
      kimi_oauth_button: '開始 Kimi 登入',
      kimi_oauth_hint: '透過裝置授權流程登入 Kimi 服務，自動取得並儲存驗證檔案。',
    },
    config_editor: requestLogLocales['zh-TW'],
    config_management: {
      visual: {
        additions: configProviderLocales['zh-TW'].additions,
        validation: configProviderLocales['zh-TW'].validation,
        sections: {
          ...requestLogLocales['zh-TW'].visual.sections,
        },
      },
    },
    providersPage: {
      modelOptions: {
        modalities: {
          text: '文字',
          image: '圖片',
          audio: '音訊',
          video: '影片',
        },
      },
      table: {
        disableCoolingTag: '停用冷卻',
      },
      detail: {
        fields: {
          disableCooling: '停用冷卻',
        },
      },
      form: {
        groupNameHint: '同一供應商下的多個金鑰共用此名稱。留空時，新建自動命名，編輯保留原名稱。',
        validation: {
          baseUrlInvalid: '服務位址不是合法的 URL',
          baseUrlProtocol: '服務位址必須以 http:// 或 https:// 開頭',
          baseUrlNoHost: '服務位址缺少主機名稱',
          baseUrlHasWhitespace: '服務位址不能包含空格',
          baseUrlDoubleSlash: '路徑中包含多餘的斜線（//），通常會導致請求失敗',
          baseUrlHasQuery: '服務位址包含查詢參數（?…），通常不需要填寫。',
          baseUrlHasFragment: '服務位址包含錨點（#…），通常不需要填寫。',
          baseUrlEndpointSuffix:
            '服務位址結尾似乎已包含介面路徑，閘道會自動拼接，可能導致路徑重複。',
        },
      },
    },
  },
  en: {
    compatibilitySettings: compatibilityLocales.en,
    modelRetryOverrides: modelRetryLocales.en,
    pluginJsonEditor: pluginJsonLocales.en,
    auth_files: {
      refresh_interval_label: 'Refresh Interval (refresh_interval)',
      refresh_interval_placeholder: 'e.g. 15m / 3h / 900s',
      refresh_interval_hint:
        'Enter positive seconds or a Go duration, such as 900, 15m, or 3h. Clear to restore the backend default refresh policy.',
      refresh_interval_invalid:
        'Enter positive seconds or a valid Go duration, such as 900, 15m, or 3h, within the backend duration range.',
      websockets_display: 'WS',
      websockets_state_on: 'On',
      websockets_state_off: 'Off',
      note_display: 'Note',
      disable_cooling_label: 'Disable cooling (disable_cooling)',
      disable_cooling_hint:
        'Supports booleans, numeric 0/non-0, and strings like true/false/1/0; unparseable values are ignored.',
    },
    dashboard: {
      current_config: 'Current Configuration',
      management_keys: 'Management Keys',
      provider_keys_detail:
        'G:{{gemini}} C:{{codex}} X:{{xai}} Cl:{{claude}} V:{{vertex}} O:{{openai}}',
      oauth_credentials: 'OAuth Credentials',
      edit_settings: 'Edit Settings',
      routing_strategy: 'Routing Strategy',
      available_models: 'Available Models',
      available_models_desc: 'Total models from all providers',
      welcome_back: 'Welcome Back',
      greeting_morning: 'Good Morning',
      greeting_afternoon: 'Good Afternoon',
      greeting_evening: 'Good Evening',
      greeting_night: 'Good Night',
      caring_morning: "A fresh start — let's make today count.",
      caring_afternoon: "Steady progress — you're doing great.",
      caring_evening: 'Wrapping up nicely — almost there.',
      caring_night: "Burning the midnight oil? Don't forget to rest.",
      system_overview: 'System Overview',
    },
    auth_login: {
      kimi_oauth_button: 'Start Kimi Login',
      kimi_oauth_hint:
        'Login to Kimi service through OAuth device flow, automatically obtain and save authentication files.',
    },
    config_editor: requestLogLocales.en,
    config_management: {
      visual: {
        additions: configProviderLocales.en.additions,
        validation: configProviderLocales.en.validation,
        sections: {
          ...requestLogLocales.en.visual.sections,
        },
      },
    },
    providersPage: {
      modelOptions: {
        modalities: {
          text: 'Text',
          image: 'Image',
          audio: 'Audio',
          video: 'Video',
        },
      },
      table: {
        disableCoolingTag: 'No cooling',
      },
      detail: {
        fields: {
          disableCooling: 'Disable cooling',
        },
      },
      form: {
        groupNameHint:
          'Keys in the same provider group share this name. Leave blank to generate a name when creating or keep the existing name when editing.',
        validation: {
          baseUrlInvalid: 'Base URL is not a valid URL',
          baseUrlProtocol: 'Base URL must start with http:// or https://',
          baseUrlNoHost: 'Base URL is missing a host',
          baseUrlHasWhitespace: 'Base URL must not contain spaces',
          baseUrlDoubleSlash:
            'The path contains duplicate slashes (//), which usually causes request failures',
          baseUrlHasQuery: 'Base URL contains a query string (?…); it is usually not needed.',
          baseUrlHasFragment: 'Base URL contains a fragment (#…); it is usually not needed.',
          baseUrlEndpointSuffix:
            'Base URL appears to already include an endpoint path; the gateway appends it automatically, which may cause a duplicated path.',
        },
      },
    },
  },
  ru: {
    compatibilitySettings: compatibilityLocales.ru,
    modelRetryOverrides: modelRetryLocales.ru,
    pluginJsonEditor: pluginJsonLocales.ru,
    auth_files: {
      refresh_interval_label: 'Интервал обновления (refresh_interval)',
      refresh_interval_placeholder: 'например: 15m / 3h / 900s',
      refresh_interval_hint:
        'Введите положительное число секунд или Go duration, например 900, 15m или 3h. Очистите поле, чтобы восстановить политику обновления сервера по умолчанию.',
      refresh_interval_invalid:
        'Введите положительное число секунд или корректный Go duration, например 900, 15m или 3h, в пределах допустимой длительности сервера.',
      websockets_display: 'WS',
      websockets_state_on: 'Вкл',
      websockets_state_off: 'Выкл',
      note_display: 'Заметка',
      disable_cooling_label: 'Отключение охлаждения (disable_cooling)',
      disable_cooling_hint:
        'Поддерживает boolean, числа 0/не 0 и строки true/false/1/0; непарсируемые значения игнорируются.',
    },
    dashboard: {
      current_config: 'Текущая конфигурация',
      management_keys: 'Ключи управления',
      provider_keys_detail:
        'G:{{gemini}} C:{{codex}} X:{{xai}} Cl:{{claude}} V:{{vertex}} O:{{openai}}',
      oauth_credentials: 'Учётные данные OAuth',
      edit_settings: 'Изменить настройки',
      routing_strategy: 'Стратегия маршрутизации',
      available_models: 'Доступные модели',
      available_models_desc: 'Всего моделей от всех провайдеров',
      welcome_back: 'С возвращением',
      greeting_morning: 'Доброе утро',
      greeting_afternoon: 'Добрый день',
      greeting_evening: 'Добрый вечер',
      greeting_night: 'Доброй ночи',
      caring_morning: 'Новый день — начнём продуктивно.',
      caring_afternoon: 'Уверенный прогресс — отличная работа.',
      caring_evening: 'День подходит к концу — финальный рывок.',
      caring_night: 'Поздняя работа? Не забудьте отдохнуть.',
      system_overview: 'Обзор системы',
    },
    auth_login: {
      kimi_oauth_button: 'Начать вход Kimi',
      kimi_oauth_hint:
        'Выполните вход в сервис Kimi через поток авторизации устройства и автоматически получите/сохраните файлы авторизации.',
    },
    config_editor: requestLogLocales.ru,
    config_management: {
      visual: {
        additions: configProviderLocales.ru.additions,
        validation: configProviderLocales.ru.validation,
        sections: {
          ...requestLogLocales.ru.visual.sections,
        },
      },
    },
    providersPage: {
      modelOptions: {
        modalities: {
          text: 'Текст',
          image: 'Изображение',
          audio: 'Аудио',
          video: 'Видео',
        },
      },
      table: {
        disableCoolingTag: 'Без cooldown',
      },
      detail: {
        fields: {
          disableCooling: 'Отключение cooldown',
        },
      },
      form: {
        groupNameHint:
          'Ключи одной группы провайдера используют общее название. Оставьте поле пустым: при создании название задаётся автоматически, при редактировании сохраняется прежнее.',
        validation: {
          baseUrlInvalid: 'Base URL не является корректным URL',
          baseUrlProtocol: 'Base URL должен начинаться с http:// или https://',
          baseUrlNoHost: 'В Base URL отсутствует имя хоста',
          baseUrlHasWhitespace: 'Base URL не должен содержать пробелов',
          baseUrlDoubleSlash:
            'Путь содержит лишние слэши (//), что обычно приводит к ошибкам запросов',
          baseUrlHasQuery: 'Base URL содержит строку запроса (?…); обычно она не нужна.',
          baseUrlHasFragment: 'Base URL содержит фрагмент (#…); обычно он не нужен.',
          baseUrlEndpointSuffix:
            'Base URL, похоже, уже содержит путь эндпоинта; шлюз добавит его автоматически, что может привести к дублированию пути.',
        },
      },
    },
  },
  vi: {
    config_management: {
      visual: { validation: configProviderLocales.vi.validation },
    },
    providersPage: {
      modelOptions: {
        modalities: {
          text: 'Văn bản',
          image: 'Hình ảnh',
          audio: 'Âm thanh',
          video: 'Video',
        },
      },
      form: {
        groupNameHint:
          'Các key trong cùng nhóm provider dùng chung tên này. Để trống để tạo tên khi thêm mới hoặc giữ tên hiện tại khi chỉnh sửa.',
      },
    },
  },
  ko: {
    config_management: {
      visual: { validation: configProviderLocales.ko.validation },
    },
    providersPage: {
      modelOptions: {
        modalities: {
          text: '텍스트',
          image: '이미지',
          audio: '오디오',
          video: '비디오',
        },
      },
      form: {
        groupNameHint:
          '같은 공급자 그룹의 키는 이 이름을 공유합니다. 비워 두면 생성 시 이름이 자동으로 지정되고, 편집 시 기존 이름이 유지됩니다.',
      },
    },
  },
  tr: {
    config_management: {
      visual: { validation: configProviderLocales.tr.validation },
    },
  },
} as const;

export const FORK_FALLBACK_LANGUAGES = {
  vi: ['en', 'zh-CN'],
  ko: ['en', 'zh-CN'],
  default: ['zh-CN'],
};

/** Keep upstream resource registration intact; apply local translations at one boundary. */
export const withForkResources = (
  resources: Record<string, { translation: LocaleRecord }>
): Resource =>
  Object.fromEntries(
    Object.entries(resources).map(([language, namespaces]) => {
      const overlay = (forkLocales as Partial<Record<string, LocaleRecord>>)[language];
      return [
        language,
        overlay
          ? { ...namespaces, translation: mergeLocale(namespaces.translation, overlay) }
          : namespaces,
      ];
    })
  );
