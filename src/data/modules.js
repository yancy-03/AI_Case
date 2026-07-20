export const pages = {
  portal: {
    title: '门户与体验层',
    columns: 3,
    modules: [
      {
        name: '统一门户仪表盘',
        description: '基于 DataV 构建可配置首页，集成百炼应用健康度、模型调用量、安全事件等关键指标卡片，支持 SSO 登录。',
        products: 'DataV · RAM · 百炼控制台',
        link: 'https://www.aliyun.com/product/datav',
        status: 'building'
      },
      {
        name: '角色化操作入口',
        description: '按管理员、开发者、业务分析师等角色展示不同视图与快捷操作，通过 RAM 策略控制菜单可见性。',
        products: 'RAM · 自定义前端',
        link: 'https://help.aliyun.com/document_detail/ram-user-guide.html',
        status: 'building'
      },
      {
        name: '租户与工作空间管理',
        description: '利用阿里云资源目录实现多租户隔离，百炼工作空间作为项目边界，支持空间内资源独立计费与审计。',
        products: '资源目录 · 百炼工作空间',
        link: 'https://help.aliyun.com/document_detail/resource-directory.html',
        status: 'building'
      },
      {
        name: '平台规范与用户指引',
        description: '嵌入产品文档、API 参考、合规手册，支持按工作空间推送定制化指南，与百炼官方文档联动。',
        products: '文档中心 · 自定义页面',
        link: 'https://help.aliyun.com/document_detail/bailian/user-guide.html',
        status: 'building'
      }
    ]
  },
  agent: {
    title: 'Agent 编排与生命周期层',
    columns: 3,
    modules: [
      {
        name: 'Agent 注册中心',
        description: '以百炼应用为 Agent 单元，统一登记元信息（名称、描述、标签、触发方式、负责人），支持自定义 Schema。',
        products: '百炼应用管理',
        link: 'https://help.aliyun.com/document_detail/bailian/app-management.html',
        status: 'building'
      },
      {
        name: 'Agent 目录与分类',
        description: '按业务域（如医药、金融）和场景（问答、摘要、代码）构建多级目录，支持搜索、收藏、使用次数排序。',
        products: '百炼应用市场 · 标签体系',
        link: 'https://bailian.console.aliyun.com/app-market',
        status: 'building'
      },
      {
        name: 'Prompt 版本管理',
        description: '利用百炼 Prompt 版本能力，记录每次修改，支持 A/B 测试、灰度发布、一键回滚至历史版本。',
        products: '百炼 Prompt 版本',
        link: 'https://help.aliyun.com/document_detail/bailian/prompt-version.html',
        status: 'building'
      },
      {
        name: '发布审批流程',
        description: '通过 RAM 审批单或对接企业 OA，对 Agent 上线、Prompt 变更、模型切换进行审批，审批记录同步至日志服务。',
        products: 'RAM · 审批流集成',
        link: 'https://help.aliyun.com/document_detail/ram-approval.html',
        status: 'building'
      },
      {
        name: '生命周期状态控制',
        description: '定义 Agent 的草稿、测试、生产、废弃等状态，状态变更触发通知，并限制相应环境下调用权限。',
        products: '百炼应用状态 · 函数计算',
        link: 'https://help.aliyun.com/document_detail/bailian/application-lifecycle.html',
        status: 'building'
      }
    ]
  },
  gateway: {
    title: '模型网关与智能路由层',
    columns: 3,
    modules: [
      {
        name: '统一 API Gateway 入口',
        description: '阿里云 API 网关作为所有模型调用的唯一入口，封装后端多个模型服务，实现协议转换和请求/响应标准化。',
        products: 'API 网关',
        link: 'https://www.aliyun.com/product/apigateway',
        status: 'building'
      },
      {
        name: '身份认证与鉴权',
        description: '网关集成 RAM/OAuth2.0/IDaaS，实现用户级、应用级认证；请求头携带 Token，网关校验后转发。',
        products: 'API 网关 · RAM · IDaaS',
        link: 'https://help.aliyun.com/document_detail/api-gateway/auth.html',
        status: 'building'
      },
      {
        name: '精细化权限控制',
        description: '基于 RAM 策略控制到 Agent 级别、模型级别的访问；支持条件鉴权（IP 白名单、时间窗口）。',
        products: 'RAM 策略 · 百炼授权',
        link: 'https://help.aliyun.com/document_detail/ram-policy-management.html',
        status: 'building'
      },
      {
        name: '配额、限流与熔断',
        description: '在网关层设置每秒/每日调用上限、并发数，触发限流时返回特定错误码；熔断后端异常节点。',
        products: 'API 网关限流 · 熔断插件',
        link: 'https://help.aliyun.com/document_detail/api-gateway/throttling.html',
        status: 'building'
      },
      {
        name: '智能模型路由',
        description: '根据请求特征（场景标签、成本要求、延迟要求）动态路由到不同模型，如简单问答用低成本模型，复杂推理用高能力模型。',
        products: 'API 网关路由 · 函数计算',
        link: 'http://127.0.0.1:5000/',
        status: 'completed'
      },
      {
        name: 'Fallback 与灾备切换',
        description: '当主模型超时或 5xx 错误，自动切换至预设备用模型，并记录切换事件。',
        products: 'API 网关异常处理 · 函数计算',
        link: 'https://help.aliyun.com/document_detail/api-gateway/fallback.html',
        status: 'building'
      }
    ]
  },
  'model-catalog': {
    title: '模型目录与资源管理层',
    columns: 2,
    modules: [
      {
        name: '企业模型目录',
        description: '收录百炼内置模型（通义千问全系列）、第三方 API 模型及私有部署模型，展示模型能力标签、输入输出限制、适用场景。',
        products: '百炼模型广场 · 自定义目录',
        link: 'https://bailian.console.aliyun.com/model-square',
        status: 'building'
      },
      {
        name: '模型接入与配置管理',
        description: '统一管理模型 API Key、Endpoint、参数模板（如温度、最大 Token 数），通过 API 网关或配置中心动态下发。',
        products: '配置中心 · API 网关',
        link: 'https://help.aliyun.com/document_detail/configuration-management.html',
        status: 'building'
      },
      {
        name: 'Token 预算与成本策略',
        description: '按工作空间/项目设置 Token 消耗上限、预算告警；结合百炼资源包实现预付费控制，超限自动禁用。',
        products: '百炼资源管理 · 云监控',
        link: 'https://help.aliyun.com/document_detail/bailian/resource-package.html',
        status: 'completed'
      },
      {
        name: '模型表现评估与选型',
        description: '收集各模型在各场景下的响应时长、准确率、用户反馈，形成对比报表，辅助模型选型决策。',
        products: '日志服务 · Quick BI',
        link: 'https://help.aliyun.com/document_detail/bailian/model-evaluation.html',
        status: 'building'
      }
    ]
  },
  knowledge: {
    title: '知识库与检索增强层',
    columns: 3,
    modules: [
      {
        name: '知识库连接管理',
        description: '通过百炼知识库对接多种数据源：OSS 非结构化文档、RDS/云数据库结构化数据、网页抓取等，支持增量同步。',
        products: '百炼知识库 · OSS · 云数据库',
        link: 'https://help.aliyun.com/document_detail/bailian/knowledge-base.html',
        status: 'building'
      },
      {
        name: '文档解析与向量化',
        description: '利用百炼内置文档解析（PDF/Word/Markdown）和 Embedding 模型生成向量，并存入向量索引（ES/达摩院向量数据库）。',
        products: '百炼文档解析 · Elasticsearch',
        link: 'https://www.aliyun.com/product/elasticsearch',
        status: 'building'
      },
      {
        name: 'RAG 检索与增强生成',
        description: '基于百炼 RAG 应用框架，提供多路召回、重排序、上下文压缩能力，支持返回引用来源和置信度。',
        products: '百炼 RAG 应用',
        link: 'https://help.aliyun.com/document_detail/bailian/rag.html',
        status: 'building'
      },
      {
        name: '引用溯源与质量复核',
        description: '自动标注答案与知识片段的对应关系，支持人工复核入口，复核结果反馈至知识库质量评分。',
        products: '日志服务 · 人工审核台',
        link: 'https://help.aliyun.com/document_detail/bailian/citation-trace.html',
        status: 'building'
      },
      {
        name: '知识命中分析',
        description: '统计分析哪些知识片段被频繁引用、哪些低命中率，指导知识库优化；支持按应用维度查看。',
        products: '日志服务 · Quick BI',
        link: 'https://help.aliyun.com/document_detail/bailian/knowledge-hit-analysis.html',
        status: 'building'
      }
    ]
  },
  tools: {
    title: '工具与 API 集成层',
    columns: 2,
    modules: [
      {
        name: '工具注册中心',
        description: '在百炼 Agent 中注册自定义工具（Function Calling）或通过 API 网关暴露内部 API 为工具，统一管理工具元数据和参数定义。',
        products: '百炼工具 · API 网关',
        link: 'https://help.aliyun.com/document_detail/bailian/tools.html',
        status: 'building'
      },
      {
        name: 'MCP 服务接入',
        description: '将企业内部服务包装为 MCP Server，通过网关统一暴露，实现 Agent 对数据库、CRM 等系统的安全调用。',
        products: 'API 网关 · 函数计算',
        link: 'https://help.aliyun.com/document_detail/mcp-integration.html',
        status: 'building'
      },
      {
        name: '工具调用审计',
        description: '记录所有工具调用的请求参数、返回结果、耗时，关联到 Agent 调用链，便于问题追踪。',
        products: '日志服务 · ActionTrail',
        link: 'https://help.aliyun.com/document_detail/tool-audit.html',
        status: 'building'
      },
      {
        name: '数据权限继承与隔离',
        description: '工具调用时，根据用户身份自动传递数据权限（如数据库行级权限），确保 Agent 只能获取授权数据，防止越权。',
        products: 'RAM · 数据库权限 · OSS Policy',
        link: 'https://help.aliyun.com/document_detail/data-permission-isolation.html',
        status: 'building'
      }
    ]
  },
  security: {
    title: '安全合规与内容治理层',
    columns: 3,
    modules: [
      {
        name: '敏感信息实时过滤',
        description: '在 API 网关调用链中嵌入阿里云内容安全，对用户输入和模型输出进行涉黄、涉政、个人信息、合规词汇检测并拦截。',
        products: 'API 网关 · 内容安全',
        link: 'https://www.aliyun.com/product/lvwang',
        status: 'building'
      },
      {
        name: 'Prompt 注入防御',
        description: '通过百炼安全策略配置规则，或网关自定义插件检测已知注入模式，拦截"忽略之前指令"等恶意提示。',
        products: '百炼安全策略 · API 网关插件',
        link: 'https://help.aliyun.com/document_detail/bailian/security.html',
        status: 'building'
      },
      {
        name: '输出内容人工复核',
        description: '高风险场景（如医学建议）触发人工审核流，审核通过后方可返回用户，所有审核记录存档。',
        products: '内容安全 · 人工审核流',
        link: 'https://help.aliyun.com/document_detail/content-review-workflow.html',
        status: 'building'
      },
      {
        name: '网络隔离与安全组',
        description: '模型端点部署于 VPC 内，通过 API 网关/PrivateLink 对外暴露，结合安全组、WAF 实现访问控制和防护。',
        products: 'VPC · API 网关 · WAF',
        link: 'https://www.aliyun.com/product/vpc',
        status: 'building'
      },
      {
        name: '全量访问审计',
        description: '开启 ActionTrail 和日志服务，记录所有管理操作、API 调用、安全事件，支持按时间、用户等维度检索。',
        products: 'ActionTrail · 日志服务(SLS)',
        link: 'https://help.aliyun.com/document_detail/actiontrail.html',
        status: 'building'
      },
      {
        name: '合规报告生成',
        description: '根据审计日志自动生成合规报告（如 SOC2、HIPAA），包含访问记录、安全事件、数据保护措施等。',
        products: '日志服务 · Quick BI',
        link: 'https://help.aliyun.com/document_detail/compliance-report.html',
        status: 'building'
      }
    ]
  },
  operations: {
    title: '运营观测与分析层',
    columns: 3,
    modules: [
      {
        name: '实时性能监控',
        description: '通过云监控采集 API 网关延迟、错误率、并发连接数，设置阈值告警；支持 Grafana 大盘自定义。',
        products: '云监控 · API 网关监控',
        link: 'https://www.aliyun.com/product/cloudmonitor',
        status: 'building'
      },
      {
        name: '全链路追踪',
        description: '利用 Xtrace 串联 API 网关 → 百炼模型 → 知识库 → 工具调用，生成拓扑和 Trace 详情，快速定位瓶颈。',
        products: 'Xtrace · 日志服务',
        link: 'https://help.aliyun.com/document_detail/xtrace.html',
        status: 'building'
      },
      {
        name: '多维度用量与成本仪表盘',
        description: '按工作空间、Agent、模型维度统计 Token 消耗、调用次数、费用，通过 Quick BI 展示趋势及预算消耗比。',
        products: '日志服务 · Quick BI · DataV',
        link: 'https://www.aliyun.com/product/quickbi',
        status: 'building'
      },
      {
        name: '模型回答质量评估',
        description: '内置评分卡、用户反馈收集，结合自动评估（如与标准答案对比）生成质量分，支持按周期查看改善趋势。',
        products: '日志服务 · 自定义评估',
        link: 'https://help.aliyun.com/document_detail/bailian/evaluation.html',
        status: 'building'
      },
      {
        name: '运营报表自动导出',
        description: '定时生成 PDF/Excel 报表（含使用概况、成本、风险事件、质量趋势），通过邮件或钉钉推送给管理者。',
        products: 'Quick BI · 函数计算',
        link: 'https://help.aliyun.com/document_detail/quickbi-report.html',
        status: 'building'
      }
    ]
  },
  infra: {
    title: '基础设施与部署运维层',
    columns: 2,
    modules: [
      {
        name: '多环境部署（开发/测试/生产）',
        description: '使用云效或 Terraform 定义百炼应用、API 网关、知识库等资源模板，实现一键部署与环境隔离。',
        products: '云效 · Terraform · ROS',
        link: 'https://www.aliyun.com/product/yunxiao',
        status: 'building'
      },
      {
        name: '密钥与配置管理',
        description: '通过 KMS 管理模型 API Key、数据库密码等敏感信息，配置中心管理业务参数，支持灰度发布和热更新。',
        products: 'KMS · 应用配置管理',
        link: 'https://www.aliyun.com/product/kms',
        status: 'building'
      },
      {
        name: '高可用与弹性伸缩',
        description: 'API 网关、百炼服务自带多 AZ 高可用；对自建模型服务使用 ECS/容器服务设置弹性伸缩策略。',
        products: 'API 网关 · ECS · 弹性伸缩',
        link: 'https://www.aliyun.com/product/ess',
        status: 'building'
      },
      {
        name: '容量规划与日志存储',
        description: '根据历史用量预测未来资源需求；日志数据存储于 SLS/OSS，设置生命周期策略，合规归档。',
        products: '日志服务 · OSS · 资源编排',
        link: 'https://help.aliyun.com/document_detail/oss-lifecycle.html',
        status: 'building'
      }
    ]
  }
}
