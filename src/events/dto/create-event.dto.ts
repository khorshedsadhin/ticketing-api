import { IsDateString, IsInt, IsNotEmpty, IsString, Max, MaxLength, Min } from 'class-validator';

export class CreateEventDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title: string;


  @IsString()
  @IsNotEmpty()
  venue: string;

  @IsDateString({strict: true})
  date: string;

  @IsInt()
  @Min(1)
  @Max(100000)
  capacity: number;
}
