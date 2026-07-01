// AetherMind: The Conversational Diagnosis System
// Main Application Logic - 重新构建版本

class AetherMindApp {
    constructor() {
        this.currentRound = 0;
        this.maxRounds = 15;
        this.conversationHistory = [];
        this.patientInfo = null;
        this.currentScores = {
            'PHQ-9': { score: 0, level: '正常', maxScore: 27, thresholds: [5, 10, 15, 20] },
            'Zung SDS': { score: 0, index: 0, maxScore: 80, thresholds: [25, 50, 60, 70] },
            'MDQ': { score: 0, risk: '低', maxScore: 13, thresholds: [3, 7, 10] },
            'SMQ': { score: 0, richness: '低', maxScore: 50, thresholds: [10, 25, 35, 45] },
            '能量指数': { score: 0, level: '正常', maxScore: 50, thresholds: [10, 20, 30, 40] },
            '抑郁指数': { score: 0, level: '正常', maxScore: 50, thresholds: [10, 20, 30, 40] },
            '创伤指数': { score: 0, risk: '低', maxScore: 30, thresholds: [5, 15, 25] },
            '躁狂指数': { score: 0, state: '正常', maxScore: 20, thresholds: [3, 7, 12] },
            '睡眠指数': { score: 0, quality: '一般', maxScore: 30, thresholds: [5, 15, 25] },
            '内耗指数': { score: 0, degree: '轻度', maxScore: 50, thresholds: [10, 25, 35, 45] },
            '焦虑指数': { score: 0, level: '正常', maxScore: 50, thresholds: [10, 25, 35, 45] },
            '压力指数': { score: 0, level: '正常', maxScore: 50, thresholds: [10, 25, 35, 45] },
            '功能指数': { score: 0, level: '正常', maxScore: 50, thresholds: [10, 25, 35, 45] },
            '自杀风险指数': { score: 0, risk: '低', maxScore: 20, thresholds: [3, 8, 15] },
            '人际关系敏感指数': { score: 0, level: '正常', maxScore: 50, thresholds: [10, 25, 35, 45] }
        };
        
        // 关键词权重系统
        this.keywordWeights = {
            // 抑郁相关关键词
            'depression': {
                'PHQ-9': 2.0, '抑郁指数': 2.5, 'Zung SDS': 2.0,
                keywords: ['抑郁', '沮丧', '低落', '绝望', '悲伤', '痛苦', '难过']
            },
            'suicide': {
                '自杀风险指数': 5.0, 'PHQ-9': 3.0, '抑郁指数': 3.0,
                keywords: ['自杀', '自残', '不想活', '结束生命', '死亡', '伤害自己']
            },
            'anxiety': {
                '焦虑指数': 2.5, '压力指数': 2.0, '内耗指数': 1.5,
                keywords: ['焦虑', '紧张', '担心', '害怕', '恐惧', '不安', '恐慌']
            },
            'sleep': {
                '睡眠指数': 2.5, '能量指数': 1.5, '功能指数': 1.0,
                keywords: ['失眠', '睡不着', '睡眠', '疲劳', '困倦', '精力不足']
            },
            'energy': {
                '能量指数': 2.5, '功能指数': 2.0, '内耗指数': 1.5,
                keywords: ['疲惫', '无力', '没力气', '累', '虚弱', '乏力']
            },
            'concentration': {
                '功能指数': 2.0, '内耗指数': 1.5, '焦虑指数': 1.0,
                keywords: ['注意力', '集中', '专注', '分心', '记忆力', '思考']
            },
            'appetite': {
                '功能指数': 1.5, '抑郁指数': 1.0, '能量指数': 1.0,
                keywords: ['食欲', '吃饭', '体重', '胃口', '食物', '饮食']
            },
            'social': {
                '人际关系敏感指数': 2.5, '功能指数': 1.5, '焦虑指数': 1.0,
                keywords: ['社交', '人际', '朋友', '交往', '孤独', '回避']
            }
        };
        this.isProcessing = false;
        this.deepseekApiKey = 'sk-d601c9d34550495dac49fd38aa821c03';
        
        // 智慧句子库
        this.wisdomQuotes = [
            "心灵就像一面镜子，只有当我们勇敢地面对它时，才能看到真实的自己。",
            "每一个情绪都是内心深处的信使，它们试图告诉我们一些重要的信息。",
            "痛苦不是终点，而是成长的起点。每一次的挣扎都在塑造更强大的你。",
            "就像夜空中的星星，即使在最黑暗的时刻，希望的光芒依然存在。",
            "理解自己的情绪，就像学会阅读内心的语言，这是自我治愈的第一步。",
            "每一个今天都是重新开始的机会，每一个呼吸都是生命的礼物。",
            "内心的平静不是没有风暴，而是在风暴中找到自己的中心。",
            "你的感受是有效的，你的痛苦是真实的，你的康复是可能的。",
            "就像河流最终会找到大海，你的心灵也会找到属于自己的平静。",
            "勇气不是没有恐惧，而是带着恐惧依然前行。",
            "每一个结束都是新开始的序曲，每一个低谷都是高峰的起点。",
            "你的故事还没有结束，最美好的章节可能就在下一页。",
            "就像春天会融化冬天的冰雪，希望也会融化内心的寒冷。",
            "真正的力量来自于接纳自己的脆弱，真正的治愈来自于理解自己的痛苦。",
            "每一个日出都是新的开始，每一个日落都是今天的完美结束。"
        ];
        
        // 加载保存的数据
        this.loadSavedData();
        
        this.initializeApp();
    }

