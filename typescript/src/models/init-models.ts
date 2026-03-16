import type { Sequelize } from "sequelize";
import { ClassTeacherSubjectStudentJunctionTable as _ClassTeacherSubjectStudentJunctionTable } from "./ClassTeacherSubjectStudentJunctionTable";
import type { ClassTeacherSubjectStudentJunctionTableAttributes, ClassTeacherSubjectStudentJunctionTableCreationAttributes } from "./ClassTeacherSubjectStudentJunctionTable";
import { Classes as _Classes } from "./Classes";
import type { ClassesAttributes, ClassesCreationAttributes } from "./Classes";
import { Students as _Students } from "./Students";
import type { StudentsAttributes, StudentsCreationAttributes } from "./Students";
import { Subjects as _Subjects } from "./Subjects";
import type { SubjectsAttributes, SubjectsCreationAttributes } from "./Subjects";
import { TeacherSubjectJunctionTable as _TeacherSubjectJunctionTable } from "./TeacherSubjectJunctionTable";
import type { TeacherSubjectJunctionTableAttributes, TeacherSubjectJunctionTableCreationAttributes } from "./TeacherSubjectJunctionTable";
import { Teachers as _Teachers } from "./Teachers";
import type { TeachersAttributes, TeachersCreationAttributes } from "./Teachers";

export {
  _ClassTeacherSubjectStudentJunctionTable as ClassTeacherSubjectStudentJunctionTable,
  _Classes as Classes,
  _Students as Students,
  _Subjects as Subjects,
  _TeacherSubjectJunctionTable as TeacherSubjectJunctionTable,
  _Teachers as Teachers,
};

export type {
  ClassTeacherSubjectStudentJunctionTableAttributes,
  ClassTeacherSubjectStudentJunctionTableCreationAttributes,
  ClassesAttributes,
  ClassesCreationAttributes,
  StudentsAttributes,
  StudentsCreationAttributes,
  SubjectsAttributes,
  SubjectsCreationAttributes,
  TeacherSubjectJunctionTableAttributes,
  TeacherSubjectJunctionTableCreationAttributes,
  TeachersAttributes,
  TeachersCreationAttributes,
};

export function initModels(sequelize: Sequelize) {
  const ClassTeacherSubjectStudentJunctionTable = _ClassTeacherSubjectStudentJunctionTable.initModel(sequelize);
  const Classes = _Classes.initModel(sequelize);
  const Students = _Students.initModel(sequelize);
  const Subjects = _Subjects.initModel(sequelize);
  const TeacherSubjectJunctionTable = _TeacherSubjectJunctionTable.initModel(sequelize);
  const Teachers = _Teachers.initModel(sequelize);

  ClassTeacherSubjectStudentJunctionTable.belongsTo(Classes, { as: "classCode_Class", foreignKey: "classCode"});
  Classes.hasMany(ClassTeacherSubjectStudentJunctionTable, { as: "ClassTeacherSubjectStudentJunctionTables", foreignKey: "classCode"});
  ClassTeacherSubjectStudentJunctionTable.belongsTo(Students, { as: "studentEmail_Student", foreignKey: "studentEmail"});
  Students.hasMany(ClassTeacherSubjectStudentJunctionTable, { as: "ClassTeacherSubjectStudentJunctionTables", foreignKey: "studentEmail"});
  ClassTeacherSubjectStudentJunctionTable.belongsTo(Subjects, { as: "subjectCode_Subject", foreignKey: "subjectCode"});
  Subjects.hasMany(ClassTeacherSubjectStudentJunctionTable, { as: "ClassTeacherSubjectStudentJunctionTables", foreignKey: "subjectCode"});
  TeacherSubjectJunctionTable.belongsTo(Subjects, { as: "subject", foreignKey: "subjectID"});
  Subjects.hasMany(TeacherSubjectJunctionTable, { as: "TeacherSubjectJunctionTables", foreignKey: "subjectID"});
  ClassTeacherSubjectStudentJunctionTable.belongsTo(Teachers, { as: "teacherEmail_Teacher", foreignKey: "teacherEmail"});
  Teachers.hasMany(ClassTeacherSubjectStudentJunctionTable, { as: "ClassTeacherSubjectStudentJunctionTables", foreignKey: "teacherEmail"});
  TeacherSubjectJunctionTable.belongsTo(Teachers, { as: "teacher", foreignKey: "teacherID"});
  Teachers.hasMany(TeacherSubjectJunctionTable, { as: "TeacherSubjectJunctionTables", foreignKey: "teacherID"});

  return {
    ClassTeacherSubjectStudentJunctionTable: ClassTeacherSubjectStudentJunctionTable,
    Classes: Classes,
    Students: Students,
    Subjects: Subjects,
    TeacherSubjectJunctionTable: TeacherSubjectJunctionTable,
    Teachers: Teachers,
  };
}
