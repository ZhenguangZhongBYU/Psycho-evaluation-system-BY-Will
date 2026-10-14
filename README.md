# AetherMind Psychological Assessment System
# AetherMind 心理测评系统 (thanks to Luran Yin for helpling me with this project)

## 📋 Table of Contents / 目录
- [Overview / 概述](#overview--概述)
- [Features / 功能特性](#features--功能特性)
- [Technical Architecture / 技术架构](#technical-architecture--技术架构)
- [Installation & Setup / 安装配置](#installation--setup--安装配置)
- [Usage Guide / 使用指南](#usage-guide--使用指南)
- [API Integration / API集成](#api-integration--api集成)
- [Data Visualization / 数据可视化](#data-visualization--数据可视化)
- [Internationalization / 国际化支持](#internationalization--国际化支持)
- [Browser Compatibility / 浏览器兼容性](#browser-compatibility--浏览器兼容性)
- [Troubleshooting / 故障排除](#troubleshooting--故障排除)
- [Contributing / 贡献指南](#contributing--贡献指南)
- [License / 许可证](#license--许可证)

---

## Overview / 概述

**AetherMind** is a professional psychological assessment platform that provides comprehensive mental health evaluation through AI-powered conversational analysis. The system combines standardized psychological scales with advanced natural language processing to deliver accurate, personalized psychological assessments.

**AetherMind** 是一个专业的心理测评平台，通过AI驱动的对话分析提供全面的心理健康评估。系统结合标准化心理量表和先进的自然语言处理技术，提供准确、个性化的心理测评服务。

### Key Highlights / 核心亮点
- 🤖 **AI-Powered Analysis** / **AI驱动分析**: DeepSeek API integration for intelligent conversation analysis
- 📊 **Multi-Scale Assessment** / **多量表评估**: 15 standardized psychological scales
- 📈 **Real-time Visualization** / **实时可视化**: Interactive charts and progress tracking
- 🌍 **Bilingual Support** / **双语支持**: Complete Chinese-English interface
- 💾 **Data Persistence** / **数据持久化**: Local storage for session continuity
- 🎨 **Professional UI** / **专业界面**: Medical-grade report generation

---

## Features / 功能特性

### Core Assessment Features / 核心测评功能

#### 1. **Multi-Round Conversation Analysis** / **多轮对话分析**
- **15-round structured interview** / **15轮结构化访谈**
- **Real-time emotional state tracking** / **实时情绪状态追踪**
- **Progressive psychological profiling** / **渐进式心理画像**

#### 2. **Comprehensive Scale Assessment** / **全面量表评估**

| Scale Name / 量表名称 | Purpose / 用途 | Risk Level / 风险等级 |
|---------------------|----------------|---------------------|
| **PHQ-9** | Depression screening / 抑郁筛查 | 0-27 points / 0-27分 |
| **Zung SDS** | Depression severity / 抑郁严重程度 | 20-80 points / 20-80分 |
| **MDQ** | Mood disorder detection / 心境障碍检测 | 0-13 points / 0-13分 |
| **SMQ** | Psychological enrichment / 心理丰富度 | 0-50 points / 0-50分 |
| **Energy Index** / **能量指数** | Vitality assessment / 活力评估 | 0-100 points / 0-100分 |
| **Depression Index** / **抑郁指数** | Depression severity / 抑郁严重程度 | 0-100 points / 0-100分 |
| **Trauma Index** / **创伤指数** | Trauma exposure / 创伤暴露 | 0-100 points / 0-100分 |
| **Mania Index** / **躁狂指数** | Manic symptoms / 躁狂症状 | 0-100 points / 0-100分 |
| **Sleep Index** / **睡眠指数** | Sleep quality / 睡眠质量 | 0-100 points / 0-100分 |
| **Internal Friction Index** / **内耗指数** | Internal conflict / 内心冲突 | 0-100 points / 0-100分 |
| **Anxiety Index** / **焦虑指数** | Anxiety levels / 焦虑水平 | 0-100 points / 0-100分 |
| **Stress Index** / **压力指数** | Stress levels / 压力水平 | 0-100 points / 0-100分 |
| **Function Index** / **功能指数** | Daily functioning / 日常功能 | 0-100 points / 0-100分 |
| **Suicide Risk Index** / **自杀风险指数** | Suicide risk assessment / 自杀风险评估 | 0-100 points / 0-100分 |
| **Interpersonal Sensitivity Index** / **人际关系敏感指数** | Social sensitivity / 社交敏感性 | 0-100 points / 0-100分 |

#### 3. **Advanced Scoring Algorithm** / **高级评分算法**

```javascript
// Intelligent keyword analysis / 智能关键词分析
const keywordWeights = {
    'depression': { weight: 0.8, impact: 'negative' },
    'anxiety': { weight: 0.7, impact: 'negative' },
    'stress': { weight: 0.6, impact: 'negative' },
    'hope': { weight: 0.5, impact: 'positive' },
    'support': { weight: 0.4, impact: 'positive' }
};

// Dynamic adjustment factors / 动态调整因子
const adjustmentFactor = this.calculateAdjustmentFactor();
const keywordAdjustment = this.calculateKeywordAdjustment(message);
```

#### 4. **Professional Report Generation** / **专业报告生成**
- **Medical-grade formatting** / **医疗级格式化**
- **Comprehensive analysis sections** / **全面分析章节**
- **Risk assessment indicators** / **风险评估指标**
- **Treatment recommendations** / **治疗建议**

---

## Technical Architecture / 技术架构

### Frontend Stack / 前端技术栈

#### **Core Technologies / 核心技术**
- **HTML5** - Semantic structure / 语义化结构
- **CSS3** - Advanced styling with animations / 高级样式与动画
- **Vanilla JavaScript** - Pure ES6+ implementation / 纯ES6+实现
- **Chart.js** - Data visualization / 数据可视化
- **Local Storage API** - Data persistence / 数据持久化

#### **UI/UX Components / 界面组件**
```html
<!-- Patient Information Modal / 患者信息模态框 -->
<div class="modal" id="patient-info-modal">
    <div class="modal-content">
        <h2>Patient Information / 患者信息</h2>
        <!-- Form fields / 表单字段 -->
    </div>
</div>

<!-- Assessment Progress / 测评进度 -->
<div class="progress-container">
    <div class="progress-bar">
        <div class="progress-fill" id="progress-fill"></div>
    </div>
</div>

<!-- Score Visualization / 评分可视化 -->
<div class="score-panel">
    <div class="score-tabs">
        <button class="score-tab active">Score Details / 评分详情</button>
        <button class="score-tab">Trend Chart / 趋势图表</button>
        <button class="score-tab">Radar Chart / 雷达图</button>
    </div>
</div>
```

### Backend Integration / 后端集成

#### **AI Service Integration / AI服务集成**
```javascript
// DeepSeek API Configuration / DeepSeek API配置
const API_CONFIG = {
    baseURL: 'https://api.deepseek.com/v1',
    model: 'deepseek-chat',
    temperature: 0.7,
    maxTokens: 2000
};

// Assessment prompt template / 测评提示模板
const ASSESSMENT_PROMPT = `
You are a professional clinical psychologist conducting a psychological assessment.
Please analyze the patient's responses and provide detailed psychological insights.
Focus on: emotional state, cognitive patterns, behavioral indicators, and risk factors.
`;
```

#### **Data Flow Architecture / 数据流架构**
```
User Input → Preprocessing → AI Analysis → Score Calculation → Visualization → Report Generation
用户输入 → 预处理 → AI分析 → 评分计算 → 可视化 → 报告生成
```

---

## Installation & Setup / 安装配置

### Prerequisites / 前置要求

#### **System Requirements / 系统要求**
- **Modern Web Browser** / **现代浏览器**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **JavaScript Enabled** / **启用JavaScript**: ES6+ support required
- **Internet Connection** / **网络连接**: For AI API calls
- **Local Storage Support** / **本地存储支持**: For data persistence

#### **API Requirements / API要求**
- **DeepSeek API Key** / **DeepSeek API密钥**: Required for AI analysis
- **Valid API Quota** / **有效API配额**: Sufficient for assessment sessions

### Installation Steps / 安装步骤

#### **1. Clone Repository / 克隆仓库**
```bash
git clone https://github.com/your-username/aethermind-psychological-assessment.git
cd aethermind-psychological-assessment
```

#### **2. Configure API Keys / 配置API密钥**
```javascript
// In app.js, update the API configuration / 在app.js中更新API配置
const API_CONFIG = {
    apiKey: 'your-deepseek-api-key-here', // 替换为您的API密钥
    baseURL: 'https://api.deepseek.com/v1',
    model: 'deepseek-chat'
};
```

#### **3. Local Server Setup / 本地服务器设置**
```bash
# Using Python HTTP server / 使用Python HTTP服务器
python -m http.server 8000

# Using Node.js serve / 使用Node.js serve
npx serve .

# Using PHP built-in server / 使用PHP内置服务器
php -S localhost:8000
```

#### **4. Access Application / 访问应用**
```
http://localhost:8000
```

---

## Usage Guide / 使用指南

### Getting Started / 开始使用

#### **Step 1: Patient Information Entry / 步骤1：患者信息录入**
1. **Open the application** / **打开应用**
2. **Click "Start Assessment"** / **点击"开始测评"**
3. **Fill in patient details** / **填写患者详情**:
   - Name / 姓名
   - Age / 年龄
   - Gender / 性别
   - Contact information / 联系方式

#### **Step 2: Assessment Process / 步骤2：测评过程**
1. **15-round conversation** / **15轮对话**:
   - Each round focuses on specific psychological aspects / 每轮专注于特定心理方面
   - AI analyzes responses in real-time / AI实时分析回答
   - Scores update progressively / 评分逐步更新

2. **Real-time monitoring** / **实时监控**:
   - Progress tracking / 进度追踪
   - Score visualization / 评分可视化
   - Risk indicators / 风险指标

#### **Step 3: Report Generation / 步骤3：报告生成**
1. **Comprehensive analysis** / **全面分析**
2. **Professional formatting** / **专业格式化**
3. **Risk assessment** / **风险评估**
4. **Treatment recommendations** / **治疗建议**

### Advanced Features / 高级功能

#### **Data Visualization / 数据可视化**
- **Trend Charts** / **趋势图表**: Score progression over time / 评分随时间变化
- **Radar Charts** / **雷达图**: Multi-dimensional psychological profile / 多维心理画像
- **Progress Tracking** / **进度追踪**: Real-time assessment status / 实时测评状态

#### **Report Customization / 报告定制**
- **Medical-grade formatting** / **医疗级格式化**
- **Professional terminology** / **专业术语**
- **Comprehensive analysis sections** / **全面分析章节**

---

## API Integration / API集成

### DeepSeek API Configuration / DeepSeek API配置

#### **Authentication / 认证**
```javascript
const headers = {
    'Authorization': `Bearer ${API_CONFIG.apiKey}`,
    'Content-Type': 'application/json'
};
```

#### **Request Format / 请求格式**
```javascript
const requestBody = {
    model: 'deepseek-chat',
    messages: [
        {
            role: 'system',
            content: 'You are a professional clinical psychologist...'
        },
        {
            role: 'user',
            content: userMessage
        }
    ],
    temperature: 0.7,
    max_tokens: 2000
};
```

#### **Response Processing / 响应处理**
```javascript
const processAIResponse = (response) => {
    // Extract psychological insights / 提取心理洞察
    const insights = extractInsights(response);
    
    // Calculate scores / 计算评分
    const scores = calculateScores(insights);
    
    // Update visualization / 更新可视化
    updateCharts(scores);
};
```

### Error Handling / 错误处理

#### **API Error Management / API错误管理**
```javascript
const handleAPIError = (error) => {
    if (error.status === 401) {
        showError('API key invalid / API密钥无效');
    } else if (error.status === 429) {
        showError('Rate limit exceeded / 请求频率超限');
    } else if (error.status === 500) {
        showError('Server error / 服务器错误');
    } else {
        showError('Assessment failed / 测评失败');
    }
};
```

---

## Data Visualization / 数据可视化

### Chart.js Integration / Chart.js集成

#### **Trend Chart Configuration / 趋势图配置**
```javascript
const trendChartConfig = {
    type: 'line',
    data: {
        labels: ['Energy Index', 'Depression Index', 'Trauma Index', ...],
        datasets: [{
            label: 'Current Scores',
            data: currentScores,
            borderColor: '#4A90E2',
            backgroundColor: 'rgba(74, 144, 226, 0.1)',
            tension: 0.4,
            fill: true
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            title: {
                display: true,
                text: 'Psychological Assessment Trend Chart'
            }
        }
    }
};
```

#### **Radar Chart Configuration / 雷达图配置**
```javascript
const radarChartConfig = {
    type: 'radar',
    data: {
        labels: ['Energy', 'Depression', 'Trauma', 'Anxiety', 'Stress'],
        datasets: [{
            label: 'Psychological State Assessment',
            data: radarData,
            borderColor: '#4A90E2',
            backgroundColor: 'rgba(74, 144, 226, 0.2)',
            pointBackgroundColor: '#4A90E2',
            pointBorderColor: '#fff'
        }]
    }
};
```

### Interactive Features / 交互功能

#### **Tab Switching / 标签切换**
```javascript
const switchScoreTab = (tabName) => {
    // Hide all tab contents / 隐藏所有标签内容
    document.querySelectorAll('.score-content').forEach(content => {
        content.style.display = 'none';
    });
    
    // Show selected tab / 显示选中标签
    const selectedContent = document.getElementById(`${tabName}-content`);
    if (selectedContent) {
        selectedContent.style.display = 'block';
    }
};
```

---

## Internationalization / 国际化支持

### Multi-language Support / 多语言支持

#### **Language Detection / 语言检测**
```javascript
const detectLanguage = () => {
    const htmlLang = document.documentElement.lang;
    const userLang = navigator.language;
    return htmlLang || userLang || 'en';
};
```

#### **Translation Integration / 翻译集成**
```html
<!-- Google Translate Integration / Google翻译集成 -->
<script type="text/javascript">
    function googleTranslateElementInit() {
        new google.translate.TranslateElement({
            pageLanguage: 'en',
            includedLanguages: 'en,zh',
            layout: google.translate.TranslateElement.InlineLayout.SIMPLE
        }, 'google_translate_element');
    }
</script>
```

#### **Dynamic Content Translation / 动态内容翻译**
```javascript
const translateDynamicContent = () => {
    // Translate AI responses / 翻译AI响应
    const aiResponses = document.querySelectorAll('.ai-message');
    aiResponses.forEach(response => {
        if (needsTranslation(response.textContent)) {
            translateElement(response);
        }
    });
};
```

---

## Browser Compatibility / 浏览器兼容性

### Supported Browsers / 支持的浏览器

| Browser / 浏览器 | Version / 版本 | Features / 功能 |
|------------------|----------------|-----------------|
| **Chrome** | 90+ | Full support / 完全支持 |
| **Firefox** | 88+ | Full support / 完全支持 |
| **Safari** | 14+ | Full support / 完全支持 |
| **Edge** | 90+ | Full support / 完全支持 |
| **Opera** | 76+ | Full support / 完全支持 |

### Feature Support Matrix / 功能支持矩阵

| Feature / 功能 | Chrome | Firefox | Safari | Edge |
|----------------|--------|---------|--------|------|
| **ES6+ Support** / **ES6+支持** | ✅ | ✅ | ✅ | ✅ |
| **Local Storage** / **本地存储** | ✅ | ✅ | ✅ | ✅ |
| **Chart.js** / **图表库** | ✅ | ✅ | ✅ | ✅ |
| **CSS Grid/Flexbox** / **CSS网格/弹性盒** | ✅ | ✅ | ✅ | ✅ |
| **Web Animations** / **网页动画** | ✅ | ✅ | ✅ | ✅ |

---

## Troubleshooting / 故障排除

### Common Issues / 常见问题

#### **1. API Connection Issues / API连接问题**

**Problem / 问题**: Assessment fails to start / 测评无法开始
```
Error: Failed to fetch assessment data
错误：无法获取测评数据
```

**Solution / 解决方案**:
```javascript
// Check API configuration / 检查API配置
const checkAPIConfig = () => {
    if (!API_CONFIG.apiKey) {
        throw new Error('API key not configured / API密钥未配置');
    }
    if (!navigator.onLine) {
        throw new Error('No internet connection / 无网络连接');
    }
};
```

#### **2. Chart Rendering Issues / 图表渲染问题**

**Problem / 问题**: Charts not displaying / 图表不显示
```
Error: Canvas context not available
错误：画布上下文不可用
```

**Solution / 解决方案**:
```javascript
// Ensure canvas elements exist / 确保画布元素存在
const initCharts = () => {
    const trendCanvas = document.getElementById('trend-chart');
    const radarCanvas = document.getElementById('radar-chart');
    
    if (!trendCanvas || !radarCanvas) {
        console.error('Chart canvases not found / 未找到图表画布');
        return;
    }
    
    // Initialize charts / 初始化图表
    this.initTrendChart();
    this.initRadarChart();
};
```

#### **3. Data Persistence Issues / 数据持久化问题**

**Problem / 问题**: Assessment data not saved / 测评数据未保存
```
Error: Local storage quota exceeded
错误：本地存储配额超限
```

**Solution / 解决方案**:
```javascript
// Implement data cleanup / 实现数据清理
const cleanupOldData = () => {
    const keys = Object.keys(localStorage);
    const oldSessions = keys.filter(key => 
        key.startsWith('aethermind_') && 
        Date.now() - parseInt(key.split('_')[1]) > 7 * 24 * 60 * 60 * 1000 // 7 days
    );
    
    oldSessions.forEach(key => localStorage.removeItem(key));
};
```

### Performance Optimization / 性能优化

#### **Memory Management / 内存管理**
```javascript
// Clean up chart instances / 清理图表实例
const cleanupCharts = () => {
    if (this.trendChart) {
        this.trendChart.destroy();
        this.trendChart = null;
    }
    if (this.radarChart) {
        this.radarChart.destroy();
        this.radarChart = null;
    }
};
```

#### **API Rate Limiting / API速率限制**
```javascript
// Implement request throttling / 实现请求节流
const throttleAPIRequests = (() => {
    let lastRequestTime = 0;
    const minInterval = 1000; // 1 second minimum
    
    return (requestFunction) => {
        const now = Date.now();
        if (now - lastRequestTime >= minInterval) {
            lastRequestTime = now;
            return requestFunction();
        } else {
            setTimeout(() => requestFunction(), minInterval - (now - lastRequestTime));
        }
    };
})();
```

---

## Contributing / 贡献指南

### Development Setup / 开发环境设置

#### **1. Fork Repository / 分叉仓库**
```bash
git fork https://github.com/your-username/aethermind-psychological-assessment.git
```

#### **2. Create Feature Branch / 创建功能分支**
```bash
git checkout -b feature/new-assessment-scale
git checkout -b bugfix/chart-rendering-issue
git checkout -b enhancement/multi-language-support
```

#### **3. Development Guidelines / 开发指南**

**Code Style / 代码风格**:
```javascript
// Use meaningful variable names / 使用有意义的变量名
const calculatePsychologicalScore = (responses) => {
    // Implementation / 实现
};

// Add comprehensive comments / 添加详细注释
/**
 * Calculates psychological assessment scores based on user responses
 * 根据用户回答计算心理测评分数
 * @param {Array} responses - User conversation responses / 用户对话回答
 * @returns {Object} Score object with all psychological indices / 包含所有心理指标的评分对象
 */
```

**Testing Requirements / 测试要求**:
```javascript
// Unit tests for core functions / 核心功能单元测试
describe('Score Calculation', () => {
    test('should calculate depression index correctly', () => {
        const responses = ['I feel sad', 'Life is meaningless'];
        const scores = calculateDepressionIndex(responses);
        expect(scores.depression).toBeGreaterThan(70);
    });
});
```

### Pull Request Process / 拉取请求流程

#### **1. Code Review Checklist / 代码审查清单**
- [ ] **Functionality** / **功能性**: All features work as expected / 所有功能按预期工作
- [ ] **Performance** / **性能**: No memory leaks or performance issues / 无内存泄漏或性能问题
- [ ] **Compatibility** / **兼容性**: Works across all supported browsers / 在所有支持的浏览器中工作
- [ ] **Documentation** / **文档**: Code is well-documented / 代码文档完善
- [ ] **Testing** / **测试**: All tests pass / 所有测试通过

#### **2. Commit Message Format / 提交信息格式**
```
feat: add new psychological assessment scale
fix: resolve chart rendering issue in Safari
docs: update API integration documentation
style: improve code formatting and comments
refactor: optimize score calculation algorithm
```

---

## License / 许可证

### MIT License / MIT许可证

```
MIT License

Copyright (c) 2024 AetherMind Psychological Assessment System

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Usage Rights / 使用权利

- **Commercial Use** / **商业使用**: ✅ Allowed / 允许
- **Modification** / **修改**: ✅ Allowed / 允许
- **Distribution** / **分发**: ✅ Allowed / 允许
- **Private Use** / **私人使用**: ✅ Allowed / 允许
- **Patent Use** / **专利使用**: ✅ Allowed / 允许

---

## Contact & Support / 联系与支持

### Development Team / 开发团队
- **Lead Developer** / **首席开发者**: [Your Name / 您的姓名]
- **Email** / **邮箱**: [your.email@example.com]
- **GitHub** / **GitHub**: [@your-username]

### Support Channels / 支持渠道
- **GitHub Issues** / **GitHub问题**: [Repository Issues / 仓库问题](https://github.com/your-username/aethermind-psychological-assessment/issues)
- **Documentation** / **文档**: [Wiki / 维基](https://github.com/your-username/aethermind-psychological-assessment/wiki)
- **Community** / **社区**: [Discussions / 讨论](https://github.com/your-username/aethermind-psychological-assessment/discussions)

---

## Acknowledgments / 致谢

### Open Source Libraries / 开源库
- **Chart.js** - Data visualization / 数据可视化
- **Google Translate API** - Multi-language support / 多语言支持
- **DeepSeek API** - AI-powered analysis / AI驱动分析

### Research References / 研究参考
- **PHQ-9** - Patient Health Questionnaire / 患者健康问卷
- **Zung SDS** - Zung Self-Rating Depression Scale / Zung抑郁自评量表
- **MDQ** - Mood Disorder Questionnaire / 心境障碍问卷
- **SMQ** - Psychological Enrichment Scale / 心理丰富度量表

---

*Last Updated / 最后更新: December 2024*
*Version / 版本: 1.0.0*
