import React, { useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { GoogleGenAI } from "@google/genai";

// --- Types ---
type WasteCategory = 'Green' | 'Yellow' | 'Red' | 'Grey' | null;

interface AnalysisResult {
  imageId: string;
  category: string;
  color: string;
  logic: string;
  rawText: string;
}

// --- Components ---

const Header = () => (
  <header className="bg-emerald-700 text-white py-6 shadow-md">
    <div className="container mx-auto px-4 text-center">
      <h1 className="text-3xl font-bold flex items-center justify-center gap-3">
        <i className="fa-solid fa-leaf"></i>
        Eco–Sort Visual Classifier
      </h1>
      <p className="mt-2 text-emerald-100 opacity-90">
        AI-powered assistant for precise waste classification
      </p>
    </div>
  </header>
);

const ReferenceCard = ({ 
  color, 
  title, 
  icon, 
  description, 
  examples,
  borderColor,
  iconColor,
  bgColor,
  imageUrl
}: { 
  color: string, 
  title: string, 
  icon: string, 
  description: string, 
  examples: string,
  borderColor: string,
  iconColor: string,
  bgColor: string,
  imageUrl: string
}) => (
  <div className={`flex flex-col h-full bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow border-t-4 ${borderColor}`}>
    <div className="h-48 overflow-hidden relative group">
      <img src={imageUrl} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-black bg-opacity-5 group-hover:bg-opacity-0 transition-opacity"></div>
    </div>
    <div className={`p-5 flex-1 flex flex-col ${bgColor}`}>
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${iconColor} bg-white shadow-sm text-lg`}>
          <i className={`fa-solid ${icon}`}></i>
        </div>
        <h3 className="font-bold text-gray-800 text-lg">{title}</h3>
      </div>
      <p className="text-sm text-gray-700 mb-3 font-medium leading-relaxed">{description}</p>
      <div className="mt-auto pt-3 border-t border-gray-200 border-opacity-60">
        <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Examples:</p>
        <p className="text-sm text-gray-600 italic">{examples}</p>
      </div>
    </div>
  </div>
);

const ReferenceSection = () => (
  <section className="mt-16 max-w-6xl mx-auto px-4 mb-12">
    <div className="text-center mb-10">
      <h2 className="text-3xl font-bold text-gray-800">Reference Guide</h2>
      <p className="text-gray-500 mt-2 text-lg">Visual examples to help you classify waste correctly</p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <ReferenceCard 
        color="Green"
        title="Green (Recycle)"
        icon="fa-recycle"
        description="Clean, dry, recyclable items like plastic, glass, and paper."
        examples="Plastic bottles, clean cans, cardboard, office paper."
        borderColor="border-green-500"
        iconColor="text-green-600"
        bgColor="bg-green-50"
        imageUrl="https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?auto=format&fit=crop&w=500&q=80"
      />
      <ReferenceCard 
        color="Yellow"
        title="Yellow (Compost)"
        icon="fa-apple-whole"
        description="Organic material and food waste suitable for composting."
        examples="Fruit peels, vegetable scraps, leftover food, greasy pizza boxes."
        borderColor="border-yellow-400"
        iconColor="text-yellow-600"
        bgColor="bg-yellow-50"
        imageUrl="https://images.unsplash.com/photo-1595878715977-2e8f8df85736?auto=format&fit=crop&w=500&q=80"
      />
      <ReferenceCard 
        color="Red"
        title="Red (Hazard)"
        icon="fa-triangle-exclamation"
        description="Dangerous or unsafe waste that requires special handling."
        examples="Batteries, electronics, chemicals, medical waste, lightbulbs."
        borderColor="border-red-500"
        iconColor="text-red-600"
        bgColor="bg-red-50"
        imageUrl="https://images.unsplash.com/photo-1619551730070-5b85a3c6d7a5?auto=format&fit=crop&w=500&q=80"
      />
      <ReferenceCard 
        color="Grey"
        title="Grey (Trash)"
        icon="fa-trash-can"
        description="Non-recyclable items or anything that doesn't fit other categories."
        examples="Chip bags, mixed packaging, wrappers, diapers, blurry items."
        borderColor="border-gray-500"
        iconColor="text-gray-600"
        bgColor="bg-gray-50"
        imageUrl="https://images.unsplash.com/photo-1530587191325-3f425152c1a0?auto=format&fit=crop&w=500&q=80"
      />
    </div>
  </section>
);

const ResultCard = ({ result }: { result: AnalysisResult }) => {
  let borderColor = 'border-gray-300';
  let headerColor = 'bg-gray-100 text-gray-800';
  let icon = 'fa-trash-can';

  const catLower = result.category.toLowerCase();
  if (catLower.includes('green') || catLower.includes('recycle')) {
    borderColor = 'border-green-500';
    headerColor = 'bg-green-600 text-white';
    icon = 'fa-recycle';
  } else if (catLower.includes('yellow') || catLower.includes('compost')) {
    borderColor = 'border-yellow-400';
    headerColor = 'bg-yellow-500 text-white';
    icon = 'fa-apple-whole';
  } else if (catLower.includes('red') || catLower.includes('hazard')) {
    borderColor = 'border-red-500';
    headerColor = 'bg-red-600 text-white';
    icon = 'fa-triangle-exclamation';
  }

  return (
    <div className={`mt-8 w-full max-w-2xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden border-2 ${borderColor}`}>
      <div className={`${headerColor} px-6 py-4 flex items-center justify-between`}>
        <h2 className="text-xl font-bold flex items-center gap-2">
          <i className={`fa-solid ${icon}`}></i>
          Classification Result
        </h2>
        <span className="text-sm font-mono opacity-80">{result.imageId}</span>
      </div>
      <div className="p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Waste Category</h3>
            <p className="text-lg font-bold text-gray-800">{result.category}</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Flag Color</h3>
            <div className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full inline-block shadow-sm ${
                 result.color.toLowerCase().includes('green') ? 'bg-green-500' :
                 result.color.toLowerCase().includes('yellow') ? 'bg-yellow-400' :
                 result.color.toLowerCase().includes('red') ? 'bg-red-600' : 'bg-gray-500'
              }`}></span>
              <p className="text-lg font-bold text-gray-800">{result.color}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Decision Logic</h3>
          <p className="text-gray-700 leading-relaxed">{result.logic}</p>
        </div>
      </div>
    </div>
  );
};

