import { NextRequest, NextResponse } from 'next/server';
import TelegramBot from 'node-telegram-bot-api';
import { processSupportMessage } from '@/ai/flows/support-chat-flow';

const token = process.env.TELEGRAM_BOT_TOKEN;

// We are creating a new bot instance to parse the update object.
// This is only for type-safety and to get intellisense.
// We are NOT using it to send messages, that's handled by the API.
const bot = new TelegramBot(token || 'fallback', { polling: false });

export async function POST(req: NextRequest) {
  if (!token) {
    console.error('TELEGRAM_BOT_TOKEN is not set.');
    return NextResponse.json(
      { error: 'Bot token not configured.' },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    
    // Use the bot instance to parse the update.
    const message = bot.processUpdate(body).message;

    if (message && message.text && message.chat.id) {
      const chatId = message.chat.id;
      const userMessage = message.text;

      // Call the Genkit flow to get the AI's response.
      const aiResponse = await processSupportMessage({ message: userMessage });

      // Send the response back to the user via the Telegram API.
      // We use fetch directly here to avoid running a full bot instance on the server.
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: aiResponse.response,
        }),
      });
    }

    // Always return a 200 OK to Telegram, otherwise it will keep re-sending the webhook.
    return NextResponse.json({ status: 'ok' });
  } catch (error) {
    console.error('Error processing telegram update:', error);
    // Return 200 even on errors to prevent Telegram from re-sending the request.
    return NextResponse.json({ status: 'error' });
  }
}
