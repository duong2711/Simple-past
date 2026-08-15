// MCQscript.js - Phiên bản Tết: Chuyên đề Thì Hiện Tại Đơn (Lớp 3)

// 🚨 CẤU HÌNH FIREBASE (Giữ nguyên của bạn) 🚨
const firebaseConfig = {
  apiKey: "AIzaSyA0Zpsobh9D4tciogJgZ_lAmA7-X42Hpsg",
  authDomain: "grade3-u1-to-u4.firebaseapp.com",
  projectId: "grade3-u1-to-u4",
  storageBucket: "grade3-u1-to-u4.firebasestorage.app",
  messagingSenderId: "540984537868",
  appId: "1:540984537868:web:7986cbfa22aeae9da9cf29",
  measurementId: "G-FQYMMG7NYF"
};

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();

// 🚨 NGÂN HÀNG CÂU HỎI MỚI: THÌ HIỆN TẠI ĐƠN 🚨
// 🚨 NGÂN HÀNG CÂU HỎI MỚI: THÌ HIỆN TẠI ĐƠN (LỚP 3 - KHÔNG TỪ ĐỂ HỎI) 🚨
const fullQuizData = [
   // ================= NHÓM 1: NHẬN BIẾT CÓ QUY TẮC & BẤT QUY TẮC (10 CÂU) =================
    { id: "verb_1", tag: "Identify", q: "Ở thì quá khứ đơn, Động từ CÓ QUY TẮC (Regular Verbs) được tạo thành bằng cách nào?", options: {A: "Thêm đuôi -ing", B: "Thêm đuôi -ed", C: "Thêm đuôi -s"}, correct: "B", explain: "Động từ có quy tắc ở thì quá khứ được cấu tạo rất đơn giản bằng cách thêm đuôi '-ed' vào sau động từ nguyên mẫu." },
    { id: "verb_2", tag: "Identify", q: "Động từ BẤT QUY TẮC (Irregular Verbs) ở thì quá khứ đơn có đặc điểm gì?", options: {A: "Luôn thêm đuôi -ed", B: "Giữ nguyên không bao giờ đổi", C: "Biến đổi theo một từ riêng (cột V2), phải học thuộc"}, correct: "C", explain: "Động từ bất quy tắc KHÔNG thêm '-ed' mà có một hình thức biến đổi riêng (nằm ở cột V2 trong bảng động từ bất quy tắc)." },
    { id: "verb_3", tag: "Identify", q: "Từ nào dưới đây là động từ CÓ QUY TẮC (thêm -ed khi ở quá khứ)?", options: {A: "Play", B: "Go", C: "See"}, correct: "A", explain: "Play -> Played (có quy tắc). Còn Go -> Went, See -> Saw (bất quy tắc)." },
    { id: "verb_4", tag: "Identify", q: "Từ nào dưới đây là động từ BẤT QUY TẮC?", options: {A: "Work (làm việc)", B: "Visit (thăm)", C: "Buy (mua)"}, correct: "C", explain: "Buy là động từ bất quy tắc, quá khứ (V2) của nó biến đổi thành 'Bought'." },
    { id: "verb_5", tag: "Identify", q: "Động từ 'Clean' (dọn dẹp) chuyển sang quá khứ thành 'Cleaned'. Đây là loại động từ nào?", options: {A: "Có quy tắc", B: "Bất quy tắc", C: "Không xác định"}, correct: "A", explain: "Vì 'Cleaned' được cấu tạo bằng cách thêm đuôi '-ed', nên nó là Động từ có quy tắc." },
    { id: "verb_6", tag: "Identify", q: "Động từ 'Become' (trở thành) chuyển sang quá khứ thành 'Became'. Đây là loại động từ nào?", options: {A: "Có quy tắc", B: "Bất quy tắc", C: "Không xác định"}, correct: "B", explain: "Từ này không thêm '-ed' mà biến đổi thành một từ khác ('Became'), nên nó là Động từ bất quy tắc." },
    { id: "verb_7", tag: "Identify", q: "Cách dễ nhất để nhận biết một động từ là 'Có quy tắc' trong câu quá khứ là gì?", options: {A: "Nhìn xem nó có kết thúc bằng '-ed' hay không", B: "Nhìn xem nó có dài không", C: "Nhìn xem nó có 'to' ở trước không"}, correct: "A", explain: "Hầu hết các động từ có quy tắc ở thì quá khứ đều kết thúc bằng đuôi '-ed'." },
    { id: "verb_8", tag: "Identify", q: "Từ 'Watch' (xem) là động từ có quy tắc. Dạng quá khứ của nó là gì?", options: {A: "Watchs", B: "Watched", C: "Wotched"}, correct: "B", explain: "Vì có quy tắc nên ta chỉ việc thêm '-ed' vào cuối từ: Watch -> Watched." },
    { id: "verb_9", tag: "Identify", q: "Từ 'Bring' (mang đến) biến thành 'Brought'. Đây là động từ gì?", options: {A: "Có quy tắc", B: "Bất quy tắc", C: "Danh từ"}, correct: "B", explain: "'Brought' không kết thúc bằng '-ed' theo quy tắc chuẩn mà biến đổi hoàn toàn, nên đây là động từ bất quy tắc." },
    { id: "verb_10", tag: "Identify", q: "Trong các nhóm từ sau, nhóm nào CHỈ GỒM các động từ CÓ QUY TẮC?", options: {A: "Play, Work, Clean", B: "Go, See, Eat", C: "Buy, Play, Think"}, correct: "A", explain: "Play -> Played, Work -> Worked, Clean -> Cleaned đều là động từ có quy tắc thêm '-ed'." },

    // ================= NHÓM 2: ĐỘNG TỪ BẤT QUY TẮC (V2) - LẤY TỪ FILE EXCEL (10 CÂU) =================
    { id: "verb_11", tag: "Irregular", q: "Dạng quá khứ (V2) của động từ 'Awake' (Thức giấc) là gì?", options: {A: "Awaked", B: "Awoke", C: "Awaken"}, correct: "B", explain: "Theo bảng động từ bất quy tắc, 'Awake' chuyển sang V2 là 'Awoke'." },
    { id: "verb_12", tag: "Irregular", q: "V2 của động từ 'Begin' (Bắt đầu) là gì?", options: {A: "Begun", B: "Begined", C: "Began"}, correct: "C", explain: "'Begin' là động từ bất quy tắc. Ở dạng quá khứ đơn (V2), nó chuyển thành 'Began'." },
    { id: "verb_13", tag: "Irregular", q: "Động từ 'Blow' (Thổi) có dạng quá khứ đơn (V2) là từ nào?", options: {A: "Blew", B: "Blowed", C: "Blown"}, correct: "A", explain: "Quá khứ của 'Blow' là 'Blew'." },
    { id: "verb_14", tag: "Irregular", q: "V2 của động từ 'Draw' (Vẽ) là gì?", options: {A: "Drawed", B: "Drew", C: "Drawn"}, correct: "B", explain: "Từ 'Draw' chuyển sang quá khứ đơn là 'Drew'." },
    { id: "verb_15", tag: "Irregular", q: "Động từ 'Eat' (Ăn) chuyển sang quá khứ (V2) thành từ gì?", options: {A: "Eated", B: "Eaten", C: "Ate"}, correct: "C", explain: "'Eat' biến đổi thành 'Ate' ở thì quá khứ đơn." },
    { id: "verb_16", tag: "Irregular", q: "Từ 'Threw' (đã ném) là dạng quá khứ (V2) của động từ nguyên mẫu nào?", options: {A: "Throw", B: "Threw", C: "Through"}, correct: "A", explain: "'Throw' (ném) chuyển sang V2 là 'Threw'." },
    { id: "verb_17", tag: "Irregular", q: "V2 của động từ 'Think' (Nghĩ) là gì?", options: {A: "Thinked", B: "Thought", C: "Thank"}, correct: "B", explain: "Quá khứ của 'Think' là 'Thought'." },
    { id: "verb_18", tag: "Irregular", q: "Dạng quá khứ (V2) của động từ 'Speak' (Nói) là gì?", options: {A: "Speaked", B: "Spoke", C: "Spoken"}, correct: "B", explain: "Từ 'Speak' ở cột V2 chuyển thành 'Spoke'." },
    { id: "verb_19", tag: "Irregular", q: "Từ 'Understood' (đã hiểu) là quá khứ của động từ nào?", options: {A: "Understand", B: "Understanded", C: "Under"}, correct: "A", explain: "Động từ nguyên mẫu là 'Understand', V2 là 'Understood'." },
    { id: "verb_20", tag: "Irregular", q: "V2 của động từ 'Win' (Chiến thắng) là gì?", options: {A: "Winned", B: "Wan", C: "Won"}, correct: "C", explain: "Quá khứ đơn của 'Win' là 'Won'." },

    // ================= NHÓM 3: QUY TẮC THÊM ĐUÔI -ED CHO ĐỘNG TỪ (10 CÂU) =================
    { id: "verb_21", tag: "Regular", q: "Với các động từ có quy tắc tận cùng đã có sẵn chữ 'e' (ví dụ: like, love), ta làm gì khi chuyển sang quá khứ?", options: {A: "Thêm '-ed' thành -eed", B: "Chỉ việc thêm chữ 'd'", C: "Bỏ 'e' và thêm '-ed'"}, correct: "B", explain: "Vì từ đã có sẵn chữ 'e', ta chỉ việc thêm chữ 'd'. Ví dụ: like -> liked, love -> loved." },
    { id: "verb_22", tag: "Regular", q: "Động từ 'Stop' (dừng lại) khi thêm đuôi -ed phải viết thế nào cho ĐÚNG?", options: {A: "Stoped", B: "Stopped", C: "Stoppd"}, correct: "B", explain: "Với động từ 1 âm tiết, tận cùng là 1 phụ âm, trước nó là 1 nguyên âm (như st-O-P), ta phải GẤP ĐÔI phụ âm cuối rồi mới thêm -ed (Stopped)." },
    { id: "verb_23", tag: "Regular", q: "Động từ tận cùng là chữ 'y', mà ngay trước nó là 1 PHỤ ÂM (ví dụ: study, cry), ta thêm -ed thế nào?", options: {A: "Giữ nguyên 'y' thêm -ed", B: "Bỏ luôn chữ 'y' thêm -ed", C: "Đổi 'y' thành 'i' ngắn rồi mới thêm -ed"}, correct: "C", explain: "Quy tắc: Phụ âm + y -> đổi y thành i + ed. Ví dụ: study -> studied, cry -> cried." },
    { id: "verb_24", tag: "Regular", q: "Động từ tận cùng là chữ 'y', nhưng ngay trước nó là 1 NGUYÊN ÂM (ví dụ: play, stay), ta thêm -ed thế nào?", options: {A: "Giữ nguyên 'y' rồi thêm '-ed'", B: "Đổi 'y' thành 'i' rồi thêm '-ed'", C: "Gấp đôi 'y'"}, correct: "A", explain: "Quy tắc: Nguyên âm (a,e,i,o,u) + y -> Giữ nguyên y + ed. Ví dụ: play -> played." },
    { id: "verb_25", tag: "Regular", q: "Quá khứ của từ 'Decide' (quyết định) được viết như thế nào?", options: {A: "Decideed", B: "Decided", C: "Decidd"}, correct: "B", explain: "Từ 'decide' đã kết thúc bằng 'e', nên ta chỉ cần thêm 'd' -> decided." },
    { id: "verb_26", tag: "Regular", q: "Quá khứ của từ 'Carry' (mang, vác) được viết như thế nào?", options: {A: "Carryed", B: "Carried", C: "Carreyed"}, correct: "B", explain: "Tận cùng là 'y', trước nó là phụ âm 'r', nên đổi 'y' thành 'i' + ed -> carried." },
    { id: "verb_27", tag: "Regular", q: "Quá khứ của từ 'Plan' (lên kế hoạch) được viết như thế nào?", options: {A: "Planed", B: "Planned", C: "Pland"}, correct: "B", explain: "'Plan' là từ 1 âm tiết, tận cùng là phụ âm 'n', trước là nguyên âm 'a'. Phải gấp đôi chữ 'n' -> planned." },
    { id: "verb_28", tag: "Regular", q: "Quá khứ của từ 'Enjoy' (yêu thích) được viết như thế nào?", options: {A: "Enjoied", B: "Enjoyed", C: "Enjoyyed"}, correct: "B", explain: "Trước 'y' là nguyên âm 'o', ta giữ nguyên 'y' và thêm '-ed' -> enjoyed." },
    { id: "verb_29", tag: "Regular", q: "Quá khứ của từ 'Visit' (thăm) được viết thế nào?", options: {A: "Visitted", B: "Visited", C: "Viseet"}, correct: "B", explain: "Dù có tận cùng là phụ âm-nguyên âm-phụ âm, nhưng trọng âm rơi vào âm tiết đầu tiên (VI-sit), nên KHÔNG gấp đôi chữ t -> visited." },
    { id: "verb_30", tag: "Regular", q: "Đâu là cách thêm '-ed' ĐÚNG trong các từ dưới đây?", options: {A: "Cryed", B: "Played", C: "Hoped (từ gốc: hop - nhảy lò cò)"}, correct: "B", explain: "'Played' là đúng. Cry phải thành 'Cried', Hop (nhảy) phải gấp đôi phụ âm thành 'Hopped' (còn Hoped là quá khứ của Hope - hy vọng)." },

    // ================= NHÓM 4: TỔNG HỢP VÀ VẬN DỤNG (10 CÂU) =================
    { id: "verb_31", tag: "Apply", q: "Chọn dạng đúng của động từ trong ngoặc: I (go) to the cinema yesterday.", options: {A: "goed", B: "went", C: "goes"}, correct: "B", explain: "Dấu hiệu 'yesterday' (hôm qua) chỉ quá khứ. 'Go' là động từ bất quy tắc, chuyển thành 'Went'." },
    { id: "verb_32", tag: "Apply", q: "Chọn dạng đúng của động từ: She (buy) a new car last week.", options: {A: "buyed", B: "bought", C: "buying"}, correct: "B", explain: "'Buy' là động từ bất quy tắc, quá khứ (V2) của nó là 'Bought'." },
    { id: "verb_33", tag: "Apply", q: "Điền từ: We (study) hard for the test last night.", options: {A: "studyed", B: "studied", C: "studing"}, correct: "B", explain: "Study tận cùng là 'y', trước là phụ âm 'd'. Đổi y thành i + ed -> studied." },
    { id: "verb_34", tag: "Apply", q: "Tìm từ bị SAI quy tắc trong câu sau: They 'teached' me how to play chess.", options: {A: "They", B: "teached", C: "play"}, correct: "B", explain: "'Teach' (dạy) là động từ bất quy tắc. Quá khứ của nó phải là 'Taught', không phải thêm đuôi -ed." },
    { id: "verb_35", tag: "Apply", q: "Điền dạng đúng của từ: The dog (bite) me yesterday.", options: {A: "bited", B: "bit", C: "bitten"}, correct: "B", explain: "'Bite' (cắn) là động từ bất quy tắc, quá khứ V2 của nó là 'Bit'." },
    { id: "verb_36", tag: "Apply", q: "Điền dạng đúng của từ: He (ring) the bell to wake us up.", options: {A: "ringed", B: "rang", C: "rung"}, correct: "B", explain: "'Ring' (rung chuông) là động từ bất quy tắc, quá khứ V2 của nó là 'Rang'." },
    { id: "verb_37", tag: "Apply", q: "Điền dạng đúng: I (work) very late last night.", options: {A: "work", B: "worked", C: "workked"}, correct: "B", explain: "'Work' là động từ có quy tắc, chỉ cần thêm '-ed' thành 'worked'." },
    { id: "verb_38", tag: "Apply", q: "My mother (tell) me a bedtime story.", options: {A: "telled", B: "told", C: "tell"}, correct: "B", explain: "'Tell' (kể chuyện) là động từ bất quy tắc, chuyển sang V2 là 'Told'." },
    { id: "verb_39", tag: "Apply", q: "They (sell) their old house two years ago.", options: {A: "selled", B: "sold", C: "sale"}, correct: "B", explain: "'Sell' (bán) là động từ bất quy tắc, chuyển sang V2 là 'Sold'." },
    { id: "verb_40", tag: "Apply", q: "He (weep) bitterly when he heard the bad news.", options: {A: "weeped", B: "wept", C: "wep"}, correct: "B", explain: "'Weep' (khóc) là động từ bất quy tắc, chuyển sang V2 là 'Wept'." }
];

