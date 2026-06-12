import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎓 منصة الامتحانات التعليمية</h1>
        <p>رفع الملازم • توليد الأسئلة • الترجمة • امتحانات تفاعلية</p>
      </header>

      <nav className="app-nav">
        <button 
          className={`nav-btn ${currentPage === 'home' ? 'active' : ''}`}
          onClick={() => setCurrentPage('home')}
        >
          🏠 الرئيسية
        </button>
        <button 
          className={`nav-btn ${currentPage === 'upload' ? 'active' : ''}`}
          onClick={() => setCurrentPage('upload')}
        >
          📁 رفع الملازم
        </button>
        <button 
          className={`nav-btn ${currentPage === 'exam' ? 'active' : ''}`}
          onClick={() => setCurrentPage('exam')}
        >
          ✏️ الامتحانات
        </button>
        <button 
          className={`nav-btn ${currentPage === 'translate' ? 'active' : ''}`}
          onClick={() => setCurrentPage('translate')}
        >
          🌐 الترجمة
        </button>
      </nav>

      <div className="app-content">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'upload' && <UploadPage />}
        {currentPage === 'exam' && <ExamPage />}
        {currentPage === 'translate' && <TranslatePage />}
      </div>

      <footer className="app-footer">
        <p>© 2026 منصة الامتحانات التعليمية • جميع الحقوق محفوظة</p>
      </footer>
    </div>
  );
}

// صفحة الرئيسية
function HomePage() {
  return (
    <div className="page">
      <h2>أهلاً وسهلاً! 👋</h2>
      <p>منصة تعليمية متكاملة لتحسين العملية التعليمية</p>
      
      <div className="features-grid">
        <div className="feature-card">
          <h3>📁 رفع الملازم</h3>
          <p>رفع ملفات PDF و Word بسهولة واستخراج المحتوى تلقائياً</p>
        </div>
        <div className="feature-card">
          <h3>❓ توليد الأسئلة</h3>
          <p>توليد أسئلة متعددة الخيار من محتوى الملازم</p>
        </div>
        <div className="feature-card">
          <h3>🌐 الترجمة</h3>
          <p>ترجمة فورية بين العربية والإنجليزية</p>
        </div>
        <div className="feature-card">
          <h3>✏️ امتحانات تفاعلية</h3>
          <p>اختبر معلوماتك مع امتحانات تفاعلية وقياس النتائج</p>
        </div>
      </div>
    </div>
  );
}

// صفحة رفع الملازم
function UploadPage() {
  const [file, setFile] = useState(null);

  const handleDrop = (e) => {
    e.preventDefault();
    setFile(e.dataTransfer.files[0]);
  };

  return (
    <div className="page">
      <h2>📁 رفع الملازم والملفات</h2>
      
      <div 
        className="drop-zone"
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
      >
        <div className="drop-content">
          <p className="drop-icon">📄</p>
          <h3>اسحب الملفات هنا</h3>
          <p>أو اضغط لاختيار الملفات</p>
          <p className="drop-subtitle">PDF و Word مدعومة</p>
        </div>
        <input
          type="file"
          accept=".pdf,.docx,.doc"
          onChange={(e) => setFile(e.target.files[0])}
          className="file-input"
        />
      </div>

      {file && (
        <div className="file-info">
          <p>✅ تم تحديد الملف: <strong>{file.name}</strong></p>
          <p>الحجم: {(file.size / 1024).toFixed(2)} KB</p>
          <button className="btn btn-primary">معالجة الملف</button>
        </div>
      )}
    </div>
  );
}

// صفحة الامتحانات
function ExamPage() {
  const [examType, setExamType] = useState('');

  return (
    <div className="page">
      <h2>✏️ الامتحانات التفاعلية</h2>
      
      <div className="exam-types">
        <button 
          className={`exam-card ${examType === 'practice' ? 'active' : ''}`}
          onClick={() => setExamType('practice')}
        >
          <h3>تمارين</h3>
          <p>تمارين بسيطة لفهم المفاهيم الأساسية</p>
        </button>

        <button 
          className={`exam-card ${examType === 'mid' ? 'active' : ''}`}
          onClick={() => setExamType('mid')}
        >
          <h3>امتحان منتصفي</h3>
          <p>اختبر نفسك مع أسئلة متقدمة</p>
        </button>

        <button 
          className={`exam-card ${examType === 'final' ? 'active' : ''}`}
          onClick={() => setExamType('final')}
        >
          <h3>امتحان نهائي</h3>
          <p>امتحان شامل لكل المحتوى</p>
        </button>
      </div>

      {examType && (
        <div className="exam-info">
          <p>✅ تم اختيار: <strong>{
            examType === 'practice' ? 'تمارين' :
            examType === 'mid' ? 'امتحان منتصفي' :
            'امتحان نهائي'
          }</strong></p>
          <button className="btn btn-primary">ابدأ الامتحان</button>
        </div>
      )}
    </div>
  );
}

// صفحة الترجمة
function TranslatePage() {
  const [text, setText] = useState('');
  const [translated, setTranslated] = useState('');

  const translate = () => {
    // ترجمة تجريبية
    setTranslated('Translated text will appear here...');
  };

  return (
    <div className="page">
      <h2>🌐 الترجمة الفورية</h2>
      
      <div className="translate-container">
        <div className="translate-box">
          <h3>النص العربي</h3>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="اكتب النص العربي هنا..."
            rows="6"
          />
        </div>

        <button className="btn btn-primary" onClick={translate}>
          ⬅️ ترجم
        </button>

        <div className="translate-box">
          <h3>English Translation</h3>
          <textarea
            value={translated}
            readOnly
            placeholder="الترجمة الإنجليزية ستظهر هنا..."
            rows="6"
          />
        </div>
      </div>
    </div>
  );
}
