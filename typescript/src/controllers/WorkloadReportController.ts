import Express, { RequestHandler } from "express";
import { StatusCodes } from "http-status-codes";
import { initModels } from "../models/init-models";
import sequelize from "../config/database";
import { fn, col } from "sequelize";

const WorkloadReportController = Express.Router();

const workloadreportHandler: RequestHandler = async (req, res) => {
  try {

    const models = initModels(sequelize);

    const report = await models.ClassTeacherSubjectStudentJunctionTable.findAll({
      attributes: [
        "teacherEmail",
        "subjectCode",
        [fn("COUNT", fn("DISTINCT", col("classCode"))), "classCount"]
      ],
      include: [
        {
          model: models.Subjects,
          as: "subjectCode_Subject",
          attributes: ["subjectName"]
        }
      ],
      where: {
        toDelete: 0
      },
      group: [
        "teacherEmail",
        "subjectCode",
        "subjectCode_Subject.subjectName"
      ],
      raw: true
    });

    const formatted = report.map((r: any) => ({
      teacherEmail: r.teacherEmail,
      subjectCode: r.subjectCode,
      subjectName: r["subjectCode_Subject.subjectName"],
      classCount: Number(r.classCount)
    }));

    res.status(StatusCodes.OK).json(formatted);

  } catch (error) {

    console.error(error);

    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: "Failed to generate workload report"
    });

  }
};

WorkloadReportController.get("/reports/workload", workloadreportHandler);

export default WorkloadReportController;
