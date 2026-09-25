import { faker } from '@faker-js/faker';
import mysql from 'mysql2/promise';

let user = () => {
  return {
    userId: faker.string.uuid(),
    username: faker.internet.username(),
    email: faker.internet.email(),
    avatar: faker.image.avatar(),
    password: faker.internet.password(),
    birthdate: faker.date.birthdate(),
    registeredAt: faker.date.past(),
  };
};

let getUser = () => {
  return {
    userID: faker.string.uuid(),
    username: faker.internet.username(),
    email: faker.internet.email(),
    password: faker.internet.password(),
  };
};

// let user = () => {
//     let
//     return []
// }

const connection = await mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'node',
  password: '739486',
});

let query = `insert into fakerData values (4,"${faker.internet.username()}",23)`;
let query2 = `select * from fakerData`;

for (let i = 0; i < 1000; i++) {
  try {
    const [result] = await connection.query(query);
    console.log(result);
  } catch (err) {
    console.log(err);
  }
}

// try {
//   const [results, fields] = await connection.query('SELECT * FROM `fakerData`');

//   console.log(results); // results contains rows returned by server
//   console.log(fields); // fields contains extra meta data about results, if available
// } catch (err) {
//   confsole.log(err);
// }

await connection.end();
