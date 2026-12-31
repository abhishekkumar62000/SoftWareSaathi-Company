export type ProjectCategory =
  | "All"
  | "AI Agents & Multi-Agent"
  | "RAG & Document AI"
  | "Healthcare"
  | "Banking & Finance"
  | "E-Commerce & Retail"
  | "Food & Hospitality"
  | "Media, OTT & Sports"
  | "Auto, Travel & Real Estate"
  | "IT, HR & Education"
  | "Gov, Agri & Weather"
  | "AI, ML & BI Dashboards";

export interface DeveloperProject {
  id: string;
  name: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  stack: string[];
  liveUrl?: string;
}

export const projectCategories: ProjectCategory[] = [
  "All",
  "AI Agents & Multi-Agent",
  "RAG & Document AI",
  "Healthcare",
  "Banking & Finance",
  "E-Commerce & Retail",
  "Food & Hospitality",
  "Media, OTT & Sports",
  "Auto, Travel & Real Estate",
  "IT, HR & Education",
  "Gov, Agri & Weather",
  "AI, ML & BI Dashboards",
];

const featured45Projects: DeveloperProject[] = [
  { id: "ai-legal-policy-rag", name: "AI Legal & Policy Research Assistant (RAG Agent)", category: "RAG & Document AI", summary: "Retrieval-augmented AI assistant for researching legal statutes and policy documents.", stack: ["Python", "RAG", "LLM", "Vector DB"] },
  { id: "openai-chatbot", name: "2-OpenAI Chatbot", category: "AI Agents & Multi-Agent", summary: "Conversational AI assistant powered by OpenAI models for fast query resolution.", stack: ["Python", "OpenAI API", "Streamlit"] },
  { id: "abhishek-medical-billing", name: "Abhishek Medical+ Shop Billing System", category: "Healthcare", summary: "Custom pharmacy billing, medicine stock, and GST invoice management system.", stack: ["Custom ERP", "POS", "Billing"] },
  { id: "agentic-inbox-mailminds", name: "AgenticInbox MailMinds", category: "AI Agents & Multi-Agent", summary: "Intelligent email agent that triages, summarizes, and drafts replies automatically.", stack: ["Agentic AI", "Python", "Email API"] },
  { id: "ai-agent-virtual-assistant", name: "AI Agent Virtual Assistant", category: "AI Agents & Multi-Agent", summary: "Autonomous task-oriented virtual assistant for daily productivity workflows.", stack: ["Python", "AI Agents", "Automation"] },
  { id: "ai-english-teacher-agent", name: "AI English Teacher Agent App", category: "IT, HR & Education", summary: "Interactive AI language tutor helping learners practice grammar, speaking, and vocabulary.", stack: ["EdTech AI", "LLM", "Speech/Text"] },
  { id: "ai-meeting-agent", name: "AI Meeting Agent", category: "AI Agents & Multi-Agent", summary: "Automated meeting notes, action-item extraction, and summary generator.", stack: ["Python", "NLP", "LLM"] },
  { id: "ai-personal-finance-agent", name: "AI Personal Finance Agent App", category: "Banking & Finance", summary: "Smart budgeting, expense tracking, and personalized financial insights assistant.", stack: ["Python", "Streamlit", "Generative AI"], liveUrl: "https://ai-personal-finance-agent.streamlit.app/" },
  { id: "ai-photo-image-enhancer", name: "AI Photo Image Enhancer", category: "AI, ML & BI Dashboards", summary: "AI-powered image upscaling and visual enhancement tool.", stack: ["Computer Vision", "Python", "Image AI"] },
  { id: "ai-ml-model-builder", name: "AI Powered Machine Learning Model Builder", category: "AI, ML & BI Dashboards", summary: "Automated ML workflow tool for training, evaluating, and comparing models.", stack: ["Python", "Scikit-Learn", "AutoML"] },
  { id: "ai-finance-multi-agents-agno", name: "AI Powered Finance Multi Agents (Agno App)", category: "Banking & Finance", summary: "Multi-agent financial research and market analysis system built with Agno.", stack: ["Agno", "Multi-Agent AI", "Finance"] },
  { id: "ai-resume-reviewer-app", name: "AI Powered Resume Reviewer App", category: "IT, HR & Education", summary: "Automated resume critique and improvement suggestions for job seekers.", stack: ["Python", "NLP", "LLM"] },
  { id: "ai-researcher-research-saathi", name: "AI Researcher Agent (Research Saathi)", category: "RAG & Document AI", summary: "Autonomous research companion that gathers, synthesizes, and structures insights.", stack: ["Agentic AI", "Web Research", "Python"] },
  { id: "ai-resumexpert-adv-app", name: "AI ResumeXpert Analyst Adv App", category: "IT, HR & Education", summary: "Advanced ATS compatibility scoring and job-description gap analyzer.", stack: ["Python", "Streamlit", "Generative AI"], liveUrl: "https://ai-resumexpert-analyst.streamlit.app/" },
  { id: "ai-journalist-agent", name: "AI Journalist Agent", category: "Media, OTT & Sports", summary: "Automated news research, fact structuring, and editorial drafting agent.", stack: ["Python", "AI Agents", "News Pipeline"] },
  { id: "ai-lawyer-supreme-court-rag", name: "AI-LAWYER Supreme Court Judge RAG System", category: "RAG & Document AI", summary: "Specialized legal RAG system for analyzing Supreme Court judgments and precedents.", stack: ["RAG", "Vector Search", "Legal AI"] },
  { id: "ai-car-price-predictions", name: "AI-Powered Car Price Predictions", category: "Auto, Travel & Real Estate", summary: "Machine learning valuation model predicting used car market prices accurately.", stack: ["Machine Learning", "Python", "Regression"] },
  { id: "ai-pdf-insight-analyst", name: "AI-Powered PDF Insight Analyst AI Agent App", category: "RAG & Document AI", summary: "Extracts summaries, key metrics, and Q&A insights from complex PDF documents.", stack: ["Python", "PDF Parsing", "LLM"] },
  { id: "ai-voice-assistant-main", name: "AI Voice Assistant", category: "AI Agents & Multi-Agent", summary: "Hands-free voice-activated AI assistant for real-time spoken commands and answers.", stack: ["Speech-to-Text", "TTS", "Python"] },
  { id: "ambition-school-ai-automation", name: "Ambition School AI Automation", category: "IT, HR & Education", summary: "Custom school automation workflows built for Ambition Public School operations.", stack: ["School ERP", "AI Automation", "Web"], liveUrl: "https://ambition-public-school-of-excellenc.vercel.app/" },
  { id: "attendance-saathi-face", name: "Attendance Saathi.AI (Face Recognition Project)", category: "IT, HR & Education", summary: "AI facial-recognition attendance system for schools, offices, and teams.", stack: ["Computer Vision", "Face AI", "Python"] },
  { id: "blockbuster-movie-production-ai", name: "Blockbuster Movie Production AI Agent", category: "Media, OTT & Sports", summary: "Creative multi-agent assistant for script ideation, casting, and production planning.", stack: ["Multi-Agent AI", "Creative AI", "Python"] },
  { id: "bollywood-mood-playlist", name: "Bollywood Mood-Based Playlist Generator", category: "Media, OTT & Sports", summary: "Mood-driven Bollywood music recommender powered by AI.", stack: ["Python", "Streamlit", "Recommendation AI"], liveUrl: "https://bollywood-mood-based-playlist-generator-with-abhi-1.streamlit.app/" },
  { id: "breakup-recovery-ai", name: "BreakUp Recovery AI Multi Agents Project", category: "AI Agents & Multi-Agent", summary: "Supportive multi-agent wellness companion guiding emotional recovery.", stack: ["Multi-Agent AI", "Streamlit", "Python"], liveUrl: "https://breakup-recovery-ai.streamlit.app/" },
  { id: "conversational-qa-chatbot", name: "Build Conversational Q&A Chatbot", category: "AI Agents & Multi-Agent", summary: "Context-aware conversational Q&A bot with memory across multi-turn chats.", stack: ["LangChain", "Python", "LLM"] },
  { id: "career-craft-job-ai", name: "CAREER CRAFT JOB.AI", category: "IT, HR & Education", summary: "AI-powered career crafting, role matching, and job readiness platform.", stack: ["Career AI", "Python", "Web App"] },
  { id: "certificate-saathi-generator", name: "Certificate Saathi Generator.AI App", category: "IT, HR & Education", summary: "Bulk automated certificate generation tool for institutions and events.", stack: ["Python", "Automation", "Pillow"], liveUrl: "https://certificate-saathi-ai.streamlit.app/" },
  { id: "copilot-hr-agent", name: "Copilot HR Agent", category: "IT, HR & Education", summary: "AI HR copilot assisting with candidate screening, policies, and onboarding.", stack: ["HR Tech", "AI Agent", "Python"] },
  { id: "data-analyst-agent-ai", name: "Data Analyst Agent.AI", category: "AI, ML & BI Dashboards", summary: "Autonomous data analysis agent generating charts, SQL insights, and summaries.", stack: ["Python", "Data Science", "Visualization"] },
  { id: "product-launch-intelligence-agent", name: "Product Launch Intelligence Agent", category: "AI Agents & Multi-Agent", summary: "Market and competitor intelligence agent for planning product launches.", stack: ["Agentic AI", "Market Research", "Python"] },
  { id: "qa-system-llamaindex", name: "Question Answer System Using LlamaIndex", category: "RAG & Document AI", summary: "High-accuracy document indexing and Q&A pipeline built with LlamaIndex.", stack: ["LlamaIndex", "RAG", "Python"] },
  { id: "rag-haystack-mistral-pinecone", name: "RAG With Haystack, MistralAI & Pinecone", category: "RAG & Document AI", summary: "Production-grade vector search RAG pipeline combining Haystack, MistralAI, and Pinecone.", stack: ["Haystack", "MistralAI", "Pinecone"] },
  { id: "recruitment-ai-multi-agent", name: "Recruitment AI Multi Agent", category: "IT, HR & Education", summary: "Multi-agent recruitment pipeline automating resume shortlisting and interview prep.", stack: ["Multi-Agent AI", "HR Tech", "Python"] },
  { id: "resumexpert-analyst-app", name: "ResumeXpert Analyst.AI App", category: "IT, HR & Education", summary: "Smart resume evaluation and keyword optimization platform.", stack: ["Python", "NLP", "Streamlit"] },
  { id: "sehaatsaathi-ai-doctor-chatbot", name: "SehaatSaathi AI Doctor Chatbot App", category: "Healthcare", summary: "AI healthcare chatbot assisting patients with symptom guidance and care navigation.", stack: ["HealthTech", "AI Chatbot", "Python"], liveUrl: "https://sehaatsaathi.com" },
  { id: "sehatsathi-wellbeing-agent", name: "SehatSathi-Agent (Your Daily Wellbeing Companion)", category: "Healthcare", summary: "Daily wellbeing and preventive health AI companion for Sehaat Saathi.", stack: ["Agentic AI", "HealthTech", "Python"] },
  { id: "simple-rnn-imdb", name: "Simple RNN IMDB Rating Analysis & Prediction", category: "Media, OTT & Sports", summary: "Deep learning Recurrent Neural Network sentiment classifier for movie reviews.", stack: ["Deep Learning", "RNN", "NLP"] },
  { id: "smart-document-qa-action-agent", name: "Smart Document Q&A + Action Agent", category: "RAG & Document AI", summary: "Reads documents and triggers downstream actions automatically.", stack: ["RAG", "Action Agents", "Python"] },
  { id: "snapdiet-ai-app", name: "SnapDiet.AI App", category: "Healthcare", summary: "AI-powered food scanning and instant nutrition/calorie analysis app.", stack: ["Vision AI", "Healthcare", "Streamlit"], liveUrl: "https://snapdiet-ai.streamlit.app/" },
  { id: "studybot-ai-pyq", name: "StudyBot AI (College Notes & PYQ Helper Bot)", category: "IT, HR & Education", summary: "AI study assistant built over college notes and previous year question papers.", stack: ["EdTech AI", "RAG", "Python"] },
  { id: "technical-interview-ai-agents", name: "Technical Interview AI Agents", category: "IT, HR & Education", summary: "Multi-agent mock technical interviewer evaluating coding and system design answers.", stack: ["Multi-Agent AI", "EdTech", "Python"] },
  { id: "techseva-ai-researcher", name: "TechSeva AI Researcher", category: "RAG & Document AI", summary: "Internal agency AI research engine for rapid technical and market discovery.", stack: ["AI Research", "Python", "LLM"] },
  { id: "techseva-ai-services-agency", name: "TechSeva AI Services Agents Agency", category: "AI Agents & Multi-Agent", summary: "Multi-agent agency automation suite for client proposals, research, and delivery.", stack: ["Multi-Agent AI", "Automation", "Python"] },
  { id: "techseva-it-recruitment-agent", name: "TechSeva IT Recruitment Agent (AI Multi Agent)", category: "IT, HR & Education", summary: "End-to-end IT recruitment screening and candidate matching multi-agent system.", stack: ["Multi-Agent AI", "Recruitment", "Python"] },
  { id: "top-stocks-full-analysis", name: "TOP-STOCKS-FULL-ANALYSIS-RECOMMENDATION", category: "Banking & Finance", summary: "Automated stock market fundamental/technical analysis and recommendation system.", stack: ["FinTech AI", "Data Analytics", "Python"] },
];

