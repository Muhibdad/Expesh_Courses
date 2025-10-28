import { Configuration, OpenAIApi } from 'openai';

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});

const openai = new OpenAIApi(configuration);

const generateAction = async (req, res) => {

//   const baseCompletion = await openai.createCompletion({
//     model: 'text-davinci-003',
//     prompt: `${req.body.basePromptPrefix}\n`,
//     temperature: 0.5,
//     max_tokens: 60,
//     top_p: 1.0,
//     frequency_penalty: 0.5,
//     presence_penalty: 0.0,
//     stop: [" Human:", " AI:"],

//   });


  const baseCompletion = await openai.createCompletion({
    model: "code-davinci-002",
    prompt: `You: How do I combine arrays?\nJavaScript chatbot: You can use the concat() method.\nYou: How do you make an alert appear after 10 seconds?\nJavaScript chatbot: You can use the setTimeout() method.\nYou: ${req.body.basePromptPrefix}\n?JavaScript chatbot:`,
    temperature: 0,
    max_tokens: 60,
    top_p: 1.0,
    frequency_penalty: 0.5,
    presence_penalty: 0.0,
    stop: ["You:"],
  });
  
  const basePromptOutput = baseCompletion.data.choices.pop();

  res.status(200).json({ output: basePromptOutput });
};

export default generateAction;