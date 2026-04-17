import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AppartsService } from './apparts.service';
import { CreateAppartDto } from './dto/create-appart.dto';
import { UpdateAppartDto } from './dto/update-appart.dto';

@Controller('appart')
export class AppartsController {
  constructor(private readonly appartsService: AppartsService) {}

  @Post()
  create(@Body() createAppartDto: CreateAppartDto) {
    return this.appartsService.create(createAppartDto);
  }

  @Post("/many")
  createMany(@Body() createAppartDtos:CreateAppartDto[]){
    return(this.appartsService.createMany(createAppartDtos))
  }

  @Get()
  findAll() {
    return this.appartsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.appartsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAppartDto: UpdateAppartDto) {
    return this.appartsService.update(+id, updateAppartDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.appartsService.remove(+id);
  }
}
