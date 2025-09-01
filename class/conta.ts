 export abstract class conta {
   
    private name: string;
    private readonly numerodaConta: number;
    saldo: number;

    private status: boolean = true ;

    constructor(name: string, numerodaConta: number, saldo: number) {
        this.name = name;
        this.numerodaConta = numerodaConta;
        this.saldo = saldo;
    }

    depositar():void{

        if(this.validarStatus()){
            console.log("Deposito realizado com sucesso");
        } else {
            console.log("Conta inválida");
        }
    }

    sacar():void{
        console.log("Saque realizado com sucesso");
    }

    getSaldo():void{
        console.log(`Seu saldo é de: ${this.saldo}`);
    }

    escolherNome(name: string):void{
       this.name = name;
       console.log(`Seu nome é: ${this.name}`);
    }

    getName = (name: string): string => {
        return this.name;
    }


    private validarStatus():boolean{
        if (this.status){

            return this.status

        }

        else{

        throw new Error ('conta invalida')

        }
    }

 

}