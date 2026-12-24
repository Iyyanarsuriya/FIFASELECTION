import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';
import Player from './Player.js';

const MedicalCampaign = sequelize.define(
  'MedicalCampaign',
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    playerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: Player,
        key: 'id',
      },
    },
    idNo: {
      type: DataTypes.STRING(40),
      allowNull: false,
    },
    surnameFirstNameDobKey: {
      type: DataTypes.STRING(255),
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
    campaignCountry: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    campaignDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    // 1. Biometrics
    weight: { type: DataTypes.STRING(50), allowNull: true },
    bodyMassIndex: { type: DataTypes.STRING(50), allowNull: true },
    // 2. Body Composition
    fatMass: { type: DataTypes.STRING(50), allowNull: true },
    fatFreeMass: { type: DataTypes.STRING(50), allowNull: true },
    muscleMass: { type: DataTypes.STRING(50), allowNull: true },
    leanMass: { type: DataTypes.STRING(50), allowNull: true },
    boneMineralContent: { type: DataTypes.STRING(50), allowNull: true },
    // 3. Oximetry
    oxygenStructuring: { type: DataTypes.STRING(50), allowNull: true },
    bloodPressureIndex: { type: DataTypes.STRING(50), allowNull: true },
    arterialElasticity: { type: DataTypes.STRING(50), allowNull: true },
    arterialStiffness: { type: DataTypes.STRING(50), allowNull: true },
    heartRate: { type: DataTypes.STRING(50), allowNull: true },
    maximumHeartRate: { type: DataTypes.STRING(50), allowNull: true },
    heartRateVariability: { type: DataTypes.STRING(50), allowNull: true },
    respiratoryRate: { type: DataTypes.STRING(50), allowNull: true },
    // 4. Hydration
    fatFreeHydration: { type: DataTypes.STRING(50), allowNull: true },
    totalWater: { type: DataTypes.STRING(50), allowNull: true },
    intracellularWater: { type: DataTypes.STRING(50), allowNull: true },
    extracellularWater: { type: DataTypes.STRING(50), allowNull: true },
    // 6. Metabolism
    basalMetabolism: { type: DataTypes.STRING(50), allowNull: true },
    energyRequirements: { type: DataTypes.STRING(50), allowNull: true },
    activeCellMass: { type: DataTypes.STRING(50), allowNull: true },
    proteinMass: { type: DataTypes.STRING(50), allowNull: true },
    // 7. Blood Pressure
    systolicPressure: { type: DataTypes.STRING(50), allowNull: true },
    diastolicPressure: { type: DataTypes.STRING(50), allowNull: true },
    meanArterialPressure: { type: DataTypes.STRING(50), allowNull: true },
  },
  {
    tableName: 'medical_campaigns',
    timestamps: true,
  }
);

export default MedicalCampaign;
