import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  HttpException,
  HttpStatus,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { FilingsService } from './filings.service';
import { CreateFilingDto } from './dto/create-filing.dto';
import { UpdateFilingDto } from './dto/update-filing.dto';
import { EmailService } from '../common/email/email.service';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Filing } from './schemas/filing.schema';

@Controller('filings')
export class FilingsController {
  constructor(
    private readonly service: FilingsService,
    private readonly emailService: EmailService,
    @InjectModel(Filing.name) private filingModel: Model<Filing>,
  ) {}

  @Get()
  async findAll(
    @Headers('organization') organization: string,
    @Headers('viewall') viewAll: string,
  ) {
    if (organization) {
      return this.service.findAll(organization, viewAll);
    }
  }

  @Get('download')
  async download(
    @Headers('organization') organization: string,
    @Headers('viewall') viewAll: string,
  ) {
    if (organization) {
      return this.service.findAll(organization, viewAll);
    }
  }

  @Get('my-filings/:id')
  async findMyFilings(
    @Param('id') id: string,
    @Headers('organization') organization: string,
  ) {
    return this.service.findMyFilings(organization, id);
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    const filing = await this.service.findById(id);
    if (!filing) {
      throw new HttpException('Not found', HttpStatus.NOT_FOUND);
    }
    return filing;
  }

  @Post()
  @HttpCode(201)
  async create(@Body() dto: CreateFilingDto) {
    try {
      return this.service.create(dto);
    } catch (err) {
      throw new HttpException(
        { error: `${err}` },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Put(':id')
  @HttpCode(201)
  async update(@Param('id') id: string, @Body() dto: UpdateFilingDto) {
    const newFile = await this.service.update(id, dto.updates);
    if (newFile) {
      if (dto.justAComment) {
        const populatedFiling = await this.filingModel.populate(newFile, [
          { path: 'agreementType' },
          { path: 'partyType' },
          { path: 'statusOfExecution' },
          { path: 'actionOnExpiry' },
          { path: 'owner' },
          { path: 'collaborators' },
          { path: 'collaboratorComments.collaborator' },
        ]);

        this.emailService.send(
          'from',
          populatedFiling.collaborators.map((c: any) => c.email),
          'Updates - comments on a File',
          JSON.stringify({
            comment: dto.newComment,
            file: {
              url: encodeURI(populatedFiling.docId || ''),
              id: populatedFiling._id,
            },
          }),
          'html',
          'comment',
        );
      }
      return newFile;
    } else {
      throw new HttpException('Not found', HttpStatus.NOT_FOUND);
    }
  }
}
