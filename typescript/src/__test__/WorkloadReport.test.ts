import { Request, Response } from "express";
import { initModels } from "../models/init-models";
import sequelize from "../config/database";
import WorkloadReportController from "../controllers/WorkloadReportController";

jest.mock("../models/init-models");

describe("WorkloadReportController", () => {

  it("should return workload report", async () => {

    const mockFindAll = jest.fn().mockResolvedValue([
      {
        teacherEmail: "teacher@test.com",
        subjectCode: "MATH101",
        "subjectCode_Subject.subjectName": "Mathematics",
        classCount: "2"
      }
    ]);

    (initModels as jest.Mock).mockReturnValue({
      ClassTeacherSubjectStudentJunctionTable: {
        findAll: mockFindAll
      },
      Subjects: {}
    });

    const req = {} as Request;

    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    } as unknown as Response;

    const handler = WorkloadReportController.stack[0].route.stack[0].handle;

    await handler(req, res);

    expect(res.status).toHaveBeenCalledWith(200);

    expect(res.json).toHaveBeenCalledWith([
      {
        teacherEmail: "teacher@test.com",
        subjectCode: "MATH101",
        subjectName: "Mathematics",
        classCount: 2
      }
    ]);

  });

});
