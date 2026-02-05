import React, { useState, useEffect } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle, TrendingUp, Award, Sparkles, Target, Zap } from 'lucide-react';

export default function ResumeAnalyzer() {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const analyzeResume = async (text) => {
    setLoading(true);
    setShowResults(false);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const wordCount = text.split(/\s+/).length;
    const hasEmail = /\S+@\S+\.\S+/.test(text);
    const hasPhone = /(\+\d{1,3}[- ]?)?\d{10}|\(\d{3}\)\s*\d{3}[- ]?\d{4}/.test(text);
    const hasLinkedIn = /linkedin\.com/i.test(text);
    const hasGitHub = /github\.com/i.test(text);
    const sections = {
      experience: /experience|work history|employment/i.test(text),
      education: /education|degree|university|college/i.test(text),
      skills: /skills|technologies|proficiencies/i.test(text),
      projects: /projects|portfolio/i.test(text),
    };
    
    const bulletPoints = (text.match(/[•\-\*]\s/g) || []).length;
    const hasActionVerbs = /\b(developed|created|managed|led|implemented|designed|built|improved|increased|reduced|established|launched|achieved|optimized|coordinated)\b/gi.test(text);
    const hasQuantifiableResults = /\d+%|\$\d+|[\d,]+\s*(users|customers|revenue|growth|increase|reduction)/gi.test(text);
    
    const contactScore = (hasEmail ? 25 : 0) + (hasPhone ? 25 : 0) + (hasLinkedIn ? 25 : 0) + (hasGitHub ? 25 : 0);
    const structureScore = (sections.experience ? 30 : 0) + (sections.education ? 25 : 0) + 
                          (sections.skills ? 25 : 0) + (sections.projects ? 20 : 0);
    const contentScore = (bulletPoints > 5 ? 30 : bulletPoints * 6) + 
                        (hasActionVerbs ? 35 : 0) + 
                        (hasQuantifiableResults ? 35 : 0);
    const lengthScore = wordCount >= 300 && wordCount <= 800 ? 100 : 
                       wordCount > 800 ? 70 : Math.min(100, (wordCount / 300) * 100);
    
    const overallScore = Math.round((contactScore + structureScore + contentScore + lengthScore) / 4);
    
    const strengths = [];
    const improvements = [];
    
    if (contactScore >= 75) strengths.push({ text: "Complete contact information", icon: "check" });
    else {
      if (!hasEmail) improvements.push({ text: "Add a professional email address", priority: "high" });
      if (!hasPhone) improvements.push({ text: "Include a phone number", priority: "medium" });
      if (!hasLinkedIn && !hasGitHub) improvements.push({ text: "Add LinkedIn or GitHub profile", priority: "medium" });
    }
    
    if (structureScore >= 80) strengths.push({ text: "Well-organized sections", icon: "check" });
    else {
      if (!sections.experience) improvements.push({ text: "Add work experience section with detailed responsibilities", priority: "high" });
      if (!sections.skills) improvements.push({ text: "Include a comprehensive skills section", priority: "high" });
      if (!sections.projects && !sections.experience) improvements.push({ text: "Add projects or portfolio to showcase your work", priority: "medium" });
    }
    
    if (hasActionVerbs) strengths.push({ text: "Uses strong action verbs", icon: "check" });
    else improvements.push({ text: "Start bullet points with action verbs (e.g., 'Developed', 'Led', 'Implemented')", priority: "high" });
    
    if (hasQuantifiableResults) strengths.push({ text: "Includes quantifiable achievements", icon: "check" });
    else improvements.push({ text: "Add metrics and numbers to show impact (e.g., '30% increase', '$50K saved')", priority: "high" });
    
    if (bulletPoints > 5) strengths.push({ text: "Good use of bullet points for readability", icon: "check" });
    else if (bulletPoints < 3) improvements.push({ text: "Use more bullet points to highlight key achievements", priority: "medium" });
    
    if (wordCount >= 300 && wordCount <= 800) strengths.push({ text: "Appropriate length (concise yet detailed)", icon: "check" });
    else if (wordCount < 300) improvements.push({ text: "Resume is too brief - add more detail about your experience", priority: "medium" });
    else if (wordCount > 800) improvements.push({ text: "Consider condensing - keep it to 1-2 pages maximum", priority: "low" });
    
    setAnalysis({
      overallScore,
      scores: {
        contact: contactScore,
        structure: structureScore,
        content: contentScore,
        length: lengthScore,
      },
      strengths,
      improvements,
      details: {
        wordCount,
        bulletPoints,
        hasActionVerbs,
        hasQuantifiableResults,
        sections,
      }
    });
    
    setLoading(false);
    setTimeout(() => setShowResults(true), 100);
  };

  const handleFileUpload = async (file) => {
    if (!file) return;
    
    setFileName(file.name);
    const reader = new FileReader();
    
    reader.onload = async (e) => {
      const text = e.target.result;
      await analyzeResume(text);
    };
    
    reader.readAsText(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const getScoreGrade = (score) => {
    if (score >= 90) return { grade: 'A+', label: 'Exceptional', color: '#10b981' };
    if (score >= 80) return { grade: 'A', label: 'Excellent', color: '#059669' };
    if (score >= 70) return { grade: 'B', label: 'Good', color: '#f59e0b' };
    if (score >= 60) return { grade: 'C', label: 'Fair', color: '#f97316' };
    return { grade: 'D', label: 'Needs Work', color: '#ef4444' };
  };

  const categoryIcons = {
    contact: Target,
    structure: FileText,
    content: Sparkles,
    length: Award
  };

  const categoryLabels = {
    contact: 'Contact Info',
    structure: 'Structure',
    content: 'Content Quality',
    length: 'Length & Format'
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@400;500;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'DM Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        
        .serif {
          font-family: 'Instrument Serif', serif;
        }
        
        .grain {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          opacity: 0.03;
          z-index: 100;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        }
        
        .upload-zone {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .upload-zone:hover {
          transform: translateY(-2px);
        }
        
        .upload-zone.active {
          transform: scale(1.02);
          border-color: #3b82f6;
          background: rgba(59, 130, 246, 0.05);
        }
        
        .fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }
        
        .slide-up {
          animation: slideUp 0.8s ease-out forwards;
        }
        
        .stagger-1 { animation-delay: 0.1s; }
        .stagger-2 { animation-delay: 0.2s; }
        .stagger-3 { animation-delay: 0.3s; }
        .stagger-4 { animation-delay: 0.4s; }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .score-circle {
          animation: drawCircle 1.5s ease-out forwards;
        }
        
        @keyframes drawCircle {
          from {
            stroke-dashoffset: 440;
          }
          to {
            stroke-dashoffset: var(--dash-offset);
          }
        }
        
        .pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        .gradient-border {
          position: relative;
          background: linear-gradient(#0a0a0a, #0a0a0a) padding-box,
                      linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899) border-box;
          border: 1px solid transparent;
        }
        
        .card {
          background: rgba(20, 20, 20, 0.6);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: all 0.3s ease;
        }
        
        .card:hover {
          border-color: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
        }
      `}</style>
      
      <div className="grain"></div>
      
      {/* Header */}
      <div className="relative z-10 pt-20 pb-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6 fade-in">
            <Zap className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium text-blue-400">AI-Powered Analysis</span>
          </div>
          <h1 className="serif text-6xl md:text-7xl font-normal mb-6 fade-in tracking-tight">
            Resume
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              Analyzer
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto fade-in">
            Get instant, actionable feedback to make your resume stand out
          </p>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 pb-20">
        
        {/* Upload Section */}
        {!analysis && !loading && (
          <div className="slide-up">
            <div 
              className={`upload-zone card rounded-2xl p-12 text-center cursor-pointer ${dragActive ? 'active' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                type="file"
                className="hidden"
                id="file-upload"
                accept=".txt"
                onChange={(e) => handleFileUpload(e.target.files[0])}
              />
              <label htmlFor="file-upload" className="cursor-pointer block">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <Upload className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold mb-3">
                  {fileName || 'Drop your resume here'}
                </h3>
                <p className="text-gray-400 mb-6">
                  or click to browse • .txt format
                </p>
                <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <FileText className="w-4 h-4" />
                  <span className="font-medium">Choose File</span>
                </div>
              </label>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="card rounded-2xl p-16 text-center fade-in">
            <div className="relative w-24 h-24 mx-auto mb-8">
              <div className="absolute inset-0 rounded-full border-4 border-white/10"></div>
              <div className="absolute inset-0 rounded-full border-4 border-t-blue-500 border-r-purple-500 animate-spin"></div>
            </div>
            <h3 className="text-2xl font-bold mb-2">Analyzing your resume...</h3>
            <p className="text-gray-400">Our AI is reviewing your content</p>
          </div>
        )}

        {/* Results */}
        {analysis && showResults && (
          <div className="space-y-6">
            
            {/* Overall Score Card */}
            <div className="card gradient-border rounded-2xl p-8 md:p-12 slide-up stagger-1">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex-1 text-center md:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4">
                    <Award className="w-4 h-4 text-blue-400" />
                    <span className="text-sm font-medium text-blue-400">Overall Score</span>
                  </div>
                  <h2 className="serif text-5xl md:text-6xl font-normal mb-3">
                    {getScoreGrade(analysis.overallScore).grade}
                  </h2>
                  <p className="text-2xl text-gray-400 mb-2">
                    {getScoreGrade(analysis.overallScore).label}
                  </p>
                  <p className="text-gray-500">
                    Your resume scores <span className="text-white font-bold">{analysis.overallScore}/100</span>
                  </p>
                </div>
                
                <div className="relative w-48 h-48">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="70"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="12"
                      fill="none"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="70"
                      stroke={getScoreGrade(analysis.overallScore).color}
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray="440"
                      strokeDashoffset={440 - (440 * analysis.overallScore) / 100}
                      strokeLinecap="round"
                      className="score-circle"
                      style={{ '--dash-offset': 440 - (440 * analysis.overallScore) / 100 }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-bold">{analysis.overallScore}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Category Scores */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 slide-up stagger-2">
              {Object.entries(analysis.scores).map(([key, score], index) => {
                const Icon = categoryIcons[key];
                const grade = getScoreGrade(score);
                return (
                  <div key={key} className="card rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                        <Icon className="w-5 h-5" style={{ color: grade.color }} />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm text-gray-400">{categoryLabels[key]}</div>
                      </div>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold" style={{ color: grade.color }}>
                        {score}
                      </span>
                      <span className="text-gray-500">/100</span>
                    </div>
                    <div className="mt-3 h-2 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-1000"
                        style={{ 
                          width: `${score}%`,
                          background: `linear-gradient(90deg, ${grade.color}, ${grade.color}dd)`
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Strengths & Improvements */}
            <div className="grid md:grid-cols-2 gap-6">
              
              {/* Strengths */}
              <div className="card rounded-2xl p-8 slide-up stagger-3">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-400" />
                  </div>
                  <h3 className="text-2xl font-bold">Strengths</h3>
                </div>
                <div className="space-y-3">
                  {analysis.strengths.map((strength, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-4 rounded-lg bg-green-500/5 border border-green-500/10">
                      <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300">{strength.text}</span>
                    </div>
                  ))}
                  {analysis.strengths.length === 0 && (
                    <p className="text-gray-500 text-center py-8">
                      No strengths identified yet. Let's work on improving your resume!
                    </p>
                  )}
                </div>
              </div>

              {/* Improvements */}
              <div className="card rounded-2xl p-8 slide-up stagger-4">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-2xl font-bold">Improvements</h3>
                </div>
                <div className="space-y-3">
                  {analysis.improvements.map((improvement, idx) => {
                    const priorityColors = {
                      high: 'border-red-500/20 bg-red-500/5',
                      medium: 'border-yellow-500/20 bg-yellow-500/5',
                      low: 'border-blue-500/20 bg-blue-500/5'
                    };
                    return (
                      <div key={idx} className={`flex items-start gap-3 p-4 rounded-lg border ${priorityColors[improvement.priority]}`}>
                        <AlertCircle className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-300">{improvement.text}</span>
                      </div>
                    );
                  })}
                  {analysis.improvements.length === 0 && (
                    <p className="text-gray-500 text-center py-8">
                      Great job! No major improvements needed.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="card rounded-2xl p-8 slide-up stagger-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-2xl font-bold">Resume Statistics</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-lg bg-white/5">
                  <div className="text-sm text-gray-400 mb-1">Word Count</div>
                  <div className="text-3xl font-bold">{analysis.details.wordCount}</div>
                </div>
                <div className="p-4 rounded-lg bg-white/5">
                  <div className="text-sm text-gray-400 mb-1">Bullet Points</div>
                  <div className="text-3xl font-bold">{analysis.details.bulletPoints}</div>
                </div>
                <div className="p-4 rounded-lg bg-white/5">
                  <div className="text-sm text-gray-400 mb-1">Action Verbs</div>
                  <div className="text-3xl font-bold">{analysis.details.hasActionVerbs ? '✓' : '✗'}</div>
                </div>
                <div className="p-4 rounded-lg bg-white/5">
                  <div className="text-sm text-gray-400 mb-1">Metrics Used</div>
                  <div className="text-3xl font-bold">{analysis.details.hasQuantifiableResults ? '✓' : '✗'}</div>
                </div>
              </div>
            </div>

            {/* Upload Another */}
            <div className="text-center pt-8 slide-up stagger-4">
              <button
                onClick={() => {
                  setAnalysis(null);
                  setFileName('');
                  setShowResults(false);
                }}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all font-medium text-lg"
              >
                Analyze Another Resume
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
