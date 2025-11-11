// 1. Ouvir o evento de quando o usuário sair do campo
document.getElementById("cep").addEventListener("blur", (evento)=> {
   const elemento = evento.target;
   const cepInformado = elemento.value;

// 2. Validar CEP
if(!(cepInformado.length === 8))
    return;

// 3. Fazer busca no Viacep
//Promessa de que o fetch vai buscar esse recurso
fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
    .then(responde => responde.json())
    .then(data => {
        //3.2 Processamento da página
        if(!data.erro){
            document.getElementById('logradouro').value = data.logradouro;
            document.getElementById('bairro').value = data.bairro;
            document.getElementById('cidade').value = data.localidade;
            document.getElementById('estado').value = data.uf;
        }else{
            alert("CEP não encontrado.")
        }
    })
    .catch(error => console.error("Erro ao buscar o CEP:", error));

})