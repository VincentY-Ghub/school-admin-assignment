import DataImportController from "../controllers/DataImportController";
import { convertCsvToJson } from "../utils";
import { initModels } from "../models/init-models";

jest.mock("../utils");
jest.mock("../models/init-models");

jest.mock("../config/multer", () => ({
  single: () => (req: any, res: any, next: any) => {
    req.file = { path: "mock.csv" };
    next();
  }
}));

jest.mock("../config/database", () => ({
  sync: jest.fn()
}));

describe("DataImportController", () => {

  const mockBulkCreate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    (convertCsvToJson as jest.Mock).mockResolvedValue([
      {
        teacherEmail: "teacher@test.com",
        teacherName: "Teacher",
        studentEmail: "student@test.com",
        studentName: "Student",
        classCode: "C1",
        classname: "Class1",
        subjectCode: "MATH101",
        subjectName: "Mathematics",
        toDelete: "0"
      }
    ]);

    (initModels as jest.Mock).mockReturnValue({
      Teachers: { bulkCreate: mockBulkCreate },
      Students: { bulkCreate: mockBulkCreate },
      Subjects: { bulkCreate: mockBulkCreate },
      Classes: { bulkCreate: mockBulkCreate },
      ClassTeacherSubjectStudentJunctionTable: {
        bulkCreate: mockBulkCreate
      }
    });

    mockBulkCreate.mockResolvedValue([]);
  });

  it("should import CSV and return 204", async () => {

    const req: any = {};
    const res: any = {
      sendStatus: jest.fn()
    };

    const multerMiddleware =
      DataImportController.stack[0].route.stack[0].handle;

    const controllerHandler =
      DataImportController.stack[0].route.stack[1].handle;

    await multerMiddleware(req, res, () => {});

    await controllerHandler(req, res);

    expect(convertCsvToJson).toHaveBeenCalledWith("mock.csv");

    expect(mockBulkCreate).toHaveBeenCalled();

    expect(res.sendStatus).toHaveBeenCalledWith(204);

  });

});
