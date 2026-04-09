let totalCompra;

function adicionarCarrinho(){
    let carrinho = document.querySelector('.carrinho');
    if (carrinho.style.display == 'block'){
        carrinho.style.display = 'none';
    }
    else{
        carrinho.style.display = 'block';
    }

    let nomeProduto;
    let precoProduto

    let pedido = document.querySelector("input[name='produto']:checked");
 
    if(!pedido){
        alert('Selecione um produto!');
        return
    }
    
    let quantidade = parseInt(document.getElementById('quantidade').value);
    if(!quantidade || quantidade <= 0){
        alert("Quantidade inválida, digite um número.");
        return;
    }
   
    switch (pedido.value){
        case "01":
            nomeProduto = 'Jersey San Jose Sharks Verde-Água';
            precoProduto = 250.00;
            break;
         case "02":
            nomeProduto = 'Jersey San Jose Sharks Preta';
            precoProduto = 250.00;
            break;
        case "03":
            nomeProduto = 'T-Shirt San Jose Sharks Verde-Água';
            precoProduto = 70.00;
            break;
        case "04":
            nomeProduto = 'Jersey Montréal Candiens Vermelha';
            precoProduto = 250.00;
            break;
         case "05":
            nomeProduto = 'Jersey Montréal Candiens Azul';
            precoProduto = 250.00;
            break;
        case "06":
            nomeProduto = 'T-Shirt Montréal Candiens Azul escuroF';
            precoProduto = 70.00;
            break;
        default:
            alert('Código Inválido!');
            break
    }
   
    totalCompra = quantidade * precoProduto;
 
    document.getElementById('nome-produto').innerHTML = `Nome Produto: ${nomeProduto}`;
    document.getElementById('quantidade-produto').innerHTML = `Quantidade Produto: ${quantidade}`;
    document.getElementById('preco-produto').innerHTML = `Preço Produto: R$${precoProduto.toFixed(2)}`;
    document.getElementById('valor-carrinho').innerHTML = `Valor Compra: R$${totalCompra.toFixed(2)}`;
       
}

function formaPagamento(){
    let formaPagamento = document.querySelector('.container-pagamento');
    if (formaPagamento.style.display == 'block'){
        formaPagamento.style.display = 'none';
    }
    else{
        formaPagamento.style.display = 'block';
    }
}

function comprarProdutos(){
    let pagamento = document.getElementById('pagamento').value;
    switch(pagamento){
    case "cartao":
        let cartao = totalCompra + ( totalCompra*0.10);
        document.getElementById('total').innerHTML = `Total: R$${cartao.toFixed(2)}`;
        document.getElementById('texto').innerHTML = `COMPRA FINALIZADA :)`;
        break;
    case "pix":
        let pix = totalCompra - (totalCompra*0.05);
        document.getElementById('total').innerHTML = `Total: R$${pix.toFixed(2)}`;
        document.getElementById('texto').innerHTML = `COMPRA FINALIZADA :)`;
        break
    case "dinheiro":
        let dinheiro = totalCompra;
        document.getElementById('total').innerHTML = `Total: R$${dinheiro.toFixed(2)}`;
        document.getElementById('texto').innerHTML = `COMPRA FINALIZADA :)`;
        break;
    default:
        alert('Selecione uma forma de pagamento!');
        break;
    }

    let final = document.querySelector('.final');
    if (final.style.display == 'block'){
        final.style.display = 'none';
    }
    else{
        final.style.display = 'block';
    }
}