// Hàm lấy ngẫu nhiên 5 câu cho mỗi nhóm quy tắc, tổng 20 câu
function getBalancedQuestions(data) {
    const tags = ["Identify", "Irregular", "Regular", "Apply"];
    let finalSelection = [];
    tags.forEach(tag => {
        // Lọc câu hỏi theo từng thẻ tag
        const categoryQuestions = data.filter(q => q.tag === tag);
        // Trộn ngẫu nhiên
        const shuffled = categoryQuestions.sort(() => 0.5 - Math.random());
        // Lấy 5 câu đầu tiên
        finalSelection = finalSelection.concat(shuffled.slice(0, 5)); 
    });
    // Trộn ngẫu nhiên lại toàn bộ 20 câu trước khi hiển thị
    return finalSelection.sort(() => 0.5 - Math.random());
}

const selectedQuestions = getBalancedQuestions(fullQuizData);

const quizForm = document.getElementById('quizForm');
if (quizForm) {
    selectedQuestions.forEach((item, index) => {
        const qDiv = document.createElement('div');
        qDiv.className = 'question';
        qDiv.id = item.id;

        const pTag = document.createElement('p');
        pTag.innerText = `Câu ${index + 1}: ${item.q}`;
        qDiv.appendChild(pTag);

        for (const [key, val] of Object.entries(item.options)) {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option';
            const label = document.createElement('label');
            label.dataset.value = key;
            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = item.id;
            radio.value = key;
            
            label.appendChild(radio);
            label.appendChild(document.createTextNode(` ${key}. ${val}`));
            optionDiv.appendChild(label);
            qDiv.appendChild(optionDiv);
        }
        quizForm.appendChild(qDiv);
    });
}

