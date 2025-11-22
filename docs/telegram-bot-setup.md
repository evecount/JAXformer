# Setting Up Your JAXforge Telegram Bot

This guide will walk you through the steps required to create a new Telegram bot, get your API token, and connect it to your JAXforge application.

## Step 1: Create Your Bot with BotFather

All bots on Telegram are created by interacting with a special bot called "BotFather."

1.  **Find BotFather**: Open your Telegram app and search for the official **BotFather** account (it will have a blue checkmark). Start a chat with it.

2.  **Create a New Bot**: Type the command `/newbot` and send it.

3.  **Name Your Bot**: BotFather will ask for a display name. This can be anything you like. For example: `JAXforge Support`.

4.  **Choose a Username**: Next, choose a unique username for your bot. This username **must** end in `bot`. For example: `MyJAXforgeSupportBot`.

5.  **Get Your Token**: If the username is available, BotFather will congratulate you and provide you with a unique **API token**. This token is your bot's secret key. It will look something like this: `1234567890:ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890`. **Copy this token immediately.**

## Step 2: Set Your Environment Variable

Now that you have your token, you need to add it to the JAXforge application.

1.  Open the `.env` file in the root of this project.
2.  Add the following line, replacing `YOUR_TELEGRAM_BOT_TOKEN_HERE` with the token you copied from BotFather:

    ```
    TELEGRAM_BOT_TOKEN=1234567890:ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890
    ```

Your application server can now authenticate as your bot.

## Step 3: Set the Webhook

A webhook is how you tell Telegram where to send messages that users send to your bot. You need to point it to the API route we created in your running JAXforge application.

1.  **Get Your Deployed URL**: Your JAXforge application needs to be running on a public URL. For example: `https://my-jaxforge-app.some-domain.com`.

2.  **Construct the Webhook URL**: Your webhook URL is your deployed URL plus the API path: `https://my-jaxforge-app.some-domain.com/api/telegram`.

3.  **Set the Webhook via Browser**: The easiest way to set the webhook is to construct a special URL and open it in your web browser. Replace `<YOUR_TOKEN>` and `<YOUR_WEBHOOK_URL>` with your actual values:

    ```
    https://api.telegram.org/bot<YOUR_TOKEN>/setWebhook?url=<YOUR_WEBHOOK_URL>
    ```

    **Example:**
    `https://api.telegram.org/bot1234567890:ABC.../setWebhook?url=https://my-jaxforge-app.some-domain.com/api/telegram`

4.  **Verify the Result**: When you open that URL in your browser, you should see a JSON response confirming the webhook was set:
    `{"ok":true,"result":true,"description":"Webhook was set"}`

## Step 4: Start Chatting!

That's it! Your bot is now live. Find your bot on Telegram, send it a message, and the JAXforge application will receive it and reply using Gemini.
