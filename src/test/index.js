import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Globe, ExternalLink, ChevronDown } from 'lucide-react';

const Portfolio = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const projects = [
    {
      title: "Medical First Aid Intelligence",
      description: "AI-powered medical chatbot delivering precise first-aid guidance through advanced RAG pipelines and semantic search.",
      tags: ["LLMs", "RAG", "Case Study", "Healthcare", "B2C"],
      type: "AI System",
      period: "Jan 2025 - Feb 2025",
      metrics: "30% accuracy improvement, 40% faster retrieval"
    },
    {
      title: "Insider Threat Detection Engine",
      description: "Behavioral analytics system using clustering and time-series analysis to identify security threats in real-time.",
      tags: ["Anomaly Detection", "Clustering", "Enterprise", "Cybersecurity", "B2B"],
      type: "ML Solution",
      period: "Dec 2024 - Jan 2025",
      metrics: "35% reduction in false alerts, 28% better precision"
    },
    {
      title: "Intelligent Customer Insights",
      description: "Recommendation system leveraging NLP and clustering to deliver personalized customer experiences.",
      tags: ["NLP", "K-Means", "Personal Project", "E-commerce", "B2C"],
      type: "Recommendation Engine",
      period: "Jul 2024 - Aug 2024",
      metrics: "30% dimensionality reduction, meaningful segmentation"
    },
    {
      title: "Financial Dispute Predictor",
      description: "Predictive model analyzing complaint patterns to forecast dispute likelihood for financial institutions.",
      tags: ["Machine Learning", "EDA", "Client Work", "Fintech", "B2B"],
      type: "Predictive Model",
      period: "2024",
      metrics: "87% accuracy, 82% precision in dispute prediction"
    },
    {
      title: "Smart Retail Vision System",
      description: "YOLOv5-powered object detection system optimized for retail SKU identification and inventory management.",
      tags: ["Computer Vision", "YOLO", "Personal Project", "Retail", "B2B"],
      type: "Vision AI",
      period: "2024",
      metrics: "82% precision, 78% recall, 10% accuracy improvement"
    },
    {
      title: "Enterprise RAG Platform",
      description: "Production-grade document intelligence system enabling citation-backed Q&A across enterprise knowledge bases.",
      tags: ["LangChain", "RAG", "Enterprise", "Platform", "B2B"],
      type: "AI Platform",
      period: "Current Role",
      metrics: "38% higher retrieval precision, 42% latency reduction"
    }
  ];

  const skills = {
    "AI/ML": ["Python", "TensorFlow", "PyTorch", "Scikit-Learn", "MLflow"],
    "Generative AI": ["LLMs", "LangChain", "RAG", "Fine-tuning", "LangGraph"],
    "Data & Analytics": ["NLP", "EDA", "Time-Series", "Clustering", "SQL"],
    "Cloud & DevOps": ["AWS", "Docker", "FastAPI", "Flask", "MLOps"],
    "Databases": ["MongoDB", "Pinecone", "Chroma", "Vector DBs"]
  };

  const scrollToProjects = () => {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <header className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent)] pointer-events-none"></div>
        <div className="relative max-w-6xl mx-auto px-6 py-20">
          <div className="text-center space-y-6">
            <div className="inline-block p-1 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full">
              <div className="bg-slate-900 rounded-full px-4 py-2">
                <span className="text-blue-400 text-sm font-medium">AI Engineer</span>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold">
              <span className="bg-gradient-to-r from-white via-blue-100 to-violet-200 bg-clip-text text-transparent">
                David Johnson
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              I craft intelligent AI solutions that transform complex data into actionable insights,
              specializing in <span className="text-blue-400 font-semibold">Generative AI</span> and
              <span className="text-violet-400 font-semibold"> enterprise-scale ML systems</span>.
            </p>

            <div className="flex flex-wrap justify-center gap-6 mt-8">
              <a href="mailto:davidjohnson94atwork@gmail.com"
                 className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
                <Mail size={18} className="text-blue-400" />
                <span className="text-slate-200">Email</span>
              </a>
              <a href="tel:9500265092"
                 className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
                <Phone size={18} className="text-green-400" />
                <span className="text-slate-200">Call</span>
              </a>
              <div className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg">
                <MapPin size={18} className="text-red-400" />
                <span className="text-slate-200">Chennai, India</span>
              </div>
            </div>

            <button
              onClick={scrollToProjects}
              className="mt-12 group flex items-center gap-2 mx-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 rounded-full transition-all duration-300 transform hover:scale-105">
              <span className="text-white font-medium">Explore My Work</span>
              <ChevronDown size={20} className="text-white group-hover:translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </header>

      {/* Skills Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-12">Technical Expertise</h2>
          <div className="grid md:grid-cols-5 gap-6">
            {Object.entries(skills).map(([category, techs]) => (
              <div key={category} className="bg-slate-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <h3 className="font-bold text-slate-800 mb-4 text-center">{category}</h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {techs.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">Featured Projects</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              From enterprise AI platforms to specialized ML models, here's how I solve real-world challenges with cutting-edge technology.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`group relative bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100 ${
                  hoveredCard === index ? 'transform -translate-y-2 scale-105' : ''
                }`}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Card Header */}
                <div className="p-8 pb-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed mb-4">
                        {project.description}
                      </p>
                    </div>
                    <ExternalLink
                      size={18}
                      className="text-slate-400 group-hover:text-blue-500 transition-colors ml-4 flex-shrink-0"
                    />
                  </div>

                  {/* Metrics */}
                  <div className="bg-slate-50 rounded-lg p-3 mb-4">
                    <p className="text-sm font-medium text-slate-700">{project.metrics}</p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          tagIndex === 0
                            ? 'bg-blue-100 text-blue-700'
                            : tagIndex === 1
                            ? 'bg-violet-100 text-violet-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Project Meta */}
                  <div className="flex justify-between items-center text-sm text-slate-500">
                    <span className="font-medium">{project.type}</span>
                    <span>{project.period}</span>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-blue-500 to-violet-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-white mb-16">Professional Journey</h2>

          <div className="space-y-12">
            {/* Current Role */}
            <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white">AI Engineer</h3>
                  <p className="text-blue-400 font-medium">Contus Tech</p>
                </div>
                <div className="text-slate-400 mt-2 md:mt-0">
                  <p>June 2025 - Present</p>
                  <p>Chennai, India</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <p className="text-slate-300">• Engineered enterprise RAG workflows with 38% higher retrieval precision</p>
                  <p className="text-slate-300">• Designed scalable FastAPI services for high-concurrency LLM APIs</p>
                </div>
                <div className="space-y-3">
                  <p className="text-slate-300">• Built ReAct-based intelligent agents for document automation</p>
                  <p className="text-slate-300">• Optimized vector databases, reducing latency by 42%</p>
                </div>
              </div>
            </div>

            {/* Previous Role */}
            <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white">ML Engineer</h3>
                  <p className="text-violet-400 font-medium">WellSpring Systems Pvt Ltd</p>
                </div>
                <div className="text-slate-400 mt-2 md:mt-0">
                  <p>March 2023 - May 2025</p>
                  <p>Chennai, India</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <p className="text-slate-300">• Built GenAI agents for cybersecurity with 89% accuracy</p>
                  <p className="text-slate-300">• Developed LangGraph RAG systems for incident response</p>
                </div>
                <div className="space-y-3">
                  <p className="text-slate-300">• Created threat reasoning engines, reducing MTTI by 35%</p>
                  <p className="text-slate-300">• Implemented automated alert correlation with LLMs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-violet-600">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-8">Let's Build Something Amazing</h2>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            Ready to discuss AI solutions, collaborate on projects, or explore opportunities?
            I'd love to hear from you.
          </p>

          <div className="grid md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <a
              href="mailto:davidjohnson94atwork@gmail.com"
              className="group flex flex-col items-center p-6 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-300"
            >
              <Mail size={32} className="text-white mb-3 group-hover:scale-110 transition-transform" />
              <span className="text-white font-medium">Email Me</span>
            </a>

            <a
              href="tel:9500265092"
              className="group flex flex-col items-center p-6 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-300"
            >
              <Phone size={32} className="text-white mb-3 group-hover:scale-110 transition-transform" />
              <span className="text-white font-medium">Call Me</span>
            </a>

            <div className="group flex flex-col items-center p-6 bg-white/10 backdrop-blur-sm rounded-xl">
              <MapPin size={32} className="text-white mb-3" />
              <span className="text-white font-medium">Chennai</span>
            </div>
          </div>

            <div className="flex justify-center gap-6 mt-12">
                <a href="https://github.com/DAVJES94" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all duration-300 hover:scale-110">
                    <Github size={24} className="text-white" />
                </a>
                <a href="https://www.linkedin.com/in/david-raj-j/" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all duration-300 hover:scale-110">
                    <Linkedin size={24} className="text-white" />
                </a>
                <a href="#" className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all duration-300 hover:scale-110">
                    <Globe size={24} className="text-white" />
                </a>
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-slate-900 text-center">
        <p className="text-slate-400">
          © 2025 David Raj J. Designed with passion for AI innovation.
        </p>
      </footer>
    </div>
  );
};

export default Portfolio;