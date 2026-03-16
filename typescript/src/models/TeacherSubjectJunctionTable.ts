import * as Sequelize from 'sequelize';
import { DataTypes, Model, Optional } from 'sequelize';
import type { Subjects, SubjectsId } from './Subjects';
import type { Teachers, TeachersId } from './Teachers';

export interface TeacherSubjectJunctionTableAttributes {
  teacherSubjectsJunctionID: number;
  teacherID: number;
  subjectID: number;
}

export type TeacherSubjectJunctionTablePk = "teacherSubjectsJunctionID";
export type TeacherSubjectJunctionTableId = TeacherSubjectJunctionTable[TeacherSubjectJunctionTablePk];
export type TeacherSubjectJunctionTableOptionalAttributes = "teacherSubjectsJunctionID";
export type TeacherSubjectJunctionTableCreationAttributes = Optional<TeacherSubjectJunctionTableAttributes, TeacherSubjectJunctionTableOptionalAttributes>;

export class TeacherSubjectJunctionTable extends Model<TeacherSubjectJunctionTableAttributes, TeacherSubjectJunctionTableCreationAttributes> implements TeacherSubjectJunctionTableAttributes {
  teacherSubjectsJunctionID!: number;
  teacherID!: number;
  subjectID!: number;

  // TeacherSubjectJunctionTable belongsTo Subjects via subjectID
  subject!: Subjects;
  getSubject!: Sequelize.BelongsToGetAssociationMixin<Subjects>;
  setSubject!: Sequelize.BelongsToSetAssociationMixin<Subjects, SubjectsId>;
  createSubject!: Sequelize.BelongsToCreateAssociationMixin<Subjects>;
  // TeacherSubjectJunctionTable belongsTo Teachers via teacherID
  teacher!: Teachers;
  getTeacher!: Sequelize.BelongsToGetAssociationMixin<Teachers>;
  setTeacher!: Sequelize.BelongsToSetAssociationMixin<Teachers, TeachersId>;
  createTeacher!: Sequelize.BelongsToCreateAssociationMixin<Teachers>;

  static initModel(sequelize: Sequelize.Sequelize): typeof TeacherSubjectJunctionTable {
    return sequelize.define('TeacherSubjectJunctionTable', {
    teacherSubjectsJunctionID: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    teacherID: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Teachers',
        key: 'teacherID'
      }
    },
    subjectID: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Subjects',
        key: 'subjectID'
      }
    }
  }, {
    tableName: 'TeacherSubjectJunctionTable',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "teacherSubjectsJunctionID" },
        ]
      },
      {
        name: "fk_subjects2",
        using: "BTREE",
        fields: [
          { name: "subjectID" },
        ]
      },
      {
        name: "fk_teachers2",
        using: "BTREE",
        fields: [
          { name: "teacherID" },
        ]
      },
    ]
  }) as typeof TeacherSubjectJunctionTable;
  }
}
