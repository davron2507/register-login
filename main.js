import readline from "readline";
import fs from "fs";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Are you want to login or register? 1 or 2", (ans) => {
  if (ans == 1) {
    rl.question("Enter your username!", (user) => {
      rl.question("Enter your password!", (pass) => {
        fs.readFile("users.json", "utf-8", (err, data) => {
          if (err) {
            console.log("Faylni o'qishda xato!");
            return rl.close();
          }
          data = JSON.parse(data);
          let exist = data.find(
            (e) => e.username === user && e.password === pass
          );
          if (!exist) {
            console.log("Username or Password invalid");
          } else {
            console.log("Successfully entered");
          }
          rl.close();
        });
      });
    });
  } else if (ans == 2) {
    rl.question("Create your username.  ", (regU) => {
      fs.readFile("users.json", "utf-8", (err, rawData) => {
        let data = [];

        if (!err) {
          try {
            data = JSON.parse(rawData);
          } catch (e) {
            data = [];
          }
        }
        let exist = data.find((e) => e.username == regU);
        if (exist) {
          console.log("Username already exists");
          rl.close();
        } else {
          rl.question("Create your password!   ", (regP) => {
            let newUser = {
              username: regU,
              password: regP,
            };
            data.push(newUser);

            fs.writeFile("users.json", JSON.stringify(data, null, 2), (err) => {
              if (err) {
                console.log("Saqlashda xato yuz berdi!");
              } else {
                console.log("Royxatdan otdingiz!");
              }
              rl.close();
            });
          });
        }
      });
    });
  } else {
    console.log("notogri tanlov");
    rl.close();
  }
});























// rl.question('waht is name? ', (name)=>{
//     console.log(`hello ${name}`)
//     rl.close
// })

// let options

// rl.question('Are you want to login or register?', (o)=>{
//     options = o
//     rl.close
// })

// console.log(options)



// const ans = await rl.question('Are you wantto login or register? 1 or 2')
// console.log(ans)

// rl.close()