import { IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum BookStatus {
  AVAILABLE = 'AVAILABLE',
  BORROWED = 'BORROWED',
}

export class UpdateBookStatusDto {
  @ApiProperty({
    description: 'Status do livro',
    enum: BookStatus,
    example: BookStatus.AVAILABLE,
  })
  @IsEnum(BookStatus)
  status: BookStatus;
}
