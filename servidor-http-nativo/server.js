import http from 'node:http'

const porta = 3000;

const server = http.createServer();

const requisicao = (req, res) => {
    console.log('recurso criado $(req.method) $(req.url) $(new Date().toISOString())');

    res.statusCode = 201;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({"chave":"valor"}));
};

server.on('request', requisicao);

server.listen(porta, () => {
    console.log('servidor ouvindo na porta $(porta)');
});
