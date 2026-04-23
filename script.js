// 1. Расширенная база знаний по критическим ситуациям
const lifeWisdom = {
    bullying: {
        theme: "ситуации с буллингом",
        text: "Запомни: в буллинге НИКОГДА нет твоей вины. Это проблема тех, кто проявляет агрессию. \n\nЧто делать:\n1. Не пытайся решить это в одиночку. Обязательно расскажи взрослым, которым доверяешь (родителям, учителю, психологу).\n2. Старайся не показывать агрессорам свою реакцию — им нужно твоё внимание.\n3. Сохраняй доказательства (скриншоты), если это происходит в сети.\nТы имеешь право на защиту и безопасность."
    },
    depression: {
        theme: "твоем состоянии (похожем на депрессию)",
        text: "Депрессия — это не просто плохое настроение, а состояние, когда организму нужна помощь. \n\nЧто важно сделать:\n1. Пожалуйста, обратись к специалисту (психологу или врачу). Это так же нормально, как лечить сломанную руку.\n2. Не ругай себя за отсутствие сил. Сейчас твой ресурс на минимуме.\n3. Старайся делать хотя бы одно маленькое дело в день (умыться или выпить чаю). \nТы не одна, и это состояние лечится."
    },
    stress: {
        theme: "состоянии сильного стресса",
        text: "Стресс — это реакция организма на перегрузку. \n\nТехника помощи:\n1. 'Дыхание по квадрату': вдох на 4 счета — задержка на 4 — выдох на 4 — задержка на 4.\n2. Снизь информационный шум: выключи телефон на час.\n3. Сфокусируйся на теле: что ты чувствуешь прямо сейчас (холод, тепло, прикосновение одежды)? Это возвращает в реальность."
    },
    relationships: {
        theme: "человеческих отношениях",
        text: "Взаимоотношения — это всегда зеркало. Важно помнить, что твоё внутреннее спокойствие — это твоя опора. Попробуй посмотреть на ситуацию со стороны: ты заслуживаешь уважения и тепла."
    },
    studies: {
        theme: "учебе и твоих целях",
        text: "Оценки — это лишь цифры. Учеба требует много сил, и чувствовать усталость от неё — абсолютно нормально. Дай себе право на отдых сегодня."
    },
    general: {
        theme: "твоем жизненном пути",
        text: "Жизнь состоит из разных этапов. То, что ты чувствуешь сейчас, — это часть твоего роста. Будь к себе добрее, относись к себе как к лучшему другу."
    }
};

const pandaJokes = [
    "Если тебе кажется, что всё идёт не так, просто вспомни: у панды нет коленей, но она всё равно как-то умудряется садиться на шпагат и быть при этом абсолютно счастливой! 🐼",
    "Панда — это доказательство того, что можно быть кругленьким и медленным, и при этом обожаемым всем миром. Просто будь собой!",
    "Знаешь, в чём секрет счастья панды? Она не думает о диетах, она думает о том, какой бамбук сегодня вкуснее. Фокусируйся на приятном!",
    "Панды — это единственные существа, чьи синяки под глазами выглядят стильно. Помни, даже твоя усталость может быть частью твоего очарования."
];

let currentMode = 'support';

document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.mode-btn.active').classList.remove('active');
        btn.classList.add('active');
        currentMode = btn.dataset.mode;
    });
});

const chatWindow = document.getElementById('chat-window');
const userInput = document.getElementById('user-input');
const statusText = document.getElementById('status-text');

function addMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', sender === 'user' ? 'user-message' : 'bot-message');
    msgDiv.innerText = text;
    chatWindow.appendChild(msgDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

async function getBotResponse(text) {
    const input = text.toLowerCase().trim();
    statusText.innerText = "Ассистент анализирует ситуацию...";
    
    await new Promise(resolve => setTimeout(resolve, 2000));

    let response = "";
    const containsSadness = input.includes("грустно");

    // 1. АНАЛИЗ ТЕМАТИКИ
    let wisdom = lifeWisdom.general;
    if (input.includes("буллинг") || input.includes("обижают") || input.includes("травл") || input.includes("сверстник")) {
        wisdom = lifeWisdom.bullying;
    } else if (input.includes("депресс") || input.includes("апати") || input.includes("нет сил")) {
        wisdom = lifeWisdom.depression;
    } else if (input.includes("стресс") || input.includes("тревог") || input.includes("нервнич")) {
        wisdom = lifeWisdom.stress;
    } else if (input.includes("друг") || input.includes("люд") || input.includes("ссора") || input.includes("парен") || input.includes("мама")) {
        wisdom = lifeWisdom.relationships;
    } else if (input.includes("школ") || input.includes("учеб") || input.includes("экзамен")) {
        wisdom = lifeWisdom.studies;
    }

    // 2. СБОРКА ОТВЕТА
    if (input.length > 10) {
        response = `Я внимательно выслушал тебя. Твои мысли о ${wisdom.theme} очень важны.\n\n${wisdom.text}`;
        
        if (containsSadness) {
            const joke = pandaJokes[Math.floor(Math.random() * pandaJokes.length)];
            response += `\n\nЯ вижу, что тебе сейчас грустно... Чтобы немного поддержать тебя, лови милую пандо-шутку:\n🐼 ${joke}`;
        }
    } else if (containsSadness) {
        const joke = pandaJokes[Math.floor(Math.random() * pandaJokes.length)];
        response = "Мне жаль, что тебе грустно. Расскажи подробнее, что случилось? А пока вот тебе шутка про панду:\n🐼 " + joke;
    } else if (input.includes("привет")) {
        response = "Привет. Я на связи. Если тебя что-то тревожит (стресс, проблемы с друзьями или учебой) — расскажи мне.";
    } else {
        response = "Я тебя слушаю. Расскажи подробнее об этой ситуации, чтобы я мог дать подходящий совет.";
    }

    addMessage(response, 'bot');
    statusText.innerText = "Ассистент на связи";
}

document.getElementById('send-btn').onclick = handleSend;
userInput.onkeypress = (e) => { if (e.key === 'Enter') handleSend(); };

function handleSend() {
    const text = userInput.value.trim();
    if (text) {
        addMessage(text, 'user');
        userInput.value = '';
        getBotResponse(text);
    }
}

function setQuery(topic) {
    userInput.value = topic;
    handleSend();
}