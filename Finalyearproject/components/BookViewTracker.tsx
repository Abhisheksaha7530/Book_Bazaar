"use client";

import { useEffect } from "react";
import { trackBookView } from "./RecommendationSection";

interface Props {
  bookId: string;
}

const BookViewTracker: React.FC<Props> = ({ bookId }) => {
  useEffect(() => {
    if (bookId) {
      trackBookView(bookId);
    }
  }, [bookId]);

  return null;
};

export default BookViewTracker;
