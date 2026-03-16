import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { ClassTeacherSubjectStudentJunctionTable, ClassTeacherSubjectStudentJunctionTableId } from './ClassTeacherSubjectStudentJunctionTable';

export interface ClassesAttributes {
  classID: number;
  classCode: string;
  className: string;
}

export type ClassesPk = "classID";
export type ClassesId = Classes[ClassesPk];
export type ClassesOptionalAttributes = "classID";
export type ClassesCreationAttributes = Optional<ClassesAttributes, ClassesOptionalAttributes>;

export class Classes extends Model<ClassesAttributes, ClassesCreationAttributes> implements ClassesAttributes {
  classID!: number;
  classCode!: string;
  className!: string;

  // Classes hasMany ClassTeacherSubjectStudentJunctionTable via classCode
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

  static initModel(sequelize: Sequelize.Sequelize): typeof Classes {
    return sequelize.define('Classes', {
    classID: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    classCode: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: "classCode"
    },
    className: {
      type: DataTypes.STRING(255),
      allowNull: false
    }
  }, {
    tableName: 'Classes',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "classID" },
        ]
      },
      {
        name: "classCode",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "classCode" },
        ]
      },
    ]
  }) as typeof Classes;
  }
}
