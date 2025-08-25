import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { LoansService } from './loans.service';
import { CreateLoanDto } from './dto/create-loan.dto';
import { Loan } from './entities/loan.entity';

@ApiTags('loans')
@Controller('loans')
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  @Post()
  @ApiOperation({ summary: 'Registrar um novo empréstimo' })
  @ApiResponse({
    status: 201,
    description: 'Empréstimo criado com sucesso',
    type: Loan,
  })
  @ApiResponse({
    status: 400,
    description: 'Livro já emprestado ou dados inválidos',
  })
  @ApiResponse({ status: 404, description: 'Livro ou usuário não encontrado' })
  create(@Body() createLoanDto: CreateLoanDto) {
    return this.loansService.create(createLoanDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os empréstimos' })
  @ApiResponse({
    status: 200,
    description: 'Lista de empréstimos retornada',
    type: [Loan],
  })
  findAll() {
    return this.loansService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obter detalhes de um empréstimo específico' })
  @ApiParam({ name: 'id', description: 'ID do empréstimo' })
  @ApiResponse({
    status: 200,
    description: 'Empréstimo encontrado',
    type: Loan,
  })
  @ApiResponse({ status: 404, description: 'Empréstimo não encontrado' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.loansService.findOne(id);
  }

  @Patch(':id/return')
  @ApiOperation({ summary: 'Marcar devolução de um livro' })
  @ApiParam({ name: 'id', description: 'ID do empréstimo' })
  @ApiResponse({
    status: 200,
    description: 'Devolução registrada com sucesso',
    type: Loan,
  })
  @ApiResponse({ status: 400, description: 'Livro já foi devolvido' })
  @ApiResponse({ status: 404, description: 'Empréstimo não encontrado' })
  returnBook(@Param('id', ParseIntPipe) id: number) {
    return this.loansService.returnBook(id);
  }
}
