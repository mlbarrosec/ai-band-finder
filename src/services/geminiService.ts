import { GoogleGenAI, ThinkingLevel } from '@google/genai'
import dotenv from 'dotenv'
import { z } from 'zod'
import type { JSONSchema } from 'zod/v4/core'

dotenv.config()

// Configuração da API key do google
const googleAi = new GoogleGenAI(
    { apiKey: process.env.GEMINI_API_KEY}
)

// Função que retorna uma promisse para pausar por ms antes de continuar
// O Promisse<void> indica que ela não retorna dados nenhum.
const sleep = (ms: number): Promise<void> => {
    return new Promise((resolve) => {
        setTimeout(resolve, ms)
    })
}

// Configuração para a saída estrutura da API do Gemini
// Descreve como deve ser o retorno da LLM 
const bandInfoFormatJson =  {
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
} satisfies JSONSchema.JSONSchema;

const bandInfoFormat = z.fromJSONSchema(bandInfoFormatJson)

// Função auxiliar para gerar o conteúdo com o Gemini, inclui a lógica de retry 
async function callGeminiApi(modelName: string, prompt: string, maxRetries:number) {
    // laço de tentativas para lidar com erros temporários (503, 429 ou "high demand") do modelo Gemini
    for (let attempt = 1; attempt <= maxRetries; attempt++) {

        console.log(`Tentativa ${attempt} de ${maxRetries} para gerar o conteúdo com o modelo ${modelName}`);

        try {
            // Chama a API do Gemini com as configurações e prompt
            const respose = await googleAi.models.generateContent({
                model: modelName,
                contents: prompt,
                config: {
                    responseMimeType: 'application/json',
                    responseJsonSchema: bandInfoFormatJson,
                    maxOutputTokens: 2048,
                    httpOptions: { timeout: 120_000}
                }
            });

            // Verifica se retornou algo 
            if (!respose.text) {
                throw new Error('O Gemini retornou uma resposta vazia')
            }

            const bandInfo = bandInfoFormat.parse(JSON.parse(respose.text));
            return bandInfo
        } catch (error: unknown) {
           
            // Consulta de erros que a API do Gemini retorna
            const status =
                error instanceof Error && 'status' in error ?
                error.status:
                undefined
            
            const hasTemporaryError = 
                status === 503 ||
                status === 429 || 
                status === 504 || 
                status === 'DEADLINE_EXCEEDED' ||
                (error instanceof Error && error.message.includes('high demand'))
                
            // Verifica se é um erro temporario e se ainbda há tentativas restantes
            if(hasTemporaryError && attempt < maxRetries) {
                // Aguarda um tempo antres de tentar novamente
                // espera 2s na primeira tentativa, 4s na segunda ...
                const waitTime = attempt * 2000;

                // Lança um aviso no console sobre a tentativa falha e o tempo de espera 
                // pra a próxima tentativa
                console.warn(`[Warning] Busy model. Attempt ${attempt} fail. Attempt again in ${ waitTime /1000 }s...`)
                await sleep(waitTime)


            } else {
                // Se for outro tipo de erro ou acabaram as tentativas, repassa o erro
                if(error instanceof Error) {
                    throw new Error("Falha definitiva após todas tentativas " + error.message);
                }
            }
            
            
        }
    }
}
// Função principal que a rota chama
// Essa função chama a função auxiliar que chama a API do Gemini
async function searchBandInfosGemini(bandName: string, language:string) {
        
    // Monta o prompt que será enviada para a API do gemini
    var prompt = `Find information about the band ${bandName}. Include the year of formation, city and country of origin, current members and their instruments. Describe the band and its characteristics, and add a fun fact and three key albums with their release dates. Return the information in the following language: ${language}.`;

    try {
        const result = await callGeminiApi('gemini-3.8-flash', prompt, 5)

        return result;
    } catch (error) {
        if( error instanceof Error) {
            throw new Error("Falha definitiva após todas tentativas " + error.message);
        }
    }
}

export { searchBandInfosGemini }