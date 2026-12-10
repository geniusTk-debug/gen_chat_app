
export async function askAI (req) {

const GROQ_API_KEY = process.env.GROQ_API_KEY;

try {
    const content = req.question;
    console.log(content, 'content before fetch to AI api')
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions',{
        method : 'POST',
        headers : {
        'Content-Type' : 'application/json',
        'Authorization' : `Bearer ${GROQ_API_KEY}`
    },
    body : JSON.stringify(content)
    });

    if(!res.ok) {
        const errorText = await res.json();
        console.log(errorText,'errorText in service before throw')
        throw new Error(errorText)
        // console.log(res?.error,'res in service')
        // throw new Error(await res.json());
        // const errorText = await res.text();
        // console.log('askAI errorText',errorText);
        // throw new Error(errorText || 'AI request failed');
    }
    return res;

} catch (error) {
        console.log(error, 'error in service catch')
        console.log("inside catch",error,error?.message);
        throw new Error(error);
    } 
}                

