const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const bairros = {
  "praia-do-futuro": {
    latitude: -3.738,
    longitude: -38.468
  },
  "mucuripe": {
    latitude: -3.722,
    longitude: -38.489
  },
  "pirambu": {
    latitude: -3.714,
    longitude: -38.563
  },
  "centro": {
    latitude: -3.722,
    longitude: -38.528
  },
};

app.post("/chuva", (req, res) => {
  const { bairro, nivelChuva } = req.body;

  if (!bairro || !nivelChuva) {
    return res.status(400).json({ error: "Bairro e nível de chuva são obrigatórios." });
  }

  if (nivelChuva > 80) {
    console.log(`ALERTA: Possível alagamento em ${bairro}! Nivel: ${nivelChuva}mm.`);
    

    return res.json({ mensagem: `Alerta de possível alagamento em ${bairro}!` });
  }

  res.json({ mensagem: ` Nível de chuva no bairro ${bairro} registrado com sucesso.` });
});


app.get("/previsao/:bairro", async (req, res) => {
  const { bairro } = req.params;
  const nomeBairro = bairro.toLowerCase().replace(/ /g, "-");

  if (!bairros[nomeBairro]) {
    return res.status(404).json({ error: "Bairro não foi encontrado no sistema" });
  }

  const { latitude, longitude } = bairros[nomeBairro];

  try {
    const response = await axios.get(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=precipitation&timezone=America/Sao_Paulo`
    );

    res.json({
      bairro: nomeBairro,
      dados: response.data.hourly.precipitation.slice(0, 5)
    });

  } catch (error) {
    res.status(500).json({ error: "Erro ao consultar a API externa de clima" });
  }
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta ${PORT}`);
    });
}

module.exports = app;