export interface Course {
  id: string;
  name: string;
  duration: string;
  fees: number;
}

export interface Review {
  id: string;
  text: string;
  rating: number;
  author: string;
}

export interface College {
  id: string;
  name: string;
  location: string;
  state: string;
  fees: number;
  rating: number;
  type: CollegeType;
  established: number;
  overview: string;
  placements: string;
  nirf_rank: number;
  total_seats: number;
  courses: Course[];
  reviews: Review[];
}

export interface CollegeFilters {
  search?: string;
  state?: string;
  type?: CollegeType;
  minFees?: number;
  maxFees?: number;
  minRating?: number;
  sortBy?: "rating" | "fees" | "nirf_rank" | "established";
  page?: number;
  limit?: number;
}

export interface PredictorResult {
  college: College;
  courseName: string;
  closingRank: number;
}

export type CollegeType = "IIT" | "NIT" | "IIIT" | "PRIVATE" | "DEEMED";

export type ExamType = "JEE_MAIN" | "JEE_ADVANCED";

export type Category = "GENERAL" | "OBC" | "SC" | "ST";
