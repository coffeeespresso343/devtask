import { format, parseISO } from "date-fns";

export const formatDate = (iso: string): string =>
  format(parseISO(iso), "MMM d");
