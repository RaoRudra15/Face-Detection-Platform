import express from 'express';
import bcrypt from 'bcrypt';
import cors from 'cors';
import knex from 'knex';

const dataBase=knex({
  client: 'pg',
  connection: {
    host: '127.0.0.1',
    port: 5432,
    user: 'postgres',
    password: 'root',
    database: 'smart_brain',
  },
});



const app = express();

app.use(cors());
app.use(express.json());

// const database={
//     users:[
//         {
//             id:'123',
//             name:'John',
//             email:'john@gmail.com',
//             password:'cookies',
//             entries:0,
//             joined:new Date()
//         },
//         {
//             id:'124',
//             name:'Sally',
//             email:'sally@gmail.com',
//             password:'bananas',
//             entries:0,
//             joined:new Date()
//         }
//     ]
// }

app.get('/', (req, res) => {
  
  res.send(dataBase.users);
});

app.post('/signin', async (req, res) => {
    // const hash=await bcrypt.hash(req.body.password,12);
    // const ok=await bcrypt.compare(req.body.password,database.users[0].password);
    // if(req.body.email===database.users[1].email && req.body.password===database.users[1].password){
    //     res.json('success');
    // }else{ 
    //     res.status(400).json('error logging in');
    // }

    const {email,password} =req.body;

    return dataBase.select('email','hash').from('login')
            .where('email','=',email)
            .then(data=>{
              const isValid=bcrypt.compare(password,data[0]);
              if(isValid){
                return dataBase.select('*').from('users')
                .where('email','=',email)
                .then(user=>res.json(user[0]))
                .catch(err=>res.status(400).json("Not found"));
              }else{
                res.status(400).json("wrong credentials");
              }
            })
            .catch(err=>res.status(400).json('wrong credentials'));
});

app.post('/register',async (req,res)=>{
    

    // const hash = await bcrypt.hash(password, 12);
    // // const ok = await bcrypt.compare(password, hash);
    // // console.log(hash);
    // database.users.push({
    //     id:"125",
    //     name:name,
    //     email:email,
    //     password:hash,
    //     entries:0,
    //     joined:new Date()
    // }); 
    // res.json(database.users[database.users.length-1]); 

    const{name,email,password}=req.body;
    const hash = await bcrypt.hash(password, 12);

      dataBase.transaction(trx=>{
        return trx.insert({
          hash:hash,
          email:email
        })
        .into('login')
        .returning('email')
        .then(loginemail=>{
            trx('users')
            .returning('*')
            .insert({
              email:loginemail[0].email,
              name:name,
              joined:new Date(),
            }).then((response)=>{
              res.json(response[0]);
          })
        })
        .then(trx.commit)
        .catch(trx.rollback)
      })
      .catch(err=>res.status(400).json('unable to register'));
    
})

app.get('/profile/:id',(req,res)=>{
    const {id}=req.params;
    let found=false;
    dataBase.select('*').from('users').where({id:id})
    .then((user)=>{
      if(user.length) res.json(user[0]);
      else res.status(400).json('Not Found');
    }).catch(err=> json.status(400).json('error found'));
    
    
})

app.put('/image',(req,res)=>{
    const {id}=req.body;
    dataBase('users').where('id','=',id)
    .increment('entries',1)
    .returning('entries')
    .then(entries=>{
      res.json(entries[0]);
    })
    .catch(err=>res.status(400).json('error found'));
})

app.post("/api/face-detect", async (req, res) => {
  const { imageUrl } = req.body;

  try {
    const response = await fetch(
      "https://api.clarifai.com/v2/users/clarifai/apps/main/models/face-detection/versions/45fb9a671625463fa646c3523a3087d5/outputs",
      {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Authorization": `Key 4a00b29c4c864fe7b89e2e4b8a420d41`,
        },
        body: JSON.stringify({
          user_app_id: {
            user_id: "clarifai",
            app_id: "main",
          },
          inputs: [
            {
              data: {
                image: {
                  url: imageUrl,
                },
              },
            },
          ],
        }),
      }
    );

    const data = await response.json();
    res.json(data);

  } catch (err) {
    res.status(500).json("Error processing image");
  }
});

app.listen(5000, () => {
  console.log('Server is running on port 5000');
});