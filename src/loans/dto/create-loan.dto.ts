import { IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateLoanDto {
  @ApiProperty({
    description: 'ID do livro a ser emprestado',
    example: 1,
  })
  @IsInt()
  bookId: number;

  @ApiProperty({
    description: 'ID do usuário que está emprestando o livro',
    example: 1,
  })
  @IsInt()
  userId: number;
}
