
import { Transform } from 'class-transformer';
import {
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class ParseTaskDto {
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty({
    message: 'Deskripsi tugas tidak boleh kosong.',
  })
  @MinLength(10, {
    message: 'Deskripsi tugas minimal 10 karakter.',
  })
  @MaxLength(1000, {
    message: 'Deskripsi tugas maksimal 1000 karakter.',
  })
  description!: string;
}
