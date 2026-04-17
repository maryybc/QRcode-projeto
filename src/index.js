import prompt from "prompt";
import { createQRCode, createTax } from "./services/qr-code/create.js";

async function main() {
  prompt.start();

  prompt.get(
    {
      properties: {
        option: {
          description: "Escolha uma opção:\n1 - Gerar QR Code\n2 - Calcular Taxa",
          required: true,
        },
      },
    },
    async (err, result) => {
      if (err) {
        console.log(err);
        return;
      }

      const option = result.option;

      switch (option) {
        case "1":
          await createQRCode();
          break;

        case "2":
          await createTax();
          break;

        default:
          console.log("❌ Opção inválida!");
      }
    }
  );
}

main();