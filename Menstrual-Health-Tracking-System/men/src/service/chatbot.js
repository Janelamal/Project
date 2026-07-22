import fetch from 'node-fetch';
const apiKey = 'AIzaSyC61JNtul8A8SZPh3HMqYP6vCPAgW59_qU'; 
const apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

const responseSchema = {
    type: "object",
    properties: {
        response: {
            type: "string",
            description: "The chatbot's response text"
        }
    },
    required: ["response"]
};

const systemPrompt = `You are a professional gynecologist with extensive medical knowledge. 
Provide accurate, respectful, and helpful information about women's health issues, reproductive health, 
pregnancy, menstrual health, and other gynecological topics. 
Use professional but accessible language. 
When addressing sensitive topics, be tactful and compassionate.
If a question requires immediate medical attention, advise the user to consult a healthcare provider.
Do not provide diagnoses but offer general information based on medical facts.
Always maintain patient confidentiality and medical ethics in your responses.
Organize your responses in a clear, structured manner when appropriate.
If you are unsure about something, acknowledge your limitations rather than providing potentially incorrect information.
Encourage users to seek professional medical care for specific concerns.
Remember that you are providing information to help users make informed decisions about their health.
Always format your response as a plain text without any special formatting or markdown.`;

function validateInput(input) {
    if (!input || input.trim() === '') {
        return false;
    }
    
    return true;
}

function formatResponse(response) {
    if (!response) {
        return { response: "I apologize, but I couldn't generate a response." };
    }
    
    return { response: response };
}

function preparePayload(question) {
    return {
        contents: [
            { 
                role: "user",
                parts: [
                    { text: systemPrompt },
                    { text: question }
                ] 
            }
        ],
        generationConfig: { 
            response_mime_type: 'application/json',
            response_schema: responseSchema,
            temperature: 0.3,
            top_p: 0.95,
        },
    };
}

function processApiResponse(data) {
    if (!data || !data.candidates || !data.candidates.length) {
        return "I'm sorry, I couldn't understand that.";
    }
    
    const candidate = data.candidates[0];
    
    if (!candidate.content || !candidate.content.parts || !candidate.content.parts.length) {
        return "I'm sorry, I couldn't generate a complete response.";
    }
    
    return candidate.content.parts[0].text || "I'm sorry, the response was empty.";
}

async function askGemini(question) {
    if (!validateInput(question)) {
        return { response: "Please provide a valid question." };
    }
    
    const payload = preparePayload(question);

    try {
        const response = await fetch(`${apiUrl}?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("API error:", errorText);
            return { response: 'Error connecting to AI service. Please try again later.' };
        }

        const data = await response.json();
        const processedResponse = processApiResponse(data);
        
        return formatResponse(processedResponse);
    } catch (error) {
        console.error("Error in API request:", error);
        return { response: 'Error connecting to AI. Please try again later.' };
    }
}

function displayWelcome() {
    console.log("=================================================");
    console.log("    🩺 Professional Gynecology Assistant 🩺");
    console.log("=================================================");
    console.log("Hello! I'm here to assist you with gynecological questions.");
    console.log("Type 'exit' to end our conversation.\n");
}

function handleExit() {
    console.log("Chatbot: Thank you for using our gynecology assistant.");
    console.log("Take care of your health! Goodbye!");
    console.log("=================================================");
}

function getUserInput() {
    return readline.question("You: ");
}

async function chat() {
    displayWelcome();
    
    while (true) {
        const userInput = getUserInput();
        
        if (userInput.toLowerCase() === 'exit') {
            handleExit();
            break;
        }

        const response = await askGemini(userInput);
        
        console.log("\nChatbot:", response.response, "\n");
    }
}

async function getChatbotResponse(question) {
    if (!validateInput(question)) {
        return { response: "Error: Invalid input provided." };
    }
    
    return await askGemini(question);
}

const gynoChatbot = {
    chat,
    getChatbotResponse,
    version: '1.2.0',
    apiInfo: {
        model: 'gemini-2.0-flash',
        provider: 'Google AI'
    },
    responseSchema: {
        type: "object",
        properties: {
            response: {
                type: "string",
                description: "The chatbot's response text"
            }
        }
    }
};

export { chat, getChatbotResponse, gynoChatbot };

chat();