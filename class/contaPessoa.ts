import { conta } from "./conta";

 export class contaPessoa extends conta {
    doc_id: number

    constructor(doc_id: number,name: string, numerodaConta: number, saldo: number) {
        super(name, numerodaConta, saldo);
        this.doc_id = doc_id
    }


}