# Paso a paso instalación del backend para API Rest CRUD

Para hacer un backend en nodeJS usando Express (ESModules): MSQL2, cors, JWT, bcryptjs, Axios, dotenv, nodemon y eslint+prettier

Para crear el package.json

npm init -y

cambiamos el
"type": "commonjs",
a
"type": "module",

## todos los coamndos de las dependencias uno a uno:

---

npm install mysql2
npm install cors
npm install jsonwebtoken
npm install bcryptjs
npm install axios --> solo instalar en el backend si conectamos con una APi externa
npm install dotenv
npm install --save-dev nodemon

## en un solo comando:

---

npm install mysql2 cors jsonwebtoken bcryptjs axios dotenv && npm install --save-dev nodemon

¿Por qué dotenv no va en -dev?
Porque aunque solo lo uses para cargar variables, tu app lo necesita cuando se ejecuta en producción
(a menos que uses otro sistema para manejar variables de entorno).
Si lo pusieras en devDependencies, en algunos despliegues podría no instalarse y tu app fallaría al arrancar.

## Eslint y Prettier (ver ESLINTPRETTIER.md)

---

.env

PORT=4000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=niotecbd

JWT_SECRET=supersecreto1234
