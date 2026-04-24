import fs from 'fs';

export const deleteFiles = async (req, res)=>{
    const name = req.params.id;
    fs.unlink(name, (err)=>{
        if(err){
            return res.status(200).json({
                message: "Erro ao deletar o arquivo"
            });
        }
        return res.status(200).json({ message: "Arquivo deletado com sucesso!"})
    });

}