import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { ClassTeacherSubjectStudentJunctionTable, ClassTeacherSubjectStudentJunctionTableId } from './ClassTeacherSubjectStudentJunctionTable';
import type { TeacherSubjectJunctionTable, TeacherSubjectJunctionTableId } from './TeacherSubjectJunctionTable';

export interface SubjectsAttributes {
  subjectID: number;
  subjectCode: string;
  subjectName: string;
}

export type SubjectsPk = "subjectID";
export type SubjectsId = Subjects[SubjectsPk];
export type SubjectsOptionalAttributes = "subjectID";
export type SubjectsCreationAttributes = Optional<SubjectsAttributes, SubjectsOptionalAttributes>;

export class Subjects extends Model<SubjectsAttributes, SubjectsCreationAttributes> implements SubjectsAttributes {
  subjectID!: number;
  subjectCode!: string;
  subjectName!: string;

  // Subjects hasMany ClassTeacherSubjectStudentJunctionTable via subjectCode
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
  // Subjects hasMany TeacherSubjectJunctionTable via subjectID
  TeacherSubjectJunctionTables!: TeacherSubjectJunctionTable[];
  getTeacherSubjectJunctionTables!: Sequelize.HasManyGetAssociationsMixin<TeacherSubjectJunctionTable>;
  setTeacherSubjectJunctionTables!: Sequelize.HasManySetAssociationsMixin<TeacherSubjectJunctionTable, TeacherSubjectJunctionTableId>;
  addTeacherSubjectJunctionTable!: Sequelize.HasManyAddAssociationMixin<TeacherSubjectJunctionTable, TeacherSubjectJunctionTableId>;
  addTeacherSubjectJunctionTables!: Sequelize.HasManyAddAssociationsMixin<TeacherSubjectJunctionTable, TeacherSubjectJunctionTableId>;
  createTeacherSubjectJunctionTable!: Sequelize.HasManyCreateAssociationMixin<TeacherSubjectJunctionTable>;
  removeTeacherSubjectJunctionTable!: Sequelize.HasManyRemoveAssociationMixin<TeacherSubjectJunctionTable, TeacherSubjectJunctionTableId>;
  removeTeacherSubjectJunctionTables!: Sequelize.HasManyRemoveAssociationsMixin<TeacherSubjectJunctionTable, TeacherSubjectJunctionTableId>;
  hasTeacherSubjectJunctionTable!: Sequelize.HasManyHasAssociationMixin<TeacherSubjectJunctionTable, TeacherSubjectJunctionTableId>;
  hasTeacherSubjectJunctionTables!: Sequelize.HasManyHasAssociationsMixin<TeacherSubjectJunctionTable, TeacherSubjectJunctionTableId>;
  countTeacherSubjectJunctionTables!: Sequelize.HasManyCountAssociationsMixin;

  static initModel(sequelize: Sequelize.Sequelize): typeof Subjects {
    return sequelize.define('Subjects', {
    subjectID: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    subjectCode: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: "subjectCode"
    },
    subjectName: {
      type: DataTypes.STRING(255),
      allowNull: false
    }
  }, {
    tableName: 'Subjects',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "subjectID" },
        ]
      },
      {
        name: "subjectCode",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "subjectCode" },
        ]
      },
    ]
  }) as typeof Subjects;
  }
}