function makeProject(
  id: string,
  name: string,
  category: Exclude<ProjectCategory, "All">,
  summary: string,
  stack: string[]
): DeveloperProject {
  return { id, name, category, summary, stack };
}

const top100Projects: DeveloperProject[] = [
  // Healthcare (1-16)
  makeProject("top-1", "Heart Disease Detection & Prediction", "Healthcare", "Predictive ML diagnostic model assessing cardiovascular risk from clinical vitals.", ["Python", "Scikit-Learn", "Healthcare ML"]),
  makeProject("top-2", "Breast Cancer Prediction", "Healthcare", "Diagnostic classification model distinguishing benign vs malignant tumor features.", ["Python", "ML", "Medical AI"]),
  makeProject("top-3", "Cervical Cancer Prediction", "Healthcare", "Early risk screening model built on clinical and patient history factors.", ["Python", "Classification", "Healthcare"]),
  makeProject("top-4", "Diabetes Prediction", "Healthcare", "Predictive analytics tool estimating diabetes risk from glucose, BMI, and metabolic markers.", ["Python", "ML", "Streamlit"]),
  makeProject("top-5", "Kidney Disease Prediction", "Healthcare", "Chronic kidney disease detection model using blood and renal panel indicators.", ["Python", "Machine Learning", "HealthTech"]),
  makeProject("top-6", "Liver Disease Prediction", "Healthcare", "Clinical decision-support classifier for early liver disorder detection.", ["Python", "ML", "Clinical Data"]),
  makeProject("top-7", "Parkinson's Disease Detection", "Healthcare", "Voice and biomedical signal analysis model for early Parkinson's screening.", ["Python", "Signal ML", "Healthcare"]),
  makeProject("top-8", "Thyroid Disease Detection", "Healthcare", "Multi-class ML classifier identifying hypo/hyperthyroid conditions from lab values.", ["Python", "ML", "Diagnostics"]),
  makeProject("top-9", "Fever Diagnosis Prediction", "Healthcare", "Symptom-based clinical triage model for differential fever diagnosis.", ["Python", "NLP/ML", "HealthTech"]),
  makeProject("top-10", "Medicine Recommendation System", "Healthcare", "Intelligent recommendation engine suggesting medicines and precautions from symptoms.", ["Python", "Recommendation", "Healthcare"]),
  makeProject("top-11", "Cancer Medical Treatment Prediction", "Healthcare", "Predictive modeling for personalized oncology treatment pathway insights.", ["Python", "Data Science", "Healthcare"]),
  makeProject("top-12", "Medical Appointments Analysis", "Healthcare", "Hospital scheduling analytics identifying no-show patterns and slot optimization.", ["Python", "EDA", "Operations"]),
  makeProject("top-13", "Covid-19 Analysis & Prediction", "Healthcare", "Time-series epidemiological dashboard and case trend forecasting.", ["Python", "Time Series", "Visualization"]),
  makeProject("top-14", "Depression & Suicide Risk Detection", "Healthcare", "NLP sentiment and behavioral risk detection model for mental health support.", ["Python", "NLP", "Mental Health AI"]),
  makeProject("top-15", "Healthcare Data Analysis", "Healthcare", "Comprehensive hospital KPI, patient demographic, and cost analytics suite.", ["Python", "SQL", "Analytics"]),
  makeProject("top-16", "Medical Charges Analysis (Smokers vs Non-Smokers)", "Healthcare", "Insurance cost modeling comparing lifestyle risk factors and medical billing.", ["Python", "Regression", "Health Insurance"]),

  // Banking & Finance (17-25)
  makeProject("top-17", "Credit Card Fraud Detection", "Banking & Finance", "Real-time anomaly detection flagging fraudulent credit card transactions.", ["Python", "Imbalanced ML", "FinTech"]),
  makeProject("top-18", "Online Payment Fraud Detection", "Banking & Finance", "Digital payment security model detecting suspicious UPI and wallet transfers.", ["Python", "Fraud ML", "FinTech"]),
  makeProject("top-19", "Bank Customer Churn Prediction", "Banking & Finance", "Predictive retention model identifying high-risk banking customers before exit.", ["Python", "XGBoost", "Banking"]),
  makeProject("top-20", "HDFC Loan Application Status Tracker", "Banking & Finance", "End-to-end loan pipeline tracking and underwriting status analytics.", ["Python", "FinTech", "Workflow"]),
  makeProject("top-21", "Loan Prediction System", "Banking & Finance", "Automated applicant eligibility scoring based on credit and income features.", ["Python", "Scikit-Learn", "Banking"]),
  makeProject("top-22", "Loan Approval Prediction", "Banking & Finance", "Risk classification engine streamlining personal and business loan approvals.", ["Python", "ML", "FinTech"]),
  makeProject("top-23", "Company Loan Approval Case Study", "Banking & Finance", "Commercial lending analytics and corporate creditworthiness evaluation.", ["Python", "Data Analytics", "Finance"]),
  makeProject("top-24", "Gold Price Prediction", "Banking & Finance", "Commodity price forecasting using macroeconomic indicators and time-series ML.", ["Python", "Time Series", "Finance"]),
  makeProject("top-25", "Bitcoin Dashboard (Power BI)", "Banking & Finance", "Interactive Power BI crypto market tracker with volatility and volume KPIs.", ["Power BI", "DAX", "Crypto Analytics"]),

  // E-Commerce & Retail (26-40)
  makeProject("top-26", "Amazon Sales Analysis", "E-Commerce & Retail", "Marketplace revenue, category performance, and regional sales insights.", ["Python", "Pandas", "E-Commerce"]),
  makeProject("top-27", "Amazon Kindle Review Sentiment Analysis", "E-Commerce & Retail", "NLP sentiment pipeline analyzing thousands of Kindle reader reviews.", ["Python", "NLP", "Sentiment AI"]),
  makeProject("top-28", "Flipkart Sales Analysis", "E-Commerce & Retail", "Deep-dive analytics on Flipkart product categories, discounts, and order volume.", ["Python", "Data Visualization", "Retail"]),
  makeProject("top-29", "Flipkart Customer Sentiment Analysis", "E-Commerce & Retail", "Automated review mining to surface product quality and delivery feedback.", ["Python", "NLP", "Customer Insights"]),
  makeProject("top-30", "Flipkart App Order Analysis", "E-Commerce & Retail", "Mobile order funnel, cancellation, and repeat-purchase behavior analytics.", ["Python", "SQL", "E-Commerce"]),
  makeProject("top-31", "E-Commerce Sales Analysis", "E-Commerce & Retail", "End-to-end online store cohort, margin, and conversion funnel analysis.", ["Python", "BI", "E-Commerce"]),
  makeProject("top-32", "Diwali Sales Analysis", "E-Commerce & Retail", "Festive season consumer spending analysis by state, age group, and category.", ["Python", "EDA", "Retail"]),
  makeProject("top-33", "Walmart Sales Analysis", "E-Commerce & Retail", "Multi-store retail demand forecasting across holidays and markdowns.", ["Python", "Forecasting", "Retail"]),
  makeProject("top-34", "BigMart Sales Prediction", "E-Commerce & Retail", "Outlet-level SKU sales prediction using store size and product visibility.", ["Python", "Regression ML", "Retail"]),
  makeProject("top-35", "BigBasket Analysis", "E-Commerce & Retail", "Grocery basket analysis, SKU pricing, and category assortment insights.", ["Python", "Market Basket", "E-Commerce"]),
  makeProject("top-36", "Black Friday Sales Feature Engineering", "E-Commerce & Retail", "High-impact feature engineering pipeline for peak-sale purchase prediction.", ["Python", "Feature Engineering", "ML"]),
  makeProject("top-37", "Mall Customer Sentiment Analysis", "E-Commerce & Retail", "Retail shopper segmentation and sentiment clustering for targeted marketing.", ["Python", "Clustering", "Retail"]),
  makeProject("top-38", "ShopTelligence Trend Strategy Analysis", "E-Commerce & Retail", "Retail trend intelligence identifying winning products and pricing moves.", ["Python", "Strategy Analytics", "Commerce"]),
  makeProject("top-39", "Customer Retention Analyzer", "E-Commerce & Retail", "RFM segmentation and churn-risk analyzer boosting repeat D2C orders.", ["Python", "RFM Analytics", "CRM"]),
  makeProject("top-40", "Diamond Price Prediction", "E-Commerce & Retail", "Precision pricing regression model based on carat, cut, color, and clarity.", ["Python", "Regression", "Luxury Retail"]),

  // Food & Restaurant (41-45)
  makeProject("top-41", "Zomato App Order Analysis", "Food & Hospitality", "Food delivery trend analysis covering ratings, cuisines, and city hotspots.", ["Python", "EDA", "FoodTech"]),
  makeProject("top-42", "Food Delivery Cost & Profitability Analysis", "Food & Hospitality", "Unit economics dashboard analyzing commissions, discounts, and order margins.", ["Python", "Profitability", "FoodTech"]),
  makeProject("top-43", "Restaurant & Cafe Management System", "Food & Hospitality", "Custom table, menu, billing, and kitchen order management software.", ["Web App", "POS", "Hospitality"]),
  makeProject("top-44", "Restaurant Geographical Analysis", "Food & Hospitality", "Location intelligence mapping restaurant density, pricing, and demand zones.", ["Python", "Geo Analytics", "Hospitality"]),
  makeProject("top-45", "Pizza Price Prediction", "Food & Hospitality", "Menu pricing estimator modeling size, toppings, and outlet tiers.", ["Python", "Regression", "FoodTech"]),

  // Media, OTT & Social (46-57)
  makeProject("top-46", "Netflix Movie Recommendation System", "Media, OTT & Sports", "Content-based and collaborative filtering engine for personalized OTT picks.", ["Python", "NLP", "Recommender"]),
  makeProject("top-47", "Netflix Movies & TV Shows Dashboard", "Media, OTT & Sports", "Interactive catalog dashboard exploring release trends, genres, and countries.", ["Power BI / Python", "OTT Analytics"]),
  makeProject("top-48", "Hotstar & Netflix Case Study", "Media, OTT & Sports", "Comparative OTT platform strategy, content library, and growth analysis.", ["Python", "Case Study", "Media"]),
  makeProject("top-49", "Amazon Prime Analysis", "Media, OTT & Sports", "Streaming library breakdown across ratings, genres, and audience segments.", ["Python", "EDA", "OTT"]),
  makeProject("top-50", "IMDB Review Sentiment Analysis", "Media, OTT & Sports", "NLP classifier predicting positive vs negative audience sentiment on reviews.", ["Python", "NLP", "Deep Learning"]),
  makeProject("top-51", "IMDB Movie Data Analysis", "Media, OTT & Sports", "Box office revenue, director, and rating correlation analytics.", ["Python", "Data Science", "Media"]),
  makeProject("top-52", "Movie Recommendation System", "Media, OTT & Sports", "Cosine-similarity movie discovery engine with poster and metadata sync.", ["Python", "Streamlit", "ML"]),
  makeProject("top-53", "Instagram Reach Analysis", "Media, OTT & Sports", "Creator growth analytics tracking impressions, hashtags, and reel engagement.", ["Python", "Social Analytics", "Growth"]),
  makeProject("top-54", "Elon Musk Twitter Sentiment Analysis", "Media, OTT & Sports", "Real-time social text mining and polarity tracking on viral posts.", ["Python", "NLP", "Social Media"]),
  makeProject("top-55", "Social Media Addiction Analysis", "Media, OTT & Sports", "Behavioral data study analyzing screen-time habits and engagement drivers.", ["Python", "EDA", "Behavioral Data"]),
  makeProject("top-56", "Marvel Data Analysis", "Media, OTT & Sports", "Franchise box office, character, and release timeline analytics.", ["Python", "Visualization", "Entertainment"]),
  makeProject("top-57", "Avatar: The Last Airbender Analysis", "Media, OTT & Sports", "Episode rating, character dialogue, and audience sentiment exploration.", ["Python", "Text Mining", "Media"]),

  // Sports & Gaming (58-65)
  makeProject("top-58", "IPL 2025 Auction Strategy Analysis", "Media, OTT & Sports", "Player valuation, squad balance, and bidding strategy analytics for IPL 2025.", ["Python", "Sports Analytics", "Cricket"]),
  makeProject("top-59", "TATA IPL Match Analysis", "Media, OTT & Sports", "Ball-by-ball match insights, toss impact, and venue scoring trends.", ["Python", "EDA", "Cricket"]),
  makeProject("top-60", "T20 World Cup 2026 Analysis", "Media, OTT & Sports", "Tournament team strength, player form, and matchup analytics.", ["Python", "Sports BI", "Cricket"]),
  makeProject("top-61", "Asia Cup 2023 Prediction", "Media, OTT & Sports", "Match outcome and tournament performance prediction using historical stats.", ["Python", "ML", "Cricket"]),
  makeProject("top-62", "Cricket Score Prediction", "Media, OTT & Sports", "Live first-innings T20 score predictor based on overs, wickets, and run rate.", ["Python", "Regression ML", "Sports"]),
  makeProject("top-63", "Cricket T20 Web Scraping Analysis", "Media, OTT & Sports", "Automated cricket stats scraper and player performance analytics pipeline.", ["Python", "Web Scraping", "Sports"]),
  makeProject("top-64", "Football Data Analysis", "Media, OTT & Sports", "League standings, player xG, and tactical match analytics.", ["Python", "Sports Analytics", "Football"]),
  makeProject("top-65", "PUBG Game Analysis", "Media, OTT & Sports", "Player survival, weapon strategy, and match win-rate prediction.", ["Python", "Gaming ML", "Analytics"]),

  // Automobile, Travel & Hospitality (66-73)
  makeProject("top-66", "Electric Vehicle Analysis & Prediction", "Auto, Travel & Real Estate", "EV adoption trends, battery range analytics, and market growth forecasting.", ["Python", "EV Analytics", "Forecasting"]),
  makeProject("top-67", "New Car Price Prediction", "Auto, Travel & Real Estate", "Automotive pricing model estimating showroom value from specs and features.", ["Python", "ML", "Automotive"]),
  makeProject("top-68", "Chinese Car Price Prediction", "Auto, Travel & Real Estate", "Cross-market car pricing analysis across engine, body, and brand tiers.", ["Python", "Regression", "Automotive"]),
  makeProject("top-69", "Car Fuel Economy Analysis", "Auto, Travel & Real Estate", "MPG/mileage efficiency modeling across vehicle weight, cylinders, and fuel type.", ["Python", "EDA", "Automotive"]),
  makeProject("top-70", "Flight Price Prediction", "Auto, Travel & Real Estate", "Dynamic airfare predictor modeling route, airline, stops, and booking lead time.", ["Python", "ML", "TravelTech"]),
  makeProject("top-71", "Airlines Data Analysis (SQL + Python)", "Auto, Travel & Real Estate", "End-to-end SQL + Python aviation analytics on delays, routes, and load factors.", ["SQL", "Python", "Aviation"]),
  makeProject("top-72", "Hotel Booking Analysis", "Auto, Travel & Real Estate", "Hospitality cancellation prediction, ADR trends, and seasonal occupancy analytics.", ["Python", "Hospitality BI", "EDA"]),
  makeProject("top-73", "Holiday Package Prediction", "Auto, Travel & Real Estate", "Traveler propensity model predicting holiday package purchases for tour agencies.", ["Python", "Classification", "TravelTech"]),

  // Real Estate (74-75)
  makeProject("top-74", "Real Estate Price Prediction", "Auto, Travel & Real Estate", "Property valuation model factoring location, area, amenities, and market trends.", ["Python", "Regression ML", "PropTech"]),
  makeProject("top-75", "House Price Prediction", "Auto, Travel & Real Estate", "Residential home price estimator built for buyers, brokers, and developers.", ["Python", "XGBoost", "PropTech"]),

  // IT, HR & Jobs (76-82 including Education)
  makeProject("top-76", "IT Employee Salary Prediction", "IT, HR & Education", "Compensation benchmarking model across skills, experience, and city tiers.", ["Python", "HR Analytics", "ML"]),
  makeProject("top-77", "IT Job Demand 2030 Prediction", "IT, HR & Education", "Future tech workforce forecasting across AI, cloud, and engineering roles.", ["Python", "Forecasting", "Career Tech"]),
  makeProject("top-78", "LinkedIn Data Jobs Analysis", "IT, HR & Education", "Job market scraper & analyzer highlighting top in-demand data and AI skills.", ["Python", "Job Analytics", "NLP"]),
  makeProject("top-79", "TCS Company Dashboard (Power BI)", "IT, HR & Education", "Enterprise Power BI financial and stock performance dashboard for TCS.", ["Power BI", "DAX", "Enterprise BI"]),
  makeProject("top-80", "Accenture Data Analytics", "IT, HR & Education", "Consulting-grade content and social trend analytics simulation.", ["SQL", "Python", "Analytics"]),
  makeProject("top-81", "Top 100 Indian Universities Analysis", "IT, HR & Education", "Higher-education ranking, placement, and regional distribution analytics.", ["Python", "EdTech BI", "EDA"]),
  makeProject("top-82", "Student Grade System", "IT, HR & Education", "Automated academic grading, GPA calculation, and student performance portal.", ["Web / Python", "EdTech", "ERP"]),

  // Government, Agriculture, Weather & Telecom (83-88)
  makeProject("top-83", "Election Result 2024 Analysis", "Gov, Agri & Weather", "Constituency-level vote share, swing, and political outcome analytics.", ["Python", "Geo/EDA", "Public Data"]),
  makeProject("top-84", "China GDP Analysis", "Gov, Agri & Weather", "Macroeconomic GDP growth trajectory and sector contribution analysis.", ["Python", "Macroeconomics", "BI"]),
  makeProject("top-85", "India Crop Production Analysis", "Gov, Agri & Weather", "State-wise agricultural yield, season, and crop productivity insights.", ["Python", "AgriTech", "EDA"]),
  makeProject("top-86", "Weather Condition Prediction", "Gov, Agri & Weather", "Classification model predicting daily weather states from atmospheric metrics.", ["Python", "ML", "Meteorology"]),
  makeProject("top-87", "Rainfall Forecasting", "Gov, Agri & Weather", "Seasonal precipitation forecasting supporting agriculture and water planning.", ["Python", "Time Series", "AgriTech"]),
  makeProject("top-88", "Network Signal Quality & Performance Analysis", "Gov, Agri & Weather", "Telecom signal strength, latency, and tower coverage diagnostics.", ["Python", "Telecom BI", "Network"]),

  // AI, Software & Business Solutions (89-100)
  makeProject("top-89", "AI Agent Code Generator", "AI, ML & BI Dashboards", "Autonomous coding agent generating clean boilerplate and utility scripts.", ["Agentic AI", "LLM", "Python"]),
  makeProject("top-90", "Python Agentic AI", "AI, ML & BI Dashboards", "Multi-tool autonomous Python agents executing real-world workflows.", ["Python", "Agentic AI", "Tool Use"]),
  makeProject("top-91", "LangChain AI Projects", "AI, ML & BI Dashboards", "Suite of RAG, memory, and tool-calling applications built on LangChain.", ["LangChain", "Python", "LLMs"]),
  makeProject("top-92", "AI Helping Chatbot", "AI, ML & BI Dashboards", "24/7 customer support and FAQ assistant tailored for business websites.", ["Python", "Chatbot", "AI"]),
  makeProject("top-93", "Gender & Age Detection (Computer Vision)", "AI, ML & BI Dashboards", "Real-time OpenCV deep learning model estimating age group and gender.", ["OpenCV", "Deep Learning", "Vision AI"]),
  makeProject("top-94", "Fake News Detection", "AI, ML & BI Dashboards", "NLP classification pipeline verifying news credibility and flagging misinformation.", ["Python", "NLP", "TF-IDF / ML"]),
  makeProject("top-95", "Book Recommendation System", "AI, ML & BI Dashboards", "Collaborative filtering book discovery engine for readers and libraries.", ["Python", "Recommender", "Streamlit"]),
  makeProject("top-96", "Laptop Recommendation System", "AI, ML & BI Dashboards", "Smart hardware advisor matching specs, budget, and use-case.", ["Python", "ML", "E-Commerce"]),
  makeProject("top-97", "Hybrid Recommendation System", "AI, ML & BI Dashboards", "Combines content-based and collaborative filtering for high-accuracy recommendations.", ["Python", "Hybrid ML", "RecSys"]),
  makeProject("top-98", "Live Chat App", "AI, ML & BI Dashboards", "Real-time WebSocket messaging application with instant rooms and presence.", ["WebSockets", "React / Node", "Real-Time"]),
  makeProject("top-99", "Customer Churn Dashboard (Power BI)", "AI, ML & BI Dashboards", "Executive Power BI retention cockpit tracking churn drivers and LTV.", ["Power BI", "DAX", "Retention BI"]),
  makeProject("top-100", "Google Play Store Data Analysis", "AI, ML & BI Dashboards", "App category, rating, pricing, and install trend analytics across Play Store.", ["Python", "App Analytics", "EDA"]),
];

export const developerProjects: DeveloperProject[] = [
  ...featured45Projects,
  ...top100Projects,
];
