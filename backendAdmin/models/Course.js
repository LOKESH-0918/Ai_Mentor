import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const COURSE_STATUSES = ["published", "disabled", "deleted"];
export const INITIAL_COURSE_STATUSES = COURSE_STATUSES.filter((status) => status !== "deleted");
export const DEFAULT_COURSE_STATUS = "published";

const Course = sequelize.define(
  "Course",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: DataTypes.STRING,
    category: DataTypes.STRING,
    priceValue: DataTypes.FLOAT,
    currency: DataTypes.STRING,
    status: {
      type: DataTypes.STRING,
      defaultValue: DEFAULT_COURSE_STATUS,
      validate: {
        isIn: [COURSE_STATUSES],
      },
    },
  },
  {
    timestamps: true,
    tableName: "Courses",
    sync: { alter: false },
  },
);

export default Course;
