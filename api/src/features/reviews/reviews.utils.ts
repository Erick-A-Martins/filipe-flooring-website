import type { Rating } from "./reviews.types";

export const groupOf = (rating: Rating) =>
  rating <= 2 ? "low" : String(rating);
