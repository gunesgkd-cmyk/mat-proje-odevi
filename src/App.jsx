import React, { useState } from 'react';
import { CheckCircle2, XCircle, ChevronRight, RefreshCw, Calculator } from 'lucide-react';
import './index.css';

const mistakes = [
  {
    id: 1,
    icon: '🛒',
    title: 'Ondalık Virgülünü Kaçırmak',
    description: 'Market alışverişinde fiyatları toplarken virgüllerin alt alta gelmesi gerektiğini unutup basamakları kaydırmak.',
    wrong: '3,5 + 2,25 = 5,30 (veya 2,60)',
    correct: '3,50 + 2,25 = 5,75',
    example: '3,5 TL ve 2,25 TL olan iki ürünü alıp kasaya 5,30 TL ödemeye çalışırsan kasiyer sana garip garip bakar! 😅'
  },
  {
    id: 2,
    icon: '⏱️',
    title: "Saat Hesabında 60'lık Sistemi Unutmak",
    description: "Zaman hesaplarken 1 saatin 60 dakika olduğunu unutup, normal sayılar gibi 100 üzerinden işlem yapmak.",
    wrong: '1 sa 45 dk + 30 dk = 1 sa 75 dk',
    correct: '1 sa 45 dk + 30 dk = 2 sa 15 dk',
    example: '"Film 1 saat 45 dakika, 30 dakika da yol sürer" diyip buluşmaya 15 dakika geç kalma sebebi budur! 🏃‍♂️'
  },
  {
    id: 3,
    icon: '🛍️',
    title: 'Arka Arkaya İki İndirimi Toplamak',
    description: 'Bir ürüne arka arkaya yapılan iki indirimin yüzdelerini doğrudan toplamak.',
    wrong: '%20 indirim + %10 indirim = %30 indirim',
    correct: '100 TL -> %20 = 80 TL. Sonra 80 TL\'den %10 = 72 TL',
    example: 'Mağazanın camındaki "%50 + %50 İndirim" yazısını görüp ürünlerin bedava olduğunu sanma hayal kırıklığı... 🥲'
  },
  {
    id: 4,
    icon: '🍕',
    title: 'Kesir Büyüklüğünü Yanlış Karşılaştırmak',
    description: 'Kesirlerde payda (alt kısım) büyüdükçe parçanın küçüldüğünü unutmak.',
    wrong: '1/8 > 1/4 (Çünkü 8, 4\'ten büyüktür)',
    correct: '1/4 > 1/8 (Daha az parça = daha büyük dilim)',
    example: 'Aynı boy pizzayı 8\'e böldüklerinde, 4\'e bölünen pizzadan daha fazla yiyeceğini sanan arkadaşını uyar! 🍕'
  },
  {
    id: 5,
    icon: '📏',
    title: 'Çevre İle Alanı Karıştırmak',
    description: 'Bir şeklin etrafını dolanmak (çevre) ile içini kaplamak (alan) kavramlarını birbirine karıştırmak.',
    wrong: 'Odanın halı ihtiyacı = 2 x (En + Boy)',
    correct: 'Odanın halı ihtiyacı = En x Boy (Metrekare)',
    example: 'Odaya halı alırken çevre hesabı yaparsan, halı sadece odanın kenarlarını süsleyen bir çerçeve olur! 🧶'
  },
  {
    id: 6,
    icon: '🚗',
    title: 'Hız-Zaman-Mesafe Hesabında Yanılmak',
    description: 'Formüldeki işlemleri karıştırmak veya birimleri çevirmeyi unutmak.',
    wrong: 'Mesafe = Hız + Zaman (veya Hız / Zaman)',
    correct: 'Mesafe = Hız x Zaman',
    example: 'Saatte 100 km hızla gidiyorsan, 2 saatte 102 km gitmezsin, 200 km gidersin. Aksi halde tatile hiç varamazsın! 🏖️'
  },
  {
    id: 7,
    icon: '💰',
    title: 'Büyük Sayılarda Sıfır Saymayı Kaçırmak',
    description: 'Binler, milyonlar ve milyarlar arasında sıfır sayısını karıştırmak.',
    wrong: '1.000.00 (Milyon mu, yüz bin mi?)',
    correct: '100.000 (Yüz Bin) vs 1.000.000 (Bir Milyon)',
    example: 'Bankadaki parayı okurken bir sıfır atlamak, seni milyoner sanmalarına veya çok fakir hissetmene yol açabilir! 💸'
  }
];

const quizQuestions = [
  {
    id: 1,
    question: "1 saat 50 dakika süren bir sınavın üzerine 20 dakika ek süre verilirse, toplam süre ne olur?",
    options: ["1 saat 70 dakika", "2 saat 10 dakika", "2 saat 30 dakika"],
    correctAnswer: 1,
    explanation: "1 saat = 60 dakika. 50 + 20 = 70 dakika. Bu da 1 saat 10 dakikaya eşittir. Toplam 2 saat 10 dakika olur."
  },
  {
    id: 2,
    question: "100 TL'lik bir ürüne önce %30 indirim yapılıyor, sonra sepette %10 daha indirim uygulanıyor. Son fiyat ne olur?",
    options: ["60 TL (Toplam %40 indirim)", "63 TL", "70 TL"],
    correctAnswer: 1,
    explanation: "Önce 100 TL üzerinden %30 indirim ile fiyat 70 TL olur. Sonra 70 TL üzerinden %10 indirim (7 TL) yapılır ve 63 TL'ye düşer."
  },
  {
    id: 3,
    question: "Bir pizzanın 1/6'sını mı yemek daha çok doyurur, yoksa 1/4'ünü mü?",
    options: ["1/6'sını (Çünkü 6 daha büyük)", "İkisi de aynıdır", "1/4'ünü"],
    correctAnswer: 2,
    explanation: "Kesirlerde payda (alt sayı) küçüldükçe dilim büyür. Pizzayı 4'e böldüğünde çıkan dilim, 6'ya böldüğünde çıkandan daha büyüktür."
  }
];

