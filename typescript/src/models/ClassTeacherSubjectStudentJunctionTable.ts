import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Classes, ClassesId } from './Classes';
import type { Students, StudentsId } from './Students';
import type { Subjects, SubjectsId } from './Subjects';
import type { Teachers, TeachersId } from './Teachers';

export interface ClassTeacherSubjectStudentJunctionTableAttributes {
  classTeacherSubjectJunctionID: number;
  classCode: string;
  subjectCode: string;
  teacherEmail: string;
  studentEmail: string;
  toDelete: number;
}

export type ClassTeacherSubjectStudentJunctionTablePk = "classTeacherSubjectJunctionID";
export type ClassTeacherSubjectStudentJunctionTableId = ClassTeacherSubjectStudentJunctionTable[ClassTeacherSubjectStudentJunctionTablePk];
export type ClassTeacherSubjectStudentJunctionTableOptionalAttributes = "classTeacherSubjectJunctionID";
export type ClassTeacherSubjectStudentJunctionTableCreationAttributes = Optional<ClassTeacherSubjectStudentJunctionTableAttributes, ClassTeacherSubjectStudentJunctionTableOptionalAttributes>;

export class ClassTeacherSubjectStudentJunctionTable extends Model<ClassTeacherSubjectStudentJunctionTableAttributes, ClassTeacherSubjectStudentJunctionTableCreationAttributes> implements ClassTeacherSubjectStudentJunctionTableAttributes {
  classTeacherSubjectJunctionID!: number;
  classCode!: string;
  subjectCode!: string;
  teacherEmail!: string;
  studentEmail!: string;
  toDelete!: number;

  // ClassTeacherSubjectStudentJunctionTable belongsTo Classes via classCode
  classCode_Class!: Classes;
  getClassCode_Class!: Sequelize.BelongsToGetAssociationMixin<Classes>;
  setClassCode_Class!: Sequelize.BelongsToSetAssociationMixin<Classes, ClassesId>;
  createClassCode_Class!: Sequelize.BelongsToCreateAssociationMixin<Classes>;
  // ClassTeacherSubjectStudentJunctionTable belongsTo Students via studentEmail
  studentEmail_Student!: Students;
  getStudentEmail_Student!: Sequelize.BelongsToGetAssociationMixin<Students>;
  setStudentEmail_Student!: Sequelize.BelongsToSetAssociationMixin<Students, StudentsId>;
  createStudentEmail_Student!: Sequelize.BelongsToCreateAssociationMixin<Students>;
  // ClassTeacherSubjectStudentJunctionTable belongsTo Subjects via subjectCode
  subjectCode_Subject!: Subjects;
  getSubjectCode_Subject!: Sequelize.BelongsToGetAssociationMixin<Subjects>;
  setSubjectCode_Subject!: Sequelize.BelongsToSetAssociationMixin<Subjects, SubjectsId>;
  createSubjectCode_Subject!: Sequelize.BelongsToCreateAssociationMixin<Subjects>;
  // ClassTeacherSubjectStudentJunctionTable belongsTo Teachers via teacherEmail
  teacherEmail_Teacher!: Teachers;
  getTeacherEmail_Teacher!: Sequelize.BelongsToGetAssociationMixin<Teachers>;
  setTeacherEmail_Teacher!: Sequelize.BelongsToSetAssociationMixin<Teachers, TeachersId>;
  createTeacherEmail_Teacher!: Sequelize.BelongsToCreateAssociationMixin<Teachers>;

  static initModel(sequelize: Sequelize.Sequelize): typeof ClassTeacherSubjectStudentJunctionTable {
    return sequelize.define('ClassTeacherSubjectStudentJunctionTable', {
    classTeacherSubjectJunctionID: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    classCode: {
      type: DataTypes.STRING(50),
      allowNull: false,
      references: {
        model: 'Classes',
        key: 'classCode'
      }
    },
    subjectCode: {
      type: DataTypes.STRING(50),
      allowNull: false,
      references: {
        model: 'Subjects',
        key: 'subjectCode'
      }
    },
    teacherEmail: {
      type: DataTypes.STRING(100),
      allowNull: false,
      references: {
        model: 'Teachers',
        key: 'teacherEmail'
      }
    },
    studentEmail: {
      type: DataTypes.STRING(100),
      allowNull: false,
      references: {
        model: 'Students',
        key: 'studentEmail'
      }
    },
    toDelete: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    tableName: 'ClassTeacherSubjectStudentJunctionTable',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "classTeacherSubjectJunctionID" },
        ]
      },
      {
        name: "classCode",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "classCode" },
          { name: "subjectCode" },
          { name: "teacherEmail" },
          { name: "studentEmail" },
        ]
      },
      {
        name: "fk_subjects",
        using: "BTREE",
        fields: [
          { name: "subjectCode" },
        ]
      },
      {
        name: "fk_teachers",
        using: "BTREE",
        fields: [
          { name: "teacherEmail" },
        ]
      },
      {
        name: "fk_students",
        using: "BTREE",
        fields: [
          { name: "studentEmail" },
        ]
      },
      {
        name: "fk_classes",
        using: "BTREE",
        fields: [
          { name: "classCode" },
        ]
      },
    ]
  }) as typeof ClassTeacherSubjectStudentJunctionTable;
  }
}
