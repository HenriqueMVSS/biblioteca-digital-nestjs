import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookStatusDto } from './dto/update-book-status.dto';
import { Book } from './entities/book.entity';

@ApiTags('books')
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Post()
  @ApiOperation({ summary: 'Cadastrar novo livro' })
  @ApiResponse({
    status: 201,
    description: 'Livro criado com sucesso',
    type: Book,
  })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  create(@Body() createBookDto: CreateBookDto) {
    return this.booksService.create(createBookDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar livros com filtros opcionais' })
  @ApiQuery({
    name: 'status',
    required: false,
    description: 'Filtrar por status (AVAILABLE ou BORROWED)',
    enum: ['AVAILABLE', 'BORROWED'],
  })
  @ApiQuery({
    name: 'search',
    required: false,
    description: 'Buscar por título do livro',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de livros retornada',
    type: [Book],
  })
  findAll(@Query('status') status?: string, @Query('search') search?: string) {
    return this.booksService.findAll(status, search);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obter detalhes de um livro específico' })
  @ApiParam({ name: 'id', description: 'ID do livro' })
  @ApiResponse({ status: 200, description: 'Livro encontrado', type: Book })
  @ApiResponse({ status: 404, description: 'Livro não encontrado' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.findOne(id);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Atualizar status do livro' })
  @ApiParam({ name: 'id', description: 'ID do livro' })
  @ApiResponse({
    status: 200,
    description: 'Status atualizado com sucesso',
    type: Book,
  })
  @ApiResponse({ status: 404, description: 'Livro não encontrado' })
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBookStatusDto: UpdateBookStatusDto,
  ) {
    return this.booksService.updateStatus(id, updateBookStatusDto);
  }
}
