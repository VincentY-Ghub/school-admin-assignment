import { Request, Response } from "express";
import { initModels } from "../models/init-models";
import UpdateClassNameController from "../controllers/UpdateClassNameController";

jest.mock("../models/init-models");

describe("UpdateClassNameController", () => {

  it("should return 204 when update succeeds", async () => {

    (initModels as jest.Mock).mockReturnValue({
      Classes: {
        update: jest.fn().mockResolvedValue([1])
      }
    });

    const req = {
      params: { classCode: "C1" },
      body: { className: "New Name" }
    } as unknown as Request;

    const res = {
      sendStatus: jest.fn()
    } as unknown as Response;

    const handler = UpdateClassNameController.stack[0].route.stack[0].handle;

    await handler(req, res);

    expect(res.sendStatus).toHaveBeenCalledWith(204);

  });

  it("should return 400 when update fails", async () => {

    (initModels as jest.Mock).mockReturnValue({
      Classes: {
        update: jest.fn().mockResolvedValue([0])
      }
    });

    const req = {
      params: { classCode: "C1" },
      body: { className: "New Name" }
    } as unknown as Request;

    const res = {
      sendStatus: jest.fn()
    } as unknown as Response;

    const handler = UpdateClassNameController.stack[0].route.stack[0].handle;

    await handler(req, res);

    expect(res.sendStatus).toHaveBeenCalledWith(400);

  });

});
