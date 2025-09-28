export interface Course {
  Id: number;
  Name: string;
  Description: string;
  InstructorId: number;
  TypeId: number;
  LevelId: number;
  LanguageId: number;
  ImageUrl: string | null;
  VideoPath: string;
  FreeFilePath: string | null;
  FilePath: string | null;
  StartDate: string; // ISO date string
  IsActive: number;
  IsDeleted: number;
  Rating: number | null;
  Raters: number | null;
  ToBeLearned: string | null;
  Price: number;
  PriceBeforeDiscount: number;
  Prerequisite: string | null;
  IsLive: number;
  CreatedOn: string; // ISO date string
  UpdatedOn: string; // ISO date string
  CreatedBy: number;
}
