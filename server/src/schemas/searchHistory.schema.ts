import { model, Schema } from "mongoose";
import { SearchHistory } from "../types/searchHistory";

const searchHistorySchema = new Schema<SearchHistory>({
  query: { type: String, required: true },
  userId: { type: Schema.Types.ObjectId, required: true },
  searchedAt: { type: Date, default: Date.now },
});

export const SearchHistoryModel = model<SearchHistory>(
  "SearchHistory",
  searchHistorySchema,
);
