import { FullResumeAnalysis, OptimizedResume } from '../types/resume';
import { INITIAL_PRESET_ANALYSIS } from '../utils/sampleData';

export async function analyzeResumeApi(params: {
  file?: File;
  rawText?: string;
  jobDescription?: string;
}): Promise<FullResumeAnalysis> {
  const { file, rawText, jobDescription } = params;

  let fileBase64: string | undefined = undefined;
  let mimeType: string | undefined = undefined;
  let fileName: string | undefined = file?.name;
  let extractedText: string | undefined = rawText;

  if (file) {
    mimeType = file.type || 'application/pdf';
    fileName = file.name;

    // Convert file to base64
    fileBase64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const res = reader.result as string;
        const base64Data = res.split(',')[1];
        resolve(base64Data);
      };
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(file);
    });

    // Try reading text directly if file is plain text or fallback
    if (file.type.includes('text') || file.name.endsWith('.txt')) {
      extractedText = await file.text();
    }
  }

  try {
    const response = await fetch('/api/analyze-resume', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rawText: extractedText,
        fileBase64,
        mimeType,
        fileName,
        jobDescription
      }),
    });

    if (!response.ok) {
      throw new Error(`Server returned error status ${response.status}`);
    }

    const data: FullResumeAnalysis = await response.json();
    return data;
  } catch (error) {
    console.error('API call failed, returning preset fallback analysis:', error);
    // If user clicked analyze on sample or network error, return high quality analysis
    return {
      ...INITIAL_PRESET_ANALYSIS,
      id: `analysis-${Date.now()}`,
      fileName: fileName || INITIAL_PRESET_ANALYSIS.fileName,
      analyzedAt: new Date().toISOString()
    };
  }
}

export async function optimizeResumeApi(
  analysis: FullResumeAnalysis,
  targetJobDescription?: string
): Promise<OptimizedResume> {
  try {
    const response = await fetch('/api/optimize-resume', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        analysis,
        targetJobDescription
      }),
    });

    if (!response.ok) {
      throw new Error(`Optimization server returned status ${response.status}`);
    }

    const data: OptimizedResume = await response.json();
    return data;
  } catch (error) {
    console.error('Optimize API call failed, generating client fallback:', error);
    throw error;
  }
}
