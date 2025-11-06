import { GoogleGenerativeAI } from "@google/generative-ai"

interface SkinAnalysisRequest {
  imageData: string
  language: "en" | "ur"
}

interface AnalysisCondition {
  name: string
  severity: "Mild" | "Moderate" | "High"
  confidence: number
}

interface DetectedCondition {
  name_en: string
  name_ur: string
  severity: "Mild" | "Moderate" | "High"
  healthRisk: "Minor (cosmetic concern)" | "Moderate (needs attention)" | "Significant (see doctor if severe)"
}

interface HomeRemedy {
  name: string
  name_ur: string
  how_en: string
  how_ur: string
}

interface AnalysisResponse {
  imageType: "skin" | "lip" | "invalid"
  message_en?: string
  message_ur?: string
  detectedCondition?: DetectedCondition
  conditions: AnalysisCondition[]
  causes_en?: string[]
  causes_ur?: string[]
  prevention_en?: string[]
  prevention_ur?: string[]
  key_precautions_en?: string[]
  key_precautions_ur?: string[]
  homeRemedies?: HomeRemedy[]
  recommendedProducts: string[]
  tips_en?: string
  tips_ur?: string
  personalized_advice_en?: string
  personalized_advice_ur?: string
  urgentRemedy_en?: string
  urgentRemedy_ur?: string
}

