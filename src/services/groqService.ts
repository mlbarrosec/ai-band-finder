import type { Request, Response } from "express"
import Groq from 'groq-sdk'

// Configurações do groq
const groqService = new Groq ({
    apiKey: process.env.GROQ_API_KEY,
    maxRetries: 3,
}) 

// Função que retorna uma promisse para pausar por ms antes de continuar
// O Promisse<void> indica que ela não retorna dados nenhum.
const sleep = (ms: number): Promise<void> => {
    return new Promise((resolve) => {
        setTimeout(resolve, ms)
    })
}

// Função responsavel por chamar a API do groq com o modelo selecionado
// E o prompt que solicita as informações da banda
// retorna o response de forma estruturada no formato de JSON
async function searchBandInfoGroq(bandName: string, language:string) {
    try {
       
        const Max_RETRIES = 3;

        const prompt = `Return only a valid JSON object, with no Markdown or extra text. Find information about the band ${bandName}. Include the year of formation, city and country of origin, current members and their instruments, a description and a fun fact, and three key albums with their release dates. Use this language: ${language}.`;

        for (let attempt = 1; attempt <= Max_RETRIES; attempt++) {

            // Chama o groqService para criar uma conclusão de chat com o modelo "openai/gpt-oss-120b" e o prompt fornecido
            const completion = await groqService.chat.completions.create({
                    model: "openai/gpt-oss-120b",
                    messages: [
                        { role: "system", content: prompt }
                    ],
                    temperature: 1,
                    presence_penalty: 0.5,
                    max_completion_tokens: 1000,
                    include_reasoning: false,
                    reasoning_effort: "low",
                    response_format: {
                        type: "json_schema",
                        json_schema: {
                            name: "band_info",
                            strict: true,
                            schema: {
                                type: 'object',
                                properties: {
                                    bandName: { type: 'string', description: 'Name of the band' },
                                    originCountry: { type: 'string', description: 'Band country of origin' },
                                    originCity: { type: 'string', description: 'The band founding city' },
                                    formationYear: { type: 'string', description: 'Band formation year' },
                                    description: { type: 'string', description: 'A brief description and an interesting fact about the band' },
                                    members: {
                                        type: 'array',
                                        items: {type: 'string'},
                                        description: 'Current list of band members and their respective instruments'
                                    },
                                    mainAlbums: {
                                        type: 'array',
                                        items: { type: 'string' },
                                        description: 'The band three main albums and their release dates'
                                    }
                                },
                                required: ['bandName', 'originCountry', 'originCity', 'formationYear', 'description', 'members', 'mainAlbums'],
                                additionalProperties: false
                            }
                        }
                    }
                });

                const message = completion.choices[0]?.message;
                const rawContent = message?.content?.trim();

                if (!rawContent) {
                    console.log(
                        "Resposta completa:",
                        JSON.stringify(completion, null, 2)
                    );

                    throw new Error(
                        `Resposta vazia. Finish reason: ${
                            completion.choices[0]?.finish_reason
                        }`
                    );
                }

                return JSON.parse(rawContent);
        }

    } catch(error) {
        if(error instanceof Error) {
            throw new Error(`Falha ao obter dados da banda: ${error.message}`);           
        }
    }
}

export { searchBandInfoGroq }

