import Groq from 'groq-sdk';

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
})

async function main(){
    const completions = await groq.chat.completions.create({
        temperature: 1,
        max_completion_tokens: 110,
        model: 'llama-3.3-70b-versatile',
        messages: [
            {
                role: 'system',
                content: 'You are Dexter, a smart grader. Your task is to analyse given review and return the sentiment. Classify the review as positive, neutral or negative. Output must be a single word.'
            },
            {
                role: 'user',
                content: `Review: These headphones arrived quickly and look great, but the left earcup stopped working after a week.
                Sentiment:` ,
            }
        ]
    });
    console.log(completions.choices[0].message.content);
}

main();

// start from 2.30