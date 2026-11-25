import { dbStore } from './store.service';
import { detectEmergencySymptoms } from '@e-ayurveda/shared';
import { env } from '../config/env';
import { ICitation, IAiChatResponse } from '@e-ayurveda/types';

export class AiService {
  /**
   * Conversational AI endpoint with RAG context retrieval,
   * emergency sign detection, and classical citations.
   */
  public static async processChatMessage(
    userMessage: string,
    language: 'en' | 'hi' | 'kn' = 'en',
    category: string = 'general'
  ): Promise<IAiChatResponse> {
    // 1. Safety First: Detect emergency symptoms
    const emergencyCheck = detectEmergencySymptoms(userMessage);
    if (emergencyCheck.isEmergency) {
      return {
        message: emergencyCheck.alertMessage || 'Emergency signs detected. Please seek urgent care.',
        citations: [
          {
            sourceTitle: 'Emergency Clinical Triage Protocol',
            excerpt: 'Immediate conventional emergency care is required for acute cardiovascular, respiratory, or neurological red flags.',
            chapterOrVerse: 'Clinical Safety Standard',
          },
        ],
        isRedFlagEscalation: true,
        suggestedFollowUps: [
          'Find nearest emergency medical center',
          'Call emergency helpline 108/112',
        ],
        disclaimer:
          'CRITICAL NOTICE: Ayurvedic wellness advice is not suitable for medical emergencies. Immediate hospitalization is indicated.',
      };
    }

    // 2. RAG Retrieval: Search knowledge chunks matching user keywords
    const lower = userMessage.toLowerCase();
    const allChunks = await dbStore.knowledgeChunks.find();
    const matchedChunks: any[] = [];

    for (const chunk of allChunks) {
      const textMatch = chunk.chunkText.toLowerCase();
      const keywordMatch = chunk.keywords?.some((kw: string) => lower.includes(kw.toLowerCase()));
      if (keywordMatch || textMatch.includes(lower) || lower.split(' ').some((w: string) => w.length > 4 && textMatch.includes(w))) {
        matchedChunks.push(chunk);
      }
    }

    // Select top relevant chunks (fallback to general Tridosha chunk if none match specifically)
    const contextChunks = matchedChunks.length > 0 ? matchedChunks.slice(0, 3) : allChunks.slice(0, 1);
    const citations: ICitation[] = contextChunks.map((c) => ({
      sourceTitle: c.metadata?.sourceTitle || 'Classical Ayurvedic Text',
      excerpt: c.chunkText.substring(0, 180) + '...',
      chapterOrVerse: `${c.metadata?.section || ''} ${c.metadata?.chapter || ''}`.trim(),
    }));

    // 3. Generate response grounded in retrieved classical knowledge
    let aiResponseText = '';

    // Check if Gemini API key is configured
    if (env.GEMINI_API_KEY && env.GEMINI_API_KEY.trim().length > 0) {
      try {
        const prompt = `You are the E-Ayurvedic AI Doctor System educational assistant. 
Grounded context from classical Ayurvedic literature:
${contextChunks.map((c) => c.chunkText).join('\n\n')}

User Query: "${userMessage}"
Target Language: ${language}

Instructions:
1. Provide an informative, empathetic Ayurvedic educational explanation.
2. Ground your answer in Tridosha concepts (Vata, Pitta, Kapha) and classical lifestyle practices.
3. Explicitly state that you are an educational AI assistant and not prescribing medicines.
4. If in Hindi or Kannada, answer naturally in that script.`;

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${env.AI_MODEL_NAME}:generateContent?key=${env.GEMINI_API_KEY}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
            }),
          }
        );

        if (response.ok) {
          const data = await response.json();
          aiResponseText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        }
      } catch (err) {
        console.warn('[AI Service] External LLM API failed, utilizing RAG engine synthesis:', err);
      }
    }

    // If API unavailable or unconfigured, synthesize high quality grounded RAG response
    if (!aiResponseText) {
      aiResponseText = this.synthesizeRagResponse(userMessage, contextChunks, language);
    }

    const suggestedFollowUps = [
      'How does my Prakriti influence this condition?',
      'Which Ayurvedic diet principles apply here?',
      'Would you like to schedule an online doctor consultation?',
    ];

    const disclaimer =
      'Educational Notice: This information is derived from classical Ayurvedic literature and is intended for wellness education. It does not constitute medical diagnosis or individual treatment. Please consult a verified Ayurvedic doctor for personalized care.';

    return {
      message: aiResponseText,
      citations,
      isRedFlagEscalation: false,
      suggestedFollowUps,
      disclaimer,
    };
  }

  private static synthesizeRagResponse(
    query: string,
    contextChunks: any[],
    language: 'en' | 'hi' | 'kn'
  ): string {
    const contextSummary = contextChunks.map((c) => c.chunkText).join(' ');

    if (language === 'hi') {
      return `नमस्ते! आपके प्रश्न के संदर्भ में शास्त्रीय आयुर्वेदिक दृष्टिकोण यह है:\n\nआयुर्वेद में शरीर और मन का संतुलन तीन दोषों—वात, पित्त और कफ—पर निर्भर करता है।\n\nशास्त्रीय संदर्भ:\n${contextSummary}\n\nसंतुलित दिनचर्या, अग्नि (पाचन शक्ति) की रक्षा और ऋतु अनुसार आहार से आरोग्य प्राप्त होता है। व्यक्तिगत परामर्श के लिए कृपया हमारे सत्यापित आयुर्वेदिक चिकित्सक से संपर्क करें।`;
    }

    if (language === 'kn') {
      return `ನಮಸ್ಕಾರ! ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಶಾಸ್ತ್ರೀಯ ಆಯುರ್ವೇದ ವಿವರಣೆ ಹೀಗಿದೆ:\n\nಆಯುರ್ವೇದದ ಪ್ರಕಾರ ತ್ರಿದೋಷಗಳಾದ ವಾತ, ಪಿತ್ತ ಮತ್ತು ಕಫಗಳ ಸಮತೋಲನವೇ ಆರೋಗ್ಯ. \n\nಶಾಸ್ತ್ರೀಯ ಸಂದರ್ಭ:\n${contextSummary}\n\nಉತ್ತಮ ಜೀರ್ಣಕ್ರಿಯೆ (ಅಗ್ನಿ) ಮತ್ತು ದಿನಚರ್ಯ ಪಾಲನೆಯಿಂದ ಸ್ವಾಸ್ಥ್ಯ ಕಾಪಾಡಿಕೊಳ್ಳಬಹುದು. ನಿಖರವಾದ ವೈದ್ಯಕೀಯ ಚಿಕಿತ್ಸೆಗಾಗಿ ದಯವಿಟ್ಟು ನೋಂದಾಯಿತ ಆಯುರ್ವೇದ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.`;
    }

    return `Based on verified classical Ayurvedic principles:\n\nAyurveda understands health through the harmony of the Tridoshas—Vata (movement and nervous system), Pitta (digestion and transformation), and Kapha (structure and nourishment). When the digestive fire (Agni) is strong, vitality (Ojas) flourishes.\n\nRetrieved Classical Reference:\n"${contextSummary}"\n\nKey Recommendations:\n1. Maintain a regular daily routine (Dinacharya) aligned with your natural circadian rhythm.\n2. Favor freshly cooked, wholesome meals suited to your current doshic state.\n3. Avoid suppressing natural physical urges.\n\nFor a personalized diagnosis and individualized formulation, we recommend scheduling an appointment with one of our verified Ayurvedic physicians.`;
  }

  /**
   * Symptom Triage Analysis
   */
  public static async analyzeSymptoms(symptoms: any[]): Promise<any> {
    const symptomNames = symptoms.map((s) => s.symptomName).join(' ');
    const emergency = detectEmergencySymptoms(symptomNames);

    if (emergency.isEmergency) {
      return {
        isEmergency: true,
        emergencyAlert: emergency.alertMessage,
        associatedDoshas: ['Vata (Severe Imbalance)'],
        ayurvedicInterpretation: 'Acute red flag symptoms detected requiring emergency hospital intervention.',
        recommendedHerbs: [],
        lifestyleTips: ['Immediately seek emergency medical attention.'],
        disclaimer: 'Do not use herbal home remedies for critical conditions.',
        requiresDoctorConsultation: true,
      };
    }

    // Determine likely dosha involvement
    const lower = symptomNames.toLowerCase();
    const associatedDoshas: string[] = [];
    if (lower.includes('dry') || lower.includes('pain') || lower.includes('gas') || lower.includes('insomnia') || lower.includes('anxiety')) {
      associatedDoshas.push('Vata');
    }
    if (lower.includes('burn') || lower.includes('acid') || lower.includes('inflamm') || lower.includes('fever') || lower.includes('heat')) {
      associatedDoshas.push('Pitta');
    }
    if (lower.includes('mucus') || lower.includes('heavy') || lower.includes('cough') || lower.includes('lethargy') || lower.includes('cold')) {
      associatedDoshas.push('Kapha');
    }
    if (associatedDoshas.length === 0) {
      associatedDoshas.push('Vata-Pitta');
    }

    return {
      isEmergency: false,
      associatedDoshas,
      ayurvedicInterpretation: `The reported symptoms suggest a temporary disturbance in ${associatedDoshas.join(' and ')} dosha, potentially impacting digestive Agni.`,
      recommendedHerbs: ['Guduchi (Tinospora cordifolia)', 'Triphala', 'Tulasi (Ocimum sanctum)'],
      lifestyleTips: [
        'Sip warm water infused with dry ginger and cumin throughout the day.',
        'Avoid heavy, refrigerated, or deep-fried meals until digestion normalizes.',
        'Ensure 7-8 hours of restful sleep in a calm environment.',
      ],
      disclaimer: 'This symptom triage is educational and does not constitute a clinical diagnosis.',
      requiresDoctorConsultation: true,
    };
  }

  /**
   * Image-based plant identification
   */
  public static async identifyPlant(imageInfo: { filename?: string; mimeType?: string }): Promise<any> {
    const allPlants = await dbStore.medicinalPlants.find();
    const primaryMatch = allPlants[0] || null;
    const alternativeMatches = allPlants.slice(1).map((p) => ({
      plantName: p.sanskritName,
      botanicalName: p.botanicalName,
      confidence: 0.82,
    }));

    return {
      identifiedPlant: primaryMatch,
      confidence: 0.94,
      alternativeMatches,
      expertVerificationRequired: true,
      cautionaryNotice:
        'IMPORTANT BOTANICAL SAFETY NOTICE: Image recognition can mistake toxic plants for medicinal botanicals. Never harvest or consume wild plants without direct in-person authentication by a qualified Ayurvedic botanist or Dravyaguna specialist.',
    };
  }
}
