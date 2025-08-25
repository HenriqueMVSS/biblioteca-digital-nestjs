import { ApiProperty } from '@nestjs/swagger';

export class Book {
  @ApiProperty({ description: 'ID único do livro', example: 1 })
  id: number;

  @ApiProperty({ description: 'Título do livro', example: '1984' })
  title: string;

  @ApiProperty({ description: 'Autor do livro', example: 'George Orwell' })
  author: string;

  @ApiProperty({ description: 'Ano de publicação', example: 1949 })
  publishedYear: number;

  @ApiProperty({
    description: 'Status do livro',
    example: 'AVAILABLE',
    enum: ['AVAILABLE', 'BORROWED'],
  })
  status: string;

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
