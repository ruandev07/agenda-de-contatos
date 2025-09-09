document.getElementById('form-contato').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o envio padrão do formulário

    // 1. Obter os valores dos campos do formulário
    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;

    // 2. Criar uma nova linha (<tr>) e células (<td>) para a tabela
    const novaLinha = document.createElement('tr');
    const celulaNome = document.createElement('td');
    const celulaTelefone = document.createElement('td');

    // 3. Adicionar os valores às células
    celulaNome.textContent = nome;
    celulaTelefone.textContent = telefone;

    // 4. Adicionar as células à linha
    novaLinha.appendChild(celulaNome);
    novaLinha.appendChild(celulaTelefone);

    // 5. Adicionar a linha ao corpo da tabela
    document.getElementById('corpo-tabela').appendChild(novaLinha);

    // 6. Limpar os campos do formulário após o cadastro
    document.getElementById('form-contato').reset();
});