import { Request, Response } from "express";
import axios from "axios";
import { initModels } from "../models/init-models";
import StudentListingController from "../controllers/StudentListingController";

jest.mock("axios");
jest.mock("../models/init-models");

describe("StudentListingController", () => {

  it("should return combined student list", async () => {

    (axios.get as jest.Mock).mockResolvedValue({
      data: {
        count: 1,
        students: [
          { id: 10, name: "External Student", email: "ext@test.com" }
        ]
      }
    });

    (initModels as jest.Mock).mockReturnValue({
      ClassTeacherSubjectStudentJunctionTable: {
        findAll: jest.fn().mockResolvedValue([
          { studentEmail: "local@test.com" }
        ])
      },
      Students: {
        findAll: jest.fn().mockResolvedValue([
          {
            studentID: 1,
            studentName: "Local Student",
            studentEmail: "local@test.com"
          }
        ])
      }
    });

    const req = {
      params: { classCode: "C1" },
      query: { offset: "0", limit: "10" }
    } as unknown as Request;

    const res = {
      json: jest.fn()
    } as unknown as Response;

    const handler = StudentListingController.stack[0].route.stack[0].handle;

    await handler(req, res);

    expect(res.json).toHaveBeenCalled();

  });

});
