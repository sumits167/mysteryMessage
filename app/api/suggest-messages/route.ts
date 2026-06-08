import { streamText, UIMessage, convertToModelMessages } from 'ai';
import OpenAI from 'openai';
import { NextResponse } from 'next/server';
import { APICallError } from 'ai';
import { createRequesty, requesty } from '@requesty/ai-sdk';
import { openai } from "@ai-sdk/openai";
import { gateway } from 'ai';
import { google } from "@ai-sdk/google";

export async function POST(req: Request) {

//     const requesty = createRequesty({
//   apiKey: process.env.REQUESTY_API_KEY!,
// });

//   console.log('KEY:', process.env.REQUESTY_API_KEY);
    try {
        // const { messages }: { messages: UIMessage[] } = await req.json();
        const prompt:UIMessage[]=[
             {
  /**
   * A unique identifier for the message.
   */
  id: crypto.randomUUID(),

  /**
   * The role of the message.
   */
  role: 'system',

  /**
   * The metadata of the message.
   */
  metadata: "",

  /**
   * The parts of the message. Use this for rendering the message in the UI.
   */
  parts: [ {
  type: 'text',
  /**
   * The text content.
   */
  text:"Create a list of three open-ended and engaging questions formatted as a single string. Each question should be separated by '||'. These questions are for an anonymous social messaging platform, like Qooh.me, and should be suitable for a diverse audience. Avoid personal or sensitive topics, focusing instead on universal themes that encourage friendly interaction. For example, your output should be structured like this: 'What's a hobby you've recently started? ||If you could have dinner with any historical figure, who would it be?|| What's a simple thing that makes you happy?'. Ensure the questions are intriguing, foster curiosity, and contribute to a positive and welcoming conversational environment.",
  /**
   * The state of the text part.
   */
  state:'streaming'
}
  ]
}
        ]

  const result = streamText({
    // model: openai("gpt-4o-mini"),
    // model:customRequesty("openai/GPT-3.5 Turbo"),
    
    model:google("gemini-3.1-flash-lite"),

    // model:requesty("openai/gpt-4o-mini"),
    prompt:"Create a list of three open-ended and engaging questions formatted as a single string. Each question should be separated by '||'. These questions are for an anonymous social messaging platform, like Qooh.me, and should be suitable for a diverse audience. Avoid personal or sensitive topics, focusing instead on universal themes that encourage friendly interaction. For example, your output should be structured like this: 'What's a hobby you've recently started? ||If you could have dinner with any historical figure, who would it be?|| What's a simple thing that makes you happy?'. Ensure the questions are intriguing, foster curiosity, and contribute to a positive and welcoming conversational environment."

    // messages: await convertToModelMessages(prompt),
    //  prompt: "Create a list of three open-ended and engaging questions formatted as a single string. Each question should be separated by '||'. These questions are for an anonymous social messaging platform, like Qooh.me, and should be suitable for a diverse audience. Avoid personal or sensitive topics, focusing instead on universal themes that encourage friendly interaction. For example, your output should be structured like this: 'What's a hobby you've recently started? ||If you could have dinner with any historical figure, who would it be?|| What's a simple thing that makes you happy?'. Ensure the questions are intriguing, foster curiosity, and contribute to a positive and welcoming conversational environment",
    // messages:  [
    // {
    //   role: 'user',
    //   content: "Create a list of three open-ended and engaging questions formatted as a single string. Each question should be separated by '||'. These questions are for an anonymous social messaging platform, like Qooh.me, and should be suitable for a diverse audience. Avoid personal or sensitive topics, focusing instead on universal themes that encourage friendly interaction. For example, your output should be structured like this: 'What's a hobby you've recently started? ||If you could have dinner with any historical figure, who would it be?|| What's a simple thing that makes you happy?'. Ensure the questions are intriguing, foster curiosity, and contribute to a positive and welcoming conversational environment.",
    // }
//   ],
,
    allowSystemInMessages:true
  });

  console.log("open ai Result : ",result.toUIMessageStreamResponse());


  
  return result.toUIMessageStreamResponse();
    } catch (error) {
        console.log("Ai Error : ",error);

        if (APICallError.isInstance(error)) {
  // Handle the error
}

        if (error instanceof OpenAI.APIError) {
            const {name,status,headers,message}=error;
            return NextResponse.json(
                {
                    name,status,headers,message
                },
                {
                    status
                }
            )
            
        }else{
            console.log("An Unexpected error : ",error);
            throw error;
        }
    }
}