// --- Main Application ---

const App = () => {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      setResult(null);
      setError(null);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const selectedFile = e.dataTransfer.files?.[0];
    if (selectedFile && selectedFile.type.startsWith('image/')) {
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      setResult(null);
      setError(null);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const fileToGenerativePart = async (file: File) => {
    return new Promise<{ inlineData: { data: string; mimeType: string } }>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Data = reader.result as string;
        const base64Content = base64Data.split(',')[1];
        resolve({
          inlineData: {
            data: base64Content,
            mimeType: file.type,
          },
        });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setIsLoading(true);
    setError(null);

    try {
      const imagePart = await fileToGenerativePart(file);
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const prompt = `
        You are an AI-powered waste classification assistant named "Eco–Sort Visual Classifier".
        
        Your task is to analyze the uploaded image of waste material and classify it into the correct waste category to help waste management employees.
        
        WASTE CATEGORIES:
        1. Green (Recycle) – clean, dry, recyclable items (plastic bottles, cans, paper without food).
        2. Yellow (Compost) – organic or food waste (fruit peels, leftover food, greasy boxes).
        3. Red (Hazard) – dangerous waste (batteries, chemicals, medical waste, electronics).
        4. Grey (Trash) – non-recyclable, unclear, or low-quality images.
        
        CLASSIFICATION RULES:
        - If the image is unclear, blurry, or object cannot be confidently identified → Grey (Trash).
        - If the item is organic or food-related → Yellow (Compost).
        - If the item is clean plastic/paper/glass → Green (Recycle).
        - If the item is dangerous or unsafe → Red (Hazard).
        
        Return the result in the following structured format exactly:
        
        Image ID: [Generate a random short ID e.g., #A123]
        Waste Category: [Category Name]
        Flag Color: [Green/Yellow/Red/Grey]
        Decision Logic: [Brief explanation of why this category was chosen based on visual features]
        
        Do not guess aggressively. If unsure, apply the Default Rule (Grey – Trash).
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [imagePart, { text: prompt }],
        },
      });

      const text = response.text || '';
      
      // Simple parsing logic
      const idMatch = text.match(/Image ID:\s*(.+)/i);
      const catMatch = text.match(/Waste Category:\s*(.+)/i);
      const colorMatch = text.match(/Flag Color:\s*(.+)/i);
      const logicMatch = text.match(/Decision Logic:\s*(.+)/i); // Basic single line match, might need more robust parsing if multiline

      // If robust parsing fails, just display what we got or default to Grey
      const parsedResult: AnalysisResult = {
        imageId: idMatch ? idMatch[1].trim() : '#UNKNOWN',
        category: catMatch ? catMatch[1].trim() : 'Unknown',
        color: colorMatch ? colorMatch[1].trim() : 'Grey',
        logic: logicMatch ? logicMatch[1].trim() : text, // Fallback to full text if logic not found
        rawText: text
      };

      setResult(parsedResult);

    } catch (err: any) {
      console.error(err);
      setError("Failed to analyze image. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      <Header />

      <main className="container mx-auto px-4 pt-10">
        
        {/* Upload Section */}
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md">
          <div 
            className="border-2 border-dashed border-emerald-200 rounded-lg p-8 text-center bg-emerald-50/50 hover:bg-emerald-50 transition-colors cursor-pointer"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => fileInputRef.current?.click()}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*"
              onChange={handleFileChange}
            />
            
            {previewUrl ? (
              <div className="relative inline-block">
                <img 
                  src={previewUrl} 
                  alt="Upload preview" 
                  className="max-h-64 rounded-lg shadow-sm mx-auto" 
                />
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setFile(null);
                    setPreviewUrl(null);
                    setResult(null);
                  }}
                  className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 shadow-md"
                >
                  <i className="fa-solid fa-times"></i>
                </button>
              </div>
            ) : (
              <div className="space-y-4 py-8">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl">
                  <i className="fa-solid fa-cloud-arrow-up"></i>
                </div>
                <div>
                  <p className="text-lg font-medium text-gray-700">Drag & drop waste image here</p>
                  <p className="text-sm text-gray-500 mt-1">or click to browse</p>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={handleAnalyze}
              disabled={!file || isLoading}
              className={`
                px-8 py-3 rounded-full font-bold text-lg shadow-lg transition-all transform hover:-translate-y-0.5 min-w-[220px] flex justify-center items-center mx-auto
                ${!file || isLoading 
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 active:translate-y-0'
                }
              `}
            >
              {isLoading ? (
                <svg className="animate-spin h-7 w-7 text-gray-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <span className="flex items-center gap-2">
                  <i className="fa-solid fa-wand-magic-sparkles"></i>
                  Classify Waste
                </span>
              )}
            </button>
          </div>
          
          {error && (
            <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg flex items-center gap-3">
               <i className="fa-solid fa-circle-exclamation"></i>
               {error}
            </div>
          )}
        </div>

        {/* Result Section */}
        {result && <ResultCard result={result} />}

        {/* Reference Section */}
        <ReferenceSection />

      </main>
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
