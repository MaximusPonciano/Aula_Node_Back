import express from 'express';
import createFiles from './routes/CreateFileRoutes.js'
import deleteFiles from './routes/DeleteFileRoutes.js';

const app = express();
const port = 3000;

app.use(express.json());

app.use('/files', createFiles);
app.use('/files', deleteFiles);

app.listen(port, ()=>{
    console.log("subiu");
});