export const userPages = {
  'access': {
    title: '访问与权限治理',
    columns: 4,
    modules: [
      { name: '身份认证集成', description: '控制谁能使用、能访问哪些Agent、模型、工具和数据，避免越权访问。', products: '身份认证集成', link: '', status: 'building' },
      { name: '权限校验', description: '控制谁能使用、能访问哪些Agent、模型、工具和数据，避免越权访问。', products: '权限校验', link: '', status: 'building' },
      { name: 'Agent授权策略', description: '控制谁能使用、能访问哪些Agent、模型、工具和数据，避免越权访问。', products: 'Agent授权策略', link: '', status: 'building' },
      { name: '权限校验', description: '控制谁能使用、能访问哪些Agent、模型、工具和数据，避免越权访问。', products: '权限校验', link: '', status: 'building' },
      { name: '工具访问控制', description: '控制谁能使用、能访问哪些Agent、模型、工具和数据，避免越权访问。', products: '工具访问控制', link: '', status: 'building' },
      { name: '调用边界策略', description: '控制谁能使用、能访问哪些Agent、模型、工具和数据，避免越权访问。', products: '调用边界策略', link: '', status: 'building' },
      { name: '访问日志分析', description: '控制谁能使用、能访问哪些Agent、模型、工具和数据，避免越权访问。', products: '访问日志分析', link: '', status: 'building' },
      { name: '异常访问回溯', description: '控制谁能使用、能访问哪些Agent、模型、工具和数据，避免越权访问。', products: '异常访问回溯', link: '', status: 'building' }
    ]
  },
  'cost': {
    title: '成本与用量治理',
    columns: 4,
    modules: [
      { name: '配额', description: '控制Token消耗、模型调用成本和项目预算，避免使用不可控。', products: '配额', link: '', status: 'building' },
      { name: '预算与Token策略', description: '控制Token消耗、模型调用成本和项目预算，避免使用不可控。', products: '预算与Token策略', link: '', status: 'completed' },
      { name: '模型成本优化', description: '控制Token消耗、模型调用成本和项目预算，避免使用不可控。', products: '模型成本优化', link: '', status: 'building' },
      { name: '模型路由策略', description: '控制Token消耗、模型调用成本和项目预算，避免使用不可控。', products: '模型路由策略', link: '', status: 'completed' },
      { name: '限流与熔断', description: '控制Token消耗、模型调用成本和项目预算，避免使用不可控。', products: '限流与熔断', link: '', status: 'building' },
      { name: '用量与成本监控', description: '控制Token消耗、模型调用成本和项目预算，避免使用不可控。', products: '用量与成本监控', link: '', status: 'completed' },
      { name: '运营指标看板', description: '控制Token消耗、模型调用成本和项目预算，避免使用不可控。', products: '运营指标看板', link: '', status: 'building' },
      { name: '运营报表导出', description: '控制Token消耗、模型调用成本和项目预算，避免使用不可控。', products: '运营报表导出', link: '', status: 'building' }
    ]
  },
  'audit': {
    title: '审计与可追溯治理',
    columns: 4,
    modules: [
      { name: '安全事件审计', description: '记录谁做了什么、调用了什么、访问了哪些能力，支持追踪、举证和责任界定。', products: '安全事件审计', link: '', status: 'building' },
      { name: '模型调用审计日志', description: '记录谁做了什么、调用了什么、访问了哪些能力，支持追踪、举证和责任界定。', products: '模型调用审计日志', link: '', status: 'building' },
      { name: '访问日志分析', description: '记录谁做了什么、调用了什么、访问了哪些能力，支持追踪、举证和责任界定。', products: '访问日志分析', link: '', status: 'building' },
      { name: '调用链追踪', description: '记录谁做了什么、调用了什么、访问了哪些能力，支持追踪、举证和责任界定。', products: '调用链追踪', link: '', status: 'building' },
      { name: '模型调用审计日志', description: '记录谁做了什么、调用了什么、访问了哪些能力，支持追踪、举证和责任界定。', products: '模型调用审计日志', link: '', status: 'building' },
      { name: '策略引擎', description: '记录谁做了什么、调用了什么、访问了哪些能力，支持追踪、举证和责任界定。', products: '策略引擎', link: '', status: 'building' },
      { name: '合规报告', description: '记录谁做了什么、调用了什么、访问了哪些能力，支持追踪、举证和责任界定。', products: '合规报告', link: '', status: 'building' },
      { name: '调用链追踪', description: '记录谁做了什么、调用了什么、访问了哪些能力，支持追踪、举证和责任界定。', products: '调用链追踪', link: '', status: 'building' },
      { name: '异常访问回溯', description: '记录谁做了什么、调用了什么、访问了哪些能力，支持追踪、举证和责任界定。', products: '异常访问回溯', link: '', status: 'building' }
    ]
  },
  'quality': {
    title: '质量与效果治理',
    columns: 4,
    modules: [
      { name: '质量评估', description: '确保AI输出准确、稳定、可靠、可评估，并能持续改进。', products: '质量评估', link: '', status: 'building' },
      { name: '引用质量复核', description: '确保AI输出准确、稳定、可靠、可评估，并能持续改进。', products: '引用质量复核', link: '', status: 'building' },
      { name: '发布审批与变更控制', description: '确保AI输出准确、稳定、可靠、可评估，并能持续改进。', products: '发布审批与变更控制', link: '', status: 'building' },
      { name: '输出内容审核', description: '确保AI输出准确、稳定、可靠、可评估，并能持续改进。', products: '输出内容审核', link: '', status: 'building' },
      { name: '引用溯源', description: '确保AI输出准确、稳定、可靠、可评估，并能持续改进。', products: '引用溯源', link: '', status: 'building' },
      { name: '异常访问回溯', description: '确保AI输出准确、稳定、可靠、可评估，并能持续改进。', products: '异常访问回溯', link: '', status: 'building' },
      { name: '模型表现分析', description: '确保AI输出准确、稳定、可靠、可评估，并能持续改进。', products: '模型表现分析', link: '', status: 'building' },
      { name: '用户反馈分析', description: '确保AI输出准确、稳定、可靠、可评估，并能持续改进。', products: '用户反馈分析', link: '', status: 'building' },
      { name: '质量评估', description: '确保AI输出准确、稳定、可靠、可评估，并能持续改进。', products: '质量评估', link: '', status: 'building' }
    ]
  },
  'compliance': {
    title: '安全与合规治理',
    columns: 4,
    modules: [
      { name: '策略引擎', description: '确保平台使用符合企业安全策略、数据保护要求和行业合规要求。', products: '策略引擎', link: '', status: 'building' },
      { name: '合规报告', description: '确保平台使用符合企业安全策略、数据保护要求和行业合规要求。', products: '合规报告', link: '', status: 'building' },
      { name: '变更影响评估', description: '确保平台使用符合企业安全策略、数据保护要求和行业合规要求。', products: '变更影响评估', link: '', status: 'building' },
      { name: '敏感信息识别与过滤', description: '确保平台使用符合企业安全策略、数据保护要求和行业合规要求。', products: '敏感信息识别与过滤', link: '', status: 'building' },
      { name: 'Prompt注入防护', description: '确保平台使用符合企业安全策略、数据保护要求和行业合规要求。', products: 'Prompt注入防护', link: '', status: 'building' },
      { name: '人工复核机制', description: '确保平台使用符合企业安全策略、数据保护要求和行业合规要求。', products: '人工复核机制', link: '', status: 'building' },
      { name: '合规报告', description: '确保平台使用符合企业安全策略、数据保护要求和行业合规要求。', products: '合规报告', link: '', status: 'building' },
      { name: '异常访问回溯', description: '确保平台使用符合企业安全策略、数据保护要求和行业合规要求。', products: '异常访问回溯', link: '', status: 'building' },
      { name: '发布审批与变更控制', description: '确保平台使用符合企业安全策略、数据保护要求和行业合规要求。', products: '发布审批与变更控制', link: '', status: 'building' }
    ]
  },
  'data-gov': {
    title: '数据与知识治理',
    columns: 4,
    modules: [
      { name: '知识库与数据源连接管理', description: '确保Agent使用的数据和知识可信、可追溯、权限正确、来源清晰。', products: '知识库与数据源连接管理', link: '', status: 'building' },
      { name: '数据权限继承与隔离', description: '确保Agent使用的数据和知识可信、可追溯、权限正确、来源清晰。', products: '数据权限继承与隔离', link: '', status: 'building' },
      { name: 'RAG与检索服务', description: '确保Agent使用的数据和知识可信、可追溯、权限正确、来源清晰。', products: 'RAG与检索服务', link: '', status: 'building' },
      { name: '引用溯源', description: '确保Agent使用的数据和知识可信、可追溯、权限正确、来源清晰。', products: '引用溯源', link: '', status: 'building' },
      { name: '数据权限继承与隔离', description: '确保Agent使用的数据和知识可信、可追溯、权限正确、来源清晰。', products: '数据权限继承与隔离', link: '', status: 'building' },
      { name: '知识命中分析', description: '确保Agent使用的数据和知识可信、可追溯、权限正确、来源清晰。', products: '知识命中分析', link: '', status: 'building' },
      { name: '引用质量复核', description: '确保Agent使用的数据和知识可信、可追溯、权限正确、来源清晰。', products: '引用质量复核', link: '', status: 'building' }
    ]
  },
  'change': {
    title: '变更与生命周期治理',
    columns: 4,
    modules: [
      { name: '版本与Prompt控制', description: '确保Agent、Prompt、模型配置和平台能力变更受控、可回滚、可审计。', products: '版本与Prompt控制', link: '', status: 'building' },
      { name: '发布审批与变更控制', description: '确保Agent、Prompt、模型配置和平台能力变更受控、可回滚、可审计。', products: '发布审批与变更控制', link: '', status: 'building' },
      { name: '生命周期状态管理', description: '确保Agent、Prompt、模型配置和平台能力变更受控、可回滚、可审计。', products: '生命周期状态管理', link: '', status: 'building' },
      { name: '变更影响评估', description: '确保Agent、Prompt、模型配置和平台能力变更受控、可回滚、可审计。', products: '变更影响评估', link: '', status: 'building' },
      { name: '发布审批与变更控制', description: '确保Agent、Prompt、模型配置和平台能力变更受控、可回滚、可审计。', products: '发布审批与变更控制', link: '', status: 'building' },
      { name: '运营报表导出', description: '确保Agent、Prompt、模型配置和平台能力变更受控、可回滚、可审计。', products: '运营报表导出', link: '', status: 'building' },
      { name: '访问日志分析', description: '确保Agent、Prompt、模型配置和平台能力变更受控、可回滚、可审计。', products: '访问日志分析', link: '', status: 'building' },
      { name: '异常访问回溯', description: '确保Agent、Prompt、模型配置和平台能力变更受控、可回滚、可审计。', products: '异常访问回溯', link: '', status: 'building' }
    ]
  },
  'ops-gov': {
    title: '运营与持续改进治理',
    columns: 4,
    modules: [
      { name: '运营指标看板', description: '确保平台可运行、可监控、可优化，并能持续向管理层展示价值。', products: '运营指标看板', link: '', status: 'building' },
      { name: '性能监控', description: '确保平台可运行、可监控、可优化，并能持续向管理层展示价值。', products: '性能监控', link: '', status: 'building' },
      { name: '告警管理', description: '确保平台可运行、可监控、可优化，并能持续向管理层展示价值。', products: '告警管理', link: '', status: 'building' },
      { name: '性能监控', description: '确保平台可运行、可监控、可优化，并能持续向管理层展示价值。', products: '性能监控', link: '', status: 'building' },
      { name: '告警管理', description: '确保平台可运行、可监控、可优化，并能持续向管理层展示价值。', products: '告警管理', link: '', status: 'building' },
      { name: '调用链追踪', description: '确保平台可运行、可监控、可优化，并能持续向管理层展示价值。', products: '调用链追踪', link: '', status: 'building' },
      { name: '运营报表导出', description: '确保平台可运行、可监控、可优化，并能持续向管理层展示价值。', products: '运营报表导出', link: '', status: 'building' },
      { name: '用户反馈分析', description: '确保平台可运行、可监控、可优化，并能持续向管理层展示价值。', products: '用户反馈分析', link: '', status: 'building' },
      { name: '质量评估', description: '确保平台可运行、可监控、可优化，并能持续向管理层展示价值。', products: '质量评估', link: '', status: 'building' }
    ]
  }
}

// User perspective nav groups - flat list, one group with all 8 items
export const userNavGroups = [
  {
    title: '治理领域',
    items: [
      { key: 'access', label: '访问与权限治理', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>' },
      { key: 'cost', label: '成本与用量治理', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>' },
      { key: 'audit', label: '审计与可追溯治理', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>' },
      { key: 'quality', label: '质量与效果治理', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V10M18 20V4M6 20v-4"/></svg>' },
      { key: 'compliance', label: '安全与合规治理', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' },
      { key: 'data-gov', label: '数据与知识治理', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>' },
      { key: 'change', label: '变更与生命周期治理', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/></svg>' },
      { key: 'ops-gov', label: '运营与持续改进治理', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>' }
    ]
  }
]
