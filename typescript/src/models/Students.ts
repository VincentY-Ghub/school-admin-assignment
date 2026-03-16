import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { ClassTeacherSubjectStudentJunctionTable, ClassTeacherSubjectStudentJunctionTableId } from './ClassTeacherSubjectStudentJunctionTable';

export interface StudentsAttributes {
  studentID: number;
  studentName: string;
  studentEmail: string;
}

export type StudentsPk = "studentID";
export type StudentsId = Students[StudentsPk];
export type StudentsOptionalAttributes = "studentID";
export type StudentsCreationAttributes = Optional<StudentsAttributes, StudentsOptionalAttributes>;

export class Students extends Model<StudentsAttributes, StudentsCreationAttributes> implements StudentsAttributes {
  studentID!: number;
  studentName!: string;
  studentEmail!: string;

  // Students hasMany ClassTeacherSubjectStudentJunctionTable via studentEmail
  ClassTeacherSubjectStudentJunctionTables!: ClassTeacherSubjectStudentJunctionTable[];
  getClassTeacherSubjectStudentJunctionTables!: Sequelize.HasManyGetAssociationsMixin<ClassTeacherSubjectStudentJunctionTable>;
  setClassTeacherSubjectStudentJunctionTables!: Sequelize.HasManySetAssociationsMixin<ClassTeacherSubjectStudentJunctionTable, ClassTeacherSubjectStudentJunctionTableId>;
  addClassTeacherSubjectStudentJunctionTable!: Sequelize.HasManyAddAssociationMixin<ClassTeacherSubjectStudentJunctionTable, ClassTeacherSubjectStudentJunctionTableId>;
  addClassTeacherSubjectStudentJunctionTables!: Sequelize.HasManyAddAssociationsMixin<ClassTeacherSubjectStudentJunctionTable, ClassTeacherSubjectStudentJunctionTableId>;
  createClassTeacherSubjectStudentJunctionTable!: Sequelize.HasManyCreateAssociationMixin<ClassTeacherSubjectStudentJunctionTable>;
  removeClassTeacherSubjectStudentJunctionTable!: Sequelize.HasManyRemoveAssociationMixin<ClassTeacherSubjectStudentJunctionTable, ClassTeacherSubjectStudentJunctionTableId>;
  removeClassTeacherSubjectStudentJunctionTables!: Sequelize.HasManyRemoveAssociationsMixin<ClassTeacherSubjectStudentJunctionTable, ClassTeacherSubjectStudentJunctionTableId>;
  hasClassTeacherSubjectStudentJunctionTable!: Sequelize.HasManyHasAssociationMixin<ClassTeacherSubjectStudentJunctionTable, ClassTeacherSubjectStudentJunctionTableId>;
  hasClassTeacherSubjectStudentJunctionTables!: Sequelize.HasManyHasAssociationsMixin<ClassTeacherSubjectStudentJunctionTable, ClassTeacherSubjectStudentJunctionTableId>;
  countClassTeacherSubjectStudentJunctionTables!: Sequelize.HasManyCountAssociationsMixin;

  static initModel(sequelize: Sequelize.Sequelize): typeof Students {
    return sequelize.define('Students', {
    studentID: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    studentName: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    studentEmail: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: "studentEmail"
    }
  }, {
    tableName: 'Students',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "studentID" },
        ]
      },
      {
        name: "studentEmail",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "studentEmail" },
        ]
      },
    ]
  }) as typeof Students;
  }
}
