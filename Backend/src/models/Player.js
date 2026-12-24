import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

const Player = sequelize.define(
  'Player',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    surnameFirstNameDobKey: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    surname: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    firstName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    dateOfBirth: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    countryOfBirth: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    sex: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    height: {
      type: DataTypes.DECIMAL(4, 2),
      allowNull: true,
    },
    emailAddress: {
      type: DataTypes.STRING(180),
      allowNull: true,
    },
    telephone: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    postalAddress: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    creationUpdateDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    campaignCountry: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    campaignDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    idNo: {
      type: DataTypes.STRING(40),
      allowNull: false,
      unique: true,
    },
  },
  {
    tableName: 'players',
    timestamps: true,
  }
);

export default Player;
