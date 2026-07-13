import { Types } from "mongoose";

export type SearchHistory = {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  query: string;
  searchedAt: Date;
};
