import http from 'node:http'
import { URL } from 'node:url'

const porta = 3000

const server = http.createServer()

const requisicao = (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.statusCode = 200
    const urlObj = new URL(req.url, `http://${req.headers.host}`);

    if (req.method === 'GET' && urlObj.pathname === '/saudacao') {
        const nome = urlObj.searchParams.get('nome');
        return res.end(JSON.stringify({ "nome": nome }));
    }
    else if (req.method === 'GET' && urlObj.pathname === '/') {
        return res.end(JSON.stringify({ "data": "esta é a pagina inicial" }));
    }
    else if (req.method === 'GET' && urlObj.pathname === '/contato') {
        return res.end(JSON.stringify({ "data": [{ "telefone": "67 99999999" }, { "email": "sixseven@gmail.com" }, { "": "" }] }));
    }
    else if (req.method === 'GET' && urlObj.pathname === '/status') {
        return res.end(JSON.stringify({ "status": "ok" }));
    }
    else if (req.method === 'GET' && urlObj.pathname === '/produtos') {
        return res.end(JSON.stringify({ "produtos": [{ "coisa1": "9,99" }, { "coisa2": "9,99" }, { "coisa3": "9,99" }] }));
    } else {
        res.statusCode = 404
        res.end("rota nao encontrada")
    };

    console.log(`Requisição recebida! ${req.method} ${req.url}`);
    res.end();
}

server.on('request', requisicao);

server.listen(porta, () => {
    console.log(`Servidor ouvindo na porta ${porta}`)
});