import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { ClassTeacherSubjectStudentJunctionTable, ClassTeacherSubjectStudentJunctionTableId } from './ClassTeacherSubjectStudentJunctionTable';
import type { TeacherSubjectJunctionTable, TeacherSubjectJunctionTableId } from './TeacherSubjectJunctionTable';

export interface TeachersAttributes {
  teacherID: number;
  teacherName: string;
  teacherEmail: string;
}

export type TeachersPk = "teacherID";
export type TeachersId = Teachers[TeachersPk];
export type TeachersOptionalAttributes = "teacherID";
export type TeachersCreationAttributes = Optional<TeachersAttributes, TeachersOptionalAttributes>;

export class Teachers extends Model<TeachersAttributes, TeachersCreationAttributes> implements TeachersAttributes {
  teacherID!: number;
  teacherName!: string;
  teacherEmail!: string;

  // Teachers hasMany ClassTeacherSubjectStudentJunctionTable via teacherEmail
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
  // Teachers hasMany TeacherSubjectJunctionTable via teacherID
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

  static initModel(sequelize: Sequelize.Sequelize): typeof Teachers {
    return sequelize.define('Teachers', {
    teacherID: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    teacherName: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    teacherEmail: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: "teacherEmail"
    }
  }, {
    tableName: 'Teachers',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "teacherID" },
        ]
      },
      {
        name: "teacherEmail",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "teacherEmail" },
        ]
      },
    ]
  }) as typeof Teachers;
  }
}
