const express = require("express");
const cors = require("cors");
const { MercadoPagoConfig, Preference } = require("mercadopago");

const app = express();
app.use(express.json());
app.use(cors());

// CONFIGURACIÓN CON TUS NUEVAS CREDENCIALES
const client = new MercadoPagoConfig({ 
    accessToken: "APP_USR-3494714278041029-031814-4a760a58bd4da83bc6bf23b2878c099d-3274236509" 
});

app.post("/create_preference", async (req, res) => {
    try {
        const preference = new Preference(client);
        const result = await preference.create({
            body: {
                items: req.body.items,
                back_urls: {
                    // Retorno a tu nueva web de carteras
                    success: "https://carteraslux.netlify.app",
                    failure: "https://carteraslux.netlify.app",
                    pending: "https://carteraslux.netlify.app",
                },
                auto_return: "approved",
            },
        });
        res.json({ id: result.id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al crear la preferencia" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor de CarterasLux listo en puerto ${PORT}`));
