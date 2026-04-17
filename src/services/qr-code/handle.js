import qr from "qrcode-terminal";
import chalk from "chalk";

export default function handle(err, result) {
  if (err) {
    console.log("Erro na aplicação");
    return;
  }

  const isSmall = result.type == 2;

  qr.generate(result.link, { small: isSmall }, (qrcode) => {
    console.log(chalk.green("\nQR Code gerado com sucesso:\n"));
    console.log(qrcode);
  });
}