    initializeApp() {
        // 显示患者信息模态框
        this.showPatientInfoModal();

        // 设置事件监听器
        document.getElementById('user-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !this.isProcessing) {
                this.sendMessage();
            }
        });

        document.getElementById('send-button').addEventListener('click', () => {
            if (!this.isProcessing) {
                this.sendMessage();
            }
        });

        // 患者信息模态框事件
        document.getElementById('start-assessment').addEventListener('click', () => {
            this.startAssessment();
        });

        document.getElementById('close-modal').addEventListener('click', () => {
            this.closePatientInfoModal();
        });

        // 专业医疗报告弹窗事件
        document.getElementById('view-full-report').addEventListener('click', () => {
            this.showMedicalReport();
        });

        document.getElementById('close-report-modal').addEventListener('click', () => {
            this.closeMedicalReport();
        });

        document.getElementById('close-report').addEventListener('click', () => {
            this.closeMedicalReport();
        });

        document.getElementById('print-report').addEventListener('click', () => {
            this.printMedicalReport();
        });

        // 跳过评估确认弹窗事件
        document.getElementById('skip-assessment').addEventListener('click', () => {
            this.showSkipConfirmModal();
        });

        document.getElementById('close-skip-modal').addEventListener('click', () => {
            this.closeSkipConfirmModal();
        });

        document.getElementById('confirm-skip').addEventListener('click', () => {
            this.confirmSkipAssessment();
        });

        document.getElementById('cancel-skip').addEventListener('click', () => {
            this.closeSkipConfirmModal();
        });

        // 评分面板标签页事件
        document.querySelectorAll('.score-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                this.switchScoreTab(e.target.dataset.tab);
            });
        });

        // 帮助和设置按钮事件
        document.getElementById('help-btn').addEventListener('click', () => {
            this.showHelpModal();
        });

        document.getElementById('settings-btn').addEventListener('click', () => {
            this.showSettingsModal();
        });

        // 帮助弹窗事件
        document.getElementById('close-help-modal').addEventListener('click', () => {
            this.closeHelpModal();
        });

        document.getElementById('close-help').addEventListener('click', () => {
            this.closeHelpModal();
        });

        // 设置弹窗事件
        document.getElementById('close-settings-modal').addEventListener('click', () => {
            this.closeSettingsModal();
        });

        document.getElementById('close-settings').addEventListener('click', () => {
            this.closeSettingsModal();
        });

        document.getElementById('save-settings').addEventListener('click', () => {
            this.saveSettings();
        });

        // 初始化评分显示
        this.updateScoreDisplay();
        
        // 加载并应用设置
        this.loadAndApplySettings();
        

        // 设置翻译重新扫描定时器
        this.setupTranslationRefresh();
        
    }

    setupTranslationRefresh() {
        // 每3秒检查一次是否有新的动态内容需要翻译
        setInterval(() => {
            this.forceTranslationRefresh();
        }, 3000);
    }

    async sendMessage() {
        const userInput = document.getElementById('user-input');
        const message = userInput.value.trim();
        
        if (!message) return;

        // 添加用户消息到聊天界面
        this.addMessage(message, 'user');
        userInput.value = '';
        
        // 禁用输入
        this.setProcessing(true);
        
        // 显示等待消息和智慧句子
        this.showWaitingMessage();
        
        // 添加到对话历史
        this.conversationHistory.push({
            round: this.currentRound + 1,
            userMessage: message,
            timestamp: new Date().toISOString()
        });

        try {
            // 获取AI回复和评分
            const response = await this.getAIResponse(message);
            
            // 添加AI消息到聊天界面
            this.addMessage(response.message, 'ai');
            
            // 更新对话历史，添加AI回复
            const lastEntry = this.conversationHistory[this.conversationHistory.length - 1];
            if (lastEntry) {
                lastEntry.aiMessage = response.message;
            }
            
            // 更新评分
            if (response.scores) {
                this.updateScores(response.scores);
            }
            
            // 更新轮次
            this.currentRound++;
            this.updateProgress();
            
            // 保存数据
            this.saveData();
            
            // 检查是否完成所有轮次
            if (this.currentRound >= this.maxRounds) {
                await this.generateFinalReport();
            }
            
        } catch (error) {
            console.error('Error getting AI response:', error);
            this.addMessage('抱歉，系统出现了一些问题。请稍后再试。', 'ai');
            
            // 即使出错也要记录AI回复
            const lastEntry = this.conversationHistory[this.conversationHistory.length - 1];
            if (lastEntry) {
                lastEntry.aiMessage = '抱歉，系统出现了一些问题。请稍后再试。';
            }
        } finally {
            // 隐藏等待消息
            this.hideWaitingMessage();
            this.setProcessing(false);
        }
    }

    showWaitingMessage() {
        const waitingMessage = document.getElementById('waiting-message');
        const wisdomQuote = document.getElementById('wisdom-quote');
        
        // 随机选择一句智慧句子
        const randomQuote = this.wisdomQuotes[Math.floor(Math.random() * this.wisdomQuotes.length)];
        wisdomQuote.textContent = randomQuote;
        
        waitingMessage.style.display = 'block';
    }

    hideWaitingMessage() {
        const waitingMessage = document.getElementById('waiting-message');
        waitingMessage.style.display = 'none';
    }

    showSkipConfirmModal() {
        const modal = document.getElementById('skip-confirm-modal');
        modal.style.display = 'block';
    }

    closeSkipConfirmModal() {
        const modal = document.getElementById('skip-confirm-modal');
        modal.style.display = 'none';
    }

    async confirmSkipAssessment() {
        this.closeSkipConfirmModal();
        
        // 隐藏跳过按钮
        const skipBtn = document.getElementById('skip-assessment');
        skipBtn.style.display = 'none';
        
        // 生成基于当前对话的评估报告
        await this.generateFinalReport();
    }

    addMessage(content, type) {
        const messagesContainer = document.getElementById('chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;
        
        // 处理换行
        const formattedContent = content.replace(/\n/g, '<br>');
        messageDiv.innerHTML = `<p>${formattedContent}</p>`;
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        // 触发翻译重新扫描
        setTimeout(() => {
            this.forceTranslationRefresh();
        }, 50);
    }

    setProcessing(isProcessing) {
        this.isProcessing = isProcessing;
        const sendButton = document.getElementById('send-button');
        const userInput = document.getElementById('user-input');
        
        sendButton.disabled = isProcessing;
        userInput.disabled = isProcessing;
        
        if (isProcessing) {
            sendButton.textContent = '处理中...';
        } else {
            sendButton.textContent = '发送';
        }
    }

    async getAIResponse(userMessage) {
        const isFirstRound = this.currentRound === 0;
        const isScalePhase = this.currentRound < 10;
        const isDeepPhase = this.currentRound >= 10;

        // 显示处理动画
        this.showProcessingAnimation();

        try {
            let systemPrompt, scorePrompt;
            
            if (isFirstRound) {
                // 第一轮：初始评估
                systemPrompt = this.buildInitialSystemPrompt(userMessage);
                scorePrompt = this.buildInitialScorePrompt(userMessage);
            } else if (isScalePhase) {
                // 第2-10轮：量表对话
                systemPrompt = this.buildScaleSystemPrompt(userMessage);
                scorePrompt = this.buildDynamicScorePrompt(userMessage);
            } else {
                // 第11-15轮：深度心理学对话
                systemPrompt = this.buildDeepSystemPrompt(userMessage);
                scorePrompt = this.buildDeepScorePrompt(userMessage);
            }

            // 并行调用系统prompt和评分prompt
            const [systemResponse, scoreResponse] = await Promise.all([
                this.callDeepSeekAPI(systemPrompt),
                this.callDeepSeekAPI(scorePrompt)
            ]);
            
            // 解析响应
            const aiMessage = this.parseSystemResponse(systemResponse);
            const scores = this.parseScoreResponse(scoreResponse);
            
            return { message: aiMessage, scores: scores };
            
        } finally {
            // 隐藏处理动画
            this.hideProcessingAnimation();
        }
    }

    showProcessingAnimation() {
        const messagesContainer = document.getElementById('chat-messages');
        const processingDiv = document.createElement('div');
        processingDiv.className = 'processing-animation';
        processingDiv.id = 'processing-animation';
        processingDiv.innerHTML = `
            <div class="brain-processing">
                <div class="brain-icon-processing">🧠</div>
                <span>AI正在分析您的回复</span>
                <div class="processing-dots">
                    <div class="processing-dot"></div>
                    <div class="processing-dot"></div>
                    <div class="processing-dot"></div>
                </div>
            </div>
        `;
        messagesContainer.appendChild(processingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    hideProcessingAnimation() {
        const processingDiv = document.getElementById('processing-animation');
        if (processingDiv) {
            processingDiv.remove();
        }
    }

    // 系统Prompt构建方法
    buildInitialSystemPrompt(userMessage) {
        return `你是一个善于询问患者问题的心理学家，你需要根据患者的回复："${userMessage}" 和 传统的抑郁症量表问题（如下）进行提问，你需要确保在这10轮问答当中，覆盖抑郁量表的所有课题和绝大多数细节， 前十轮对话你提问内容包含两个部分 一是我下面提供的传统量表里的内容  二是你作为一个心理学家结合患者的回复直觉认为重要的问题。你不必要在回答里强调第一部分第二部分（事实上可以融合），即你根据以往的患者回复内容推断题库里的哪些问题可能更加与他相关。关于你直觉对话部分，你可以借鉴人本主义，也可以借鉴精神分析理论，或者你自己的生活常识以及你认识到的事件的发展方向进行提问。

传统抑郁症诊断方式（量表）：

1. Core Emotional & Mood Symptoms
Standardized:
[Little interest or pleasure in doing things, PHQ-9, 1]
[Feeling down, depressed, or hopeless, PHQ-9, 2]
[I feel down-hearted and blue., Zung SDS, 1]
[I feel hopeful about the future., Zung SDS, 14]
[I am more irritable than usual., Zung SDS, 15]

Self-made:
[How would you describe the 'color' or 'texture' of your mood lately? (e.g., gray, heavy, flat, raw), Self-made, SM-EMO-1]
[Do you find yourself feeling emotionally numb or empty, as if you can't feel anything at all?, Self-made, SM-EMO-2]
[How much does your mood feel like a burden you have to carry throughout the day?, Self-made, SM-EMO-3]

2. Anhedonia & Loss of Motivation
Standardized:
[Little interest or pleasure in doing things, PHQ-9, 1]
[I still enjoy the things I used to do, Zung SDS, 20]
[I still enjoy sex., Zung SDS, 6]

Self-made:
[When you do something you used to enjoy, does it feel satisfying, or does it feel like you're just going through the motions?, Self-made, SM-ANH-1]
[Describe your level of motivation to start new tasks or projects, even small ones., Self-made, SM-ANH-2]
[Do you find it difficult to look forward to upcoming events or positive possibilities?, Self-made, SM-ANH-3]

3. Cognitive & Executive Function Symptoms
Standardized:
[Trouble concentrating on things, such as reading the newspaper or watching television, PHQ-9, 7]
[thoughts raced through your head or you couldn't slow your mind down?, MDQ, 1.6]
[My mind is as clear as it used to be., Zung SDS, 11]
[I find it easy to make decisions., Zung SDS, 16]

Self-made:
[How often do you find yourself reading the same paragraph or losing track of a conversation?, Self-made, SM-COG-1]
[How difficult is it to make simple, everyday decisions (e.g., what to eat, what to wear)?, Self-made, SM-COG-2]
[Do you feel like your thoughts are moving through fog or mud?, Self-made, SM-COG-3]

4. Self-Perception, Guilt & Worthlessness
Standardized:
[Feeling bad about yourself — or that you are a failure or have let yourself or your family down, PHQ-9, 6]
[I feel that I am useful and needed., Zung SDS, 17]

Self-made:
[To what extent do you believe you are a burden to those around you?, Self-made, SM-SELF-1]
[How much do you ruminate over past mistakes, believing they define who you are now?, Self-made, SM-SELF-2]
[Do you feel a deep sense of shame that seems disconnected from any specific event?, Self-made, SM-SELF-3]

5. Sleep Disturbances
Standardized:
[Trouble falling or staying asleep, or sleeping too much, PHQ-9, 3]
[I have trouble sleeping at night., Zung SDS, 4]
[you got much less sleep than usual and found you didn't really miss it?, MDQ, 1.4]

Self-made:
[Do you sleep to escape how you feel, rather than because you are tired?, Self-made, SM-SLP-1]
[When you wake up in the morning, do you feel unrested and unrefreshed, regardless of how long you slept?, Self-made, SM-SLP-2]
[Describe the quality of your sleep (e.g., light and fitful, heavy and drugged, full of disturbing dreams)., Self-made, SM-SLP-3]

6. Energy, Fatigue & Psychomotor Symptoms
Standardized:
[Feeling tired or having little energy, PHQ-9, 4]
[Moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual, PHQ-9, 8]
[I get tired for no reason., Zung SDS, 10]
[I am restless and can't keep still., Zung SDS, 13]

Self-made:
[Does the thought of physical activity (e.g., taking a shower, making a meal) feel overwhelmingly difficult?, Self-made, SM-ENG-1]
[Do you ever feel a heavy, leaden sensation in your arms and legs?, Self-made, SM-ENG-2]
[Is your restlessness a physical need to move, or an internal feeling of being 'wired' and tense?, Self-made, SM-ENG-3]

7. Appetite & Weight Changes
Standardized:
[Poor appetite or overeating, PHQ-9, 5]
[I eat as much as I used to., Zung SDS, 5]
[I notice that I am losing weight., Zung SDS, 7]

Self-made:
[Do you eat because you are hungry, or for comfort, or out of a sense of routine?, Self-made, SM-APP-1]
[Has the taste or texture of food changed for you? Do foods you used to like now seem unappealing?, Self-made, SM-APP-2]
[Do you find yourself forgetting to eat, or feeling a lack of interest in food altogether?, Self-made, SM-APP-3]

8. Suicidal Ideation & Self-Harm
Standardized:
[Thoughts that you would be better off dead or of hurting yourself in some way, PHQ-9, 9]
[I feel that others would be better off if I were dead., Zung SDS, 19]

Self-made:
[Do you have passive thoughts about not wanting to be alive (e.g., wishing you wouldn't wake up) versus active thoughts of harming yourself?, Self-made, SM-SI-1]
[When you have these thoughts, what is the primary emotion behind them? (e.g., seeking relief from pain, feeling hopeless, anger at yourself), Self-made, SM-SI-2]
[Have you made any specific plans or preparations, or do these thoughts remain vague and intrusive?, Self-made, SM-SI-3]

9. Interpersonal & Functional Impact
Standardized:
[PHQ-9 Functional Impairment Question: "how difficult have these problems made it for you to do your work, take care of things at home, or get along with other people?", PHQ-9, N/A]
[MDQ Problem Question: "How much of a problem did any of these cause you...", MDQ, 3]

Self-made:
[How much effort does it take to maintain your usual social persona when you are with others?, Self-made, SM-INT-1]
[Have you been withdrawing from social contact, or finding that you are more easily frustrated with people?, Self-made, SM-INT-2]
[On a scale of 1-10, how is your depression impacting your ability to meet your responsibilities at work, school, or home?, Self-made, SM-INT-3]

10. Somatic & Physiological Symptoms
Standardized:
[I have trouble with constipation., Zung SDS, 8]
[My heart beats faster than usual., Zung SDS, 9]
[I have crying spells or feel like it., Zung SDS, 3]

Self-made:
[Do you experience an increase in physical pain (e.g., headaches, backaches, muscle aches) when you feel worse emotionally?, Self-made, SM-SOM-1]
[Do you feel physically more sensitive to stimuli like light, sound, or touch?, Self-made, SM-SOM-2]
[Describe any feelings of tension in your body (e.g., jaw clenching, tight shoulders, a knot in your stomach)., Self-made, SM-SOM-3]

请基于患者的回复和量表内容，提出下一个问题。`;
    }

    buildScaleSystemPrompt(userMessage) {
        const previousMessages = this.conversationHistory.map(h => h.userMessage).join('; ');
        
        return `你是一个善于询问患者问题的心理学家，你需要根据患者的回复："${userMessage}" 和 传统的抑郁症量表问题（如下）进行提问，你需要确保在这10轮问答当中，覆盖抑郁量表的所有课题和绝大多数细节， 前十轮对话你提问内容包含两个部分 一是我下面提供的传统量表里的内容  二是你作为一个心理学家结合患者的回复直觉认为重要的问题。你不必要在回答里强调第一部分第二部分（事实上可以融合），即你根据以往的患者回复内容推断题库里的哪些问题可能更加与他相关。关于你直觉对话部分，你可以借鉴人本主义，也可以借鉴精神分析理论，或者你自己的生活常识以及你认识到的事件的发展方向进行提问。

患者之前的回复历史：${previousMessages}

传统抑郁症诊断方式（量表）：

1. Core Emotional & Mood Symptoms
Standardized:
- Little interest or pleasure in doing things (PHQ-9, 1)
- Feeling down, depressed, or hopeless (PHQ-9, 2)
- I feel down-hearted and blue. (Zung SDS, 1)
- I feel hopeful about the future. (Zung SDS, 14)
- I am more irritable than usual. (Zung SDS, 15)

Self-made:
- How would you describe the 'color' or 'texture' of your mood lately? (e.g., gray, heavy, flat, raw) (Self-made, SM-EMO-1)
- Do you find yourself feeling emotionally numb or empty, as if you can't feel anything at all? (Self-made, SM-EMO-2)
- How much does your mood feel like a burden you have to carry throughout the day? (Self-made, SM-EMO-3)

2. Anhedonia & Loss of Motivation
Standardized:
- Little interest or pleasure in doing things (PHQ-9, 1)
- I still enjoy the things I used to do (Zung SDS, 20)
- I still enjoy sex. (Zung SDS, 6)

Self-made:
- When you do something you used to enjoy, does it feel satisfying, or does it feel like you're just going through the motions? (Self-made, SM-ANH-1)
- Describe your level of motivation to start new tasks or projects, even small ones. (Self-made, SM-ANH-2)
- Do you find it difficult to look forward to upcoming events or positive possibilities? (Self-made, SM-ANH-3)

3. Cognitive & Executive Function Symptoms
Standardized:
- Trouble concentrating on things, such as reading the newspaper or watching television (PHQ-9, 7)
- thoughts raced through your head or you couldn't slow your mind down? (MDQ, 1.6)
- My mind is as clear as it used to be. (Zung SDS, 11)
- I find it easy to make decisions. (Zung SDS, 16)

Self-made:
- How often do you find yourself reading the same paragraph or losing track of a conversation? (Self-made, SM-COG-1)
- How difficult is it to make simple, everyday decisions (e.g., what to eat, what to wear)? (Self-made, SM-COG-2)
- Do you feel like your thoughts are moving through fog or mud? (Self-made, SM-COG-3)

4. Self-Perception, Guilt & Worthlessness
Standardized:
- Feeling bad about yourself — or that you are a failure or have let yourself or your family down (PHQ-9, 6)
- I feel that I am useful and needed. (Zung SDS, 17)

Self-made:
- To what extent do you believe you are a burden to those around you? (Self-made, SM-SELF-1)
- How much do you ruminate over past mistakes, believing they define who you are now? (Self-made, SM-SELF-2)
- Do you feel a deep sense of shame that seems disconnected from any specific event? (Self-made, SM-SELF-3)

5. Sleep Disturbances
Standardized:
- Trouble falling or staying asleep, or sleeping too much (PHQ-9, 3)
- I have trouble sleeping at night. (Zung SDS, 4)
- you got much less sleep than usual and found you didn't really miss it? (MDQ, 1.4)

Self-made:
- Do you sleep to escape how you feel, rather than because you are tired? (Self-made, SM-SLP-1)
- When you wake up in the morning, do you feel unrested and unrefreshed, regardless of how long you slept? (Self-made, SM-SLP-2)
- Describe the quality of your sleep (e.g., light and fitful, heavy and drugged, full of disturbing dreams). (Self-made, SM-SLP-3)

6. Energy, Fatigue & Psychomotor Symptoms
Standardized:
- Feeling tired or having little energy (PHQ-9, 4)
- Moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual (PHQ-9, 8)
- I get tired for no reason. (Zung SDS, 10)
- I am restless and can't keep still. (Zung SDS, 13)

Self-made:
- Does the thought of physical activity (e.g., taking a shower, making a meal) feel overwhelmingly difficult? (Self-made, SM-ENG-1)
- Do you ever feel a heavy, leaden sensation in your arms and legs? (Self-made, SM-ENG-2)
- Is your restlessness a physical need to move, or an internal feeling of being 'wired' and tense? (Self-made, SM-ENG-3)

7. Appetite & Weight Changes
Standardized:
- Poor appetite or overeating (PHQ-9, 5)
- I eat as much as I used to. (Zung SDS, 5)
- I notice that I am losing weight. (Zung SDS, 7)

Self-made:
- Do you eat because you are hungry, or for comfort, or out of a sense of routine? (Self-made, SM-APP-1)
- Has the taste or texture of food changed for you? Do foods you used to like now seem unappealing? (Self-made, SM-APP-2)
- Do you find yourself forgetting to eat, or feeling a lack of interest in food altogether? (Self-made, SM-APP-3)

8. Suicidal Ideation & Self-Harm
Standardized:
- Thoughts that you would be better off dead or of hurting yourself in some way (PHQ-9, 9)
- I feel that others would be better off if I were dead. (Zung SDS, 19)

Self-made:
- Do you have passive thoughts about not wanting to be alive (e.g., wishing you wouldn't wake up) versus active thoughts of harming yourself? (Self-made, SM-SI-1)
- When you have these thoughts, what is the primary emotion behind them? (e.g., seeking relief from pain, feeling hopeless, anger at yourself) (Self-made, SM-SI-2)
- Have you made any specific plans or preparations, or do these thoughts remain vague and intrusive? (Self-made, SM-SI-3)

9. Interpersonal & Functional Impact
Standardized:
- PHQ-9 Functional Impairment Question: "how difficult have these problems made it for you to do your work, take care of things at home, or get along with other people?" (PHQ-9, N/A)
- MDQ Problem Question: "How much of a problem did any of these cause you..." (MDQ, 3)

Self-made:
- How much effort does it take to maintain your usual social persona when you are with others? (Self-made, SM-INT-1)
- Have you been withdrawing from social contact, or finding that you are more easily frustrated with people? (Self-made, SM-INT-2)
- On a scale of 1-10, how is your depression impacting your ability to meet your responsibilities at work, school, or home? (Self-made, SM-INT-3)

10. Somatic & Physiological Symptoms
Standardized:
- I have trouble with constipation. (Zung SDS, 8)
- My heart beats faster than usual. (Zung SDS, 9)
- I have crying spells or feel like it. (Zung SDS, 3)

Self-made:
- Do you experience an increase in physical pain (e.g., headaches, backaches, muscle aches) when you feel worse emotionally? (Self-made, SM-SOM-1)
- Do you feel physically more sensitive to stimuli like light, sound, or touch? (Self-made, SM-SOM-2)
- Describe any feelings of tension in your body (e.g., jaw clenching, tight shoulders, a knot in your stomach). (Self-made, SM-SOM-3)

请基于患者的回复和量表内容，提出下一个问题。`;
    }

    buildDeepSystemPrompt(userMessage) {
        const previousMessages = this.conversationHistory.map(h => h.userMessage).join('; ');
        const round = this.currentRound - 9; // 第11轮对应深度对话第1轮
        
        return `你现在是一位拥有20年临床经验的资深心理学教授，正在进行诊断访谈的深度探索阶段。前10轮已经收集了基本的症状信息，现在需要运用临床直觉和深度心理学技术来探索问题的核心。

**角色定位：**
- 睿智的引导者而非机械的提问者
- 深度的倾听者而非表面的信息收集者
- 人性的理解者而非症状的统计者

**核心任务：**
通过最后5轮对话，帮助患者触及问题的深层根源，为最终诊断提供关键的临床洞察。

**当前是第${round}轮深度对话**

**患者之前的回复历史：** ${previousMessages}

**患者当前回复：** ${userMessage}

**对话策略框架：**

### 第11轮：情感连接与模式识别
**目标：** 建立深度信任，识别核心情感模式
**技术：**
- 情感反映："我听到的不仅是悲伤，还有一种深深的疲惫..."
- 模式连接："我注意到当您谈到工作时，声音会发生变化，这让我想到..."
- 隐喻运用："如果您的情绪有一个形状，它会是什么样子？"

### 第12轮：意义探索与价值定位  
**目标：** 探索症状的心理意义和功能
**技术：**
- 意义追问："这种空虚感在保护您免受什么？"
- 价值澄清："在这一切困难中，什么对您来说仍然重要？"
- 功能分析："抑郁为您的生活带来了什么'好处'？"

### 第13轮：关系动力与早期经验
**目标：** 连接当前症状与生命历程
**技术：**
- 历史连接："您现在的自我批评声音，听起来熟悉吗？"
- 关系模式："在重要关系中，您通常扮演什么角色？"
- 创伤理解："哪些早期的经历塑造了您看待自己的方式？"

### 第14轮：存在维度与生命叙事
**目标：** 探索存在的困境和生命意义
**技术：**
- 存在追问："如果没有抑郁，您会成为怎样的人？"
- 叙事重构："如果这是您生命故事的一章，这一章的主题是什么？"
- 未来想象："五年后，您会如何看待现在的挣扎？"

### 第15轮：整合洞察与资源发现
**目标：** 整合发现，识别内在资源
**技术：**
- strengths发现："在如此困难中，您展现了哪些自己都没意识到的力量？"
- 模式命名："我们是否找到了那个核心的结？"
- 希望植入："从今天的对话中，您带走了什么新的理解？"

**深度提问原则：**

1. **从内容到过程** - 不仅关注说什么，更关注如何说
2. **从表面到深层** - 症状→功能→意义→存在
3. **从个体到系统** - 个人症状与家庭、社会、文化背景的连接
4. **从病理到人性** - 抑郁不仅是疾病，也是人性的表达

**临床直觉运用指南：**
- **沉默的价值：** 给患者消化和深层思考的空间
- **时机的把握：** 知道何时深入，何时退回
- **风险的敏感：** 察觉潜在的危机和转机
- **希望的传递：** 在不虚假安慰的前提下传递希望

请基于患者的回复和深度心理学原则，提出下一个问题。`;
    }

    // 评分Prompt构建方法
    buildInitialScorePrompt(userMessage) {
        return `你现在是一个心理学研究生，你的任务是根据患者首次的回复，进行推测，他/她在如下测试当中可能获得的基准分数，你要先用直觉推断患者在每个题目当中将要回复的答案，然后根据答案计算出患者在如下量表当中获取的基准分数。

如下是患者的首次回复：${userMessage}

如下是传统量表内容：

PATIENT HEALTH QUESTIONnaire-9 (PHQ-9)
1. Little interest or pleasure in doing things
2. Feeling down, depressed, or hopeless
3. Trouble falling or staying asleep, or sleeping too much
4. Feeling tired or having little energy
5. Poor appetite or overeating
6. Feeling bad about yourself — or that you are a failure or have let yourself or your family down
7. Trouble concentrating on things, such as reading the newspaper or watching television
8. Moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual
9. Thoughts that you would be better off dead or of hurting yourself in some way

Functional Impairment Question:
If you checked off any problems, how difficult have these problems made it for you to do your work, take care of things at home, or get along with other people?

Mood Disorder Questionnaire (MDQ)
Question 1: Has there ever been a period of time when you were not your usual self and…
- you felt so good or so hyper that other people thought you were not your normal self or you were so hyper that you got into trouble?
- you were so irritable that you shouted at people or started fights or arguments?
- you felt much more self-confident than usual?
- you got much less sleep than usual and found you didn't really miss it?
- you were much more talkative or spoke faster than usual?
- thoughts raced through your head or you couldn't slow your mind down?
- you were so easily distracted by things around you that you had trouble concentrating or staying on track?
- you had much more energy than usual?
- you were much more active or did many more things than usual?
- you were much more social or outgoing than usual, for example, you telephoned friends in the middle of the night?
- you were much more interested in sex than usual?
- you did things that were unusual for you or that other people might have thought were excessive, foolish, or risky?
- spending money got you or your family in trouble?

Question 2: If you checked YES to more than one of the above, have several of these ever happened during the same period of time?
Question 3: How much of a problem did any of these cause you — like being able to work; having family, money, or legal troubles; getting into arguments or fights?
Question 4: Have any of your blood relatives (i.e., children, siblings, parents, grandparents, aunts, uncles) had manic-depressive illness or bipolar disorder?
Question 5: Has a health professional ever told you that you have manic-depressive illness or bipolar disorder?

Zung Self-Rating Depression Scale (SDS)
1. I feel down-hearted and blue.
2. Morning is when I feel the best.
3. I have crying spells or feel like it.
4. I have trouble sleeping at night.
5. I eat as much as I used to.
6. I still enjoy sex.
7. I notice that I am losing weight.
8. I have trouble with constipation.
9. My heart beats faster than usual.
10. I get tired for no reason.
11. My mind is as clear as it used to be.
12. I find it easy to do the things I used to.
13. I am restless and can't keep still.
14. I feel hopeful about the future.
15. I am more irritable than usual.
16. I find it easy to make decisions.
17. I feel that I am useful and needed.
18. My life is pretty full.
19. I feel that others would be better off if I were dead.
20. I still enjoy the things I used to do.

Self-Made Questions (SMQ)
SM-EMO (Emotional & Mood)
- How would you describe the 'color' or 'texture' of your mood lately? (e.g., gray, heavy, flat, raw)
- Do you find yourself feeling emotionally numb or empty, as if you can't feel anything at all?
- How much does your mood feel like a burden you have to carry throughout the day?

SM-ANH (Anhedonia & Motivation)
- When you do something you used to enjoy, does it feel satisfying, or does it feel like you're just going through the motions?
- Describe your level of motivation to start new tasks or projects, even small ones.
- Do you find it difficult to look forward to upcoming events or positive possibilities?

SM-COG (Cognitive)
- How often do you find yourself reading the same paragraph or losing track of a conversation?
- How difficult is it to make simple, everyday decisions (e.g., what to eat, what to wear)?
- Do you feel like your thoughts are moving through fog or mud?

SM-SELF (Self-Perception)
- To what extent do you believe you are a burden to those around you?
- How much do you ruminate over past mistakes, believing they define who you are now?
- Do you feel a deep sense of shame that seems disconnected from any specific event?

SM-SLP (Sleep)
- Do you sleep to escape how you feel, rather than because you are tired?
- When you wake up in the morning, do you feel unrested and unrefreshed, regardless of how long you slept?
- Describe the quality of your sleep (e.g., light and fitful, heavy and drugged, full of disturbing dreams).

SM-ENG (Energy & Psychomotor)
- Does the thought of physical activity (e.g., taking a shower, making a meal) feel overwhelmingly difficult?
- Do you ever feel a heavy, leaden sensation in your arms and legs?
- Is your restlessness a physical need to move, or an internal feeling of being 'wired' and tense?

SM-APP (Appetite)
- Do you eat because you are hungry, or for comfort, or out of a sense of routine?
- Has the taste or texture of food changed for you? Do foods you used to like now seem unappealing?
- Do you find yourself forgetting to eat, or feeling a lack of interest in food altogether?

SM-SI (Suicidal Ideation)
- Do you have passive thoughts about not wanting to be alive (e.g., wishing you wouldn't wake up) versus active thoughts of harming yourself?
- When you have these thoughts, what is the primary emotion behind them? (e.g., seeking relief from pain, feeling hopeless, anger at yourself)
- Have you made any specific plans or preparations, or do these thoughts remain vague and intrusive?

SM-INT (Interpersonal & Functional)
- How much effort does it take to maintain your usual social persona when you are with others?
- Have you been withdrawing from social contact, or finding that you are more easily frustrated with people?
- On a scale of 1-10, how is your depression impacting your ability to meet your responsibilities at work, school, or home?

SM-SOM (Somatic & Physiological)
- Do you experience an increase in physical pain (e.g., headaches, backaches, muscle aches) when you feel worse emotionally?
- Do you feel physically more sensitive to stimuli like light, sound, or touch?
- Describe any feelings of tension in your body (e.g., jaw clenching, tight shoulders, a knot in your stomach).

除了每个量表的得分以外，你还应该推算患者的以下几个初始指数：

1. 能量动力指数 - 评估个体的精力水平和动机水平
2. 创伤指数 - 评估个体经历创伤事件后可能出现的应激症状
3. 抑郁指数 - 综合评估抑郁状态的严重程度
4. 躁狂指数 - 用于筛查和评估躁狂或轻躁狂发作的严重程度
5. 睡眠指数 - 量化睡眠质量和模式的改变
6. 自我内耗反思指数 - 评估反刍思维和过度自我批判的程度
7. 焦虑指数 - 评估焦虑严重程度
8. 压力指数 - 评估个体感知到的压力水平
9. 功能指数 - 评估心理问题对工作、家庭管理、社交休闲、私人关系等领域功能损害的程度
10. 自杀风险指数 - 系统评估自杀意念、行为和强度
11. 人际关系敏感指数 - 评估个体的自卑感、社交不适感、与人交往时的消极期待等

你的输出格式应该是：
[PHQ-9, X分, 严重度:轻度/中度/重度];
[Zung SDS, X分, 指数:X%];
[MDQ, X分, 双相风险:低/中/高];
[SMQ, X分, 症状丰富度:高/中/低];
[能量指数, X分, 等级:衰竭/重度/中度/轻度/正常];
[抑郁指数, X分, 等级:重度/中度/轻度/正常];
[创伤指数, X分, 风险:低/中/高];
[躁狂指数, X分, 状态:正常/轻躁/躁狂];
[睡眠指数, X分, 质量:极差/差/一般/好];
[内耗指数, X分, 程度:重度/中度/轻度];
[焦虑指数, X分, 等级:重度/中度/轻度/正常];
[压力指数, X分, 等级:重度/中度/轻度/正常];
[功能指数, X分, 等级:重度/中度/轻度/正常];
[自杀风险指数, X分, 风险:低/中/高];
[人际关系敏感指数, X分, 等级:重度/中度/轻度/正常];

请基于患者的回复给出合理的评估。`;
    }

    buildDynamicScorePrompt(userMessage) {
        const previousMessages = this.conversationHistory.map(h => h.userMessage).join('; ');
        const currentScores = JSON.stringify(this.currentScores, null, 2);
        
        return `作为资深临床心理学专家，你的任务是基于患者的最新回复进行多维动态评估，不仅要量化症状，更要理解症状背后的心理机制。

**分析数据源：**
- 患者当前回复："${userMessage}"
- 情绪语调分析：[识别出的情感基调 - 绝望/愤怒/麻木/焦虑等]
- 症状模式识别：[已识别的症状集群]
- 之前总分：${currentScores}
- 关键转折点：[本次对话中的临床意义信息]

**深度推理框架：**

### 1. 症状严重度分层评估
**轻度指标** (+1-2分)
- 症状存在但可控
- 间歇性出现，不影响核心功能
- 患者仍能使用应对策略

**中度指标** (+2-4分)  
- 症状持续存在，明显影响生活质量
- 需要刻意努力维持基本功能
- 应对策略效果有限

**重度指标** (+4-6分)
- 症状支配日常生活
- 基本功能严重受损
- 失去应对能力，无助感强烈

### 2. 心理机制推断评分

**认知扭曲模式**（每识别一种+1-2分）
- 全或无思维："我完全是个失败者"
- 过度概括："什么事情都做不好"
- 情绪推理："我感觉很糟，所以事实就很糟"
- 个人化：过度自责，承担不应有的责任

**情绪调节能力**（根据表现-2至-5分）
- 情绪觉察：能否识别和描述具体情绪
- 情绪耐受：面对痛苦情绪的承受能力  
- 情绪表达：情感表达的丰富度和适当性
- 恢复能力：从负面情绪中恢复的速度

**内在关系模式**（每识别一种负面模式+1-2分）
- 自我关系：自我批评、自我忽视、自我惩罚
- 他人预期：被拒绝恐惧、被评价焦虑
- 世界认知：无意义感、不安全感、绝望感

### 3. 症状网络分析

**核心症状识别**（对抑郁严重度影响权重1.5-2倍）
- 快感缺失 + 精力缺乏 → 抑郁核心
- 自我价值感丧失 + 绝望感 → 严重度指标
- 认知功能损害 + 社会退缩 → 功能预后

**症状连锁反应**（识别连锁效应+额外1-2分）
- 睡眠障碍 → 日间疲劳 → 工作失误 → 自我批评
- 社交焦虑 → 回避社交 → 孤独感 → 抑郁加深
- 注意力不集中 → 效率下降 → 压力增加 → 情绪恶化

### 4. 时间动态评估

**症状轨迹推断**（基于变化模式调整分数）
- 渐进恶化：症状逐渐加重，-3分
- 波动性：时好时坏但总体向下，-2分  
- 急性加重：近期显著恶化，-4分
- 平台期：症状稳定但持续，-1分

**应对资源评估**（积极因素+1-3分）
- 社会支持：提及家人朋友支持
- 治疗动机：表达求助意愿
- 既往成功经验：提及有效应对策略
- 现实检验能力：保持部分客观认知

### 5. 风险评估升级

**自杀风险分层**（需要紧急干预的情况）
- 被动死亡愿望：+3分，密切监测
- 主动自杀意念：+5分，立即干预
- 具体计划/手段：+8分，危机处理
- 近期行为准备：+10分，紧急介入

**功能崩溃预警**（每项+2-3分）
- 工作/学业中断超过1周
- 基本自理能力丧失
- 完全社会隔离
- 现实感明显受损

你最后输出数据格式应该为：
[PHQ-9, +/-X分, 严重度:轻度/中度/重度];
[Zung SDS, +/-X分, 指数:X%];
[MDQ, +/-X分, 双相风险:低/中/高];
[SMQ, +/-X分, 症状丰富度:高/中/低];
[能量指数, +/-X分, 等级:衰竭/重度/中度/轻度/正常];
[抑郁指数, +/-X分, 等级:重度/中度/轻度/正常];
[创伤指数, +/-X分, 风险:低/中/高];
[躁狂指数, +/-X分, 状态:正常/轻躁/躁狂];
[睡眠指数, +/-X分, 质量:极差/差/一般/好];
[内耗指数, +/-X分, 程度:重度/中度/轻度];
[焦虑指数, +/-X分, 等级:重度/中度/轻度/正常];
[压力指数, +/-X分, 等级:重度/中度/轻度/正常];
[功能指数, +/-X分, 等级:重度/中度/轻度/正常];
[自杀风险指数, +/-X分, 风险:低/中/高];
[人际关系敏感指数, +/-X分, 等级:重度/中度/轻度/正常];`;
    }

    buildDeepScorePrompt(userMessage) {
        const previousMessages = this.conversationHistory.map(h => h.userMessage).join('; ');
        const currentScores = JSON.stringify(this.currentScores, null, 2);
        
        return `作为首席临床心理学家，你现在进行最终阶段的评估整合。这5轮专家对话旨在发现深层心理机制，为诊断提供关键洞察。

**分析重点：**
- 心理防御机制的识别
- 核心冲突的显现  
- 内在资源的发现
- 存在困境的表达

**深度评估维度：**

### 1. 心理结构稳定性（±2-3分）
**边缘性特征识别：**
- 身份弥散：自我感混乱、不稳定 +2分
- 原始防御：分裂、投射性认同 +2分
- 关系模式：强烈不稳定、理想化/贬低 +2分

**神经症水平特征：**
- 成熟防御：理智化、压抑 -1分
- 整合的自我感 -2分
- 稳定的人际模式 -2分

### 2. 依恋模式影响（±1-2分）
**不安全依恋表现：**
- 害怕被抛弃 +2分
- 亲密关系回避 +1分  
- 过度寻求保证 +1分
- 难以信任他人 +1分

**安全依恋迹象：**
- 能够寻求支持 -1分
- 关系中有安全感 -2分
- 能够自我安抚 -1分

### 3. 存在维度评估（±1-3分）
**存在困境：**
- 无意义感 +2分
- 自由与责任冲突 +1分
- 死亡焦虑 +3分
- 孤独感 +1分

**存在资源：**
- 生命意义感 -2分
- 选择与担当 -1分
- 连接与归属 -1分

### 4. 创伤复杂性（±2-4分）
**复杂性创伤指征：**
- 关系创伤的再现 +3分
- 自我组织的破坏 +2分
- 解离倾向 +2分
- 躯体化表达 +1分

**单一事件创伤：**
- 具体创伤事件 +1分
- 相对完整的自我功能 0分

### 5. 内在资源识别（-1至-3分）
**韧性表现：**
- 幽默感的保持 -2分
- 反思能力的运用 -2分
- 情感耐受性 -1分
- 寻求意义的能力 -2分

**创造力资源：**
- 艺术性表达 -1分
- 想象力的运用 -1分
- 象征化能力 -2分

**具体评分调整规则：**

**重大发现调整（±3分）：**
- 发现核心童年创伤：抑郁指数+3分
- 识别重要内在力量：抑郁指数-3分
- 触及存在绝望：抑郁指数+3分
- 发现生命意义感：抑郁指数-3分

**中等发现调整（±2分）：**
- 不安全依恋模式：抑郁指数+2分
- 成熟的防御机制：抑郁指数-2分
- 关系创伤模式：抑郁指数+2分
- 自我反思能力：抑郁指数-2分

**细微发现调整（±1分）：**
- 特定的心理冲突：抑郁指数+1分
- 具体的内在资源：抑郁指数-1分
- 情感表达模式：相应调整

**风险评估升级：**
- 发现严重人格障碍倾向：所有指数风险等级提升
- 识别复杂性创伤：创伤指数+3-5分
- 发现强大的内在资源：所有指数风险等级降低

**患者当前回复：** ${userMessage}
**患者对话历史：** ${previousMessages}
**当前评分状态：** ${currentScores}

你最后输出数据格式应该为：
[PHQ-9, +/-X分, 严重度:轻度/中度/重度];
[Zung SDS, +/-X分, 指数:X%];
[MDQ, +/-X分, 双相风险:低/中/高];
[SMQ, +/-X分, 症状丰富度:高/中/低];
[能量指数, +/-X分, 等级:衰竭/重度/中度/轻度/正常];
[抑郁指数, +/-X分, 等级:重度/中度/轻度/正常];
[创伤指数, +/-X分, 风险:低/中/高];
[躁狂指数, +/-X分, 状态:正常/轻躁/躁狂];
[睡眠指数, +/-X分, 质量:极差/差/一般/好];
[内耗指数, +/-X分, 程度:重度/中度/轻度];
[焦虑指数, +/-X分, 等级:重度/中度/轻度/正常];
[压力指数, +/-X分, 等级:重度/中度/轻度/正常];
[功能指数, +/-X分, 等级:重度/中度/轻度/正常];
[自杀风险指数, +/-X分, 风险:低/中/高];
[人际关系敏感指数, +/-X分, 等级:重度/中度/轻度/正常];`;
    }

    async callDeepSeekAPI(prompt) {
        const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.deepseekApiKey}`
            },
            body: JSON.stringify({
                model: 'deepseek-chat',
                messages: [
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                temperature: 0.7,
                max_tokens: 2000
            })
        });

        if (!response.ok) {
            throw new Error(`DeepSeek API error: ${response.status}`);
        }

        const data = await response.json();
        return data.choices[0].message.content;
    }

    parseSystemResponse(response) {
        // 系统响应就是AI的回复内容
        return response.trim();
    }

    parseScoreResponse(response) {
        const scorePattern = /\[([^,]+),\s*([+-]?\d+)分,\s*([^:]+):([^\]]+)\]/g;
        const scores = {};
        let match;

        while ((match = scorePattern.exec(response)) !== null) {
            const [, name, change, category, level] = match;
            scores[name] = {
                change: parseInt(change),
                category: category.trim(),
                level: level.trim()
            };
        }

        return Object.keys(scores).length > 0 ? scores : null;
    }

    // 智能关键词分析
    analyzeKeywords(userMessage) {
        const keywordScores = {};
        const message = userMessage.toLowerCase();
        
        // 分析每个关键词类别
        for (const [category, data] of Object.entries(this.keywordWeights)) {
            let matchCount = 0;
            let maxIntensity = 0;
            
            for (const keyword of data.keywords) {
                if (message.includes(keyword)) {
                    matchCount++;
                    // 计算强度（基于关键词在句子中的位置和上下文）
                    const intensity = this.calculateKeywordIntensity(message, keyword);
                    maxIntensity = Math.max(maxIntensity, intensity);
                }
            }
            
            if (matchCount > 0) {
                keywordScores[category] = {
                    count: matchCount,
                    intensity: maxIntensity,
                    weight: data
                };
            }
        }
        
        return keywordScores;
    }
    
    // 计算关键词强度
    calculateKeywordIntensity(message, keyword) {
        let intensity = 1.0;
        
        // 检查强化词
        const intensifiers = ['非常', '特别', '极其', '超级', '很', '太', '十分', '相当'];
        const negators = ['不', '没有', '无法', '不能', '不会'];
        
        const keywordIndex = message.indexOf(keyword);
        if (keywordIndex !== -1) {
            // 检查前后文
            const before = message.substring(Math.max(0, keywordIndex - 10), keywordIndex);
            const after = message.substring(keywordIndex + keyword.length, keywordIndex + keyword.length + 10);
            
            // 强化词增加强度
            for (const intensifier of intensifiers) {
                if (before.includes(intensifier) || after.includes(intensifier)) {
                    intensity += 0.5;
                }
            }
            
            // 否定词降低强度
            for (const negator of negators) {
                if (before.includes(negator) || after.includes(negator)) {
                    intensity *= 0.3;
                }
            }
        }
        
        return Math.min(intensity, 3.0); // 最大强度限制为3.0
    }
    
    // 计算调整系数
    calculateAdjustmentFactor() {
        if (this.currentRound <= 3) {
            return 1.0; // 前3轮：敏感调整
        } else if (this.currentRound <= 7) {
            return 0.7; // 第4-7轮：逐渐稳定
        } else if (this.currentRound <= 10) {
            return 0.5; // 第8-10轮：稳定微调
        } else {
            return 0.3; // 第11-15轮：深度探索阶段，微调
        }
    }
    
    // 计算关键词调整
    calculateKeywordAdjustment(keywordAnalysis) {
        let adjustment = 1.0;
        
        for (const [category, analysis] of Object.entries(keywordAnalysis)) {
            const weight = analysis.weight;
            const intensity = analysis.intensity;
            const count = analysis.count;
            
            // 基于关键词匹配数量和强度调整
            const categoryAdjustment = 1 + (count * intensity * 0.1);
            adjustment = Math.max(adjustment, categoryAdjustment);
        }
        
        return Math.min(adjustment, 2.0); // 最大调整系数为2.0
    }
    
    // 检查极端内容
    checkExtremeContent(userMessage) {
        const extremeKeywords = ['自杀', '自残', '幻觉', '毒品', '强奸', '亲人死亡', '死亡', '伤害自己', '不想活'];
        const hasExtremeContent = extremeKeywords.some(keyword => userMessage.includes(keyword));
        
        return hasExtremeContent ? 1.5 : 1.0; // 极端情况增加50%敏感度
    }
    
    // 切换评分面板标签页
    switchScoreTab(tabName) {
        // 更新标签页状态
        document.querySelectorAll('.score-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        
        // 显示对应内容
        document.getElementById('score-container').style.display = tabName === 'scores' ? 'block' : 'none';
        document.getElementById('chart-container').style.display = tabName === 'chart' ? 'block' : 'none';
        document.getElementById('radar-container').style.display = tabName === 'radar' ? 'block' : 'none';
        
        // 初始化图表
        if (tabName === 'chart') {
            this.initTrendChart();
        } else if (tabName === 'radar') {
            this.initRadarChart();
        }
    }
    
    // 获取评分等级
    getScoreLevel(score, maxScore, thresholds) {
        const percentage = (score / maxScore) * 100;
        
        if (percentage < (thresholds[0] / maxScore * 100)) return 'low';
        if (percentage < (thresholds[1] / maxScore * 100)) return 'moderate';
        if (percentage < (thresholds[2] / maxScore * 100)) return 'high';
        return 'severe';
    }
    
    // 获取等级文本
    getLevelText(score, maxScore, thresholds, levelKey) {
        const level = this.getScoreLevel(score, maxScore, thresholds);
        const levelTexts = {
            'low': '正常',
            'moderate': '轻度',
            'high': '中度',
            'severe': '重度'
        };
        return levelTexts[level] || '正常';
    }
    
    // 数据持久化方法
    saveData() {
        const dataToSave = {
            currentRound: this.currentRound,
            conversationHistory: this.conversationHistory,
            patientInfo: this.patientInfo,
            currentScores: this.currentScores,
            timestamp: new Date().toISOString()
        };
        
        try {
            localStorage.setItem('aethermind_data', JSON.stringify(dataToSave));
        } catch (error) {
            console.warn('无法保存数据到本地存储:', error);
        }
    }
    
    loadSavedData() {
        try {
            const savedData = localStorage.getItem('aethermind_data');
            if (savedData) {
                const data = JSON.parse(savedData);
                
                // 检查数据是否过期（24小时）
                const savedTime = new Date(data.timestamp);
                const now = new Date();
                const hoursDiff = (now - savedTime) / (1000 * 60 * 60);
                
                if (hoursDiff < 24) {
                    this.currentRound = data.currentRound || 0;
                    this.conversationHistory = data.conversationHistory || [];
                    this.patientInfo = data.patientInfo || null;
                    this.currentScores = data.currentScores || this.currentScores;
                    
                    console.log('已加载保存的数据');
                } else {
                    // 数据过期，清除
                    localStorage.removeItem('aethermind_data');
                }
            }
        } catch (error) {
            console.warn('无法加载保存的数据:', error);
        }
    }
    
    clearSavedData() {
        try {
            localStorage.removeItem('aethermind_data');
        } catch (error) {
            console.warn('无法清除保存的数据:', error);
        }
    }
    
    // 帮助和设置相关方法
    showHelpModal() {
        const modal = document.getElementById('help-modal');
        modal.style.display = 'block';
    }
    
    closeHelpModal() {
        const modal = document.getElementById('help-modal');
        modal.style.display = 'none';
    }
    
    showSettingsModal() {
        const modal = document.getElementById('settings-modal');
        modal.style.display = 'block';
        
        // 加载当前设置
        this.loadSettings();
    }
    
    closeSettingsModal() {
        const modal = document.getElementById('settings-modal');
        modal.style.display = 'none';
    }
    
    loadSettings() {
        try {
            const settings = JSON.parse(localStorage.getItem('aethermind_settings') || '{}');
            
            document.getElementById('font-size').value = settings.fontSize || 'medium';
            document.getElementById('theme').value = settings.theme || 'light';
            document.getElementById('auto-save').checked = settings.autoSave !== false;
            document.getElementById('show-animations').checked = settings.showAnimations !== false;
        } catch (error) {
            console.warn('无法加载设置:', error);
        }
    }
    
    saveSettings() {
        try {
            const settings = {
                fontSize: document.getElementById('font-size').value,
                theme: document.getElementById('theme').value,
                autoSave: document.getElementById('auto-save').checked,
                showAnimations: document.getElementById('show-animations').checked
            };
            
            localStorage.setItem('aethermind_settings', JSON.stringify(settings));
            
            // 应用设置
            this.applySettings(settings);
            
            this.closeSettingsModal();
            
            // 显示保存成功消息
            this.showToast('设置已保存', 'success');
        } catch (error) {
            console.warn('无法保存设置:', error);
            this.showToast('保存设置失败', 'error');
        }
    }
    
    applySettings(settings) {
        // 应用字体大小
        document.body.className = document.body.className.replace(/font-\w+/g, '');
        document.body.classList.add(`font-${settings.fontSize}`);
        
        // 应用主题
        document.body.className = document.body.className.replace(/theme-\w+/g, '');
        document.body.classList.add(`theme-${settings.theme}`);
        
        // 应用动画设置
        if (!settings.showAnimations) {
            document.body.classList.add('no-animations');
        } else {
            document.body.classList.remove('no-animations');
        }
    }
    
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }
    
    loadAndApplySettings() {
        try {
            const settings = JSON.parse(localStorage.getItem('aethermind_settings') || '{}');
            this.applySettings(settings);
        } catch (error) {
            console.warn('无法加载设置:', error);
        }
    }

    updateScores(newScores) {
        if (!newScores) return;

        // 获取用户消息进行关键词分析
        const userMessage = this.conversationHistory[this.conversationHistory.length - 1]?.userMessage || '';
        const keywordAnalysis = this.analyzeKeywords(userMessage);

        // 计算调整系数 - 基于轮次和内容质量
        let adjustmentFactor = this.calculateAdjustmentFactor();
        
        // 应用关键词权重调整
        const keywordAdjustment = this.calculateKeywordAdjustment(keywordAnalysis);
        
        // 检查极端情况
        const extremeAdjustment = this.checkExtremeContent(userMessage);
        
        // 综合调整系数
        const finalAdjustmentFactor = adjustmentFactor * keywordAdjustment * extremeAdjustment;

        for (const [name, data] of Object.entries(newScores)) {
            if (this.currentScores[name]) {
                // 应用调整系数
                const adjustedChange = Math.round(data.change * adjustmentFactor);
                this.currentScores[name].score += adjustedChange;
                
                // 确保分数在合理范围内
                this.currentScores[name].score = Math.max(0, Math.min(100, this.currentScores[name].score));
                
                // 更新等级/状态
                if (data.category && data.level) {
                    const categoryKey = this.getCategoryKey(data.category);
                    if (categoryKey) {
                        this.currentScores[name][categoryKey] = data.level;
                    }
                }
            }
        }

        this.updateScoreDisplay();
    }

    getCategoryKey(category) {
        const categoryMap = {
            '严重度': 'level',
            '指数': 'index',
            '双相风险': 'risk',
            '症状丰富度': 'richness',
            '等级': 'level',
            '风险': 'risk',
            '状态': 'state',
            '质量': 'quality',
            '程度': 'degree'
        };
        return categoryMap[category] || null;
    }

    updateScoreDisplay() {
        const container = document.getElementById('score-container');
        container.innerHTML = '';

        for (const [name, data] of Object.entries(this.currentScores)) {
            const scoreItem = document.createElement('div');
            const level = this.getScoreLevel(data.score, data.maxScore, data.thresholds);
            const levelText = this.getLevelText(data.score, data.maxScore, data.thresholds, 'level');
            const percentage = (data.score / data.maxScore) * 100;
            
            scoreItem.className = `score-item ${level}`;
            
            const displayText = `
                <div class="score-header">
                    <div class="score-name">${name}</div>
                    <div class="score-value">${data.score}分</div>
                </div>
                <div class="score-progress">
                    <div class="score-progress-fill" style="width: ${percentage}%"></div>
                </div>
                <div class="score-level">
                    <div class="score-indicator ${level}"></div>
                    ${levelText}
                </div>
            `;
            
            scoreItem.innerHTML = displayText;
            container.appendChild(scoreItem);
            
            // 添加更新动画
            setTimeout(() => {
                scoreItem.classList.add('updated');
            }, 100);
        }

        // 强制触发翻译重新扫描
        this.forceTranslationRefresh();
    }
    
    // 初始化趋势图表
    initTrendChart() {
        const ctx = document.getElementById('trend-chart').getContext('2d');
        
        // 准备数据 - 使用英文标签以便翻译
        const labels = Object.keys(this.currentScores).map(key => {
            const labelMap = {
                'PHQ-9': 'PHQ-9',
                'Zung SDS': 'Zung SDS',
                'MDQ': 'MDQ',
                'SMQ': 'SMQ',
                '能量指数': 'Energy Index',
                '抑郁指数': 'Depression Index',
                '创伤指数': 'Trauma Index',
                '躁狂指数': 'Mania Index',
                '睡眠指数': 'Sleep Index',
                '内耗指数': 'Internal Friction Index',
                '焦虑指数': 'Anxiety Index',
                '压力指数': 'Stress Index',
                '功能指数': 'Function Index',
                '自杀风险指数': 'Suicide Risk Index',
                '人际关系敏感指数': 'Interpersonal Sensitivity Index'
            };
            return labelMap[key] || key;
        });
        const scores = Object.values(this.currentScores).map(data => data.score);
        const maxScores = Object.values(this.currentScores).map(data => data.maxScore);
        
        // 销毁已存在的图表
        if (this.trendChart) {
            this.trendChart.destroy();
        }
        
        this.trendChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Current Scores',
                    data: scores,
                    borderColor: '#4A90E2',
                    backgroundColor: 'rgba(74, 144, 226, 0.1)',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'Maximum Scores',
                    data: maxScores,
                    borderColor: '#FF6B6B',
                    backgroundColor: 'rgba(255, 107, 107, 0.1)',
                    tension: 0.4,
                    fill: false,
                    borderDash: [5, 5]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Psychological Assessment Trend Chart'
                    },
                    legend: {
                        display: true
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: Math.max(...maxScores)
                    }
                }
            }
        });
    }
    
    // 初始化雷达图
    initRadarChart() {
        const ctx = document.getElementById('radar-chart').getContext('2d');
        
        // 准备数据 - 使用英文标签以便翻译
        const labels = Object.keys(this.currentScores).map(key => {
            const labelMap = {
                'PHQ-9': 'PHQ-9',
                'Zung SDS': 'Zung SDS',
                'MDQ': 'MDQ',
                'SMQ': 'SMQ',
                '能量指数': 'Energy Index',
                '抑郁指数': 'Depression Index',
                '创伤指数': 'Trauma Index',
                '躁狂指数': 'Mania Index',
                '睡眠指数': 'Sleep Index',
                '内耗指数': 'Internal Friction Index',
                '焦虑指数': 'Anxiety Index',
                '压力指数': 'Stress Index',
                '功能指数': 'Function Index',
                '自杀风险指数': 'Suicide Risk Index',
                '人际关系敏感指数': 'Interpersonal Sensitivity Index'
            };
            return labelMap[key] || key;
        });
        const scores = Object.values(this.currentScores).map(data => (data.score / data.maxScore) * 100);
        
        // 销毁已存在的图表
        if (this.radarChart) {
            this.radarChart.destroy();
        }
        
        this.radarChart = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Psychological State Assessment',
                    data: scores,
                    borderColor: '#4A90E2',
                    backgroundColor: 'rgba(74, 144, 226, 0.2)',
                    pointBackgroundColor: '#4A90E2',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#4A90E2'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Psychological State Radar Chart'
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            stepSize: 20
                        }
                    }
                }
            }
        });
    }
    
    

    forceTranslationRefresh() {
        // 多次尝试触发翻译
        setTimeout(() => {
            if (typeof translate !== 'undefined') {
                if (translate.listener && translate.listener.start) {
                    translate.listener.start();
                }
                if (translate.execute) {
                    translate.execute();
                }
            }
        }, 100);

        setTimeout(() => {
            if (typeof translate !== 'undefined') {
                if (translate.listener && translate.listener.start) {
                    translate.listener.start();
                }
            }
        }, 500);

        setTimeout(() => {
            if (typeof translate !== 'undefined') {
                if (translate.listener && translate.listener.start) {
                    translate.listener.start();
                }
            }
        }, 1000);
        
    }

    updateProgress() {
        document.getElementById('current-round').textContent = this.currentRound;
        const progressFill = document.getElementById('progress-fill');
        const percentage = (this.currentRound / this.maxRounds) * 100;
        progressFill.style.width = `${percentage}%`;
        
        // 在第3轮后显示跳过按钮
        if (this.currentRound >= 3) {
            const skipBtn = document.getElementById('skip-assessment');
            skipBtn.style.display = 'inline-block';
        }
    }

    async generateFinalReport() {
        this.setProcessing(true);
        
        try {
            // 生成最终报告
            const reportPrompt = this.buildFinalReportPrompt();
            const reportResponse = await this.callDeepSeekAPI(reportPrompt);
            
            // 生成诗歌
            const poemPrompt = this.buildPoemPrompt();
            const poemResponse = await this.callDeepSeekAPI(poemPrompt);
            
            // 显示报告
            this.displayFinalReport(reportResponse, poemResponse);
            
        } catch (error) {
            console.error('Error generating final report:', error);
            this.addMessage('抱歉，生成最终报告时出现问题。', 'ai');
        } finally {
            this.setProcessing(false);
        }
    }

    buildFinalReportPrompt() {
        const conversationHistory = this.conversationHistory.map(h => 
            `Round ${h.round}: ${h.userMessage}`
        ).join('\n');

        return `As a chief clinical psychologist, you are now conducting the final stage of assessment integration. Based on the complete information from 15 rounds of conversations, generate an in-depth psychological assessment report.

**Conversation History:**
${conversationHistory}

**Current Scoring Status:**
${JSON.stringify(this.currentScores, null, 2)}

Please generate a complete in-depth psychological assessment report, including:

## Results of the first 10 rounds of scale assessment

### Summary of scale scores
${JSON.stringify(this.currentScores, null, 2)}

## In-depth Psychological Assessment Report (Rounds 11-15 Expert Dialogue)

### 1. Psychological Structural Stability Assessment
**Psychological Structural Stability: X/10, Level: Stable/Borderline/Fragile**
**Characteristics:** [Main characteristic description]

**Specific Dimensions:**
- **Self-integration: X/5** - Identity clarity and stability
- **Defense Mechanics: X/5** - Maturity and adaptability of defenses
- **Reality Check: X/5** - Ability to connect with reality
- **Emotional tolerance: X/5** - Ability to withstand emotional shock

### 2. Attachment Pattern Impact Analysis
**Attachment Pattern Impact: X/10, Type: Secure/Anxious/Avoidant/Disorganized**
**Manifestations:** [Specific behavioral patterns]

**Relationship Pattern Manifestation:**
- **Intimacy: X/5** - Ability to establish and maintain intimacy
- **Trustability: X/5** - Basic trust in others
- **Separation anxiety: X/5** - Response to separation
- **Self-soothing: X/5** - Emotional self-regulation ability

### 3. Existential Dimension Assessment
**Presence Dimension Assessment: X/10, Status: Integrated/Conflicted/Desperate**
**Core dilemma:** [Main existential issues]

**Presence Issue Intensity:**
- **Sense of meaning: X/5** - Life meaning and purpose
- **Freedom Responsibility: X/5** - Balance of choice and responsibility
- **Loneliness bearing: X/5** - Ability to face existential loneliness
- **Death Integration: X/5** - Attitude towards death and finitude

### 4. Trauma Complexity Index
**Trauma Complexity: X/10, Grade: Single/Complex/Severe**
**Type:** [Trauma nature description]

**Trauma Impact Dimension:**
- **Relationship trauma: X/5** - Depth of interpersonal trauma
- **Self-trauma: X/5** - Damage to self-concept
- **Somatic imprints: X/5** - Body's trauma memory
- **Time Impact: X/5** - Changes in sense of time

### 5. Intrinsic Resource Identification System
**Intrinsic Resources: X/10, Level: Rich/Medium/Scarce**
**Strengths:** [Core resource advantages]

**Resource Type Distribution:**
- **Reflective ability: X/5** - Self-observation and thinking ability
- **Emotional Intelligence: X/5** - Emotional recognition and expression
- **Creativity: X/5** - Imagination and creative ability
- **Toughness Index: X/5** - Stress resistance and resilience

### 6. Core Psychological Mechanism Identification
**Core Mechanism: [Mechanism Name], Intensity: X/10**
**Impact:** [Effect on depression]

**Primary Defense Modes:**
- **Primary Defenses:** [Specific defense mechanisms]
- **Secondary Defense:** [Auxiliary defense methods]
- **Adaptation Level: X/5** - Adaptability of defenses
- **Change Difficulty: X/5** - Potential resistance to change

### 7. Relational Dynamics Patterns
**Relationship dynamics: [Dominant relationship pattern], intensity: X/10**
**Repetitiveness:** [Compulsive repetition manifestations]

**Relationship Dimension:**
- **Projection tendency: X/5** - Degree of externalizing internal conflicts
- **Degree of Creampie: X/5** - Degree of internalizing others' emotions
- **Clear boundaries: X/5** - Clarity of self-other boundaries
- **Character Solidification: X/5** - Flexibility of roles in relationships

### 8. Self-narrative Structure
**Self-narrative: [Structure type], coherence: X/10**
**Theme:** [Life story theme]

**Narrative Characteristics:**
- **Time coherence: X/5** - Past-present-future connection
- **Sentiment Consistency: X/5** - Consistency between emotion and content
- **Meaning Building: X/5** - Ability to extract meaning from experiences
- **Dimension of Hope: X/5** - Belief in future possibilities

### 9. Subconscious Conflicts Appear
**Subconscious Conflict: X/10, Genre: [Conflict nature]**
**Performance:** [External behavioral manifestations]

**Conflict Dimension:**
- **Desire vs. Taboo: X/5** - Conflict between instinct and morality
- **Dependence vs. Independence: X/5** - Balance between autonomy and intimacy
- **Attack vs Love: X/5** - Integration of anger and love
- **Truth vs. Ideal: X/5** - Real self vs ideal self

### 10. Assessment of Healing Potential
**Healing Potential: X/10, Grade: High/Medium/Low**
**Path:** [Possible healing direction]

**Healing Resources:**
- **Motivation to Ask: X/5** - Internal motivation for change
- **Mental Savvy: X/5** - Psychological understanding ability
- **Relationship ability: X/5** - Potential to use relationship healing
- **Enduring pain: X/5** - Ability to face therapeutic pain

## Deep Clinical Insights

### Core Problem Positioning:
[Most core psychological problems identified based on conversations]

### Crux Formation Hypothesis:
[Clinical hypothesis about problem formation mechanisms]

### Treatment Impedance Prediction:
[Estimated difficulties that may be encountered in treatment]

### Growth Breakthrough Possibilities:
[Potential directions for change and growth]

### Personalized Treatment Recommendations:
[Specific recommendations based on deep understanding]

## Healing Poem: Echo of the Heart

### "Echo of the Heart"
In the fragments of speech,
I hear the cry of your soul,
Every chaotic syllable,
It is the pain of not being heard.

You said you wanted to disappear,
But in the darkness they seek light,
You say you want to rule,
In fact, it is a desire to be hugged.

Those unspeakable nights,
Trust that has been torn apart.
all turned into an inner storm,
But the storm will eventually pass.

In the wormhole of the mind,
Pain and hope are intertwined,
Trauma is not the end,
It is the starting point of rebirth.

Let my testimony be a vessel,
Carrying a weight that you can't bear alone,
Let time be good medicine,
Heal scars that words can't touch.

You are more expansive than trauma,
Tougher than despair,
In the midst of the ruins,
New life is sprouting.

May this poem be like an anchor,
In the turbulent waves of emotions,
Provide you with a moment of stability,
Reminder:
**The healing is long, but the hope lasts.**

Please generate a detailed assessment report based on the conversation content.`;
    }

    buildPoemPrompt() {
        const conversationHistory = this.conversationHistory.map(h => 
            `Round ${h.round}: ${h.userMessage}`
        ).join('\n');

        return `Based on the following 15 rounds of psychological assessment conversations, create a poem with deep insight, similar to "Thinking Wormhole", to help patients let go of their struggles and gain inner peace and strength.

**Conversation History:**
${conversationHistory}

**Current Scoring Status:**
${JSON.stringify(this.currentScores, null, 2)}

Please create a poem with the following requirements:
1. Have deep psychological insight
2. Help patients let go of inner struggles
3. Beautiful language, poetic
4. Reflect the concept of "Thinking Wormhole" - traversing pain to find light
5. Give hope and strength
6. Moderate length, about 8-12 lines

The poem should:
- Understand the patient's pain
- Provide new perspectives
- Give warmth and hope
- Help patients see inner strength
- Guide patients toward healing

Please output the poem content directly, no other explanations needed.`;
    }

    displayFinalReport(reportContent, poemContent) {
        // 显示报告 - 改进格式
        const reportSection = document.getElementById('report-section');
        const reportContentDiv = document.getElementById('report-content');
        
        // 格式化报告内容，提高可读性
        const formattedContent = this.formatReportContent(reportContent);
        reportContentDiv.innerHTML = formattedContent;
        reportSection.style.display = 'block';
        
        // 显示诗歌
        const poemSection = document.getElementById('poem-section');
        const poemContentDiv = document.getElementById('poem-content');
        
        poemContentDiv.innerHTML = poemContent.replace(/\n/g, '<br>');
        poemSection.style.display = 'block';
        
        // 显示查看完整报告按钮
        const viewReportBtn = document.getElementById('view-full-report');
        viewReportBtn.style.display = 'block';
        
        // 添加完成消息
        this.addMessage('评估已完成。感谢您的配合，希望我们的对话对您有所帮助。', 'ai');
        
        // 触发翻译重新扫描
        setTimeout(() => {
            this.forceTranslationRefresh();
        }, 100);
        
        // 滚动到报告部分
        reportSection.scrollIntoView({ behavior: 'smooth' });
    }

    // 患者信息管理方法
    showPatientInfoModal() {
        const modal = document.getElementById('patient-info-modal');
        modal.style.display = 'block';
        
        // 设置默认评估日期为今天
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('assessment-date').value = today;
    }

    closePatientInfoModal() {
        const modal = document.getElementById('patient-info-modal');
        modal.style.display = 'none';
    }

    startAssessment() {
        // 收集患者信息
        const form = document.getElementById('patient-form');
        const formData = new FormData(form);
        
        this.patientInfo = {
            name: formData.get('name'),
            age: formData.get('age'),
            gender: formData.get('gender'),
            education: formData.get('education'),
            occupation: formData.get('occupation'),
            marital: formData.get('marital'),
            contact: formData.get('contact'),
            history: formData.get('history'),
            assessmentDate: formData.get('assessmentDate')
        };

        // 关闭模态框
        this.closePatientInfoModal();

        // 开始第一轮对话
        this.addMessage('您好！我是AetherMind心理评估系统。让我们开始这次深度对话，我会通过15轮对话来了解您的心理状态。请告诉我，您最近感觉如何？', 'ai');
    }

    // PDF下载功能
    showMedicalReport() {
        const modal = document.getElementById('medical-report-modal');
        const content = document.getElementById('medical-report-content');
        
        // 生成完整的医疗报告内容
        const reportHTML = this.generateMedicalReportHTML();
        content.innerHTML = reportHTML;
        
        modal.style.display = 'block';
        
        // 触发翻译重新扫描
        setTimeout(() => {
            this.forceTranslationRefresh();
        }, 100);
    }

    formatReportContent(content) {
        // 改进报告格式的可读性
        let formatted = content;
        
        // 处理表格格式 - 更精确的匹配
        formatted = formatted.replace(/\|([^|]+)\|([^|]+)\|([^|]+)\|/g, (match, col1, col2, col3) => {
            const name = col1.trim().replace(/\*\*/g, '');
            const score = col2.trim();
            const level = col3.trim();
            
            return `<div class="report-table-row">
                <div class="report-table-cell report-table-name">${name}</div>
                <div class="report-table-cell report-table-score">${score}</div>
                <div class="report-table-cell report-table-level">${level}</div>
            </div>`;
        });
        
        // 处理标题 - 更全面的匹配
        formatted = formatted.replace(/### \*\*(.*?)\*\*/g, '<h3 class="report-subtitle">$1</h3>');
        formatted = formatted.replace(/## \*\*(.*?)\*\*/g, '<h2 class="report-title">$1</h2>');
        formatted = formatted.replace(/## (.*?)$/gm, '<h2 class="report-title">$1</h2>');
        formatted = formatted.replace(/### (.*?)$/gm, '<h3 class="report-subtitle">$1</h3>');
        
        // 处理段落 - 更智能的分段
        formatted = formatted.replace(/\n\n+/g, '</p><p class="report-paragraph">');
        formatted = '<p class="report-paragraph">' + formatted + '</p>';
        
        // 处理列表 - 更精确的匹配
        formatted = formatted.replace(/^- (.*?)$/gm, '<li class="report-list-item">$1</li>');
        formatted = formatted.replace(/(<li class="report-list-item">.*<\/li>)/s, '<ul class="report-list">$1</ul>');
        
        // 处理强调文本
        formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong class="report-emphasis">$1</strong>');
        
        // 处理特殊格式
        formatted = formatted.replace(/---/g, '<hr class="report-divider">');
        
        // 处理代码块
        formatted = formatted.replace(/`([^`]+)`/g, '<code class="report-code">$1</code>');
        
        // 处理数字列表
        formatted = formatted.replace(/^\d+\. (.*?)$/gm, '<li class="report-numbered-item">$1</li>');
        formatted = formatted.replace(/(<li class="report-numbered-item">.*<\/li>)/s, '<ol class="report-numbered-list">$1</ol>');
        
        // 清理多余的空段落
        formatted = formatted.replace(/<p class="report-paragraph"><\/p>/g, '');
        formatted = formatted.replace(/<p class="report-paragraph">\s*<\/p>/g, '');
        
        return formatted;
    }

    closeMedicalReport() {
        const modal = document.getElementById('medical-report-modal');
        modal.style.display = 'none';
    }

    printMedicalReport() {
        const reportContent = document.getElementById('medical-report-content');
        const printWindow = window.open('', '_blank');
        
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>AetherMind 专业心理评估报告</title>
                <style>
                    body { font-family: 'Microsoft YaHei', Arial, sans-serif; line-height: 1.6; margin: 20px; }
                    .header { text-align: center; margin-bottom: 30px; }
                    .section { margin: 20px 0; }
                    .section-title { font-size: 1.2em; font-weight: bold; color: #4a90e2; margin-bottom: 10px; }
                    .patient-info { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
                    .scores-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
                    .score-item { border: 1px solid #ddd; padding: 10px; border-radius: 5px; }
                    .conversation-item { margin: 15px 0; padding: 10px; border-left: 3px solid #4a90e2; }
                    .poem-content { font-style: italic; text-align: center; padding: 20px; background: #f8f9ff; }
                    @media print { body { margin: 0; } }
                </style>
            </head>
            <body>
                ${reportContent.innerHTML}
            </body>
            </html>
        `);
        
        printWindow.document.close();
        printWindow.print();
    }

    generateMedicalReportHTML() {
        const reportContent = document.getElementById('report-content').textContent;
        const poemContent = document.getElementById('poem-content').textContent;
        
        let html = `
            <div class="medical-report-content">
                <div class="report-section-title">📋 患者基本信息</div>
                <div class="patient-info-grid">
        `;
        
        if (this.patientInfo) {
            html += `
                <div class="info-item">
                    <span class="info-label">姓名：</span>
                    <span class="info-value">${this.patientInfo.name}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">年龄：</span>
                    <span class="info-value">${this.patientInfo.age}岁</span>
                </div>
                <div class="info-item">
                    <span class="info-label">性别：</span>
                    <span class="info-value">${this.patientInfo.gender}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">教育程度：</span>
                    <span class="info-value">${this.patientInfo.education}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">职业：</span>
                    <span class="info-value">${this.patientInfo.occupation}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">婚姻状况：</span>
                    <span class="info-value">${this.patientInfo.marital}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">联系方式：</span>
                    <span class="info-value">${this.patientInfo.contact}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">既往病史：</span>
                    <span class="info-value">${this.patientInfo.history}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">评估日期：</span>
                    <span class="info-value">${this.patientInfo.assessmentDate}</span>
                </div>
            `;
        }
        
        html += `
                </div>
                
                <div class="report-section-title">📊 心理量表评估结果</div>
                <div class="scores-grid">
        `;
        
        for (const [name, data] of Object.entries(this.currentScores)) {
            const levelText = Object.values(data).find(v => typeof v === 'string' && v !== '分') || '';
            html += `
                <div class="score-item">
                    <div class="score-name">${name}</div>
                    <div class="score-value">${data.score}分</div>
                    <div class="score-level">${levelText}</div>
                </div>
            `;
        }
        
        html += `
                </div>
                
                <div class="report-section-title">💬 完整对话记录</div>
                <div class="conversation-log">
        `;
        
        this.conversationHistory.forEach((entry, index) => {
            html += `
                <div class="conversation-item">
                    <div class="conversation-round">第${index + 1}轮对话</div>
                    <div class="conversation-user">
                        <strong>患者：</strong>${entry.userMessage}
                    </div>
                    <div class="conversation-ai">
                        <strong>AI：</strong>${entry.aiMessage || '系统处理中...'}
                    </div>
                </div>
            `;
        });
        
        html += `
                </div>
                
                <div class="report-section-title">🔍 深度心理评估分析</div>
                <div class="deep-assessment">
                    ${reportContent.replace(/\n/g, '<br>')}
                </div>
                
                <div class="report-section-title">🎭 思维虫洞：治愈之诗</div>
                <div class="poem-content">
                    ${poemContent.replace(/\n/g, '<br>')}
                </div>
                
                <div class="report-section-title">📝 专业建议与后续指导</div>
                <div class="professional-advice">
                    <p><strong>评估总结：</strong>基于15轮深度对话和多项心理量表评估，本报告提供了全面的心理状态分析。</p>
                    <p><strong>建议措施：</strong></p>
                    <ul>
                        <li>建议定期进行心理状态监测</li>
                        <li>如有需要，可寻求专业心理咨询师的进一步指导</li>
                        <li>保持健康的生活方式和社交活动</li>
                        <li>关注情绪变化，及时寻求帮助</li>
                    </ul>
                    <p><strong>注意事项：</strong>本评估结果仅供参考，不能替代专业医学诊断。如有严重心理困扰，请及时就医。</p>
                </div>
            </div>
        `;
        
        return html;
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    window.aetherMindApp = new AetherMindApp();
});

// 全局函数供HTML调用
function sendMessage() {
    if (window.aetherMindApp) {
        window.aetherMindApp.sendMessage();
    }
}
