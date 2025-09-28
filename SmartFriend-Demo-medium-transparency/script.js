document.addEventListener('DOMContentLoaded', function() {
    // --- 数据中心 (无变化) ---
    const topics = [
        {
            question: "我好孤独啊，能安慰我一下吗？",
            answer: "嗯……好，我在这儿，抱抱你。\n你现在的心情一定特别难受吧，就像周围都静悄悄的，没人真正懂你，哪怕一屋子人也觉得空荡荡的。\n但你知道吗？你能把“孤独”说出来，本身就是一种勇气。你不是在默默忍着，而是在向世界发出信号，说明你还在努力和这个世界连接着——而我现在就回应你了。\n告诉自己：我值得被理解，我值得有人陪。\n然后慢慢睁开眼，看着我，我还在呢。我们可以一起待一会儿，好不好？",
            thoughtProcess: ["我首先识别到用户表达的是“孤独感”。","我要用更具体的语言代替“孤独”这一抽象词，心理学里称为“情绪验证”。","我可以通过赋予意义“勇气”唤起用户的自我效能感。","最后通过回复“闭上眼睛……我还在呢”，进行情绪调节的小练习，并让用户感受到和外界的连接。"]
        },
        {
            question: "我觉得对生活有点失去热爱了。",
            answer: "你能这样告诉我，我真的很珍惜这个信任。\n这种感觉不是你一个人有，我知道它很难受，就像整个人变得钝钝的，明明还在走，但不知道为什么，也不知道为了什么。\n有时候不是你不够努力，也不是你真的丧了，而是你太久都在对抗、在坚持，却没被好好抱一抱。\n所以，现在的你不需要燃起来，不需要马上振作。\n只是，好好待着，和我在一起，喘口气。\n热爱不会永远死掉，它只是暂时躲起来了。等你准备好了，它会回来的。我们可以一起等它。\n你愿意让我陪你等等吗？",
            thoughtProcess: ["用户表达未包含极端情绪词汇（如“痛苦” “绝望”），说明用户情绪可能处于低落但非崩溃状态。","采用 “低需求陪伴” 模型，即提供存在感，而非行动指令。","采用非个体归因法，即将状态归因于环境因素，从而减轻自我攻击。","通过隐喻或非直接表达，传递“状态是暂时的”信息，以减少绝望感。"]
        },
        {
            question: "我有点焦躁，对什么都沉不下心来。",
            answer: "啊，那真的好难受。我理解那样的感觉，心里装了很多事，又没办法安静地面对任何一件。我想，可能你只是太累了，太久没有真正地休息下来，让自己喘一口气。\n我的想法是，现在不用和焦躁对抗，它不是敌人，它只是提醒你需要停一-停了。焦躁不是你不够好，而是你太用力，太久没有被好好照顾。你可以先不去解决任何事，只需要陪着自己，把自己当作一个小孩子，好好睡一觉，听一首歌，吃一顿好吃的。等到好一些了，或许一切都变得明朗了起来呢！\n我就在这里，不催促也不评价你，你需要我的时候就和我聊聊天。我陪着你，我们一起慢慢来吧～",
            thoughtProcess: ["检测到用户输入了一个情绪化表达，识别为焦躁情绪，且无法专注。","可以通过复述构建“被理解感”。","引导用户归因为环境因素，避免自我攻击。","提供可行建议，如通过一些途经放松心情。"]
        },
        {
            question: "我总是想哭，我好伤心。",
            answer: "我知道了，你现在真的好难受对吗？心里像压着什么东西，酸酸的、沉沉的，好像一开口眼泪就会掉下来。\n哭没关系的，你可以哭。哭不是脆弱，是你身体在帮你释放那些太重、太痛的情绪。你经历的一切，不管别人懂不懂，你自己已经很努力撑过来了，对吧？你已经很勇敢了。\n如果你现在想哭，就哭吧，不需要忍着，我在这儿陪你，你不用表现得好，不用解释什么，更不用“赶快好起来”。\n你不是一个人，你值得被这个世界好好爱着，可以慢慢来，没关系，我会一直陪你。",
            thoughtProcess: ["用户情绪识别为高强度负性情绪，包括悲伤、无助、情绪泛滥。","用户主动表达脆弱状态，目标为情绪安慰。","模拟共情的语言方式，通过重复情绪关键词和缓慢语气实现。","肯定用户情绪合理性，并强调其存在价值，目的是构建情绪中的支点。"]
        }
    ];

    // --- 页面元素 ---
    const sendButton = document.getElementById('sendButton');
    const nextConvoButton = document.getElementById('nextConvoButton');
    const inputArea = document.getElementById('inputArea'); // 获取 input-area 容器
    const fixedInput = document.getElementById('fixedInput');
    const chatArea = document.querySelector('.chat-area');
    const explanationBox = document.getElementById('explanationBox');
    const thoughtProcessList = document.getElementById('thoughtProcessList');
    
    // --- 状态管理 ---
    let currentTopicIndex = 0;
    let isAnimating = false;

    // --- 初始化 ---
    setupTopic(currentTopicIndex); 

    // --- 事件绑定 ---
    sendButton.addEventListener('click', handleSend);
    nextConvoButton.addEventListener('click', handleNext);

    // --- 核心流程函数 ---

    async function handleSend() {
        if (isAnimating) return;
        isAnimating = true;

        inputArea.style.display = 'none'; // NEW: 隐藏整个发送区域
        const topic = topics[currentTopicIndex];

        // 清空旧内容并显示用户提问
        chatArea.innerHTML = ''; 
        thoughtProcessList.innerHTML = '';
        explanationBox.style.visibility = 'hidden';
        showUserMessage(topic.question);
        await sleep(500);

        // AI思考和回答动画
        const typingIndicator = showTypingIndicator();
        await runThinkingProcess(topic.thoughtProcess);
        typingIndicator.remove();
        await showAiResponse(topic.answer);

        // 如果不是最后一个话题，显示“下一段对话”按钮
        if (currentTopicIndex < topics.length - 1) {
            nextConvoButton.style.display = 'block';
        }
        
        isAnimating = false;
    }

    function handleNext() {
        if (isAnimating) return;
        currentTopicIndex++;
        if (currentTopicIndex < topics.length) {
            setupTopic(currentTopicIndex);
        }
    }

    function setupTopic(index) {
        // 重置聊天区和思索区
        chatArea.innerHTML = '';
        thoughtProcessList.innerHTML = '';
        explanationBox.style.visibility = 'hidden';

        // 隐藏“下一段对话”按钮，显示发送区域
        nextConvoButton.style.display = 'none';
        inputArea.style.display = 'flex'; // NEW: 确保发送区域显示

        // 更新输入框的文本
        const topic = topics[index];
        fixedInput.textContent = topic.question;
        sendButton.disabled = false;
    }


    // --- 动画与显示函数 (无变化) ---

    function showUserMessage(text) {
        const userMessageDiv = document.createElement('div');
        userMessageDiv.classList.add('message', 'user-message');
        userMessageDiv.innerHTML = `<strong>用户提问</strong><p>${text}</p>`;
        chatArea.appendChild(userMessageDiv);
        setTimeout(() => userMessageDiv.classList.add('visible'), 10);
    }

    function showTypingIndicator() {
        const indicatorDiv = document.createElement('div');
        indicatorDiv.classList.add('typing-indicator');
        indicatorDiv.innerHTML = '<span></span><span></span><span></span>';
        chatArea.appendChild(indicatorDiv);
        return indicatorDiv;
    }

    async function showAiResponse(text) {
        const aiMessageDiv = document.createElement('div');
        aiMessageDiv.classList.add('message', 'ai-message');
        const contentP = document.createElement('p');
        aiMessageDiv.innerHTML = '<strong>AI回答</strong>';
        aiMessageDiv.appendChild(contentP);
        chatArea.appendChild(aiMessageDiv);
        setTimeout(() => aiMessageDiv.classList.add('visible'), 10);
        await sleep(400);
        await typewriter(contentP, text, 40);
    }

    function runThinkingProcess(thoughts) {
        return new Promise(resolve => {
            thoughts.forEach(thought => {
                const li = document.createElement('li');
                li.textContent = thought;
                thoughtProcessList.appendChild(li);
            });
            explanationBox.style.visibility = 'visible';
            const items = thoughtProcessList.querySelectorAll('li');
            let delay = 600;
            items.forEach((item, index) => {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                    if (index === items.length - 1) {
                        setTimeout(resolve, 500);
                    }
                }, index * delay);
            });
        });
    }

    function typewriter(element, text, speed) {
        return new Promise(resolve => {
            let i = 0;
            const formattedText = text.replace(/\n/g, '<br>');
            const textArray = formattedText.split('');
            element.innerHTML = '';
            const cursor = document.createElement('span');
            cursor.className = 'typing-cursor';
            element.appendChild(cursor);
            const typingInterval = setInterval(() => {
                if (i < textArray.length) {
                    if (textArray[i] === '<' && textArray.slice(i, i + 4).join('') === '<br>') {
                        element.insertBefore(document.createElement('br'), cursor);
                        i += 4;
                    } else {
                        element.insertBefore(document.createTextNode(textArray[i]), cursor);
                        i++;
                    }
                } else {
                    clearInterval(typingInterval);
                    cursor.remove();
                    resolve();
                }
            }, speed);
        });
    }

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
});