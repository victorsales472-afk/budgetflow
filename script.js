let orcamento = document.getElementById('orcamento')
let input = document.getElementById('input-limite')
let total = document.getElementById('valor')
let barra = document.getElementById('barra-progresso')
let vitrine = document.getElementById('produtos')
let txt1 = document.getElementById('txt1')
let txt2 = document.getElementById('txt2')
let bnt = document.getElementById('bnt-adicionar')
let lista = document.getElementById('lista')
let statusTexto = document.getElementById('status-texto')
let valortotal = 0

function atualizarBarra() {
    let limite = Number(input.value) || 2000
    let porcentagem = (valortotal / limite) * 100
    let pct = Math.round(porcentagem)

    barra.style.width = Math.min(porcentagem, 100) + '%'
    statusTexto.classList.remove('status-verde', 'status-amarelo', 'status-vermelho')

    if (porcentagem <= 40) {
        barra.style.backgroundColor = "#10B981"
        statusTexto.textContent = `Dentro do orçamento (${pct}%)`
        statusTexto.classList.add('status-verde')
    } else if (porcentagem <= 70) {
        barra.style.backgroundColor = "#F59E0B"
        statusTexto.textContent = `Atenção: perto do limite (${pct}%)`
        statusTexto.classList.add('status-amarelo')
    } else {
        barra.style.backgroundColor = "#EF4444"
        statusTexto.textContent = `Orçamento estourado (${pct}%)`
        statusTexto.classList.add('status-vermelho')
    }
}

function adicionarAoCarrinho(nomeProduto, preco) {
    let novoItem = document.createElement('li')
    novoItem.textContent = `${nomeProduto} - R$ ${preco.toFixed(2)}`
    lista.appendChild(novoItem)
    valortotal = valortotal + preco
    total.textContent = `Total: R$ ${valortotal.toFixed(2)}`
    atualizarBarra()

    novoItem.addEventListener('click', () => {
        novoItem.remove()
        valortotal = valortotal - preco
        total.textContent = `Total: R$ ${valortotal.toFixed(2)}`
        atualizarBarra()
    })
}

// Busca 4 produtos reais da API e monta a vitrine
function carregarProdutos() {
    fetch('https://dummyjson.com/products?limit=8')
        .then(resposta => resposta.json())
        .then(dados => {
            dados.products.forEach(item => {
                let card = document.createElement('div')
                card.classList.add('produto')

                card.innerHTML = `
                    <img src="${item.thumbnail}" alt="${item.title}">
                    <span>${item.title} - R$ ${item.price.toFixed(2)}</span>
                    <button>Adicionar</button>
                `

                let botaoCard = card.querySelector('button')
                botaoCard.addEventListener('click', () => {
                    adicionarAoCarrinho(item.title, item.price)
                })

                vitrine.appendChild(card)
            })
        })
}

bnt.addEventListener('click', () => {
    let nome = txt1.value
    let preco = Number(txt2.value)

    if (nome !== '' && preco > 0) {
        adicionarAoCarrinho(nome, preco)
        txt1.value = ''
        txt2.value = ''
    }
})

input.addEventListener('input', atualizarBarra)
carregarProdutos()