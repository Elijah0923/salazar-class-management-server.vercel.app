const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

app.get(`/`,(req,res)=>{
res.send(`
<!DOCTYPE html>
<html>
    <head>
    <style>
        body {
            background-color: #b9e5ffff;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            text-align: center;
            padding-top: 100px;
            color: rgba(51, 51, 51, 1);
        }

        .frame {
            border: 3px solid hsla(0, 0%, 0%, 1.00);
            border-radius: 10px;
            padding: 20px;
            max-width: 420px;
            margin: 0 auto;
            box-shadow: 0 0 12px #0000001a;
        }

        h1 {
            color: rgba(230, 57, 89, 1);
            font-size: 1.6em;
            margin-bottom: 12px;
        }

        p {
            font-size: 0.95em;
            margin: 6px 0;
        }
    </style>
</head>
    <body>
    <div class="frame">
        <h1> Class Management</h1>
        <p></p>
        <p></p>
    </div>
    </body>
</html>
  `);
});

app.listen(PORT, () => {
  console.log(`server is running on http://localhost:${PORT}`);
});