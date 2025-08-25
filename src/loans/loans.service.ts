import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLoanDto } from './dto/create-loan.dto';

@Injectable()
export class LoansService {
  constructor(private prisma: PrismaService) {}

  async create(createLoanDto: CreateLoanDto) {
    // Verificar se o livro existe e está disponível
    const book = await this.prisma.book.findUnique({
      where: { id: createLoanDto.bookId },
    });

    if (!book) {
      throw new NotFoundException(
        `Book with ID ${createLoanDto.bookId} not found`,
      );
    }

    if (book.status === 'BORROWED') {
      throw new BadRequestException('Book is already borrowed');
    }

    // Verificar se o usuário existe
    const user = await this.prisma.user.findUnique({
      where: { id: createLoanDto.userId },
    });

    if (!user) {
      throw new NotFoundException(
        `User with ID ${createLoanDto.userId} not found`,
      );
    }

    // Criar empréstimo e atualizar status do livro em uma transação
    const loan = await this.prisma.loan.create({
      data: createLoanDto,
      include: {
        book: true,
        user: true,
      },
    });

    await this.prisma.book.update({
      where: { id: createLoanDto.bookId },
      data: { status: 'BORROWED' },
    });

    return loan;
  }

  async findAll() {
    return this.prisma.loan.findMany({
      include: {
        book: true,
        user: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: number) {
    const loan = await this.prisma.loan.findUnique({
      where: { id },
      include: {
        book: true,
        user: true,
      },
    });

    if (!loan) {
      throw new NotFoundException(`Loan with ID ${id} not found`);
    }

    return loan;
  }

  async returnBook(id: number) {
    const loan = await this.findOne(id);

    if (loan.returnDate) {
      throw new BadRequestException('Book has already been returned');
    }

    // Marcar devolução e atualizar status do livro
    const updatedLoan = await this.prisma.loan.update({
      where: { id },
      data: { returnDate: new Date() },
      include: {
        book: true,
        user: true,
      },
    });

    await this.prisma.book.update({
      where: { id: loan.bookId },
      data: { status: 'AVAILABLE' },
    });

    return updatedLoan;
  }
}
