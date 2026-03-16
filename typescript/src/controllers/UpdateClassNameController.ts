import Express, { RequestHandler } from 'express';
import { StatusCodes } from 'http-status-codes';
import { initModels } from '../models/init-models';
import sequelize from '../config/database';

const UpdateClassNameController = Express.Router();

const updateclassnameHandler: RequestHandler = async (req, res) => {
  const paramClassCode = req.params.classCode as string;
  const paramClassName = req.body.className;
  const model = initModels(sequelize);

  const updateClassName = await model.Classes.update(
    {className: paramClassName},
    {where: {classCode: paramClassCode}}
  )

  if(updateClassName[0] == 1){
    return res.sendStatus(StatusCodes.NO_CONTENT);
  }else{
    return res.sendStatus(StatusCodes.BAD_REQUEST);
  }
}

UpdateClassNameController.put('/class/:classCode', updateclassnameHandler);

export default UpdateClassNameController;
