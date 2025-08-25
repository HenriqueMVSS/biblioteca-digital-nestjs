import { IsString, IsInt, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBookDto {
  @ApiProperty({
    description: 'Título do livro',
    example: '1984',
  })
  @IsString()
  title: string;

  @ApiProperty({
    description: 'Autor do livro',
    example: 'George Orwell',
  })
  @IsString()
  author: string;

  @ApiProperty({
    description: 'Ano de publicação do livro',
    example: 1949,
    minimum: 1000,
    maximum: new Date().getFullYear(),
  })
  @IsInt()
  @Min(1000)
  @Max(new Date().getFullYear())
  publishedYear: number;
}
