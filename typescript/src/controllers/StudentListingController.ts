import Express, { RequestHandler } from 'express';
import { StatusCodes } from 'http-status-codes';
import { initModels } from '../models/init-models';
import sequelize from '../config/database';
import axios from "axios";
import { Op } from "sequelize";

const StudentListingController = Express.Router();

interface studentEmailInt{
  studentEmail: string;
}

const studentlistingHandler: RequestHandler = async (req, res) => {
  const paramclassCode = req.params.classCode;
  const offset = Number(req.query.offset ?? 0);
  const limit = Number(req.query.limit ?? 500);
  const model = initModels(sequelize);

  var getExternalStudent = await axios.get(
    "http://localhost:5000/students",
    {
      params: {
        class: paramclassCode,
        offset: offset,
        limit: limit
      }
    }
  );

  const allLocalStudentInClass = await model.ClassTeacherSubjectStudentJunctionTable.findAll({
    where: {classCode: paramclassCode},
    attributes: ["studentEmail"]
  });

  console.log("internal");
  const dataStringify = JSON.stringify(allLocalStudentInClass);
  const dataParse = JSON.parse(dataStringify);

  const studentSet = new Set<string>();

  const uniqueStudents = dataParse.filter((s:any) => {
    if (studentSet.has(s.studentEmail)) {
      return false;
    }
    studentSet.add(s.studentEmail);
    return true;
  });

  const allStudentEmails = uniqueStudents.map((s:any) => s.studentEmail);

  console.log(allStudentEmails);

  const allLocalStudentDetails = await model.Students.findAll({
    where:{
      studentEmail:{
        [Op.in]: allStudentEmails
      }
    },
    attributes: ["studentID" ,"studentName", "studentEmail"]
  })

  const localStudent = allLocalStudentDetails.map(s => ({
    id: s.studentID,
    name: s.studentName,
    email: s.studentEmail
  }));


  const externalStudentData = getExternalStudent.data.students;

  const combinedStudentDetails = [...externalStudentData,...localStudent]

  combinedStudentDetails.sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  const students = combinedStudentDetails.slice(
    offset,
    offset + limit
  );

  return res.json({count: localStudent.length + externalStudentData.length,students});
}

StudentListingController.get('/class/:classCode/students', studentlistingHandler);

export default StudentListingController;