// Hàm toggleMusic (giữ nguyên)
let isPlaying = false;
const audio = document.getElementById("tetAudio");
const musicBtn = document.querySelector(".music-control");
const musicIcon = document.getElementById("musicIcon");
const musicText = document.getElementById("musicText");
if(audio) audio.volume = 0.5;

function toggleMusic() {
    if (!audio) return;
    if (isPlaying) {
        audio.pause();
        musicIcon.innerText = "🔇";
        musicText.innerText = "Bật Nhạc";
        if(musicBtn) musicBtn.classList.remove("music-playing");
    } else {
        audio.play().then(() => {
            musicIcon.innerText = "💿";
            musicText.innerText = "Đang Phát";
            if(musicBtn) musicBtn.classList.add("music-playing");
        }).catch(error => alert("Lỗi nhạc."));
    }
    isPlaying = !isPlaying;
}

// Logic nộp bài (giữ nguyên)
function submitQuiz() {
    let score = 0;
    const total = selectedQuestions.length;
    let wrongTopics = new Set();
    let detailHistory = [];

    const submitBtn = document.getElementById('submitBtn');
    submitBtn.disabled = true;
    submitBtn.innerText = "Đã Nộp Bài - Chúc Mừng Năm Mới! 🧧";
    submitBtn.style.backgroundColor = "#555";

    selectedQuestions.forEach(item => {
        const selectedOption = document.querySelector(`input[name="${item.id}"]:checked`);
        const qContainer = document.getElementById(item.id);
        
        let userAnswerKey = selectedOption ? selectedOption.value : null;
        
        // CHỈNH SỬA TẠI ĐÂY: Lấy nội dung chữ của đáp án thay vì A, B, C
        let userAnswerText = userAnswerKey ? item.options[userAnswerKey] : "Bỏ trống";
        let correctAnswerText = item.options[item.correct]; // Lấy chữ của đáp án đúng
        
        let isCorrect = userAnswerKey === item.correct;

        detailHistory.push({
            question: item.q,
            userAnswer: userAnswerText, // Lưu nội dung chữ
            correctAnswer: correctAnswerText, // Lưu nội dung chữ
            explanation: item.explain,
            isCorrect: isCorrect
        });

        if (isCorrect) {
            score++;
            if (selectedOption) selectedOption.parentElement.classList.add('correct-answer');
        } else {
            if (selectedOption) selectedOption.parentElement.classList.add('wrong-answer');
            wrongTopics.add(item.tag);
            const correctLabel = qContainer.querySelector(`label[data-value="${item.correct}"]`);
            if (correctLabel) correctLabel.classList.add('correct-answer');
            const explainDiv = document.createElement('div');
            explainDiv.style.marginTop = '10px';
            explainDiv.style.color = '#d32f2f';
            explainDiv.style.fontStyle = 'italic';
            explainDiv.innerHTML = `💡 ${item.explain}`;
            qContainer.appendChild(explainDiv);
        }
        qContainer.querySelectorAll('input').forEach(r => r.disabled = true);
    });

    const resultDiv = document.getElementById('result');
    resultDiv.style.display = 'block';
    let message = score >= total * 0.8 ? "Tuyệt vời! Nhận lì xì thôi! 🧧" : "Cố gắng hơn nhé! 💪";
    let improveHtml = wrongTopics.size > 0 ? `<br><strong>Cần ôn lại:</strong> ${Array.from(wrongTopics).join(", ")}` : "";
    resultDiv.innerHTML = `<h3>Kết quả: ${score}/${total}</h3><p>${message}</p>${improveHtml}`;

    saveToFirebase(score, total, detailHistory);
}

