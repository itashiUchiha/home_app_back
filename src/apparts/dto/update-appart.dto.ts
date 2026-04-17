import { PartialType } from '@nestjs/mapped-types';
import { CreateAppartDto } from './create-appart.dto';

export class UpdateAppartDto extends PartialType(CreateAppartDto) {}