function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizFinished, setQuizFinished] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswerClick = (index) => {
    if (selectedAnswer !== null) return; // Prevent multiple clicks
    setSelectedAnswer(index);
    if (index === quizQuestions[currentQuestionIndex].correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
    } else {
      setQuizFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setQuizFinished(false);
    setScore(0);
  };

  return (
    <div className="app-container">
      <header className="hero">
        <div className="container">
          <Calculator size={64} color="var(--primary)" style={{ margin: '0 auto 1.5rem' }} />
          <h1>Matematiği Günlük Hayatta<br/>Yanlış Yapıyoruz!</h1>
          <p className="subtitle">Okulda öğrendiklerini gerçek hayatta nasıl unuttuğunu görmeye hazır mısın? İşte hepimizin hayatında en az bir kez yaptığı 7 komik matematik hatası!</p>
        </div>
      </header>

      <main className="container">
        <div className="cards-grid">
          {mistakes.map((mistake) => (
            <div key={mistake.id} className="mistake-card">
              <div className="card-header">
                <div className="card-icon">{mistake.icon}</div>
                <h3 className="card-title">{mistake.title}</h3>
              </div>
              
              <p className="card-description">{mistake.description}</p>
              
              <div className="examples-container">
                <div className="example-box wrong">
                  <span className="example-label"><XCircle size={16} style={{ display: 'inline', verticalAlign: 'text-bottom', marginRight: '4px' }}/> Yanlış</span>
                  {mistake.wrong}
                </div>
                <div className="example-box correct">
                  <span className="example-label"><CheckCircle2 size={16} style={{ display: 'inline', verticalAlign: 'text-bottom', marginRight: '4px' }}/> Doğrusu</span>
                  {mistake.correct}
                </div>
              </div>
              
              <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '2px dashed #E2E8F0', fontStyle: 'italic', fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                💡 {mistake.example}
              </div>
            </div>
          ))}
        </div>

        <section className="quiz-section">
          <h2>Şimdi Sıra Sende! 🧠</h2>
          
          {!quizFinished ? (
            <div>
              <p style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                Soru {currentQuestionIndex + 1} / {quizQuestions.length}
              </p>
              <h3 className="quiz-question">{quizQuestions[currentQuestionIndex].question}</h3>
              
              <div className="quiz-options">
                {quizQuestions[currentQuestionIndex].options.map((option, idx) => {
                  let btnClass = "quiz-btn";
                  if (selectedAnswer !== null) {
                    if (idx === quizQuestions[currentQuestionIndex].correctAnswer) {
                      btnClass += " correct-ans";
                    } else if (idx === selectedAnswer) {
                      btnClass += " wrong-ans";
                    }
                  }
                  
                  return (
                    <button 
                      key={idx} 
                      className={btnClass}
                      onClick={() => handleAnswerClick(idx)}
                      disabled={selectedAnswer !== null}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              
              {selectedAnswer !== null && (
                <div className="quiz-feedback">
                  <p style={{ color: selectedAnswer === quizQuestions[currentQuestionIndex].correctAnswer ? 'var(--success-text)' : 'var(--error-text)', marginBottom: '1rem' }}>
                    {selectedAnswer === quizQuestions[currentQuestionIndex].correctAnswer ? 'Tebrikler! Doğru Bildin. 🎉' : 'Maalesef Yanlış. 😔'}
                  </p>
                  <p>{quizQuestions[currentQuestionIndex].explanation}</p>
                  <button className="next-btn" onClick={nextQuestion}>
                    {currentQuestionIndex < quizQuestions.length - 1 ? (
                      <>Sonraki Soru <ChevronRight size={20} style={{ display: 'inline', verticalAlign: 'middle' }}/></>
                    ) : (
                      'Sonucu Gör'
                    )}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div style={{ textAlign: 'center', animation: 'fadeIn 0.5s ease' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>
                {score === 3 ? '🏆' : score === 2 ? '👍' : '📚'}
              </div>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--primary)' }}>
                Test Bitti! Skoru: {score} / {quizQuestions.length}
              </h3>
              <p style={{ fontSize: '1.1rem', marginBottom: '2rem', color: 'var(--text-muted)' }}>
                {score === 3 ? 'Mükemmel! Günlük hayatta matematiği süper kullanıyorsun.' : 
                 score === 2 ? 'Çok iyi! Ufak tefek hatalar dışında matematiğin sağlam.' : 
                 'Biraz daha pratik yapman lazım. Merak etme, hatalar öğrenmek içindir!'}
              </p>
              <button className="next-btn" onClick={restartQuiz} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <RefreshCw size={20} /> Testi Tekrar Çöz
              </button>
            </div>
          )}
        </section>
      </main>

      <footer>
        <p className="quote">"Matematik, dünyayı anlamak için kullandığımız en güzel dildir."</p>
        <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>© 2026 Matematiği Günlük Hayatta Yanlış Yapıyoruz!</p>
      </footer>
    </div>
  );
}

export default App;
