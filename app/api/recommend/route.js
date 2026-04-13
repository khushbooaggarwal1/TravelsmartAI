import { NextResponse } from 'next/server';
import OpenAI from 'openai';

// Allow fallback if no OpenAI key is set, ensuring the UI flow never breaks.
export async function POST(request) {
  try {
    const body = await request.json();
    const { product = "Item", homeCountry = "Home", destinationCountry = "Destination" } = body;

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      // Intelligent Mock Resolver (Wait 1.5s to mimic AI thinking)
      await new Promise(r => setTimeout(r, 1500));
      return NextResponse.json({
         alternatives: [
           `Consider the flagship model of ${product} for slightly more.`, 
           `The previous generation is currently heavily discounted.`, 
           `A competing luxury brand offers better tax refunds in ${destinationCountry}.`
         ],
         betterDeals: [
           `Electronics in ${destinationCountry} are historically tax-free!`, 
           `Seasonal duty-free sales are active at their international airports.`
         ],
         luxuryItems: [
           "Swiss Watches (Rolex, Omega)", 
           "Designer Leather Goods (Gucci, LV)", 
           "24k Gold Jewellery"
         ]
      });
    }

    // Initialize OpenAI
    const openai = new OpenAI({ apiKey });

    // Call GPT-4o-mini natively 
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: "You are a luxury travel-shopping consultant. Output valid JSON exactly matching this structure: { alternatives: [string], betterDeals: [string], luxuryItems: [string] }"
        },
        {
          role: "user",
          content: `I live in ${homeCountry} and I'm traveling to ${destinationCountry}. I am looking to buy ${product}. Please recommend 3 cheaper alternatives, general advice on what offers better deals in ${destinationCountry}, and what luxury items are worth buying there instead.`
        }
      ]
    });

    const aiResponse = JSON.parse(completion.choices[0].message.content);
    return NextResponse.json(aiResponse);

  } catch (error) {
    console.error("OpenAI Recommendation Error:", error);
    return NextResponse.json({ error: "Failed to fetch recommendations." }, { status: 500 });
  }
}
