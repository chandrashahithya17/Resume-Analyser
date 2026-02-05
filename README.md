
[README.md](https://github.com/user-attachments/files/25091000/README.md)
# 📄 Resume Analyzer Premium

A beautiful, modern web application built with React that analyzes resumes and provides actionable feedback to help job seekers improve their applications.

![Resume Analyzer](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Lucide Icons](https://img.shields.io/badge/Lucide-000000?style=for-the-badge&logo=lucide&logoColor=white)

## ✨ Features

### Comprehensive Analysis
- **Overall Score**: Get an instant grade (A+ to D) based on your resume's quality
- **Category Scoring**: Detailed breakdown across four key areas:
  - 📍 Contact Information
  - 📋 Structure & Organization
  - ✍️ Content Quality
  - 📏 Length & Format

### Detailed Feedback
- **Strengths**: Highlights what you're doing right
- **Improvements**: Prioritized suggestions (High/Medium/Low priority)
- **Statistics**: Word count, bullet points, action verbs, and metrics usage

### Beautiful UI/UX
- Dark mode interface with smooth animations
- Drag-and-drop file upload
- Responsive design for all devices
- Modern gradient accents and glassmorphism effects
- Animated score circles and progress bars

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/resume-analyzer-premium.git
cd resume-analyzer-premium
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📦 Dependencies

```json
{
  "react": "^18.0.0",
  "lucide-react": "^0.263.1"
}
```

### Required Icons from Lucide React
- Upload
- FileText
- CheckCircle
- AlertCircle
- TrendingUp
- Award
- Sparkles
- Target
- Zap

## 🎨 Design Features

- **Font Families**: 
  - Instrument Serif (for headings)
  - DM Sans (for body text)
- **Color Scheme**: Dark theme with vibrant accents
- **Animations**: Smooth fade-ins, slide-ups, and stagger effects
- **Visual Effects**: Grain texture overlay, gradient backgrounds, glassmorphism cards

## 📊 Analysis Criteria

The analyzer evaluates resumes based on:

### Contact Information (25 points each)
- ✉️ Email address
- 📱 Phone number
- 💼 LinkedIn profile
- 👨‍💻 GitHub profile

### Structure (100 points total)
- Work Experience section (30 points)
- Education section (25 points)
- Skills section (25 points)
- Projects/Portfolio section (20 points)

### Content Quality (100 points total)
- Bullet points for readability (30 points)
- Action verbs usage (35 points)
- Quantifiable results and metrics (35 points)

### Length & Format (100 points)
- Optimal word count: 300-800 words
- Scores are adjusted for too brief or too lengthy resumes

## 🎯 Usage

1. **Upload Your Resume**: Drag and drop a `.txt` file or click to browse
2. **Wait for Analysis**: The app analyzes your resume in ~2 seconds
3. **Review Results**: 
   - Check your overall score and grade
   - Review category-specific scores
   - Read through your strengths
   - Follow prioritized improvement suggestions
   - Check detailed statistics
4. **Improve & Reanalyze**: Update your resume and analyze again

## 📱 File Support

Currently supports:
- `.txt` files (plain text resumes)

Future support planned for:
- `.pdf` files
- `.docx` files

## 🛠️ Customization

### Modify Scoring Weights

Edit the scoring logic in the `analyzeResume` function:

```javascript
const overallScore = Math.round(
  (contactScore + structureScore + contentScore + lengthScore) / 4
);
```

### Add New Analysis Criteria

Extend the `sections` object to detect new resume sections:

```javascript
const sections = {
  experience: /experience|work history/i.test(text),
  education: /education|degree/i.test(text),
  // Add your new sections here
};
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [React](https://reactjs.org/)
- Icons by [Lucide](https://lucide.dev/)
- Fonts from [Google Fonts](https://fonts.google.com/)

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

⭐ If you find this project helpful, please consider giving it a star!
