import { conta } from "./conta";

export class contaEmpresa extends conta {
   
          constructor(name: string, numerodaConta: number) {
              super(name, numerodaConta, 0); // Inicia o saldo com 0
          }

    emprestimo(){
        console.log("Emprestimo realizado com sucesso");
    }

    depositar():void{
        console.log("A empresa depositou!");
    }
}

