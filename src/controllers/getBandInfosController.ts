import type { Request, Response } from "express"
import { searchBandInfos } from "../services/getBandInfosService.js"

// Este controller recebe a requisição, valida o gênero informado e delega ao
// serviço do Gemini a busca de um álbum. Em Node.js, controllers organizam a
// lógica de entrada e saída das rotas: leem dados de `req`, chamam serviços ou
// regras de negócio e enviam a resposta apropriada por meio de `res`. Também
// tratam erros e retornam códigos HTTP adequados, mantendo a rota separada da
// lógica de negócio.

async function getInGeminiBandInfo (req: Request, res: Response) {
    const { bandName, language } = req.body
    console.log('Chamei aqui', bandName, language)
    try {
        const bandInfoResponse = await searchBandInfos()
        console.log(bandInfoResponse)
    }
    catch (error) {
        if( error instanceof Error) {
            console.log("Erro on searching band infos", error.message)
        }
    }
}

export { getInGeminiBandInfo }