import type { Request, Response } from "express"
import { searchBandInfosGemini } from "../services/geminiService.js"
import { searchBandInfoGroq } from "../services/groqService.js"

// Este controller recebe a requisição, valida o gênero informado e delega ao
// serviço do Gemini a busca de um álbum. 

async function getInGeminiBandInfo (req: Request, res: Response) {
    const { bandName, language, aiAPI } = req.body
    
    try {
        
        // verify if nameBand is valid
        if(!bandName || bandName.trim() === "") {
            return res.status(400).json({error: "Nome da banda não fornecido"})
        }

        if(!aiAPI || aiAPI.trim() === "") {
            return res.status(400).json({error: 'IA não selecionada, escolha gemini ou groq'})
        }

        // Verify if language is valide, if to not, set "en"
        var finalLanguage: string = language
        if(!language || language.trim() === "") {
           finalLanguage = "en"
        }

                
        if( aiAPI === 'gemini') {
            const bandInfoResponse = await searchBandInfosGemini(bandName, finalLanguage)
            res.json (
            {
                bandName: bandInfoResponse,
                language: language
            }
        )
        } else if (aiAPI === 'Groq') {
            const bandInfoResponse = await searchBandInfoGroq(bandName, finalLanguage)
            res.json (
                {
                    bandName: bandInfoResponse,
                    language: language
                }
            )
        }
        
        
    }
    catch (error: unknown) {
        const message = error instanceof Error 
            ? error.message 
            : "Erro inesperado ao buscar dados da banda"
        
        console.error("Erro ao buscar informações da banda", error)

        return res.status(400).json({error: message})
    }
}

export { getInGeminiBandInfo }