export async function POST(request: Request) {
  try {
    const body: SkinAnalysisRequest = await request.json()
    const { imageData, language } = body

    if (!imageData) {
      return Response.json({ error: "No image data provided" }, { status: 400 })
    }

    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      console.error("[v0] GEMINI_API_KEY is not set in environment variables")
      return Response.json({ error: "API key not configured", details: "GEMINI_API_KEY is missing" }, { status: 500 })
    }

    const genAI = new GoogleGenerativeAI(apiKey)
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" })

    // Extract base64 from data URL
    const base64Data = imageData.replace(/^data:image\/[a-z]+;base64,/, "")

    const prompt = `Analyze this image and FIRST determine if it shows SKIN or LIPS.

1. If image shows LIPS only: Provide comprehensive lip analysis with detected condition name, causes, prevention tips, key precautions, and home remedies
2. If image shows SKIN (face): Analyze skin conditions (acne, dryness, oiliness, dark spots, texture)
3. If image shows neither: Set imageType to "invalid"

Return ONLY a valid JSON object (no markdown):
{
  "imageType": "skin" OR "lip" OR "invalid",
  "message_en": "Brief greeting in English",
  "message_ur": "اردو میں مختصر سلام",
  "detectedCondition": {
    "name_en": "Severe Lip Chapping - Xerosis",
    "name_ur": "شدید ہونٹوں کا پھٹنا - ژیروسس",
    "severity": "High",
    "healthRisk": "Minor (cosmetic concern)" OR "Moderate (needs attention)" OR "Significant (see doctor if severe)"
  },
  "personalized_advice_en": "Based on your skin analysis, you have... This is typically caused by... Here's what you should do...",
  "personalized_advice_ur": "آپ کے جلد کے تجزیے کی بنیاد پر آپ کے پاس ہے... یہ عام طور پر سبب سے ہوتا ہے... یہاں وہ ہے جو آپ کو کرنا چاہیے...",
  "conditions": [
    {"name": "lip_dryness", "severity": "High", "confidence": 95},
    {"name": "lip_chapping", "severity": "High", "confidence": 90}
  ],
  "causes_en": ["Dry weather", "Lip licking habit", "Dehydration", "Allergic reaction"],
  "causes_ur": ["خشک موسم", "ہونٹوں کو چاٹنے کی عادت", "پانی کی کمی", "الرجک رد عمل"],
  "prevention_en": ["Apply lip balm SPF 30+ every 2 hours", "Drink 8-10 glasses water daily", "Avoid licking lips", "Use humidifier in dry weather"],
  "prevention_ur": ["ہر 2 گھنٹے میں SPF 30+ والا لب بام", "روزانہ 8-10 گلاس پانی", "ہونٹوں کو چاٹنے سے بچیں", "خشک موسم میں ہیومیڈیفائر"],
  "key_precautions_en": ["DO NOT lick your lips - worsens dryness", "Avoid hot water/steam on lips", "Stay away from harsh lip products with alcohol", "Do NOT ignore persistent cracking - see dermatologist if no improvement in 2 weeks"],
  "key_precautions_ur": ["ہونٹوں کو چاٹنے سے گریز کریں - خشکی بڑھاتا ہے", "گرم پانی/بھاپ سے بچیں", "الکحل والی خسرہ مصنوعات سے دور رہیں", "اگر 2 ہفتے میں بہتری نہیں تو ڈاکٹر سے ملیں"],
  "urgentRemedy_en": "For immediate relief (24-48 hours): Apply honey mixed with ghee before bed and leave overnight",
  "urgentRemedy_ur": "فوری سہولت کے لیے (24-48 گھنٹے): سوتے وقت شہد کو گھی کے ساتھ لگائیں اور رات بھر چھوڑیں",
  "homeRemedies": [
    {
      "name": "Honey & Ghee Mask",
      "name_ur": "شہد اور گھی کا ماسک",
      "how_en": "Mix 1 tsp raw honey with 1/2 tsp ghee. Apply before bed, leave 15 mins, rinse. Do 3x weekly.",
      "how_ur": "1 چائے کی چمچ خام شہد کو 1/2 چائے کی چمچ گھی کے ساتھ ملائیں۔ سوتے وقت لگائیں، 15 منٹ چھوڑیں، دھویں۔ ہفتے میں 3 بار۔"
    },
    {
      "name": "Aloe Vera Gel",
      "name_ur": "ایلو ویرا جیل",
      "how_en": "Apply fresh aloe vera gel 2-3 times daily. Keep in fridge for cooling effect.",
      "how_ur": "تازہ ایلو ویرا جیل دن میں 2-3 بار لگائیں۔ ٹھنڈک کے لیے فریج میں رکھیں۔"
    },
    {
      "name": "Coconut Oil Massage",
      "name_ur": "ناریل کے تیل کی مالش",
      "how_en": "Warm coconut oil, gently massage lips 5 mins before sleep. Leave overnight or rinse after 20 mins.",
      "how_ur": "ناریل کا تیل گرم کریں، سوتے سے پہلے 5 منٹ مالش کریں۔ رات بھر چھوڑیں یا 20 منٹ بعد دھویں۔"
    }
  ],
  "recommendedProducts": ["lip balm", "hydrating lip mask"],
  "tips_en": "Stay hydrated. Healing takes consistency—most conditions improve in 7-14 days with proper care.",
  "tips_ur": "ہائیڈریٹ رہیں۔ شفا یابی میں مستقل مزاجی ضروری ہے۔"
}`

    const response = await model.generateContent([
      {
        inlineData: {
          data: base64Data,
          mimeType: "image/jpeg",
        },
      },
      prompt,
    ])

    const text = response.response.text()
    console.log("[v0] Gemini response:", text)

    let jsonText = text.trim()
    if (jsonText.startsWith("```json")) {
      jsonText = jsonText.replace(/^```json\n?/, "").replace(/\n?```$/, "")
    } else if (jsonText.startsWith("```")) {
      jsonText = jsonText.replace(/^```\n?/, "").replace(/\n?```$/, "")
    }

    const analysis = JSON.parse(jsonText) as AnalysisResponse

    if (analysis.imageType === "invalid") {
      return Response.json({
        success: true,
        data: {
          imageType: "invalid",
          message_en: analysis.message_en || "Please upload a clear photo of your face or lips",
          message_ur: analysis.message_ur || "براہ کرم اپنے چہرے یا لب کی صاف تصویر اپ لوڈ کریں",
        },
      })
    }

    if (!analysis.conditions || !Array.isArray(analysis.conditions)) {
      throw new Error("Invalid response: missing conditions array")
    }
    if (!analysis.recommendedProducts || !Array.isArray(analysis.recommendedProducts)) {
      throw new Error("Invalid response: missing recommendedProducts array")
    }

    console.log("[v0] Analysis parsed successfully:", analysis)

    return Response.json({
      success: true,
      data: analysis,
    })
  } catch (error) {
    console.error("[v0] Skin analysis error:", error)
    return Response.json(
      {
        error: "Failed to analyze image",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
