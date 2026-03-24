const express = require('express');
const app = express();
const users = [];

app.use(express.json());

app.get('/hello', (request, response) => {
    response.send('Hello, World!');
});

app.post('/user', (request, response) => {
    users.push(request.body);
    response.send('User added successfully');
});

app.get('/users', (request, response) => {
    response.send(users);
});

app.delete('/user/:id', (request, response) => {
    const id = request.params.id;
    const user = users.find(user => user.id === id);
    users.splice(users.indexOf(user), 1);
    response.send('Usuario eliminado exitosamente');
});

app.put('/user/:id', (request, response) => {
    const id = request.params.id;
    const user = users.find(user => user.id === id);
    const newpassword = request.body.password;
    user.password = newpassword;
    response.send('Contraseña actualizada exitosamente');
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});