const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

const app = express();
app.use(cors()); // Permite que o app dos seus amigos acesse o servidor
app.use(express.json());

// Configure sua chave aqui ou no arquivo .env
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/analisar-imagem', async (req, res) => {
    try {
        const { prompt, imageBase64, mimeType } = req.body;

        // Usando o Gemini 3 Flash para melhor performance e cota
        const model = genAI.getGenerativeModel({ model: "gemini-3-flash" });

        const result = await model.generateContent([
            prompt,
            {
                inlineData: {
                    data: imageBase64,
                    mimeType: mimeType || "image/jpeg"
                }
            },
        ]);

        const response = await result.response;
        res.json({ success: true, text: response.text() });

    } catch (error) {
        console.error("Erro no Proxy:", error);
        res.status(500).json({ success: false, error: "Erro ao processar imagem" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor Proxy rodando na porta ${PORT}`));