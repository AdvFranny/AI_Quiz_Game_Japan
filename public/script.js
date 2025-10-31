// Import Firebase modules
import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js';
import { getFirestore, collection, addDoc } from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js';

// Firebase configuration - 請從 Firebase Console 取得實際配置
const firebaseConfig = {
  apiKey: "AIzaSyBW0tfyNF0cFmbmK9zUgfUuT8hHP46k_0I",
  authDomain: "ai-quiz-game-japan.firebaseapp.com",
  databaseURL: "https://ai-quiz-game-japan-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ai-quiz-game-japan",
  storageBucket: "ai-quiz-game-japan.firebasestorage.app",
  messagingSenderId: "144545652844",
  appId: "1:144545652844:web:e3ef1a510488442f97b849"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const questions = [
    {
        text: "AIプロジェクトの展開時に直面する主な課題は何ですか？",
        options: ["スケーラビリティの問題", "データプライバシーとセキュリティ", "既存システムとの統合", "高いコスト"]
    },
    {
        text: "AIアプリケーションを主にどこに展開しますか？",
        options: ["クラウドプラットフォーム", "オンプレミスサーバー", "エッジデバイス", "ハイブリッド環境"]
    },
    {
        text: "最も興味のあるAIアプリケーション領域は何ですか？",
        options: ["コンピュータビジョン", "自然言語処理", "ロボティクスと自動化", "ヘルスケアと医療AI"]
    },
    {
        text: "チームの規模と技術的背景は何ですか？",
        options: ["小規模チーム、混合背景", "大規模チーム、AI専門家", "中規模チーム、開発者", "ソロ開発者、一般スキル"]
    },
    {
        text: "AI開発で最も助けが必要な段階は何ですか？",
        options: ["データ準備と前処理", "モデルトレーニングと最適化", "展開とスケーリング", "監視とメンテナンス"]
    },
    {
        text: "使用したいコンピューティングソリューションは何ですか？",
        options: ["高性能コンピューティングのためのGPU", "特殊AIタスクのためのTPU", "低消費電力デバイス向けのエッジAIチップ", "高度な問題のための量子コンピューティング"]
    }
];

let currentQuestion = 0;
let answers = [];

const results = [
    "30分の無料技術コンサルティングサービス",
    "Advantech Nvidia AIソリューションeBookをダウンロード",
    "Advantech無料製品評価プログラムに登録"
];

function loadQuestion() {
    if (currentQuestion < questions.length) {
        document.getElementById('question').textContent = questions[currentQuestion].text;
        const optionsDiv = document.getElementById('options');
        optionsDiv.innerHTML = '';
        questions[currentQuestion].options.forEach(option => {
            const button = document.createElement('button');
            button.textContent = option;
            button.className = 'option';
            button.onclick = () => selectOption(option, button);
            optionsDiv.appendChild(button);
        });
    } else {
        showFormPage();
    }
}

function selectOption(option, button) {
    // Remove selected class from all options
    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));
    
    // Add selected class to clicked button
    button.classList.add('selected');
    
    answers.push(option);
    currentQuestion++;
    if (currentQuestion < questions.length) {
        document.getElementById('next').style.display = 'block';
    } else {
        showFormPage();
    }
}

function showFormPage() {
    document.getElementById('quiz').style.display = 'none';
    document.getElementById('form-page').style.display = 'block';
}

document.getElementById('next').onclick = () => {
    document.getElementById('next').style.display = 'none';
    loadQuestion();
};

function showResult() {
    document.getElementById('form-page').style.display = 'none';
    document.getElementById('result').style.display = 'block';
    const randomResult = results[Math.floor(Math.random() * results.length)];
    document.getElementById('result-text').textContent = randomResult;
    
    const extraText = document.getElementById('extra-text');
    const actionLink = document.getElementById('action-link');
    if (randomResult === "30分の無料技術コンサルティングサービス") {
        extraText.textContent = "おめでとうございます。クイズの報酬です。Advantechスタッフがすぐに連絡して無料の技術コンサルティングサービスを手配します。";
        actionLink.style.display = 'none';
    } else if (randomResult === "Advantech無料製品評価プログラムに登録") {
        extraText.textContent = "おめでとうございます。クイズの報酬です。Advantechスタッフがすぐに連絡してAIR-020R Nvidia Jetson Orin Nano Super AIシステムの評価機会を手配します。";
        actionLink.style.display = 'none';
    } else if (randomResult === "Advantech Nvidia AIソリューションeBookをダウンロード") {
        extraText.textContent = "";
        actionLink.style.display = 'none';
        document.getElementById('download').style.display = 'inline-block';
    }
}

document.getElementById('personal-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    console.log('表單提交開始...');
    console.log('Firebase app:', app);
    console.log('Firestore db:', db);
    
    // 收集表單資料
    const formData = {
        name: document.getElementById('name').value,
        company: document.getElementById('company').value,
        email: document.getElementById('email').value,
        job: document.getElementById('job').value,
        phone: document.getElementById('phone').value,
        answers: answers, // 包含測驗答案
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent
    };
    
    console.log('準備儲存的資料:', formData);
    
    try {
        console.log('開始寫入 Firestore...');
        const docRef = await addDoc(collection(db, 'submissions'), formData);
        console.log('資料成功儲存到 Firestore，文件 ID:', docRef.id);
        alert('資料已成功儲存！文件 ID: ' + docRef.id);
        showResult();
    } catch (error) {
        console.error('儲存資料時發生錯誤:', error);
        console.error('錯誤詳細信息:', error.message);
        console.error('錯誤代碼:', error.code);
        alert('儲存資料時發生錯誤: ' + error.message);
        showResult();
    }
});

loadQuestion();
