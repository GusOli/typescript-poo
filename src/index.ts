import { contaPessoa } from '../class/contaPessoa';
import { contaEmpresa } from '../class/contaEmpresa';
import { conta } from '../class/conta';

const contaPessoa1: contaPessoa = new contaPessoa(1, "Joaquim", 1234, 1000);
console.log(contaPessoa1);
contaPessoa1.depositar()


const contaEmpresa1: contaEmpresa = new contaEmpresa("Empresa 1", 5678);

console.log(contaEmpresa1);



 
