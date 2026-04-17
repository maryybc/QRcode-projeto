import QRCode from "qrcode";
import prompt from "prompt";

// ✅ GERAR QR CODE
export async function createQRCode() {
  prompt.start();

  prompt.get(
    {
      properties: {
        text: {
          description: "Digite o texto ou link para gerar o QR Code",
          required: true,
        },
      },
    },
    async (err, result) => {
      if (err) {
        console.log(err);
        return;
      }

      const { text } = result;

      console.log("\nGerando QR Code...\n");

      try {
        const qr = await QRCode.toString(text, {
          type: "terminal",
        });

        console.log(qr);
      } catch (error) {
        console.log("Erro ao gerar QR Code:", error);
      }
    }
  );
}

// ✅ CALCULAR TAXA
export async function createTax() {
  prompt.start();

  prompt.get(
    {
      properties: {
        valor: {
          description: "Digite o valor do produto",
          required: true,
        },
        taxa: {
          description: "Digite a taxa (%)",
          required: true,
        },
      },
    },
    (err, result) => {
      if (err) {
        console.log(err);
        return;
      }

      const valor = parseFloat(result.valor);
      const taxa = parseFloat(result.taxa);

      if (isNaN(valor) || isNaN(taxa)) {
        console.log("❌ Valores inválidos!");
        return;
      }

      const valorTaxa = (valor * taxa) / 100;
      const total = valor + valorTaxa;

      console.log("\n--- RESULTADO ---");
      console.log(`Valor original: R$ ${valor.toFixed(2)}`);
      console.log(`Taxa (${taxa}%): R$ ${valorTaxa.toFixed(2)}`);
      console.log(`Total com taxa: R$ ${total.toFixed(2)}\n`);
    }
  );
}