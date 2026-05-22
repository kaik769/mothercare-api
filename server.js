require("dotenv").config();

const express = require("express");
const cors = require("cors");
const Groq = require("groq-sdk");

const app = express();

app.use(cors());
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

app.get("/", (req, res) => {
  res.send("MotherCare API ONLINE");
});

app.get("/ask", async (req, res) => {

  try {

    const question =
      req.query.question ||
      "Estou grávida e com dúvidas";

    const chatCompletion =
      await groq.chat.completions.create({

        messages: [
          {
            role: "system",
            content: `
Você é uma especialista profissional em gravidez e maternidade.

Responda:
- sintomas
- alimentação
- medicamentos
- desenvolvimento fetal
- parto
- pós-parto
- amamentação
- emergências

Sempre:
- seja acolhedora
- explique de forma simples
- priorize mãe e bebê
`
          },

          {
            role: "user",
            content: question
          }
        ],

        model: "llama-3.3-70b-versatile"
      });

    const answer =
      chatCompletion.choices[0]?.message?.content;

    res.json({
      success: true,
      answer
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      error: "Erro interno"
    });

  }

});

app.listen(3000, () => {
  console.log("API ONLINE");
});