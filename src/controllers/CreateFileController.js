import fs from 'fs'

export const createFiles = async(req, res)=>{

    const {name, content} = req.body;

    if (!name || content === undefined) {
        return res.status(200).json({
            message: "Coloque um nome para o arquivo"
        });
    }

    fs.appendFile(name, content, (err)=>{
        if(err);
        return res.status(200).json({ message: "Arquivo criado" })
    });

};