// Firebase và Lịch sử (giữ nguyên)
function saveToFirebase(score, total, details) {
    if (typeof db === 'undefined') return;
    let nameInput = document.getElementById("studentName");
    let name = (nameInput && nameInput.value.trim() !== "") ? nameInput.value : "Bạn Giấu Tên";
    db.collection("exam_history").add({
        name: name,
        score: score,
        total: total,
        topic: "Tet_Grade3_Final",
        timestamp: firebase.firestore.FieldValue.serverTimestamp(),
        details: details
    })
    .then(() => { loadHistory(); })
    .catch((error) => console.error("Lỗi lưu:", error));
}

let globalHistoryData = [];
function loadHistory() {
    const historyList = document.getElementById('history-list');
    if(!historyList) return;
    historyList.innerHTML = "⏳ Đang tải...";
    if (typeof db === 'undefined') return;
    db.collection("exam_history")
        .limit(50)
        .get()
        .then((querySnapshot) => {
            let exams = [];
            querySnapshot.forEach((doc) => { exams.push(doc.data()); });
            exams = exams.filter(item => item.topic === "Tet_Grade3_Final");
            exams.sort((a, b) => {
                let tA = a.timestamp ? a.timestamp.seconds : 0;
                let tB = b.timestamp ? b.timestamp.seconds : 0;
                return tB - tA;
            });
            exams = exams.slice(0, 10);
            globalHistoryData = exams;
            let html = '<ul style="list-style: none; padding: 0;">';
            if (exams.length === 0) {
                html += '<li style="padding:10px;">Chưa có bài làm nào.</li>';
            } else {
                exams.forEach((data, index) => {
                    let timeString = "---";
                    if (data.timestamp) {
                        const date = data.timestamp.toDate();
                        timeString = `${date.getHours()}:${String(date.getMinutes()).padStart(2,'0')} - ${date.getDate()}/${date.getMonth()+1}`;
                    }
                    const isMax = data.score === data.total;
                    const icon = isMax ? '🏆' : '📝';
                    html += `<li style="border-bottom: 1px dashed #ef9a9a; padding: 8px 0; display: flex; justify-content: space-between; align-items: center;">
                        <div><span>${icon} <strong>${data.name}</strong></span><br><small style="color:#777;">${timeString}</small></div>
                        <div style="text-align: right;"><span style="font-weight: bold; font-size: 1.1em; color: ${isMax ? '#d32f2f' : '#333'}">${data.score}/${data.total}</span><br>
                        <button class="btn-view-detail" onclick="viewHistoryDetail(${index})">Xem lại</button></div></li>`;
                });
            }
            html += '</ul>';
            historyList.innerHTML = html;
        });
}

