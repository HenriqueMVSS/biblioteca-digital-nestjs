import { ApiProperty } from '@nestjs/swagger';
import { Book } from '../../books/entities/book.entity';
import { User } from '../../users/entities/user.entity';

export class Loan {
  @ApiProperty({ description: 'ID único do empréstimo', example: 1 })
  id: number;

  @ApiProperty({ description: 'ID do livro emprestado', example: 1 })
  bookId: number;

  @ApiProperty({ description: 'ID do usuário que emprestou', example: 1 })
  userId: number;

  @ApiProperty({
    description: 'Data do empréstimo',
    example: '2024-01-01T00:00:00.000Z',
  })
  loanDate: Date;

  @ApiProperty({
    description: 'Data da devolução (null se ainda não devolvido)',
    example: null,
    nullable: true,
  })
  returnDate: Date | null;

  @ApiProperty({ description: 'Dados do livro emprestado', type: Book })
  book: Book;

  @ApiProperty({ description: 'Dados do usuário que emprestou', type: User })
  user: User;

  @ApiProperty({
    description: 'Data de criação',
    example: '2024-01-01T00:00:00.000Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Data de atualização',
    example: '2024-01-01T00:00:00.000Z',
  })
  updatedAt: Date;
}
