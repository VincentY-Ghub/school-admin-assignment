import Express, { RequestHandler } from 'express';
import { StatusCodes } from 'http-status-codes';
import Logger from '../config/logger';
import upload from '../config/multer';
import { convertCsvToJson } from '../utils';
import sequelize from '../config/database';
import { initModels } from '../models/init-models';


const DataImportController = Express.Router();
const LOG = new Logger('DataImportController.js');

interface Teacher {
  teacherEmail: string;
  teacherName: string;
}

interface Student {
  studentEmail: string;
  studentName: string;
}

interface Class {
  classCode: string;
  className: string;
}

interface Subject {
  subjectCode: string;
  subjectName: string;
}


// TODO: Please implement Question 1 requirement here
const dataImportHandler: RequestHandler = async (req, res) => {
  const { file } = req;
  sequelize.sync();
  //const data = await convertCsvToJson(file.path);
  const data = await convertCsvToJson(file.path);

  const model = initModels(sequelize);
  const teacherMap = new Map<string,Teacher>();
  const studentMap = new Map<string,Student>();
  const classMap = new Map<string,Class>();
  const subjectMap = new Map<string,Subject>();

  for(const row of data){

    teacherMap.set(row.teacherEmail,{
      teacherName: row.teacherName,
      teacherEmail: row.teacherEmail

    });

    studentMap.set(row.studentEmail,{
      studentEmail: row.studentEmail,
      studentName: row.studentName
    });

    classMap.set(row.classCode,{
      classCode: row.classCode,
      className: row.classname
    });

    subjectMap.set(row.subjectCode,{
      subjectCode: row.subjectCode,
      subjectName: row.subjectName
    });
  }

  const junctionRows = data.map((row) => ({
    classCode: row.classCode,
    subjectCode: row.subjectCode,
    teacherEmail: row.teacherEmail,
    studentEmail: row.studentEmail,
    toDelete: Number(row.toDelete)
  }));


  const teachers = Array.from(teacherMap.values());
  const students = Array.from(studentMap.values());
  const subjects = Array.from(subjectMap.values());
  const classes = Array.from(classMap.values());
  const junctionTable = Array.from(junctionRows.values());

  await model.Teachers.bulkCreate(teachers,{
    updateOnDuplicate: ["teacherName"]
  })

  await model.Students.bulkCreate(students,{
    updateOnDuplicate: ["studentName"]
  })

  await model.Subjects.bulkCreate(subjects,{
    updateOnDuplicate: ["subjectName"]
  })

  await model.Classes.bulkCreate(classes,{
    updateOnDuplicate: ["className"]
  })

  console.log(junctionTable);
  await model.ClassTeacherSubjectStudentJunctionTable.bulkCreate(junctionTable,{
    updateOnDuplicate: ["toDelete"]
  });

  return res.sendStatus(StatusCodes.NO_CONTENT);
}


DataImportController.post('/upload', upload.single('data'), dataImportHandler);

export default DataImportController;