function viewHistoryDetail(index) {
    const data = globalHistoryData[index];
    if (!data || !data.details) {
        alert("Dữ liệu chi tiết không tồn tại!");
        return;
    }

    const modal = document.getElementById("historyModal");
    const modalBody = document.getElementById("modalBody");
    
    let html = `
        <div style="margin-bottom: 15px; background: #fffde7; padding: 10px; border-radius: 8px; border-left: 5px solid #d32f2f;">
            <strong>Học sinh:</strong> ${data.name} <br>
            <strong>Thời gian:</strong> ${data.timestamp ? data.timestamp.toDate().toLocaleString('vi-VN') : '---'}
        </div>
        <div class="table-responsive">
            <table class="detail-table">
                <thead>
                    <tr>
                        <th style="width: 35%;">Câu hỏi</th>
                        <th style="width: 20%;">Bạn chọn</th>
                        <th style="width: 20%;">Câu đúng</th>
                        <th style="width: 25%;">Giải thích</th>
                    </tr>
                </thead>
                <tbody>
    `;

    data.details.forEach((item, idx) => {
        const rowClass = item.isCorrect ? 'row-correct' : 'row-wrong';
        const statusIcon = item.isCorrect ? '<span style="color:green">✅</span>' : '<span style="color:red">❌</span>';
        
        // Hiện nội dung giải thích (chỉ hiển thị chi tiết khi chọn sai)
        const explanationContent = item.isCorrect 
            ? '<span style="color:#2e7d32; font-weight:bold;">Chính xác!</span>' 
            : `<span style="color:#d32f2f;">${item.explanation}</span>`;

        html += `
            <tr class="${rowClass}">
                <td style="font-weight:500;">Câu ${idx + 1}: ${item.question}</td>
                <td style="text-align:center;">${item.userAnswer} ${statusIcon}</td>
                <td style="text-align:center; font-weight:bold; color:#1b5e20;">${item.correctAnswer}</td>
                <td style="font-size: 0.9em; font-style: italic;">${explanationContent}</td>
            </tr>
        `;
    });

    // Tính toán kết luận dựa trên phần trăm điểm
    const percentage = Math.round((data.score / data.total) * 100);
    let rank = "";
    let color = "";
    
    if (percentage === 100) { rank = "Xuất sắc! Hoàn hảo 🏆"; color = "#d32f2f"; }
    else if (percentage >= 80) { rank = "Giỏi quá! Tiếp tục phát huy nhé 🌟"; color = "#2e7d32"; }
    else if (percentage >= 50) { rank = "Khá tốt! Cần cẩn thận hơn một chút 💪"; color = "#f57c00"; }
    else { rank = "Cần cố gắng nhiều hơn nữa em nhé! 📚"; color = "#5d4037"; }

    html += `
                </tbody>
            </table>
        </div>
        
        <div style="margin-top: 20px; padding: 15px; background: #fdf2f2; border: 2px dashed #d32f2f; border-radius: 10px; text-align: center;">
            <h3 style="margin: 0; color: ${color};">
                KẾT LUẬN: ${data.score}/${data.total} điểm (${percentage}%) - ${rank}
            </h3>
        </div>
    `;

    modalBody.innerHTML = html;
    modal.style.display = "block";
}

function closeModal() { document.getElementById("historyModal").style.display = "none"; }
window.onclick = function(event) { if (event.target == document.getElementById("historyModal")) closeModal(); }

loadHistory();